"use client";
import React from "react";
import Heading from "./heading";
import RandomImage from "./RandomImage";
import Teaching from "@/app/teaching/page";
import Projects from "@/app/projects/page";

const hero = () => {
  return (
    <div
      id="out"
      className="p-20 md:m-16 md:border-4 border-dashed border-black dark:border-white m-0 border-0"
    >
      <div id="hero" className="text-black dark:text-[#e4e4e4]">
        <Heading />
        <p className="text-sm text-muted-foreground text-gray-500 dark:text-gray-400 italic pt-6">
          {" "}
          The uncertainty ends when you act. Until then, you&apos;re just
          torturing yourself with possibilities.
        </p>
        <p className="text-base pt-12">second year, engineering</p>
        <p className="text-base text-gray-500 dark:text-gray-400 pt-10">
          ai · systems · web
        </p>
        <p className="text-base text-gray-500 dark:text-gray-400 pt-1">
          python · c++ · c · rust
        </p>
      </div>

      {/*<div className="pt-16">
        <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
          Experience
        </h1>
        <ol
          className="text-base pt-4 text-gray-600 dark:text-gray-400"
          id="experience"
        >
          <li className="pt-2">* [finding]</li>
          <li className="pt-2">* [finding]</li>
          <li className="pt-2">* [finding]</li>
        </ol>
      </div>*/}

      <Projects />

      <Teaching />

      <div className="w-full flex justify-center pt-16 pb-4">
        <div className="w-72 border-t border-solid border-gray-300 dark:border-gray-700"></div>
      </div>

      <RandomImage />
    </div>
  );
};

export default hero;
