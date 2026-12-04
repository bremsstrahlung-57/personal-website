import type { CSSProperties } from "react";
import Link from "next/link";
import { featuredProjects, projects, slugify } from "@/data/portfolio";
import { ModelSizePreview } from "./ModelSizePreview";
import { ProjectMedia } from "./ProjectMedia";
import { RepoStats } from "./RepoStats";


function ProjectCards({ items }: { items: typeof projects }) {
  return (
    <ol className="grid grid-cols-1 gap-5 pt-4 text-base text-faint md:grid-cols-2">
      {items.map((project, index) => (
        <li
          key={project.href}
          className="rise min-w-0"
          style={{ "--i": Math.min(index + 1, 6) } as CSSProperties}
        >
          <article className="relative flex h-full flex-col border border-line bg-surface p-5 transition-colors duration-200 hover:border-accent">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold leading-snug text-ink">
                  <Link
                    className="link-dashed after:absolute after:inset-0 after:z-0"
                    href={`/projects/${slugify(project.title)}`}
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1 text-xs text-muted">{project.meta}</p>
              </div>
              <a
                className="link-dashed relative z-10 shrink-0 text-xs text-muted"
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} repository`}
              >
                repo ↗
              </a>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-faint">
              {project.description}
            </p>
            <div className="mt-3">
              <RepoStats href={project.href} />
            </div>
            <div className="relative z-10 mt-auto pt-2">
              {project.modelSize ? (
                <div className="mt-4 border border-line p-1.5">
                  <ModelSizePreview {...project.modelSize} />
                </div>
              ) : (
                <ProjectMedia
                  projectTitle={project.title}
                  demo={project.demo}
                  sizes="(min-width: 768px) 280px, (min-width: 640px) 448px, calc(100vw - 80px)"
                />
              )}
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}

export function ProjectList() {
  const smallerProjects = projects.filter(
    (project) => !featuredProjects.includes(project),
  );

  return (
    <section className="pt-8">
      <h2 className="text-2xl font-semibold text-ink">Featured projects</h2>
      <ProjectCards items={featuredProjects} />
      <details className="mt-12 border-t border-line pt-6">
        <summary className="w-fit cursor-pointer text-xl font-semibold text-ink marker:text-accent focus-visible:outline-accent">
          Other stuff ({smallerProjects.length})
        </summary>
        <ProjectCards items={smallerProjects} />
      </details>
    </section>
  );
}
