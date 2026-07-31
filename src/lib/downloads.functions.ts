import { createServerFn } from "@tanstack/react-start";

// Hand-rolled validator instead of zod: this module is imported by
// DownloaderForm, which is above the fold on the homepage. Importing zod here
// pulled the whole schema library into the initial client bundle even though
// the validator only ever runs on the server.
function validateInput(data: unknown): { url: string } {
  const url = (data as { url?: unknown } | null)?.url;
  if (typeof url !== "string") throw new Error("Please paste a valid URL.");
  const trimmed = url.trim();
  if (trimmed.length < 8 || trimmed.length > 2048) {
    throw new Error("Please paste a valid URL.");
  }
  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error("Please paste a valid URL.");
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error("Please paste a valid URL.");
  }
  return { url: trimmed };
}

const RATE_LIMIT_MAX = 20; // per window
const RATE_LIMIT_WINDOW_MIN = 10;

async function hashIp(ip: string): Promise<string> {
  const data = new TextEncoder().encode(`snaptok:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function getClientIp(req: Request): string {
  const h = req.headers;
  return (
    h.get("cf-connecting-ip") ||
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    h.get("x-real-ip") ||
    "0.0.0.0"
  );
}

export const submitDownload = createServerFn({ method: "POST" })
  .inputValidator(validateInput)
  .handler(async ({ data }) => {
    const { getRequest } = await import("@tanstack/react-start/server");
    const req = getRequest();
    const ip = req ? getClientIp(req) : "0.0.0.0";
    const ipHash = await hashIp(ip);

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Rate limit (sliding 10-min window)
    const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MIN * 60_000).toISOString();
    const { count } = await supabaseAdmin
      .from("rate_limits")
      .select("*", { count: "exact", head: true })
      .eq("ip_hash", ipHash)
      .gte("window_start", windowStart);
    if ((count ?? 0) >= RATE_LIMIT_MAX) {
      throw new Error("Too many requests. Please wait a few minutes and try again.");
    }
    await supabaseAdmin.from("rate_limits").insert({ ip_hash: ipHash, window_start: new Date().toISOString(), count: 1 });

    const { runExtractor, detectPlatform } = await import("./extractors/index.server");
    const platform = detectPlatform(data.url);

    try {
      const media = await runExtractor(data.url);
      // Log attempt
      await supabaseAdmin.from("downloads").insert({
        platform: media.platform,
        source_url: data.url,
        title: media.title ?? null,
        thumbnail: media.thumbnail ?? null,
        ip_hash: ipHash,
        status: media.comingSoon ? "coming_soon" : media.mock ? "mock" : "success",
      });
      return { ok: true as const, media };
    } catch (err) {
      const message = err instanceof Error ? err.message : "Extraction failed.";
      await supabaseAdmin.from("downloads").insert({
        platform: platform ?? "unknown",
        source_url: data.url,
        ip_hash: ipHash,
        status: "error",
      });
      throw new Error(message);
    }
  });