import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchiveHeader } from "@/components/ArchiveHeader";
import { ContentFrame } from "@/components/ContentFrame";
import { CopyButton } from "@/components/CopyButton";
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
    title: project.title,
    alternates: { canonical: `/projects/${slugify(project.title)}` },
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

  const projectIndex = projects.indexOf(project);
  const previous =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const next = projects[(projectIndex + 1) % projects.length];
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

        {project.install ? (
          <section className="pt-6">
            <h2 className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold">
              install
            </h2>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
              <pre className="project-install-command min-w-0 flex-1 text-sm">
                <code>{project.install}</code>
              </pre>
              <CopyButton value={project.install} label="Copy install command" />
            </div>
          </section>
        ) : null}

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

        {project.benchmarks ? (
          <section className="pt-8">
            <h2 className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold">
              benchmarks
            </h2>
            <ul className="space-y-4 pt-3 text-base leading-7 text-muted">
              {project.benchmarks.map((benchmark) => (
                <li key={benchmark.label}>
                  <strong className="font-semibold text-ink">
                    {benchmark.label}
                  </strong>
                  <p>{benchmark.result}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="pt-6">
          <ProjectMedia projectTitle={project.title} demo={project.demo} />
        </div>

        <nav
          aria-label="more projects"
          className="flex flex-wrap justify-between gap-4 pt-12 text-sm text-muted"
        >
          <Link
            className="link-dashed text-accent"
            href={`/projects/${slugify(previous.title)}`}
          >
            ← previous: {previous.title}
          </Link>
          <Link
            className="link-dashed text-accent"
            href={`/projects/${slugify(next.title)}`}
          >
            next: {next.title} →
          </Link>
        </nav>
      </ContentFrame>
    </SiteShell>
  );
}
