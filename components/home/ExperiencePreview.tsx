import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { experience } from "@/content/experience";
import { WorkstreamCard } from "@/components/experience/WorkstreamCard";

export function ExperiencePreview() {
  return (
    <Section id="experience">
      <SectionHeading
        eyebrow={`${experience.company} · ${experience.duration}`}
        title="Professional experience"
        description={experience.overview}
      />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {experience.workstreams.map((workstream) => (
          <li key={workstream.index}>
            <WorkstreamCard workstream={workstream} />
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <TextLink href="/experience">View full experience</TextLink>
      </p>
    </Section>
  );
}
