import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/snaptik-shopee-video";
const TITLE = "Download Shopee Video with Snaptik Alternative (2026) — Free HD";
const DESC = "SnapTik does not support Shopee. Here is the free way to download Shopee live videos, product clips and Shopee Video posts in HD MP4 — no watermark, no app.";
const STEPS = [
  { title: "Open the Shopee video or Shopee Live replay", body: "In the Shopee app or shopee.com, open the video, tap Share, then Copy link." },
  { title: "Paste the Shopee link into SnapTok", body: "Go to snaptok.org, paste the URL into the box, and press Download." },
  { title: "Save the clean MP4", body: "Pick HD, tap Download, and the file lands in your camera roll or downloads folder." },
];
const FAQS = [
  { q: "Does SnapTik download Shopee videos?", a: "No. SnapTik is TikTok-only. For Shopee product clips or Shopee Live replays, use a multi-platform downloader like SnapTok — it accepts Shopee, TikTok, Douyin, Instagram and more from the same box." },
  { q: "Can I download Shopee Live replays?", a: "Yes, if the seller published the replay to their Shopee Video feed. Copy the replay link from the seller's profile and paste it into SnapTok." },
  { q: "Will the video have a Shopee watermark?", a: "SnapTok grabs the original MP4 stream Shopee serves. If the seller uploaded a clean file it will be watermark-free; if Shopee overlaid a badge it stays baked in — no downloader can strip a pixel-level overlay." },
  { q: "Is downloading Shopee videos legal?", a: "For personal viewing, yes in most jurisdictions. Do not re-upload a seller's product video as your own or use it in ads without permission." },
  { q: "Do I need an app?", a: "No. SnapTok runs entirely in your browser on iPhone, Android, Mac and Windows." },
];

export const Route = createFileRoute("/blog/snaptik-shopee-video")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "Download Shopee video (SnapTik alternative)",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Snaptik Shopee video", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Snaptik Shopee video" }]}
      h1="Snaptik for Shopee video: what to use instead (2026)"
      intro="SnapTik is a TikTok-only downloader — it cannot save Shopee product clips or Shopee Live replays. Here is the free, browser-based workaround that pulls a clean Shopee MP4 in seconds."
      sections={[
        { h2: "Why SnapTik fails on Shopee links", body: "SnapTik's extractor only parses tiktok.com and vm.tiktok.com URLs. Paste a shopee.co.id, shopee.sg or shopee.com.my link and it returns 'invalid URL'. You need a multi-platform tool that speaks Shopee's video CDN." },
        { h2: "3-step Shopee download", steps: STEPS },
        { h2: "Works with every Shopee region", list: [
          "Shopee Indonesia (shopee.co.id)",
          "Shopee Malaysia (shopee.com.my)",
          "Shopee Singapore (shopee.sg)",
          "Shopee Philippines (shopee.ph)",
          "Shopee Thailand (shopee.co.th)",
          "Shopee Vietnam (shopee.vn)",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/blog/snaptik-alternative", label: "Full SnapTik alternative comparison" },
        { to: "/tiktok-downloader", label: "TikTok downloader" },
        { to: "/douyin-downloader", label: "Douyin downloader" },
      ]}
    />
  );
}