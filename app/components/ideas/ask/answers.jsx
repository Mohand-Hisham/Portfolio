import Image from "next/image";
import { assets, workData } from "@/assets/assets";
import RequestFlow from "../../RequestFlow";
import { CV, groups, projects, tools } from "../facts";

const work = Object.fromEntries(workData.map((project) => [project.id, project]));

const Links = ({ id }) => (
  <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
    <a href={work[id].link} target="_blank" rel="noreferrer" className="btn btn-line">
      Open {work[id].title}
    </a>
    <a href={work[id].repo} target="_blank" rel="noreferrer" className="link">
      Source code
    </a>
  </p>
);

const Screen = ({ id }) => (
  <Image
    src={work[id].screen}
    alt={`${work[id].title}, the first page`}
    width={1440}
    height={900}
    sizes="(min-width: 1024px) 50vw, 100vw"
    className="mt-6 aspect-[2/1] w-full rounded-btn border border-line object-cover object-top"
  />
);

const Points = ({ items }) => (
  <ul className="mt-6">
    {items.map(([title, text]) => (
      <li key={title} className="grid gap-x-6 border-t border-line py-3 sm:grid-cols-[13rem_1fr] sm:py-3.5">
        <span className="font-semibold">{title}</span>
        <span className="text-muted">{text}</span>
      </li>
    ))}
  </ul>
);

/** One tool, for people who search for its name. */
export const ToolAnswer = ({ tool }) => (
  <>
    <p className="answer">{tool.proof}</p>
    {tool.used.length > 0 && (
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {tool.used.map((id) => (
          <li key={id}>
            <a href={`#${id}`} className="group block">
              <Image
                src={work[id].screen}
                alt=""
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 25vw, 100vw"
                className="aspect-[16/9] w-full rounded-btn border border-line object-cover object-top transition-colors group-hover:border-ink"
              />
              <span className="mt-2 block font-medium">{projects[id]}</span>
            </a>
          </li>
        ))}
      </ul>
    )}
  </>
);

const Tests = () => (
  <ul className="mt-8 grid gap-5">
    {[
      ["TrendLama", 69, "Search, prices, the bag, orders, stock and accounts"],
      ["AI Resume Analyzer", 68, "Scores, job links, exports and the security of the server"],
      ["Mavens Solution", 18, "The rules of the form, the email and what happens when sending fails"],
    ].map(([name, count, text]) => (
      <li key={name}>
        <p className="flex items-baseline justify-between gap-4 font-semibold">
          {name}
          <span className="text-2xl tabular-nums">{count}</span>
        </p>
        <span className="mt-2 flex flex-wrap gap-1" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} style={{ animationDelay: `${i * 9}ms` }} className="tested h-2.5 w-2.5 rounded-full bg-ink" />
          ))}
        </span>
        <p className="mt-2 text-sm text-muted">{text}</p>
      </li>
    ))}
  </ul>
);

const Score = () => (
  <div className="mt-8">
    <div className="grid grid-cols-[45fr_25fr_30fr] gap-1 text-sm font-semibold sm:text-base">
      {[
        ["Job match", 45, "bg-ink text-canvas"],
        ["Readable", 25, "bg-muted text-canvas"],
        ["Writing", 30, "border border-line"],
      ].map(([name, part, look]) => (
        <span key={name} className={`flex min-h-20 flex-col justify-between overflow-hidden rounded-btn p-2.5 sm:p-3 ${look}`}>
          {name}
          <span className="tabular-nums">{part}%</span>
        </span>
      ))}
    </div>
    <p className="mt-2 text-sm text-muted">How a CV gets its score. The AI only rates the writing and finds evidence.</p>
  </div>
);

