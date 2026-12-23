"use client";
import { useEffect, useRef, useState } from "react";
import useContactForm from "../../useContactForm";
import { EMAIL } from "../facts";

/** A thick plate with a front and a back. It turns over when `isTurned`. */
const Plate = ({ order, isTurned, isBuilt, back, className = "", children }) => (
  <div className={`plate ${isBuilt ? "is-built" : ""} ${isTurned ? "is-turned" : ""} ${className}`} style={{ "--order": order }}>
    <div className="plate-side plate-top" aria-hidden="true" />
    <div className="plate-side plate-bottom" aria-hidden="true" />
    <div className="plate-front" inert={isTurned}>
      {children}
    </div>
    <div className="plate-back" aria-hidden={!isTurned} inert={!isTurned}>
      {back}
    </div>
  </div>
);

/** The form is made of plates. When it is sent, their backs say thank you. */
const Form = () => {
  const box = useRef(null);
  const thanks = useRef(null);
  const [isBuilt, setIsBuilt] = useState(false);
  const [sent, setSent] = useState(null);
  const values = useRef({});
  const { onSubmit, isSending, message } = useContactForm(() => setSent(values.current));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsBuilt(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (sent) thanks.current.focus({ preventScroll: true });
  }, [sent]);

  const plate = { isBuilt, isTurned: Boolean(sent) };
  return (
    <section id="contact" className="wrap scroll-mt-[72px] overflow-hidden pb-28 pt-16 lg:pb-32 lg:pt-28">
      <div className="grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <h2 className="heading">Hiring, or have a project in mind?</h2>
          <p className="mt-5 max-w-md text-lg text-muted lg:text-xl">Write to me here, or send an email.</p>
          <a href={`mailto:${EMAIL}`} className="link mt-4 inline-block text-lg">
            {EMAIL}
          </a>
        </div>
        <form
          ref={box}
          onSubmit={(event) => {
            const data = new FormData(event.currentTarget);
            values.current = { name: data.get("name").trim(), email: data.get("email").trim() };
            onSubmit(event);
          }}
          className="grid gap-4 [perspective:1600px] sm:grid-cols-2 lg:gap-5"
        >
          <Plate {...plate} order={0} back={<p className="text-2xl font-semibold lg:text-4xl">Thank you,</p>}>
            <label className="block font-medium">
              Name
              <input type="text" name="name" autoComplete="name" required className="on-plate h-10" />
            </label>
          </Plate>
          <Plate
            {...plate}
            order={1}
            back={<p className="text-2xl font-semibold [overflow-wrap:anywhere] lg:text-4xl">{sent?.name}.</p>}
          >
            <label className="block font-medium">
              Email
              <input type="email" name="email" autoComplete="email" required className="on-plate h-10" />
            </label>
          </Plate>
          <Plate
            {...plate}
            order={2}
            className="sm:col-span-2"
            back={
              <p ref={thanks} tabIndex={-1} className="max-w-lg text-2xl font-semibold leading-tight outline-none lg:text-4xl lg:leading-tight">
                Your message is in my inbox.
                <span className="mt-3 block text-base font-normal leading-normal [overflow-wrap:anywhere] lg:text-xl">
                  I&apos;ll answer to {sent?.email}
                </span>
              </p>
            }
          >
            <label className="block font-medium">
              Message
              <textarea name="message" rows="5" required className="on-plate resize-none" />
            </label>
          </Plate>
          <div className="flex min-h-14 flex-wrap items-center gap-x-6 gap-y-3 sm:col-span-2">
            <button
              type={sent ? "button" : "submit"}
              disabled={isSending}
              onClick={
                sent
                  ? (event) => {
                      event.preventDefault();
                      setSent(null);
                    }
                  : undefined
              }
              className={`btn !h-14 !px-7 text-lg ${sent ? "btn-line" : "btn-solid"}`}
            >
              {sent ? "Write another" : isSending ? "Sending" : "Send message"}
            </button>
            <p role="status" className={sent ? "sr-only" : "max-w-sm"}>
              {message}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Form;
