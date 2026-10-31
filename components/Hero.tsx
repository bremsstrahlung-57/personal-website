import { ContentSection } from "./ContentSection";
import Heading from "./heading";
import RandomImage from "./RandomImage";
import CurrentDateTime from "./CurrentDateTime";
import CommitGraph from "./CommitGraph";
import { projects, writings } from "@/data/portfolio";

const books = [
  { title: "Grokking Algorithms", href: "https://www.google.com/search?q=grokking+algorithms&ie=UTF-8" },
  { title: "Metamorphosis", href: "https://www.google.com/search?q=metamorphosis&ie=UTF-8" },
  { title: "The Invisible Man", href: "https://www.google.com/search?q=the+invisible+man+hg+wells" },
  { title: "Vetala Panchavimshati", href: "https://www.google.com/search?q=Vetala+Panchavimshati" },
  { title: "The Stranger", href: "https://www.google.com/search?q=the+stranger+camus" },
  { title: "Notes from Underground", href: "https://www.google.com/search?q=notes+from+underground" },
  { title: "White Nights", href: "https://www.google.com/search?q=white+nights" },
];

export default function Hero() {
  return (
    <div
      id="out"
      className="content-ground content-frame-outline m-0 border-0 p-0 md:border-4 md:border-dashed md:p-16"
    >
      <section id="hero" className="rise text-ink">
        <p className="pb-5 text-xs text-muted">
          <CurrentDateTime />
        </p>
        <Heading />
        <p className="max-w-2xl pt-6 text-sm italic leading-7 text-muted">
          The uncertainty ends when you act. Until then, you&apos;re just
          torturing yourself with possibilities.
        </p>
        <p className="pt-6 text-base">third year, engineering</p>
        <p className="pt-6 text-base text-muted">
          ai · systems · web
        </p>
        <p className="pt-1 text-base text-muted">
          python · c++ · c · rust
        </p>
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

      <div className="flex w-full justify-center pt-16 pb-4">
        <div className="w-72 border-t border-solid border-line" />
      </div>

      <RandomImage />
    </div>
  );
}
