import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/youtube-shorts-downloader";
const TITLE = "YouTube Shorts Downloader — Coming Soon | SnapTok";
const DESC = "SnapTok YouTube Shorts downloader — download YouTube Shorts in HD MP4. Launching Q3 2026. Join the waitlist.";

export const Route = createFileRoute("/youtube-shorts-downloader")({
  head: () =>
    buildContentHead({
      url: URL,
      title: TITLE,
      description: DESC,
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
      h1="YouTube Shorts Downloader — Coming Q3 2026"
      intro="SnapTok is building a free, no-watermark YouTube Shorts downloader. Save HD Shorts as MP4 or extract audio as MP3 — no app, no signup. Launching Q3 2026."
      sections={[
        {
          h2: "What you'll be able to do",
          list: [
            "Download any public YouTube Short as HD MP4",
            "Extract audio from a Short as MP3",
            "Save Shorts directly to your iPhone Camera Roll or Android Gallery",
            "Bulk download multiple Shorts at once",
            "No app, no signup, no daily limit",
          ],
        },
        {
          h2: "Why we're building this",
          body: (
            <>
              <p>YouTube Shorts has become the third-largest short-video platform in the world after TikTok and Instagram Reels. Creators repost their best Shorts to TikTok and Reels for cross-platform reach, but YouTube does not provide an official download button for public Shorts.</p>
              <p>The SnapTok YouTube Shorts downloader will work exactly like our existing tools: paste the Short URL, pick HD MP4 or MP3, save. No watermark added by us.</p>
            </>
          ),
        },
        {
          h2: "In the meantime — what works today",
          body: <p>While we finish the YouTube Shorts release, you can download videos from every other major platform right now using the rest of SnapTok.</p>,
        },
      ]}
      faqs={[
        { q: "When does the YouTube Shorts downloader launch?", a: "We are targeting Q3 2026 for the public release of the SnapTok YouTube Shorts downloader." },
        { q: "Will it be free?", a: "Yes. The YouTube Shorts downloader will be 100% free with no signup, no app and no daily limit — the same model as the rest of SnapTok." },
        { q: "Can I download private YouTube Shorts?", a: "No. SnapTok will only support publicly accessible Shorts. Private, age-gated and members-only videos will not be supported." },
        { q: "Will it work on iPhone and Android?", a: "Yes. SnapTok runs entirely in the browser, so any iPhone or Android phone with Safari or Chrome will be able to download YouTube Shorts at launch." },
      ]}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "TikTok Downloader" },
        { to: "/instagram-downloader", label: "Instagram Reels Downloader" },
        { to: "/facebook-video-downloader", label: "Facebook Video Downloader" },
        { to: "/twitter-video-downloader", label: "X (Twitter) Video Downloader" },
      ]}
    />
  );
}