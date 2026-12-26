import { SITE_URL } from "@/lib/site-url";
import type { PlatformConfig } from "./platforms";
import { PLATFORM_ANSWERS } from "./platform-answers";

const BASE = SITE_URL;

const AUTHOR = {
  "@type": "Organization",
  name: "SnapTok editorial team",
  url: `${BASE}/about`,
};

const PUBLISHER = {
  "@type": "Organization",
  name: "SnapTok",
  url: `${BASE}/`,
  logo: { "@type": "ImageObject", url: `${BASE}/assets/snaptok-logo.png` },
};

const TODAY = "2026-07-09";

/** Head for platforms SnapTok cannot download from yet: no app or article schema. */
function unsupportedHead(p: PlatformConfig, url: string) {
  return {
    meta: [
      { title: p.title },
      { name: "description", content: p.description },
      { property: "og:title", content: p.title },
      { property: "og:description", content: p.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: p.title },
      { name: "twitter:description", content: p.description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: p.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  };
}

export function platformHead(p: PlatformConfig) {
  const ogTitle = p.ogTitle ?? p.title;
  const ogDescription = p.ogDescription ?? p.description;
  const url = `${BASE}${p.path}`;
  const answer = PLATFORM_ANSWERS[p.slug];
  if (p.unsupported) return unsupportedHead(p, url);
  return {
    meta: [
      { title: p.title },
      { name: "description", content: p.description },
      { property: "og:title", content: ogTitle },
      { property: "og:description", content: ogDescription },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: ogTitle },
      { name: "twitter:description", content: ogDescription },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: p.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
            { "@type": "ListItem", position: 2, name: p.name, item: url },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: p.name,
          applicationCategory: "MultimediaApplication",
          operatingSystem: "Web, Android, iOS, Windows, macOS",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${url}#webpage`,
          url,
          name: p.title,
          description: answer ?? p.description,
          inLanguage: "en",
          isPartOf: { "@type": "WebSite", name: "SnapTok", url: `${BASE}/` },
          primaryImageOfPage: { "@type": "ImageObject", url: `${BASE}/assets/snaptok-logo.png` },
          dateModified: TODAY,
          reviewedBy: AUTHOR,
          lastReviewed: TODAY,
          speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["h1", "h2", ".speakable"],
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: p.title,
          description: answer ?? p.description,
          author: AUTHOR,
          publisher: PUBLISHER,
          dateModified: TODAY,
          mainEntityOfPage: url,
          image: `${BASE}/assets/snaptok-logo.png`,
        }),
      },
    ],
  };
}