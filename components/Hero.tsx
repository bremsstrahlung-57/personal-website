import Image from "next/image";
import Link from "next/link";
import { ContentSection } from "./ContentSection";
import Heading from "./heading";
import CommitGraph from "./CommitGraph";
import { ModelSizePreview } from "./ModelSizePreview";
import { featuredProjects, slugify, writings } from "@/data/portfolio";

/*
const books = [
  {
    title: "Grokking Algorithms",
    href: "https://www.google.com/search?q=grokking+algorithms&ie=UTF-8",
  },
  {
    title: "Metamorphosis",
    href: "https://www.google.com/search?q=metamorphosis&ie=UTF-8",
  },
  {
    title: "The Invisible Man",
    href: "https://www.google.com/search?q=the+invisible+man+hg+wells",
  },
  {
    title: "Vetala Panchavimshati",
    href: "https://www.google.com/search?q=Vetala+Panchavimshati",
  },
  {
    title: "The Stranger",
    href: "https://www.google.com/search?q=the+stranger+camus",
  },
  {
    title: "Notes from Underground",
    href: "https://www.google.com/search?q=notes+from+underground",
  },
  {
    title: "White Nights",
    href: "https://www.google.com/search?q=white+nights",
  },
];
*/

export default function Hero() {
  const [leadProject, ...otherProjects] = featuredProjects;

  return (
    <div
      id="out"
      className="content-ground m-0 border-0 p-4 sm:p-6 md:p-8"
    >
      <section id="hero" className="rise pt-8 text-ink md:pt-10">
        <Heading />
        <p className="max-w-prose pt-4 text-base leading-relaxed text-ink">
          I’m a third-year engineering student. I like building tools that run
          locally and figuring out how they work underneath.
        </p>
        <p className="pt-2 text-sm text-ink">Open to work.</p>
        <p className="pt-2 text-sm font-normal leading-relaxed text-muted">
          bremsstrahlung: radiation emitted when something fast gets forced to slow down.
          <br />
          relatable.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm">
          <a
            className="link-dashed text-accent"
            href="/resume/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            resume ↗
          </a>

          <a className="link-dashed text-accent" href="mailto:sagarsharma.ai@protonmail.com">
            email ↗
          </a>
        </div>
      </section>

      <section className="pt-10" aria-labelledby="selected-projects">
        <h2
          id="selected-projects"
          className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold"
        >
          Selected projects
        </h2>
        <ul className="mt-4 grid gap-3 md:grid-cols-3">
          {leadProject && (
            <li className={`grid min-w-0 border border-line bg-surface md:col-span-3 ${leadProject.demo ? "sm:grid-cols-[2fr_3fr]" : ""}`}>
              <Link
                href={`/projects/${slugify(leadProject.title)}`}
                aria-labelledby="lead-project-title"
                className="group flex min-w-0 flex-col justify-center p-5 sm:p-6"
              >
                <h3 id="lead-project-title" className="text-2xl font-semibold text-ink group-hover:text-accent">
                  {leadProject.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-faint">
                  {leadProject.description}
                </p>
              </Link>
              {leadProject.demo && (
                <div className="min-w-0 self-center px-3 pb-3 sm:py-3 sm:pl-0">
                  <video
                    src={leadProject.demo.src}
                    poster={leadProject.demo.poster}
                    aria-label={`${leadProject.title} demo`}
                    className="aspect-video w-full bg-page object-contain"
                    controls
                    muted
                    playsInline
                    preload="none"
                  />
                </div>
              )}
            </li>
          )}
          {otherProjects.map(({ title, description, demo, modelSize }) => {
            const slug = slugify(title);
            return (
              <li key={slug} className="min-w-0">
                <Link
                  href={`/projects/${slug}`}
                  aria-labelledby={`${slug}-title`}
                  className="group flex h-full flex-col border border-line bg-surface hover:border-accent"
                >
                  {(modelSize || demo) && (
                    <div className="border-b border-line p-1.5">
                      {modelSize ? (
                        <ModelSizePreview {...modelSize} />
                      ) : demo && (
                        <div className="relative aspect-video overflow-hidden bg-page">
                          <Image
                            src={demo.poster}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 235px, (min-width: 640px) calc(100vw - 140px), calc(100vw - 84px)"
                            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.04]"
                          />
                        </div>
                      )}
                    </div>
                  )}
                  <div className="p-4">
                    <h3 id={`${slug}-title`} className="text-base font-semibold leading-snug text-ink group-hover:text-accent">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-faint">{description}</p>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href="/projects" className="link-dashed mt-2 inline-flex min-h-10 items-center text-sm text-accent">
          Show more projects →
        </Link>
      </section>

      <ContentSection
        eyebrow=""
        title="Research & Writing"
        description=""
        items={writings}
        limit={3}
        showDates
        compact
        href="/writing"
        linkLabel="all writing"
      />

      <CommitGraph />

      {/*
      <section className="rise pt-8">
        <h2 className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold">
          books i have read
        </h2>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-base text-muted">
          {books.map((book) => (
            <li key={book.title}>
              <a
                className="link-dashed inline-block min-h-6"
                href={book.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {book.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
      */}

      <section className="mt-12 border-t border-line pt-6" aria-labelledby="image-shelf">
        <h2 id="image-shelf" className="text-2xl font-bold">Image shelf</h2>
        <Link href="/images" prefetch={false} className="link-dashed inline-flex min-h-10 items-center text-sm text-accent">
          Open the image shelf →
        </Link>

      </section>
    </div>
  );
}
