import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { AuthorityPillars } from "@/components/site/AuthorityPillars";
import { BoxGallery } from "@/components/site/BoxGallery";
import { OfficialVsFunctional } from "@/components/site/OfficialVsFunctional";
import { Programs } from "@/components/site/Programs";
import { FaqGeo } from "@/components/site/FaqGeo";
import { ContactFooter } from "@/components/site/ContactFooter";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <AuthorityPillars />
        <BoxGallery />
        <OfficialVsFunctional />
        <Programs />
        <FaqGeo />
      </main>
      <ContactFooter />
    </div>
  );
}
