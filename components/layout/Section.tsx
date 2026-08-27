import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
};

/** Homepage section wrapper: consistent vertical rhythm plus a hairline divider above. */
export function Section({ children, id, className = "" }: SectionProps) {
  return (
    <section id={id} className={`border-t border-border py-16 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}
