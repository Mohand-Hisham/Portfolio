"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { last, steps } from "./steps";

const PACE = 320;
const root = () => document.querySelector(".stage");

// Switches the first `step` pieces of CSS on and the rest off, and keeps the
// section being read in place while the page changes height.
function show(step) {
  const sections = [...document.querySelectorAll(".page > main > section")];
  const reading = sections.findLast((s) => s.getBoundingClientRect().top < 200);
  const offset = reading?.getBoundingClientRect().top;

  root().dataset.step = step;
  for (const sheet of document.querySelectorAll("style[data-at]"))
    sheet.media = Number(sheet.dataset.at) <= step ? "all" : "not all";

  if (window.scrollY > 0 && reading && step > 0)
    window.scrollBy({
      top: reading.getBoundingClientRect().top - Math.min(offset, 200),
      behavior: "instant",
    });
}

export default function Player({ snippets }) {
  const [step, setStep] = useState(last);
  const [playing, setPlaying] = useState(false);
  const current = useRef(last);

  const go = useCallback((next, animated) => {
    current.current = next;
    const update = () => {
      show(next);
      flushSync(() => setStep(next));
    };
    if (animated && document.startViewTransition)
      // A newer step may skip this one. That is fine.
      document.startViewTransition(update).ready.catch(() => {});
    else update();
  }, []);

  const play = useCallback(() => {
    if (current.current === last) go(0);
    setPlaying(true);
  }, [go]);

  // The first visit starts with the replay. The page before this script runs
  // is the finished one, so it also works without JavaScript.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.location.hash) return;
    const start = requestAnimationFrame(play);
    return () => cancelAnimationFrame(start);
  }, [play]);

  useEffect(() => {
    if (!playing) return;
    root().dataset.playing = "";
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer;
    const tick = () => {
      go(current.current + 1, !calm);
      if (current.current < last) timer = setTimeout(tick, PACE);
      else setPlaying(false);
    };
    // The data and the bare HTML stay long enough to be recognised.
    timer = setTimeout(tick, current.current < 2 ? 900 : PACE);
    return () => {
      clearTimeout(timer);
      delete root().dataset.playing;
    };
  }, [playing, go]);

  const scrub = (event) => {
    setPlaying(false);
    go(Number(event.target.value));
  };

  const { phase, name } = steps[step];
  const finished = step === last && !playing;

  return (
    <section className="player" aria-label="Build replay">
      {!finished && <pre aria-hidden="true">{snippets[step]}</pre>}
      <div className="player-row">
        <button
          type="button"
          onClick={() => (playing ? setPlaying(false) : play())}
          aria-label={playing ? "Pause" : "Replay the build"}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
            <path d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l13 8-13 8z"} />
          </svg>
        </button>
        <p className="player-label">
          <span>{finished ? "Drag back to take this page apart" : name}</span>
          <span>{phase}</span>
        </p>
        <input
          type="range"
          min="0"
          max={last}
          value={step}
          onChange={scrub}
          aria-label="Build step"
          aria-valuetext={`${phase}: ${name}`}
          style={{ "--played": `${(step / last) * 100}%` }}
        />
      </div>
    </section>
  );
}
