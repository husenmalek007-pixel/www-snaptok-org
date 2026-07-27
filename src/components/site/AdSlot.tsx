import { useEffect, useRef } from "react";

const ADSENSE_CLIENT = "ca-pub-6690601935118649";
const ADSENSE_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;
let adsensePromise: Promise<void> | null = null;

function addHint(rel: "preconnect" | "dns-prefetch", href: string) {
  if (document.querySelector(`link[rel="${rel}"][href="${href}"]`)) return;
  const link = document.createElement("link");
  link.rel = rel;
  link.href = href;
  if (rel === "preconnect") link.crossOrigin = "anonymous";
  document.head.appendChild(link);
}

function loadAdSense() {
  if (adsensePromise) return adsensePromise;
  adsensePromise = new Promise((resolve, reject) => {
    addHint("preconnect", "https://pagead2.googlesyndication.com");
    addHint("preconnect", "https://googleads.g.doubleclick.net");
    addHint("dns-prefetch", "https://fundingchoicesmessages.google.com");

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${ADSENSE_SRC}"]`);
    if (existing) {
      if (existing.dataset.loaded === "true") resolve();
      else {
        existing.addEventListener("load", () => resolve(), { once: true });
        existing.addEventListener("error", () => reject(new Error("AdSense failed to load")), { once: true });
      }
      return;
    }

    const script = document.createElement("script");
    script.src = ADSENSE_SRC;
    script.async = true;
    script.crossOrigin = "anonymous";
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error("AdSense failed to load"));
    document.head.appendChild(script);
  });
  return adsensePromise;
}

function scheduleIdle(task: () => void) {
  const w = window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
  if (w.requestIdleCallback) {
    w.requestIdleCallback(task, { timeout: 3000 });
  } else {
    window.setTimeout(task, 1200);
  }
}

interface Props {
  /**
   * AdSense ad unit slot ID (the data-ad-slot value from your AdSense dashboard).
   * Create an ad unit in AdSense → Ads → By ad unit, and paste its slot ID here.
   */
  slot: string;
  format?: string;
  layout?: string;
  responsive?: boolean;
  className?: string;
  style?: React.CSSProperties;
  /**
   * Reserves vertical space BEFORE the ad loads to prevent layout shift (CLS).
   * Pick the size that matches the AdSense unit you created.
   */
  size?: "leaderboard" | "rectangle" | "sidebar" | "in-article";
}

const SIZE_DIMENSIONS: Record<
  NonNullable<Props["size"]>,
  { minHeight: number; width?: number }
> = {
  leaderboard: { minHeight: 90 },             // 728x90, responsive width
  rectangle: { minHeight: 250 },              // 300x250, responsive width
  sidebar: { minHeight: 600, width: 300 },    // 300x600 fixed
  "in-article": { minHeight: 250 },           // fluid in-article
};

/**
 * Renders a Google AdSense ad unit. The AdSense script is loaded globally in
 * `src/routes/__root.tsx`; this component just declares the `<ins>` element
 * and pushes it to the `adsbygoogle` queue once mounted.
 */
export function AdSlot({
  slot,
  format = "auto",
  layout,
  responsive = true,
  className,
  style,
  size = "rectangle",
}: Props) {
  const pushed = useRef(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || pushed.current) return;

    const pushAd = () => {
      if (pushed.current) return;
      pushed.current = true;
      scheduleIdle(() => {
        loadAdSense()
          .then(() => {
            try {
              // @ts-expect-error - adsbygoogle is injected by the AdSense script
              (window.adsbygoogle = window.adsbygoogle || []).push({});
            } catch (err) {
              // Ignore — most often a missing/blocked AdSense script in dev.
              console.warn("AdSense push failed", err);
            }
          })
          .catch(() => {
            // Ad blockers commonly reject this request; keep the reserved slot stable.
          });
      });
    };

    if (!("IntersectionObserver" in window)) {
      const timeout = setTimeout(pushAd, 5000);
      return () => clearTimeout(timeout);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          pushAd();
        }
      },
      { rootMargin: "500px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const { minHeight, width } = SIZE_DIMENSIONS[size];

  const isInArticle = size === "in-article" || slot === AD_SLOTS.blogInArticle;

  if (isInArticle) {
    return (
      <div
        ref={rootRef}
        className={className}
        role="complementary" aria-label="Advertisement"
        style={{ minHeight, background: "#f3f4f6", maxWidth: "100%", overflow: "hidden" }}
      >
        <ins
          className="adsbygoogle"
          style={{ display: "block", textAlign: "center", minHeight, maxWidth: "100%", ...style }}
          data-ad-layout="in-article"
          data-ad-format="fluid"
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slot}
        />
      </div>
    );
  }

  return (
    <div
      ref={rootRef}
      className={className}
      role="complementary" aria-label="Advertisement"
      style={{
        minHeight,
        width,
        maxWidth: "100%",
        overflow: "hidden",
        background: "#f3f4f6",
      }}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight, width, maxWidth: "100%", ...style }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        data-ad-format={format}
        {...(layout ? { "data-ad-layout": layout } : {})}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}

/**
 * Default ad slot IDs. Replace these with real slot IDs created in your
 * Google AdSense dashboard (Ads → By ad unit → Display ads). Until you do,
 * ad units render as empty/blank space.
 */
export const AD_SLOTS = {
  // Rectangle 300x250
  inContent: "1789774134",
  belowDownload: "1789774134",
  // In-article fluid
  blogInArticle: "9292859633",
  // Leaderboard 728x90
  blogTop: "8554493033",
  blogBottom: "8554493033",
  // Sidebar 300x600
  sidebar: "1514441961",
} as const;