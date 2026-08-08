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
        className="mb-10 inline-flex text-sm text-muted transition-colors hover:text-ink"
      >
        ← home
      </Link>
      <p className="text-xs text-muted">{eyebrow}</p>
      <h1 className="mt-2 w-fit border-b-2 border-dashed border-accent text-4xl font-bold tracking-tight sm:text-5xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-faint sm:text-base">
        {description}
      </p>
    </header>
  );
}
