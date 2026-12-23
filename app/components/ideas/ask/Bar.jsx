"use client";
import { useEffect, useRef, useState } from "react";
import { tools } from "../facts";
import useReducedMotion from "../useReducedMotion";
import { questions, ToolAnswer } from "./answers";

const entries = [
  ...questions.map((question) => ({ key: question.id, title: question.ask, words: question.words, question })),
  ...tools.map((tool) => ({ key: `tool-${tool.name}`, title: tool.name, words: `${tool.group} ${tool.proof}`, tool })),
];

// Small words say nothing about what somebody is looking for.
const SMALL = new Set(
  "a an the do does did you your i me my is are can could to of in on with for and or what which how have has it that this any know use used".split(" "),
);

const search = (text) => {
  const words = text
    .toLowerCase()
    .split(/[^a-z0-9.]+/)
    .filter((word) => word && !SMALL.has(word));
  if (!words.length) return entries.filter(({ question }) => question);
  return entries
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const others = entry.words.toLowerCase().split(/[^a-z0-9.]+/);
      const score = words.reduce((sum, word) => {
        const short = word.length > 4 ? word.replace(/(ing|es|s)$/, "") : word;
        if (title.split(/[ ?]/).some((part) => part.startsWith(short))) return sum + (entry.tool ? 4 : 3);
        return sum + (short.length > 1 && others.some((part) => part.startsWith(short)) ? (entry.question ? 2 : 1) : 0);
      }, 0);
      return { ...entry, score };
    })
    .filter(({ score }) => score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 9);
};

/**
 * One bar to ask anything. The answers are prepared, so nothing is made up.
 * It starts by asking the first question itself.
 */
