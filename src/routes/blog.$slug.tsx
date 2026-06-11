import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import ReactMarkdown from "react-markdown";
import { getPostBySlug, type BlogPostFull } from "@/lib/blog.functions";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getPostBySlug({ data: { slug: params.slug } });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => {
    const post = loaderData as BlogPostFull | undefined;
    if (!post) {
      return { meta: [{ title: "Post not found — SnapTok" }] };
    }
    const url = `https://snaptok.org/blog/${post.slug}`;
    return {
      meta: [
        { title: `${post.title} — SnapTok` },
        { name: "description", content: post.excerpt ?? post.title },
        { property: "og:title", content: post.title },
        { property: "og:description", content: post.excerpt ?? post.title },
        { property: "og:url", content: url },
        { property: "og:type", content: "article" },
        ...(post.cover_url ? [{ property: "og:image", content: post.cover_url }] : []),
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.published_at,
            mainEntityOfPage: url,
            author: { "@type": "Organization", name: "SnapTok" },
            publisher: {
              "@type": "Organization",
              name: "SnapTok",
              logo: {
                "@type": "ImageObject",
                url: "https://snaptok.org/assets/snaptok-logo.png",
              },
            },
            ...(post.cover_url ? { image: post.cover_url } : {}),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://snaptok.org/" },
              { "@type": "ListItem", position: 2, name: "Blog", item: "https://snaptok.org/blog" },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  errorComponent: ({ error }) => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Couldn't load post</h1>
      <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
    </div>
  ),
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold">Post not found</h1>
      <Link to="/blog" className="mt-4 inline-block text-primary hover:underline">
        ← Back to blog
      </Link>
    </div>
  ),
  component: BlogPost,
});

function BlogPost() {
  const post = Route.useLoaderData() as BlogPostFull;
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <Link to="/blog" className="text-sm text-muted-foreground hover:text-foreground">
        ← Back to blog
      </Link>
      <header className="mt-6">
        {post.category && (
          <p className="text-xs font-medium uppercase tracking-wider text-primary">
            {post.category}
          </p>
        )}
        <h1 className="mt-2 text-balance text-4xl font-bold tracking-tight md:text-5xl">
          {post.title}
        </h1>
        {post.published_at && (
          <p className="mt-4 text-sm text-muted-foreground">
            {new Date(post.published_at).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        )}
      </header>
      <div className="prose prose-neutral dark:prose-invert mt-10 max-w-none prose-headings:tracking-tight prose-a:text-primary">
        <ReactMarkdown>{post.content_md}</ReactMarkdown>
      </div>
    </article>
  );
}