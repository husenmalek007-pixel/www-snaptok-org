import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Globe, ChevronDown } from "lucide-react";

export const LANGUAGES = [
  { code: "en", label: "English", path: "/" },
  { code: "es", label: "Español", path: "/es" },
  { code: "id", label: "Bahasa Indonesia", path: "/id" },
  { code: "pt", label: "Português", path: "/pt" },
  { code: "vn", label: "Tiếng Việt", path: "/vn" },
  { code: "th", label: "ไทย", path: "/th" },
  { code: "de", label: "Deutsch", path: "/de" },
] as const;

export type LanguageCode = (typeof LANGUAGES)[number]["code"];

/**
 * Detects the active locale from the current pathname.
 * Routes are English by default; /es, /id, /pt prefixes flag localized pages.
 */
export function detectLocale(pathname: string): LanguageCode {
  const seg = pathname.split("/")[1];
  if (seg === "es" || seg === "id" || seg === "pt" || seg === "vn" || seg === "th" || seg === "de") return seg;
  // /blog/es/* and /blog/pt/* are localized blog posts
  const parts = pathname.split("/");
  if (parts[1] === "blog" && (parts[2] === "es" || parts[2] === "pt" || parts[2] === "id")) {
    return parts[2] as LanguageCode;
  }
  return "en";
}

/**
 * Maps the current path to the same content in another locale when possible.
 * Falls back to the locale's landing page when no localized equivalent exists.
 */
export function mapPathToLocale(pathname: string, target: LanguageCode): string {
  const current = detectLocale(pathname);
  if (current === target) return pathname;

  // Strip current locale prefix to recover the canonical path
  let canonical = pathname;
  if (current !== "en") {
    if (pathname.startsWith(`/blog/${current}/`)) {
      canonical = pathname.replace(`/blog/${current}/`, "/blog/");
    } else if (pathname === `/${current}`) {
      canonical = "/";
    } else if (pathname.startsWith(`/${current}/`)) {
      canonical = pathname.slice(current.length + 1);
    }
  }

  if (target === "en") return canonical;
  // For localized targets, only landing pages are guaranteed to exist.
  return `/${target}`;
}

export function LanguageSwitcher({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const current = detectLocale(pathname);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        btnRef.current?.focus();
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        const items = Array.from(
          listRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? [],
        );
        if (!items.length) return;
        const idx = items.indexOf(document.activeElement as HTMLAnchorElement);
        const next =
          e.key === "ArrowDown"
            ? items[(idx + 1) % items.length]
            : items[(idx - 1 + items.length) % items.length];
        next.focus();
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    // Focus first item on open
    queueMicrotask(() => {
      listRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    });
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = LANGUAGES.find((l) => l.code === current) ?? LANGUAGES[0];

  return (
    <div ref={ref} className="relative">
      <button
        ref={btnRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Change language"
        className="inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      >
        <Globe className="h-4 w-4" />
        <span className="uppercase">{active.code}</span>
        <ChevronDown className="h-3 w-3" />
      </button>
      {open && (
        <ul
          ref={listRef}
          role="listbox"
          aria-label="Select language"
          className="absolute right-0 mt-1 w-44 overflow-hidden rounded-md border border-border bg-background shadow-lg"
        >
          {LANGUAGES.map((lang) => (
            <li key={lang.code} role="option" aria-selected={lang.code === current}>
              <Link
                to={mapPathToLocale(pathname, lang.code)}
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
                hrefLang={lang.code}
                className={`block px-3 py-2 text-sm hover:bg-accent ${lang.code === current ? "font-semibold text-accent-foreground" : "text-muted-foreground"}`}
              >
                {lang.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}