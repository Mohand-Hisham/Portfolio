"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import useContactForm from "../../useContactForm";
import { EMAIL } from "../facts";
import useReducedMotion from "../useReducedMotion";

const REASONS = ["I'm hiring", "I have a project", "I have a question"];

// What I say, and what the visitor fills in. The next one waits for this one.
const steps = [
  { name: "name", say: () => "Hi, I'm Mohanad. What's your name?" },
  { name: "reason", say: ({ name }) => `Nice to meet you, ${name}. What brings you here?` },
  {
    name: "message",
    say: ({ reason }) =>
      ({
        "I'm hiring": "Great, I'm looking. What is the role?",
        "I have a project": "Nice. What should it do?",
        "I have a question": "Ask me.",
      })[reason],
  },
  { name: "email", say: () => "Got it. Where can I answer you?" },
];

const Mine = ({ children, isTyping }) => (
  <div className="arrive flex max-w-[92%] items-end gap-3 sm:max-w-[80%]">
    <Image
      src={assets.user_image}
      alt=""
      sizes="48px"
      className="h-10 w-10 shrink-0 rounded-full object-cover object-[35%_12%] lg:h-12 lg:w-12"
    />
    <p className="rounded-[18px] rounded-bl-[4px] bg-band px-4 py-3 text-lg leading-snug lg:px-6 lg:py-4 lg:text-2xl lg:leading-snug">
      {isTyping ? (
        <span className="flex h-6 items-center gap-1.5 lg:h-8" aria-hidden="true">
          <span className="waiting" />
          <span className="waiting" />
          <span className="waiting" />
        </span>
      ) : (
        children
      )}
    </p>
  </div>
);

const Theirs = ({ children, onChange, label }) => (
  <div className="arrive flex flex-col items-end">
    <p className="max-w-[88%] whitespace-pre-wrap rounded-[18px] rounded-br-[4px] bg-ink px-4 py-3 text-lg leading-snug text-canvas [overflow-wrap:anywhere] sm:max-w-[75%] lg:px-6 lg:py-4 lg:text-2xl lg:leading-snug">
      {children}
    </p>
    {onChange && (
      <button
        type="button"
        onClick={onChange}
        aria-label={label}
        className="mt-1 px-1 py-1.5 text-sm text-muted underline decoration-line underline-offset-4 hover:text-ink"
      >
        Change
      </button>
    )}
  </div>
);

const Arrow = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6">
    <path d="M12 20V5M5 11l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" />
  </svg>
);

