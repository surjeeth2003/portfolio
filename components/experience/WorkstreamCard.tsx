import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { Workstream } from "@/content/experience";

type WorkstreamCardProps = {
  workstream: Workstream;
};

/** Compact workstream preview used on the homepage. */
export function WorkstreamCard({ workstream }: WorkstreamCardProps) {
  return (
    <Card className="flex h-full flex-col gap-2">
      <Eyebrow>
        {workstream.index} / {workstream.area}
      </Eyebrow>
      <h3 className="text-lg font-semibold text-foreground">
        {workstream.title}
      </h3>
      <p className="text-sm text-muted">{workstream.summary}</p>
      {workstream.outcome ? (
        <p className="text-sm font-medium text-foreground">
          {workstream.outcome}
        </p>
      ) : null}
      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {workstream.tech.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </Card>
  );
}
