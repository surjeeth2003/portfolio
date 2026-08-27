import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "Projects",
  description:
    "Independent projects: applied machine learning and production-oriented, AI-integrated engineering.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <Section divider={false}>
      <SectionHeading
        as="h1"
        eyebrow="Projects"
        title="Independent work"
        description="Two projects built end-to-end outside of coursework and internship work."
      />
      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
