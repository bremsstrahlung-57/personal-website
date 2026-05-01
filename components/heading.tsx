"use client";
import React, { useState } from "react";
import Image from "next/image";

const messages = [
  "it gets easier",
  "you were made for this",
  "the light is still there",
  "keep going anyway",
  "somebody out there is rooting for you",
  "morning always comes",
  "you survived every bad day so far",
  "small things count",
  "it's not too late",
  "you're allowed to start over",
  "what is the good life?",
  "does free will exist?",
  "is suffering necessary?",
  "we are condemned to be free",
  "the unexamined life",
  "time is a flat circle",
  "can meaning be made?",
  "god is dead and we killed him",
  "to be is to be perceived",
  "the ship of Theseus",
  "the vibes were miscalibrated",
  "nobody asked but here we are",
  "this is someone's fault",
  "reality is just a suggestion",
  "anyway moving on",
  "not my problem honestly",
  "the lore runs deep",
  "we don't talk about that",
  "extremely normal behavior",
  "this is fine",
  "cleopatra lived closer to the moon landing than to the pyramids",
  "a day on venus is longer than its year",
  "trees can communicate through fungal networks",
  "bananas are slightly radioactive",
  "there are more possible chess games than atoms in the universe",
  "the sun is a middle-aged star",
  "mantis shrimp can see 16 types of color",
  "octopuses have three hearts",
  "the moon is drifting away from earth",
  "hot water can freeze faster than cold water",
  "discombobulate",
  "kerfuffle",
  "brouhaha",
  "hullabaloo",
  "gobsmacked",
  "flabbergasted",
  "widdershins",
  "bumfuzzled",
  "lollygag",
  "cattywampus",
  "sonder",
  "liminal",
  "hiraeth",
  "petrichor",
  "lacuna",
  "ephemeral",
  "apophenia",
  "eudaimonia",
  "vellichor",
  "kenopsia",
];

const Heading = () => {
  const [viewState, setViewState] = useState<"normal" | "dialog" | "minimized">(
    "normal",
  );
  const [dialogMessage, setDialogMessage] = useState("");
  const [iconSrc, setIconSrc] = useState("/hopecore/gif3.gif");

  const getNewMessage = () => {
    setDialogMessage(messages[Math.floor(Math.random() * messages.length)]);
  };

  const openDialog = () => {
    getNewMessage();
    setViewState("dialog");
  };

  if (viewState === "minimized") {
    return (
      <div className="fixed bottom-24 right-4 md:right-10 z-50 w-64 transition-all duration-300 animate-in slide-in-from-bottom-10">
        <div className="window">
          <div className="title-bar">
            <div className="title-bar-text">System message</div>
            <div className="title-bar-controls">
              <button
                aria-label="Maximize"
                onClick={() => setViewState("dialog")}
              ></button>
              <button
                aria-label="Close"
                onClick={() => setViewState("normal")}
              ></button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (viewState === "dialog") {
    return (
      <div className="flex justify-center w-full">
        <div
          className="window my-4 md:my-0 transition-all duration-300 animate-in zoom-in-95"
          style={{ width: 450, maxWidth: "100%" }}
        >
          <div className="title-bar">
            <div className="title-bar-text" style={{ fontSize: "16px" }}>
              System message
            </div>
            <div className="title-bar-controls">
              <button
                aria-label="Minimize"
                onClick={() => setViewState("minimized")}
              ></button>
              <button
                aria-label="Close"
                onClick={() => setViewState("normal")}
              ></button>
            </div>
          </div>
          <div className="window-body">
            <div className="flex items-center gap-4 mb-4 mt-2 p-2">
              <Image
                src={iconSrc}
                alt="info"
                width={40}
                height={40}
                className="w-10 h-10 shrink-0"
                unoptimized
                onError={() =>
                  setIconSrc(
                    "https://win98icons.alexmeub.com/icons/png/msg_information-0.png",
                  )
                }
              />
              <p style={{ margin: 0, fontSize: "18px", lineHeight: "1.4" }}>
                {dialogMessage}
              </p>
            </div>
            <div className="flex justify-center gap-4 mt-6 mb-4">
              <button
                onClick={getNewMessage}
                style={{ minWidth: 90, fontSize: "16px", padding: "4px 8px" }}
              >
                OK
              </button>
              <button
                onClick={() => setViewState("normal")}
                style={{ minWidth: 90, fontSize: "16px", padding: "4px 8px" }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">
        <button
          onClick={openDialog}
          className="button cornFlowerBlueBorder font-extrabold inline-block px-6 py-3"
          id="hero"
        >
          Sagar Sharma{" "}
        </button>
      </h1>
    </div>
  );
};

export default Heading;
