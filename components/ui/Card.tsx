import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

/** Bordered container for project/experience entries. No shadow or heavy radius by design. */
export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-sm border border-border bg-background p-6 transition-colors motion-reduce:transition-none hover:border-accent ${className}`}
    >
      {children}
    </div>
  );
}
