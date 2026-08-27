import { ContactCta } from "@/components/home/ContactCta";
import { EducationResearchPreview } from "@/components/home/EducationResearchPreview";
import { ExperiencePreview } from "@/components/home/ExperiencePreview";
import { Hero } from "@/components/home/Hero";
import { SelectedWork } from "@/components/home/SelectedWork";
import { TechnicalFocus } from "@/components/home/TechnicalFocus";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <ExperiencePreview />
      <TechnicalFocus />
      <EducationResearchPreview />
      <ContactCta />
    </>
  );
}
