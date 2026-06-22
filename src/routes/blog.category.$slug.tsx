import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { zodValidator, fallback } from "@tanstack/zod-adapter";
import { z } from "zod";
import {
  listCategories,
  listPostsByCategory,
  type CategoryListResult,
} from "@/lib/blog.functions";

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const searchSchema = z.object({
  page: fallback(z.number().int().min(1).max(1000).optional(), undefined),
});

export const Route = createFileRoute("/blog/category/$slug")({
  validateSearch: zodValidator(searchSchema),
  loaderDeps: ({ search }) => ({ page: search.page }),
  loader: async ({ params, deps }) => {
    const cats = await listCategories();
    const match = cats.find((c) => slugify(c.category) === params.slug);
    if (!match) throw notFound();
    const result = await listPostsByCategory({
      data: { category: match.category, page: deps.page, pageSize: 12 },
    });
    return { result, categories: cats };
  },
  head: ({ params, loaderData }) => {
    const data = loaderData as
      | { result: CategoryListResult; categories: { category: string; count: number }[] }
      | undefined;
    const name = data?.result.category ?? params.slug;
    const total = data?.result.total ?? 0;
    const title = `${name} guides — SnapTok Blog`;
    const description = `Browse ${total} ${name} tutorials and tips for downloading and saving social media content.`;
    const url = `https://snaptok.org/blog/category/${params.slug}`;
    const page = data?.result.page ?? 1;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        ...(page > 1 ? [{ name: "robots", content: "noindex,follow" }] : []),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Couldn't load category</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Category not found</h1>
      <Link to="/blog" className="mt-4 inline-block text-primary hover:underline">
        ← Back to blog
      </Link>
    </div>
  ),
  component: CategoryPage,
});

function CategoryPage() {
  const { result, categories } = Route.useLoaderData() as {
    result: CategoryListResult;
    categories: { category: string; count: number }[];
  };
  const { slug } = Route.useParams();
  const { page: pageRaw } = Route.useSearch();
  const page = pageRaw ?? 1;
  const totalPages = Math.max(1, Math.ceil(result.total / result.pageSize));

  const intro = getCategoryIntro(result.category);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <header className="mb-10">
        <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground">
          ← All posts
        </Link>
        <p className="mt-6 text-xs font-medium uppercase tracking-wider text-primary">Category</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight md:text-5xl">{result.category}</h1>
        <p className="mt-3 text-muted-foreground">
          {result.total} {result.total === 1 ? "post" : "posts"} in this category.
        </p>
        <div className="mt-6 space-y-3 text-sm text-muted-foreground leading-relaxed max-w-3xl">
          {intro.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      {categories.length > 1 && (
        <nav aria-label="Categories" className="mb-10 flex flex-wrap gap-2">
          {categories.map((c) => {
            const cSlug = c.category
              .toLowerCase()
              .replace(/&/g, "and")
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "");
            const active = cSlug === slug;
            return (
              <Link
                key={cSlug}
                to="/blog/category/$slug"
                params={{ slug: cSlug }}
                className={
                  "rounded-full border px-3 py-1 text-xs font-medium transition-colors " +
                  (active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border/60 text-muted-foreground hover:border-primary/50 hover:text-foreground")
                }
              >
                {c.category} ({c.count})
              </Link>
            );
          })}
        </nav>
      )}

      {result.posts.length === 0 ? (
        <p className="text-center text-muted-foreground">No posts in this category yet.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {result.posts.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group rounded-xl border border-border/60 bg-card p-6 transition-colors hover:border-primary/50 hover:bg-accent"
            >
              {p.category && (
                <p className="text-xs font-medium uppercase tracking-wider text-primary">
                  {p.category}
                </p>
              )}
              <h2 className="mt-2 text-xl font-semibold tracking-tight group-hover:text-primary">
                {p.title}
              </h2>
              {p.excerpt && (
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{p.excerpt}</p>
              )}
              {p.published_at && (
                <p className="mt-4 text-xs text-muted-foreground">
                  {new Date(p.published_at).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="mt-12 flex items-center justify-between border-t border-border/60 pt-6"
        >
          {page > 1 ? (
            <Link
              to="/blog/category/$slug"
              params={{ slug }}
              search={{ page: page - 1 }}
              className="text-sm font-medium text-primary hover:underline"
            >
              ← Previous
            </Link>
          ) : (
            <span />
          )}
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              to="/blog/category/$slug"
              params={{ slug }}
              search={{ page: page + 1 }}
              className="text-sm font-medium text-primary hover:underline"
            >
              Next →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}