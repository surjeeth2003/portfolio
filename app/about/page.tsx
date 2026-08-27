import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, research } from "@/content/education";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "About",
  description:
    "Computer Science graduate and backend-leaning full-stack engineer: professional summary, engineering focus, education, and research.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <Section divider={false}>
        <SectionHeading
          as="h1"
          eyebrow="About"
          title={siteConfig.name}
          description={`Computer Science graduate from ${education.institution}. Strongest areas are backend engineering with Java and Spring Boot, along with Python-based backend development using FastAPI and Django.`}
        />
      </Section>

      <Section>
        <SectionHeading title="Engineering Focus" />
        <p className="mt-4 max-w-2xl text-base text-muted">
          Beyond backend engineering, {siteConfig.name.split(" ")[0]} has
          worked across full-stack web development, applied machine
          learning, agentic AI and Retrieval-Augmented Generation,
          multi-agent orchestration, and data engineering with Databricks
          and Delta Lake, along with Docker-based cloud deployment. The
          portfolio favors practical engineering work and systems that move
          beyond simple prototypes.
        </p>
      </Section>

      <Section>
        <SectionHeading title="Technical Interests" />
        <p className="mt-4 max-w-2xl text-base text-muted">
          Particularly interested in agentic AI and Retrieval-Augmented
          Generation — and in the data engineering and backend discipline
          that make those systems reliable enough to run in production
          rather than only work in a demo.
        </p>
      </Section>

      <Section>
        <SectionHeading title="Education" />
        <div className="mt-6">
          <Eyebrow>{education.duration}</Eyebrow>
          <h3 className="mt-2 text-lg font-semibold text-foreground">
            {education.institution}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {education.degree} · {education.gpa}
          </p>
        </div>
        <div className="mt-8">
          <h3 className="text-sm font-semibold text-foreground">
            Relevant Coursework
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {education.coursework.map((course) => (
              <Badge key={course}>{course}</Badge>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Research" />
        <div className="mt-6">
          <Eyebrow>Publication</Eyebrow>
          <h3 className="mt-2 text-lg font-semibold text-foreground">
            {research.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{research.venue}</p>
          <p className="mt-4 max-w-2xl text-base text-muted">
            {research.summary}
          </p>
        </div>
      </Section>
    </>
  );
}
