import { ContentSection } from "./ContentSection";
import Heading from "./heading";
import RandomImage from "./RandomImage";
import CurrentDateTime from "./CurrentDateTime";
import { projects, writings } from "@/data/portfolio";

export default function Hero() {
  return (
    <div
      id="out"
      className="m-0 border-0 p-0 backdrop-blur-[2px] md:m-12 md:border-4 md:border-dashed md:border-ink md:p-16"
    >
      <section id="hero" className="text-ink">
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

        <div className="pt-6 flex flex-col">
          <a className="mb-2 text-lg border-b-2 border-dashed border-ink w-fit">
            what i am upto
          </a>
          <p className="pt-1 text-base text-muted">
            * learning: llms(
            <a
              className="inline-block min-h-6 hover:bg-accent-soft border-b-2 border-dashed border-accent"
              href="https://www.youtube.com/playlist?list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ"
            >
              karpathy playlist
            </a>{" "}
            and{" "}
            <a
              className="inline-block min-h-6 hover:bg-accent-soft border-b-2 border-dashed border-accent"
              href="https://cs336.stanford.edu/"
            >
              cs336
            </a>
            ) and gpu kernels(
            <a
              className="inline-block min-h-6 hover:bg-accent-soft border-b-2 border-dashed border-accent"
              href="https://www.google.com/search?q=pmpp+book&ie=UTF-8"
            >
              pmpp
            </a>
            )
          </p>

          <p className="pt-1 text-base text-muted">
            *{" "}
            <a
              className="inline-block min-h-6 hover:bg-accent-soft border-b-2 border-dashed border-accent"
              href="https://github.com/bremsstrahlung-57/ptq-vs-qlora-calibration"
            >
              Confidence Without Competence
            </a>
            <a>
              : researching on does finetuning and quantization pipeline (PTQ vs
              QLoRa) affect the confidence of LLMs.
            </a>
          </p>
        </div>
      </section>

      <ContentSection
        eyebrow=""
        title="Projects"
        description=""
        items={projects.slice(0, 3)}
        href="/projects"
        linkLabel="all projects"
      />

      <ContentSection
        eyebrow=""
        title="Research & Writing"
        description=""
        items={writings.slice(0, 3)}
        href="/writing"
        linkLabel="all writing"
      />

      <div className="flex flex-col pt-6">
        <a className="mb-2 text-lg border-b-2 border-dashed border-ink w-fit">
          books i have read
        </a>
        <p className="pt-1 text-base text-muted">
          <a
            className="inline-block min-h-6 hover:bg-accent-soft"
            href="https://www.google.com/search?q=grokking+algorithms&ie=UTF-8"
          >
            Grokking Algorithms
          </a>
        </p>
        <p className="pt-1 text-base text-muted">
          <a
            className="inline-block min-h-6 hover:bg-accent-soft"
            href="https://www.google.com/search?q=metamorphosis&ie=UTF-8"
          >
            Metamorphosis
          </a>
          ,{" "}
          <a
            className="inline-block min-h-6 hover:bg-accent-soft"
            href="https://www.google.com/search?q=the+invisible+man+hg+wells"
          >
            The Invisible Man
          </a>
          ,{" "}
          <a
            className="inline-block min-h-6 hover:bg-accent-soft"
            href="https://www.google.com/search?q=Vetala+Panchavimshati"
          >
            Vetala Panchavimshati
          </a>
          ,{" "}
          <a
            className="inline-block min-h-6 hover:bg-accent-soft"
            href="https://www.google.com/search?q=the+stranger+camus"
          >
            The Stranger
          </a>
          ,{" "}
          <a
            className="inline-block min-h-6 hover:bg-accent-soft"
            href="https://www.google.com/search?q=notes+from+underground"
          >
            Notes from Underground
          </a>
          ,{" "}
          <a
            className="inline-block min-h-6 hover:bg-accent-soft"
            href="https://www.google.com/search?q=white+nights"
          >
            White Nights
          </a>
        </p>
      </div>

      <div className="flex w-full justify-center pt-16 pb-4">
        <div className="w-72 border-t border-solid border-line" />
      </div>

      <RandomImage />
    </div>
  );
}
