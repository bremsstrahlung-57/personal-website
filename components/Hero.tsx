import { ContentSection } from "./ContentSection";
import Heading from "./heading";
import RandomImage from "./RandomImage";

import CommitGraph from "./CommitGraph";
import { projects, writings } from "@/data/portfolio";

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
        <p className="pt-4 text-sm font-normal leading-relaxed text-ink">
          Third-year engineering student building AI, systems, and web tools
          <br />
          seeking internships.
        </p>
        <p className="pt-2 text-sm font-normal leading-relaxed text-muted">
          bremsstrahlung: radiation emitted when something fast gets forced to slow down.
          <br />
          relatable.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 pt-5 text-sm">
          <a
            className="link-dashed text-accent"
            href="/resume/sagar_resume_wth.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            resume ↗
          </a>
          <a
            className="link-dashed text-accent"
            href="/resume/sagar_resume_wth.pdf"
            download="sagar-sharma-resume.pdf"
          >
            pdf ↓
          </a>

          <a className="link-dashed text-accent" href="mailto:sagarsharma.ai@protonmail.com">
            email ↗
          </a>
        </div>
      </section>

      <CommitGraph />

      <ContentSection
        eyebrow=""
        title="Projects"
        description=""
        items={projects.slice(0, 3)}
        href="/projects"
        linkLabel="all projects"
        compact
        pageBase="/projects"
      />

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
