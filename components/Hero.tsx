"use client";
import React from "react";
import Heading from "./heading";
import Teaching from "@/app/teaching/page";
import Projects from "@/app/projects/page";

const hero = () => {
  return (
    <div
      id="out"
      className="p-20 md:m-20 md:border-2 border-dashed border-black dark:border-white m-0 border-0"
    >
      <div id="hero" className="text-black dark:text-[#e4e4e4]">
        <Heading />
        <p className="text-base pt-8">AI/ML · Low Level · Game Dev · Web</p>
        <p className="text-base pt-2">Trying to make/build something GREAT.</p>
      </div>

      <div className="pt-16">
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
      </div>

      <Projects />

      <Teaching />
    </div>
  );
};

export default hero;
