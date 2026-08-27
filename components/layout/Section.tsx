import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Hairline divider above the section. Off for a page's first section. */
  divider?: boolean;
};

/** Section wrapper: consistent vertical rhythm, an optional hairline divider above, and a subtle scroll-reveal. */
export function Section({
  children,
  id,
  className = "",
  divider = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${divider ? "border-t border-border" : ""} py-16 sm:py-24 ${className}`}
    >
      <Container>
        <Reveal>{children}</Reveal>
      </Container>
    </section>
  );
}
