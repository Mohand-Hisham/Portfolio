"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  LazyMotion,
  animate,
  domAnimation,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import HeroLayer from "./HeroLayer";

const FOLLOW = { stiffness: 320, damping: 34, mass: 0.7 };

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const lensRadius = (width) => clamp(width * 0.125, 84, 180);

// Where the lens waits: over the end of the headline.
function restPoint(hero) {
  const box = hero.getBoundingClientRect();
  const title = hero.querySelector("h1").getBoundingClientRect();
  return {
    startX: title.left - box.left,
    x: title.left - box.left + title.width * 0.74,
    y: title.bottom - box.top - title.height * 0.12,
  };
}

// Two copies of one layout are stacked: the finished page and its X-ray.
// The X-ray is clipped to a circle, so moving the circle looks like a lens.
const Header = ({ source }) => {
  const hero = useRef(null);
  const intro = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const springX = useSpring(targetX, FOLLOW);
  const springY = useSpring(targetY, FOLLOW);
  const x = reduceMotion ? targetX : springX;
  const y = reduceMotion ? targetY : springY;

  const radius = useMotionValue(0);
  const diameter = useTransform(radius, (r) => r * 2);
  const clipPath = useMotionTemplate`circle(${radius}px at ${x}px ${y}px)`;

  const moveTo = useCallback(
    (point) => {
      intro.current?.stop();
      targetX.set(point.x);
      targetY.set(point.y);
    },
    [targetX, targetY],
  );

  // On load the lens sweeps along the headline once.
  useEffect(() => {
    const rest = restPoint(hero.current);
    const startX = reduceMotion ? rest.x : rest.startX;
    targetX.jump(startX);
    springX.jump(startX);
    targetY.jump(rest.y);
    springY.jump(rest.y);
    if (reduceMotion) return;

    intro.current = animate(targetX, rest.x, {
      duration: 1.6,
      delay: 0.5,
      ease: [0.65, 0, 0.2, 1],
    });
    return () => intro.current?.stop();
  }, [reduceMotion, springX, springY, targetX, targetY]);

  // "Full X-ray" grows the same circle past the corners.
  useEffect(() => {
    const size = () => {
      const { width, height } = hero.current.getBoundingClientRect();
      return isOpen ? Math.hypot(width, height) : lensRadius(width);
    };
    const growth = animate(radius, size(), {
      duration: reduceMotion ? 0 : 0.7,
      ease: "easeInOut",
    });

    let lastWidth = window.innerWidth;
    const onResize = () => {
      // Phones also fire this when the address bar hides.
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      growth.stop();
      radius.set(size());
      moveTo(restPoint(hero.current));
    };
    window.addEventListener("resize", onResize);
    return () => {
      growth.stop();
      window.removeEventListener("resize", onResize);
    };
  }, [isOpen, moveTo, radius, reduceMotion]);

  const follow = (event) => {
    if (event.pointerType !== "mouse") return;
    const box = hero.current.getBoundingClientRect();
    moveTo({ x: event.clientX - box.left, y: event.clientY - box.top });
  };

  const release = (event) => {
    if (event.pointerType === "mouse") moveTo(restPoint(hero.current));
  };

  // On touch screens only the grip drags, so the page still scrolls.
  const drag = (event) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    const box = hero.current.getBoundingClientRect();
    const reach = radius.get() * Math.SQRT1_2;
    moveTo({
      x: clamp(event.clientX - box.left - reach, 0, box.width - reach),
      y: clamp(event.clientY - box.top - reach, 0, box.height - reach),
    });
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <section
        id="top"
        ref={hero}
        onPointerMove={follow}
        onPointerLeave={release}
        className="relative overflow-hidden"
      >
        <HeroLayer onKeyboardFocus={() => setIsOpen(false)} />

        <m.div
          aria-hidden="true"
          style={{ clipPath }}
          className="absolute inset-0 pointer-events-none"
        >
          <HeroLayer xray source={source} />
        </m.div>

        <m.div
          aria-hidden="true"
          style={{ x, y }}
          className={`absolute left-0 top-0 pointer-events-none transition-opacity duration-300 ${
            isOpen ? "opacity-0 invisible" : ""
          }`}
        >
          <m.div
            style={{ width: diameter, height: diameter }}
            className="relative -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#d0103f] dark:border-[#ff6b8f]"
          >
            <span
              onPointerDown={(e) =>
                e.currentTarget.setPointerCapture(e.pointerId)
              }
              onPointerMove={drag}
              className="lens-grip absolute left-[85.4%] top-[85.4%] h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#d0103f] text-white touch-none pointer-events-auto"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3" />
              </svg>
            </span>
          </m.div>
        </m.div>

        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="absolute z-10 right-5 lg:right-8 xl:right-[8%] top-[100px] h-11 px-5 rounded-full bg-[#d0103f] text-white text-sm font-medium leading-none hover:bg-[#ab0b32] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d0103f] dark:focus-visible:outline-[#ff6b8f]"
        >
          {isOpen ? "Close X-ray" : "Full X-ray"}
        </button>
      </section>
    </LazyMotion>
  );
};

export default Header;
