import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { experience } from "@/content/experience";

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
            <Card className="flex h-full flex-col gap-2">
              <Eyebrow>
                {workstream.index} / {workstream.area}
              </Eyebrow>
              <h3 className="text-lg font-semibold text-foreground">
                {workstream.title}
              </h3>
              <p className="text-sm text-muted">{workstream.summary}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {workstream.tech.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Card>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <TextLink href="/experience">View full experience</TextLink>
      </p>
    </Section>
  );
}
