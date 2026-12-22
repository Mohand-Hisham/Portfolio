import { serviceData } from "@/assets/assets";

const Services = () => (
  <section id="services" className="section bg-band">
    <h2 className="heading">What I can do for you</h2>
    <p className="mt-4 max-w-xl text-lg text-muted">
      Full-stack developer passionate about building beautiful, responsive
      websites and the APIs behind them. Committed to clean code and modern web
      standards.
    </p>
    <ul className="mt-12 grid gap-x-16 md:grid-cols-2">
      {serviceData.map(({ title, description }) => (
        <li key={title} className="border-t border-line py-8">
          <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.01em] lg:text-3xl">
            {title}
          </h3>
          <p className="mt-2 max-w-md text-muted">{description}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Services;
