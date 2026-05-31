import { Container } from "@/components/layout/Container";
import { services, servicesTagline } from "@/data/services";

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-24">
      <Container as="div" className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div className="flex flex-col gap-6">
          <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
            Services
          </h2>
          <ul className="flex flex-col gap-3">
            {services.map((service) => (
              <li
                key={service.slug}
                className="rounded-pill border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground"
              >
                {service.title}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-end">
          <p className="text-2xl leading-relaxed text-foreground md:text-3xl">
            {servicesTagline}
          </p>
        </div>
      </Container>
    </section>
  );
}
