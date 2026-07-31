import { createMiddleware } from "@tanstack/react-start";

/**
 * Lazy replacement for the generated `attachSupabaseAuth` middleware.
 *
 * The generated version statically imports `@/integrations/supabase/client`,
 * which pulls the whole auth/realtime/postgrest client (~300 kB raw) into the
 * initial client bundle on every page — including static marketing pages that
 * never talk to the backend. That was the single largest contributor to script
 * parse + evaluation time, and therefore to Total Blocking Time.
 *
 * This version checks localStorage for a stored session first (anonymous
 * visitors never download the client at all), then dynamically imports it so
 * the bundler emits it as a separate on-demand chunk.
 */
function hasStoredSession() {
  if (typeof window === "undefined") return false;
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith("sb-") && key.endsWith("-auth-token")) return true;
    }
  } catch {
    // localStorage can throw in hardened / private-browsing contexts.
    return false;
  }
  return false;
}

export const attachSupabaseAuthLazy = createMiddleware({ type: "function" }).client(
  async ({ next }) => {
    if (!hasStoredSession()) return next({ headers: {} });
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      return next({ headers: token ? { Authorization: `Bearer ${token}` } : {} });
    } catch {
      return next({ headers: {} });
    }
  },
);
