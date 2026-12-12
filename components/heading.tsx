"use client";
import { useCallback, useEffect, useRef, useState } from "react";

import Image from "next/image";

const messages = [
  // Philosophical
  "is the project bad or just unfinished?",
  "does your work know who it's trying to haunt?",
  "what would you make if nobody could perceive it?",
  "is this taste or trauma with a moodboard?",
  "who are you performing clarity for?",
  "what if your fear is just outdated data?",
  "certainty is often just unchallenged belief",
  "awareness is the only constant",
  "is the self a place or a weather pattern?",
  "identity is a group project with no rubric",
  "the self is a story that updates in real time",
  "you are a pattern that learned to question itself",
  "what if meaning is handmade?",
  "choice is the costume fate wears to parties",
  "every answer becomes another room",
  "you cannot step into the same mind twice",
  "you are the observer and the observed",
  "the ship of Theseus",
  "you are temporary but your actions echo",

  // Absurd / internet humour
  "my bad, i was experiencing linear time",
  "the vibes were miscalibrated",
  "this is either growth or poor sleep",
  "the abyss has seen your browsing history",
  "the situation has developed textures",
  "this feels illegal but continue",
  "local person discovers pattern, ignores it",
  "the lore runs deep",
  "we are so back allegedly",
  "unfortunately, the bit has consequences",
  "this is above my pay grade spiritually",
  "we continue, for legal reasons",
  "my favourite conspiracy theory is that all my hard work will pay off",
  "memory is just nostalgia with admin privileges",

  // Existential
  "you are still here, which is not nothing",
  "the sun is a middle-aged star",
  "morning always comes",
  "this moment will never happen again",
  "tiny steps still alter the timeline",
  "to exist is to improvise badly",
  "existence is weird, act accordingly",
  "light is still there",
  "the plot has not resolved yet",
  "you are not separate from the story, you are the story",
  "you are quietly becoming someone you needed before",

  // Quiet encouragement
  "try again, but softer this time",
  "nothing blooms all year, be patient with yourself",
  "the rebrand is internal",
  "one day this will be a before photo",
  "rest is part of the ritual",
  "i didn't survive all that to be mid on purpose",
  "be careful, you are becoming who you asked for",
  "healing is embarrassingly non-linear",
  "stay curious, stay silly, stay alive",

  // Unusual words
  "sonder",
  "saudade",
  "eudaimonia",
  "anemoia",
  "petrichor",
  "hiraeth",
  "vellichor",
  "apricity",
  "numinous",
  "monachopsis",
  "palimpsest",
  "apophenia",
  "kairos",
  "lacuna",
  "equanimity",
  "transience",
  "ineffable",
  "liminal",

  // Science / interesting facts
  "the first computer bug was an actual moth",
  "hot water can freeze faster than cold water",
  "saturn could float in water if you had a big enough bathtub",
  "cleopatra lived closer to the moon landing than to the pyramids",
  "sharks existed before trees",
  "a day on venus is longer than its year",
  "octopuses have three hearts",
  "your brain named itself",
  "the moon is drifting away from earth",
  "the human body glows, just too faintly to see",
  "space is completely silent",
  "a teaspoon of neutron star would weigh billions of tons"
];

const shuffleMessageIndexes = (avoidIndex?: number) => {
  const order = messages.map((_, index) => index);

  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }

  if (avoidIndex !== undefined && order[0] === avoidIndex) {
    const swapIndex = 1 + Math.floor(Math.random() * (order.length - 1));
    [order[0], order[swapIndex]] = [order[swapIndex], order[0]];
  }

  return order;
};

type MessageSession = {
  order: number[];
  cursor: number;
};

