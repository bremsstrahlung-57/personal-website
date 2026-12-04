import Link from "next/link";
import { ContentSection } from "./ContentSection";
import Heading from "./heading";
import RandomImage from "./RandomImage";

import CommitGraph from "./CommitGraph";
import { slugify, writings } from "@/data/portfolio";

const projectPreviews = [
  {
    title: "CNN compression for edge deployment",
    summary: "Made ResNet-18 15.5× smaller with about a one-point drop in accuracy. Removing weights alone didn’t make it smaller or faster.",
  },
  {
    title: "Daemon",
    summary: "A Clippy-inspired desktop assistant I prototyped in Rust. Running the vision model locally was one of the hardest parts.",
  },
  {
    title: "GETrekt",
    summary: "I wrote an HTTP server in C to learn what web frameworks handle for me. Setting up the server and structuring the API took the most work.",
  },
];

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
          <li className="grid min-w-0 border border-line bg-surface sm:grid-cols-2 md:col-span-3">
            <Link
              href="/projects/lodestone"
              aria-labelledby="lodestone-title"
              className="group flex flex-col justify-center p-4 sm:p-5"
            >
              <h3 id="lodestone-title" className="text-lg font-semibold group-hover:text-accent">
                Lodestone
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                I wanted to find files by what was in them, not by what I’d
                named them. Lodestone searches by meaning, entirely on my machine.
              </p>
            </Link>
            <div className="px-4 pb-4 sm:flex sm:items-center sm:py-4 sm:pl-0">
              <video
                src="/projects/lodestone_demo.mp4"
                aria-label="Lodestone file search demo"
                className="aspect-video w-full bg-page object-contain"
                controls
                muted
                playsInline
                preload="metadata"
              />
            </div>
          </li>
          {projectPreviews.map(({ title, summary }) => {
            const slug = slugify(title);
            return (
              <li key={slug} className="min-w-0">
                <Link
                  href={`/projects/${slug}`}
                  aria-labelledby={`${slug}-title`}
                  className="group block h-full border border-line bg-surface p-4 hover:border-accent"
                >
                  <h3 id={`${slug}-title`} className="font-semibold leading-snug group-hover:text-accent">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{summary}</p>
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

      <div className="flex w-full justify-center pt-16 pb-4">
        <div className="w-72 border-t border-solid border-line" />
      </div>

      <RandomImage />
    </div>
  );
}
