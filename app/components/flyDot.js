// The red dot, flying over the page from one place to another.

export const isCalm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const middleOf = (element) => {
  const { left, top, width, height } = element.getBoundingClientRect();
  return [left + width / 2, top + height / 2];
};

// Something that is only on the page while it moves.
const show = async (className, frames, options) => {
  const element = document.createElement("span");
  element.setAttribute("aria-hidden", "true");
  element.className = `pointer-events-none fixed left-0 top-0 z-50 rounded-full ${className}`;
  document.body.append(element);
  try {
    await element.animate(frames, options).finished;
  } finally {
    element.remove();
  }
};

/** Flies from one point to another. The way there bends toward `bend`. */
export const flyDot = (from, to, bend, duration = 1100) => {
  const frames = Array.from({ length: 21 }, (_, i) => {
    const t = i / 20;
    const [x, y] = [0, 1].map((k) => (1 - t) ** 2 * from[k] + 2 * (1 - t) * t * bend[k] + t ** 2 * to[k]);
    return { transform: `translate(${x}px, ${y}px) scale(${1.6 - t * 0.6})` };
  });
  return show("-ml-2 -mt-2 h-4 w-4 bg-accent", frames, { duration, easing: "cubic-bezier(0.5, 0, 0.3, 1)" });
};

/** A ring that opens where the dot landed. */
export const ringAt = ([x, y]) =>
  show(
    "-ml-8 -mt-8 h-16 w-16 border-2 border-accent",
    [
      { transform: `translate(${x}px, ${y}px) scale(0.2)`, opacity: 1 },
      { transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 0 },
    ],
    { duration: 600, easing: "ease-out" },
  );
