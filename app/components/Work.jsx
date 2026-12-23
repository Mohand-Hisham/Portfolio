"use client";
import { useState } from "react";
import Image from "next/image";
import { workData } from "@/assets/assets";
import RequestFlow from "./RequestFlow";

const Project = ({ project }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article
      id={project.id}
      className="grid scroll-mt-[96px] items-center gap-6 lg:grid-cols-[7fr_5fr] lg:gap-14"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-frame bg-band">
        <Image
          src={project.screen}
          alt={`${project.title} home page`}
          fill
          sizes="(min-width: 1024px) 56vw, 100vw"
          className="object-cover"
        />
        <div
          aria-hidden={!isOpen}
          className={`absolute inset-0 transition-opacity duration-300 ${
            isOpen ? "" : "invisible opacity-0"
          }`}
        >
          <RequestFlow flow={project.flow} />
        </div>
      </div>

      <div>
        <h3 className="text-3xl font-semibold leading-tight tracking-[-0.025em] lg:text-[2.6rem]">
          {project.title}
        </h3>
        <p className="mt-3 text-muted lg:mt-4 lg:text-lg">{project.description}</p>
        <p className="mt-3 lg:text-lg">{project.decision}</p>
        <p className="mt-4 text-sm text-muted">{project.stack.join(", ")}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-line"
          >
            Live demo<span className="sr-only"> of {project.title}</span>
          </a>
          <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link">
            Source code<span className="sr-only"> of {project.title}</span>
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            className="link"
          >
            {isOpen ? "Show the page" : "How it works"}
            <span className="sr-only">, {project.title}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

const Work = () => (
  <section id="work" className="section">
    <h2 data-place="start" className="heading">Four projects, all live</h2>
    <div className="mt-12 grid gap-20 lg:mt-20 lg:gap-32">
      {workData.map((project) => (
        <Project key={project.id} project={project} />
      ))}
    </div>
  </section>
);

export default Work;