export const questions = [
  {
    id: "who",
    ask: "Who are you?",
    words: "about name photo cairo egypt degree university english arabic language you where live",
    Answer: () => (
      <div className="grid gap-6 sm:grid-cols-[2fr_3fr] sm:gap-8">
        <Image
          src={assets.user_image}
          alt="Mohanad Hisham"
          sizes="(min-width: 1024px) 22vw, 60vw"
          className="aspect-[4/5] w-full max-w-[17rem] rounded-btn object-cover object-[35%_0%]"
        />
        <div>
          <p className="answer">I&apos;m Mohanad, a full-stack developer in Cairo, Egypt.</p>
          <p className="mt-4 text-muted lg:text-lg">
            I finished my BSc in Computer Science at Ain Shams University in 2025, and I have built and published four web
            apps. I speak Arabic, my first language, and excellent English.
          </p>
          <a href={CV} download className="btn btn-line mt-6">
            Download CV
          </a>
        </div>
      </div>
    ),
  },
  {
    id: "store",
    ask: "Can you build a store?",
    words: "shop ecommerce trendlama cart checkout payment orders sell products clothes",
    Answer: () => (
      <>
        <p className="answer">Yes. TrendLama has 230 products, with accounts, orders and live stock.</p>
        <Screen id="trendlama" />
        <p className="mt-5 text-muted lg:text-lg">
          Shoppers search, pick a size and check out as a guest or with an account. The payment is a demo, everything around
          it is real.
        </p>
        <Links id="trendlama" />
      </>
    ),
  },
  {
    id: "ai",
    ask: "Have you worked with AI?",
    words: "artificial intelligence llm model gpt resume cv analyzer groq score",
    Answer: () => (
      <>
        <p className="answer">Yes. AI Resume Analyzer compares a CV with a real job, and I don&apos;t let the AI decide alone.</p>
        <Score />
        <p className="mt-5 text-muted lg:text-lg">
          My code checks every quote against the CV and works out the score. The AI key stays on the server.
        </p>
        <Links id="resume" />
      </>
    ),
  },
  {
    id: "phone",
    ask: "Do your sites work on a phone?",
    words: "mobile responsive small screen tablet iphone android",
    Answer: () => (
      <>
        <p className="answer">Yes. These are the real sites, on a phone.</p>
        <ul className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-5">
          {["trendlama", "resume", "mavens"].map((id) => (
            <li key={id}>
              <a href={work[id].link} target="_blank" rel="noreferrer" className="group block">
                <Image
                  src={`/phone-${id}.webp`}
                  alt=""
                  width={520}
                  height={1067}
                  sizes="(min-width: 1024px) 18vw, 30vw"
                  className="w-full rounded-[12px] border border-line transition-colors group-hover:border-ink sm:rounded-[20px]"
                />
                <span className="mt-2 block text-sm font-medium leading-tight sm:text-base">{projects[id]}</span>
              </a>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "behind",
    ask: "What happens behind the page?",
    words: "backend server api database full stack request node architecture how it works",
    Answer: () => (
      <>
        <p className="answer">Most of the work. This is what a shopper in TrendLama sets off.</p>
        <div className="relative -mx-3 mt-8 h-[300px] sm:mx-0 overflow-hidden rounded-btn border border-line sm:h-[340px]">
          <RequestFlow flow={work.trendlama.flow} />
        </div>
        <p className="mt-5 text-muted lg:text-lg">
          The order and its stock are saved in one step, so two people can never buy the same last item.
        </p>
      </>
    ),
  },
  {
    id: "safe",
    ask: "How do you keep data safe?",
    words: "security secure password login auth privacy private key token hack",
    Answer: () => (
      <>
        <p className="answer">By never trusting the browser. Four examples from my projects.</p>
        <Points
          items={[
            ["Prices", "The browser sends only what was picked. The server looks up every price itself."],
            ["Passwords", "TrendLama never stores one, only a hash of it."],
            ["Saved CVs", "Rules in the database let people read their own CVs and nobody else's."],
            ["Secret keys", "The AI key and the email key stay on the server."],
          ]}
        />
      </>
    ),
  },
  {
    id: "tests",
    ask: "Do you test your work?",
    words: "testing vitest unit quality bugs",
    Answer: () => (
      <>
        <p className="answer">Yes, 155 automated tests in three projects. Every dot is one of them.</p>
        <Tests />
      </>
    ),
  },
  {
    id: "tools",
    ask: "Which tools do you use?",
    words: "skills stack technologies tech languages frameworks libraries",
    Answer: ({ onTool }) => (
      <>
        <p className="answer">These. Pick one to see where I used it.</p>
        <dl className="mt-6">
          {groups.map(({ id, name }) => (
            <div key={id} className="grid gap-x-6 gap-y-2 border-t border-line py-4 sm:grid-cols-[7rem_1fr]">
              <dt className="font-semibold sm:pt-2">{name}</dt>
              <dd className="flex flex-wrap gap-2">
                {tools
                  .filter(({ group }) => group === id)
                  .map((tool) => (
                    <button
                      key={tool.name}
                      type="button"
                      onClick={() => onTool(tool)}
                      className="h-10 rounded-btn border border-line px-3 font-medium transition-colors hover:border-ink"
                    >
                      {tool.name}
                    </button>
                  ))}
              </dd>
            </div>
          ))}
        </dl>
      </>
    ),
  },
  {
    id: "hire",
    ask: "Are you looking for work?",
    words: "hire hiring job available role position recruiter freelance contact remote salary interview",
    Answer: () => (
      <>
        <p className="answer">Yes. I&apos;m looking for a full-stack role.</p>
        <p className="mt-4 max-w-xl text-muted lg:text-lg">
          I like to work on the screens and on everything behind them. Tell me about yours, it takes four short answers.
        </p>
        <p className="mt-7 flex flex-wrap gap-3">
          <a href="#contact" className="btn btn-solid">
            Talk to me
          </a>
          <a href={CV} download className="btn btn-line">
            Download CV
          </a>
        </p>
      </>
    ),
  },
];
