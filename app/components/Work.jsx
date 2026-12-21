import { assets, workData } from "@/assets/assets";
import Image from "next/image";
import React from "react";

const Work = ({ isDarkMode }) => {
  return (
    <div id="work" className="scroll-mt-20 w-full py-10 px-[12%]">
      <h4 className="text-lg text-center font-Ovo">My portfolio</h4>
      <h2 className=" w-full  text-5xl text-center font-Ovo">My latest work</h2>
      <p className="text-center max-w-2xl mx-auto mt-5 mb-12 font-Ovo">
        Welcome to my web development portfolio! Explore a collection of
        full-stack and front-end projects, each with a live demo and its source
        code.
      </p>

      <div className="grid grid-cols-auto my-10 mb-40 gap-6">
        {workData.map((project, index) => (
          <div key={index} className="flex flex-col gap-3">
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open the live demo of ${project.title}`}
            >
              <div
                style={{ backgroundImage: `url(${project.bgImage})` }}
                className="aspect-square bg-no-repeat bg-cover rounded-lg cursor-pointer relative group"
              >
                <div className="bg-white absolute w-10/12 rounded-md py-3 px-5  bottom-5  left-1/2 -translate-x-1/2 duration-500  flex items-center justify-between group-hover:bottom-7 shadow-lg">
                  <div className="flex-1  pr-3">
                    <h3 className="font-semibold dark:text-black">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 text-sm">
                      {project.description}
                    </p>
                  </div>
                  <div className=" flex-shrink-0 border rounded-full border-black w-9 h-9  flex justify-center items-center shadow-[2px_2px_0_#000] group-hover:bg-lime-300 transition">
                    <Image src={assets.send_icon} alt="" className="w-4" />
                  </div>
                </div>
              </div>
            </a>

            {project.stack && (
              <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="text-xs font-Ovo border border-gray-400 rounded-full px-3 py-1 dark:border-white/50"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}

            <div className="flex gap-4 text-sm font-Ovo">
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-70"
              >
                Live demo
              </a>
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:opacity-70"
                >
                  Source code
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Work;
