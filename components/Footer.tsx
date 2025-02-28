"use client";

import React from "react";
import { useState } from "react";

const Footer = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode((prevMode) => {
      const newMode = !prevMode;
      document.body.style.backgroundColor = newMode ? "#111" : "#ffffff";
      document.body.style.color = newMode ? "#e4e4e4" : "#000000";
      document
        .getElementById("foot")
        ?.style.setProperty(
          "background-color",
          newMode ? "#111" : "#ffffff"
        );
        document
        .getElementById("foot")
        ?.style.setProperty("color", newMode ? "#e4e4e4" : "#000000");
      
      document.getElementById("hero")?.style.setProperty("color", newMode ? "#e4e4e4" : "#000000");
      document
        .getElementById("out")
        ?.style.setProperty("border-color", newMode ? "#ffffff" : "#000000");
      return newMode;
    });
  };

  return (
    <div
      id="foot"
      className="fixed bottom-0 p-4 w-full left-0 border-t-2 border-black-100 flex justify-center bg-white"
    >
      <a
        href="https://github.com/bremsstrahlung-57"
        className=""
      >
        github
      </a>
      <label className="pl-4 pr-4">|</label>
      <a href="https://x.com/barbarik____" className="links">twitter/x</a>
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
