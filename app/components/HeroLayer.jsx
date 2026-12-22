import Image from "next/image";
import { assets, workData } from "@/assets/assets";
import RequestFlow from "./RequestFlow";

const featured = workData[0];

// Marks an element in the X-ray with an outline and the name of what it is.
const Tag = ({ children, className = "-inset-x-2 -inset-y-1" }) => (
  <span className={`absolute ${className} border border-dashed border-ink`}>
    <span className="absolute bottom-full left-0 whitespace-nowrap bg-ink px-1.5 py-1 font-code text-[11px] font-normal leading-none tracking-normal text-canvas">
      {children}
    </span>
  </span>
);

const HeroLayer = ({ xray = false, source, onKeyboardFocus }) => {
  // The X-ray copy is decoration: no real links or headings inside it.
  const Link = xray ? "span" : "a";
  const Title = xray ? "p" : "h1";
  const link = (props) => (xray ? {} : props);
  // Keeps the code from showing through small text.
  const solid = xray ? "bg-canvas" : "";

  return (
    <div
      onFocus={(e) => e.target.matches(":focus-visible") && onKeyboardFocus?.()}
      className={`${xray ? "xray h-full" : "bg-canvas"} wrap relative flex min-h-[max(100svh,680px)] flex-col pt-[100px]`}
    >
      {xray && (
        <pre className="absolute inset-0 top-[72px] overflow-hidden whitespace-pre-wrap px-5 font-code text-[11px] leading-[17px] opacity-60 md:columns-2 xl:columns-3 [column-fill:auto] lg:px-8">
          {source}
        </pre>
      )}

      <div className="relative flex h-11 items-center gap-3">
        <span className="relative block h-11 w-11 shrink-0">
          {xray ? (
            <Tag className="inset-0 bg-canvas">Image</Tag>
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
          <span className="block text-sm text-muted">Cairo, Egypt</span>
        </p>
      </div>

      <Title className="relative mt-10 w-fit font-display text-[10vw] font-extrabold leading-[1.04] tracking-[-0.025em] [font-stretch:88%] sm:text-[min(7.6vw,8.75rem)] lg:mt-12">
        {xray && <Tag>h1</Tag>}
        <span className={`block ${xray ? "outline-text" : ""}`}>
          I build what you see.
        </span>
        <span
          className={`block [text-wrap:balance] ${xray ? "text-xray-deep" : "text-muted"}`}
        >
          And everything behind it.
        </span>
      </Title>

      <div className="relative mt-10 grid flex-1 grid-rows-[auto_1fr] gap-10 lg:mt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-1 lg:gap-16">
        <div>
          <p className={`relative max-w-md text-lg ${solid}`}>
            {xray && <Tag>p</Tag>}
            Full-stack developer working in React, Next.js and TypeScript, from
            the interface to the API and the database.
          </p>
          <div className="relative mt-7 flex flex-wrap gap-3">
            <Link
              {...link({ href: "#contact" })}
              className={`btn ${xray ? solid : "btn-solid"}`}
            >
              Contact me
            </Link>
            <Link
              {...link({ href: "/Mohanad-Hisham-CV.pdf", download: true })}
              className={`btn ${xray ? solid : "btn-line"}`}
            >
              Download CV
            </Link>
            {xray && (
              <span className="absolute left-0 top-full mt-2 bg-ink px-1.5 py-1 font-code text-[11px] leading-snug text-canvas">
                fetch(&quot;https://api.web3forms.com/submit&quot;)
              </span>
            )}
          </div>
        </div>

        <Link
          {...link({
            href: featured.link,
            target: "_blank",
            rel: "noopener noreferrer",
          })}
          className="group relative flex min-h-[340px] flex-col overflow-hidden rounded-t-frame border border-b-0 border-line lg:min-h-[300px]"
        >
          <span className="flex h-11 shrink-0 items-center justify-between gap-4 border-b border-line bg-band px-4 text-sm leading-none">
            <span className="font-medium">{featured.title}</span>
            <span className="underline underline-offset-4 decoration-transparent transition-colors group-hover:decoration-current">
              {xray ? "How it works" : "Open live demo"}
            </span>
          </span>
          <span className="relative block flex-1">
            {xray ? (
              <RequestFlow flow={featured.flow} />
            ) : (
              <Image
                src={featured.bgImage}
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
