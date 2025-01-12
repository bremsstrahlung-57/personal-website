"use client"; // Ensure this is a Client Component for interactivity
import React, { useEffect } from "react";

const hero = ({ isDarkMode }: { isDarkMode: boolean }) => {
  useEffect(() => {
  }, [isDarkMode]);

  return (
    <div className="pb-20 pt-20">
      <div>
        <h1 className="text-3xl font-bold">
          <a href="https://bremsstrahlung.vercel.app/">
            <div className="button-container">
              <button className="button" id="hero">bremsstrahlung</button>
            </div>
          </a>
        </h1>
        <p className="text-base pt-4">19</p>
        <p className="text-base pt-2">
          i am a first year ug student, into computer science and robotics.
        </p>
        <p className="text-base pt-2">love to learn (everything)</p>
        <p className="text-base pt-2">jack of all trades</p>
      </div>

      <div className="pt-16">
        <h1 className="font-bold text-2xl border-b-2 border-black-100 border-dashed w-fit">
          experience
        </h1>
        <ol className="text-base pt-4 text-gray-600" id="experience">
          <li className="pt-2">* [finding]</li>
          <li className="pt-2">* [finding]</li>
          <li className="pt-2">* [finding]</li>
        </ol>
      </div>

      <div className="pt-10">
        <h1 className="font-bold text-2xl border-b-2 border-black-100 border-dashed w-fit">
          projects
        </h1>
        <ol className="text-base pt-4 text-gray-600">
          <li className="pt-2">* [Locked in]</li>
          <li className="pt-2">* [Locked in]</li>
          <li className="pt-2">* [Locked in]</li>
        </ol>
      </div>

      <div className="pt-10">
        <h1 className="font-bold text-2xl border-b-2 border-black-100 border-dashed w-fit">
          research papers
        </h1>
        <p className="text-base pt-4 text-gray-600">* [no plans for now]</p>
      </div>

      <div className="pt-10">
        <h1 className="font-bold text-2xl border-b-2 border-black-100 border-dashed w-fit">
          blogs
        </h1>
        <ol className="text-base pt-4 text-gray-600">
          <li className="pt-2">* [Locked in]</li>
          <li className="pt-2">* [Locked in]</li>
          <li className="pt-2">* [Locked in]</li>
        </ol>
      </div>
    </div>
  );
};

export default hero;
