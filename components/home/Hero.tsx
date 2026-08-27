import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <Container className="flex flex-col gap-6 py-20 sm:py-28">
      <Eyebrow>
        {siteConfig.name} — {siteConfig.role}
      </Eyebrow>
      <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        Backend systems, AI-integrated applications, and production-oriented
        software.
      </h1>
      <p className="max-w-2xl text-lg text-muted">
        Computer Science graduate from Amrita Vishwa Vidyapeetham with
        hands-on experience across Java and Spring Boot backend systems,
        Python-based APIs, agentic AI and RAG pipelines, and data engineering
        with Databricks and Delta Lake.
      </p>
      <div className="flex flex-wrap gap-4 pt-2">
        <Button href="/projects">View Projects</Button>
        <ResumeDownloadButton variant="secondary" />
        <Button href="#contact" variant="secondary">
          Contact
        </Button>
      </div>
    </Container>
  );
}
