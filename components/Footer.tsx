"use client";

import React from "react";
import { useState, useEffect } from "react";

const Footer = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setIsDarkMode(isDark);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);

    if (newMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <div
      id="foot"
      className="fixed bottom-0 p-4 w-full left-0 border-t-2 border-black dark:border-white flex justify-center bg-white dark:bg-[#111] text-black dark:text-[#e4e4e4] transition-colors duration-200"
    >
      <a href="https://github.com/bremsstrahlung-57" className="">
        github
      </a>
      <label className="pl-4 pr-4">|</label>
      <a href="https://x.com/barbarik____" className="links">
        twitter/x
      </a>
      <label className="pl-4 pr-4">|</label>
      <a
        href="https://www.linkedin.com/in/sagar-sharma-20a467262/"
        className="links"
      >
        linkedin
      </a>
      <label className="pl-4 pr-4">|</label>
      <div className="flex justify-center items-center pl-4">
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
  );
};

export default Footer;
