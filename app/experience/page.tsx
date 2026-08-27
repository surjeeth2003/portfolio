import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorkstreamSection } from "@/components/experience/WorkstreamSection";
import { experience } from "@/content/experience";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Experience",
  description: `${experience.role} at ${experience.company}. ${experience.overview}`,
  path: "/experience",
});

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
