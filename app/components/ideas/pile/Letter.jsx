"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { assets } from "@/assets/assets";
import useContactForm from "../../useContactForm";
import { EMAIL } from "../facts";

const Stamp = ({ isUsed }) => (
  <span className="relative block shrink-0" aria-hidden="true">
    <span className="stamp">
      <Image src={assets.user_image} alt="" sizes="100px" className="h-full w-full object-cover object-[35%_8%]" />
    </span>
    <svg viewBox="0 0 120 80" className={`postmark ${isUsed ? "is-on" : ""}`}>
      <circle cx="42" cy="40" r="30" />
      <circle cx="42" cy="40" r="21" />
      <path d="M72 26q8-6 16 0t16 0 16 0M74 36q8-6 16 0t16 0 14 0M74 46q8-6 16 0t16 0 14 0M72 56q8-6 16 0t16 0 16 0" />
      <text x="42" y="44" textAnchor="middle">
        CAIRO
      </text>
    </svg>
  </span>
);

/** The form is a letter. When it is sent it folds, gets its stamp and flies away. */
const Letter = ({ isCalm }) => {
  // writing, leaving (the letter folds and flies) or gone
  const [phase, setPhase] = useState("writing");
  const thanks = useRef(null);
  const { onSubmit, isSending, message } = useContactForm(() => setPhase(isCalm ? "gone" : "leaving"));

  useEffect(() => {
    if (phase === "leaving") {
      const timer = setTimeout(() => setPhase("gone"), 3300);
      return () => clearTimeout(timer);
    }
    if (phase === "gone") thanks.current.focus({ preventScroll: true });
  }, [phase]);

  return (
    <section id="contact" className="wrap scroll-mt-[72px] overflow-hidden pb-28 pt-10 lg:pb-32 lg:pt-20">
      <div className="grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <h2 className="heading">Hiring, or have a project in mind?</h2>
          <p className="mt-5 max-w-md text-lg text-muted lg:text-xl">
            Write me a letter. It arrives in my inbox at once.
          </p>
          <a href={`mailto:${EMAIL}`} className="link mt-5 inline-block text-lg">
            {EMAIL}
          </a>
        </div>

        <div className="relative [perspective:1800px]">
          <form
            onSubmit={onSubmit}
            className={`paper relative rounded-[6px] p-6 sm:p-10 lg:p-12 ${phase === "writing" ? "" : "invisible"}`}
          >
            <div className="flex items-start justify-between gap-6">
              <p className="pt-2 text-2xl font-semibold lg:text-3xl">Hi Mohanad,</p>
              <Stamp />
            </div>
            <label className="mt-4 block">
              <span className="sr-only">Message</span>
              <textarea name="message" required rows="5" placeholder="We're looking for someone who…" className="ruled" />
            </label>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 sm:gap-8">
              <label className="block text-sm font-medium">
                Your name
                <input type="text" name="name" autoComplete="name" required className="written" />
              </label>
              <label className="block text-sm font-medium">
                Your email, so I can answer
                <input type="email" name="email" autoComplete="email" required className="written" />
              </label>
            </div>
            <div className="mt-8 flex min-h-12 flex-wrap items-center gap-x-5 gap-y-3">
              <button type="submit" disabled={isSending} className="btn btn-solid">
                {isSending ? "Sending" : "Send letter"}
              </button>
              <p role="status">{phase === "writing" && !message?.startsWith("Thanks") ? message : ""}</p>
            </div>
          </form>

          {phase === "leaving" && (
            <div aria-hidden="true" className="leaving">
              <div className="paper fold fold-top" />
              <div className="paper fold fold-middle" />
              <div className="paper fold fold-bottom" />
              <div className="paper envelope">
                <p className="text-lg font-semibold sm:text-2xl">
                  Mohanad Hisham
                  <span className="mt-1 block text-base font-normal sm:text-lg">Cairo, Egypt</span>
                </p>
                <Stamp isUsed />
              </div>
            </div>
          )}

          {phase === "gone" && (
            <div className="absolute inset-0 flex flex-col items-start justify-center">
              <p ref={thanks} tabIndex={-1} className="text-3xl font-semibold leading-tight outline-none lg:text-5xl">
                Your letter is on its way.
              </p>
              <p className="mt-4 text-lg text-muted lg:text-xl">I&apos;ll answer to the email you wrote.</p>
              <button type="button" onClick={() => setPhase("writing")} className="btn btn-line mt-8">
                Write another
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Letter;
