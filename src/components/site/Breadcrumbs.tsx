import { Link } from "@tanstack/react-router";
import { Fragment } from "react";

const BASE = "https://www.snaptok.org";

export interface BreadcrumbItem {
  name: string;
  /** Path relative to site root, e.g. "/blog". Omit on the current page. */
  path?: string;
}

interface Props {
  items: BreadcrumbItem[];
  className?: string;
  align?: "left" | "center";
}

/**
 * Visible breadcrumb nav. Emit a matching BreadcrumbList JSON-LD in the
 * route's head() using `breadcrumbSchema(items)` — keeps the two in sync.
 */
export function Breadcrumbs({ items, className, align = "left" }: Props) {
  if (items.length === 0) return null;
  return (
    <nav
      aria-label="Breadcrumb"
      className={className ?? (align === "center" ? "flex justify-center" : "")}
    >
      <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <Fragment key={`${item.name}-${i}`}>
              <li>
                {item.path && !isLast ? (
                  <Link to={item.path} className="hover:text-foreground hover:underline">
                    {item.name}
                  </Link>
                ) : (
                  <span aria-current={isLast ? "page" : undefined} className="text-foreground">
                    {item.name}
                  </span>
                )}
              </li>
              {!isLast && <li aria-hidden>/</li>}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}

/** Build a BreadcrumbList schema object for the given crumbs. */
export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.path ? `${BASE}${item.path}` : undefined,
    })),
  };
}