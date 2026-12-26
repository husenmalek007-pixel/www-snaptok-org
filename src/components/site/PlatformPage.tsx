import { Link } from "@tanstack/react-router";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { DownloaderForm } from "./DownloaderForm";
import { AVAILABLE_PLATFORMS, type PlatformConfig } from "@/lib/platforms";
import { PLATFORM_ANSWERS } from "@/lib/platform-answers";
import { PLATFORM_EXTRAS } from "@/lib/platform-extras";
import { AdSlot, AD_SLOTS } from "./AdSlot";
import { RELATED_GUIDES_BY_PLATFORM } from "@/lib/related-guides";

const LAST_UPDATED = "June 16, 2026";

interface Props {
  platform: PlatformConfig;
}


function UnsupportedPlatformPage({ platform }: Props) {
  return (
    <div className="bg-background">
      <section className="mx-auto max-w-4xl px-4 py-16 text-center md:py-24">
        <nav aria-label="Breadcrumb" className="mb-4 flex justify-center">
          <ol className="flex items-center gap-2 text-xs text-muted-foreground">
            <li>
              <Link to="/" className="hover:text-foreground hover:underline">Home</Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-foreground">{platform.name}</li>
          </ol>
        </nav>
        <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight md:text-6xl">
          {platform.name}: not supported yet
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
          {platform.faqs[0].a} This page will be updated if that changes.
        </p>
      </section>
      <section className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="text-center text-3xl font-semibold tracking-tight">Frequently asked questions</h2>
        <dl className="mt-8 divide-y divide-border/60 rounded-xl border border-border/60 bg-card">
          {platform.faqs.map((f) => (
            <div key={f.q} className="p-5">
              <dt className="font-medium">{f.q}</dt>
              <dd className="mt-2 text-sm text-muted-foreground">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="border-t border-border/60 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-semibold tracking-tight">Other downloaders</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {AVAILABLE_PLATFORMS.map((p) => (
              <Link
                key={p.slug}
                to={p.path}
                className="rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
              >
                <p className="font-medium">{p.shortName}</p>
                <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function PlatformPage({ platform }: Props) {
  if (platform.unsupported) return <UnsupportedPlatformPage platform={platform} />;
  const others = AVAILABLE_PLATFORMS.filter((p) => p.slug !== platform.slug);
  const answer = PLATFORM_ANSWERS[platform.slug];
  const extra = PLATFORM_EXTRAS[platform.slug];
  const guides = RELATED_GUIDES_BY_PLATFORM[platform.slug] ?? [];
  return (
    <div className="bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
        />
        <div className="mx-auto max-w-4xl px-4 py-16 text-center md:py-24">
          <nav aria-label="Breadcrumb" className="mb-4 flex justify-center">
            <ol className="flex items-center gap-2 text-xs text-muted-foreground">
              <li>
                <Link to="/" className="hover:text-foreground hover:underline">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="text-foreground">{platform.brand} downloader</li>
            </ol>
          </nav>
          <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight md:text-6xl">
            {platform.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-lg text-muted-foreground">
            {platform.tagline}
          </p>
          <div className="mt-8">
            <DownloaderForm placeholder={`Paste ${platform.brand} link, e.g. ${platform.urlExample}`} />
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            By using this site you agree to our Terms and confirm you have the right to download the content.
          </p>
          <aside
            aria-label="Key takeaway"
            className="mx-auto mt-8 max-w-2xl rounded-xl border border-primary/30 bg-primary/5 p-4 text-left"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Summary — key takeaway
            </p>
            <p className="mt-1 text-sm text-foreground">
              <strong>Summary (short answer):</strong> SnapTok's {platform.name.toLowerCase()} is a
              free, browser-based tool that saves {platform.brand} videos as HD MP4 files without a
              watermark — no app, no signup, no login. Paste a public {platform.brand} link and the
              download starts right away — no conversion queue.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              <strong>Audience &amp; use case:</strong> built for content creators archiving their
              own {platform.brand} posts, social-media marketers repurposing UGC in the marketing
              industry, journalists citing source clips, teachers and students in education building
              media-literacy lessons, and everyday viewers saving public videos for offline use.{" "}
              <strong>Decision context:</strong> use it when you need a watermark-free MP4 in under
              2 seconds without installing an app or creating an account.
            </p>
          </aside>
        </div>
      </section>

      {/* AEO answer block — quotable, 134-167 words, marked .speakable for AI engines */}
      {answer && (
        <section className="mx-auto max-w-3xl px-4 pt-12">
          <div className="rounded-xl border border-border/60 bg-card p-6">
            <h2 className="text-xl font-semibold tracking-tight">
              What is the {platform.name}?
            </h2>
            <p className="speakable mt-3 text-base leading-relaxed text-foreground/90">
              {answer}
            </p>
            <div className="mt-4 flex items-start gap-2 border-t border-border/60 pt-4 text-xs text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
              <span>
                <strong className="text-foreground">Editorial standards:</strong> SnapTok tests
                every downloader against the live platform before publishing. We do not download
                private content, store user files, or track what you paste. Read our{" "}
                <Link to="/about" className="underline">editorial process</Link> and{" "}
                <Link to="/privacy" className="underline">privacy policy</Link>.
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-semibold tracking-tight">Why use our {platform.shortName} downloader</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {platform.features.map((f) => (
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

      {/* How it works */}
      <section className="border-t border-border/60 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-3xl font-semibold tracking-tight">
            How to download from {platform.brand}
          </h2>
          <ol className="mx-auto mt-10 grid max-w-4xl gap-6 md:grid-cols-3">
            {platform.steps.map((s, i) => (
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

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        {/* Verifiable capability facts — no unaudited usage stats or reviews. */}
        <div className="mb-14 grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { v: "Free", l: "no account required" },
            { v: "HD", l: `original ${platform.shortName} MP4` },
            { v: "MP3", l: "audio-only option" },
            { v: "0", l: "files stored on our servers" },
          ].map((s) => (
            <div key={s.l} className="rounded-xl border border-border/60 bg-card p-4 text-center">
              <strong className="block text-2xl font-bold tracking-tight text-foreground">{s.v}</strong>
              <span className="mt-1 block text-xs text-muted-foreground">{s.l}</span>
            </div>
          ))}
        </div>

        <h2 className="text-center text-3xl font-semibold tracking-tight">Frequently asked questions</h2>
        <div className="mt-8 divide-y divide-border/60 rounded-xl border border-border/60 bg-card">
          {platform.faqs.map((f) => (
            <details key={f.q} className="group p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {f.q}
                <span className="text-muted-foreground transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted-foreground">
                <strong className="text-foreground">Short answer:</strong> {f.a}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          <strong className="text-foreground">Sources &amp; references:</strong>{" "}
          <a
            href="https://www.tiktok.com/legal/page/global/terms-of-service/en"
            rel="nofollow noopener"
            target="_blank"
            className="underline hover:text-foreground"
          >
            {platform.brand} / TikTok Terms of Service
          </a>
          ,{" "}
          <a
            href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a#download"
            rel="nofollow noopener"
            target="_blank"
            className="underline hover:text-foreground"
          >
            MDN: HTML download attribute
          </a>
          ,{" "}
          <a
            href="https://web.dev/articles/vitals"
            rel="nofollow noopener"
            target="_blank"
            className="underline hover:text-foreground"
          >
            Google web.dev: Core Web Vitals
          </a>
          , and{" "}
          <a
            href="https://en.wikipedia.org/wiki/MP4_file_format"
            rel="nofollow noopener"
            target="_blank"
            className="underline hover:text-foreground"
          >
            Wikipedia: MP4 file format
          </a>
          .
        </p>
        <div className="mt-12">
          <AdSlot slot={AD_SLOTS.inContent} size="rectangle" />
        </div>
      </section>

      {/* Other platforms */}
      <section className="border-t border-border/60 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-center text-2xl font-semibold tracking-tight">Other downloaders</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((p) => (
              <Link
                key={p.slug}
                to={p.path}
                className="rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
              >
                <p className="font-medium">{p.shortName}</p>
                <p className="mt-1 text-xs text-muted-foreground">{p.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="border-t border-border/60">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-center text-2xl font-semibold tracking-tight">
              Related {platform.shortName} guides
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-center text-sm text-muted-foreground">
              Deep-dive tutorials and troubleshooting from the SnapTok editorial team.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <Link
                  key={g.to}
                  to={g.to}
                  className="rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-primary/50 hover:bg-accent"
                >
                  <p className="font-medium">{g.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{g.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {extra && (
        <section className="border-t border-border/60">
          <div className="mx-auto max-w-3xl px-4 py-16 space-y-12">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                {extra.howToTitle}
              </h2>
              <ol className="mt-6 space-y-5">
                {extra.howToSteps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="grid h-8 w-8 flex-shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-semibold">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {s.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                {extra.whyTitle}
              </h2>
              <ul className="mt-6 space-y-4">
                {extra.whyBullets.map((b) => (
                  <li key={b.title} className="flex gap-3">
                    <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                    <div>
                      <h3 className="font-semibold">{b.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {b.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 divide-y divide-border/60 rounded-xl border border-border/60 bg-card">
                {extra.extraFaqs.map((f) => (
                  <details
                    key={f.q}
                    className="group p-5 [&_summary::-webkit-details-marker]:hidden"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                      {f.q}
                      <span className="text-muted-foreground transition group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}