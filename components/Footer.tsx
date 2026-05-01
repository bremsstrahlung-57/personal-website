"use client";

import React from "react";
import { useState, useEffect } from "react";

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
      className="fixed bottom-0 p-4 w-full left-0 border-t-2 border-black dark:border-white flex justify-center items-center bg-white dark:bg-[#111] text-black dark:text-[#e4e4e4] text-xs sm:text-base transition-colors duration-200"
    >
      <div className="flex justify-center items-center gap-4 sm:gap-6 divide-x divide-gray-400 dark:divide-gray-600">
        <a
          href="https://github.com/bremsstrahlung-57"
          className="hover:text-gray-500 dark:hover:text-gray-400 transition-colors"
        >
          github
        </a>
        <a
          href="https://x.com/sagar0x5"
          className="pl-4 sm:pl-6 links hover:text-gray-500 dark:hover:text-gray-400 transition-colors"
        >
          twitter/x
        </a>
        <a
          href="https://www.linkedin.com/in/sagar-sharma-20a467262/"
          className="pl-4 sm:pl-6 links hover:text-gray-500 dark:hover:text-gray-400 transition-colors"
        >
          linkedin
        </a>
        <div className="pl-4 sm:pl-6 flex justify-center items-center">
          <label className="switch">
            <input
              type="checkbox"
              checked={isDarkMode}
              onChange={toggleDarkMode}
            />
            <span className="slider" id="mode"></span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Footer;
