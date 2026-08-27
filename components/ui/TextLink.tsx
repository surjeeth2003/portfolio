import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type TextLinkProps = {
  href: string;
  external?: boolean;
  className?: string;
  children: ReactNode;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className" | "children">;

const baseClasses =
  "focus-ring rounded-sm text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent motion-reduce:transition-none";

/** Inline text link for use within prose/body copy. */
export function TextLink({
  href,
  external = false,
  className = "",
  children,
  ...anchorProps
}: TextLinkProps) {
  const classes = `${baseClasses} ${className}`;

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
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...anchorProps}>
      {children}
    </Link>
  );
}
