import { useEffect, useState } from "react";

import { profile } from "@/lib/profile";

// গতি বদলাতে এই সংখ্যাগুলো বদলাও (1000 = ১ সেকেন্ড)
const TYPE_MS = 80; // একটা অক্ষর লিখতে
const ERASE_MS = 35; // একটা অক্ষর মুছতে
const FULL_PAUSE_MS = 2500; // পুরো লেখা হলে থামা
const EMPTY_PAUSE_MS = 500; // মুছে গেলে থামা

// উপরের বড় লেখা। দ্বিতীয় অংশটা রঙিন।
const parts = [
  { text: `Hi, I'm ${profile.name}. `, style: "" },
  { text: "I'm learning to build", style: "text-gradient italic" },
  { text: " for the web.", style: "" },
];
const total = parts.reduce((sum, part) => sum + part.text.length, 0);

/** Types the headline, pauses, erases it and starts again. */
export function TypingHeadline() {
  const [count, setCount] = useState(0);
  const [erasing, setErasing] = useState(false);

  useEffect(() => {
    // People who asked their device for less motion see the finished text.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(total);
      return;
    }
    let wait = erasing ? ERASE_MS : TYPE_MS;
    if (!erasing && count === total) wait = FULL_PAUSE_MS;
    if (erasing && count === 0) wait = EMPTY_PAUSE_MS;
    const timer = setTimeout(() => {
      if (!erasing && count === total) setErasing(true);
      else if (erasing && count === 0) setErasing(false);
      else setCount(count + (erasing ? -1 : 1));
    }, wait);
    return () => clearTimeout(timer);
  }, [count, erasing]);

  let start = 0;
  return (
    <>
      <span className="sr-only">{parts.map((part) => part.text).join("")}</span>
      {/* Letters not typed yet stay invisible, so the page below never jumps. */}
      <span aria-hidden="true">
        {parts.map((part, index) => {
          const shown = Math.max(0, Math.min(part.text.length, count - start));
          const cursorHere = count >= start && (count < start + part.text.length || index === parts.length - 1);
          start += part.text.length;
          return (
            <span key={part.text}>
              <span className={part.style}>{part.text.slice(0, shown)}</span>
              {cursorHere && (
                <span className="relative">
                  <span className="absolute top-[0.1em] left-0 h-[0.95em] w-[3px] animate-pulse rounded bg-primary" />
                </span>
              )}
              <span className={`invisible ${part.style.includes("italic") ? "italic" : ""}`}>{part.text.slice(shown)}</span>
            </span>
          );
        })}
      </span>
    </>
  );
}
