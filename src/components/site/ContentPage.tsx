import { Link } from "@tanstack/react-router";
import { ReactNode } from "react";
import { DownloaderForm } from "./DownloaderForm";

export interface ContentSection {
  h2: string;
  body?: ReactNode;
  list?: string[];
  steps?: { title: string; body: string }[];
}

export interface ContentPageProps {
  breadcrumb: { label: string; to?: string }[];
  h1: string;
  intro: string;
  showDownloader?: boolean;
  downloaderPlaceholder?: string;
  sections: ContentSection[];
  faqs?: { q: string; a: string }[];
  relatedLinks?: { to: string; label: string }[];
}

export function ContentPage(p: ContentPageProps) {
  return (
    <div className="bg-background">
      <section className="border-b border-border/60">
        <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              {p.breadcrumb.map((b, i) => (
                <li key={i} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {b.to ? (
                    <Link to={b.to} className="hover:text-foreground hover:underline">{b.label}</Link>
                  ) : (
                    <span className="text-foreground" aria-current="page">{b.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">{p.h1}</h1>
          <p className="speakable mt-4 max-w-2xl text-lg text-muted-foreground">{p.intro}</p>
          {p.showDownloader && (
            <div className="mt-8">
              <DownloaderForm placeholder={p.downloaderPlaceholder ?? "Paste any video link"} />
            </div>
          )}
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-12">
        {p.sections.map((s) => (
          <section key={s.h2} className="mb-10">
            <h2 className="text-2xl font-semibold tracking-tight">{s.h2}</h2>
            {s.body && <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/90">{s.body}</div>}
            {s.list && (
              <ul className="mt-4 list-disc space-y-2 pl-6 text-base text-foreground/90">
                {s.list.map((l) => <li key={l}>{l}</li>)}
              </ul>
            )}
            {s.steps && (
              <ol className="mt-4 space-y-4">
                {s.steps.map((st, i) => (
                  <li key={st.title} className="rounded-lg border border-border/60 bg-card p-4">
                    <div className="flex items-start gap-3">
                      <span className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{i + 1}</span>
                      <div>
                        <h3 className="font-semibold">{st.title}</h3>
                        <p className="mt-1 text-sm text-muted-foreground">{st.body}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
        ))}

        {p.faqs && p.faqs.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
            <div className="mt-6 divide-y divide-border/60 rounded-xl border border-border/60 bg-card">
              {p.faqs.map((f) => (
                <details key={f.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                    {f.q}
                    <span className="text-muted-foreground transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {p.relatedLinks && p.relatedLinks.length > 0 && (
          <section className="mt-12 border-t border-border/60 pt-8">
            <h2 className="text-lg font-semibold tracking-tight">Related tools</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.relatedLinks.map((r) => (
                <Link key={r.to} to={r.to} className="rounded-lg border border-border/60 bg-card p-4 transition-colors hover:border-primary/50 hover:bg-accent">
                  <p className="font-medium">{r.label}</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}

export function buildContentHead(opts: {
  url: string;
  title: string;
  description: string;
  faqs?: { q: string; a: string }[];
  breadcrumb: { name: string; url: string }[];
  steps?: { title: string; body: string }[];
  articleHeadline?: string;
}) {
  const scripts: { type: "application/ld+json"; children: string }[] = [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: opts.breadcrumb.map((b, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: b.name,
          item: b.url,
        })),
      }),
    },
  ];
  if (opts.faqs && opts.faqs.length > 0) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: opts.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    });
  }
  if (opts.steps && opts.steps.length > 0) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: opts.title,
        description: opts.description,
        step: opts.steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.body,
        })),
      }),
    });
  }
  if (opts.articleHeadline) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: opts.articleHeadline,
        description: opts.description,
        author: { "@type": "Organization", name: "SnapTok" },
        publisher: {
          "@type": "Organization",
          name: "SnapTok",
          logo: { "@type": "ImageObject", url: "https://snaptok.org/assets/snaptok-logo.png" },
        },
        mainEntityOfPage: opts.url,
        datePublished: "2026-01-15",
        dateModified: "2026-06-22",
      }),
    });
  }
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: opts.url },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: opts.url }],
    scripts,
  };
}