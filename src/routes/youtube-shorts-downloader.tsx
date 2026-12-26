import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/youtube-shorts-downloader";
const TITLE = "YouTube Shorts Downloader — Not Supported Yet | SnapTok";
const DESC = "SnapTok does not support YouTube Shorts yet.";

const FAQS = [
  { q: "Does SnapTok support YouTube Shorts?", a: "No. YouTube Shorts are not supported yet." },
  { q: "Are regular YouTube videos supported?", a: "No. YouTube is not supported yet." },
];

export const Route = createFileRoute("/youtube-shorts-downloader")({
  head: () =>
    buildContentHead({
      url: URL,
      title: TITLE,
      description: DESC,
      faqs: FAQS,
      breadcrumb: [
        { name: "Home", url: "https://www.snaptok.org/" },
        { name: "YouTube Shorts Downloader", url: URL },
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "YouTube Shorts Downloader" }]}
      h1="YouTube Shorts Downloader: not supported yet"
      intro="SnapTok does not support YouTube Shorts yet. This page will be updated if that changes."
      sections={[
        { h2: "What this means", body: <p>SnapTok cannot save YouTube Shorts as video or audio right now.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/instagram-downloader", label: "Instagram Reels Downloader" },
        { to: "/facebook-video-downloader", label: "Facebook Video Downloader" },
        { to: "/twitter-video-downloader", label: "X (Twitter) Video Downloader" },
      ]}
    />
  );
}
