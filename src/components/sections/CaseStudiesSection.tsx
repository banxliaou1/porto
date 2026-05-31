import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { caseStudiesIntro, projects } from "@/data/projects";

export function CaseStudiesSection() {
  const featured = projects.filter((p) => p.featured);

  return (
    <section id="case-studies" className="py-16 md:py-24">
      <Container as="div" className="flex flex-col gap-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-2xl font-display text-4xl font-semibold tracking-tight md:text-5xl">
            {caseStudiesIntro.heading}
          </h2>
          <Button href="#case-studies" variant="ghost" size="md" withArrow>
            See All
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {featured.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-card-lg border border-border bg-surface"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                <Image
                  src={project.cover}
                  alt={`${project.title} case study cover`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col gap-3 p-6 md:p-8">
                <span className="text-xs font-medium uppercase tracking-wide text-foreground-subtle">
                  {project.category}
                </span>
                <h3 className="font-display text-3xl font-semibold tracking-tight">
                  {project.title}
                </h3>
                <p className="text-sm leading-relaxed text-foreground-muted">
                  {project.summary}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-4 rounded-card-lg border border-border bg-surface p-8 text-center md:p-12">
          <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            {caseStudiesIntro.excellenceTitle}
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-foreground-muted">
            {caseStudiesIntro.excellenceCopy}
          </p>
        </div>
      </Container>
    </section>
  );
}
