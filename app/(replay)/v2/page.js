import Image from "next/image";
import { assets, infoList, serviceData, workData } from "@/assets/assets";
import ContactForm from "./ContactForm";
import Player from "./Player";
import { steps } from "./steps";

const data = JSON.stringify(
  workData.map(({ title, description, stack, link }) => ({ title, description, stack, link })),
  null,
  2,
);

const HTML = `<main>
  <h1>I build web apps from the first request…</h1>
  <p>Mohanad Hisham, full-stack developer…</p>
  <a href="#work">See my work</a>`;

const snippets = steps.map(({ phase, css }) =>
  phase === "Data" ? "import { workData } from \"@/assets/assets\";" : css || HTML,
);

const External = (props) => <a target="_blank" rel="noopener noreferrer" {...props} />;

// Runs before the first paint, so the finished page doesn't flash before the
// replay. Without JavaScript the page simply stays finished.
const START = `if (!location.hash && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelector(".stage").dataset.step = 0;
  document.querySelectorAll("style[data-at]").forEach((s) => (s.media = "not all"));
}`;

export default function Replay() {
  return (
    <div className="stage" data-step={steps.length - 1} suppressHydrationWarning>
      {steps.map(({ css }, at) =>
        css ? (
          <style
            key={at}
            data-at={at}
            media="all"
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: css }}
          />
        ) : null,
      )}

      <script dangerouslySetInnerHTML={{ __html: START }} />

      <pre className="data" aria-hidden="true">{data}</pre>

      <div className="page">
        <header>
          <a className="home" href="#top">Mohanad Hisham</a>
          <nav aria-label="Main">
            <ul>
              <li><a href="#work">Work</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </header>

        <main>
          <section className="hero" id="top">
            <h1>I build web apps from the first request to the last pixel.</h1>
            <p className="intro">
              Mohanad Hisham, full-stack developer in Cairo, working in React,
              Next.js and TypeScript.
            </p>
            <div className="actions">
              <a className="button" href="#work">See my work</a>{" "}
              <a className="button quiet" href="/Mohanad-Hisham-CV.pdf" download>Download CV</a>
            </div>
          </section>

          <section className="work" id="work">
            <h2>Four projects, all live</h2>
            {workData.map((project, index) => (
              <article className="project" key={project.title}>
                <Image
                  src={project.bgImage}
                  alt={`${project.title} home page`}
                  width={1200}
                  height={900}
                  sizes="(min-width: 900px) 55vw, 100vw"
                  priority={index === 0}
                />
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <p>{project.decision}</p>
                  <ul className="flow" aria-label="How it works">
                    {project.flow.paths.map(([middle, end]) => (
                      <li key={middle[0]}>
                        <b>{middle[0]}</b> {middle[1]}. <b>{end[0]}</b> {end[1]}.
                      </li>
                    ))}
                  </ul>
                  <p className="links">
                    <External href={project.link}>Live demo</External>{" "}
                    <External href={project.repo}>Source code</External>
                  </p>
                </div>
              </article>
            ))}
          </section>

          <section className="about" id="about">
            <Image
              src={assets.user_image}
              alt="Mohanad Hisham"
              sizes="(min-width: 900px) 420px, 100vw"
            />
            <div>
              <h2>About</h2>
              <p>
                I&apos;m a full-stack developer in Cairo with a computer science
                degree from Ain Shams University. I build web apps end to end:
                the screens people use, the server routes behind them and the
                rules that keep their data private.
              </p>
              <p>
                I&apos;m looking for a full-stack role. Every project on this
                page is live and its code is public, so you can judge the work
                yourself.
              </p>
              <dl>
                {infoList.map(({ title, description }) => (
                  <div key={title}>
                    <dt>{title}</dt>
                    <dd>{description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="services" id="services">
            <h2>What I can build for you</h2>
            <ul>
              {serviceData.map(({ title, description }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="contact" id="contact">
            <div>
              <h2>Hiring, or have a project in mind?</h2>
              <p>
                Tell me what you&apos;re working on and what you need. The form
                goes straight to my inbox, or you can email me.
              </p>
              <p><a href="mailto:mohandhisham4@gmail.com">mohandhisham4@gmail.com</a></p>
            </div>
            <ContactForm />
          </section>
        </main>

        <footer>
          <span>© 2026 Mohanad Hisham</span>{" "}
          <External href="https://github.com/Mohand-Hisham">GitHub</External>{" "}
          <External href="https://www.linkedin.com/in/mohand-hisham/">LinkedIn</External>
        </footer>
      </div>

      <Player snippets={snippets} />
    </div>
  );
}
