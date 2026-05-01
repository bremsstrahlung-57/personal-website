"use client";
import React from "react";

export default function Projects() {
  return (
    <div className="pt-10">
      <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
        Projects
      </h1>
      <ol className="text-base pt-4 text-gray-600 dark:text-gray-400">
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://github.com/bremsstrahlung-57/lodestone"
          >
            Lodestone
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>A local-first semantic search engine for your own documents.</a>
          </p>
        </li>
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://github.com/bremsstrahlung-57/practicum-project"
          >
            cnn compression for edge depolyment
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>
              Structured pruning and static INT8 quantization of ResNet-18 for
              edge deployment.
            </a>
          </p>
        </li>
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://github.com/bremsstrahlung-57/getrekt"
          >
            GETrekt
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>A HTTP server written in C</a>
          </p>
        </li>
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://github.com/bremsstrahlung-57/music_playr"
          >
            music_playr{" "}
            <span className="text-opacity-65 text-black-100 dark:text-gray-500"></span>
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>A desktop music player built in C++ with ImGui and miniaudio.</a>
          </p>
        </li>
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://github.com/bremsstrahlung-57/sunny"
          >
            Sunny
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>Fetches and displays weather forecasts from the terminal.</a>
          </p>
        </li>
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://github.com/bremsstrahlung-57/chotu-grep"
          >
            chotu_grep
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>grep, but smol.</a>
          </p>
        </li>
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline transition-colors hover:text-black dark:hover:text-white"
            href="https://lofi-radio-man.vercel.app/"
          >
            lofi_radio_man
          </a>
          <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
            <a>A lofi music player using YouTube&apos;s iFrame API.</a>
          </p>
        </li>
      </ol>
    </div>
  );
}
