const BASE = "https://www.snaptok.org";

export const HREFLANG_ALTERNATES = [
  { hreflang: "en", path: "/" },
  { hreflang: "es", path: "/es" },
  { hreflang: "id", path: "/id" },
  { hreflang: "pt", path: "/pt" },
  { hreflang: "x-default", path: "/" },
] as const;

export function hreflangLinks() {
  return HREFLANG_ALTERNATES.map((a) => ({
    rel: "alternate" as const,
    hreflang: a.hreflang,
    href: `${BASE}${a.path}`,
  }));
}