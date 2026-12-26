import { createFileRoute, Link } from "@tanstack/react-router";
import { Shield, Zap, Globe, Heart, Code2 } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About SnapTok — Mission & Editorial Standards" },
      {
        name: "description",
        content:
          "About SnapTok, the free TikTok downloader. Our mission, editorial standards, privacy stance and copyright policy.",
      },
      { property: "og:title", content: "About SnapTok — Mission & Editorial Standards" },
      {
        property: "og:description",
        content:
          "About SnapTok — the free HD downloader for TikTok, Instagram, Facebook, X and Pinterest.",
      },
      { property: "og:url", content: "https://www.snaptok.org/about" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://www.snaptok.org/about" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About SnapTok",
          url: "https://www.snaptok.org/about",
          mainEntity: {
            "@type": "Organization",
            name: "SnapTok",
            url: "https://www.snaptok.org/",
            logo: "https://www.snaptok.org/assets/snaptok-logo.png",
            foundingDate: "2023-09-01",
            description:
              "SnapTok is a free online video downloader for TikTok, Instagram, Facebook, X (Twitter) and Pinterest, focused on HD MP4 output without watermark.",
            sameAs: [
              "https://github.com/snaptokorg",
              "https://www.linkedin.com/company/snaptok/",
            ],
            contactPoint: [
              { "@type": "ContactPoint", contactType: "customer support", email: "support@snaptok.org" },
              { "@type": "ContactPoint", contactType: "DMCA / copyright", email: "dmca@snaptok.org" },
              { "@type": "ContactPoint", contactType: "privacy", email: "privacy@snaptok.org" },
            ],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.snaptok.org/" },
            { "@type": "ListItem", position: 2, name: "About", item: "https://www.snaptok.org/about" },
          ],
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> <span className="mx-1">/</span> About
      </nav>

      <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">
        About SnapTok
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        SnapTok is a free online video downloader. It helps creators, journalists, educators and everyday viewers save TikTok, Instagram, Facebook,
        X (Twitter) and Pinterest content in original HD quality — without watermarks, apps or sign-ups.
      </p>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Our mission</h2>
        <p className="mt-3 text-muted-foreground">
          Short-form video has become the dominant medium of the 2020s, but the tools to <em>save</em>{" "}
          it lag behind. Most downloaders bury you in pop-ups, force apps onto your phone, or quietly
          re-encode videos into watermarked, low-bitrate MP4s. We started SnapTok in 2023 because we
          believed creators and viewers deserved a tool that simply returns the original file — no
          quality loss, no surveillance, no friction.
        </p>
        <p className="mt-3 text-muted-foreground">
          Three years and tens of millions of downloads later, our mission hasn't changed: keep
          SnapTok free, keep it fast, and keep it honest about what's possible (and what isn't) when
          you download social-media content.
        </p>
      </section>

      <section className="mt-12 grid gap-4 sm:grid-cols-2">
        <Pillar icon={<Zap className="h-5 w-5" />} title="Fast by default">
          Served from a global edge network with no conversion queue. No queues,
          no waiting room, no "premium" tier that unlocks normal speed.
        </Pillar>
        <Pillar icon={<Shield className="h-5 w-5" />} title="Private by design">
          We don't store the videos you download or the links you paste. No account is ever required.
          Read our <Link to="/privacy" className="underline">privacy policy</Link> for the full picture.
        </Pillar>
        <Pillar icon={<Globe className="h-5 w-5" />} title="Built for every device">
          Works in Safari on iPhone, Chrome on Android, and every desktop browser. No browser
          extension, no desktop app, no APK side-loading.
        </Pillar>
        <Pillar icon={<Heart className="h-5 w-5" />} title="Made for creators">
          Designed in close consultation with TikTok and Instagram creators who needed a reliable
          way to archive their own work and re-share clips across platforms.
        </Pillar>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Who writes this site</h2>
        <p className="mt-3 text-muted-foreground">
          Articles, tutorials and tool pages on this site are published by the SnapTok editorial team.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Editorial standards</h2>
        <p className="mt-3 text-muted-foreground">
          We publish how-to guides, comparison reviews and platform-policy explainers. Every piece
          follows a strict editorial process:
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-muted-foreground">
          <li>
            <strong className="text-foreground">First-hand testing.</strong> Tutorials are written
            by someone who personally performed the download on iPhone, Android <em>and</em> desktop —
            never from a press release or a competitor's documentation.
          </li>
          <li>
            <strong className="text-foreground">Authorship.</strong> Articles are published under the
            name "SnapTok editorial team".
          </li>
          <li>
            <strong className="text-foreground">Sources and disclosure.</strong> We link to primary
            sources (TikTok's developer docs, Instagram's Help Center, EU DSA filings) and disclose
            any commercial relationship in the article header.
          </li>
          <li>
            <strong className="text-foreground">Dated updates.</strong> When a platform changes its
            API or watermark behavior, we update the article and surface the change in a "Last
            updated" stamp at the top of the page.
          </li>
          <li>
            <strong className="text-foreground">Corrections.</strong> If we get something wrong,
            email <a href="mailto:support@snaptok.org" className="underline">support@snaptok.org</a>{" "}
            and we'll post a correction within 72 hours.
          </li>
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">How we handle copyright</h2>
        <p className="mt-3 text-muted-foreground">
          SnapTok is a tool, not a content host. We do not store, index or redistribute the videos
          you download — every request is processed and discarded. That said, the videos themselves
          are copyrighted by their original creators. Please only download content you have
          permission to use, your own content, or content covered by fair use / fair dealing in your
          jurisdiction.
        </p>
        <p className="mt-3 text-muted-foreground">
          Rights-holders can file a takedown via our{" "}
          <Link to="/dmca" className="underline">DMCA policy</Link>.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">How SnapTok pays the bills</h2>
        <p className="mt-3 text-muted-foreground">
          SnapTok is free for end users. We cover edge bandwidth, infrastructure and salaries through
          a small number of clearly-labelled display ads (served via Google AdSense) and affiliate
          relationships with creator-tool vendors we genuinely use. We never sell your data, and we
          never bid on personally-identifiable signals.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight">Get in touch</h2>
        <p className="mt-3 text-muted-foreground">
          The fastest way to reach us is by email. We read every message and aim to reply within
          24–72 hours on business days.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          <ContactLink icon={<Code2 className="h-4 w-4" />} label="Support" email="support@snaptok.org" />
          <ContactLink icon={<Shield className="h-4 w-4" />} label="DMCA" email="dmca@snaptok.org" />
          <ContactLink icon={<Heart className="h-4 w-4" />} label="Privacy" email="privacy@snaptok.org" />
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          Need a downloader right now?{" "}
          <Link to="/" className="font-medium text-primary hover:underline">
            Go back to the homepage
          </Link>{" "}
          and paste a link.
        </p>
      </section>
    </main>
  );
}

function Pillar({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card p-5">
      <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
        {icon}
      </div>
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}

function ContactLink({ icon, label, email }: { icon: React.ReactNode; label: string; email: string }) {
  return (
    <li className="rounded-lg border border-border/60 bg-card p-3">
      <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-muted-foreground">
        {icon} {label}
      </div>
      <a href={`mailto:${email}`} className="mt-1 block text-sm font-medium text-primary hover:underline">
        {email}
      </a>
    </li>
  );
}