import Link from "next/link";
import type { PortfolioItem } from "@/data/portfolio";

type ContentSectionProps = {
  title: string;
  eyebrow: string;
  description: string;
  items: PortfolioItem[];
  href?: string;
  linkLabel?: string;
};

export function ContentSection({
  title,
  eyebrow,
  description,
  items,
  href,
  linkLabel = "open archive",
}: ContentSectionProps) {
  return (
    <section className="pt-12">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">{eyebrow}</p>
          <h2 className="w-fit border-b-2 border-dashed border-[cornflowerblue] text-2xl font-bold">
            {title}
          </h2>
        </div>
        {href ? (
          <Link
            href={href}
            className="w-fit text-sm text-gray-500 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
          >
            {linkLabel} →
          </Link>
        ) : null}
      </div>
      <p className="max-w-2xl pt-3 text-sm leading-6 text-gray-500 dark:text-gray-400">
        {description}
      </p>

      <ol className="pt-4 text-base text-gray-600 dark:text-gray-400">
        {items.map((item) => (
          <li key={item.href} className="pt-2 text-[cornflowerblue]">
            <span>* </span>
            <a
              className="no-underline transition-colors hover:text-black dark:hover:text-white"
              href={item.href}
            >
              {item.title}
            </a>
            <span className="text-xs text-gray-400 dark:text-gray-500">
              {" "}
              — {item.meta}
            </span>
            <p className="mb-2 text-[14px] text-gray-600 dark:text-gray-400">
              {item.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
