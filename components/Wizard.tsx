"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { walkingPose } from "@/lib/wizardMotion";

const messages = [
  "hail, traveller. mind the brim.",
  "my apprentice turned himself into a cursor. have ye seen him?",
  "i cast a spell of invisibility. now i can’t find my wand.",
  "on the first page, spell out PLUTO to summon a little world.",
  "a portal? nay, that’s a hyperlink. much cheaper.",
  "the stars foretell a missing semicolon.",
  "press ctrl + k and seek ‘wizard’ to banish me.",
  "by my beard! ...where’s my beard?",
];

const dreams = [
  "hmm? ah, ’tis thee. i was just about to slay the dragon.",
  "who dares disturb my slumb— oh, hello.",
  "five more moons, i beg thee.",
];

type Point = { x: number; y: number };
type Stroke = Point & { time: number };

function isShaking(path: Stroke[], point: Stroke) {
  const last = path[path.length - 1];
  if (Math.hypot(point.x - last.x, point.y - last.y) < 48) return false;

  path.push(point);
  while (point.time - path[0].time > 700) path.shift();

  let reversals = 0;
  for (let i = 1; i < path.length - 1; i++) {
    const dx = path[i].x - path[i - 1].x;
    const dy = path[i].y - path[i - 1].y;
    const nx = path[i + 1].x - path[i].x;
    const ny = path[i + 1].y - path[i].y;
    if (dx * nx + dy * ny < -0.5 * Math.hypot(dx, dy) * Math.hypot(nx, ny)) {
      reversals++;
    }
  }
  return reversals >= 2;
}

function keepOnScreen({ x, y }: Point) {
  return {
    x: Math.max(8, Math.min(innerWidth - 72, x)),
    y: Math.max(66, Math.min(innerHeight - 170, y)),
  };
}

