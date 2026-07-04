import { ContentSection } from "./ContentSection";
import { GameOfLifeToggle } from "./GameOfLifeToggle";
import Heading from "./heading";
import RandomImage from "./RandomImage";
import { projects, writings } from "@/data/portfolio";

export default function Hero() {
  return (
    <div
      id="out"
      className="m-0 border-0 p-0 backdrop-blur-[2px] md:m-12 md:border-4 md:border-dashed md:border-black md:p-16 dark:md:border-white"
    >
      <section id="hero" className="text-black dark:text-[#e4e4e4]">
        <p className="pb-5 text-xs text-gray-500 dark:text-gray-400">
          personal terminal / 2026
        </p>
        <Heading />
        <GameOfLifeToggle />
        <p className="max-w-2xl pt-6 text-sm italic leading-7 text-gray-500 dark:text-gray-400">
          The uncertainty ends when you act. Until then, you&apos;re just
          torturing yourself with possibilities.
        </p>
        <p className="pt-6 text-base">third year, engineering</p>
        <p className="pt-6 text-base text-gray-500 dark:text-gray-400">
          ai · systems · web
        </p>
        <p className="pt-1 text-base text-gray-500 dark:text-gray-400">
          python · c++ · c · rust
        </p>

        <div className="pt-6 flex flex-col">
          <a className="mb-2 text-lg border-b-2 border-dashed border-black w-fit">
            what i am upto
          </a>
          <p className="pt-1 text-base text-gray-500 dark:text-gray-400">
            * learning: llms(
            <a
              className="hover:bg-yellow-400/75 border-b-2 border-dashed border-[cornflowerblue] dark:hover:bg-fuchsia-950"
              href="https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ"
            >
              karpathy playlist
            </a>{" "}
            and{" "}
            <a
              className="hover:bg-yellow-400/75 border-b-2 border-dashed border-[cornflowerblue] dark:hover:bg-fuchsia-950"
              href="https://cs336.stanford.edu/"
            >
              cs336
            </a>
            ) and gpu kernels(
            <a
              className="hover:bg-yellow-400/75 border-b-2 border-dashed border-[cornflowerblue] dark:hover:bg-fuchsia-950"
              href="https://www.google.com/search?q=pmpp+book&ie=UTF-8"
            >
              pmpp
            </a>
            )
          </p>

          <p className="pt-1 text-base text-gray-500 dark:text-gray-400">
            *{" "}
            <a
              className="hover:bg-yellow-400/75 border-b-2 border-dashed border-[cornflowerblue] dark:hover:bg-fuchsia-950"
              href="https://github.com/bremsstrahlung-57/daemon"
            >
              Daemon
            </a>
            <a>
              : a desktop ai companion built in Tauri, Rust. not another chatbot
              wrapper. a assitant that actually feel like a human or something
              like that.
            </a>
          </p>
          <p className="pt-1 text-base text-gray-500 dark:text-gray-400">
            *{" "}
            <a
              className="hover:bg-yellow-400/75 border-b-2 border-dashed border-[cornflowerblue] dark:hover:bg-fuchsia-950"
              href="https://github.com/bremsstrahlung-57/ptq-vs-qlora-calibration"
            >
              Confidence Without Competence
            </a>
            <a>
              : researching on does finetuning and quantization pipeline (PTQ vs
              QoLora) affect the confidence of LLMs.
            </a>
          </p>
          <a className="mb-2 mt-4 text-lg border-b-2 border-dashed border-black w-fit">
            books i have read
          </a>
          <p className="pt-1 text-base text-gray-500 dark:text-gray-400">
            <a
              className="hover:bg-yellow-400/75 dark:hover:bg-fuchsia-950"
              href="https://www.google.com/search?q=grokking+algorithms&ie=UTF-8"
            >
              Grokking Algorithms
            </a>
          </p>
          <p className="pt-1 text-base text-gray-500 dark:text-gray-400">
            <a
              className="hover:bg-yellow-400/75 dark:hover:bg-fuchsia-950"
              href="https://www.google.com/search?q=metamorphosis&ie=UTF-8"
            >
              Metamorphosis
            </a>
            ,{" "}
            <a
              className="hover:bg-yellow-400/75 dark:hover:bg-fuchsia-950"
              href="https://www.google.com/search?q=the+invisible+man+hg+wells"
            >
              The Invisible Man
            </a>
            ,{" "}
            <a
              className="hover:bg-yellow-400/75 dark:hover:bg-fuchsia-950"
              href="https://www.google.com/search?q=Vetala+Panchavimshati"
            >
              Vetala Panchavimshati
            </a>
            ,{" "}
            <a
              className="hover:bg-yellow-400/75 dark:hover:bg-fuchsia-950"
              href="https://www.google.com/search?q=the+stranger+camus"
            >
              The Stranger
            </a>
            ,{" "}
            <a
              className="hover:bg-yellow-400/75 dark:hover:bg-fuchsia-950"
              href="https://www.google.com/search?q=notes+from+underground"
            >
              Notes from Underground
            </a>
          </p>
        </div>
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
