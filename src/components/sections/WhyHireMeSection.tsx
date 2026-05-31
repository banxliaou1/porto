import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { whyHireMeBio, whyHireMeStats } from "@/data/stats";
import { profile } from "@/data/profile";

export function WhyHireMeSection() {
  return (
    <section id="why-hire-me" className="py-16 md:py-24">
      <Container as="div">
        <div className="rounded-card-lg bg-foreground px-8 py-14 text-primary-foreground md:px-16 md:py-20">
          <div className="grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
            <div className="flex flex-col gap-6">
              <h2 className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
                Why Hire me?
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-primary-foreground/80 md:text-lg">
                {whyHireMeBio}
              </p>
              <div>
                <Button
                  href={`mailto:${profile.email}`}
                  variant="accent"
                  size="lg"
                  withArrow
                >
                  Hire me
                </Button>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-6">
              {whyHireMeStats.map((stat, idx) => (
                <div
                  key={`${stat.label}-${idx}`}
                  className="rounded-card border border-primary-foreground/10 bg-primary-foreground/5 p-6 backdrop-blur"
                >
                  <dt className="font-display text-5xl font-semibold leading-none md:text-6xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-3 text-sm text-primary-foreground/70">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
