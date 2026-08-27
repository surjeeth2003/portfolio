import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Workstream } from "@/content/experience";

type WorkstreamSectionProps = {
  workstream: Workstream;
};

/** Full workstream write-up used on the dedicated Experience page. */
export function WorkstreamSection({ workstream }: WorkstreamSectionProps) {
  return (
    <Section>
      <SectionHeading
        eyebrow={`${workstream.index} / ${workstream.area}`}
        title={workstream.title}
      />
      <p className="mt-4 max-w-2xl text-base text-muted">
        {workstream.summary}
      </p>
      {workstream.outcome ? (
        <div className="mt-6">
          <Eyebrow>Verified Outcome</Eyebrow>
          <p className="mt-2 text-lg font-semibold text-foreground">
            {workstream.outcome}
          </p>
        </div>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-2">
        {workstream.tech.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </Section>
  );
}
