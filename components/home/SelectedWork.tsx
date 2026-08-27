import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { projects } from "@/content/projects";

export function SelectedWork() {
  return (
    <Section id="work">
      <SectionHeading
        eyebrow="Selected Work"
        title="Independent projects"
        description="Two projects built end-to-end outside of coursework and internship work."
      />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <TextLink href="/projects">View all projects</TextLink>
      </p>
    </Section>
  );
}
