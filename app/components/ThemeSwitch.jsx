import { flushSync } from "react-dom";

/** One disc with a light and a dark half. The new colours grow out of it. */
const ThemeSwitch = ({ isDark, onChange }) => {
  const change = (event) => {
    const root = document.documentElement;
    const apply = () => {
      flushSync(() => onChange(!isDark));
      root.classList.toggle("dark", !isDark);
    };
    const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isCalm || !document.startViewTransition) return apply();

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const [x, y] = [left + width / 2, top + height / 2];
    const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.classList.add("is-switching");
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() =>
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${reach}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(0.4, 0, 0.2, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      // The browser skipped the animation. The colours changed anyway.
      .catch(() => {});
    transition.finished.finally(() => root.classList.remove("is-switching"));
  };

  return (
    <button
      type="button"
      onClick={change}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="flex h-11 w-11 items-center justify-center rounded-full"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="sides">
        <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 2.5a9.5 9.5 0 0 1 0 19z" fill="currentColor" />
      </svg>
    </button>
  );
};

export default ThemeSwitch;
