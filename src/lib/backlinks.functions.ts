import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const GATEWAY = "https://connector-gateway.lovable.dev/semrush";
const TARGET = "snaptok.org";

type RefDomainRow = {
  domain_ascore: number;
  domain: string;
  backlinks_num: number;
  ip: string;
  country: string;
  first_seen: number;
  last_seen: number;
};

const PBN_PATTERNS = [
  /blog(?:ger|gazza|gazz|producer|s?4youth|activo|network|link)/i,
  /\b(pbn|linkbuilder|linkfarm|backlinkshop|dofollowlink)\b/i,
  /(activo|azza|bcblogger|bloggactivo|azzablog|activosblog)/i,
];

const SPAMMY_TLDS = new Set(["xyz", "top", "click", "info", "loan", "gq", "cf", "tk", "ml"]);

function scoreDomain(row: RefDomainRow): { reasons: string[]; risk: number } {
  const reasons: string[] = [];
  let risk = 0;

  if (row.domain_ascore <= 5) {
    reasons.push(`Very low authority (${row.domain_ascore}/100)`);
    risk += 40;
  } else if (row.domain_ascore <= 15) {
    reasons.push(`Low authority (${row.domain_ascore}/100)`);
    risk += 20;
  }

  if (PBN_PATTERNS.some((r) => r.test(row.domain))) {
    reasons.push("Matches known PBN naming pattern");
    risk += 45;
  }

  const tld = row.domain.split(".").pop() ?? "";
  if (SPAMMY_TLDS.has(tld)) {
    reasons.push(`Spammy TLD (.${tld})`);
    risk += 15;
  }

  if (row.backlinks_num > 50) {
    reasons.push(`Mass linking: ${row.backlinks_num} links from one domain`);
    risk += 25;
  }

  return { reasons, risk: Math.min(risk, 100) };
}

async function callSemrush(pathAndQuery: string) {
  const apiKey = process.env.SEMRUSH_API_KEY;
  const lovableKey = process.env.LOVABLE_API_KEY;
  if (!apiKey || !lovableKey) {
    throw new Error("Semrush connector not configured");
  }
  const res = await fetch(`${GATEWAY}${pathAndQuery}`, {
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": apiKey,
    },
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Semrush ${res.status}: ${text.slice(0, 300)}`);
  }
  return JSON.parse(text) as {
    data?: { columnNames: string[]; rows: Array<Record<string, string | number>> };
  };
}

function rowsToObjects<T = Record<string, unknown>>(payload: {
  data?: { columnNames: string[]; rows: Array<Record<string, string | number>> };
}): T[] {
  const data = payload.data;
  if (!data?.rows) return [];
  return data.rows as T[];
}

export const runBacklinkScan = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;

    const { data: isAdmin } = await supabase.rpc("has_role", {
      _user_id: userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden: admin only");

    // 1) Overview
    const overview = await callSemrush(
      `/backlinks/backlinks_overview?target=${TARGET}&target_type=root_domain&export_columns=ascore,total,domains_num`,
    );
    const ov = rowsToObjects<{ ascore: number; total: number; domains_num: number }>(overview)[0] ?? {
      ascore: 0,
      total: 0,
      domains_num: 0,
    };

    // 2) Referring domains (top 200 for triage)
    const refDomains = await callSemrush(
      `/backlinks/backlinks_refdomains?target=${TARGET}&target_type=root_domain&export_columns=domain_ascore,domain,backlinks_num,ip,country,first_seen,last_seen&display_limit=200`,
    );
    const rows = rowsToObjects<RefDomainRow>(refDomains).map((r) => ({
      ...r,
      domain_ascore: Number(r.domain_ascore),
      backlinks_num: Number(r.backlinks_num),
      first_seen: Number(r.first_seen),
      last_seen: Number(r.last_seen),
    }));

    const flagged = rows
      .map((r) => ({ row: r, ...scoreDomain(r) }))
      .filter((x) => x.risk >= 40);

    // 3) Persist scan
    const { data: scan, error: scanErr } = await supabase
      .from("backlink_scans")
      .insert({
        target_domain: TARGET,
        total_backlinks: Number(ov.total) || 0,
        total_ref_domains: Number(ov.domains_num) || 0,
        authority_score: Number(ov.ascore) || 0,
        flagged_count: flagged.length,
      })
      .select("id")
      .single();
    if (scanErr || !scan) throw new Error(scanErr?.message ?? "Failed to save scan");

    if (flagged.length) {
      const inserts = flagged.map((f) => ({
        scan_id: scan.id,
        source_domain: f.row.domain,
        backlinks_count: f.row.backlinks_num,
        authority_score: f.row.domain_ascore,
        reasons: f.reasons,
        risk_score: f.risk,
        disavow_line: `domain:${f.row.domain}`,
      }));
      const { error: insErr } = await supabase.from("flagged_backlinks").insert(inserts);
      if (insErr) throw new Error(insErr.message);
    }

    return {
      scanId: scan.id,
      totalBacklinks: Number(ov.total) || 0,
      totalRefDomains: Number(ov.domains_num) || 0,
      authorityScore: Number(ov.ascore) || 0,
      flaggedCount: flagged.length,
      inspected: rows.length,
    };
  });

export const getBacklinkHistory = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin } = await supabase.rpc("has_role", {
      _user_id: userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden: admin only");

    const { data: scans } = await supabase
      .from("backlink_scans")
      .select("*")
      .order("scanned_at", { ascending: false })
      .limit(20);
    return { scans: scans ?? [] };
  });

export const getFlaggedForScan = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: { scanId: string }) => d)
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin } = await supabase.rpc("has_role", {
      _user_id: userId,
      _role: "admin",
    });
    if (!isAdmin) throw new Error("Forbidden: admin only");

    const { data: rows } = await supabase
      .from("flagged_backlinks")
      .select("*")
      .eq("scan_id", data.scanId)
      .order("risk_score", { ascending: false });
    return { rows: rows ?? [] };
  });