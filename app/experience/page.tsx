import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkstreamSection } from "@/components/experience/WorkstreamSection";
import { experience } from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience — Surjeeth R",
  description: `${experience.role} at ${experience.company}. ${experience.overview}`,
};

export default function ExperiencePage() {
  return (
    <>
      <Section divider={false}>
        <SectionHeading
          as="h1"
          eyebrow={`${experience.role} · ${experience.location} · ${experience.duration}`}
          title={experience.company}
          description={experience.overview}
        />
      </Section>

      {experience.workstreams.map((workstream) => (
        <WorkstreamSection key={workstream.index} workstream={workstream} />
      ))}
    </>
  );
}
