import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect, useRef, useId } from "react";
import { Menu, X } from "lucide-react";
import logoUrl from "@/assets/snaptok-logo.webp";
import { LanguageSwitcher } from "./LanguageSwitcher";

const NAV = [
  { to: "/tiktok-downloader", label: "TikTok" },
  { to: "/instagram-downloader", label: "Instagram" },
  { to: "/facebook-video-downloader", label: "Facebook" },
  { to: "/twitter-video-downloader", label: "X" },
  { to: "/pinterest-downloader", label: "Pinterest" },
  { to: "/youtube-downloader", label: "YouTube" },
  { to: "/reddit-video-downloader", label: "Reddit" },
  { to: "/blog", label: "Blog" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  // Body scroll lock while drawer open
  useEffect(() => {
    if (!open) return;
    const { style } = document.body;
    const prevOverflow = style.overflow;
    const prevPaddingRight = style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    style.overflow = "hidden";
    if (scrollbar > 0) style.paddingRight = `${scrollbar}px`;
    return () => {
      style.overflow = prevOverflow;
      style.paddingRight = prevPaddingRight;
    };
  }, [open]);

  // Keyboard: Escape closes; Tab cycles within the drawer
  useEffect(() => {
    if (!open) return;
    const getFocusable = (): HTMLElement[] => {
      if (!panelRef.current) return [];
      return Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );
    };
    getFocusable()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // Defer to nested popovers (e.g. language listbox) if they're open
        if (panelRef.current?.querySelector('[role="listbox"]')) return;
        e.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <img
            src={logoUrl}
            alt="SnapTok logo"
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
            href="https://www.snaptok.org"
            rel="dofollow"
            className="ml-2 rounded-md px-3 py-1.5 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
            title="Snaptok Tech Platform"
          >
            Visit Snaptok
          </a>
          <LanguageSwitcher />
        </nav>
        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div
          id={panelId}
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-border/60 bg-background max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain"
        >
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                activeProps={{ className: "px-4 py-3 text-sm bg-accent text-accent-foreground" }}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="https://www.snaptok.org"
              rel="dofollow"
              onClick={() => setOpen(false)}
              className="px-4 py-3 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
              title="Snaptok Tech Platform"
            >
              Visit Snaptok
            </a>
            <div className="border-t border-border/60 px-4 py-3">
              <LanguageSwitcher onNavigate={() => setOpen(false)} />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}