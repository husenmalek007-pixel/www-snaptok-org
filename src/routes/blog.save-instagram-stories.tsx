import { createFileRoute } from "@tanstack/react-router";
import { ContentPage, buildContentHead } from "@/components/site/ContentPage";

const URL = "https://www.snaptok.org/blog/save-instagram-stories";
const TITLE = "Can SnapTok Save Instagram Stories? Not Yet";
const DESC = "SnapTok does not support Instagram Stories yet. Public Instagram Reels and posts have their own downloader pages.";

const FAQS = [
  { q: "Can SnapTok save Instagram Stories?", a: "No. Instagram Stories are not supported yet." },
  { q: "Are Instagram Highlights supported?", a: "No. Highlights are saved Stories, and Instagram Stories are not supported yet." },
];

export const Route = createFileRoute("/blog/save-instagram-stories")({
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
        { name: "Save Instagram Stories", url: URL },
      ],
    }),
  component: Page,
});

function Page() {
  return (
    <ContentPage
      breadcrumb={[{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: "Save Instagram Stories" }]}
      h1="Can SnapTok save Instagram Stories?"
      intro="No. SnapTok does not support Instagram Stories yet."
      sections={[
        { h2: "What this means", body: <p>SnapTok cannot view or download Instagram Stories or Highlights right now. This page will be updated if that changes.</p> },
        { h2: "What you can use instead", body: <p>For public Reels, use the <a className="underline" href="/reels-downloader">Reels downloader</a>. For public posts and photos, use the <a className="underline" href="/instagram-downloader">Instagram downloader</a>.</p> },
      ]}
      faqs={FAQS}
      relatedLinks={[
        { to: "/instagram-downloader", label: "Instagram Downloader" },
        { to: "/reels-downloader", label: "Reels Downloader" },
      ]}
    />
  );
}
