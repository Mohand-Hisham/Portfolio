"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LazyMotion, domAnimation, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { assets } from "@/assets/assets";
import { CV } from "../facts";
import useReducedMotion from "../useReducedMotion";
import { LENGTH, momentOf, OPEN, plateAt, plates } from "./plates";

const me = plates.length - 1;

const Intro = () => (
  <>
    <h2 className="heading">What I work with</h2>
    <p className="mt-3 max-w-md text-muted lg:mt-5 lg:text-xl lg:leading-relaxed">
      Four layers, and one person under them. Every plate has a back.
    </p>
  </>
);

const Rows = ({ rows }) => (
  <dl className="mt-4">
    {rows.map(({ name, long }) => (
      <div key={name} className="border-t border-line py-3">
        <dt className="font-semibold">{name}</dt>
        <dd className="text-muted">{long}</dd>
      </div>
    ))}
  </dl>
);

const Story = () => (
  <>
    <h3 className="text-3xl font-semibold leading-tight lg:text-5xl">{plates[me].title}</h3>
    {plates[me].story.map((text) => (
      <p key={text} className="mt-4 max-w-xl lg:text-xl lg:leading-relaxed">
        {text}
      </p>
    ))}
    <a href={CV} download className="btn btn-line mt-7">
      Download CV
    </a>
  </>
);

// The same without the scroll: every plate with its front and its back.
const Still = () => (
  <>
    <section id="skills" className="section">
      <h2 className="heading">What I work with</h2>
      <div className="mt-10 grid gap-x-16 gap-y-14 lg:mt-16 lg:grid-cols-2">
        {plates.slice(0, me).map(({ id, name, text, rows }) => (
          <div key={id}>
            <h3 className="text-3xl font-semibold leading-tight lg:text-5xl">{name}</h3>
            <p className="mt-3 max-w-lg text-muted lg:text-xl">{text}</p>
            <Rows rows={rows} />
          </div>
        ))}
      </div>
    </section>
    <section id="about" className="wrap grid scroll-mt-[72px] items-center gap-10 pb-20 lg:grid-cols-[4fr_7fr] lg:gap-20 lg:pb-32">
      <Image
        src={assets.user_image}
        alt="Mohanad Hisham"
        sizes="(min-width: 1024px) 34vw, 100vw"
        className="aspect-[4/5] w-full max-w-md rounded-frame object-cover object-[35%_0%]"
      />
      <div>
        <Story />
      </div>
    </section>
  </>
);

const Live = ({ onFail }) => {
  const section = useRef(null);
  const canvas = useRef(null);
  const scene = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [shown, setShown] = useState(-1);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const time = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.5, restDelta: 0.0001 });
  const introOpacity = useTransform(time, [OPEN[0] + 0.05, OPEN[1]], [1, 0]);
  const introVisibility = useTransform(introOpacity, (value) => (value > 0 ? "visible" : "hidden"));

  useMotionValueEvent(time, "change", (t) => {
    scene.current?.move(t);
    setShown(plateAt(t));
  });

  useEffect(() => {
    const stage = canvas.current.parentElement;
    let isGone = false;
    let observer;
    import("./scene")
      .then(async ({ createStack }) => {
        const font = getComputedStyle(document.body).getPropertyValue("--font-archivo") || "sans-serif";
        await Promise.all([500, 600].map((weight) => document.fonts.load(`${weight} 40px ${font}`))).catch(() => {});
        if (isGone) return;
        scene.current = createStack(canvas.current, { font, onReady: () => setIsReady(true) });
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

  const goTo = (index) => {
    const { top, height } = section.current.getBoundingClientRect();
    window.scrollTo({
      top: window.scrollY + top + momentOf(index) * (height - window.innerHeight),
      behavior: "smooth",
    });
  };

  const follow = ({ pointerType, clientX, clientY }) => {
    if (pointerType !== "mouse") return;
    scene.current?.point((clientX / window.innerWidth) * 2 - 1, (clientY / window.innerHeight) * 2 - 1);
  };

  return (
    <section id="skills" ref={section} className="relative" style={{ height: `${LENGTH}svh` }}>
      {/* Where "About" in the menu goes: the moment the photo is in front. */}
      <div id="about" className="absolute" style={{ top: `${momentOf(me) * (LENGTH - 100)}svh` }} />
      <div onPointerMove={follow} className="sticky top-0 h-[100svh] min-h-[320px] overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[72px]">
          <canvas
            ref={canvas}
            className={`h-full w-full transition-opacity duration-700 ${isReady ? "" : "opacity-0"}`}
          />
        </div>
        <m.div
          style={{ opacity: introOpacity, visibility: introVisibility }}
          className="wrap pointer-events-none absolute inset-x-0 top-[72px] pt-7 lg:pt-10"
        >
          <Intro />
        </m.div>
        <nav
          aria-label="Plates"
          className={`wrap absolute inset-x-0 top-[72px] flex justify-between pt-3 transition-opacity duration-300 lg:inset-y-0 lg:right-auto lg:top-[72px] lg:flex-col lg:justify-center lg:gap-1 lg:pt-0 ${
            shown < 0 ? "invisible opacity-0" : ""
          }`}
        >
          {plates.map(({ id, name }, index) => (
            <button
              key={id}
              type="button"
              aria-current={shown === index || undefined}
              onClick={() => goTo(index)}
              className={`flex h-10 items-center gap-1.5 text-sm font-medium transition-colors hover:text-ink lg:h-11 lg:gap-3 lg:text-lg ${
                shown === index ? "text-ink" : "text-muted"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full bg-accent transition-transform duration-300 max-lg:hidden ${
                  shown === index ? "" : "scale-0"
                }`}
              />
              <span className={shown === index ? "max-lg:underline max-lg:decoration-accent max-lg:decoration-2 max-lg:underline-offset-8" : ""}>
                {name}
              </span>
            </button>
          ))}
          <a
            href={CV}
            download
            className={`btn btn-line [@media(max-height:500px)]:!hidden absolute left-1/2 top-[calc(100svh-206px)] -translate-x-1/2 bg-canvas transition-opacity duration-300 lg:static lg:mt-4 lg:translate-x-0 ${
              shown === me ? "" : "invisible opacity-0"
            }`}
          >
            Download CV
          </a>
        </nav>
        {/* What the plates say, for screen readers. */}
        <div className="sr-only">
          {plates.slice(0, me).map(({ id, name, text, rows }) => (
            <div key={id}>
              <h3>{name}</h3>
              <p>{text}</p>
              <ul>
                {rows.map((row) => (
                  <li key={row.name}>
                    {row.name}: {row.long}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <h2>About me</h2>
          {plates[me].story.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
};

const Stack = () => {
  const isCalm = useReducedMotion();
  const [hasFailed, setHasFailed] = useState(false);
  const [fail] = useState(() => () => setHasFailed(true));
  if (isCalm || hasFailed) return <Still />;
  return (
    <LazyMotion features={domAnimation} strict>
      <Live onFail={fail} />
    </LazyMotion>
  );
};

export default Stack;
