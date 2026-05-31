import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { heroStat } from "@/data/stats";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <Container as="div" className="grid gap-12 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="flex flex-col justify-center gap-8">
          <span className="font-display text-base font-medium text-foreground-muted">
            {profile.greeting}
          </span>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
            I&apos;m {profile.shortName},<br />
            {profile.title}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-foreground-muted md:text-lg">
            {profile.bio}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Button href="#case-studies" variant="primary" size="lg" withArrow>
              Portfolio
            </Button>
            <Button href={`mailto:${profile.email}`} variant="secondary" size="lg">
              Hire me
            </Button>
          </div>
        </div>

        <div className="relative flex items-center justify-center lg:justify-end">
          <div className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-card-lg bg-surface-muted">
            <Image
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 480px"
              className="object-cover"
            />
            <div className="absolute right-5 top-5 flex flex-col items-end rounded-card bg-foreground px-5 py-4 text-primary-foreground shadow-card">
              <span className="font-display text-3xl font-semibold leading-none">
                {heroStat.value}
              </span>
              <span className="mt-1 text-xs uppercase tracking-wide text-primary-foreground/70">
                {heroStat.label}
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
