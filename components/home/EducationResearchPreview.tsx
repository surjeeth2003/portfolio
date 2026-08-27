import { Section } from "@/components/layout/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, research } from "@/content/education";

export function EducationResearchPreview() {
  return (
    <Section id="education">
      <SectionHeading eyebrow="Education & Research" title="Background" />
      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        <div>
          <Eyebrow>{education.duration}</Eyebrow>
          <h3 className="mt-2 text-lg font-semibold text-foreground">
            {education.institution}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {education.degree} · {education.gpa}
          </p>
        </div>
        <div>
          <Eyebrow>Publication</Eyebrow>
          <h3 className="mt-2 text-lg font-semibold text-foreground">
            {research.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{research.venue}</p>
          <p className="mt-2 text-sm text-muted">{research.summary}</p>
        </div>
      </div>
    </Section>
  );
}
