"use client";
import React from "react";

export default function Projects() {
  return (
    <div className="pt-10">
      <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
        projects
      </h1>
      <ol className="text-base pt-4 text-gray-600">
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://lofi-radio-man.vercel.app/"
          >
            lofi_radio_man
          </a>
        </li>
        <p className="text-[14px] mb-2">
          A relaxing web-based Lofi music player using YouTube&apos;s hidden
          iFrame API. Tech Used: HTML, CSS, JavaScript, Vite
        </p>
        <li className="pt-2">* [Locked in]</li>
        <li className="pt-2">* [Locked in]</li>
      </ol>
    </div>
  );
}
