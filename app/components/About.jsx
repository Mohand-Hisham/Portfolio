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
      className="w-full max-w-sm rounded-frame lg:max-w-none"
    />
    <div>
      <h2 className="heading">About me</h2>
      <p className="mt-6 max-w-2xl text-lg text-muted">
        A passionate and highly motivated Full-Stack Developer specializing in
        React.js, Next.js, Node.js, and modern JavaScript. With a strong
        foundation in HTML5, CSS3, and responsive design, I thrive on turning
        ideas into pixel-perfect, user-friendly applications. I may be new to
        the professional field, but my personal projects demonstrate a
        commitment to clean code, state management with Redux, and continuous
        learning. Eager to contribute my skills and grow with a dynamic team.
      </p>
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
                  className="flex h-11 w-11 items-center justify-center rounded-btn bg-white ring-1 ring-line"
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
