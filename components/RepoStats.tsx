import { getRepoStats } from "@/lib/github";

const formatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export async function RepoStats({ href }: { href: string }) {
  const stats = await getRepoStats(href);
  if (!stats) return null;

  const parts = [
    stats.language,
    `★ ${stats.stars}`,
    `updated ${formatter.format(new Date(stats.pushedAt))}`,
  ].filter(Boolean);

  return (
    <p className="mb-2 text-xs text-muted">{parts.join(" · ")}</p>
  );
}
