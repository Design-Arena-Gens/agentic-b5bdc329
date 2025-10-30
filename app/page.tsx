import { ConceptShowcase } from "@/components/concept-showcase";
import { HeroSection } from "@/components/hero-section";
import { KnowledgeCheck } from "@/components/knowledge-check";
import { LearningTracks } from "@/components/learning-tracks";
import { ExperimentStudio } from "@/components/experiment-studio";
import { QubitExplorer } from "@/components/qubit-explorer";
import { ResourceHub } from "@/components/resource-hub";
import { Roadmap } from "@/components/roadmap";
import { SiteFooter } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <div className="noise-overlay" />
      <main>
        <HeroSection />
        <LearningTracks />
        <ConceptShowcase />
        <QubitExplorer />
        <ExperimentStudio />
        <Roadmap />
        <KnowledgeCheck />
        <ResourceHub />
      </main>
      <SiteFooter />
    </>
  );
}
