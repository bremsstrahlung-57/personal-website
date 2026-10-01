import Link from "next/link";
import type { PortfolioItem } from "@/data/portfolio";
import { RepoStats } from "./RepoStats";

type ContentSectionProps = {
  title: string;
  eyebrow: string;
  description: string;
  items: PortfolioItem[];
  href?: string;
  linkLabel?: string;
  showRepoStats?: boolean;
};

export function ContentSection({
  title,
  eyebrow,
  description,
  items,
  href,
  linkLabel = "open archive",
  showRepoStats = false,
}: ContentSectionProps) {
  return (
    <section className="pt-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs text-muted">{eyebrow}</p>
          <h2 className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold">
            {title}
          </h2>
        </div>
        {href ? (
          <Link
            href={href}
            className="w-fit text-sm text-muted transition-colors hover:text-ink"
          >
            {linkLabel} →
          </Link>
        ) : null}
      </div>
      <p className="max-w-2xl pt-3 text-sm leading-6 text-muted">
        {description}
      </p>

      <ol className="pt-4 text-base text-faint">
        {items.map((item) => (
          <li key={item.href} className="pt-2 text-accent">
            <span>* </span>
            <a
              className="no-underline transition-colors hover:text-ink"
              href={item.href}
            >
              {item.title}
            </a>
            <span className="text-xs text-faint">
              {" "}
              — {item.meta}
            </span>
            <p className="mb-2 text-[14px] text-faint">
              {item.description}
            </p>
            {showRepoStats ? <RepoStats href={item.href} /> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
