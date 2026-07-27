import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Shield, FileText } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SnapTok — Support, Feedback, Partnerships" },
      { name: "description", content: "Get in touch with the SnapTok team for support, feedback, DMCA, or partnerships." },
      { property: "og:title", content: "Contact SnapTok" },
      { property: "og:type", content: "website" },
      { property: "og:description", content: "Get in touch with the SnapTok team for support, feedback, DMCA, or partnerships." },
      { property: "og:url", content: "https://www.snaptok.org/contact" },
    ],
    
    links: [{ rel: "canonical", href: "https://www.snaptok.org/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Contact SnapTok — Support, Feedback, Partnerships",
          description: "Get in touch with the SnapTok team for support, feedback, DMCA, or partnerships.",
          url: "https://www.snaptok.org/contact",
          isPartOf: { "@type": "WebSite", name: "SnapTok", url: "https://www.snaptok.org/" },
        }),
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight">Contact SnapTok</h1>
      <p className="mt-3 text-muted-foreground">
        We read every message. Pick the right inbox below for the fastest response.
      </p>

      <section className="mt-6 space-y-4 text-sm text-muted-foreground leading-relaxed">
        <p>
          SnapTok is a free HD video downloader used by creators, editors and
          everyday viewers across more than 90 countries to save TikTok, Instagram
          Reels, YouTube Shorts, Facebook, Twitter / X and Pinterest content. If
          something on the site is broken, slow, or just confusing, we want to hear
          about it — our small team triages every email and uses real user reports
          to prioritise the roadmap.
        </p>
        <p>
          For the fastest help, include the page URL you were on, the social
          network you tried to download from, the video link itself, your device
          and browser (for example "iPhone 15, Safari 17" or "Windows 11, Chrome
          120"), and a short description of what you expected versus what actually
          happened. A screenshot or short screen recording attached to the email
          helps us reproduce the issue much faster than a written description alone.
        </p>
        <p>
          Creators, agencies and tool builders — we're open to partnerships,
          guest tutorials on the <Link to="/blog" className="underline">blog</Link>,
          API integrations, and cross-promotion with adjacent products. Send a
          short pitch with links to your work and we'll reply with next steps if
          it's a fit. Press, podcast and interview requests are welcome too;
          please mention your outlet, deadline and angle so we can route the
          email to the right person.
        </p>
        <p>
          Copyright holders should use the dedicated DMCA inbox rather than
          general support so takedown requests aren't delayed in the regular
          queue. Privacy questions, data export requests and GDPR / CCPA
          enquiries go to the privacy inbox and are handled within statutory
          timeframes. For anything else — feature ideas, language requests, or
          just a thank-you note — general support is the right address.
        </p>
      </section>

      <div className="mt-8 grid gap-4">
        <Card
          icon={<Mail className="h-5 w-5" />}
          title="General support & feedback"
          email="support@snaptok.org"
          description="Bug reports, feature requests, partnership inquiries."
        />
        <Card
          icon={<Shield className="h-5 w-5" />}
          title="DMCA / copyright"
          email="dmca@snaptok.org"
          description={<>See our <Link to="/dmca" className="underline">DMCA policy</Link> for the full procedure.</>}
        />
        <Card
          icon={<FileText className="h-5 w-5" />}
          title="Privacy"
          email="privacy@snaptok.org"
          description="Data requests, GDPR / CCPA inquiries."
        />
      </div>

      <p className="mt-8 text-sm text-muted-foreground">
        We aim to respond within 24–72 hours on business days.
      </p>
    </main>
  );
}

function Card({
  icon,
  title,
  email,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  email: string;
  description: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border bg-card p-5">
      <div className="flex items-start gap-3">
        <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
          {icon}
        </div>
        <div className="flex-1">
          <h2 className="font-semibold">{title}</h2>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
          <a href={`mailto:${email}`} className="mt-2 inline-block text-sm font-medium text-primary hover:underline">
            {email}
          </a>
        </div>
      </div>
    </div>
  );
}
