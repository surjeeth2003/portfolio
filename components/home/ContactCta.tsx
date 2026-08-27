import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ResumeDownloadButton } from "@/components/ui/ResumeDownloadButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmailIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { socialLinks } from "@/lib/site-config";

export function ContactCta() {
  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Get in touch"
        title="Interested in working together?"
        description="Reach out directly, or take a look at the resume."
      />
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button href={`mailto:${socialLinks.email}`} variant="secondary">
          <EmailIcon />
          Email
        </Button>
        <Button href={socialLinks.linkedin} external variant="secondary">
          <LinkedInIcon />
          LinkedIn
        </Button>
        <Button href={socialLinks.github} external variant="secondary">
          <GitHubIcon />
          GitHub
        </Button>
        <ResumeDownloadButton />
      </div>
    </Section>
  );
}
