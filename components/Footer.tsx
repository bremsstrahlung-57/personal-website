import React from "react";
import Switch from "./Switch";

const Footer = () => {
  return (
    <div className="fixed bottom-0 p-4 w-full left-0 border-t-2 border-black-100 flex justify-center bg-white">
      <a href="https://github.com/bremsstrahlung-57">Github</a>
      <label className="pl-4 pr-4">|</label>
      <a href="https://x.com/barbarik____">Twitter</a>
      <label className="pl-4 pr-4">|</label>
      <Switch />
    </div>
  );
};

export default Footer;
