import { useEffect, useRef } from "react";

const ADSENSE_CLIENT = "ca-pub-6690601935118649";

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
  size?: "leaderboard" | "rectangle" | "sidebar";
}

const SIZE_MIN_HEIGHT: Record<NonNullable<Props["size"]>, number> = {
  leaderboard: 90, // 728x90
  rectangle: 250, // 300x250
  sidebar: 600, // 300x600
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

  useEffect(() => {
    if (pushed.current) return;
    pushed.current = true;
    try {
      // @ts-expect-error - adsbygoogle is injected by the AdSense script
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      // Ignore — most often a missing/blocked AdSense script in dev.
      console.warn("AdSense push failed", err);
    }
  }, []);

  const minHeight = SIZE_MIN_HEIGHT[size];

  return (
    <div
      className={className}
      aria-label="Advertisement"
      style={{
        minHeight,
        background: "#f3f4f6",
      }}
    >
      <ins
        className="adsbygoogle"
        style={{ display: "block", minHeight, ...style }}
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
  inContent: "1234567890",
  belowDownload: "1234567891",
  blogTop: "1234567892",
  blogInArticle: "1234567893",
  blogBottom: "1234567894",
  sidebar: "1234567895",
} as const;