import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — SnapTok" },
      { name: "description", content: "SnapTok terms of service: acceptable use, disclaimers, and user responsibilities." },
      { property: "og:title", content: "Terms of Service — SnapTok" },
      { property: "og:type", content: "website" },
      { property: "og:description", content: "SnapTok terms of service: acceptable use, disclaimers, and user responsibilities." },
      { property: "og:url", content: "https://www.snaptok.org/terms" },
    ],
    
    links: [{ rel: "canonical", href: "https://www.snaptok.org/terms" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Terms of Service — SnapTok",
          description: "SnapTok terms of service: acceptable use, disclaimers, and user responsibilities.",
          url: "https://www.snaptok.org/terms",
          isPartOf: { "@type": "WebSite", name: "SnapTok", url: "https://www.snaptok.org/" },
        }),
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 prose prose-neutral dark:prose-invert">
      <h1>Terms of Service</h1>
      <p>Last updated: June 16, 2026</p>
      <p>
        By using SnapTok ("the Service") you agree to these Terms. If you do not agree, do not use the Service.
      </p>
      <h2>1. Acceptable Use</h2>
      <p>
        SnapTok is provided as a free tool to download publicly available media for personal, non-commercial use. You
        agree not to use the Service to download or distribute content you do not have permission to use, including
        copyrighted material without authorization.
      </p>
      <h2>2. No Affiliation</h2>
      <p>
        SnapTok is an independent project and is not affiliated with, endorsed by, or sponsored by TikTok, Meta
        (Instagram, Facebook), X, Pinterest, or any other platform.
      </p>
      <h2>3. Disclaimer</h2>
      <p>
        The Service is provided "as is" without warranty of any kind. We do not guarantee uptime, accuracy, or that any
        specific video will be downloadable.
      </p>
      <h2>4. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by law, SnapTok shall not be liable for any indirect, incidental, or
        consequential damages arising from your use of the Service.
      </p>
      <h2>5. Copyright</h2>
      <p>
        See our <Link to="/dmca">DMCA Policy</Link> for copyright takedown procedures.
      </p>
      <h2>6. Changes</h2>
      <p>We may update these Terms at any time. Continued use of the Service constitutes acceptance of the updated Terms.</p>
      <h2>7. Contact</h2>
      <p>
        Questions? <Link to="/contact">Contact us</Link>.
      </p>
    </main>
  );
}
