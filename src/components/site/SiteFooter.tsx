import { Link } from "@tanstack/react-router";
import { AVAILABLE_PLATFORMS } from "@/lib/platforms";

const LANGUAGES = [
  { label: "English", to: "/" },
  { label: "Español", to: "/es" },
  { label: "Bahasa Indonesia", to: "/id" },
  { label: "Português", to: "/pt" },
  { label: "Tiếng Việt", to: "/vn" },
  { label: "ไทย", to: "/th" },
  { label: "Deutsch", to: "/de" },
] as const;

const FOOTER_GUIDES = [
  {
    to: "/blog/how-to-download-tiktok-videos-without-watermark-2026",
    label: "TikTok without watermark",
  },
  {
    to: "/blog/best-tiktok-downloader-2026",
    label: "Best TikTok downloader",
  },
  {
    to: "/blog/tiktok-to-mp3-converter-free-2026",
    label: "TikTok to MP3",
  },
  {
    to: "/blog/ssstik-alternative-free-tiktok-downloader",
    label: "Best ssstik alternative",
  },
  {
    to: "/blog/snaptik-alternative",
    label: "SnapTik alternative",
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/60 bg-muted/30">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-5">
        <div>
          <p className="font-semibold">SnapTok</p>
          <p className="mt-2 text-sm text-muted-foreground">
            SnapTok is the free{" "}
            <Link to="/" className="font-medium text-foreground hover:text-primary">
              snap TikTok downloader
            </Link>
            {" "}— HD MP4, no watermark. Also saves Instagram, Facebook, X and Pinterest.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Powered by{" "}
            <a
              href="https://www.snaptok.org"
              rel="dofollow"
              className="font-medium text-foreground hover:text-primary"
            >
              Snaptok
            </a>
            {" "}— the{" "}
            <a
              href="https://www.snaptok.org"
              rel="dofollow"
              className="hover:text-foreground"
            >
              Snaptok Tech Platform
            </a>
            .
          </p>
        </div>
        <div>
          <p className="text-sm font-medium">Downloaders</p>
          <ul className="mt-3 space-y-2 text-sm">
            {AVAILABLE_PLATFORMS.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link to={p.path === "/tiktok-video-downloader-hd" ? "/tiktok-downloader" : p.path} className="text-muted-foreground hover:text-foreground">
                  {p.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">More</p>
          <ul className="mt-3 space-y-2 text-sm">
            {AVAILABLE_PLATFORMS.slice(5).map((p) => (
              <li key={p.slug}>
                <Link to={p.path === "/tiktok-video-downloader-hd" ? "/tiktok-downloader" : p.path} className="text-muted-foreground hover:text-foreground">
                  {p.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Guides</p>
          <ul className="mt-3 space-y-2 text-sm">
            {FOOTER_GUIDES.map((g) => (
              <li key={g.to}>
                <Link to={g.to} className="text-muted-foreground hover:text-foreground">
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium">Legal</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/about" className="hover:text-foreground">About</Link>
            </li>
            <li>
              <Link to="/blog" className="hover:text-foreground">Blog</Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-foreground">FAQ</Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-foreground">Privacy</Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-foreground">Terms</Link>
            </li>
            <li>
              <Link to="/dmca" className="hover:text-foreground">DMCA</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-foreground">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-6">
        <p className="text-sm font-medium">Languages</p>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {LANGUAGES.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="text-muted-foreground hover:text-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SnapTok. Not affiliated with TikTok, Meta, X or Pinterest.{" "}
        <a
          href="https://www.snaptok.org"
          rel="dofollow"
          className="underline-offset-4 hover:text-foreground hover:underline"
        >
          Visit Snaptok
        </a>
        .
      </div>
    </footer>
  );
}