const Bar = ({ onUnknown }) => {
  const isCalm = useReducedMotion();
  const [text, setText] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [open, setOpen] = useState(entries[0]);
  const [marked, setMarked] = useState(0);
  const box = useRef(null);
  const input = useRef(null);
  const list = useRef(null);
  const answer = useRef(null);
  const typing = useRef(0);

  const results = isSearching ? search(text) : entries.slice(0, questions.length);
  const isEmpty = isSearching && results.length === 0;
  const nextIndex = open.question ? questions.indexOf(open.question) + 1 : 0;
  const next = entries[nextIndex % questions.length];

  const write = (title) => {
    clearInterval(typing.current);
    if (isCalm) return setText(title);
    let length = 0;
    setText("");
    typing.current = setInterval(() => {
      length += 1;
      setText(title.slice(0, length));
      if (length >= title.length) clearInterval(typing.current);
    }, 22);
  };

  const show = (entry) => {
    setIsSearching(false);
    setOpen(entry);
    setMarked(Math.max(0, entries.indexOf(entry)));
    write(entry.title);
    // On a phone the chosen question comes to the middle of its row.
    const item = list.current?.querySelector(`[data-key="${entry.key}"]`);
    if (item && window.innerWidth < 1024) {
      list.current.scrollTo({
        left: item.offsetLeft - (list.current.clientWidth - item.clientWidth) / 2,
        behavior: isCalm ? "auto" : "smooth",
      });
    }
  };

  // "Next" is under the answer, so the new answer has to come back into view.
  const showNext = () => {
    show(next);
    const { top } = answer.current.getBoundingClientRect();
    const bar = input.current.offsetHeight + 72 + 24;
    if (top < bar) window.scrollTo({ top: window.scrollY + top - bar - 60, behavior: isCalm ? "auto" : "smooth" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (document.activeElement !== input.current) write(entries[0].title);
      },
      { threshold: 0.6 },
    );
    observer.observe(input.current);
    return () => {
      observer.disconnect();
      clearInterval(typing.current);
    };
    // Only once, when the bar is first seen.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!results.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      const index = (marked + step + results.length) % results.length;
      setMarked(index);
      list.current?.children[index]?.scrollIntoView({ block: "nearest", inline: "nearest" });
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (results[marked]) show(results[marked]);
      else if (isEmpty) onUnknown(text.trim());
    } else if (event.key === "Escape" && isSearching) {
      setIsSearching(false);
      write(open.title);
    }
  };

  const { Answer } = open.question ?? {};

  return (
    <div ref={box}>
      <div className="relative">
        <span className="pointer-events-none absolute left-5 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-accent lg:left-8 lg:h-4 lg:w-4" />
        <input
          ref={input}
          type="text"
          role="combobox"
          aria-label="Ask me something"
          aria-expanded={results.length > 0}
          aria-controls="ask-list"
          aria-activedescendant={results[marked] ? `ask-${results[marked].key}` : undefined}
          autoComplete="off"
          spellCheck="false"
          placeholder="Type a question or a tool"
          value={text}
          onFocus={(event) => {
            clearInterval(typing.current);
            if (!isSearching) setText(open.title);
            const field = event.currentTarget;
            requestAnimationFrame(() => field.select());
          }}
          onBlur={() => {
            if (!text.trim()) {
              setIsSearching(false);
              setText(open.title);
            }
          }}
          onChange={(event) => {
            clearInterval(typing.current);
            // The bar shows the open question. Typing starts a new one, not a longer one.
            const { value } = event.target;
            const isNew = !isSearching && value.length > text.length && value.includes(open.title);
            setText(isNew ? value.replace(open.title, "") : value);
            setIsSearching(true);
            setMarked(0);
          }}
          onKeyDown={onKeyDown}
          className="h-16 w-full rounded-t-frame border border-line bg-band pl-12 pr-4 text-lg font-semibold tracking-[-0.02em] text-ink placeholder:font-normal placeholder:text-muted focus-visible:outline-offset-0 lg:h-24 lg:pl-[4.5rem] lg:pr-64 lg:text-4xl"
        />
        <span className="pointer-events-none absolute right-8 top-1/2 hidden -translate-y-1/2 items-center gap-2 text-sm text-muted lg:flex">
          <kbd className="key">↑</kbd>
          <kbd className="key">↓</kbd>
          to choose
          <kbd className="key">Enter</kbd>
        </span>
      </div>

      <div className="grid rounded-b-frame border border-t-0 border-line lg:grid-cols-[4fr_7fr]">
        <div className="min-w-0 border-b border-line lg:border-b-0 lg:border-r">
          <ul
            ref={list}
            id="ask-list"
            role="listbox"
            aria-label="Questions"
            className="relative flex gap-2 overflow-x-auto p-3 [scrollbar-width:none] lg:sticky lg:top-[72px] lg:grid lg:gap-1 lg:p-4"
          >
            {results.map((entry, index) => {
              const isOpen = !isSearching && open.key === entry.key;
              const isMarked = isSearching ? index === marked : isOpen;
              return (
                <li
                  key={entry.key}
                  id={`ask-${entry.key}`}
                  data-key={entry.key}
                  role="option"
                  aria-selected={isMarked}
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => show(entry)}
                  className={`flex min-h-11 shrink-0 cursor-pointer items-center justify-between gap-4 whitespace-nowrap rounded-btn border px-3.5 font-medium transition-colors lg:min-h-[3.4rem] lg:whitespace-normal lg:border-transparent lg:px-4 lg:py-2 lg:leading-tight xl:text-xl ${
                    isMarked
                      ? "border-ink bg-ink text-canvas"
                      : `border-line text-muted hover:text-ink lg:hover:bg-band ${!isSearching && index === marked ? "lg:!border-line" : ""}`
                  }`}
                >
                  {entry.title}
                  {entry.tool && <span className="text-sm font-normal opacity-70">Tool</span>}
                </li>
              );
            })}
            {isEmpty && (
              <li className="whitespace-normal px-3 py-3" role="presentation">
                <p className="font-medium lg:text-xl">I have no answer ready for that.</p>
                <button
                  type="button"
                  onPointerDown={(event) => event.preventDefault()}
                  onClick={() => onUnknown(text.trim())}
                  className="btn btn-line mt-3"
                >
                  Send it to me
                </button>
              </li>
            )}
          </ul>
        </div>

        <div ref={answer} className="flex min-h-[26rem] min-w-0 flex-col justify-between p-5 sm:p-8 lg:min-h-[43rem] lg:p-12">
          <div key={open.key} role="region" aria-live="polite" aria-label={open.title} className="arrive">
            {open.tool ? (
              <ToolAnswer tool={open.tool} />
            ) : (
              <Answer onTool={(tool) => show(entries.find((entry) => entry.tool === tool))} />
            )}
          </div>
          <button
            type="button"
            onClick={showNext}
            className="group mt-10 flex w-full items-center justify-between gap-4 border-t border-line pt-5 text-left font-medium"
          >
            <span>
              <span className="text-muted">Next: </span>
              {next.title}
            </span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6 shrink-0 transition-transform group-hover:translate-x-1">
              <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Bar;
