import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/download-youtube-videos-free";
const TITLE = "Can SnapTok Download YouTube Videos? Not Yet";
const DESC = "SnapTok does not support YouTube videos or Shorts yet.";

const FAQS = [
  { q: "Can SnapTok download YouTube videos?", a: "No. YouTube is not supported yet." },
  { q: "Are YouTube Shorts supported?", a: "No. YouTube Shorts are not supported yet either." },
  { q: "Can SnapTok convert YouTube to MP3?", a: "No. YouTube audio is not supported yet either." },
];

export const Route = createFileRoute("/blog/download-youtube-videos-free")({
  head: () =>
    buildContentHead({
      url: URL,
      title: TITLE,
      description: DESC,
      articleHeadline: TITLE,
      faqs: FAQS,
      breadcrumb: [
        { name: "Home", url: "https://www.snaptok.org/" },
        { name: "Blog", url: "https://www.snaptok.org/blog" },
        { name: "Download YouTube Videos", url: URL },
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Download YouTube Videos" }]}
      h1="Can SnapTok download YouTube videos?"
      intro="No. SnapTok does not support YouTube videos or Shorts yet."
      sections={[
        { h2: "What this means", body: <p>Pasting a YouTube link into SnapTok is not a supported way to save a video or its audio. This page will be updated if that changes.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/youtube-shorts-downloader", label: "YouTube Shorts: not supported yet" },
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
      ]}
    />
  );
}
