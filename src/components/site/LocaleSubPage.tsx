import { Link } from "@tanstack/react-router";
import { DownloaderForm } from "./DownloaderForm";
import type { LocaleSubPageContent } from "@/lib/locale-subpages";

export function LocaleSubPage({ content }: { content: LocaleSubPageContent }) {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-4 py-16 text-center md:py-24">
        <Link to={content.backTo} className="text-sm text-muted-foreground hover:text-foreground">
          {content.backLabel}
        </Link>
        <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">
          {content.h1}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
          {content.subtitle}
        </p>
        {!content.unsupported && (
          <div className="mt-8">
            <DownloaderForm placeholder={content.placeholder} ctaLabel={content.ctaLabel} />
          </div>
        )}
      </section>

      <section className="mx-auto max-w-3xl px-4 pb-12">
        <p className="text-base leading-relaxed text-muted-foreground">{content.intro}</p>
      </section>

      {!content.unsupported && (
        <>
          <section className="mx-auto max-w-5xl px-4 pb-16">
            <div className="grid gap-4 sm:grid-cols-2">
              {content.features.map((f) => (
                <div key={f.title} className="rounded-xl border border-border/60 bg-card p-5">
                  <h2 className="text-lg font-semibold">{f.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{f.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-3xl px-4 pb-16">
            <h2 className="text-2xl font-semibold tracking-tight">3 steps</h2>
            <ol className="mt-6 space-y-4">
              {content.steps.map((s, i) => (
                <li key={s.title} className="rounded-xl border border-border/60 bg-card p-5">
                  <h3 className="text-base font-semibold">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
                </li>
              ))}
            </ol>
          </section>
        </>
      )}

      <section className="mx-auto max-w-3xl px-4 pb-24">
        <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
        <div className="mt-6 space-y-3">
          {content.faqs.map((f) => (
            <details key={f.q} className="group rounded-xl border border-border/60 bg-card p-4">
              <summary className="cursor-pointer text-sm font-semibold">{f.q}</summary>
              <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
