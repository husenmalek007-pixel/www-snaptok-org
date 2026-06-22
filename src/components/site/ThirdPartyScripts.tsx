import { useEffect } from "react";

const ADSENSE_CLIENT = "ca-pub-6690601935118649";
const GA_MEASUREMENT_ID = "G-RBZTR9L91Z";
const GOOGLE_ADS_ID = "AW-16884727081";

function addScript(src: string, attrs: Record<string, string> = {}) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  document.head.appendChild(s);
}

function loadAll() {
  // GA + Google Ads
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  function gtag(..._args: unknown[]) {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer.push(arguments);
  }
  w.gtag = w.gtag || gtag;
  addScript(`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`);
  w.gtag("js", new Date());
  w.gtag("config", GA_MEASUREMENT_ID, { transport_type: "beacon" });
  w.gtag("config", GOOGLE_ADS_ID);

  // AdSense
  addScript(
    `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`,
    { crossorigin: "anonymous" },
  );
}

/**
 * Defers third-party scripts (GA, Google Ads, AdSense) until the browser is
 * idle or the user interacts, drastically reducing TBT and improving LCP.
 */
export function ThirdPartyScripts() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    let fired = false;
    const fire = () => {
      if (fired) return;
      fired = true;
      loadAll();
      cleanup();
    };
    const events: (keyof WindowEventMap)[] = [
      "scroll",
      "keydown",
      "pointerdown",
      "touchstart",
    ];
    const cleanup = () => {
      events.forEach((e) => window.removeEventListener(e, fire));
      if (timeoutId) clearTimeout(timeoutId);
    };
    events.forEach((e) => window.addEventListener(e, fire, { passive: true, once: true }));
    // Fallback: load after 4s of idle to ensure GA still fires for bounced sessions
    const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number })
      .requestIdleCallback;
    const timeoutId = ric
      ? (ric(fire, { timeout: 4000 }) as unknown as ReturnType<typeof setTimeout>)
      : setTimeout(fire, 4000);
    return cleanup;
  }, []);
  return null;
}