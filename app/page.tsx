import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <Container className="flex flex-1 flex-col justify-center gap-12 py-20">
      <SectionHeading
        as="h1"
        eyebrow="Portfolio — V1 in progress"
        title={siteConfig.name}
        description={`${siteConfig.role}. The design system foundation is in place; page content ships in the next milestones.`}
      />

      <div className="flex flex-wrap gap-4">
        <Button href="/projects">View Projects</Button>
        <Button href="/resume" variant="secondary">
          View Resume
        </Button>
      </div>

      <Card className="max-w-md">
        <p className="text-sm text-muted">
          Navigation, buttons, links, cards, and typography are wired up and
          verified. Core areas of engineering focus:
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge>Java</Badge>
          <Badge>Spring Boot</Badge>
          <Badge>Python</Badge>
          <Badge>React</Badge>
        </div>
      </Card>
    </Container>
  );
}
