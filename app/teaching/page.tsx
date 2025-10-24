"use client";
import React from "react";

export default function Teaching() {
  return (
    <div className="pt-10">
      <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
        Logs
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
          <a>A beginner-friendly guide to NumPy, helping new programmers.</a>
        </p>
        <li className="pt-2">* [Documenting]</li>
        <li className="pt-2">* [Documenting]</li>
      </ol>
    </div>
  );
}
