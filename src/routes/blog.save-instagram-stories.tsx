import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/save-instagram-stories";
const TITLE = "How to Save Instagram Stories (2026 Guide, No Login)";
const DESC = "Save Instagram Stories anonymously before they expire — free, no login, no app. Works on iPhone, Android and desktop. Updated for 2026.";

const STEPS = [
  { title: "Open snaptok.org/story-downloader", body: "Open the Story downloader in any browser." },
  { title: "Enter the Instagram username", body: "Type the @ username of the public account whose Stories you want to save." },
  { title: "Tap Load Stories", body: "All active Stories from that account appear as thumbnails." },
  { title: "Tap Download on any Story", body: "Save individual Stories as MP4 (video) or JPG (image). All anonymous — the owner is not notified." },
];

const FAQS = [
  { q: "Can you save Instagram Stories?", a: "Yes. snaptok.org/story-downloader fetches active Stories from any public account — anonymously, before they expire after 24 hours." },
  { q: "Will the account owner know I saved their Story?", a: "No. SnapTok does not appear in the Story viewer list — fully anonymous." },
  { q: "Can I save Stories from private accounts?", a: "Only if you follow the account; otherwise Instagram blocks access to Stories from private accounts." },
  { q: "Can I save expired Stories?", a: "Only if the creator added them to a Highlight — Highlights stay visible past 24 hours and can be saved the same way." },
  { q: "What format do saved Stories use?", a: "Video Stories save as MP4, image Stories save as JPG, in original resolution." },
  { q: "Is it free?", a: "Yes. snaptok.org is free with no signup, no daily limit and no app install." },
];

export const Route = createFileRoute("/blog/save-instagram-stories")({
  head: () => buildContentHead({ url: URL, title: TITLE, description: DESC, articleHeadline: TITLE, steps: STEPS, faqs: FAQS, breadcrumb: [{ name: "Home", url: "https://www.snaptok.org/" }, { name: "Blog", url: "https://www.snaptok.org/blog" }, { name: TITLE, url: URL }] }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Save Instagram Stories" }]}
      h1="How to Save Instagram Stories"
      intro="Instagram Stories disappear after 24 hours — save them before they vanish with snaptok.org/story-downloader. Free, anonymous, no login, no app."
      sections={[
        { h2: "Step-by-step", steps: STEPS },
        { h2: "Why save Stories?", list: [
          "Archive your favourite brand's announcements",
          "Save a friend's birthday Story before it expires",
          "Keep tutorial sequences from creators",
          "Build a swipe file of design inspiration",
        ] },
        { h2: "Save Highlights too", body: <p>Highlights are saved Stories that stay on a profile permanently. Open the Highlight on instagram.com, copy the URL, paste into <a className="underline" href="/story-downloader">snaptok.org/story-downloader</a> — each Story in the Highlight downloads individually.</p> },
        { h2: "Anonymous Story viewer", body: <p>Want to just watch Stories anonymously without saving? snaptok.org/story-downloader shows them inline — no view counted in the owner's viewer list.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/story-downloader", label: "Story Downloader" },
        { to: "/instagram-downloader", label: "Instagram Downloader" },
        { to: "/reels-downloader", label: "Reels Downloader" },
      ]}
    />
  );
}