## SnapTok — Social Media Downloader (v1 build plan)

A production-quality public site + downloader pipeline + auth + admin, built on TanStack Start + Lovable Cloud. We'll prove the full pipeline end-to-end with **TikTok first**, then replicate to Instagram/Facebook/X/Pinterest in follow-up rounds.

### Important caveats (read first)
- **No watermark removal / no copyright bypass.** We surface what the third-party provider returns. Users are responsible for rights.
- **Real downloads need a provider API key.** I'll wire a pluggable extractor that calls a RapidAPI TikTok downloader (e.g. `tiktok-download-without-watermark`). You'll paste the RapidAPI key when prompted. Until then, the flow runs with a clearly-labeled mock response.
- **Runtime is Cloudflare Workers** (no Docker/Nginx/Redis). We get the equivalent: server functions, Postgres (Lovable Cloud), edge caching headers, CDN. Rate-limiting is ad-hoc per-IP in Postgres (no Redis primitive).
- **Ads/AdSense:** I'll add labeled ad slots in layout, but won't inject a real AdSense script until you provide a publisher ID and the site is approved.

---

### Scope of this build (v1)

**Public pages**
- `/` — Home: hero with URL paste + Download CTA, supported platforms, features, how-it-works, FAQ, blog teaser, footer
- `/tiktok-downloader` `/instagram-downloader` `/reels-downloader` `/story-downloader` `/photo-downloader` `/facebook-video-downloader` `/twitter-video-downloader` `/pinterest-downloader` — SEO landing pages, each with unique `head()` (title, description, og:*, canonical, FAQPage JSON-LD)
- `/blog` + `/blog/$slug` — blog index and post (DB-backed, empty until admin adds posts)
- `/privacy` `/terms` `/dmca` `/contact` — legal/contact (contact form writes to DB)

**Download flow (end-to-end for TikTok)**
1. Paste URL → client validates shape
2. `submitDownload` server fn: detects platform, rate-limits per IP, calls extractor
3. TikTok extractor → RapidAPI (or mock if no key) → normalizes to `{ title, author, thumbnail, duration, downloads:[{label, quality, url, type}] }`
4. UI shows preview card + download buttons (HD / SD / MP3 / cover image as available)
5. Each successful submit logs to `downloads` table (anon or user-attributed)
6. Other platforms ship with the same UI + a "coming soon" extractor stub

**Auth + user history**
- Email/password + Google login (Lovable Cloud)
- `/auth` sign-in/up page, `/account` user dashboard showing their download history
- `profiles` table (display name, avatar)

**Admin dashboard** (`/admin/*`, gated by `user_roles` admin role)
- Overview: downloads/day chart, top platforms, total users
- Downloads log (filter by platform, search by URL)
- Users list + role management
- Blog CMS (create/edit/publish posts with markdown + cover image)
- Contact submissions inbox
- "Settings" page placeholders for AdSense ID and SEO defaults

**SEO & perf**
- Per-route `head()` with title/description/og/canonical
- JSON-LD: `WebSite` on root, `FAQPage` on platform pages, `Article` on blog posts, `BreadcrumbList` on deep routes
- `robots.txt` + dynamic `sitemap.xml` server route
- Lazy-loaded images, code-split routes, edge cache headers on static SEO pages

**Security**
- Zod input validation on every server fn / route handler
- Per-IP rate limit on `/api/download` (postgres counter, sliding window)
- RLS on all user tables, `has_role()` admin gate, service-role only inside handlers
- Admin actions re-check role server-side

---

### Tech mapping (your spec → actual)

| You asked for | Built as |
|---|---|
| Next.js 15 | TanStack Start v1 (already provisioned) |
| Express API | `createServerFn` + `src/routes/api/*` server routes |
| PostgreSQL | Lovable Cloud Postgres |
| Redis cache | Edge `Cache-Control` + Postgres for rate-limit counters |
| Docker/Nginx | Cloudflare Workers edge deploy (Lovable publish) |
| Google/Email login | Lovable Cloud Auth (email + Google) |
| Tailwind + ShadCN + Framer Motion | Already wired; will add Motion for hero/preview animations |

### Database schema (new tables)
- `profiles` (id → auth.users, display_name, avatar_url)
- `app_role` enum + `user_roles` (user_id, role) + `has_role()` function
- `downloads` (id, user_id nullable, platform, source_url, title, status, ip_hash, created_at)
- `rate_limits` (ip_hash, window_start, count) — for per-IP throttling
- `blog_posts` (id, slug unique, title, excerpt, content_md, cover_url, category, status, published_at, author_id)
- `contact_messages` (id, name, email, message, created_at)
- All tables: `GRANT`s + RLS policies per Lovable conventions

### Server functions / routes
- `submitDownload({ url })` — server fn, validates + rate-limits + dispatches by platform
- `listMyDownloads()` — auth-gated, returns current user's history
- `submitContact({ name, email, message })` — public, validated
- Admin server fns: `listAllDownloads`, `listUsers`, `setUserRole`, `upsertBlogPost`, `deleteBlogPost`, `listContactMessages`
- `src/routes/sitemap[.]xml.tsx` — dynamic sitemap (static routes + published blog posts)
- `public/robots.txt` — allow all, references sitemap

### Extractor architecture
```
src/lib/extractors/
  types.ts            # MediaInfo + Extractor interface
  index.ts            # platform detection + dispatch
  tiktok.server.ts    # real, calls RapidAPI (or mock if RAPIDAPI_KEY missing)
  instagram.server.ts # stub (returns "coming soon")
  facebook.server.ts  # stub
  twitter.server.ts   # stub
  pinterest.server.ts # stub
```
Adding a new platform later = drop in one file + flip the dispatch entry.

### Secrets I'll request (after Cloud is enabled)
- `RAPIDAPI_KEY` — for the TikTok extractor (you can skip; mock mode runs without it)
- Google OAuth is configured via Lovable Cloud UI (no secret prompt)

### What's explicitly out of scope for v1
- Instagram/FB/X/Pinterest real extractors (UI ready, extractors stubbed — add in round 2 once TikTok pipeline is proven)
- Real AdSense integration (slots present, script gated on publisher ID)
- DDoS protection beyond app-layer rate limit (Cloudflare edge handles network layer)
- Email sending (contact form stores to DB; can wire Resend later)

### Build order
1. Enable Lovable Cloud + auth providers (email + Google)
2. Migration: roles, profiles, downloads, rate_limits, blog_posts, contact_messages + RLS + grants
3. Extractor scaffolding + TikTok real/mock implementation + `submitDownload` server fn
4. Design tokens in `src/styles.css` (dark-first, vibrant accent), shared layout (header/footer)
5. Home page with downloader hero (full flow working end-to-end)
6. 8 SEO platform pages (reuse downloader component, unique copy + head() + FAQ JSON-LD)
7. Auth pages + `/account` user history
8. Blog index/post + sitemap.xml + robots.txt
9. Legal pages + contact form
10. Admin dashboard (overview, downloads, users, blog CMS, contact inbox)
11. Prompt for `RAPIDAPI_KEY` to flip TikTok from mock to live
