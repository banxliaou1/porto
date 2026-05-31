import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-primary-foreground hover:bg-foreground-muted",
        secondary:
          "bg-transparent text-foreground border border-border-strong hover:bg-foreground hover:text-primary-foreground",
        accent:
          "bg-accent text-accent-foreground hover:brightness-95",
        ghost:
          "bg-transparent text-foreground hover:bg-surface-muted",
      },
      size: {
        sm: "h-10 px-4 text-sm rounded-pill",
        md: "h-12 px-6 text-sm rounded-pill",
        lg: "h-14 px-8 text-base rounded-pill",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type ButtonBaseProps = VariantProps<typeof buttonStyles> & {
  className?: string;
  withArrow?: boolean;
  children: React.ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps & {
  href: string;
  external?: boolean;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  const { variant, size, className, withArrow, children } = props;
  const classes = cn(buttonStyles({ variant, size }), className);

  if ("href" in props && props.href) {
    const { href, external } = props;
    if (external || href.startsWith("http")) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={classes}
        >
          {children}
          {withArrow ? <ArrowUpRight className="size-4" aria-hidden /> : null}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
        {withArrow ? <ArrowUpRight className="size-4" aria-hidden /> : null}
      </Link>
    );
  }

  const { onClick, type, disabled, "aria-label": ariaLabel } = props as ButtonAsButton;
  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
      {withArrow ? <ArrowUpRight className="size-4" aria-hidden /> : null}
    </button>
  );
}
