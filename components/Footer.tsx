"use client";

import React from "react";
import { useState, useEffect } from "react";
import { GameOfLifeToggle } from "./GameOfLifeToggle";


const Footer = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const isDark =
      savedTheme === "dark" ||
      (!savedTheme && document.documentElement.classList.contains("dark"));

    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    setIsDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);

    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div
      id="foot"
      className="fixed bottom-0 left-0 flex w-full items-center justify-center border-t-2 border-ink bg-surface p-4 text-xs text-ink transition-colors duration-200 sm:text-base"
    >
      <div className="flex items-center justify-center">
        <div className="flex items-center justify-center gap-2 divide-x divide-line sm:gap-6">
          <a
            href="https://github.com/bremsstrahlung-57"
            className="link-dashed py-1"
          >
            github
          </a>
          <a
            href="https://x.com/sagar0x5"
            className="link-dashed pl-2 py-1 sm:pl-6"
          >
            twitter/x
          </a>
          <a
            href="https://www.linkedin.com/in/sagar-sharma-20a467262/"
            className="link-dashed pl-2 py-1 sm:pl-6"
          >
            linkedin
          </a>
          <div className="flex items-center justify-center gap-3 pl-2 sm:pl-6">
            <label className="switch">
              <input
                type="checkbox"
                checked={isDarkMode}
                onChange={toggleDarkMode}
                aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                data-theme-toggle="true"
              />
              <span className="slider" id="mode"></span>
            </label>
            <GameOfLifeToggle />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Footer;
