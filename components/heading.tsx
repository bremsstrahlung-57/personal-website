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
  "i could fix me, and i will",
  "when the goal is to experience, everything is a win",
  "my favourite conspiracy theory is that all my hard work will pay off",
  "i am fucking important",
  "to be free is to detach",
  "the whole world is a reflection of your state and thinking",
  "if good things lasted forever would we appreciate how precious they are?",
  "strength is born in honesty, not in pretending to be okay",
  "being smart has never stopped me from being a complete fucking idiot",
  "the key to life is gaslighting yourself",
  "you are consumed. you are the product of internet.",
  "it's you fighting with yourself",
  "no one is bothering you",
  "sometimes you just have to accept that it's over",
  "goodbye university hello drugdealing",
  "whoever prayed on my downfall pray harder",
  "be more like pluto. don't give a fuck.",
  "the lion is a little sleepy and wants to take a little nap maybe",
  "lore update: the suffering continues",
  "i'm aware. wow, rude.",
  "yeah",
  "it will make sense one day, even if that day is far away",
  "you are quietly becoming someone you needed before",
  "nothing blooms all year, be patient with yourself",
  "you are allowed to be both a masterpiece and a work in progress",
  "the fact that you're trying still counts",
  "hope is stubborn like that",
  "you didn't come this far just to stall here",
  "something good is forming, even if you can't see it yet",
  "you are not behind, you are on your path",
  "stay. it gets better in ways you can't predict",
  "you are the observer and the observed",
  "identity is just memory pretending to be stable",
  "desire creates the illusion of lack",
  "freedom is terrifying because it removes excuses",
  "you cannot step into the same mind twice",
  "certainty is often just unchallenged belief",
  "the self is a story that updates in real time",
  "suffering is resistance meeting reality",
  "meaning is negotiated, not discovered",
  "awareness is the only constant",
  "we really woke up and decided to exist again",
  "this feels illegal but continue",
  "someone definitely pressed the wrong button",
  "this is above my pay grade spiritually",
  "we're just freestyling life at this point",
  "this could have gone better",
  "we'll circle back (we won't)",
  "this is a problem for future you",
  "no thoughts just vibes just consequences",
  "we are once again asking what is happening",
  "sharks existed before trees",
  "there's a species of jellyfish that can technically live forever",
  "your brain named itself",
  "saturn could float in water if you had a big enough bathtub",
  "wombats have cube-shaped poop",
  "space is completely silent",
  "venus spins backwards compared to most planets",
  "your stomach replaces its lining every few days",
  "there are more trees on earth than stars in the milky way",
  "an octopus can taste with its arms",
  "jestermaxxing",
  "looksmaxxing",
  "mogged",
  "67",
  "tung tung tung sahur",
  "snollygoster",
  "flummoxed",
  "skedaddle",
  "gadzooks",
  "malarkey",
  "blatherskite",
  "collywobbles",
  "nincompoop",
  "absquatulate",
  "dinglehopper",
  "sonder",
  "saudade",
  "resilience",
  "equanimity",
  "ineffable",
  "solitude",
  "transience",
  "duality",
  "stillness",
  "becoming",
  "you are temporary but your actions echo",
  "existence is weird, act accordingly",
  "the universe is under no obligation to make sense to you",
  "you are a pattern that learned to question itself",
  "everything matters and nothing does, pick your framing",
  "you are both late and exactly on time",
  "this moment will never happen again",
  "you are not separate from the story, you are the story",
  "even confusion is a form of progress",
  "keep going, if only to see what happens",
  "Oh no! You got older again",
  "you don't exist",
  "Who Am I",
  "or is your portfolio attarcting exactly who it's designed for?",
  "or are you showing projects that speak to everyone (and no one)?",
  "Do you love cats?:3",
  "stay determined",
  "are you lost?",
  "We are like strangers who know each other very well.",
  "Nietzsche spoke of this.",
  "hotel",
  "It's about time but finally...",
  "do you want me to add this line or you're pointing to somethine else?",
  "LAST NIGHT I DREAMT THAT SOMEBODY LOVED ME.",
  "damn",
  "type shi",
  "Have you tried not giving up and using whimsy and hope",
];

const Heading = () => {
  const [viewState, setViewState] = useState<"normal" | "dialog" | "minimized">(
    "normal",
  );
  const [dialogMessage, setDialogMessage] = useState("");
  const [iconSrc, setIconSrc] = useState("smile.jpg");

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
          className="window my-4 md:my-0 mx-auto transition-all duration-300 animate-in zoom-in-95"
          style={{ width: 450, maxWidth: "85vw" }}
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
