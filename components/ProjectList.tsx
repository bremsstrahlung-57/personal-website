import type { CSSProperties } from "react";
import Link from "next/link";
import { projects, slugify } from "@/data/portfolio";
import { ProjectMedia } from "./ProjectMedia";
import { RepoStats } from "./RepoStats";

export function ProjectList() {
  return (
    <section className="pt-8">
      <ol className="pt-4 text-base text-faint">
        {projects.map((project, index) => (
          <li
            key={project.href}
            className="rise pt-10 text-accent first:pt-2"
            style={{ "--i": Math.min(index + 1, 6) } as CSSProperties}
          >
            <span aria-hidden="true">* </span>
            <Link
              className="link-dashed"
              href={`/projects/${slugify(project.title)}`}
            >
              {project.title}
            </Link>
            <span className="text-xs text-muted"> — {project.meta}</span>
            <a
              className="link-dashed ml-2 text-xs text-muted"
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} repository`}
            >
              repo ↗
            </a>
            <p className="mb-2 text-[14px] text-faint">{project.description}</p>
            <RepoStats href={project.href} />
            <ProjectMedia projectTitle={project.title} />
          </li>
        ))}
      </ol>
    </section>
  );
}
