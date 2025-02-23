"use client";
import React from "react";
import Link from "next/link";
import Heading from "./heading";
import Footer from "./Footer";

const hero = () => {
  return (
    <div className="pb-20 pt-20">
      <div>
        {/* <h1 className="text-3xl font-bold">
          <a href="https://bremsstrahlung.vercel.app/">
            <div className="button-container">
              <button className="button cornFlowerBlueBorder" id="hero">
                sagar
              </button>{" "}
            </div>
          </a>
        </h1> */}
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
          <li className="pt-2">* [Locked in]</li>
          <li className="pt-2">* [Locked in]</li>
        </ol>
        <Link
          href="/projects"
          className="no-underline hover:underline cornFlowerBlue"
        >
          * more →
        </Link>
      </div>

      <div className="pt-10">
        <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
          research papers
        </h1>
        <p className="text-base pt-4 text-gray-600">* (ᴗ˳ᴗ) zZ</p>
      </div>

      <div className="pt-10">
        <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
          my teachings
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
          <li className="pt-2">* [Locked in]</li>
          <li className="pt-2">* [Locked in]</li>
        </ol>
        <Link
          href="/teaching"
          className="no-underline hover:underline cornFlowerBlue"
        >
          * more →
        </Link>
      </div>
    </div>
  );
};

export default hero;
