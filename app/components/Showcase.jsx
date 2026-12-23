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

const ramp = (value, from, to) => {
  const x = Math.max(0, Math.min(1, (value - from) / (to - from)));
  return x * x * (3 - 2 * x);
};

// The last part of the scroll is stretched, so every project gets its turn.
const LAST = 0.84;
const toScene = (scroll) =>
  scroll < LAST ? (scroll / LAST) * 0.93 : 0.93 + ((scroll - LAST) / (1 - LAST)) * 0.07;
const toProject = (scroll) =>
  Math.max(0, Math.min(workData.length - 1, Math.floor(((scroll - LAST) / (1 - LAST)) * workData.length)));

// When each text is on screen. The camera moves are in laptop/scene.js.
const steps = [
  {
    from: 0.17,
    to: 0.345,
    title: "Everything behind it",
    text: "Take a web app apart and you find the same things every time. These are the four I work on.",
  },
  {
    from: 0.385,
    to: 0.49,
    title: "Interface",
    text: "React, Next.js and TypeScript. Pages that work on a phone and a wide monitor, with a mouse, a finger or a keyboard.",
  },
  {
    from: 0.52,
    to: 0.615,
    title: "Accounts",
    text: "In TrendLama people log in with email or Google. Passwords are never stored, only a hash of them.",
  },
  {
    from: 0.65,
    to: 0.735,
    title: "Server",
    text: "Next.js, Node.js and Express. The server works out every price itself, so nobody can change one in the browser.",
  },
  {
    from: 0.765,
    to: 0.845,
    title: "Database",
    text: "MongoDB, Firebase and Supabase. An order and its stock are saved together, so the last item is never sold twice.",
  },
];

const labels = [
  ["interface", "Interface", "React, Next.js"],
  ["accounts", "Accounts", "Email, Google"],
  ["server", "Server", "Node.js, Express"],
  ["database", "Database", "MongoDB, Firebase"],
];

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
      <a href="/Mohanad-Hisham-CV.pdf" download className="btn btn-line">
        Download CV
      </a>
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

// Without WebGL or with reduced motion: the same story as two pictures.
const Still = () => (
  <section id="top" className="wrap pt-[72px]">
    <div className="grid items-center gap-10 py-12 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[5fr_7fr]">
      <div>
        <Intro />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/laptop-closed.webp" alt="A laptop showing AI Resume Analyzer" className="w-full" />
    </div>
    <div className="grid items-center gap-10 py-12 lg:grid-cols-[7fr_5fr]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/laptop-open.webp" alt="The same laptop taken apart into its parts" className="w-full" />
      <div>
        <StepText {...steps[0]} />
      </div>
    </div>
    <div className="grid gap-x-16 gap-y-12 py-12 sm:grid-cols-2">
      {steps.slice(1).map((step) => (
        <div key={step.title}>
          <StepText {...step} />
        </div>
      ))}
    </div>
  </section>
);

const Live = ({ onFail }) => {
  const section = useRef(null);
  const canvas = useRef(null);
  const scene = useRef(null);
  const lines = useRef({});
  const [isReady, setIsReady] = useState(false);
  const [project, setProject] = useState(0);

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
  const labelOpacity = useTransform(time, (t) => ramp(t, 0.22, 0.26) * (1 - ramp(t, 0.33, 0.355)));
  const shade = useTransform(time, (t) => ramp(t, 0.36, 0.42) * (1 - ramp(t, 0.86, 0.93)));

  const pick = (index) => {
    setProject(index);
    scene.current?.show(index);
  };

  useMotionValueEvent(time, "change", (t) => scene.current?.move(t));
  useMotionValueEvent(smooth, "change", (scroll) => {
    const index = toProject(scroll);
    if (index !== toProject(smooth.getPrevious() ?? 0)) pick(index);
  });

  useEffect(() => {
    const stage = canvas.current.parentElement;
    let isGone = false;
    let observer;

    // Lines from the parts to a column of labels, with room between the labels.
    const place = (spots) => {
      const { clientWidth: width, clientHeight: height } = stage;
      const isTall = width < height * 1.05;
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

    import("./laptop/scene")
      .then(async ({ createScene }) => {
        // The keys and chips are painted with the page's own font.
        await document.fonts.load("500 40px Archivo").catch(() => {});
        if (isGone) return;
        scene.current = createScene(canvas.current, {
          screens: workData.map(({ screen }) => screen),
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
    <section id="top" ref={section} className="relative h-[760svh]">
      <div onPointerMove={follow} className="sticky top-0 h-[100svh] min-h-[600px] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[72px]">
          <canvas
            ref={canvas}
            className={`h-full w-full transition-opacity duration-700 ${isReady ? "" : "opacity-0"}`}
          />
          <m.div
            style={{ opacity: shade }}
            className="absolute inset-0 bg-gradient-to-b from-canvas from-[30%] to-transparent to-[52%] lg:bg-gradient-to-r lg:from-[34%] lg:to-[64%]"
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
            <Step time={time} from={-1} to={0.13}>
              <Intro />
            </Step>
            {steps.map(({ from, to, ...step }) => (
              <Step key={step.title} time={time} from={from} to={to}>
                <StepText {...step} />
              </Step>
            ))}
            <Step time={time} from={0.9} to={2}>
              <Ending project={project} onPick={pick} />
            </Step>
          </div>
        </div>
      </div>
    </section>
  );
};

// The first screen and the whole story in one place: a laptop that comes apart
// while the page scrolls, and closes again to show the projects.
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
