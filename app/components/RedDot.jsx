"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import useContactForm from "./useContactForm";

const EMAIL = "mohandhisham4@gmail.com";

const DOT = 7;
const clamp01 = (value) => Math.max(0, Math.min(1, value));

/* ---------- The line ---------- */

// The corners of the line, from the places of the stops on the page.
const findCorners = (box, find) => {
  const area = box.getBoundingClientRect();
  const at = (name) => {
    const r = find(name).getBoundingClientRect();
    return { left: r.left - area.left, right: r.right - area.left, top: r.top - area.top, bottom: r.bottom - area.top };
  };
  const isWide = window.innerWidth >= 1024;
  const edge = isWide ? 20 : 10;
  const start = at("start");
  const corners = [[edge, (start.top + start.bottom) / 2]];
  const goTo = (x, y) => {
    const [lastX] = corners.at(-1);
    if (Math.abs(lastX - x) > 1) corners.push([lastX, y], [x, y]);
  };

  ["interface", "server", "data", "checks"].forEach((name) => {
    const panel = at(name);
    goTo(isWide ? (panel.left + panel.right) / 2 : panel.left + 34, panel.top - (isWide ? 76 : 26));
    corners.push([corners.at(-1)[0], panel.bottom + 1]);
    if (!isWide) goTo(edge, panel.bottom + 26);
  });

  const story = at("story");
  goTo(isWide ? story.left + DOT : edge, story.top - (isWide ? 70 : 10));
  corners.push([corners.at(-1)[0], story.bottom]);

  const form = at("form");
  const send = at("send");
  goTo(isWide ? form.left - 40 : edge, form.top - (isWide ? 90 : 30));
  corners.push([corners.at(-1)[0], (send.top + send.bottom) / 2], [send.left, (send.top + send.bottom) / 2]);
  // Two corners on one straight piece are only needed at its ends.
  return corners.filter(
    ([x, y], i) => !(corners[i - 1]?.[0] === x && corners[i + 1]?.[0] === x) && !(corners[i - 1]?.[0] === x && corners[i - 1][1] === y),
  );
};

const toPath = (corners) => {
  let d = `M${corners[0].join(" ")}`;
  corners.slice(1).forEach((corner, i) => {
    const before = corners[i];
    const after = corners[i + 2];
    if (!after) return void (d += `L${corner.join(" ")}`);
    const length = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const round = Math.min(28, length(before, corner) / 2, length(corner, after) / 2);
    const toward = (to) => corner.map((value, k) => value + ((to[k] - value) / (length(corner, to) || 1)) * round);
    d += `L${toward(before).join(" ")}Q${corner.join(" ")} ${toward(after).join(" ")}`;
  });
  return d;
};

// Where the dot is for a height on the page. It keeps that height on the
// straight pieces down, and uses the space around them to go sideways.
const makeGuide = (path, corners) => {
  const total = path.getTotalLength();
  const count = Math.ceil(total / 6);
  const points = Array.from({ length: count + 1 }, (_, i) => path.getPointAtLength((total * i) / count));
  const travel = [0];
  points.forEach(({ x, y }, i) => {
    if (i) travel.push(travel[i - 1] + (y - points[i - 1].y) + Math.abs(x - points[i - 1].x) * 0.3);
  });
  const lengthAtY = (y) => {
    let low = 0;
    let high = count;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (points[middle].y < y) low = middle + 1;
      else high = middle;
    }
    return low;
  };
  const middles = corners.slice(1).flatMap((corner, i) =>
    corner[0] === corners[i][0] ? [(corner[1] + corners[i][1]) / 2] : [],
  );
  const known = [0, ...middles.map(lengthAtY), count];
  return {
    total,
    toLength: (y) => (lengthAtY(y) / count) * total,
    follow(y) {
      let i = known.findIndex((index) => points[index].y > y);
      if (i === 0) return 0;
      if (i < 0) i = known.length - 1;
      const [from, to] = [known[i - 1], known[i]];
      const part = clamp01((y - points[from].y) / (points[to].y - points[from].y || 1));
      const wanted = travel[from] + (travel[to] - travel[from]) * part;
      let low = from;
      let high = to;
      while (low < high) {
        const middle = (low + high) >> 1;
        if (travel[middle] < wanted) low = middle + 1;
        else high = middle;
      }
      return (low / count) * total;
    },
  };
};

/* ---------- The stops ---------- */