const Heading = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [session, setSession] = useState<MessageSession | null>(null);
  const [iconSrc, setIconSrc] = useState("smile.jpg");
  const nameButtonRef = useRef<HTMLButtonElement>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogMessage =
    session === null ? "" : messages[session.order[session.cursor]];

  const closeDialog = useCallback(() => {
    setIsDialogOpen(false);
    setSession(null);
  }, []);

  const openDialog = () => {
    setSession({ order: shuffleMessageIndexes(), cursor: 0 });
    setIsDialogOpen(true);
  };

  const showNext = () => {
    setSession((current) => {
      if (current === null) return current;
      if (current.cursor < current.order.length - 1) {
        return { ...current, cursor: current.cursor + 1 };
      }

      const nextCycle = shuffleMessageIndexes(
        current.order[current.order.length - 1],
      );
      return {
        order: [...current.order, ...nextCycle],
        cursor: current.cursor + 1,
      };
    });
  };

  const showPrevious = () => {
    setSession((current) =>
      current === null
        ? current
        : { ...current, cursor: Math.max(0, current.cursor - 1) },
    );
  };

  useEffect(() => {
    if (!isDialogOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDialog();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      nameButtonRef.current?.focus();
    };
  }, [isDialogOpen, closeDialog]);

  return (
    <>
      <div className="flex w-full justify-center text-center">
        {!isDialogOpen && (
          <h1 className="text-[clamp(1.5rem,7.6vw,3.75rem)] font-extrabold leading-none tracking-tight text-ink">
            <button
              ref={nameButtonRef}
              type="button"
              onClick={openDialog}
              aria-haspopup="dialog"
              title="Open a system message"
              className="button name-trigger cornFlowerBlueBorder relative inline-block cursor-pointer text-center font-extrabold"
            >
              Sagar Sharma
              <svg aria-hidden="true" viewBox="0 0 16 18" shapeRendering="crispEdges"
                className="absolute bottom-[-0.3em] right-[0.35em] w-[0.78em]">
                <path fill="#151515" d="M1 0h2v2h2v2h2v2h2v2h2v2h2v1H9v2h1v2h1v2H7v-2H6v-2H5v-1H4v1H3v1H1z"/>
                <path fill="#fff" d="M2 1h1v2h2v2h2v2h2v2h2v1H8v3h1v2h1v1H8v-1H7v-2H6v-2H4v1H3v1H2z"/>
              </svg>
            </button>
          </h1>
        )}
        {isDialogOpen && session && (
          <div
            role="dialog"
            aria-labelledby="name-dialog-title"
            className="window mx-auto w-full max-w-[450px] transition-all duration-300 animate-in zoom-in-95"
          >
              <div className="title-bar">
                <div id="name-dialog-title" className="title-bar-text">
                  System message
                </div>
                <div className="title-bar-controls">
                  <button
                    ref={closeButtonRef}
                    type="button"
                    aria-label="Close dialog"
                    onClick={closeDialog}
                  />
                </div>
              </div>
              <div className="window-body">
                <div className="mb-4 mt-2 flex items-center gap-4 p-2">
                  <Image
                    src={iconSrc}
                    alt="info"
                    width={40}
                    height={40}
                    className="h-10 w-10 shrink-0"
                    unoptimized
                    onError={() =>
                      setIconSrc(
                        "https://win98icons.alexmeub.com/icons/png/msg_information-0.png",
                      )
                    }
                  />
                  <p aria-live="polite" className="m-0 text-xl leading-relaxed">{dialogMessage}</p>
                </div>
                <p
                  aria-live="polite"
                  className="m-0 text-center text-sm"
                >
                  message {(session.cursor % messages.length) + 1} of {messages.length}
                </p>
                <div className="mb-4 mt-4 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={showPrevious}
                    disabled={session.cursor === 0}
                    className="min-w-[90px] px-2 py-1 text-base"
                  >
                    &lt; Prev
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="min-w-[90px] px-2 py-1 text-base"
                  >
                    Next &gt;
                  </button>
                  <button
                    type="button"
                    onClick={closeDialog}
                    className="min-w-[90px] px-2 py-1 text-base"
                  >
                    Cancel
                  </button>
                </div>
              </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Heading;
