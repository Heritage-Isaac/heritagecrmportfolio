import { createFileRoute } from "@tanstack/react-router";
import heroImage from "@/assets/official-image.png";
import resumePdf from "@/assets/Heritage_Isaac_Customer_Service_CV.pdf";
import { AvailabilitySection } from "@/components/portfolio/AvailabilitySection";
import { ContactFooter } from "@/components/portfolio/ContactFooter";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { MarqueeBanner } from "@/components/portfolio/MarqueeBanner";
import { Navbar } from "@/components/portfolio/Navbar";
import { ServicesSection } from "@/components/portfolio/ServicesSection";
import { ToolkitSection } from "@/components/portfolio/ToolkitSection";
import { ToolsSection } from "@/components/portfolio/ToolsSection";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Heritage Isaac — Customer Service & Technical Support Lead" },
      {
        name: "description",
        content:
          "Heritage Isaac is a Customer Service and Technical Support professional with 3+ years of experience resolving payment discrepancies, eCampus portal escalations, and gateway issues across fintech and edtech.",
      },
      {
        property: "og:title",
        content: "Heritage Isaac — Customer Service & Technical Support Lead",
      },
      {
        property: "og:description",
        content:
          "3+ years resolving failed transactions, payment discrepancies, portal complaints, and technical escalations across fintech, digital payments, and educational technology.",
      },
      {
        property: "og:image",
        content: "https://heritage-crm-portfolio.vercel.app/og-image.png",
      },
      {
        name: "twitter:title",
        content: "Heritage Isaac — Customer Service & Technical Support Lead",
      },
      {
        name: "twitter:description",
        content:
          "3+ years resolving failed transactions, payment discrepancies, portal complaints, and technical escalations across fintech and edtech.",
      },
    ],
    links: [{ rel: "canonical", href: "https://heritage-crm-portfolio.vercel.app/" }],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar resumeUrl={resumePdf} />
      <main>
        <HeroSection portraitUrl={heroImage} />
        <MarqueeBanner />
        <ServicesSection />
        <ExperienceSection resumeUrl={resumePdf} />
        <ToolkitSection />
        <ToolsSection />
        <AvailabilitySection />
        <ContactFooter />
      </main>
    </div>
  );
}
