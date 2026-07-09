import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/faq/does-tiktok-notify-screen-recording";
const TITLE = "Does TikTok Notify When You Screen Record or Download? (2026)";
const DESC = "No — TikTok does not notify the creator when you screen record, save, or download a video. Here is exactly what TikTok can and cannot see.";
const FAQS = [
  { q: "Does TikTok notify when you screen record?", a: "No. TikTok has no screen-recording notification for videos, Lives or stories. The creator receives nothing when you record their content." },
  { q: "Does TikTok notify when you download a video?", a: "No. Downloads via the official Save button, screen recording, or a tool like SnapTok are all silent — creators are not alerted." },
  { q: "Can TikTok see who screen recorded a Live?", a: "No. TikTok does not surface screen-recording data for Lives to the host, unlike some private messaging apps." },
  { q: "Does TikTok notify screenshots?", a: "No. Screenshots of videos, profiles, or comments are not tracked and no notification is sent to anyone." },
  { q: "What does TikTok notify creators about?", a: "Creators only see aggregate stats: view counts, likes, shares, favorites and comments. Individual saver identities are not shared." },
];

export const Route = createFileRoute("/faq/does-tiktok-notify-screen-recording")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC,
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "FAQ", url: "https://www.snaptok.org/faq" },
      { name: "Does TikTok notify screen recording", url: URL },
    ],
    faqs: FAQS,
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "FAQ", to: "/faq" }, { label: "TikTok notifications" }]}
      h1="Does TikTok notify when you screen record or download?"
      intro="Short answer: no. TikTok does not send any notification when you screen record a video, save it, download it through the app, or use a third-party tool like SnapTok. The creator only ever sees aggregate stats."
      sections={[
        { h2: "What TikTok never notifies about", list: [
          "Screen recording a public video, Live, or story",
          "Downloading with the app's Save button (when the creator allows it)",
          "Downloading through a browser tool such as SnapTok",
          "Taking a screenshot of a profile, comment, or DM",
          "Watching a video multiple times",
        ] },
        { h2: "What TikTok does show creators", list: [
          "Total view count on a video",
          "Aggregate likes, comments, shares and saves",
          "Follower gain / loss",
          "Nothing about the identity of individual savers or downloaders",
        ] },
        { h2: "Download safely without notifying anyone", body: "Open the TikTok downloader, paste the link, tap Download HD. The saved MP4 has no watermark and the creator is not alerted in any way." },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/tiktok-downloader", label: "Open the TikTok Downloader" },
        { to: "/faq/tiktok-downloader-without-watermark", label: "Download TikTok without watermark" },
        { to: "/blog/does-tiktok-notify-downloads", label: "Full guide: what TikTok notifies" },
      ]}
    />
  );
}