import { lazy, Suspense } from "react";

type AdSlotProps = {
  slot: string;
  format?: string;
  layout?: string;
  responsive?: boolean;
  className?: string;
  style?: React.CSSProperties;
  size?: "leaderboard" | "rectangle" | "sidebar" | "in-article";
};

const LazyAdSlotImpl = lazy(async () => {
  const mod = await import("./AdSlot");
  return { default: mod.AdSlot };
});

const AD_SLOT_IDS = {
  inContent: "1789774134",
  belowDownload: "1789774134",
  blogInArticle: "9292859633",
  blogTop: "8554493033",
  blogBottom: "8554493033",
  sidebar: "1514441961",
} as const;

export const LAZY_AD_SLOTS = AD_SLOT_IDS;

export function LazyAdSlot(props: AdSlotProps) {
  const size = props.size ?? "rectangle";
  const minHeight = size === "leaderboard" ? 90 : size === "sidebar" ? 600 : 250;

  return (
    <Suspense
      fallback={
        <div
          className={props.className}
          role="complementary" aria-label="Advertisement"
          style={{ minHeight, background: "#f3f4f6", maxWidth: "100%", overflow: "hidden", ...props.style }}
        />
      }
    >
      <LazyAdSlotImpl {...props} />
    </Suspense>
  );
}