const USERNAME = "bremsstrahlung-57";

export type RepoStats = {
  stars: number;
  language: string | null;
  pushedAt: string;
  createdAt: string;
};

type ApiRepo = {
  name: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
  created_at: string;
};

// One request covers every repo; fetch() dedupes it across components and caches for an hour.
async function getRepos(): Promise<Map<string, RepoStats>> {
  const stats = new Map<string, RepoStats>();
  try {
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=pushed`,
      {
        headers: { Accept: "application/vnd.github+json" },
        next: { revalidate: 3600 },
      },
    );
    if (!res.ok) return stats;
    const repos = (await res.json()) as ApiRepo[];
    for (const repo of repos) {
      stats.set(repo.name.toLowerCase(), {
        stars: repo.stargazers_count,
        language: repo.language,
        pushedAt: repo.pushed_at,
        createdAt: repo.created_at,
      });
    }
  } catch {}
  return stats;
}

export async function getRepoStats(href: string): Promise<RepoStats | null> {
  const match = href.match(/^https:\/\/github\.com\/([^/]+)\/([^/?#]+)/i);
  if (!match || match[1].toLowerCase() !== USERNAME) return null;
  return (await getRepos()).get(match[2].toLowerCase()) ?? null;
}

export async function getLastPush(): Promise<string | null> {
  const repos = [...(await getRepos()).values()];
  if (!repos.length) return null;
  return repos.reduce((a, b) => (a.pushedAt > b.pushedAt ? a : b)).pushedAt;
}
