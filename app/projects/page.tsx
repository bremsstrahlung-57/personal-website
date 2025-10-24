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
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/sunny"
          >
            Sunny
          </a>
        </li>
        <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
          <a>A beautiful CLI weather app</a>
        </p>

        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/music_playr"
          >
            music_playr{" "}
            <span className="text-opacity-65 text-black-100 dark:text-gray-500">
              (in dev)
            </span>
          </a>
        </li>
        <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
          <a>A GUi music player built with C++, miniaudio and ImGui</a>
        </p>

        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/getrekt"
          >
            GETrekt
          </a>
        </li>
        <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
          <a>A HTTP server written in C</a>
        </p>

        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/chotu-grep"
          >
            chotu_grep
          </a>
        </li>
        <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
          <a>grep, but smol.</a>
        </p>

        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://lofi-radio-man.vercel.app/"
          >
            lofi_radio_man
          </a>
        </li>
        <p className="text-[14px] mb-2 text-gray-600 dark:text-gray-400">
          <a>A lofi music player using YouTube&apos;s iFrame API.</a>
        </p>

        <li className="pt-2">* [Locked in]</li>
        <li className="pt-2">* [Locked in]</li>
      </ol>
    </div>
  );
}
