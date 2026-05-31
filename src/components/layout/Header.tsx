import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "./Container";
import { profile } from "@/data/profile";
import { headerNav, headerChips } from "@/data/nav";
import { cn } from "@/lib/utils";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur">
      <Container as="div" className="flex h-20 items-center justify-between gap-6">
        <Link
          href="#home"
          className="font-display text-2xl font-bold tracking-tight"
          aria-label={`${profile.brand} — ${profile.name}`}
        >
          {profile.brand}
        </Link>

        <nav className="hidden items-center gap-1 rounded-pill border border-border bg-surface px-2 py-1.5 md:flex">
          {headerNav.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex items-center gap-1 rounded-pill px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-muted",
                idx === 0 && "bg-foreground text-primary-foreground hover:bg-foreground"
              )}
            >
              {item.label}
              {item.label === "Project" ? (
                <ArrowUpRight className="size-3.5" aria-hidden />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {headerChips.map((chip) => (
            <span
              key={chip}
              className="rounded-pill border border-border bg-surface px-4 py-2 text-xs font-medium text-foreground-muted"
            >
              {chip}
            </span>
          ))}
        </div>
      </Container>
    </header>
  );
}
