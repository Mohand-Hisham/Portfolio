"use client";
import { useEffect, useRef } from "react";
import {
  LazyMotion,
  domAnimation,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { workData } from "@/assets/assets";
import TeardownScene, { ramp } from "./TeardownScene";

const store = workData.find(({ title }) => title === "TrendLama");

// When each text is on screen, as a part of the whole scroll.
const steps = [
  {
    from: -1,
    to: 0.3,
    title: "One order, taken apart",
    text: "This is TrendLama, a store I built. Keep scrolling to open it up and follow one sweatshirt from the button to the database.",
  },
  {
    from: 0.33,
    to: 0.44,
    title: "Someone presses Buy now",
    text: "The page is React components in Next.js. A size that ran out can't be chosen.",
  },
  {
    from: 0.47,
    to: 0.57,
    title: "The bag never holds a price",
    text: "Zustand keeps the product, size, color and quantity in the browser. Editing the price there does nothing, because it isn't there.",
  },
  {
    from: 0.6,
    to: 0.71,
    title: "The server works out the price",
    text: "It checks the order, looks up what the sweatshirt really costs and adds shipping.",
  },
  {
    from: 0.74,
    to: 0.86,
    title: "The last one is sold once",
    text: "Say this is the last size M. MongoDB takes it from stock and saves the order together, or does neither.",
  },
  {
    from: 0.9,
    to: 2,
    title: "Back together, and live",
    text: "All of that sits behind one button. Try it yourself: the payment is a demo, so nothing is charged.",
    isLast: true,
  },
];

// Reduced motion shows this moment, opened and labelled, and never moves.
const STILL = 0.26;

const Step = ({ t, index, from, to, title, text, isLast }) => {
  const opacity = useTransform(
    t,
    (v) => ramp(v, from, from + 0.025) * (1 - ramp(v, to - 0.025, to)),
  );
  const y = useTransform(
    t,
    (v) => 28 * (1 - ramp(v, from, from + 0.03)) - 28 * ramp(v, to - 0.03, to),
  );
  const visibility = useTransform(opacity, (o) => (o > 0 ? "visible" : "hidden"));
  const Title = index === 0 ? "h2" : "h3";

  return (
    <m.div
      style={{ opacity, y, visibility }}
      className="[grid-area:1/1] motion-reduce:!visible motion-reduce:!transform-none motion-reduce:!opacity-100 motion-reduce:[grid-area:auto]"
    >
      <Title className="heading !text-[clamp(1.9rem,3.7vw,3.5rem)]">{title}</Title>
      <p className="mt-3 max-w-md text-muted lg:mt-5 lg:text-lg">{text}</p>
      {isLast && (
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-7">
          <a
            href={store.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-solid"
          >
            Open TrendLama
          </a>
          <a
            href={store.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 font-medium underline underline-offset-4 hover:decoration-2"
          >
            Source code
          </a>
        </div>
      )}
    </m.div>
  );
};

// A real project lifts apart into its layers as the page scrolls, an order
// drops through them, and everything closes again. The section is tall and its
// content sticks, so scrolling is what moves the scene.
const Teardown = () => {
  const section = useRef(null);
  const reduceMotion = useReducedMotion();
  const isStill = useMotionValue(false);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    mass: 0.5,
    restDelta: 0.0002,
  });
  const t = useTransform(() => {
    const scrolled = smooth.get();
    return isStill.get() ? STILL : scrolled;
  });

  useEffect(() => {
    isStill.set(Boolean(reduceMotion));
  }, [isStill, reduceMotion]);

  return (
    <LazyMotion features={domAnimation} strict>
      {/* Always dark, so the lime layers stand out in both themes. */}
      <section
        id="teardown"
        ref={section}
        className="dark relative h-[620svh] bg-band text-ink motion-reduce:h-auto"
      >
        <div className="sticky top-0 h-[100svh] min-h-[560px] overflow-hidden motion-reduce:static motion-reduce:h-auto">
          <div className="absolute inset-x-0 bottom-[38%] top-[72px] lg:bottom-0 lg:left-[34%] motion-reduce:relative motion-reduce:!inset-auto motion-reduce:h-[62svh] motion-reduce:lg:h-[100svh]">
            <TeardownScene t={t} />
          </div>
          <div className="wrap pointer-events-none absolute inset-x-0 bottom-0 top-[62%] motion-reduce:static motion-reduce:pb-20 lg:top-[72px] lg:flex lg:items-center">
            <div className="pointer-events-auto grid motion-reduce:gap-10 lg:w-[31vw] lg:max-w-[480px] lg:items-center motion-reduce:lg:w-full motion-reduce:lg:items-start motion-reduce:lg:max-w-none motion-reduce:lg:grid-cols-3">
              {steps.map((step, index) => (
                <Step key={step.title} t={t} index={index} {...step} />
              ))}
            </div>
          </div>
        </div>
      </section>
    </LazyMotion>
  );
};

export default Teardown;
