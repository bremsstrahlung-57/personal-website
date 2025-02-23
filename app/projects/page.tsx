"use client";
import Heading from "@/components/heading";
import React from "react";
import Footer from "@/components/Footer";

export default function Teaching() {
  return (
    <div className="pb-20 pt-20">
      <div className="flex-col flex justify-center items-center mr-[20%] ml-[20%]">
        <Heading />
        <ol className="text-base pt-4">
          <li className="pt-4 cornFlowerBlue">
            <a>* </a>
            <a
              className="no-underline hover:underline"
              href="https://lofi-radio-man.vercel.app/"
            >
              lofi_radio_man
            </a>
          </li>
          <p className="text-gray-500 text-[14px] ">
            A Lofi Relaxing website that plays music using hidden Youtube
            iFrames API
          </p>
          <li className="pt-4">* [Locked in]</li>
          <li className="pt-4">* [Locked in]</li>
        </ol>
      </div>
      <Footer />
    </div>
  );
}
