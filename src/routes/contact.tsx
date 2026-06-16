import { createFileRoute, Link } from "@tanstack/react-router";
import { Mail, Shield, FileText } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact SnapTok — Support, Feedback, Partnerships" },
      { name: "description", content: "Get in touch with the SnapTok team for support, feedback, DMCA, or partnerships." },
      { property: "og:title", content: "Contact SnapTok" },
      { property: "og:url", content: "https://snaptok.org/contact" },
    ],
    links: [{ rel: "canonical", href: "https://snaptok.org/contact" }],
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