// Things in a stop light up one after the other. `at` is when: from 0 to 1 on
// the way through the panel, or "level" for when the dot is at the same height.
const Lit = ({ as: Tag = "div", at, className = "", children, ...rest }) => (
  <Tag data-at={at} className={`lit ${className}`} {...rest}>
    {children}
  </Tag>
);

const Order = () => (
  <div className="grid h-full grid-cols-[2fr_3fr] gap-5 sm:gap-8">
    <div
      role="img"
      aria-label="Garden Party Dress, on TrendLama"
      className="rounded-btn bg-[url(/dress.webp)] bg-cover bg-top"
    />
    <div className="flex flex-col justify-center">
      <p className="text-xl font-semibold leading-tight sm:text-3xl">Garden Party Dress</p>
      <p className="mt-2 sm:text-xl">$79.90</p>
      <div className="mt-5 flex gap-1.5 sm:gap-2">
        {["XS", "M", "L"].map((size) => (
          <span
            key={size}
            data-at={size === "M" ? 0.3 : undefined}
            className="flex h-10 flex-1 items-center justify-center rounded-btn border border-line text-sm font-medium transition-colors duration-300 data-[on]:border-ink data-[on]:bg-ink data-[on]:text-canvas sm:h-12 sm:text-base"
          >
            {size}
          </span>
        ))}
      </div>
      <span
        data-at={0.62}
        className="mt-3 flex h-11 items-center justify-center rounded-full border border-line text-sm font-medium transition-all duration-300 data-[on]:scale-[0.97] data-[on]:border-ink data-[on]:bg-ink data-[on]:text-canvas sm:mt-4 sm:h-14 sm:text-base"
      >
        Buy now
      </span>
    </div>
  </div>
);

const Prices = () => (
  <div className="flex h-full flex-col justify-center gap-6 sm:gap-9">
    <div>
      <p className="text-sm text-muted">The browser only sends</p>
      <Lit as="p" at={0.12} className="mt-2 break-words font-code text-[13px] sm:text-lg">
        {"{ id: 154, size: \"M\", quantity: 1 }"}
      </Lit>
    </div>
    <div>
      <p className="text-sm text-muted">The server works out the rest</p>
      <dl className="mt-2">
        {[
          ["Garden Party Dress", "$79.90", 0.34],
          ["Shipping", "$10.00", 0.48],
          ["Total", "$89.90", 0.64],
        ].map(([name, price, at]) => (
          <Lit
            key={name}
            at={at}
            className={`flex justify-between border-t border-line py-2.5 sm:py-3.5 sm:text-lg ${name === "Total" ? "font-semibold" : ""}`}
          >
            <dt>{name}</dt>
            <dd>{price}</dd>
          </Lit>
        ))}
      </dl>
    </div>
  </div>
);

