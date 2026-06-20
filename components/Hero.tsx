import { ContentSection } from "./ContentSection";
import Heading from "./heading";
import RandomImage from "./RandomImage";
import { projects, writings } from "@/data/portfolio";

export default function Hero() {
  return (
    <div
      id="out"
      className="m-0 border-0 p-0 md:m-12 md:border-4 md:border-dashed md:border-black md:p-16 dark:md:border-white"
    >
      <section id="hero" className="text-black dark:text-[#e4e4e4]">
        <p className="pb-5 text-xs text-gray-500 dark:text-gray-400">
          personal terminal / 2026
        </p>
        <Heading />
        <p className="max-w-2xl pt-6 text-sm italic leading-7 text-gray-500 dark:text-gray-400">
          The uncertainty ends when you act. Until then, you&apos;re just
          torturing yourself with possibilities.
        </p>
        <p className="pt-12 text-base">third year, engineering</p>
        <p className="pt-10 text-base text-gray-500 dark:text-gray-400">
          ai · systems · web
        </p>
        <p className="pt-1 text-base text-gray-500 dark:text-gray-400">
          python · c++ · c · rust
        </p>
      </section>

      <ContentSection
        eyebrow="selected"
        title="Projects"
        description="a few worth a closer look."
        items={projects.slice(0, 3)}
        href="/projects"
        linkLabel="all projects"
      />

      <ContentSection
        eyebrow="notes"
        title="Research & Writing"
        description="three from the archive."
        items={writings.slice(0, 3)}
        href="/writing"
        linkLabel="all writing"
      />

      <div className="flex w-full justify-center pt-16 pb-4">
        <div className="w-72 border-t border-solid border-gray-300 dark:border-gray-700" />
      </div>

      <RandomImage />
    </div>
  );
}
