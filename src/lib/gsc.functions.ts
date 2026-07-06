import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const GATEWAY = "https://connector-gateway.lovable.dev/google_search_console";

async function assertAdmin(context: { supabase: any; userId: string }) {
  const { data, error } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (error) throw new Error("Authorization check failed");
  if (!data) throw new Error("Forbidden: admin role required");
}

function headers() {
  const lovable = process.env.LOVABLE_API_KEY;
  const gsc =
    process.env.GOOGLE_SEARCH_CONSOLE_API_KEY_3 ||
    process.env.GOOGLE_SEARCH_CONSOLE_API_KEY_2 ||
    process.env.GOOGLE_SEARCH_CONSOLE_API_KEY;
  if (!lovable) throw new Error("LOVABLE_API_KEY not configured");
  if (!gsc) throw new Error("Google Search Console connection is not linked");
  return {
    Authorization: `Bearer ${lovable}`,
    "X-Connection-Api-Key": gsc,
    "Content-Type": "application/json",
  };
}

async function gscFetch(path: string, init?: RequestInit) {
  const res = await fetch(`${GATEWAY}${path}`, {
    ...init,
    headers: { ...headers(), ...(init?.headers ?? {}) },
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`GSC ${res.status}: ${text.slice(0, 300)}`);
  }
  return text ? JSON.parse(text) : {};
}

/** List all verified sites for the connected Google account. */
export const listSites = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context);
    const json = await gscFetch("/webmasters/v3/sites");
    const entries: Array<{ siteUrl: string; permissionLevel: string }> =
      json.siteEntry ?? [];
    return { sites: entries };
  });

const PerfInput = z.object({
  siteUrl: z.string().url(),
  days: z.number().int().min(1).max(90).default(28),
  dimensions: z
    .array(z.enum(["query", "page", "date", "country", "device"]))
    .default(["query"]),
  rowLimit: z.number().int().min(1).max(1000).default(50),
});

function ymd(d: Date) {
  return d.toISOString().slice(0, 10);
}

/** Search Analytics: clicks, impressions, CTR, position. */
export const getPerformance = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => PerfInput.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const end = new Date();
    end.setDate(end.getDate() - 2); // GSC has ~2 day lag
    const start = new Date(end);
    start.setDate(start.getDate() - data.days);

    const encoded = encodeURIComponent(data.siteUrl);
    const json = await gscFetch(
      `/webmasters/v3/sites/${encoded}/searchAnalytics/query`,
      {
        method: "POST",
        body: JSON.stringify({
          startDate: ymd(start),
          endDate: ymd(end),
          dimensions: data.dimensions,
          rowLimit: data.rowLimit,
          type: "web",
        }),
      },
    );
    const rows: Array<{
      keys: string[];
      clicks: number;
      impressions: number;
      ctr: number;
      position: number;
    }> = json.rows ?? [];
    const totals = rows.reduce(
      (acc, r) => {
        acc.clicks += r.clicks;
        acc.impressions += r.impressions;
        return acc;
      },
      { clicks: 0, impressions: 0 },
    );
    return {
      rows,
      totals: {
        ...totals,
        ctr: totals.impressions ? totals.clicks / totals.impressions : 0,
      },
      range: { startDate: ymd(start), endDate: ymd(end) },
    };
  });

const InspectInput = z.object({
  siteUrl: z.string().url(),
  inspectionUrl: z.string().url(),
});

/** URL Inspection: real indexation status straight from Google. */
export const inspectUrl = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => InspectInput.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const json = await gscFetch("/v1/urlInspection/index:inspect", {
      method: "POST",
      body: JSON.stringify({
        inspectionUrl: data.inspectionUrl,
        siteUrl: data.siteUrl,
      }),
    });
    return json.inspectionResult ?? {};
  });

/** Submitted sitemaps + their status. */
export const listSitemaps = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) =>
    z.object({ siteUrl: z.string().url() }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context);
    const encoded = encodeURIComponent(data.siteUrl);
    const json = await gscFetch(`/webmasters/v3/sites/${encoded}/sitemaps`);
    return { sitemaps: json.sitemap ?? [] };
  });