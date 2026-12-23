"use client";
import { useEffect, useRef, useState } from "react";
import { groups, projects, tools } from "../facts";
import useReducedMotion from "../useReducedMotion";

const FIRST = tools.findIndex(({ name }) => name === "MongoDB");
const swatches = {
  interface: "bg-[#f3f2f0]",
  server: "bg-[#30303a]",
  data: "bg-[#9a9aa5]",
  tools: "bg-[#191920]",
};

const UsedIn = ({ used }) =>
  used.length > 0 && (
    <ul className="mt-3 flex flex-wrap gap-x-5">
      {used.map((id) => (
        <li key={id}>
          <a href={`#${id}`} className="link inline-block">
            {projects[id]}
          </a>
        </li>
      ))}
    </ul>
  );

// The same tools as text, when the scene can't be drawn.
const List = () => (
  <div className="wrap grid gap-12 pb-20 sm:grid-cols-2 lg:gap-16">
    {groups.map(({ id, name }) => (
      <div key={id}>
        <h3 className="text-2xl font-semibold">{name}</h3>
        <dl className="mt-4">
          {tools
            .filter(({ group }) => group === id)
            .map((tool) => (
              <div key={tool.name} className="border-t border-line py-3">
                <dt className="font-semibold">{tool.name}</dt>
                <dd className="text-muted">{tool.proof}</dd>
              </div>
            ))}
        </dl>
      </div>
    ))}
  </div>
);

const Tools = () => {
  const stage = useRef(null);
  const canvas = useRef(null);
  const spot = useRef(null);
  const pile = useRef(null);
  const timer = useRef(0);
  const [picked, setPicked] = useState(null);
  const [group, setGroup] = useState(null);
  const [hasFailed, setHasFailed] = useState(false);
  const isCalm = useReducedMotion();
  const tool = tools[picked];

  const pick = (index) => {
    clearTimeout(timer.current);
    setPicked(index);
    pile.current?.pick(index);
  };

  useEffect(() => {
    if (hasFailed) return;
    const box = stage.current;
    let isGone = false;
    const observers = [];

    import("./scene")
      .then(async ({ createPile }) => {
        const font = getComputedStyle(document.body).getPropertyValue("--font-archivo") || "sans-serif";
        await document.fonts.load(`600 40px ${font}`).catch(() => {});
        if (isGone) return;
        pile.current = createPile(canvas.current, {
          tools,
          font,
          isCalm,
          spot() {
            const area = box.getBoundingClientRect();
            const { left, top, width, height } = spot.current.getBoundingClientRect();
            return {
              x: left - area.left + width / 2,
              y: top - area.top + height / 2,
              scale: area.width < 640 ? 1.25 : 1.45,
            };
          },
          onPick(index) {
            clearTimeout(timer.current);
            setPicked(index);
            pile.current.pick(index);
          },
        });
        const size = new ResizeObserver(() => pile.current?.resize(box.clientWidth, box.clientHeight));
        size.observe(box);
        let isOpen = false;
        const view = new IntersectionObserver(
          ([entry]) => {
            pile.current?.see(entry.isIntersecting);
            if (entry.intersectionRatio < 0.3 || isOpen) return;
            isOpen = true;
            pile.current.open();
            // Shows what picking up does, to people who don't try it.
            timer.current = setTimeout(() => {
              setPicked(FIRST);
              pile.current?.pick(FIRST);
            }, isCalm ? 0 : 3200);
          },
          { threshold: [0, 0.3] },
        );
        view.observe(box);
        observers.push(size, view);
      })
      .catch(() => !isGone && setHasFailed(true));

    return () => {
      isGone = true;
      clearTimeout(timer.current);
      observers.forEach((observer) => observer.disconnect());
      pile.current?.dispose();
      pile.current = null;
    };
  }, [hasFailed, isCalm]);

  if (hasFailed)
    return (
      <section id="skills" className="scroll-mt-[72px]">
        <div className="wrap pb-10 pt-20">
          <h2 className="heading">What I work with</h2>
        </div>
        <List />
      </section>
    );

  const at = ({ clientX, clientY }) => {
    const { left, top } = canvas.current.getBoundingClientRect();
    return [clientX - left, clientY - top];
  };

  return (
    <section id="skills" className="scroll-mt-[72px]">
      <div
        ref={stage}
        className="relative h-[calc(100svh-72px)] min-h-[800px] overflow-hidden border-b border-line lg:min-h-[700px]"
      >
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full touch-pan-y select-none"
          onPointerDown={(event) => {
            if (event.button || !pile.current?.grab(...at(event))) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            event.currentTarget.style.cursor = "grabbing";
          }}
          onPointerMove={(event) => {
            pile.current?.drag(...at(event));
            if (event.pointerType !== "mouse" || event.buttons) return;
            event.currentTarget.style.cursor = pile.current?.hover(...at(event)) ? "grab" : "";
          }}
          onPointerUp={(event) => {
            pile.current?.release();
            event.currentTarget.style.cursor = "";
          }}
          onPointerCancel={() => pile.current?.release(false)}
        />
        <div className="wrap pointer-events-none relative grid gap-6 pt-10 lg:grid-cols-2 lg:gap-20 lg:pt-20">
          <div>
            <h2 className="heading">What I work with</h2>
            <p className="mt-4 max-w-md text-muted lg:mt-6 lg:text-xl lg:leading-relaxed">
              Pick a tool up to see where I used it. {isCalm ? "" : "Throw it around, or "}
              {!isCalm && (
                <button
                  type="button"
                  onClick={() => pile.current?.shake()}
                  className="pointer-events-auto font-medium text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  shake the pile
                </button>
              )}
              {!isCalm && "."}
            </p>
            <div className="pointer-events-auto mt-5 flex flex-wrap items-center gap-1.5 lg:mt-8 lg:gap-2">
              {groups.map(({ id, name }) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={group === id}
                  onClick={() => {
                    const next = group === id ? null : id;
                    setGroup(next);
                    pile.current?.group(next);
                  }}
                  className={`flex h-11 items-center gap-1.5 rounded-btn border px-2 text-[13px] sm:gap-2 sm:px-3 sm:text-sm font-medium transition-colors lg:px-4 lg:text-base ${
                    group === id ? "border-ink bg-canvas" : "border-line bg-canvas hover:border-ink"
                  }`}
                >
                  <span className={`h-3.5 w-3.5 rounded-[4px] border border-muted ${swatches[id]}`} />
                  {name}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:pl-10">
            <div ref={spot} className="h-[72px] max-w-[240px] sm:h-[120px] sm:max-w-[320px] lg:h-[150px] lg:max-w-[420px]" />
            <div role="status" className="pointer-events-auto min-h-24 lg:mt-3">
              {tool && (
                <div key={tool.name} className="arrive -mx-3 w-fit rounded-btn bg-canvas/85 px-3 pb-1">
                  <h3 className="sr-only">{tool.name}</h3>
                  <p className="max-w-md text-lg leading-snug lg:text-2xl lg:leading-snug">{tool.proof}</p>
                  <UsedIn used={tool.used} />
                </div>
              )}
            </div>
          </div>
        </div>
        {/* For the keyboard and screen readers: the tools as buttons. */}
        <ul className="sr-only">
          {tools.map(({ name }, index) => (
            <li key={name}>
              <button type="button" aria-pressed={picked === index} onFocus={() => pick(index)} onClick={() => pick(index)}>
                {name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Tools;
