import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — SnapTok" },
      { name: "description", content: "SnapTok privacy policy: what we collect, how we use it, your rights, and contact info." },
      { property: "og:title", content: "Privacy Policy — SnapTok" },
      { property: "og:type", content: "website" },
      { property: "og:description", content: "SnapTok privacy policy: what we collect, how we use it, your rights, and contact info." },
      { property: "og:url", content: "https://www.snaptok.org/privacy" },
    ],
    
    links: [{ rel: "canonical", href: "https://www.snaptok.org/privacy" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Privacy Policy — SnapTok",
          description: "SnapTok privacy policy: what we collect, how we use it, your rights, and contact info.",
          url: "https://www.snaptok.org/privacy",
          isPartOf: { "@type": "WebSite", name: "SnapTok", url: "https://www.snaptok.org/" },
        }),
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 prose prose-neutral dark:prose-invert">
      <h1>Privacy Policy</h1>
      <p>Last updated: December 26, 2026</p>

      <p>
        SnapTok ("we", "us") respects your privacy. This policy explains what data we collect when you use snaptok.org
        and how we use it.
      </p>

      <h2>1. What we collect</h2>
      <ul>
        <li><strong>URLs you submit</strong> — the video link you paste is sent to our server to fetch the media. We keep a log of submitted links with the platform, title, thumbnail link and result.</li>
        <li><strong>Hashed IP address</strong> — we store a hash of your IP address, not the address itself. We use it to apply the limit of 20 links per 10 minutes, and it is saved with the link log.</li>
        <li><strong>Anonymous analytics</strong> — page views, country, device type, referrer. No personal identifiers.</li>
        <li><strong>Cookies</strong> — only essential cookies for site functionality and (if you consent) advertising via Google AdSense.</li>
      </ul>

      <h2>2. What we don't collect</h2>
      <ul>
        <li>We do not require accounts or signups.</li>
        <li>We do not store downloaded video files on our servers.</li>
        <li>We do not sell your data to third parties.</li>
      </ul>

      <h2>3. Third-party services</h2>
      <p>
        We use Google AdSense and Google Ads for advertising, and Google Analytics and Google Tag Manager for site analytics. These services may set
        cookies governed by their own privacy policies.
      </p>

      <h2>4. Your rights (GDPR / CCPA)</h2>
      <p>
        You can request access to or deletion of any personal data we may hold. Email <a href="mailto:privacy@snaptok.org">privacy@snaptok.org</a>.
      </p>

      <h2>5. Children</h2>
      <p>SnapTok is not directed at children under 13. We do not knowingly collect data from children.</p>

      <h2>6. Changes</h2>
      <p>We may update this policy. Material changes will be noted at the top of this page.</p>

      <h2>7. Contact</h2>
      <p>
        Questions? <Link to="/contact">Contact us</Link> or email <a href="mailto:privacy@snaptok.org">privacy@snaptok.org</a>.
      </p>
    </main>
  );
}
