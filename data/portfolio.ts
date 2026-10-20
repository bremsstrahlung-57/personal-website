export type PortfolioItem = {
  title: string;
  href: string;
  description: string;
  meta: string;
  /** ISO date (YYYY-MM-DD). Overrides the GitHub creation date on the writing list. */
  date?: string;
  /** Optional write-up shown on the project page; each renders only when set. */
  why?: string;
  broke?: string;
  live?: string;
};

export const slugify = (title: string) =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const projects: PortfolioItem[] = [
  {
    title: "Daemon",
    href: "https://github.com/bremsstrahlung-57/daemon",
    description:
      "A proactive human-like desktop AI companion.",
    meta: "tauri · rust · ai",
  },
  {
    title: "Lodestone",
    href: "https://github.com/bremsstrahlung-57/lodestone",
    description: "A local-first semantic search engine for your own documents.",
    meta: "semantic search · local-first",
  },
  {
    title: "CNN compression for edge deployment",
    href: "https://github.com/bremsstrahlung-57/resnet18-compression",
    description: "Compression of CNN for edge deployment.",
    meta: "ml systems · quantization",
  },
  {
    title: "GETrekt",
    href: "https://github.com/bremsstrahlung-57/getrekt",
    description: "A HTTP server written in C.",
    meta: "c · networking",
  },
  {
    title: "music_playr",
    href: "https://github.com/bremsstrahlung-57/music_playr",
    description:
      "A desktop music player built in C++ with ImGui and miniaudio.",
    meta: "c++ · desktop",
  },
  {
    title: "Sunny",
    href: "https://github.com/bremsstrahlung-57/sunny",
    description: "Fetches and displays weather forecasts from the terminal.",
    meta: "cli · weather",
  },
  {
    title: "chotu_grep",
    href: "https://github.com/bremsstrahlung-57/chotu-grep",
    description: "grep, but smol.",
    meta: "c · cli",
  },
  {
    title: "lofi_radio_man",
    href: "https://lofi-radio-man.vercel.app/",
    description: "A lofi music player using YouTube's iFrame API.",
    meta: "web · audio",
  },
];

export const writings: PortfolioItem[] = [
  {
    title: "Confidence Without Competence",
    href: "https://github.com/bremsstrahlung-57/ptq-vs-qlora-calibration",
    description:
      "Investigating the impact of quantization-tuning pipeline orderings on LLM calibration and reliability.",
    meta: "llm calibration · research",
  },
  {
    title: "numpy_for_noobs",
    href: "https://github.com/bremsstrahlung-57/numpy_for_noobs",
    description:
      "A practical NumPy reference covering the functions you'll actually use, with clear examples.",
    meta: "numpy · guide",
  },
  {
    title: "BM25 Search",
    href: "https://gossamer-socks-9d6.notion.site/BM25-Search-2ded40bd723980359352df996c6b903a",
    description:
      "BM25 search explained through examples, from TF-IDF's failures to saturation curves and length normalization.",
    meta: "search · notes",
  },
];
