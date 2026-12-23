import Image from "next/image";
import { assets, infoList, toolsData } from "@/assets/assets";

const About = () => (
  <section
    id="about"
    className="section grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20"
  >
    <Image
      src={assets.user_image}
      alt="Mohanad Hisham"
      sizes="(min-width: 1024px) 33vw, 100vw"
      className="aspect-[4/5] w-full max-w-sm rounded-frame object-cover object-[35%_0%] lg:max-w-none"
    />
    <div>
      <h2 className="heading">About</h2>
      <div className="mt-6 max-w-2xl space-y-4 text-lg text-muted">
        <p>
          I&apos;m a full-stack developer in Cairo with a computer science
          degree from Ain Shams University. I build web apps end to end: the
          screens people use, the server routes behind them and the rules that
          keep their data private.
        </p>
        <p>
          I&apos;m looking for a full-stack role. Every
          project on this page is live and its code is public, so you can judge
          the work yourself.
        </p>
      </div>
      <dl className="mt-10 max-w-2xl border-t border-line">
        {infoList.map(({ title, description }) => (
          <div
            key={title}
            className="grid gap-1 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
          >
            <dt className="font-semibold">{title}</dt>
            <dd className="text-muted">{description}</dd>
          </div>
        ))}
        <div className="grid gap-3 border-b border-line py-4 sm:grid-cols-[9rem_1fr] sm:items-center sm:gap-6">
          <dt className="font-semibold">Tools I use</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {toolsData.map(({ name, icon }) => (
                <li
                  key={name}
                  className="flex h-11 w-11 items-center justify-center rounded-btn bg-white"
                >
                  <Image src={icon} alt={name} title={name} className="w-6" />
                </li>
              ))}
            </ul>
          </dd>
        </div>
      </dl>
    </div>
  </section>
);

export default About;
