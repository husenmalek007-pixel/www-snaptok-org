/**
 * Hand-rolled input validator for the download server function.
 *
 * Kept out of `downloads.functions.ts` so that module stays a thin wrapper, and
 * written without zod because `downloads.functions.ts` is imported by
 * DownloaderForm (above the fold on the homepage) — importing zod there pulled
 * the whole schema library into the initial client bundle even though the
 * validator only ever runs on the server.
 */
export function validateDownloadInput(data: unknown): { url: string } {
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
