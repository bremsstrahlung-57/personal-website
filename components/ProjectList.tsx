import { featuredProjects, projects } from "@/data/portfolio";
import { getRepoStats } from "@/lib/github";
import { ProjectRows } from "./ProjectRows";
import { RepoStats } from "./RepoStats";

export async function ProjectIndex({ items, showStats = false }: { items: typeof projects; showStats?: boolean }) {
  const entries = await Promise.all(items.map(async (project) => {
    const date = project.date ?? (await getRepoStats(project.href))?.createdAt;
    return {
      project,
      year: date?.slice(0, 4),
      stats: showStats ? <RepoStats href={project.href} /> : null,
    };
  }));

  return <ProjectRows entries={entries} />;
}

export function ProjectList() {
  const smallerProjects = projects.filter(
    (project) => !featuredProjects.includes(project),
  );

  return (
    <section className="pt-8">
      <h2 className="text-2xl font-semibold text-ink">Featured projects</h2>
      <ProjectIndex showStats items={featuredProjects} />
      <details open className="mt-12 border-t border-line pt-6">
        <summary className="w-fit cursor-pointer text-xl font-semibold text-ink marker:text-accent focus-visible:outline-accent">
          Other stuff ({smallerProjects.length})
        </summary>
        <ProjectIndex showStats items={smallerProjects} />
      </details>
    </section>
  );
}
