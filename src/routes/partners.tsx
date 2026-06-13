import { createFileRoute } from "@tanstack/react-router";

type Partner = {
  name: string;
  url: string;
  description: string;
};

const PARTNERS: Partner[] = [
  {
    name: "1Directory.org",
    url: "https://www.1directory.org/",
    description: "General web directory listing useful websites and tools.",
  },
  {
    name: "Johnny List",
    url: "https://www.johnnylist.org/",
    description: "Free web directory for quality websites.",
  },
  {
    name: "GoWWWList",
    url: "https://www.gowwwlist.com/",
    description: "Human-edited web directory of useful sites.",
  },
  {
    name: "Web Guiding",
    url: "https://www.webguiding.net/",
    description: "Curated directory of internet resources and tools.",
  },
  {
    name: "One Cool Dir",
    url: "https://www.onecooldir.com/",
    description: "Free general web directory.",
  },
  {
    name: "Royal Directory",
    url: "https://www.royaldirectory.biz/",
    description: "Quality business and tools web directory.",
  },
];

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partners & Friends — SnapTok" },
      {
        name: "description",
        content:
          "SnapTok partners and recommended tools. Free TikTok, Instagram, Facebook and X video downloader resources.",
      },
      { property: "og:title", content: "Partners & Friends — SnapTok" },
      {
        property: "og:description",
        content: "Recommended tools and partner sites of SnapTok.org.",
      },
      { property: "og:url", content: "https://snaptok.org/partners" },
    ],
    links: [{ rel: "canonical", href: "https://snaptok.org/partners" }],
  }),
  component: PartnersPage,
});

function PartnersPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold tracking-tight">Partners & Friends</h1>
      <p className="mt-4 text-muted-foreground">
        SnapTok proudly partners with the following tools and websites. If you'd
        like to exchange a link, email{" "}
        <a className="text-primary underline" href="mailto:partners@snaptok.org">
          partners@snaptok.org
        </a>{" "}
        with your site URL, a short description, and the page where our link is
        published.
      </p>

      <div className="mt-10 rounded-xl border border-border/60 bg-card p-6">
        <h2 className="text-xl font-semibold">Link to SnapTok</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Use any of the following HTML snippets on your site:
        </p>
        <pre className="mt-4 overflow-x-auto rounded-md bg-muted p-4 text-xs">
{`<a href="https://snaptok.org/" title="SnapTok — TikTok Downloader Without Watermark">
  SnapTok — Free TikTok Downloader
</a>`}
        </pre>
        <pre className="mt-3 overflow-x-auto rounded-md bg-muted p-4 text-xs">
{`<a href="https://snaptok.org/tiktok-downloader">TikTok Video Downloader HD</a>`}
        </pre>
      </div>

      <h2 className="mt-12 text-2xl font-semibold">Our Partners</h2>
      {PARTNERS.length === 0 ? (
        <p className="mt-4 text-sm text-muted-foreground">
          We're currently accepting new partners. Reach out via email above.
        </p>
      ) : (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {PARTNERS.map((p) => (
            <li
              key={p.url}
              className="rounded-xl border border-border/60 bg-card p-5"
            >
              <a
                href={p.url}
                target="_blank"
                rel="external noopener"
                className="font-medium text-primary hover:underline"
              >
                {p.name}
              </a>
              <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}