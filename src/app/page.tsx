import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedLegends } from "@/components/home/FeaturedLegends";
import { Manifesto, EraRail, ClosingCTA } from "@/components/home/HomeSections";
import { TrainingDNA } from "@/components/home/TrainingDNA";
import { ProgramsPreview } from "@/components/home/ProgramsPreview";
import { PlateFeature } from "@/components/home/PlateFeature";
import { Marquee } from "@/components/ui/Marquee";
import { athletes } from "@/data/athletes";

export const metadata: Metadata = {
  title: "The Archive of Strength",
  description:
    "An editorial archive of bodybuilding's defining physiques, training methods, and eras. 21 legends, 31 programs, 48 exercises, and 6 eras — sourced and labelled.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const names = athletes.map((athlete) => athlete.name);
  return (
    <>
      <HeroSection />
      <Marquee
        items={["Documented history", ...names, "Reconstructed methods", "No stock photography", "Sources included"]}
        ariaLabel="Archive themes and featured legends"
      />
      <Manifesto />
      <FeaturedLegends />
      <EraRail />
      <TrainingDNA />
      <ProgramsPreview />
      <PlateFeature />
      <ClosingCTA />
    </>
  );
}
