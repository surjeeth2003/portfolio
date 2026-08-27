import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
};

/** Compact project preview used on the homepage and the projects index. */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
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
  );
}
