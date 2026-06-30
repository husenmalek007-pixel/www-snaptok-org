import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/how-to-download-instagram-reels-on-pc";
const TITLE = "How to Download Instagram Reels on PC (Windows & Mac) — SnapTok";
const DESC = "Download Instagram Reels on Windows or Mac in HD MP4 — no software, no signup. Works in Chrome, Edge, Safari and Firefox.";
const STEPS = [
  { title: "Open the Reel on instagram.com", body: "In your browser on PC, open the Reel you want to save. Copy the URL from the address bar." },
  { title: "Open snaptok.org/reels-downloader", body: "Open a new tab and visit the SnapTok Reels downloader." },
  { title: "Paste and tap Download HD", body: "Paste the Reel URL, choose HD MP4, and the file saves to your Downloads folder." },
];
const FAQS = [
  { q: "Can I download Instagram Reels on Windows PC?", a: "Yes. Paste any public Reel URL into snaptok.org/reels-downloader in Chrome, Edge or Firefox and tap Download HD." },
  { q: "Does it work on Mac?", a: "Yes — Safari, Chrome and Firefox on macOS all work. The MP4 saves to your Downloads folder." },
  { q: "Do I need to install software?", a: "No. SnapTok runs entirely in your browser. No exe, no dmg, no extension required." },
  { q: "Can I download private Reels?", a: "No. SnapTok only works on public Instagram Reels." },
];

export const Route = createFileRoute("/blog/how-to-download-instagram-reels-on-pc")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC, steps: STEPS, faqs: FAQS,
    articleHeadline: "How to download Instagram Reels on PC",
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Blog", url: "https://www.snaptok.org/blog" },
      { name: "Download Instagram Reels on PC", url: URL },
    ],
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download Reels on PC" }]}
      h1="How to download Instagram Reels on PC (Windows & Mac)"
      intro="No need for a Chrome extension or desktop app. Paste any public Reel URL into SnapTok and save it as HD MP4 in seconds."
      sections={[
        { h2: "3-step guide on PC", steps: STEPS },
        { h2: "Browsers supported", list: [
          "Google Chrome (Windows / Mac)",
          "Microsoft Edge (Windows)",
          "Safari (Mac)",
          "Firefox, Brave, Opera, Arc",
        ] },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/reels-downloader", label: "Open the Reels Downloader" },
        { to: "/instagram-downloader", label: "Instagram Downloader" },
        { to: "/story-downloader", label: "Instagram Story Downloader" },
      ]}
    />
  );
}