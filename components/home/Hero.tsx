import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <Container className="flex flex-col-reverse gap-10 py-20 sm:py-28 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
      <div className="flex max-w-2xl flex-col gap-6">
        <Eyebrow>
          {siteConfig.name} — {siteConfig.role}
        </Eyebrow>
        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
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
      </div>
      <div className="flex shrink-0 justify-center lg:justify-end">
        <div className="relative h-52 w-52 sm:h-64 sm:w-64 lg:h-80 lg:w-80">
          <div
            aria-hidden="true"
            className="absolute -inset-6 rounded-full bg-accent/10 blur-3xl sm:-inset-8"
          />
          <div className="absolute inset-0 overflow-hidden rounded-full border border-border bg-border/40">
            <Image
              src="/images/profile.png"
              alt={`Portrait of ${siteConfig.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 20rem, (min-width: 640px) 16rem, 13rem"
              className="origin-top scale-105 object-cover drop-shadow-xl"
            />
          </div>
        </div>
      </div>
    </Container>
  );
}
