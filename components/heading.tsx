"use client";
import { useCallback, useEffect, useRef, useState } from "react";

import Image from "next/image";

const messages = [
  "yes, the name is a button",
  "i wonder how you got here",
  "what song did you last play twice in a row?",
  "the second half of a song you always skip",
  "somewhere in your photos is a menu from three years ago",
  "i like websites that still have a guestbook",
  "what was your first username?",
  "there's a very good explanation on page 6 of a dead forum",
  "the fix was in a comment with two upvotes",
  "swarm it",
  "e4. your turn now",
  "i liked my position until it was my turn",
  "that bishop's been on b7 the whole time",
  "mate in 2. took me 14.",
  "rematch? i know where i went wrong",
  "three agents, one typo, two merge conflicts",
  "the model has been thinking for 8 minutes about a yes or no question",
  "i asked for a button. it made a dashboard.",
  "the agent would like permission to run npm test",
  "context window full. what were we doing?",
  "this meeting could've been a voice note at 2x",
  "i watched the whole video and still don't know what they sell",
  "sent from the browser inside another app",
  "the qr code leads to a photo of the menu",
  "one pixel to the left. okay, back.",
  "the hardest part was picking a font",
  "i miss the little light that told you the hard drive was busy",
  "a progress bar can lie to you. a fan can't.",
  "that tab is open for a reason. probably.",
  "what did you come online to do?",
  "is the project bad or just unfinished?",
  "a sketch of a chair is usually better than the chair",
  "what would you build for an audience of one?",
  "the best part of a used book is someone else's argument in pencil",
  "what's the oldest thing on your desk?",
  "the sound of a train when you're nowhere near a station",
  "a familiar street from the wrong end",
  "you can tell who's home by the way they close the door",
  "which room do you picture when someone says home?",
  "the moon looks better in person",
  "sharks existed before trees",
  "the sun is a middle-aged star"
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
    if (!session) setSession({ order: shuffleMessageIndexes(), cursor: 0 });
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
      <div className="flex w-full text-center">
        {!isDialogOpen && (
          <h1 className="text-[clamp(1.375rem,7vw,2.75rem)] md:text-[2.5rem] font-extrabold leading-none tracking-tight text-ink">
            <button
              ref={nameButtonRef}
              type="button"
              onClick={openDialog}
              aria-haspopup="dialog"
              title={session ? "Restore system message" : "Open a system message"}
              className="button name-trigger cornFlowerBlueBorder relative inline-block cursor-pointer text-center font-extrabold"
            >
              Sagar Sharma
              {session && <span className="block pt-2 text-xs">↥ restore message</span>}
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
                    type="button"
                    aria-label="Minimize"
                    onClick={() => setIsDialogOpen(false)}
                  />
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
                  {/* fixed: overlapping the messages reserves space for the tallest one at this width */}
                  <div className="grid min-w-0 flex-1 items-center break-words text-xl leading-relaxed">
                    {messages.map((message) => (
                      <span key={message} aria-hidden="true" className="invisible col-start-1 row-start-1">
                        {message}
                      </span>
                    ))}
                    <p aria-live="polite" className="col-start-1 row-start-1 m-0">{dialogMessage}</p>
                  </div>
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
