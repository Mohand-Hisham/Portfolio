import { useState } from "react";
import Image from "next/image";
import { workData } from "@/assets/assets";
import RequestFlow from "./RequestFlow";

const Project = ({ project, large }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-frame border border-line bg-canvas ${
        large ? "lg:col-span-3 lg:grid lg:grid-cols-[7fr_5fr]" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          large ? "aspect-[4/3] lg:aspect-auto lg:min-h-[440px]" : "aspect-[4/3] sm:aspect-[3/2]"
        }`}
      >
        <Image
          src={project.bgImage}
          alt={`${project.title} home page`}
          fill
          sizes={
            large
              ? "(min-width: 1024px) 55vw, 100vw"
              : "(min-width: 1024px) 45vw, 100vw"
          }
          className="object-cover object-left-top"
        />
        {/* The X-ray opens from the corner nearest its button. */}
        <div
          aria-hidden={!isOpen}
          className={`xray absolute inset-0 transition-[clip-path] duration-700 ease-in-out motion-reduce:transition-none ${
            isOpen
              ? "[clip-path:circle(150%_at_0%_100%)]"
              : "[clip-path:circle(0%_at_0%_100%)]"
          }`}
        >
          <RequestFlow flow={project.flow} compact={!large} />
        </div>
      </div>

      <div
        className={`flex flex-1 flex-col p-6 ${large ? "lg:justify-center lg:p-10" : ""}`}
      >
        <h3
          className={`font-display font-bold leading-tight tracking-[-0.01em] ${
            large ? "text-3xl lg:text-4xl" : "text-2xl"
          }`}
        >
          {project.title}
        </h3>
        <p className={`mt-2 text-muted ${large ? "lg:text-lg" : ""}`}>
          {project.description}
        </p>
        <p className={`mt-3 ${large ? "lg:text-lg" : ""}`}>{project.decision}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-chip bg-band px-2 py-1 text-sm leading-snug"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div
          className={`flex flex-wrap items-center gap-x-5 gap-y-3 pt-6 ${large ? "" : "mt-auto"}`}
        >
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            className={`btn-xray ${
              isOpen ? "!bg-ink !text-canvas" : ""
            }`}
          >
            X-ray
            <span className="sr-only"> of {project.title}</span>
          </button>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 font-medium underline underline-offset-4 hover:decoration-2"
          >
            Live demo
          </a>
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 font-medium underline underline-offset-4 hover:decoration-2"
          >
            Source code
          </a>
        </div>
      </div>
    </article>
  );
};

const Work = () => (
  <section id="work" className="section bg-band">
    <h2 className="heading">Four projects, all live</h2>
    <p className="mt-4 max-w-xl text-lg text-muted">
      Open the demo, read the code, or press X-ray to see how each one works.
    </p>
    <div className="mt-12 grid gap-6 lg:grid-cols-3">
      {workData.map((project, index) => (
        <Project key={project.title} project={project} large={index === 0} />
      ))}
    </div>
  </section>
);

export default Work;
