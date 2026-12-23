"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LazyMotion } from "motion/react";
import * as m from "motion/react-m";
import { assets, workData } from "@/assets/assets";
import { CV } from "../facts";

const loadFeatures = () => import("motion/react").then(({ domMax }) => domMax);

const cairo = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Cairo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
});

// The time in Cairo, on a clock with hands. It starts after the page is there,
// because the server's second is never the visitor's.
const Clock = () => {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const tick = () => setTime(cairo.format(new Date()));
    const timer = setInterval(tick, 1000);
    const first = setTimeout(tick);
    return () => {
      clearInterval(timer);
      clearTimeout(first);
    };
  }, []);
  const [hours, minutes, seconds] = (time ?? "10:10:00").split(":").map(Number);
  const hand = (angle, length, width, colour) => (
    <line
      x1="50"
      y1="50"
      x2="50"
      y2={50 - length}
      stroke={colour}
      strokeWidth={width}
      strokeLinecap="round"
      transform={`rotate(${angle} 50 50)`}
    />
  );
  return (
    <div className="flex items-center gap-5">
      <svg viewBox="0 0 100 100" aria-hidden="true" className="h-24 w-24 shrink-0 lg:h-20 lg:w-20 xl:h-28 xl:w-28">
        <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="2.5" />
        {Array.from({ length: 12 }, (_, i) => (
          <line key={i} x1="50" y1="7" x2="50" y2={i % 3 ? 11 : 15} stroke="currentColor" strokeWidth="2" transform={`rotate(${i * 30} 50 50)`} />
        ))}
        {hand((hours % 12) * 30 + minutes / 2, 24, 4, "currentColor")}
        {hand(minutes * 6, 35, 3, "currentColor")}
        {hand(seconds * 6, 38, 1.5, "#dd224d")}
        <circle cx="50" cy="50" r="3.5" fill="#dd224d" />
      </svg>
      <p>
        <span className="block text-3xl font-semibold tabular-nums tracking-[-0.02em] lg:text-4xl">
          {time ? time.slice(0, 5) : "--:--"}
        </span>
        <span className="mt-1 block leading-snug">My time now, in Cairo</span>
      </p>
    </div>
  );
};

const cards = [
  {
    name: "photo",
    look: "slab-dark !p-2.5",
    place: "lg:left-[1%] lg:top-[13rem] lg:w-[29%]",
    turn: -4,
    content: (
      <Image
        src={assets.user_image}
        alt="Mohanad Hisham"
        draggable={false}
        sizes="(min-width: 1024px) 400px, 100vw"
        className="aspect-[4/5] w-full rounded-[8px] object-cover object-[35%_0%]"
      />
    ),
  },
  {
    name: "clock",
    look: "slab-light",
    place: "lg:left-[33%] lg:top-[14rem] lg:w-[28%]",
    turn: 3,
    content: <Clock />,
  },
  {
    name: "degree",
    look: "slab-dark",
    place: "lg:left-[64%] lg:top-[3rem] lg:w-[31%]",
    turn: -2.5,
    content: (
      <>
        <p className="text-2xl font-semibold leading-tight lg:text-3xl">BSc in Computer Science</p>
        <p className="mt-3 text-[#c9c8d0]">Ain Shams University, Cairo. Finished in 2025.</p>
      </>
    ),
  },
  {
    name: "languages",
    look: "slab-grey",
    place: "lg:left-[34%] lg:top-[28rem] lg:w-[25%]",
    turn: -3.5,
    content: (
      <>
        <p className="flex items-baseline justify-between text-4xl font-semibold lg:text-3xl xl:text-5xl">
          Hello
          <span lang="ar" dir="rtl">
            مرحبا
          </span>
        </p>
        <p className="mt-4">Arabic is my first language. My English is excellent.</p>
      </>
    ),
  },
  {
    name: "projects",
    look: "slab-light",
    place: "lg:left-[66%] lg:top-[15rem] lg:w-[29%]",
    turn: 2,
    content: (
      <>
        <p className="text-2xl font-semibold leading-tight lg:text-3xl">Four projects, all live</p>
        <ul className="mt-3">
          {workData.map(({ id, title }) => (
            <li key={id} className="border-t border-[#c9c9d0] first:border-0">
              <a href={`#${id}`} draggable={false} className="block py-2 font-medium hover:underline">
                {title}
              </a>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    name: "next",
    look: "slab-dark",
    place: "lg:left-[61.5%] lg:top-[33.5rem] lg:w-[35%]",
    turn: -1.5,
    content: (
      <>
        <p className="text-2xl font-semibold leading-tight lg:text-3xl">I&apos;m looking for a full-stack role</p>
        <p className="mt-3 text-[#c9c8d0]">I like to work on the screens and on everything behind them.</p>
        <a
          href={CV}
          download
          draggable={false}
          className="btn mt-5 border border-[#55555e] transition-colors hover:border-white"
        >
          Download CV
        </a>
      </>
    ),
  },
];

/** The story as cards on a table. With a mouse they can be moved around. */
const Cards = ({ isCalm }) => {
  const table = useRef(null);
  const [order, setOrder] = useState(cards.map(({ name }) => name));
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    // On a phone a finger scrolls the page, so the cards stay where they are.
    const query = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const check = () => setCanDrag(query.matches);
    check();
    query.addEventListener("change", check);
    return () => query.removeEventListener("change", check);
  }, []);

  return (
    <section id="about" className="wrap scroll-mt-[72px] overflow-hidden py-20 lg:py-24">
      <LazyMotion features={loadFeatures} strict>
        <div ref={table} className="relative mx-auto grid max-w-[1500px] gap-6 sm:grid-cols-2 lg:block lg:h-[50rem]">
          <div className="sm:col-span-2 lg:max-w-[52%]">
            <h2 className="heading">About me</h2>
            {canDrag && <p className="mt-4 text-xl text-muted">Move the cards if one is in the way.</p>}
          </div>
          {cards.map(({ name, look, place, turn, content }, i) => (
            <m.div
              key={name}
              drag={canDrag}
              dragConstraints={table}
              dragElastic={0.12}
              dragTransition={{ power: 0.25, timeConstant: 180 }}
              onPointerDown={() => setOrder((old) => [...old.filter((other) => other !== name), name])}
              initial={isCalm ? false : { opacity: 0, y: -140, rotate: turn * 4 }}
              whileInView={{ opacity: 1, y: 0, rotate: turn }}
              whileDrag={{ scale: 1.03, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={isCalm ? { duration: 0 } : { type: "spring", stiffness: 170, damping: 19, delay: canDrag ? i * 0.09 : 0 }}
              style={{ zIndex: order.indexOf(name) + 1 }}
              className={`slab ${look} ${place} ${canDrag ? "cursor-grab active:cursor-grabbing" : ""} ${
                name === "photo" ? "sm:row-span-3" : ""
              } lg:absolute`}
            >
              {content}
            </m.div>
          ))}
        </div>
      </LazyMotion>
    </section>
  );
};

export default Cards;
