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
  install?: string;
  demo?: { src: string; poster: string };
  modelSize?: { baselineMb: number; compressedMb: number };
  benchmarks?: { label: string; result: string }[];
};

export const slugify = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const resnetSize = { baselineMb: 44.77, compressedMb: 2.76 };

export const projects: PortfolioItem[] = [
  {
    title: "Bob",
    href: "https://github.com/bremsstrahlung-57/bob",
    description: "A desktop file manager for Windows, Linux and macOS.",
    meta: "rust · gpui · under development",
  },
  {
    title: "Modelfoil",
    href: "https://github.com/bremsstrahlung-57/ai-trading-cards",
    live: "https://modelfoil.vercel.app/",
    description:
      "Browse AI models as trading cards and compare up to three side by side.",
    meta: "next.js · react · tailwind css",
  },
  {
    title: "Daemon",
    href: "https://github.com/bremsstrahlung-57/daemon",
    description:
      "An AI desktop assistant inspired by Clippy, built with Tauri.",
    meta: "rust · tauri",
    demo: { src: "/projects/daemon1.mp4", poster: "/projects/daemon-card.webp" },
    why: "I first imagined a Clippy-like assistant powered by AI. I left the early Rust version when it became difficult, then returned to it for an OpenAI hackathon that allowed continuing an existing project as long as the main work happened during the event. I used the hackathon to build a basic implementation, though it is still unfinished.",
    broke:
      "Getting Moondream to install and run locally, and managing the chat and input windows, were the hardest parts. I was also new to Rust, which slowed the work.",
  },
  {
    title: "Lodestone",
    href: "https://github.com/bremsstrahlung-57/lodestone",
    description:
      "A local RAG engine for semantic search across your own files, without relying on filenames.",
    meta: "python · qdrant · rag · docker",
    why: "I wanted to find files by meaning instead of remembering their names. Lodestone searches documents semantically while keeping the workflow local.",
    broke:
      "The hardest parts were improving retrieval and deciding what to store in SQLite alongside Qdrant. Keeping full file contents in SQLite as well as data in Qdrant duplicates storage, and running everything in Docker uses a lot of memory. I would like to optimize both.",
    install: "npm install -g lodestone-r",
    demo: {
      src: "/projects/lodestone_demo.mp4",
      poster: "/projects/lodestone-card.webp",
    },
  },
  {
    title: "CNN compression for edge deployment",
    href: "https://github.com/bremsstrahlung-57/resnet18-compression",
    description:
      "A college study of pruning, quantization, and distillation for deploying ResNet-18 on CIFAR-10.",
    meta: "python · numpy · pytorch",
    modelSize: resnetSize,
    why: "This was a college project measuring how model compression techniques affect accuracy, file size, and CPU inference speed.",
    broke:
      "The first challenge was fitting the baseline training run within Colab's compute limits. Runs at 200 and then 175 epochs crashed; 150 epochs completed.",
    benchmarks: [
      {
        label: "Baseline ResNet-18",
        result: `95.34% top-1 accuracy · ${resnetSize.baselineMb} MB · 28.2 ms CPU latency`,
      },
      {
        label: "70% unstructured pruning",
        result:
          "94.94% accuracy, with no measurable model-size or latency reduction",
      },
      {
        label: "50% structured channel pruning",
        result: "94.25% accuracy · 10.73 MB · 1.62× speedup after fine-tuning",
      },
      {
        label: "Structured pruning + INT8 quantization",
        result: `94.32% accuracy · ${resnetSize.compressedMb} MB · 2.07× speedup · 15.5× smaller than baseline`,
      },
      {
        label: "Knowledge distillation",
        result: "Did not improve on the fine-tuned structured-pruning model",
      },
    ],
  },
  {
    title: "GETrekt",
    href: "https://github.com/bremsstrahlung-57/getrekt",
    description:
      "An HTTP server I built while following a low-level programming roadmap. I enjoyed making it.",
    meta: "c",
    demo: { src: "/projects/getrekt.mp4", poster: "/projects/getrekt-poster.webp" },
    why: "I was following a low-level programming roadmap and wanted to learn how a basic HTTP server works.",
    broke:
      "Figuring out the HTTP server setup and how to structure the REST API took the most effort. The CRUD operations were more straightforward.",
  },
  {
    title: "music_playr",
    href: "https://github.com/bremsstrahlung-57/music_playr",
    description:
      "A lightweight cross-platform desktop music player built with ImGui and miniaudio.",
    meta: "c++ · imgui · miniaudio",
    why: "I built it as a random project that came to mind.",
    broke:
      "Handling files and playback controls—play, pause, next, and previous—gave me the most trouble. I also tried to build a visualizer with AI, but it did not work out. I may revisit it; the player still has bugs and needs more polish.",
  },
  {
    title: "Sunny",
    href: "https://github.com/bremsstrahlung-57/sunny",
    description:
      "A terminal tool that fetches weather forecasts from OpenWeather.",
    meta: "python · terminal",
    why: "I saw someone make a similar tool in Go and wanted to try building one in Python.",
    broke:
      "Handling configuration and themes took the most effort. The rest of the project went fairly smoothly.",
  },
  {
    title: "chotu_grep",
    href: "https://github.com/bremsstrahlung-57/chotu-grep",
    description:
      "A small grep-like tool I built to learn how text search works. It is not a drop-in replacement for grep.",
    meta: "c",
  },
  {
    title: "lofi_radio_man",
    href: "https://github.com/bremsstrahlung-57/lofi-Radio",
    description:
      "A relaxing music player using YouTube, with a choice of backgrounds.",
    meta: "html · css · js · vite · iframes",
    why: "It was part of the roadmap I followed while learning web development.",
    live: "https://lofi-radio-man.vercel.app/",
  },
  {
    title: "minimalist-ui-skill",
    href: "https://github.com/bremsstrahlung-57/minimalist-ui-skill",
    description:
      "An agent skill for textured-minimal interfaces, with guidance on themes, composition, and generative backgrounds.",
    meta: "agent skill · frontend · ui",
    why: "I wanted to make the visual style I use on this site reusable as an agent skill.",
    broke:
      "The main challenge is still refining the look and feel; the skill continues to evolve.",
    live: "https://demo-app-eosin-phi.vercel.app/",
    install: "npx skills add bremsstrahlung-57/minimalist-ui-skill",
  },
  {
    title: "rl_blackjack",
    href: "https://github.com/bremsstrahlung-57/rl-blackjack",
    description: "A reinforcement-learning environment for a blackjack game.",
    meta: "python · gymnasium",
    why: "I wanted to get into reinforcement learning and learn more about it. This project gives me a basic starting point, and I have a lot of new ideas to try.",
    broke: "I got stuck while building the reinforcement-learning environment.",
  },
];

const featuredTitles = [
  "Lodestone",
  "CNN compression for edge deployment",
  "Daemon",
  "GETrekt",
  "Bob",
];

export const featuredProjects = featuredTitles
  .map((title) => projects.find((project) => project.title === title))
  .filter((project) => project !== undefined);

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
