import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

/** Bordered container for project/experience entries. No shadow or heavy radius by design. */
export function Card({ children, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-sm border border-border bg-background p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className}`}
    >
      {children}
    </div>
  );
}
