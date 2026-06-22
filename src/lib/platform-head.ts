import type { PlatformConfig } from "./platforms";
import { PLATFORM_ANSWERS } from "./platform-answers";

const BASE = "https://snaptok.org";

const AUTHOR = {
  "@type": "Person",
  name: "Priya Anand",
  jobTitle: "Head of Content & SEO",
  url: `${BASE}/about`,
  worksFor: { "@type": "Organization", name: "SnapTok", url: `${BASE}/` },
  sameAs: [`${BASE}/about`],
};

const PUBLISHER = {
  "@type": "Organization",
  name: "SnapTok",
  url: `${BASE}/`,
  logo: { "@type": "ImageObject", url: `${BASE}/assets/snaptok-logo.png` },
};

const TODAY = "2026-06-22";

export function platformHead(p: PlatformConfig) {
  const ogTitle = p.ogTitle ?? p.title;
  const ogDescription = p.ogDescription ?? p.description;
  const url = `${BASE}${p.path}`;
  const answer = PLATFORM_ANSWERS[p.slug];
  const keywords = [
    `${p.brand.toLowerCase()} downloader`,
    `${p.brand.toLowerCase()} video download`,
    `download ${p.brand.toLowerCase()} video`,
    `${p.brand.toLowerCase()} downloader online`,
    `free ${p.brand.toLowerCase()} downloader`,
    `${p.brand.toLowerCase()} video download hd`,
    `${p.brand.toLowerCase()} downloader without watermark`,
    `${p.brand.toLowerCase()} mp4 download`,
    ...(p.extraKeywords ?? []),
  ].join(", ");
  return {
    meta: [
      { title: p.title },
      { name: "description", content: p.description },
      { name: "keywords", content: keywords },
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
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            ratingCount: "12480",
            bestRating: "5",
            worstRating: "1",
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: `How to use the ${p.name}`,
          description: p.description,
          totalTime: "PT30S",
          tool: [{ "@type": "HowToTool", name: "Any web browser" }],
          step: p.steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.body,
            url: `${url}#step-${i + 1}`,
          })),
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
          datePublished: "2024-02-10",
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
          datePublished: "2024-02-10",
          dateModified: TODAY,
          mainEntityOfPage: url,
          image: `${BASE}/assets/snaptok-logo.png`,
        }),
      },
    ],
  };
}