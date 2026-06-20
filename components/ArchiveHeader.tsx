import Link from "next/link";

type ArchiveHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function ArchiveHeader({
  eyebrow,
  title,
  description,
}: ArchiveHeaderProps) {
  return (
    <header className="pb-2">
      <Link
        href="/"
        className="mb-10 inline-flex text-sm text-gray-500 transition-colors hover:text-black dark:text-gray-400 dark:hover:text-white"
      >
        ← home
      </Link>
      <p className="text-xs text-gray-500 dark:text-gray-400">{eyebrow}</p>
      <h1 className="mt-2 w-fit border-b-2 border-dashed border-[cornflowerblue] text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-gray-600 dark:text-gray-400 sm:text-base">
        {description}
      </p>
    </header>
  );
}
