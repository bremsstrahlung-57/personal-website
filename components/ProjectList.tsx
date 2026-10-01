import { projects } from "@/data/portfolio";
import { ProjectMedia } from "./ProjectMedia";
import { RepoStats } from "./RepoStats";

export function ProjectList() {
  return (
    <section className="pt-8">
      <ol className="pt-4 text-base text-faint">
        {projects.map((project) => (
          <li key={project.href} className="pt-2 text-accent">
            <span>* </span>
            <a
              className="no-underline transition-colors hover:text-ink"
              href={project.href}
            >
              {project.title}
            </a>
            <span className="text-xs text-faint"> — {project.meta}</span>
            <p className="mb-2 text-[14px] text-faint">{project.description}</p>
            <RepoStats href={project.href} />
            <ProjectMedia projectTitle={project.title} />
          </li>
        ))}
      </ol>
    </section>
  );
}
