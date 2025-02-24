"use client";
import React from "react";

const Heading = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold">
        <a href="https://bremsstrahlung.vercel.app/">
          <div className="button-container">
            <button className="button cornFlowerBlueBorder" id="hero">
              bremsstrahlung
            </button>{" "}
          </div>
        </a>
      </h1>
    </div>
  );
}
export default Heading;
