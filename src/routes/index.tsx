import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/wedding/Navbar";
import { HeroSection } from "@/components/wedding/HeroSection";
import { InvitationSection } from "@/components/wedding/InvitationSection";
import { CoupleSection } from "@/components/wedding/CoupleSection";
import { NikahDetailsSection } from "@/components/wedding/NikahDetailsSection";
import { WalimaSection } from "@/components/wedding/WalimaSection";
import { ScheduleSection } from "@/components/wedding/ScheduleSection";
import { QuranVerseSection } from "@/components/wedding/QuranVerseSection";
import { CountdownSection } from "@/components/wedding/CountdownSection";
import { VenueSection } from "@/components/wedding/VenueSection";
import { RSVPSection } from "@/components/wedding/RSVPSection";
import { FamilySection } from "@/components/wedding/FamilySection";
import { GuidelinesSection } from "@/components/wedding/GuidelinesSection";
import { ContactSection } from "@/components/wedding/ContactSection";
import { FooterSection } from "@/components/wedding/FooterSection";
import { BackToTop } from "@/components/wedding/BackToTop";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Ahmed & Aisha — Nikah Ceremony Invitation" },
      { name: "description", content: "You are cordially invited to the Nikah ceremony of Ahmed & Aisha. Join us in celebrating this blessed union." },
      { property: "og:title", content: "Ahmed & Aisha — Nikah Ceremony Invitation" },
      { property: "og:description", content: "You are cordially invited to the Nikah ceremony of Ahmed & Aisha." },
    ],
  }),
});

function Index() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <InvitationSection />
      <CoupleSection />
      <NikahDetailsSection />
      <WalimaSection />
      <ScheduleSection />
      <QuranVerseSection />
      <CountdownSection />
      <VenueSection />
      <RSVPSection />
      <FamilySection />
      <GuidelinesSection />
      <ContactSection />
      <FooterSection />
      <BackToTop />
    </>
  );
}
