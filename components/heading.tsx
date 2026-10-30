"use client";
import React, { useState } from "react";
import Image from "next/image";

const messages = [
  "Bremsstrahlung is radiation emitted when a charged particle, usually an electron, is accelerated or decelerated by another charged particle’s electric field.",
  "the vibes were miscalibrated",
  "you are still here, which is not nothing",
  "what is the good life?",
  "bamboozled",
  "stay determined",
  "the sun is a middle-aged star",
  "this is either growth or poor sleep",
  "identity is just memory pretending to be stable",
  "go where your nervous system can exhale",
  "we are once again asking what is happening",
  "sonder",
  "my bad, i was experiencing linear time",
  "hot water can freeze faster than cold water",
  "try again, but softer this time",
  "goodbye university hello drugdealing",
  "you are not behind, you are on your path",
  "the lore runs deep",
  "is the project bad or just unfinished?",
  "hullabaloo",
  "meaning is negotiated, not discovered",
  "one day this will be a before photo",
  "damn",
  "a cloud can weigh more than a million pounds",
  "you survived every bad day so far",
  "we'll circle back (we won't)",
  "you are the observer and the observed",
  "tiny steps still alter the timeline",
  "jestermaxxing",
  "does your work know who it's trying to haunt?",
  "morning always comes",
  "the abyss has seen your browsing history",
  "skullduggery",
  "this feels illegal but continue",
  "you are allowed to be both a masterpiece and a work in progress",
  "hotel",
  "flabbergasted",
  "is this taste or trauma with a moodboard?",
  "the universe is under no obligation to make sense to you",
  "we are so back allegedly",
  "stay. it gets better in ways you can't predict",
  "there are more possible chess games than atoms in the universe",
  "surely this counts as personal development",
  "solitude",
  "you are not a failed version of anyone",
  "somebody out there is rooting for you",
  "this moment will never happen again",
  "the first computer bug was an actual moth",
  "be careful, you are becoming who you asked for",
  "cattywampus",
  "spiritually, i am in airplane mode",
  "can meaning be made?",
  "nothing blooms all year, be patient with yourself",
  "the situation has developed textures",
  "to be free is to detach",
  "nincompoop",
  "it gets easier",
  "does free will exist?",
  "the comeback is loading quietly",
  "your bones are constantly rebuilding themselves",
  "i'm aware. wow, rude.",
  "identity is a group project with no rubric",
  "the key to life is gaslighting yourself",
  "this was not in the onboarding",
  "lollygag",
  "one day this will be a before photo",
  "gobsmacked",
  "side quest acquired: survive the afternoon",
  "you are temporary but your actions echo",
  "your brain named itself",
  "the moon is drifting away from earth",
  "choice is the costume fate wears to parties",
  "my delusion has a five year plan",
  "yeah",
  "the human body glows, just too faintly to see",
  "this is above my pay grade spiritually",
  "everything matters and nothing does, pick your framing",
  "anemoia",
  "being smart has never stopped me from being a complete fucking idiot",
  "you can be tired and still be brave",
  "minor inconvenience, major character arc",
  "petrichor",
  "your future self is already proud, probably",
  "emotionally unavailable to the consequences",
  "cleopatra lived closer to the moon landing than to the pyramids",
  "what if meaning is handmade?",
  "who are you performing clarity for?",
  "hope is stubborn like that",
  "malarkey",
  "there is still music somewhere",
  "i didn't survive all that to be mid on purpose",
  "we don't talk about that",
  "are you healing or just rebranding the wound?",
  "venus spins backwards compared to most planets",
  "small things count",
  "existence is weird, act accordingly",
  "zugzwang",
  "your stomach replaces its lining every few days",
  "the lion is a little sleepy and wants to take a little nap maybe",
  "the rebrand is internal",
  "we continue, for legal reasons",
  "you are both late and exactly on time",
  "hiraeth",
  "this is not a breakdown, it's a soft launch",
  "there are diamonds raining on some planets",
  "Who Am I",
  "desire creates the illusion of lack",
  "it will make sense one day, even if that day is far away",
  "are you being authentic or just legible?",
  "brouhaha",
  "even confusion is a form of progress",
  "is the self a place or a weather pattern?",
  "be more like pluto. don't give a fuck.",
  "consulting the vibes department",
  "resilience",
  "you are not too much, some places are too small",
  "the whole world is a reflection of your state and thinking",
  "some metals explode when they touch water",
  "67",
  "this was not in the onboarding",
  "widdershins",
  "goodbye university hello drugdealing",
  "apricity",
  "didn't come this far just to stall here",
  "the plot has not resolved yet",
  "persnickety",
  "saturn could float in water if you had a big enough bathtub",
  "i am becoming difficult to defeat",
  "time is a flat circle",
  "you can leave without becoming cruel",
  "to exist is to improvise badly",
  "sharks existed before trees",
  "you are quietly becoming someone you needed before",
  "the first computer bug was an actual moth",
  "this is someone's fault",
  "equanimity",
  "stay curious, stay silly, stay alive",
  "we are condemned to be free",
  "there are more trees on earth than stars in the milky way",
  "or are you showing projects that speak to everyone (and no one)?",
  "healing is embarrassingly non-linear",
  "not my problem honestly",
  "the fact that you're trying still counts",
  "gadzooks",
  "are you avoiding failure or avoiding being seen?",
  "the self is a story that updates in real time",
  "you were made for this",
  "unfortunately, the bit has consequences",
  "numinous",
  "what would you make if nobody could perceive it?",
  "we really woke up and decided to exist again",
  "folderol",
  "to be is to be perceived",
  "neptune has supersonic winds",
  "strength is born in honesty, not in pretending to be okay",
  "my favourite conspiracy theory is that all my hard work will pay off",
  "light is still there",
  "the oldest known light is still traveling",
  "local person discovers pattern, ignores it",
  "is suffering necessary?",
  "the inner child has requested snacks",
  "skedaddle",
  "whoever prayed on my downfall pray harder",
  "keep the promise you made to yourself",
  "some endings are protection in disguise",
  "god is dead and we killed him",
  "collywobbles",
  "are you lost?",
  "the soul has poor version control",
  "i fear the lore is becoming load-bearing",
  "space is completely silent",
  "you are not separate from the story, you are the story",
  "soft life, sharp boundaries",
  "somebody out there is rooting for you",
  "Do you love cats?:3",
  "flummoxed",
  "your future self is already proud, probably",
  "a teaspoon of neutron star would weigh billions of tons",
  "what if your fear is just outdated data?",
  "stillness",
  "freedom is terrifying because it removes excuses",
  "stay curious, stay silly, stay alive",
  "the ship of Theseus",
  "the door is not gone, it is just not obvious yet",
  "this is a problem for future you",
  "who are you performing clarity for?",
  "i am fucking important",
  "you are a pattern that learned to question itself",
  "snollygoster",
  "this could have gone better",
  "nothing blooms all year, be patient with yourself",
  "the higher self has entered the chat",
  "consciousness is the universe checking its reflection",
  "even now, something in you is reaching for light",
  "this is fine",
  "honey never really spoils",
  "the unexamined life",
  "apophenia",
  "are you being authentic or just legible?",
  "the vibes are buffering",
  "tung tung tung sahur",
  "the rebrand is internal",
  "you don't exist",
  "we are like strangers who know each other very well.",
  "romanticize discipline before it romanticizes your absence",
  "reality is just a suggestion",
  "what if the cringe was necessary?",
  "monachopsis",
  "you are consumed. you are the product of internet.",
  "you can be tired and still be brave",
  "this feels illegal but continue",
  "lore update: peace was briefly observed",
  "when the goal is to experience, everything is a win",
  "one day this will be a before photo",
  "gumption",
  "a day on venus is longer than its year",
  "what if meaning is handmade?",
  "anyway moving on",
  "whippersnapper",
  "you are allowed to outgrow the old script",
  "the universe is under no obligation to make sense to you",
  "keep going anyway",
  "an octopus can taste with its arms",
  "my delusion has a five year plan",
  "every answer becomes another room",
  "the situation has developed textures",
  "you are not behind, you are in pre-production",
  "the light is still there",
  "halcyon",
  "do you want me to add this line or you're pointing to somethine else?",
  "vellichor",
  "69",
  "we are so back allegedly",
  "bananas are slightly radioactive",
  "absquatulate",
  "memory is just nostalgia with admin privileges",
  "the plot has not resolved yet",
  "you cannot step into the same mind twice",
  "there is still music somewhere",
  "someone definitely pressed the wrong button",
  "ineffable",
  "are you avoiding failure or avoiding being seen?",
  "type shi",
  "rest is part of the ritual",
  "the comeback is loading quietly",
  "manta shrimp can see 16 types of color",
  "you're allowed to start over",
  "we are once again asking what is happening",
  "duality",
  "i could fix me, and i will",
  "the lore is becoming load-bearing",
  "choice is the costume fate wears to parties",
  "it gets easier",
  "nothing blooms all year, be patient with yourself",
  "palimpsest",
  "octopuses have three hearts",
  "you are not too much, some places are too small",
  "minor inconvenience, major character arc",
  "does your work know who it's trying to haunt?",
  "transience",
  "LAST NIGHT I DREAMT THAT SOMEBODY LOVED ME.",
  "every answer becomes another room",
  "you are allowed to be both a masterpiece and a work in progress",
  "the door is not gone, it is just not obvious yet",
  "eldritch",
  "this is above my pay grade spiritually",
  "do you want me to add this line or you're pointing to somethine else?",
  "suffering is resistance meeting reality",
  "you are still here, which is not nothing",
  "the soul has poor version control",
  "we're just freestyling life at this point",
  "apricity",
  "some endings are protection in disguise",
  "lacuna",
  "emotionally unavailable to the consequences",
  "you are quietly becoming someone you needed before",
  "we continue, for legal reasons",
  "are you healing or just rebranding the wound?",
  "your future self is already proud, probably",
  "the situation has developed textures",
  "local person discovers pattern, ignores it",
  "stay. it gets better in ways you can't predict",
  "numinous",
  "choice is the costume fate wears to parties",
  "you are not a failed version of anyone",
  "soft life, sharp boundaries",
  "what if your fear is just outdated data?",
  "identity is a group project with no rubric",
  "honey never really spoils",
  "i didn't survive all that to be mid on purpose",
  "manta shrimp can see 16 types of color",
  "the inner child has requested snacks",
  "this is not a breakdown, it's a soft launch",
  "go where your nervous system can exhale",
  "try again, but softer this time",
  "stay curious, stay silly, stay alive",
  "you are not behind, you are on your path",
  "you are not too much, some places are too small",
  "keep going, if only to see what happens",
  "Oh no! You got older again",
  "Have you tried not giving up and using whimsy and hope",
  "it's you fighting with yourself",
  "no one is bothering you",
  "sometimes you just have to accept that it's over",
  "Nietzsche spoke of this.",
  "It's about time but finally...",
  "lore update: the suffering continues",
  "extremely normal behavior",
  "nobody asked but here we are",
  "no thoughts just vibes just consequences",
  "small things count",
  "it's not too late",
  "meaning is negotiated, not discovered",
  "certainty is often just unchallenged belief",
  "awareness is the only constant",
  "jestermaxxing",
  "looksmaxxing",
  "mogged",
  "discombobulate",
  "kerfuffle",
  "bumfuzzled",
  "dinglehopper",
  "sonder",
  "saudade",
  "eudaimonia",
  "ephemeral",
  "liminal",
  "becoming",
  "susurrus",
  "kairos",
  "codswallop",
  "ragamuffin",
  "shenanigans",
  "blatherskite",
  "whimsy and hope are still available",
];

