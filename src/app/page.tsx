import { CraftSection } from "@/components/sections/CraftSection";
import { FooterContact } from "@/components/sections/FooterContact";
import { Hero } from "@/components/sections/Hero";
import { SelectedWork } from "@/components/sections/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <CraftSection />
      <FooterContact />
    </>
  );
}
