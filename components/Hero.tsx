"use client";
import React from "react";
import Heading from "./heading";
import Teaching from "@/app/teaching/page";
import Projects from "@/app/projects/page";

const hero = () => {
  return (
    <div id="out" className="p-20 md:m-20 md:border-2 border-dashed border-black m-0 border-0">
      <div>
        <Heading />
        <p className="text-base pt-8">ai/ml · low-level · game dev · web dev</p>
        <p className="text-base pt-2">
          just building cool stuff, breaking things, and figuring it all out.
        </p>
        <p className="text-base pt-2">
          Curious. Analytical. Builder. Optimizer. Explorer
        </p>
      </div>

      <div className="pt-16">
        <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
          experience
        </h1>
        <ol className="text-base pt-4 text-gray-600" id="experience">
          <li className="pt-2">* [finding]</li>
          <li className="pt-2">* [finding]</li>
          <li className="pt-2">* [finding]</li>
        </ol>
      </div>

      <Projects/>

      <div className="pt-10">
        <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
          research papers
        </h1>
        <p className="text-base pt-4 text-gray-600">* (ᴗ˳ᴗ) zZ</p>
      </div>

      <Teaching />
    </div>
  );
};

export default hero;
