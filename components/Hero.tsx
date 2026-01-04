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
        <p className="text-xs pt-8 italic">
          {" "}
          The uncertainty ends when you act. Until then, you&apos;re just
          torturing yourself with possibilities.
        </p>
        <p className="text-sm pt-8">
          B.Tech AI & Data Science student working across low-level programming
          and applied machine learning.
        </p>
        <p className="text-sm pt-8">AI/ML · Low Level · Game Dev · Web</p>
        <p className="text-sm pt-2">Python · C++ · C · Rust · SQL</p>
        <p className="text-sm pt-8">
          I care about understanding how things work end to end, from memory and
          kernels to models and inference.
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
    </div>
  );
};

export default hero;
