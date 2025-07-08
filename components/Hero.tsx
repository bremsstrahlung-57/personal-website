"use client";
import React from "react";
import Heading from "./heading";
import Teaching from "@/app/teaching/page";
import Projects from "@/app/projects/page";

const hero = () => {
  return (
    <div
      id="out"
      className="p-20 md:m-20 md:border-2 border-dashed border-black m-0 border-0"
    >
      <div>
        <Heading />
        <p className="text-base pt-8">AI/ML · Systems · Games · Web</p>
        <p className="text-base pt-2">
          Just building stuff, Breaking things, and Figuring it all out.
        </p>
        <p className="text-base pt-2">Not perfect. Just persistent</p>
        <p className="text-base pt-2">
          Curious. Analytical. Builder. Optimizer. Explorer
        </p>
      </div>

      <div className="pt-16">
        <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
          Experience
        </h1>
        <ol className="text-base pt-4 text-gray-600" id="experience">
          <li className="pt-2">* [finding]</li>
          <li className="pt-2">* [finding]</li>
          <li className="pt-2">* [finding]</li>
        </ol>
      </div>

      <Projects />

      <Teaching />

      <div className="pt-10">
        <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
          pictures i clicked
        </h1>
        <p className="text-base pt-4 text-gray-600">* (ᴗ˳ᴗ) zZ</p>
        <p className="text-base pt-4 text-gray-600">* soon</p>
      </div>
    </div>
  );
};

export default hero;
