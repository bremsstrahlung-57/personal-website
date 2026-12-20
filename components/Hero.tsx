import Link from "next/link";
import Image from "next/image";
import { ContentSection } from "./ContentSection";
import { VisitCounter } from "./VisitCounter";
import { TextPlanet } from "./TextPlanet";
import Heading from "./heading";
import { CopyButton } from "./CopyButton";
import CommitGraph from "./CommitGraph";
import { ProjectIndex } from "./ProjectList";
import { featuredProjects, writings } from "@/data/portfolio";

import CurrentDateTime from "./CurrentDateTime";
import RandomImage from "./RandomImage";
import { getShelfImages } from "@/lib/randomImages";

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

const email = "sagarsharma.ai@protonmail.com";

export default async function Hero() {
  const photos = (await getShelfImages()).map(({ src, alt }) => ({ src, alt }));
  return (
    <div
      id="out"
      className="content-ground m-0 border-0 p-4 sm:p-6 md:p-8"
    >
      <section id="hero" className="rise grid items-center gap-10 pt-3 text-ink md:grid-cols-[1fr_13rem] md:pt-5">
        <div className="min-w-0">
          <div className="mb-5 text-xs text-muted"><CurrentDateTime /></div>
          <Heading />
          <p className="pt-7 text-balance text-sm leading-relaxed sm:text-base">
            i’m sagar, an engineering student. i love building things that run locally.
          </p>
          <p className="pt-2 text-balance text-xs font-normal leading-relaxed text-muted">
            bremsstrahlung: radiation emitted when something fast gets forced to slow down. relatable.
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-xs sm:gap-x-5 sm:text-sm">
            <span className="inline-flex items-center justify-center gap-2 max-[359px]:w-full">
              <span aria-hidden="true" className="h-2 w-2 bg-accent" />
              in search of j*b
            </span>
            <a
              className="link-dashed text-accent"
              href="/resume/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              resume ↗
            </a>

            <span className="inline-flex items-center">
              <a className="link-dashed text-accent" href={`mailto:${email}`}>email ↗</a>
              <CopyButton value={email} label="Copy email address" />
            </span>
          </div>
        </div>
        <RandomImage photos={photos} />
      </section>

      <section className="pt-10 text-sm leading-relaxed sm:text-base">
        <h2 className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold">
          what i’m up to
        </h2>
        <p className="mt-4">
          i’m building <Link className="link-dashed text-accent" href="/projects/bob">Bob</Link>, a file manager in Rust for Windows, Linux and macOS.
        </p>
      </section>

      <section className="pt-10" aria-labelledby="selected-projects">
        <h2
          id="selected-projects"
          className="w-fit border-b-2 border-dashed border-accent text-2xl font-bold"
        >
          Projects
        </h2>
        <ProjectIndex items={featuredProjects} />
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

      <footer className="mt-16 pb-6 text-center">
        <div aria-hidden="true" className="mb-5 flex items-center justify-center gap-3 text-accent">
          <span className="w-16 border-t border-dashed border-current" />
          <span className="h-2 w-2 rotate-45 bg-current" />
          <span className="w-16 border-t border-dashed border-current" />
        </div>
        <blockquote className="mx-auto max-w-[48ch] text-balance text-sm italic leading-relaxed text-muted sm:text-base">
          <span className="block font-medium text-ink">“the uncertainty ends when you act.</span>
          Until then, you&apos;re just torturing yourself with&nbsp;possibilities.”
        </blockquote>
        <div className="mt-8">
          <TextPlanet />
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          <a href="/badges/bremsstrahlung.svg" download title="Download my 88×31 badge">
            <Image src="/badges/bremsstrahlung.svg" width={88} height={31} alt="Download the bremsstrahlung badge" />
          </a>
          <Image src="/badges/caffeine.svg" width={88} height={31} alt="Powered by caffeine" />
          <a href="https://github.com/bremsstrahlung-57/personal-website" title="View this site's source on GitHub">
            <Image src="/badges/source.svg" width={88} height={31} alt="View source" />
          </a>
        </div>
        <nav aria-label="Webring" className="mt-4 text-xs text-muted">
          webring · <a className="link-dashed text-accent" href="https://v-os-portfolio-one.vercel.app/">visit v-os ↗</a>
        </nav>
        <VisitCounter />
      </footer>
    </div>
  );
}
