import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

/** Small pill for a single technology/stack tag. */
export function Badge({ children, className = "" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-border px-2.5 py-1 font-mono text-xs uppercase tracking-wide text-muted ${className}`}
    >
      {children}
    </span>
  );
}