const Saved = () => (
  <div className="grid h-full content-center gap-6 sm:grid-cols-2 sm:gap-8">
    <div>
      <p className="text-sm text-muted">Stock of the dress</p>
      <ul className="mt-2">
        {[
          ["XS", "4"],
          ["S", "0"],
          ["M", "3", "2"],
          ["L", "5"],
        ].map(([size, left, after]) => (
          <li key={size} className="flex justify-between border-t border-line py-2 sm:py-3 sm:text-lg">
            {size}
            {after ? (
              <Lit as="span" at={0.5} className="font-semibold">
                {left} → {after}
              </Lit>
            ) : (
              <span className="text-muted">{left}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
    <div>
      <p className="text-sm text-muted">Orders</p>
      <Lit at={0.5} className="mt-2 border-t border-line py-2 sm:py-3 sm:text-lg">
        <p className="font-semibold">Garden Party Dress, M</p>
        <p>$89.90</p>
      </Lit>
      <Lit as="p" at={0.72} className="border-t border-line pt-3 text-sm">
        Both are saved at the same moment, or not at all.
      </Lit>
    </div>
  </div>
);

const Checks = () => (
  <ul className="flex h-full flex-col justify-center">
    {[
      ["69 tests pass", "One sends 12 orders at the same moment for the last few items.", 0.15],
      ["The types match", "TypeScript finds a mistake before a visitor does.", 0.4],
      ["It goes online", "A push to GitHub, and Vercel puts it live.", 0.65],
    ].map(([title, text, at]) => (
      <Lit as="li" key={title} at={at} className="group flex gap-4 border-b border-line py-4 last:border-0 sm:gap-6 sm:py-6">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 sm:h-8 sm:w-8">
          <path className="tick" d="M4 13l5 5L20 6" fill="none" stroke="currentColor" strokeWidth="2.5" pathLength="1" />
        </svg>
        <span>
          <span className="block text-lg font-semibold sm:text-2xl">{title}</span>
          <span className="mt-1 block">{text}</span>
        </span>
      </Lit>
    ))}
  </ul>
);

// Next to each tool is what I do with it. Don't count or list the projects here:
// the site shows some of my work, not all of it.
const stops = [
  {
    id: "interface",
    title: "Interface",
    text: "Someone picks a size and presses Buy now. The page answers at once, on a phone or a wide monitor.",
    tools: [
      ["React", "Interactive pages and apps"],
      ["TypeScript", "Safer code, in the browser and on the server"],
      ["Tailwind CSS", "Layouts for every screen"],
      ["Next.js", "Pages and server in one app"],
      ["Zustand", "What an app has to remember"],
    ],
    Panel: Order,
  },
  {
    id: "server",
    title: "Server",
    text: "The browser sends what was picked, never the price. The server looks that up itself, so nobody can change it.",
    tools: [
      ["Node.js", "Servers and APIs"],
      ["Better Auth", "Accounts and sign-in"],
      ["Zod", "Checking forms and requests"],
      ["Supabase", "Server functions"],
      ["Express", "REST APIs"],
    ],
    Panel: Prices,
  },
  {
    id: "data",
    title: "Database",
    text: "One less in stock, one more order. Two people can never buy the same last one.",
    tools: [
      ["MongoDB", "Products, orders and accounts"],
      ["Firebase", "Sign-in and private data"],
    ],
    Panel: Saved,
    note: "Example numbers",
  },
  {
    id: "checks",
    title: "Tools",
    text: "Before any of this reaches a visitor, it gets checked and put online.",
    tools: [
      ["Vitest", "Automated tests"],
      ["Git", "The history of every change"],
      ["GitHub", "Sharing my code"],
      ["Vite", "Fast builds"],
      ["Vercel", "Putting sites online"],
      ["Cloudflare", "Running apps close to their visitors"],
    ],
    Panel: Checks,
  },
];

const Stop = ({ id, title, text, tools, Panel, note, isTurned }) => (
  <article data-stop={id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
    <div className={isTurned ? "lg:order-2" : ""}>
      <h3 className="text-3xl font-semibold leading-tight tracking-[-0.025em] lg:text-5xl">{title}</h3>
      <p className="mt-3 max-w-lg text-muted lg:mt-5 lg:text-xl lg:leading-relaxed">{text}</p>
      <ul className="mt-6 lg:mt-9">
        {tools.map(([name, use]) => (
          <Lit
            as="li"
            key={name}
            at="level"
            className="!duration-150 grid grid-cols-[9rem_1fr] items-baseline gap-4 border-t border-line py-2.5 lg:grid-cols-[12rem_1fr] lg:py-3"
          >
            <span className="font-semibold lg:text-xl">{name}</span>
            <span className="text-sm lg:text-base">{use}</span>
          </Lit>
        ))}
      </ul>
    </div>
    <div>
      <div
        data-place={id}
        data-at={0}
        data-until={1}
        className="relative min-h-[300px] rounded-frame border border-line bg-band p-5 transition-colors duration-300 data-[now]:border-accent sm:h-[430px] sm:p-9"
      >
        <Panel />
        {note && <p className="mt-4 text-xs text-muted sm:absolute sm:bottom-4 sm:right-6 sm:mt-0">{note}</p>}
      </div>
    </div>
  </article>
);

const story = [
  ["Cairo, Egypt", "I live and work here. I speak Arabic, my first language, and English."],
  ["2025", "BSc in Computer Science from Ain Shams University."],
  ["What I build", "Online stores, tools that use AI, catalogs and sites for businesses. From the first screen to the database."],
  ["Next", "I'm looking for a full-stack role, where I can work on the screens and on everything behind them."],
];

const About = () => (
  <section id="about" className="wrap scroll-mt-[72px] pb-24 pt-32 lg:pb-32 lg:pt-52">
    <div className="grid gap-12 lg:grid-cols-[7fr_4fr] lg:gap-20">
      <div data-place="story" className="lg:pl-16">
        <h2 className="heading">About me</h2>
        <ol className="mt-10 grid gap-12 lg:mt-20 lg:gap-20">
          {story.map(([title, text], i) => (
            <Lit as="li" key={title} at={0}>
              <h3 className="text-3xl font-semibold leading-tight tracking-[-0.025em] lg:text-5xl">{title}</h3>
              <p className="mt-2 max-w-xl lg:mt-4 lg:text-xl lg:leading-relaxed">{text}</p>
              {i === story.length - 1 && (
                <a href="/Mohanad-Hisham-CV.pdf" download className="btn btn-line mt-6 text-ink">
                  Download CV
                </a>
              )}
            </Lit>
          ))}
        </ol>
      </div>
      <div className="max-lg:order-first">
        <Image
          src={assets.user_image}
          alt="Mohanad Hisham"
          sizes="(min-width: 1024px) 34vw, 100vw"
          className="aspect-[4/5] w-full max-w-sm rounded-frame object-cover object-[35%_0%] lg:sticky lg:top-[104px] lg:max-w-none"
        />
      </div>
    </div>
  </section>
);

const Contact = ({ face, send, onSent }) => {
  const { onSubmit, isSending, message } = useContactForm(onSent);
  return (
    <section id="contact" className="wrap scroll-mt-[72px] pb-32 pt-10 lg:pb-40 lg:pt-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-28">
        <div>
          <h2 className="heading">Hiring, or have a project in mind?</h2>
          <p className="mt-5 max-w-md text-lg text-muted lg:text-xl">
            Write it down and press Send. It goes straight to my inbox.
          </p>
          <div className="mt-8 flex items-center gap-4 lg:mt-12">
            <span ref={face} className="face relative h-16 w-16 shrink-0 rounded-full lg:h-20 lg:w-20">
              <Image
                src={assets.user_image}
                alt=""
                sizes="80px"
                className="h-full w-full rounded-full object-cover object-[35%_12%]"
              />
            </span>
            <p>
              <span className="block font-semibold">Mohanad Hisham</span>
              <a href={`mailto:${EMAIL}`} className="link">
                {EMAIL}
              </a>
            </p>
          </div>
        </div>
        <form data-place="form" onSubmit={onSubmit} className="grid content-start gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 font-medium">
              Name
              <input type="text" name="name" autoComplete="name" required className="field" />
            </label>
            <label className="grid gap-2 font-medium">
              Email
              <input type="email" name="email" autoComplete="email" required className="field" />
            </label>
          </div>
          <label className="grid gap-2 font-medium">
            Message
            <textarea rows="6" name="message" required className="field" />
          </label>
          <div className="flex min-h-12 flex-wrap items-center gap-x-5 gap-y-3">
            <button ref={send} data-place="send" type="submit" disabled={isSending} className="btn dock shrink-0">
              <span className="relative">{isSending ? "Sending" : "Send message"}</span>
            </button>
            <p role="status">{message}</p>
          </div>
        </form>
      </div>
    </section>
  );
};

/* ---------- Everything together ---------- */

// The dot of the logo runs along one line through the rest of the page. It is
// an order that passes every tool, then my story, then the visitor's message.
const RedDot = ({ children }) => {
  const box = useRef(null);
  const track = useRef(null);
  const line = useRef(null);
  const dot = useRef(null);
  const face = useRef(null);
  const send = useRef(null);
  const messenger = useRef(null);
  const [size, setSize] = useState({ width: 0, height: 0, d: "" });

  useEffect(() => {
    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const find = (name) => box.current.querySelector(`[data-place="${name}"]`);
    const lights = [...box.current.querySelectorAll("[data-at]")];
    let guide;
    let marks = [];
    let place = null;
    let frame = 0;
    let last = 0;

    const light = (length) => {
      for (const { element, from, to } of marks) {
        const isOn = length >= from;
        if (element.hasAttribute("data-on") !== isOn) element.toggleAttribute("data-on", isOn);
        if (to) element.toggleAttribute("data-now", isOn && length < to);
      }
      send.current.toggleAttribute("data-on", length >= guide.total - 2);
    };

    const paint = () => {
      const { x, y } = line.current.getPointAtLength(place);
      dot.current.setAttribute("transform", `translate(${x} ${y})`);
      dot.current.style.opacity = place >= guide.total - 2 ? 0 : 1;
      line.current.style.strokeDashoffset = guide.total - place;
      light(place);
    };

    const target = () => {
      const { scrollY, innerHeight } = window;
      const end = document.documentElement.scrollHeight - innerHeight;
      if (scrollY >= end - 4) return guide.total;
      // Near the end of the page the dot goes lower, to reach the button.
      const near = clamp01(1 - (end - scrollY) / (innerHeight * 0.8));
      const top = box.current.getBoundingClientRect().top;
      return guide.follow(innerHeight * (0.55 + near * 0.4) - top);
    };

    const step = (now) => {
      const passed = Math.min(50, now - last || 16);
      last = now;
      const goal = target();
      place += (goal - place) * (1 - Math.exp(-passed / 110));
      if (Math.abs(goal - place) < 0.5) place = goal;
      paint();
      frame = place === goal ? 0 : requestAnimationFrame(step);
    };
    const follow = () => {
      if (isCalm || !guide || frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    };

    const measure = () => {
      const { width, height, top } = box.current.getBoundingClientRect();
      const corners = findCorners(box.current, find);
      const d = toPath(corners);
      track.current.setAttribute("d", d);
      line.current.setAttribute("d", d);
      guide = makeGuide(line.current, corners);
      line.current.style.strokeDasharray = guide.total;
      marks = lights.map((element) => {
        // A tool lights up when the dot is level with its name.
        if (element.dataset.at === "level") {
          const rect = element.getBoundingClientRect();
          return { element, from: guide.toLength((rect.top + rect.bottom) / 2 - top - DOT) };
        }
        const stop = element.closest("[data-stop]");
        const place = stop?.querySelector("[data-place]") ?? element;
        const rect = place.getBoundingClientRect();
        const from = guide.toLength(rect.top - top + (stop ? 0 : 18));
        const to = guide.toLength(rect.bottom - top);
        return {
          element,
          from: from + (to - from) * Number(element.dataset.at),
          to: element.dataset.until && to,
        };
      });
      setSize((old) => (old.width === width && old.height === height ? old : { width, height }));
      place = isCalm ? guide.total : (place ?? target());
      paint();
      follow();
    };

    const observer = new ResizeObserver(measure);
    observer.observe(box.current);
    window.addEventListener("scroll", follow, { passive: true });
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", follow);
    };
  }, []);

  // The message leaves the button as a dot and lands on my picture.
  const deliver = () => {
    const from = send.current.getBoundingClientRect();
    const to = face.current.getBoundingClientRect();
    const land = () => {
      face.current?.setAttribute("data-on", "");
      window.setTimeout(() => face.current?.removeAttribute("data-on"), 5000);
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return land();
    const [x1, y1] = [from.left + from.width / 2, from.top + from.height / 2];
    const [x2, y2] = [to.left + to.width / 2, to.top + to.height / 2];
    const high = Math.min(y1, y2) - 120;
    const frames = Array.from({ length: 21 }, (_, i) => {
      const t = i / 20;
      const mix = (a, b, c) => (1 - t) ** 2 * a + 2 * (1 - t) * t * b + t ** 2 * c;
      return {
        transform: `translate(${mix(x1, (x1 + x2) / 2, x2)}px, ${mix(y1, high, y2)}px) scale(${1.6 - t * 0.6})`,
        opacity: 1,
      };
    });
    messenger.current.animate(frames, { duration: 1100, easing: "cubic-bezier(0.5, 0, 0.3, 1)" }).onfinish = land;
  };

  return (
    <div ref={box} className="relative">
      <svg
        aria-hidden="true"
        width={size.width}
        height={size.height}
        className="pointer-events-none absolute left-0 top-0 overflow-visible"
      >
        <path ref={track} fill="none" stroke="var(--line)" strokeWidth="2" />
        <path ref={line} fill="none" stroke="var(--accent)" strokeWidth="2" />
        <g ref={dot} opacity="0">
          <circle r={DOT * 2.4} fill="var(--accent)" opacity="0.2" className="max-lg:scale-[0.6]" />
          <circle r={DOT} fill="var(--accent)" className="max-lg:scale-[0.7]" />
        </g>
      </svg>
      <div className="relative">
        {children}
        <section id="skills" className="wrap scroll-mt-[72px] pt-16 lg:pt-24">
          <h2 className="heading">What I work with</h2>
          <p className="mt-5 max-w-xl text-lg text-muted lg:text-xl lg:leading-relaxed">
            Follow the red dot. It is one order in an online store, and every stop shows what I use for that part of the work.
          </p>
          <div className="mt-20 grid gap-24 lg:mt-40 lg:gap-40">
            {stops.map((stop, i) => (
              <Stop key={stop.id} {...stop} isTurned={i % 2 === 1} />
            ))}
          </div>
        </section>
        <About />
        <Contact face={face} send={send} onSent={deliver} />
      </div>
      <span
        ref={messenger}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-50 -ml-2 -mt-2 h-4 w-4 rounded-full bg-accent opacity-0"
      />
    </div>
  );
};

export default RedDot;
