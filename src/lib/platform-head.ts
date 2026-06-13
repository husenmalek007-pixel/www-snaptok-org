import type { PlatformConfig } from "./platforms";

const BASE = "https://snaptok.org";

export function platformHead(p: PlatformConfig) {
  const ogTitle = p.ogTitle ?? p.title;
  const ogDescription = p.ogDescription ?? p.description;
  const url = `${BASE}${p.path}`;
  const keywords = [
    `${p.brand.toLowerCase()} downloader`,
    `${p.brand.toLowerCase()} video download`,
    `download ${p.brand.toLowerCase()} video`,
    `${p.brand.toLowerCase()} downloader online`,
    `free ${p.brand.toLowerCase()} downloader`,
    `${p.brand.toLowerCase()} video download hd`,
    `${p.brand.toLowerCase()} downloader without watermark`,
    `${p.brand.toLowerCase()} mp4 download`,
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
          "@type": "HowTo",
          name: `How to download ${p.brand} videos with SnapTok`,
          step: p.steps.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.title,
            text: s.body,
          })),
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
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", ratingCount: "5240" },
        }),
      },
    ],
  };
}