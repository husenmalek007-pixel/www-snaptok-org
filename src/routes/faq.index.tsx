import { createFileRoute, Link } from "@tanstack/react-router";

const URL = "https://www.snaptok.org/faq";
const TITLE = "SnapTok FAQ — Answers to Common TikTok Downloader Questions";
const DESC = "Answers to the most-asked questions about downloading TikTok, Instagram, Facebook and YouTube videos — free, without watermark, no app.";

const QUESTIONS: { to: string; q: string; a: string }[] = [
  { to: "/faq/how-to-save-tiktok-video", q: "How do I save a TikTok video?", a: "Copy the link, paste it into SnapTok, tap Download HD." },
  { to: "/faq/tiktok-downloader-without-watermark", q: "How do I download TikTok without watermark?", a: "SnapTok returns the clean source MP4 with no TikTok logo overlay." },
  { to: "/faq/how-to-download-instagram-reels", q: "How do I download Instagram Reels?", a: "Paste the Reel URL into SnapTok — MP4 HD, no login." },
  { to: "/faq/is-it-legal-to-download-tiktok", q: "Is it legal to download TikTok videos?", a: "Personal use of public videos is generally fine — respect copyright." },
  { to: "/faq/best-free-video-downloader", q: "What is the best free video downloader?", a: "SnapTok covers TikTok, Instagram, Facebook, X, Pinterest and more — free." },
  { to: "/faq/does-tiktok-notify-screen-recording", q: "Does TikTok notify when you screen record or download?", a: "No. TikTok does not send any notification for downloads or screen recordings." },
  { to: "/faq/how-to-download-tiktok-sound", q: "How do I download a TikTok sound as MP3?", a: "Paste the TikTok link into the MP3 tool — 320 kbps audio, free." },
  { to: "/faq/can-you-download-private-tiktok-videos", q: "Can you download private TikTok videos?", a: "No third-party tool can. SnapTok only downloads public videos." },
  { to: "/faq/how-to-download-tiktok-slideshow", q: "How do I download a TikTok photo slideshow?", a: "Paste the slideshow link — SnapTok saves each image as a JPG plus the audio." },
];

export const Route = createFileRoute("/faq/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: QUESTIONS.map((q) => ({
            "@type": "Question",
            name: q.q,
            acceptedAnswer: { "@type": "Answer", text: q.a },
          })),
        }),
      },
    ],
  }),
  component: FAQHub,
});

function FAQHub() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 md:py-24">
      <nav className="text-sm text-muted-foreground">
        <Link to="/" className="hover:text-foreground">Home</Link> <span className="mx-2">/</span> <span>FAQ</span>
      </nav>
      <h1 className="mt-4 text-balance text-4xl font-bold tracking-tight md:text-5xl">
        SnapTok FAQ — answers to every TikTok downloader question
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Short, direct answers to the questions people ask most about downloading TikTok, Instagram, Facebook and YouTube videos without a watermark.
      </p>

      <div className="mt-10 grid gap-4">
        {QUESTIONS.map((q) => (
          <Link
            key={q.to}
            to={q.to}
            className="block rounded-xl border border-border/60 bg-card p-5 transition-colors hover:border-foreground/40"
          >
            <h2 className="text-lg font-semibold">{q.q}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{q.a}</p>
            <span className="mt-3 inline-block text-sm text-primary">Read full answer →</span>
          </Link>
        ))}
      </div>

      <section className="mt-16 rounded-2xl border border-border/60 bg-card p-6">
        <h2 className="text-2xl font-semibold">Still stuck?</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Open the <Link to="/tiktok-downloader" className="text-primary underline">TikTok downloader</Link>,
          the <Link to="/tiktok-to-mp3" className="text-primary underline">TikTok to MP3</Link> tool,
          or <Link to="/contact" className="text-primary underline">contact us</Link> and we'll answer within a day.
        </p>
      </section>
    </div>
  );
}