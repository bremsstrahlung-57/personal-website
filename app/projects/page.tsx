"use client";
import React from "react";

export default function Projects() {
  return (
    <div className="pt-10">
      <h1 className="font-bold text-2xl border-b-2 cornFlowerBlueBorder border-dashed w-fit">
        Projects
      </h1>
      <ol className="text-base pt-4 text-gray-600">
        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/sunny"
          >
            Sunny
          </a>
        </li>
        <p className="text-[14px] mb-2">
          <a>a cli tool to get the weather of a city</a>
          <br></br>
          <a>Lang: Python</a>
        </p>

        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/getrekt"
          >
            GETrekt
          </a>
        </li>
        <p className="text-[14px] mb-2">
          <a>web server in c</a>
          <br></br>
          <a>Lang: C | Database: SQLite</a>
        </p>

        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/chotu-grep"
          >
            chotu_grep
          </a>
        </li>
        <p className="text-[14px] mb-2">
          <a>grep, but smol.</a>
          <br></br>
          <a>Lang: C</a>
        </p>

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
          <a>
            A relaxing web-based Lofi music player using YouTube&apos;s hidden
            iFrame API.
          </a>
          <br></br>
          <a>Lang: HTML, CSS, JavaScript</a>
        </p>

        <li className="pt-2 cornFlowerBlue">
          <a>* </a>
          <a
            className="no-underline hover:underline"
            href="https://tatpara.netlify.app/"
          >
            Tatpara
          </a>
          <a> | </a>
          <a
            className="no-underline hover:underline"
            href="https://github.com/bremsstrahlung-57/Tatpara"
          >
            {" "}
            git{" "}
          </a>
        </li>

        <p className="text-[14px] mb-2">
          <a>it&apos;s productivity app with story mode (made with friends)</a>
          <br></br>
          <a>Lang: JavaScript, CSS, HTML, Python(FastAPI)</a>
        </p>

        <li className="pt-2">* [Locked in]</li>
        <li className="pt-2">* [Locked in]</li>
      </ol>
    </div>
  );
}
