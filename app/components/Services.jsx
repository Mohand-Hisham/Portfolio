import { serviceData } from "@/assets/assets";

const Services = () => (
  <section id="services" className="section bg-band">
    <h2 className="heading max-w-3xl">What I can build for you</h2>
    <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
      {serviceData.map(({ title, description }) => (
        <li key={title}>
          <h3 className="text-xl font-semibold leading-tight tracking-[-0.015em]">{title}</h3>
          <p className="mt-3 text-muted">{description}</p>
        </li>
      ))}
    </ul>
  </section>
);

export default Services;
