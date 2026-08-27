import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { WorkstreamCard } from "@/components/experience/WorkstreamCard";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { education, research } from "@/content/education";
import { experience } from "@/content/experience";
import { projects } from "@/content/projects";
import { skillGroups } from "@/content/skills";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-config";

export const metadata = buildMetadata({
  title: "Resume",
  description: `${siteConfig.role} — resume summary covering experience, projects, skills, and education.`,
  path: "/resume",
});

export default function ResumePage() {
  return (
    <>
      <Section divider={false}>
        <SectionHeading
          as="h1"
          eyebrow={`${siteConfig.role} · ${siteConfig.location}`}
          title={siteConfig.name}
          description="Computer Science graduate building backend systems, AI-integrated applications, and production-oriented software."
        />
        <p className="mt-6 max-w-2xl text-sm text-muted">
          A downloadable PDF version of this resume will be added soon. In
          the meantime, this page reflects the same information. For
          contact details, see the{" "}
          <TextLink href="/#contact">Contact section</TextLink> on the
          homepage.
        </p>
      </Section>

      <Section>
        <SectionHeading title="Experience" />
        <p className="mt-2 text-sm text-muted">
          {experience.company} · {experience.role} · {experience.duration}
        </p>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {experience.workstreams.map((workstream) => (
            <li key={workstream.index}>
              <WorkstreamCard workstream={workstream} />
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading title="Independent Projects" />
        <ul className="mt-6 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading title="Skills" />
        <div className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-foreground">
                {group.title}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading title="Education" />
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-foreground">
            {education.institution}
          </h3>
          <p className="mt-1 text-sm text-muted">
            {education.degree} · {education.duration} · {education.gpa}
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Research" />
        <div className="mt-6">
          <h3 className="text-lg font-semibold text-foreground">
            {research.title}
          </h3>
          <p className="mt-1 text-sm text-muted">{research.venue}</p>
        </div>
      </Section>
    </>
  );
}
