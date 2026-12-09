import { SITE_URL } from "@/lib/site-url";
const BASE = SITE_URL;

export const HREFLANG_ALTERNATES = [
  { hreflang: "en", path: "/" },
  { hreflang: "es", path: "/es" },
  { hreflang: "id", path: "/id" },
  { hreflang: "pt", path: "/pt" },
  { hreflang: "vi", path: "/vn" },
  { hreflang: "th", path: "/th" },
  { hreflang: "de", path: "/de" },
  { hreflang: "x-default", path: "/" },
] as const;

export function hreflangLinks() {
  return HREFLANG_ALTERNATES.map((a) => ({
    rel: "alternate" as const,
    hrefLang: a.hreflang,
    href: `${BASE}${a.path}`,
  }));
}