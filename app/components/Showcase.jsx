"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  LazyMotion,
  domAnimation,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { workData } from "@/assets/assets";
import DownloadCV from "./DownloadCV";
import { pieces } from "./page3d/pieces";

const ramp = (value, from, to) => {
  const x = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return x * x * (3 - 2 * x);
};

// How far the visitor scrolls, in svh: first through the story, then through the
// projects. On a wide screen every project gets more room, and the last one
// gets double, so the page doesn't leave while it is still turning.
const STORY = 688;
const LAST_PROJECT = workData.length - 1;
const TURNS_WIDE = workData.length + 1;
const ROOM = 112;
const ROOM_WIDE = 50 * TURNS_WIDE;
const isWide = () => typeof window !== "undefined" && window.innerWidth >= 1024;

// How much of the projects has passed: below 0 is still the story.
const toPart = (scroll) => {
  const room = isWide() ? ROOM_WIDE : ROOM;
  return (scroll * (STORY + room) - STORY) / room;
};
const toScene = (scroll) => {
  const part = toPart(scroll);
  if (part >= 0) return 0.95 + part * 0.05;
  return (scroll * (STORY + (isWide() ? ROOM_WIDE : ROOM)) * 0.95) / STORY;
};
// -1 is the page that comes apart.
const toProject = (scroll) =>
  Math.max(-1, Math.min(LAST_PROJECT, Math.floor(toPart(scroll) * (isWide() ? TURNS_WIDE : workData.length))));

// The screen waits here until the last project was shown.
const HOLD = (STORY + 50 * workData.length) / (STORY + ROOM_WIDE);
// One turn of the page, a bit less than in page3d/scene.js: its end is very slow.
const TURN = 700;

// When each text is on screen. The moves of the page are in page3d/scene.js.
const steps = [
  {
    from: 0.17,
    to: 0.34,
    title: "Everything behind it",
    text: "This is a real page from TrendLama, a store I built. Each piece has code behind it.",
  },
  {
    name: "login",
    from: 0.36,
    to: 0.475,
    title: "Log in",
    note: "Better Auth",
    text: "People log in with email or Google. Passwords are never stored, only a hash of them.",
  },
  {
    name: "price",
    from: 0.49,
    to: 0.605,
    title: "The price",
    note: "Next.js server",
    text: "The server looks up every price itself, so nobody can change one in the browser.",
  },
  {
    name: "sizes",
    from: 0.62,
    to: 0.735,
    title: "The last one",
    note: "MongoDB",
    text: "Size S is crossed out because none are left. An order and its stock are saved together, so the last one is never sold twice.",
  },
  {
    name: "bag",
    from: 0.75,
    to: 0.865,
    title: "Add to bag",
    note: "Zustand",
    text: "The bag is kept in the browser, so it is still there after a refresh.",
  },
];

const labels = [
  ["login", "Log in"],
  ["price", "Price"],
  ["sizes", "Sizes"],
  ["bag", "Add to bag"],
].map(([name, title]) => [name, title, steps.find((step) => step.name === name).note]);

const useReducedMotion = () =>
  useSyncExternalStore(
    (listener) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", listener);
      return () => query.removeEventListener("change", listener);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );

const Intro = () => (
  <>
    <p className="text-[0.95rem] leading-snug lg:text-lg">
      <span className="font-medium">Mohanad Hisham</span>
      <span className="block text-muted">Full-stack developer in Cairo, Egypt</span>
    </p>
    <h1 className="heading mt-5 !text-[clamp(2.35rem,5vw,5rem)] lg:mt-8">
      <span className="block">I build what you see.</span>
      <span className="block text-muted">And everything behind it.</span>
    </h1>
    <div className="mt-6 flex flex-wrap gap-3 lg:mt-10">
      <a href="#work" className="btn btn-solid">
        See my work
      </a>
      <DownloadCV />
    </div>
  </>
);

const StepText = ({ title, text }) => (
  <>
    <h2 className="heading">{title}</h2>
    <p className="mt-3 max-w-md text-muted lg:mt-6 lg:text-xl lg:leading-relaxed">{text}</p>
  </>
);

const Step = ({ time, from, to, children }) => {
  const opacity = useTransform(
    time,
    (t) => ramp(t, from, from + 0.025) * (1 - ramp(t, to - 0.025, to)),
  );
  const y = useTransform(
    time,
    (t) => 36 * (1 - ramp(t, from, from + 0.03)) - 36 * ramp(t, to - 0.03, to),
  );
  const visibility = useTransform(opacity, (o) => (o > 0 ? "visible" : "hidden"));
  return (
    <m.div style={{ opacity, y, visibility }} className="pointer-events-auto [grid-area:1/1]">
      {children}
    </m.div>
  );
};

