"use client";
import React from "react";

export default function Teaching() {
  return (
    <div className="pt-10">
      <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
        Writing
      </h1>
      <ol className="text-base pt-4 text-gray-600 dark:text-gray-400">
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/numpy_for_noobs"
          >
            numpy_for_noobs
          </a>
        </li>
        <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
          <a>
            A beginner-friendly guide to NumPy. It has many important and
            commonly used functions and explained in really simple way.
          </a>
        </p>
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://gossamer-socks-9d6.notion.site/BM25-Search-2ded40bd723980359352df996c6b903a"
          >
            BM25 Search
          </a>
        </li>
        <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
          <a>
            BM25 search explained through examples. From TF-IDF&apos;s failures
            to saturation curves and length normalization, with working code.
          </a>
        </p>
      </ol>
    </div>
  );
}