/** The contact form as a short talk. It sends the same three things. */
const Talk = ({ question }) => {
  const isCalm = useReducedMotion();
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [asked, setAsked] = useState("");
  const field = useRef(null);
  const last = useRef(null);
  const hasTalked = useRef(false);
  const { onSubmit, isSending, message } = useContactForm();
  const isSent = message?.startsWith("Thanks");

  // A question without an answer comes from the bar and waits in the message.
  if (question && question !== asked) {
    setAsked(question);
    if (!isSent) {
      const { name, email } = answers;
      setAnswers({ name, email, reason: REASONS[2], message: question });
      setStep(name ? (email ? 4 : 3) : 0);
      setDraft("");
    }
  }

  useEffect(() => {
    if (!isTyping) return;
    const timer = setTimeout(() => setIsTyping(false), 650);
    return () => clearTimeout(timer);
  }, [isTyping, step]);

  // The new line comes into view and is ready to type in.
  useEffect(() => {
    if (!hasTalked.current) return;
    if (!isTyping) field.current?.focus({ preventScroll: true });
    const { bottom } = last.current.getBoundingClientRect();
    const over = bottom - window.innerHeight + 110;
    if (over > 0) window.scrollBy({ top: over, behavior: isCalm ? "auto" : "smooth" });
  }, [step, isTyping, isSent, isCalm]);

  const reply = (value) => {
    const text = value.trim();
    if (!text) return;
    hasTalked.current = true;
    const updated = { ...answers, [steps[step].name]: text };
    const missing = steps.findIndex(({ name }) => !updated[name]);
    const nextStep = missing === -1 ? steps.length : missing;
    setAnswers(updated);
    setStep(nextStep);
    setDraft("");
    setIsTyping(!isCalm);
  };

  const change = (index) => {
    hasTalked.current = true;
    const { name } = steps[index];
    setDraft(name === "reason" ? "" : answers[name]);
    setAnswers({ ...answers, [name]: undefined });
    setStep(index);
    setIsTyping(false);
  };

  const current = steps[step];
  const isDone = step === steps.length;
  // While something is changed, the lines after it stay away.
  const said = steps.slice(0, step);

  const input = {
    ref: field,
    value: draft,
    required: true,
    onChange: (event) => setDraft(event.target.value),
    className: "field !rounded-[18px] !px-5 !py-3.5 !text-lg lg:!text-2xl",
  };

  return (
    <section id="contact" className="wrap scroll-mt-[72px] pb-28 pt-10 lg:pb-32 lg:pt-20">
      <div className="mx-auto max-w-[1000px]">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="heading">Now I have a question</h2>
          <p className="text-muted">
            Rather write an email?{" "}
            <a href={`mailto:${EMAIL}`} className="link text-ink">
              {EMAIL}
            </a>
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-14 lg:gap-7">
          {said.map(({ name, say }, index) => (
            <div key={name} className="grid gap-5 lg:gap-7">
              <Mine>{say(answers)}</Mine>
              <Theirs onChange={isDone && !isSent && !isSending ? () => change(index) : undefined} label={`Change: ${answers[name]}`}>
                {answers[name]}
              </Theirs>
            </div>
          ))}

          <div ref={last} role="group" aria-label="Your answer" className="grid gap-5 lg:gap-7">
            {current && (
              <div aria-live="polite">
                <Mine key={`${current.name}-${isTyping}`} isTyping={isTyping}>
                  {current.say(answers)}
                </Mine>
              </div>
            )}

            {current && !isTyping && current.name === "reason" && (
              <div className="arrive flex flex-wrap justify-end gap-2.5">
                {REASONS.map((reason, index) => (
                  <button
                    key={reason}
                    ref={index ? undefined : field}
                    type="button"
                    onClick={() => reply(reason)}
                    className="min-h-12 rounded-[18px] border border-line px-5 text-lg font-medium transition-colors hover:border-ink hover:bg-ink hover:text-canvas lg:min-h-16 lg:px-7 lg:text-2xl"
                  >
                    {reason}
                  </button>
                ))}
              </div>
            )}

            {current && !isTyping && current.name !== "reason" && (
              <form
                key={current.name}
                onSubmit={(event) => {
                  event.preventDefault();
                  reply(draft);
                }}
                className="arrive ml-auto flex w-full items-end gap-2.5 sm:w-[80%]"
              >
                {current.name === "message" ? (
                  <textarea {...input} rows="3" aria-label="Your message" placeholder="Write as much as you like" />
                ) : (
                  <input
                    {...input}
                    type={current.name === "email" ? "email" : "text"}
                    autoComplete={current.name}
                    aria-label={current.name === "email" ? "Your email" : "Your name"}
                    placeholder={current.name === "email" ? "you@example.com" : "Your name"}
                  />
                )}
                <button
                  type="submit"
                  aria-label="Answer"
                  className="flex h-[3.4rem] w-[3.4rem] shrink-0 items-center justify-center rounded-full bg-ink text-canvas lg:h-16 lg:w-16"
                >
                  <Arrow />
                </button>
              </form>
            )}

            {isDone && !isTyping && !isSent && (
              <form onSubmit={onSubmit} className="arrive flex flex-wrap items-center justify-end gap-4">
                <input type="hidden" name="name" value={answers.name} />
                <input type="hidden" name="email" value={answers.email} />
                <input type="hidden" name="message" value={`${answers.reason}\n\n${answers.message}`} />
                <p role="status" className="max-w-sm">
                  {message}
                </p>
                <button ref={field} type="submit" disabled={isSending} className="btn btn-solid !h-14 !rounded-[18px] !px-7 text-lg">
                  {isSending ? "Sending" : "Send all of it"}
                </button>
              </form>
            )}

            {isSent && (
              <div role="status">
                <Mine>Thanks, {answers.name}. It&apos;s in my inbox. I&apos;ll answer to {answers.email}.</Mine>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Talk;
