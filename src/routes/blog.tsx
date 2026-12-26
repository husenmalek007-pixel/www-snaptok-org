import { Link, Outlet, createFileRoute } from "@tanstack/react-router";
import { AVAILABLE_PLATFORMS } from "@/lib/platforms";

export const Route = createFileRoute("/blog")({
  component: BlogLayout,
});

function BlogLayout() {
  return (
    <>
      <Outlet />
      <aside
        aria-label="SnapTok downloader tools"
        className="mx-auto mt-12 max-w-6xl px-4 pb-16"
      >
        <div className="rounded-2xl border border-border/60 bg-muted/30 p-6 md:p-8">
          <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
            Skip the guide — open a downloader
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Free HD, no watermark, no signup. Pick a platform:
          </p>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {AVAILABLE_PLATFORMS.map((p) => (
              <li key={p.slug}>
                <Link
                  to={p.path}
                  className="block rounded-lg border border-border/60 bg-card px-3 py-2 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary"
                >
                  {p.shortName} downloader →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}