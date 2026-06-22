import { Link } from "@tanstack/react-router";
import logoUrl from "@/assets/snaptok-logo.png";

const NAV = [
  { to: "/tiktok-downloader", label: "TikTok" },
  { to: "/instagram-downloader", label: "Instagram" },
  { to: "/facebook-video-downloader", label: "Facebook" },
  { to: "/twitter-video-downloader", label: "X" },
  { to: "/pinterest-downloader", label: "Pinterest" },
  { to: "/blog", label: "Blog" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <img
            src={logoUrl}
            alt="SnapTok social media downloader logo"
            width={32}
            height={32}
            fetchPriority="high"
            decoding="async"
            className="h-8 w-8 rounded-lg shadow-sm"
          />
          <span className="bg-gradient-to-r from-violet-600 via-pink-500 to-orange-500 bg-clip-text text-transparent">
            SnapTok
          </span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm md:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
              activeProps={{ className: "rounded-md px-3 py-1.5 bg-accent text-accent-foreground" }}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://snaptok.org"
            rel="dofollow"
            className="ml-2 rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            title="Snaptok Tech Platform"
          >
            Visit Snaptok
          </a>
        </nav>
      </div>
    </header>
  );
}