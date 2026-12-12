"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { slugify, type PortfolioItem } from "@/data/portfolio";
import { ModelSizePreview } from "./ModelSizePreview";
import { ProjectMedia } from "./ProjectMedia";

type Entry = {
  project: PortfolioItem;
  year?: string;
  stats: ReactNode;
};

function Preview({ entry, play }: { entry: Entry; play: boolean }) {
  const { title, demo, modelSize, description, href } = entry.project;

  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (play) video.current?.play().catch(() => {});
  }, [play]);

  return (
    <div className="flex h-full min-w-0 flex-col gap-3 text-sm">
      {modelSize || demo ? (
        <div className="relative aspect-video w-full shrink-0 border border-line bg-page">
          {modelSize ? (
            <ModelSizePreview {...modelSize} />
          ) : demo && (
            <video
              aria-label={`${title} demo`}
              className="absolute inset-0 h-full w-full object-contain"
              src={demo.src}
              poster={demo.poster}
              muted
              controls
              playsInline
              preload="none"
              ref={video}
            />
          )}
        </div>
      ) : (
        <ProjectMedia projectTitle={title} />
      )}
      <p className="grow leading-relaxed text-faint">{description}</p>
      {entry.stats}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <Link className="link-dashed py-2 text-accent" href={`/projects/${slugify(title)}`}>
          View project →
        </Link>
        <a className="link-dashed py-2 text-muted" href={href} target="_blank"
          rel="noopener noreferrer" aria-label={`${title} repository`}>
          repo ↗
        </a>
      </div>
    </div>
  );
}

export function ProjectRows({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [play, setPlay] = useState(false);

  function preview(index: number) {
    const animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActive(index);
    setPlay(animate);
  }

  return (
    <ol className="project-index mt-4 text-base">
      {entries.map(({ project, year }, index) => {
        const slug = slugify(project.title);
        const open = expanded === index;
        const label = (
          <>
            <span className="min-w-0">
              <span className="block font-semibold leading-snug">{project.title}</span>
              <span className="mt-1 block text-xs leading-relaxed text-muted">{project.meta}</span>
            </span>
            {year && <time className="text-xs tabular-nums text-muted">{year}</time>}
          </>
        );

        return (
          <li key={slug} className="min-w-0">
            <Link
              className="project-row project-link"
              href={`/projects/${slug}`}
              data-active={index === active}
              onMouseEnter={() => preview(index)}
              onFocus={() => preview(index)}
            >
              {label}
              <span aria-hidden="true" className="text-accent">→</span>
            </Link>
            {active === index && (
              <div className="project-preview min-w-0" style={{ gridRow: `1 / span ${entries.length}` }}>
                <Preview entry={entries[index]} play={play} />
              </div>
            )}
            <button
              type="button"
              className="project-row project-toggle"
              aria-expanded={open}
              aria-controls={`preview-${slug}`}
              onClick={() => setExpanded(open ? null : index)}
            >
              {label}
              <span aria-hidden="true" className="text-accent">{open ? "−" : "+"}</span>
            </button>
            <div id={`preview-${slug}`} hidden={!open} className="project-expanded pb-4">
              {open && <Preview entry={entries[index]} play={false} />}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
