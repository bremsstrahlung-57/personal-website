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
      className="fixed bottom-0 left-0 flex w-full items-center justify-center border-t-2 border-black bg-white p-4 text-xs text-black transition-colors duration-200 dark:border-white dark:bg-[#111] dark:text-[#e4e4e4] sm:text-base"
    >
      <div className="flex items-center justify-center gap-4 divide-x divide-gray-400 dark:divide-gray-600 sm:gap-6">
        <a
          href="https://github.com/bremsstrahlung-57"
          className="transition-colors hover:text-gray-500 dark:hover:text-gray-400"
        >
          github
        </a>
        <a
          href="https://x.com/sagar0x5"
          className="pl-4 transition-colors hover:text-gray-500 dark:hover:text-gray-400 sm:pl-6"
        >
          twitter/x
        </a>
        <a
          href="https://www.linkedin.com/in/sagar-sharma-20a467262/"
          className="pl-4 transition-colors hover:text-gray-500 dark:hover:text-gray-400 sm:pl-6"
        >
          linkedin
        </a>
        <div className="flex items-center justify-center pl-4 sm:pl-6">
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
