import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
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
            <Card className="flex h-full flex-col gap-4">
              {project.flagship ? <Eyebrow>Flagship project</Eyebrow> : null}
              <h3 className="text-xl font-semibold text-foreground">
                <Link
                  href={`/projects/${project.slug}`}
                  className="focus-ring rounded-sm"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="text-sm text-muted">{project.summary}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {project.highlightTech.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Card>
          </li>
        ))}
      </ul>
      <p className="mt-8">
        <TextLink href="/projects">View all projects</TextLink>
      </p>
    </Section>
  );
}