const Ending = ({ project, onPick }) => (
  <>
    <h2 className="heading">Back together, and live</h2>
    <ul className="mt-5 border-t border-line lg:mt-9">
      {workData.map(({ id, title }, index) => (
        <li key={id} className="border-b border-line">
          <a
            href={`#${id}`}
            onPointerEnter={() => onPick(index)}
            onFocus={() => onPick(index)}
            className={`flex items-center justify-between py-2.5 text-lg font-medium transition-colors hover:text-ink lg:py-4 lg:text-2xl ${
              index === project ? "text-ink" : "text-muted"
            }`}
          >
            {title}
            <span
              className={`h-2.5 w-2.5 rounded-full bg-accent transition-transform duration-300 ${
                index === project ? "" : "scale-0"
              }`}
            />
          </a>
        </li>
      ))}
    </ul>
  </>
);

// Without WebGL or with reduced motion: the same story without the scroll.
const Still = () => (
  <section id="top" className="wrap pt-[72px]">
    <div className="grid items-center gap-10 py-12 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[5fr_7fr]">
      <div>
        <Intro />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/page-closed.webp" alt="A product page of TrendLama, a clothing store" className="w-full" />
    </div>
    <div className="grid items-center gap-10 py-12 lg:grid-cols-[7fr_5fr]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/page-open.webp" alt="The same page taken apart into its pieces" className="w-full" />
      <div>
        <StepText {...steps[0]} />
      </div>
    </div>
    <div className="grid gap-x-16 gap-y-16 py-12 lg:grid-cols-2">
      {steps.slice(1).map((step) => {
        const { file, code } = pieces.find(({ name }) => name === step.name);
        return (
          <div key={step.name} className="min-w-0">
            <StepText {...step} />
            <figure className="mt-6 overflow-hidden rounded-frame border border-line bg-band">
              <figcaption className="border-b border-line px-5 py-3 font-code text-sm text-muted">{file}</figcaption>
              <pre className="overflow-x-auto p-5 font-code text-sm leading-relaxed [font-variant-ligatures:none]">{code.join("\n")}</pre>
            </figure>
          </div>
        );
      })}
    </div>
  </section>
);

