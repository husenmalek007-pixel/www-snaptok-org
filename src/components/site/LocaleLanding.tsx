import { Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { DownloaderForm } from "./DownloaderForm";
import type { LocaleContent } from "@/lib/locales";
import { AdSlot, AD_SLOTS } from "./AdSlot";

export function LocaleLanding({ content }: { content: LocaleContent }) {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
        />
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:py-28">
          <p className="inline-flex items-center rounded-full border border-border/60 bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            {content.badge}
          </p>
          <h1 className="mt-5 text-balance text-5xl font-bold tracking-tight md:text-6xl">
            {content.h1}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
            {content.subtitle}
          </p>
          <div className="mt-8">
            <DownloaderForm placeholder={content.placeholder} ctaLabel={content.ctaLabel} />
          </div>
          <p className="mt-4 text-xs font-medium text-muted-foreground">
            {content.trustHeading}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {content.trustStats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border/60 bg-card p-4 text-center"
            >
              <strong className="block text-2xl font-bold tracking-tight text-foreground">
                {s.value}
              </strong>
              <span className="mt-1 block text-xs text-muted-foreground">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-center text-2xl font-semibold tracking-tight">
          {content.platformsHeading}
        </h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {content.platforms.map((p) => (
            <Link
              key={p.path}
              to={p.path}
              className="group rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
            >
              <p className="font-medium group-hover:text-primary">{p.name}</p>
              <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <h2 className="text-center text-3xl font-semibold tracking-tight">{content.featuresHeading}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {content.features.map((f) => (
            <div key={f.title} className="rounded-xl border border-border/60 bg-card p-6">
              <CheckCircle2 className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12">
          <AdSlot slot={AD_SLOTS.inContent} />
        </div>
      </section>

      <section className="border-t border-border/60 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-semibold tracking-tight">{content.stepsHeading}</h2>
          <ol className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-3">
            {content.steps.map((s, i) => (
              <li key={s.title} className="relative rounded-xl border border-border/60 bg-card p-6">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="text-center text-3xl font-semibold tracking-tight">{content.faqHeading}</h2>
        <div className="mt-8 divide-y divide-border/60 rounded-xl border border-border/60 bg-card">
          {content.faqs.map((f) => (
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
    </div>
  );
}