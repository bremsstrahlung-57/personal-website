import type { CSSProperties } from "react";
import Link from "next/link";
import { slugify, type PortfolioItem } from "@/data/portfolio";
import { getRepoStats } from "@/lib/github";
import { RepoStats } from "./RepoStats";

type ContentSectionProps = {
  title: string;
  eyebrow: string;
  description: string;
  items: PortfolioItem[];
  href?: string;
  linkLabel?: string;
  showRepoStats?: boolean;
  /** Link titles to an internal page at `${pageBase}/${slug}` and keep a separate repo link. */
  pageBase?: string;
  /** Show a date per item and sort newest first (undated items last). */
  showDates?: boolean;
  limit?: number;
  compact?: boolean;
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

async function withDates(items: PortfolioItem[]) {
  return Promise.all(
    items.map(async (item) => {
      const iso = item.date ?? (await getRepoStats(item.href))?.createdAt;
      return { item, time: iso ? new Date(iso).getTime() : null };
    }),
  );
}

export async function ContentSection({
  title,
  eyebrow,
  description,
  items,
  href,
  linkLabel = "open archive",
  showRepoStats = false,
  pageBase,
  showDates = false,
  limit,
  compact = false,
}: ContentSectionProps) {
  let entries: { item: PortfolioItem; time: number | null }[];
  if (showDates) {
    entries = await withDates(items);
    entries.sort((a, b) => (b.time ?? -Infinity) - (a.time ?? -Infinity));
  } else {
    entries = items.map((item) => ({ item, time: null }));
  }
  if (limit) entries = entries.slice(0, limit);

  return (
    <section className="rise pt-8">
      {title || href ? (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {eyebrow ? <p className="text-xs text-muted">{eyebrow}</p> : null}
            {title ? (
              <h2 className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold">
                {title}
              </h2>
            ) : null}
          </div>
          {href ? (
            <Link href={href} className="link-dashed w-fit text-sm text-muted">
              {linkLabel} →
            </Link>
          ) : null}
        </div>
      ) : null}
      {description ? (
        <p className="max-w-2xl pt-3 text-sm leading-6 text-muted">
          {description}
        </p>
      ) : null}

      <ol className="pt-4 text-base text-faint">
        {entries.map(({ item, time }, index) => (
          <li
            key={item.href}
            className={`rise ${compact ? "pt-4 text-ink first:pt-2" : "pt-2 text-accent"}`}
            style={{ "--i": index + 1 } as CSSProperties}
          >
            {!compact ? <span aria-hidden="true">* </span> : null}
            {pageBase ? (
              <Link
                className={`link-dashed ${compact ? "font-medium" : ""}`}
                href={`${pageBase}/${slugify(item.title)}`}
              >
                {item.title}
              </Link>
            ) : (
              <a
                className="link-dashed"
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.title}
              </a>
            )}
            {!compact ? (
              <>
                <span className="text-xs text-muted">
                  {" "}
                  — {item.meta}
                  {time !== null ? ` · ${dateFormatter.format(time)}` : ""}
                </span>
                {pageBase ? (
                  <a
                    className="link-dashed ml-2 text-xs text-muted"
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${item.title} repository`}
                  >
                    repo ↗
                  </a>
                ) : null}
              </>
            ) : null}
            <p
              className={
                compact
                  ? "mb-0 pt-1 text-sm leading-6 text-muted"
                  : "mb-2 text-[14px] text-faint"
              }
            >
              {item.description}
            </p>
            {showRepoStats && !compact ? <RepoStats href={item.href} /> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
