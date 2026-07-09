import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/faq/is-it-legal-to-download-tiktok";
const TITLE = "Is It Legal to Download TikTok Videos? (2026) — SnapTok";
const DESC = "Is it legal to download TikTok videos? In most countries it is legal for personal, non-commercial use of public videos. Redistribution requires the creator's permission.";
const FAQS = [
  { q: "Is it legal to download TikTok videos?", a: "Yes — in most countries it is legal to download a publicly posted TikTok video for personal, non-commercial use. Re-uploading or commercial reuse requires the original creator's permission and may breach TikTok's Terms of Service or copyright law." },
  { q: "Is it legal to repost TikTok videos to Instagram?", a: "Only with the original creator's permission. Reposting someone else's video without credit or consent can violate copyright and platform rules." },
  { q: "Does TikTok know if I download a video?", a: "No. SnapTok fetches the public TikTok stream without signing in to your TikTok account. TikTok cannot identify the downloader from a third-party tool." },
  { q: "Is downloading age-restricted TikTok videos legal?", a: "Age-restricted, region-locked and private content cannot be downloaded through SnapTok, and trying to bypass those restrictions may violate the law in your country." },
];

export const Route = createFileRoute("/faq/is-it-legal-to-download-tiktok")({
  head: () => buildContentHead({
    url: URL, title: TITLE, description: DESC,
    breadcrumb: [
      { name: "Home", url: "https://www.snaptok.org/" },
      { name: "Is it legal to download TikTok", url: URL },
    ],
    faqs: FAQS,
  }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Is it legal to download TikTok videos?" }]}
      h1="Is it legal to download TikTok videos?"
      intro="In most jurisdictions, downloading a publicly posted TikTok video for personal, non-commercial use is legal. Reposting or commercial reuse requires the creator's permission and may breach copyright."
      sections={[
        { h2: "What is generally allowed", list: [
          "Saving a public TikTok to your own device for offline viewing",
          "Saving your own TikTok videos as a backup",
          "Educational or commentary use that qualifies as fair use / fair dealing in your country",
        ] },
        { h2: "What you should not do", list: [
          "Repost someone else's video without credit and permission",
          "Use a downloaded video commercially without a license",
          "Try to download private, age-gated or region-locked content",
        ] },
        { h2: "SnapTok's position", body: <p>SnapTok only works on public TikTok content and does not store the videos you download. You are responsible for how you use the file. When in doubt, ask the creator before reposting.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/dmca", label: "DMCA / copyright policy" },
        { to: "/terms", label: "Terms of use" },
        { to: "/is-snaptok-safe", label: "Is SnapTok safe?" },
      ]}
    />
  );
}