const Heading = () => {
  const [viewState, setViewState] = useState<"normal" | "dialog" | "minimized">(
    "normal",
  );
  const [history, setHistory] = useState<string[]>([]);
  const [position, setPosition] = useState(0);
  const dialogMessage = history[position] ?? "";
  const [iconSrc, setIconSrc] = useState("smile.jpg");

  const pickMessage = () => {
    let next = dialogMessage;
    while (next === dialogMessage) {
      next = messages[Math.floor(Math.random() * messages.length)];
    }
    return next;
  };

  const showNext = () => {
    if (position < history.length - 1) {
      setPosition(position + 1);
      return;
    }
    setHistory([...history, pickMessage()]);
    setPosition(history.length);
  };

  const showPrevious = () => setPosition((p) => Math.max(0, p - 1));

  const openDialog = () => {
    setHistory([...history, pickMessage()]);
    setPosition(history.length);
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
              <p style={{ margin: 0, fontSize: "20px", lineHeight: "1.4" }}>
                {dialogMessage}
              </p>
            </div>
            <p
              aria-live="polite"
              style={{ margin: 0, fontSize: "14px", textAlign: "center" }}
            >
              message {position + 1} of {history.length}
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-4 mb-4">
              <button
                onClick={showPrevious}
                disabled={position === 0}
                style={{ minWidth: 90, fontSize: "16px", padding: "4px 8px" }}
              >
                &lt; Prev
              </button>
              <button
                onClick={showNext}
                style={{ minWidth: 90, fontSize: "16px", padding: "4px 8px" }}
              >
                Next &gt;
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
    <div className="flex w-full justify-center text-center">
      <h1 className="translate-x-1 text-5xl font-extrabold tracking-tight md:text-6xl">
        <button
          onClick={openDialog}
          className="button cornFlowerBlueBorder font-extrabold inline-block px-6 py-3"
        >
          Sagar Sharma
        </button>
      </h1>
    </div>
  );
};

export default Heading;
