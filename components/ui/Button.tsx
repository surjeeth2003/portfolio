import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary";

type ButtonProps = {
  href: string;
  variant?: Variant;
  external?: boolean;
  /** Same-origin file download (e.g. the resume PDF) — renders a plain anchor, not a routed Link. */
  download?: boolean | string;
  className?: string;
  children: ReactNode;
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "children" | "download"
>;

const variantStyles: Record<Variant, string> = {
  primary: "bg-foreground text-background hover:bg-accent",
  secondary:
    "border border-border text-foreground hover:border-accent hover:text-accent",
};

/** CTA-style button, rendered as a link. Use TextLink for inline prose links. */
export function Button({
  href,
  variant = "primary",
  external = false,
  download,
  className = "",
  children,
  ...anchorProps
}: ButtonProps) {
  const classes = `focus-ring inline-flex items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-sm font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 ${variantStyles[variant]} ${className}`;

  if (download) {
    return (
      <a href={href} download={download} className={classes} {...anchorProps}>
        {children}
      </a>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...anchorProps}>
      {children}
    </Link>
  );
}
