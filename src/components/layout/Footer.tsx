import Link from "next/link";
import { Container } from "./Container";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { footerNav } from "@/data/nav";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <Container as="div" className="py-16 md:py-24">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-6">
            <p className="font-display text-4xl font-semibold tracking-tight md:text-5xl">
              Lets Connect
            </p>
          </div>
          <Button href={`mailto:${profile.email}`} variant="primary" size="lg" withArrow>
            Hire me
          </Button>
        </div>

        <div className="mt-16 grid gap-12 border-t border-border pt-12 md:grid-cols-[2fr_1fr_1fr]">
          <div className="flex flex-col gap-4">
            <span className="font-display text-2xl font-bold tracking-tight">
              {profile.brand}
            </span>
            <p className="max-w-md text-sm text-foreground-muted">
              {profile.bio}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-foreground">Navigation</p>
            <ul className="flex flex-col gap-2 text-sm text-foreground-muted">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <p className="text-sm font-semibold text-foreground">Contact</p>
            <ul className="flex flex-col gap-2 text-sm text-foreground-muted">
              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="transition-colors hover:text-foreground"
                >
                  {profile.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="transition-colors hover:text-foreground"
                >
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 text-xs text-foreground-subtle md:flex-row md:items-center md:justify-between">
          <p>
            © Copyright {new Date().getFullYear()} {profile.name}. All Rights Reserved.
          </p>
          <p className="font-display tracking-tight">{profile.brand}</p>
        </div>
      </Container>
    </footer>
  );
}
