import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

// TODO: add direct email/LinkedIn/GitHub actions once the contact values in
// context/portfolio-content.md are confirmed (currently marked TODO there).
export function ContactCta() {
  return (
    <Section id="contact">
      <SectionHeading
        eyebrow="Get in touch"
        title="Interested in working together?"
        description="The best way to reach me is through the details on my resume."
      />
      <div className="mt-8 flex flex-wrap gap-4">
        <Button href="/resume">View Resume</Button>
        <Button href="/projects" variant="secondary">
          See the work first
        </Button>
      </div>
    </Section>
  );
}
