import ProcedimentosHero from "@/components/sections/procedimentos/hero";
import ProcedimentosAbout from "@/components/sections/procedimentos/about";
import ProcedimentosResultados from "@/components/sections/procedimentos/resultados";
import ProcedimentosFeedbacks from "@/components/sections/procedimentos/feedbacks";
import ProcedimentosCTA from "@/components/sections/procedimentos/cta-section";
import Footer from "@/components/layout/footer";

export default function ProcedimentosPage() {
  return (
    <main>
      <ProcedimentosHero />
      <ProcedimentosAbout />
      <ProcedimentosResultados />
      <ProcedimentosFeedbacks />
      <ProcedimentosCTA />
      <Footer variant="procedimentos" />
    </main>
  );
}
