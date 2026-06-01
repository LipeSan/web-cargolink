import { CtaSection } from "@/components/landing/CtaSection";
import { DriverSection } from "@/components/landing/DriverSection";
import { HeroSection } from "@/components/landing/HeroSection";
import { LandingHeader } from "@/components/landing/LandingHeader";
import { ProfilesSection } from "@/components/landing/ProfilesSection";
import { StatsStrip } from "@/components/landing/StatsStrip";

export function LandingPage() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="relative">
        <LandingHeader />
        <HeroSection />
      </div>
      <StatsStrip />
      <ProfilesSection />
      <DriverSection />
      <CtaSection />
    </div>
  );
}

