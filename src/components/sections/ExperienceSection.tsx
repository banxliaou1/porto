import { Container } from "@/components/layout/Container";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-24">
      <Container as="div" className="flex flex-col gap-12">
        <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
          My Work Experience
        </h2>
        <ul className="flex flex-col">
          {experience.map((item, idx) => (
            <li
              key={`${item.company}-${idx}`}
              className="grid gap-6 border-t border-border py-8 md:grid-cols-[1.2fr_1fr_1.5fr] md:items-start md:gap-10 md:py-10"
            >
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  {item.company}
                </h3>
                <p className="text-sm text-foreground-subtle">
                  {item.start} — {item.end}
                </p>
              </div>
              <p className="text-base font-medium text-foreground md:text-right">
                {item.role}
              </p>
              <p className="text-sm leading-relaxed text-foreground-muted md:text-base">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
