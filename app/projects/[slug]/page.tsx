import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveHeader } from "@/components/ArchiveHeader";
import { ContentFrame } from "@/components/ContentFrame";
import { ProjectMedia } from "@/components/ProjectMedia";
import { RepoStats } from "@/components/RepoStats";
import { SiteShell } from "@/components/SiteShell";
import { projects, slugify } from "@/data/portfolio";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((project) => ({ slug: slugify(project.title) }));
}

const findProject = (slug: string) =>
  projects.find((project) => slugify(project.title) === slug);

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.title} · bremsstrahlung`,
    description: project.description,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const isRepo = project.href.includes("github.com");

  const sections = [
    { heading: "why i built it", body: project.why },
    { heading: "what broke", body: project.broke },
  ].filter((section) => section.body);

  return (
    <SiteShell>
      <ContentFrame>
        <ArchiveHeader
          eyebrow=""
          title={project.title}
          description={project.description}
          backHref="/projects"
          backLabel="← projects"
        />

        <p className="pt-4 text-sm text-muted">{project.meta}</p>
        <div className="pt-2">
          <RepoStats href={project.href} />
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-base">
          <a
            className="link-dashed text-accent"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {isRepo ? "repository ↗" : "visit ↗"}
          </a>
          {project.live ? (
            <a
              className="link-dashed text-accent"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              live ↗
            </a>
          ) : null}
        </div>

        {sections.map((section) => (
          <section key={section.heading} className="pt-8">
            <h2 className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold">
              {section.heading}
            </h2>
            <p className="max-w-2xl pt-3 text-base leading-7 text-muted">
              {section.body}
            </p>
          </section>
        ))}

        <div className="pt-6">
          <ProjectMedia projectTitle={project.title} />
        </div>

        <nav aria-label="more projects" className="pt-12 text-sm text-muted">
          next:{" "}
          <Link
            className="link-dashed text-accent"
            href={`/projects/${slugify(next.title)}`}
          >
            {next.title} →
          </Link>
        </nav>
      </ContentFrame>
    </SiteShell>
  );
}
