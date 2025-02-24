"use client";
import Footer from "@/components/Footer";
import Heading from "@/components/heading";
import React from "react";

export default function Teaching() {
  return (
    <div className="h-full w-full pb-20 pt-20 crt">
      <div className="flex-col flex justify-center items-center mr-[20%] ml-[20%]">
        <Heading />
        <ol className="text-base pt-4 text-gray-500">
          <li className="pt-4 cornFlowerBlue">
            <a>* </a>
            <a
              className="no-underline hover:underline"
              href="https://github.com/bremsstrahlung-57/numpy_for_noobs"
            >
              numpy_for_noobs
            </a>
            <p className="text-gray-800 text-[12px] ">
              I created this guide while learning NumPy myself. Inside,
              you&apos;ll find clear examples and explanations of the most
              commonly used NumPy functions in Machine Learning.
            </p>
          </li>
          <li className="pt-4">* [Locked in]</li>
          <li className="pt-4">* [Locked in]</li>
        </ol>
      </div>
      <Footer />
    </div>
  );
}
