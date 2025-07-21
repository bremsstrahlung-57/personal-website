"use client";
import React from "react";

export default function Teaching() {
  return (
    <div className="pt-10">
      <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
        Jñāna Logs (Logs of Knowledge)
      </h1>
      <ol className="text-base pt-4 text-gray-500">
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/numpy_for_noobs"
          >
            numpy_for_noobs
          </a>
        </li>
        <p className="text-[14px] mb-2">
          <a>
            A beginner-friendly guide to NumPy, helping new programmers
            understand array manipulation and numerical operations.
          </a>
          <br></br>
          <a>Lang: Python(NumPy)</a>
        </p>
        <li className="pt-2">* [Learning]</li>
        <li className="pt-2">* [Learning]</li>
      </ol>
    </div>
  );
}
