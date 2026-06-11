import { createServerFn } from "@tanstack/react-start";

export type ApiStatus =
  | { state: "active"; message: string }
  | { state: "inactive"; message: string }
  | { state: "missing_key"; message: string }
  | { state: "unreachable"; message: string };

export const getApiStatus = createServerFn({ method: "GET" }).handler(async (): Promise<ApiStatus> => {
  const key = process.env.RAPIDAPI_KEY;
  if (!key) {
    return { state: "missing_key", message: "No API key configured." };
  }
  try {
    const res = await fetch("https://api.zm.io.vn/v1/social/autolink", {
      method: "POST",
      headers: { "content-type": "application/json", apikey: key },
      body: JSON.stringify({ url: "https://www.tiktok.com/@tiktok/video/7106594312292453675" }),
    });
    const text = await res.text();
    let json: any = null;
    try {
      json = JSON.parse(text);
    } catch {
      /* ignore */
    }
    if (res.ok && json && !json.error) {
      return { state: "active", message: "API key is active." };
    }
    const msg = json?.message ? String(json.message) : `HTTP ${res.status}`;
    if (res.status === 401 || /no api package|not registered|inactive|expired|unauthor/i.test(msg)) {
      return { state: "inactive", message: msg };
    }
    if (res.status >= 500) {
      return { state: "unreachable", message: msg };
    }
    // Treat other 4xx as inactive (e.g. quota, forbidden) so user sees a clear status
    return { state: "inactive", message: msg };
  } catch (err) {
    return {
      state: "unreachable",
      message: err instanceof Error ? err.message : "Could not reach extractor service.",
    };
  }
});