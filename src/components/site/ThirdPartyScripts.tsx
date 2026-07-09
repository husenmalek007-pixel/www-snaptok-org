import { useEffect } from "react";

const GA_MEASUREMENT_ID = "G-RBZTR9L91Z";
const GOOGLE_ADS_ID = "AW-16884727081";
const GTM_ID = "GTM-W8HVQ7RF";
const GTM_ID_2 = "GTM-TCRHQP6C";

function addScript(src: string, attrs: Record<string, string> = {}) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
  document.head.appendChild(s);
}

function loadGA() {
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
}

function loadGTM() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  addScript(`https://www.googletagmanager.com/gtm.js?id=${GTM_ID_2}`);
}

/**
 * Defers analytics/marketing scripts until after the critical rendering path.
 * AdSense is loaded by visible ad slots, not globally on initial page load.
 */
export function ThirdPartyScripts() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // GA/GTM: load after first interaction, with a delayed fallback for bounces.
    let gaFired = false;
    const fireGA = () => {
      if (gaFired) return;
      gaFired = true;
      loadGA();
      loadGTM();
      cleanupGA();
    };
    const gaEvents: (keyof WindowEventMap)[] = [
      "click",
      "scroll",
      "keydown",
      "pointerdown",
      "touchstart",
    ];
    const cleanupGA = () => {
      gaEvents.forEach((e) => window.removeEventListener(e, fireGA));
      clearTimeout(gaTimeout);
    };
    gaEvents.forEach((e) => window.addEventListener(e, fireGA, { passive: true, once: true }));
    const gaTimeout = setTimeout(fireGA, 15000);

    return () => {
      cleanupGA();
    };
  }, []);
  return null;
}