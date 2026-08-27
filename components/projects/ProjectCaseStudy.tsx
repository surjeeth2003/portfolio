import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import type { Project } from "@/content/projects";
import { ProjectWorkflow } from "./ProjectWorkflow";

type ProjectCaseStudyProps = {
  project: Project;
};

export function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  return (
    <>
      <Section divider={false}>
        <p className="mb-6">
          <TextLink href="/projects">← All projects</TextLink>
        </p>
        <SectionHeading
          as="h1"
          eyebrow={project.flagship ? "Flagship project" : "Project"}
          title={project.name}
          description={project.overview}
        />
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading title="Problem" />
        <p className="mt-4 max-w-2xl text-base text-muted">{project.problem}</p>
      </Section>

      {project.workflow ? (
        <Section>
          <SectionHeading title="Engineering Workflow" />
          <div className="mt-6">
            <ProjectWorkflow steps={project.workflow} />
          </div>
        </Section>
      ) : null}

      {project.sections.map((section) => (
        <Section key={section.heading}>
          <SectionHeading title={section.heading} />
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-2xl text-base text-muted">
              {paragraph}
            </p>
          ))}
          {section.bullets ? (
            <ul className="mt-4 flex max-w-2xl flex-col gap-2 text-base text-muted">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span aria-hidden="true" className="text-accent">
                    —
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </Section>
      ))}

      {project.result ? (
        <Section>
          <SectionHeading title="Verified Result" />
          <p className="mt-4 text-2xl font-semibold text-foreground">
            {project.result}
          </p>
        </Section>
      ) : null}

      {project.assetsNote ? (
        <Section>
          <Eyebrow>Assets</Eyebrow>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            {project.assetsNote}
          </p>
        </Section>
      ) : null}
    </>
  );
}
