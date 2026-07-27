
## Post-deploy verification

Run after every deploy (against production, preview, or `http://localhost:8080`):

| Command | What it checks |
|---|---|
| `bun run verify:sitemap` | pruned URLs absent, canonical URLs present, all 301s resolve correctly |
| `bun run verify:urls` | every sitemap **and** IndexNow URL returns 200 with no redirect hop; IndexNow payload is a subset of the sitemap; sitemap uses a single host |
| `bun run verify:seo` | title, meta description, single self-referencing canonical, OG (title/description/url/type), Twitter card, valid JSON-LD (Article + BreadcrumbList on blog posts, CollectionPage on /blog) and a single `<h1>` on every page |
| `bun run verify:deploy` | all three, in order |

`verify:seo` accepts `--only=/blog` and `--limit=N`. Length overruns on titles and
meta descriptions are reported as warnings; anything missing or inconsistent fails
with a non-zero exit code, so these are safe to use as a CI/publish gate
(`bun run prepublish:gate` runs all three against the preview deployment).
