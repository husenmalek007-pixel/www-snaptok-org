import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const GATEWAY = "https://connector-gateway.lovable.dev/semrush";
const TARGET = "snaptok.org";
const DB = "us";

async function callSemrush(pathAndQuery: string) {
  const apiKey = process.env.SEMRUSH_API_KEY;
  const lovableKey = process.env.LOVABLE_API_KEY;
  if (!apiKey || !lovableKey) throw new Error("Semrush connector not configured");
  const res = await fetch(`${GATEWAY}${pathAndQuery}`, {
    headers: {
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": apiKey,
    },
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`Semrush ${res.status}: ${text.slice(0, 300)}`);
  return JSON.parse(text) as {
    data?: { columnNames: string[]; rows: Array<Record<string, string | number>> };
  };
}

function rows<T = Record<string, unknown>>(p: {
  data?: { rows: Array<Record<string, string | number>> };
}): T[] {
  return (p.data?.rows ?? []) as T[];
}

async function assertAdmin(context: { supabase: any; userId: string }) {
  const { data: isAdmin } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (!isAdmin) throw new Error("Forbidden: admin only");
}

export const getSeoDashboard = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);

    const [overviewR, historyR, topKwR] = await Promise.all([
      callSemrush(
        `/domains/domain_ranks?domain=${TARGET}&database=${DB}&export_columns=Db,Dn,Rk,Or,Ot,Oc,Ad,At,Ac`,
      ),
      callSemrush(
        `/domains/domain_rank_history?domain=${TARGET}&database=${DB}&export_columns=Rk,Or,Ot,Oc,Ad,At,Ac,Dt`,
      ),
      callSemrush(
        `/domains/domain_organic?domain=${TARGET}&database=${DB}&export_columns=Ph,Po,Pp,Pd,Nq,Cp,Ur,Tr,Tc,Co,Nr,Td&display_limit=50`,
      ),
    ]);

    const overview = rows<{
      Db: string; Dn: string; Rk: number; Or: number; Ot: number; Oc: number;
      Ad: number; At: number; Ac: number;
    }>(overviewR)[0] ?? null;

    const history = rows<{
      Rk: number; Or: number; Ot: number; Oc: number;
      Ad: number; At: number; Ac: number; Dt: string;
    }>(historyR)
      .map((r) => ({
        date: String(r.Dt),
        rank: Number(r.Rk),
        organicKeywords: Number(r.Or),
        organicTraffic: Number(r.Ot),
        organicCost: Number(r.Oc),
        adwordsKeywords: Number(r.Ad),
        adwordsTraffic: Number(r.At),
      }))
      .sort((a, b) => a.date.localeCompare(b.date));

    const topKeywords = rows<{
      Ph: string; Po: number; Pp: number; Nq: number; Cp: number;
      Ur: string; Tr: number; Co: number; Nr: number; Td: number;
    }>(topKwR).map((r) => ({
      keyword: String(r.Ph),
      position: Number(r.Po),
      previousPosition: Number(r.Pp),
      searchVolume: Number(r.Nq),
      cpc: Number(r.Cp),
      url: String(r.Ur),
      traffic: Number(r.Tr),
      competition: Number(r.Co),
      results: Number(r.Nr),
      difficulty: Number(r.Td),
    }));

    // Simple site-health score: authority + traffic momentum + top-10 share
    const top10 = topKeywords.filter((k) => k.position <= 10).length;
    const top10Share = topKeywords.length ? Math.round((top10 / topKeywords.length) * 100) : 0;
    const last = history[history.length - 1];
    const prev = history[history.length - 2];
    const trafficDelta =
      last && prev ? Math.round(((last.organicTraffic - prev.organicTraffic) / Math.max(prev.organicTraffic, 1)) * 100) : 0;
    const kwDelta =
      last && prev ? last.organicKeywords - prev.organicKeywords : 0;

    const healthScore = Math.min(
      100,
      Math.round(top10Share * 0.5 + Math.max(0, Math.min(50, trafficDelta + 25))),
    );

    return {
      target: TARGET,
      fetchedAt: new Date().toISOString(),
      overview: overview
        ? {
            organicKeywords: Number(overview.Or) || 0,
            organicTraffic: Number(overview.Ot) || 0,
            organicCost: Number(overview.Oc) || 0,
            adwordsKeywords: Number(overview.Ad) || 0,
            adwordsTraffic: Number(overview.At) || 0,
          }
        : null,
      history,
      topKeywords,
      health: { score: healthScore, top10Share, trafficDeltaPct: trafficDelta, keywordDelta: kwDelta },
    };
  });