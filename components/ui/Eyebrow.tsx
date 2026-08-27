import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  className?: string;
};

/** Small uppercase monospace label used for technical metadata (dates, tech stacks, indices). */
export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p
      className={`font-mono text-xs uppercase tracking-widest text-muted ${className}`}
    >
      {children}
    </p>
  );
}
