import Image from "next/image";
import { assets } from "@/assets/assets";

// Marks an element in the X-ray with an outline and the name of what it is.
const Tag = ({ children, className = "-inset-x-2 -inset-y-1" }) => (
  <span
    className={`absolute ${className} border border-dashed border-[var(--hero-accent)]`}
  >
    <span className="absolute left-0 bottom-full bg-[var(--hero-accent)] px-1.5 py-1 font-code text-[11px] leading-none text-[var(--hero-bg)] whitespace-nowrap">
      {children}
    </span>
  </span>
);

const Node = ({ name, note, className = "" }) => (
  <div
    className={`relative flex flex-col justify-center border border-[var(--hero-ink)] bg-[var(--hero-bg)] px-2.5 py-2 sm:px-4 ${className}`}
  >
    <p className="font-code text-[11px] sm:text-sm font-semibold leading-snug">
      {name}
    </p>
    <p className="mt-0.5 text-[11px] sm:text-[13px] leading-snug opacity-75">
      {note}
    </p>
  </div>
);

const Wire = () => (
  <span className="relative self-center h-px bg-[var(--hero-accent)]">
    <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rotate-45 border-r border-t border-[var(--hero-accent)]" />
  </span>
);

// How a request travels through the AI Resume Analyzer.
const RequestFlow = () => (
  <div className="absolute inset-0 grid grid-cols-[1fr_1.25rem_1.1fr_1.25rem_1fr] sm:grid-cols-[1fr_2.5rem_1.1fr_2.5rem_1fr] grid-rows-3 gap-y-3 bg-[var(--hero-bg)] p-3 sm:p-6">
    <Node name="Browser" note="React Router, Zustand" className="row-span-3" />
    <Wire />
    <Node name="/api/ai" note="keeps the AI key secret" />
    <Wire />
    <Node name="AI model" note="reads the CV" />
    <Wire />
    <Node name="/api/job" note="reads job links safely" />
    <Wire />
    <Node name="Job page" note="the real posting" />
    <Wire />
    <Node name="Firebase Auth" note="who is signed in" />
    <Wire />
    <Node name="Firestore" note="rules guard each record" />
  </div>
);

const HeroLayer = ({ xray = false, source, onKeyboardFocus }) => {
  // The X-ray copy is decoration: no real links or headings inside it.
  const Link = xray ? "span" : "a";
  const Title = xray ? "p" : "h1";
  const link = (props) => (xray ? {} : props);
  // Keeps the code from showing through small text.
  const solid = xray ? "bg-[var(--hero-bg)]" : "";
  const button =
    "relative inline-flex h-12 items-center rounded-full border px-6 text-base leading-none transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hero-accent)]";

  return (
    <div
      onFocus={(e) => e.target.matches(":focus-visible") && onKeyboardFocus?.()}
      className={`${xray ? "hero-xray h-full" : "hero-surface"} relative flex min-h-[max(100svh,680px)] flex-col px-5 pt-[100px] lg:px-8 xl:px-[8%]`}
    >
      {xray && (
        <pre className="absolute inset-0 top-[72px] overflow-hidden whitespace-pre-wrap px-5 font-code text-[11px] leading-[17px] opacity-[0.42] md:columns-2 xl:columns-3 [column-fill:auto] lg:px-8">
          {source}
        </pre>
      )}

      <div className="relative flex h-11 items-center gap-3">
        <span className="relative block h-11 w-11 shrink-0">
          {xray ? (
            <Tag className="inset-0 bg-[var(--hero-bg)]">Image</Tag>
          ) : (
            <Image
              src={assets.profile_img}
              alt="Mohanad Hisham"
              sizes="44px"
              priority
              className="h-11 w-11 rounded-full object-cover"
            />
          )}
        </span>
        <p className={`leading-tight ${solid}`}>
          <span className="block font-medium">Mohanad Hisham</span>
          <span className="block text-sm opacity-75">Cairo, Egypt</span>
        </p>
      </div>

      <Title className="relative mt-10 w-fit text-[9.4vw] leading-[1.08] tracking-[-0.02em] sm:text-[min(7.4vw,8rem)] lg:mt-12">
        {xray && <Tag>h1</Tag>}
        <span className={`block font-Ovo ${xray ? "hero-outline" : ""}`}>
          I build what you see.
        </span>
        <span
          className={`block font-Ovo [text-wrap:balance] ${xray ? "text-[var(--hero-accent)]" : "opacity-60"}`}
        >
          And everything behind it.
        </span>
      </Title>

      <div className="relative mt-10 grid flex-1 grid-rows-[auto_1fr] gap-10 lg:mt-12 lg:grid-rows-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <p className={`relative max-w-md text-lg leading-relaxed ${solid}`}>
            {xray && <Tag>p</Tag>}
            Full-stack web developer working with React, Next.js, Node.js and
            MongoDB.
          </p>
          <div className="relative mt-7 flex flex-wrap gap-3">
            <Link
              {...link({ href: "#contact" })}
              className={`${button} border-[var(--hero-ink)] ${
                xray
                  ? solid
                  : "bg-[var(--hero-ink)] text-[var(--hero-bg)] hover:bg-transparent hover:text-[var(--hero-ink)]"
              }`}
            >
              Contact me
            </Link>
            <Link
              {...link({ href: "/Mohanad-Hisham-CV.pdf", download: true })}
              className={`${button} border-[var(--hero-ink)] hover:bg-[var(--hero-ink)] hover:text-[var(--hero-bg)] ${solid}`}
            >
              My resume
            </Link>
            {xray && (
              <span className="absolute left-0 top-full mt-2 bg-[var(--hero-accent)] px-1.5 py-1 font-code text-[11px] leading-snug text-[var(--hero-bg)]">
                fetch(&quot;https://api.web3forms.com/submit&quot;)
              </span>
            )}
          </div>
        </div>

        <Link
          {...link({
            href: "https://ai-resume-analyzer-three-pearl.vercel.app/",
            target: "_blank",
            rel: "noopener noreferrer",
          })}
          className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-t-xl border border-b-0 border-[var(--hero-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--hero-accent)] lg:min-h-[300px]"
        >
          <span className="flex h-11 shrink-0 items-center justify-between gap-4 border-b border-[var(--hero-ink)] bg-[var(--hero-bg)] px-4 text-sm leading-none">
            <span className="font-medium">AI Resume Analyzer</span>
            <span className="underline-offset-4 group-hover:underline">
              {xray ? "How it works" : "Open live demo"}
            </span>
          </span>
          <span className="relative block flex-1">
            {xray ? (
              <RequestFlow />
            ) : (
              <Image
                src="/resume-analyzer.png"
                alt="AI Resume Analyzer home page: See your CV the way the hiring software does"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-top"
              />
            )}
          </span>
        </Link>
      </div>
    </div>
  );
};

export default HeroLayer;
