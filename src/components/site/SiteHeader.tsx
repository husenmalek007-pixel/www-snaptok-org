import { Link } from "@tanstack/react-router";
import { Download } from "lucide-react";

const NAV = [
  { to: "/tiktok-downloader", label: "TikTok" },
  { to: "/instagram-downloader", label: "Instagram" },
  { to: "/facebook-video-downloader", label: "Facebook" },
  { to: "/twitter-video-downloader", label: "X" },
  { to: "/pinterest-downloader", label: "Pinterest" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Download className="h-4 w-4" />
          </span>
          <span>SnapTok</span>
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
        </nav>
      </div>
    </header>
  );
}