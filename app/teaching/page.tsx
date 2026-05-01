"use client";
import React from "react";

export default function Teaching() {
  return (
    <div className="pt-10">
      <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
        Research & Writing
      </h1>
      <ol className="text-base pt-4 text-gray-600 dark:text-gray-400">
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://github.com/bremsstrahlung-57/ptq-vs-qlora-calibration"
          >
            Confidence Without Competence
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>
              Investigating the impact of quantization-tuning pipeline orderings
              (PTQ vs. QLoRA) on LLM calibration and reliability.
            </a>
          </p>
        </li>
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://github.com/bremsstrahlung-57/numpy_for_noobs"
          >
            numpy_for_noobs
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>
              A practical NumPy reference covering the functions youll actually
              use, with clear examples.
            </a>
          </p>
        </li>
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://gossamer-socks-9d6.notion.site/BM25-Search-2ded40bd723980359352df996c6b903a"
          >
            BM25 Search
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>
              BM25 search explained through examples. From TF-IDF&apos;s
              failures to saturation curves and length normalization, with
              working code.
            </a>
          </p>
        </li>
      </ol>
    </div>
  );
}