export function Wizard() {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState<Point | null>(null);
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState("");
  const [waking, setWaking] = useState(false);
  const [hovered, setHovered] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const hat = useRef<HTMLImageElement>(null);
  const [blinking, setBlinking] = useState(false);
  const [sleeping, setSleeping] = useState(false);
  const [reduced, setReduced] = useState(false);
  const next = useRef(0);
  const dream = useRef(0);
  const drag = useRef<Point | null>(null);
  const moved = useRef(false);
  const clicks = useRef<number[]>([]);
  const path = useRef<Stroke[]>([]);
  const [complaint, setComplaint] = useState("");

  useEffect(() => {
    const desktop = matchMedia("(min-width: 1024px) and (min-height: 400px)");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setVisible(desktop.matches && localStorage.getItem("wizard") !== "0");
      setReduced(motion.matches);
      setPosition(current => current && keepOnScreen(current));
    }
    function toggle() {
      localStorage.setItem("wizard", localStorage.getItem("wizard") === "0" ? "1" : "0");
      sync();
    }
    sync();
    window.addEventListener("resize", sync);
    window.addEventListener("wizard:toggle", toggle);
    motion.addEventListener("change", sync);
    return () => {
      window.removeEventListener("resize", sync);
      window.removeEventListener("wizard:toggle", toggle);
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!visible || dragging) return;
    const delay = waking ? 1000 : complaint || message ? 4500 : sleeping ? 30000 : 45000;
    const timer = window.setTimeout(() => {
      if (waking) {
        setWaking(false);
        setMessage(dreams[dream.current]);
        dream.current = (dream.current + 1) % dreams.length;
      } else if (complaint) setComplaint("");
      else if (message) setMessage("");
      else setSleeping(!sleeping);
    }, delay);
    return () => window.clearTimeout(timer);
  }, [visible, dragging, message, complaint, sleeping, waking]);

  const idle = visible && !reduced && !dragging && !sleeping && !waking && !message && !complaint;
  useEffect(() => {
    if (!idle) return;
    let timer: number;
    function rest() {
      setBlinking(false);
      timer = window.setTimeout(blink, 3500 + Math.random() * 4000);
    }
    function blink() {
      setBlinking(true);
      // The nine frames in wizard_hat_blinking.gif span 1.4 seconds.
      timer = window.setTimeout(rest, 1400);
    }
    rest();
    return () => window.clearTimeout(timer);
  }, [idle]);

  const roaming = idle && !hovered;
  useEffect(() => {
    const pet = button.current;
    const image = hat.current;
    if (!pet || !roaming) return;
    let timer: number;
    function wander() {
      if (!pet) return;
      const start = pet.getBoundingClientRect();
      const margin = (innerWidth - 768) / 2;
      const inset = 16 + Math.random() * (margin - 96);
      const target = keepOnScreen({
        x: start.left + 32 < innerWidth / 2 ? inset : innerWidth - inset - 64,
        y: 90 + Math.random() * (innerHeight - 280),
      });
      const distance = Math.hypot(target.x - start.left, target.y - start.top);
      const began = performance.now();
      function step() {
        const { progress, lift, tilt } = walkingPose(distance, performance.now() - began);
        if (image) image.style.transform = `translateY(-${lift}px) rotate(${tilt}deg)`;
        setPosition({
          x: start.left + (target.x - start.left) * progress,
          y: start.top + (target.y - start.top) * progress,
        });
        timer = progress < 1 ? window.setTimeout(step, 40) : window.setTimeout(wander, 4500);
      }
      step();
    }
    timer = window.setTimeout(wander, 6000);
    window.addEventListener("resize", restart);
    function restart() {
      window.clearTimeout(timer);
      if (image) image.style.transform = "";
      timer = window.setTimeout(wander, 6000);
    }
    return () => {
      window.clearTimeout(timer);
      if (image) image.style.transform = "";
      window.removeEventListener("resize", restart);
    };
  }, [roaming]);

  if (!visible) return null;

  const sprite = complaint ? "hat_not_happy.png" : reduced ? "hat.png" : dragging ? "hat_dragged.gif"
    : message ? "hat_talking.gif" : sleeping ? "hat_sleeping.gif"
    : blinking || waking ? "hat_blinking.gif" : "hat.png";

  return (
    <button
      type="button"
      aria-label="Talk to Daemon the wizard"
      title="Click to chat · drag to move · Ctrl K to hide"
      className="wizard fixed left-8 top-1/3 z-30 h-16 w-16 min-w-0 touch-none select-none border-0 bg-transparent p-0 shadow-none"
      ref={button}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      style={position ? { left: position.x, top: position.y } : undefined}
      onPointerDown={event => {
        if (event.button !== 0 || !event.isPrimary) return;
        const rect = event.currentTarget.getBoundingClientRect();
        drag.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
        moved.current = false;
        path.current = [{ x: event.clientX, y: event.clientY, time: event.timeStamp }];
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={event => {
        if (!drag.current || !event.isPrimary) return;
        const x = event.clientX - drag.current.x;
        const y = event.clientY - drag.current.y;
        const rect = event.currentTarget.getBoundingClientRect();
        if (!moved.current && Math.hypot(x - rect.left, y - rect.top) < 4) return;
        if (!moved.current) clicks.current = [];
        moved.current = true;
        if (!complaint && isShaking(path.current, { x: event.clientX, y: event.clientY, time: event.timeStamp })) {
          setComplaint("cease thy shaking! my potions!");
        }
        setDragging(true);
        setWaking(false);
        setSleeping(false);
        setMessage("");
        setPosition(keepOnScreen({ x, y }));
      }}
      onLostPointerCapture={() => {
        drag.current = null;
        setDragging(false);
      }}
      onClick={event => {
        if (waking || complaint || (event.detail && moved.current)) return;
        setSleeping(false);
        if (sleeping) {
          setWaking(true);
          return;
        }
        clicks.current = clicks.current.filter(time => event.timeStamp - time < 1500);
        clicks.current.push(event.timeStamp);
        if (clicks.current.length >= 5) {
          clicks.current = [];
          setMessage("");
          setComplaint("one more poke and i shall turn thee into a frog.");
          return;
        }
        setMessage(messages[next.current]);
        next.current = (next.current + 1) % messages.length;
      }}
    >
      <Image
        ref={hat}
        src={`/wizard/wizard_${sprite}`}
        alt=""
        unoptimized
        draggable={false}
        width={64}
        height={64}
        className="pointer-events-none mx-auto [image-rendering:pixelated]"
      />
      <span aria-live="polite" className={`pointer-events-none absolute bottom-full w-52 border border-ink bg-page p-2 text-left text-xs text-ink shadow-[3px_3px_var(--gb-ink)] empty:hidden ${position && position.x > innerWidth / 2 ? "right-0" : "left-0"}`}>
        {complaint || message}
      </span>
    </button>
  );
}
