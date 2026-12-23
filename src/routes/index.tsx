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
          "Portfolio of Heritage Isaac — Customer Service and Technical Support professional with 3+ years of experience across fintech, digital payments, and educational technology.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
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