const Live = ({ onFail }) => {
  const section = useRef(null);
  const canvas = useRef(null);
  const scene = useRef(null);
  const lines = useRef({});
  const [isReady, setIsReady] = useState(false);
  const [project, setProject] = useState(-1);
  // Where the projects are: `at` runs after `target`, one turn at a time.
  const queue = useRef({ at: -1, target: -1, timer: 0, isWheel: false });

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.5,
    restDelta: 0.0001,
  });
  const time = useTransform(smooth, toScene);
  const labelOpacity = useTransform(time, (t) => ramp(t, 0.2, 0.23) * (1 - ramp(t, 0.32, 0.34)));

  const show = (index) => {
    setProject(index);
    scene.current?.show(index);
  };
  const pick = (index) => {
    if (queue.current.at === queue.current.target) show(index);
  };

  const release = () => {
    document.body.style.overflowY = "";
  };
  const showNext = () => {
    const now = queue.current;
    now.at += 1;
    show(now.at);
    now.timer = window.setTimeout(() => {
      now.timer = 0;
      if (now.at < now.target) showNext();
      else release();
    }, TURN);
  };
  // Down on a wide screen, no project is skipped. Otherwise it goes there directly.
  const goTo = (index, isDown) => {
    const now = queue.current;
    now.target = index;
    if (isDown && isWide()) {
      if (!now.timer) showNext();
      return;
    }
    window.clearTimeout(now.timer);
    now.timer = 0;
    now.at = index;
    show(index);
    release();
  };

  useMotionValueEvent(time, "change", (t) => scene.current?.move(t));
  useMotionValueEvent(smooth, "change", (scroll) => {
    const index = toProject(scroll);
    if (index !== queue.current.target) goTo(index, index > queue.current.target && scroll > (smooth.getPrevious() ?? 0));
  });
  // Someone who scrolls faster than the page turns waits for the last project.
  // Links and keys are never stopped.
  useEffect(() => {
    const now = queue.current;
    let last = window.scrollY;
    const hold = () => {
      const isDown = window.scrollY > last;
      last = window.scrollY;
      const isDone = now.at === LAST_PROJECT && !now.timer;
      if (!now.isWheel || !isDown || isDone || !scene.current || !isWide()) return;
      const { offsetTop, offsetHeight } = section.current;
      const top = Math.round(offsetTop + (offsetHeight - window.innerHeight) * HOLD);
      if (last <= top) return;
      document.body.style.overflowY = "hidden";
      window.scrollTo({ top, behavior: "instant" });
      last = top;
    };
    const wheel = () => void (now.isWheel = true);
    const other = () => void (now.isWheel = false);
    window.addEventListener("scroll", hold, { passive: true });
    window.addEventListener("wheel", wheel, { passive: true });
    window.addEventListener("pointerdown", other);
    window.addEventListener("keydown", other);
    return () => {
      window.removeEventListener("scroll", hold);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("pointerdown", other);
      window.removeEventListener("keydown", other);
      window.clearTimeout(now.timer);
      now.timer = 0;
      document.body.style.overflowY = "";
    };
  }, []);

  useEffect(() => {
    const stage = canvas.current.parentElement;
    let isGone = false;
    let observer;

    // Lines from the parts to a column of labels, with room between the labels.
    const place = (spots) => {
      const width = stage.clientWidth;
      const isTall = window.innerWidth < 1024;
      const column = isTall ? width - 96 : Math.min(width - 190, width * 0.86);
      const gap = isTall ? 50 : 72;
      let lowest = -Infinity;
      for (const [name] of labels) {
        const [x, y] = spots[name];
        const labelY = Math.max(y - (isTall ? 10 : 24), lowest + gap);
        lowest = labelY;
        const { label, line, dot } = lines.current[name];
        label.style.transform = `translate(${column}px, ${labelY}px)`;
        line.setAttribute("points", `${x},${y} ${column - 34},${labelY} ${column - 8},${labelY}`);
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", y);
      }
    };

    import("./page3d/scene")
      .then(async ({ createScene }) => {
        // The code is painted with the font of the site, so it has to be there.
        const font = getComputedStyle(document.body).getPropertyValue("--font-mono");
        await Promise.all([500, 700].map((weight) => document.fonts.load(`${weight} 40px ${font}`))).catch(() => {});
        if (isGone) return;
        scene.current = createScene(canvas.current, {
          screens: workData.map(({ screen }) => screen),
          font,
          onReady: () => setIsReady(true),
          onPlace: place,
        });
        scene.current.move(time.get());
        const resize = () => scene.current?.resize(stage.clientWidth, stage.clientHeight);
        observer = new ResizeObserver(resize);
        observer.observe(stage);
        resize();
      })
      .catch(() => !isGone && onFail());

    return () => {
      isGone = true;
      observer?.disconnect();
      scene.current?.dispose();
      scene.current = null;
    };
  }, [onFail, time]);

  const follow = ({ pointerType, clientX, clientY }) => {
    if (pointerType !== "mouse") return;
    scene.current?.point((clientX / window.innerWidth) * 2 - 1, (clientY / window.innerHeight) * 2 - 1);
  };

  return (
    <section
      id="top"
      ref={section}
      style={{ "--short": `${STORY + ROOM + 100}svh`, "--wide": `${STORY + ROOM_WIDE + 100}svh` }}
      className="relative h-[var(--short)] lg:h-[var(--wide)]"
    >
      <div onPointerMove={follow} className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[72px]">
          <canvas
            ref={canvas}
            className={`h-full w-full transition-opacity duration-700 ${isReady ? "" : "opacity-0"}`}
          />
          <m.div style={{ opacity: labelOpacity }} className="absolute inset-0">
            <svg className="absolute inset-0 h-full w-full">
              {labels.map(([name]) => (
                <g key={name}>
                  <polyline
                    ref={(line) => void (lines.current[name] = { ...lines.current[name], line })}
                    fill="none"
                    stroke="var(--ink)"
                  />
                  <circle
                    ref={(dot) => void (lines.current[name] = { ...lines.current[name], dot })}
                    r="4"
                    fill="var(--accent)"
                  />
                </g>
              ))}
            </svg>
            {labels.map(([name, title, note]) => (
              <p
                key={name}
                ref={(label) => void (lines.current[name] = { ...lines.current[name], label })}
                className="absolute left-0 top-0 -mt-[0.85em] whitespace-nowrap rounded bg-canvas/85 px-1.5 py-0.5 text-sm leading-tight lg:-mt-[0.7em] lg:bg-transparent lg:p-0 lg:text-lg lg:leading-tight"
              >
                <span className="block font-semibold">{title}</span>
                <span className="hidden text-[0.85em] text-muted lg:block">{note}</span>
              </p>
            ))}
          </m.div>
        </div>

        <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 top-[72px] pt-7 lg:flex lg:items-center lg:pt-0">
          <div className="grid lg:w-[38vw] lg:items-center">
            <Step time={time} from={-1} to={0.12}>
              <Intro />
            </Step>
            {steps.map(({ from, to, ...step }) => (
              <Step key={step.title} time={time} from={from} to={to}>
                <StepText {...step} />
              </Step>
            ))}
            <Step time={time} from={0.925} to={2}>
              <Ending project={project} onPick={pick} />
            </Step>
          </div>
        </div>
      </div>
    </section>
  );
};

// The first screen and the whole story in one place: a page I built comes
// apart while the visitor scrolls, its pieces turn around to show their code, and
// it closes again to show the projects.
const Showcase = () => {
  const reduceMotion = useReducedMotion();
  const [hasFailed, setHasFailed] = useState(false);
  const [fail] = useState(() => () => setHasFailed(true));

  if (reduceMotion || hasFailed) return <Still />;
  return (
    <LazyMotion features={domAnimation} strict>
      <Live onFail={fail} />
    </LazyMotion>
  );
};

export default Showcase;
