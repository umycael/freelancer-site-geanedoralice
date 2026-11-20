import CursosHero from "@/components/sections/cursos/hero";
import CursosAbout from "@/components/sections/cursos/about";
import CursosEspecializacoes from "@/components/sections/cursos/especializacoes";
import CursosDescubra from "@/components/sections/cursos/descubra";
import CursosCards from "@/components/sections/cursos/course-cards";
import CursosFeedbacks from "@/components/sections/cursos/feedbacks-alunas";
import CursosFAQ from "@/components/sections/cursos/faq";
import Footer from "@/components/layout/footer";

export default function CursosPage() {
  return (
    <main>
      <CursosHero />
      <CursosAbout />
      <CursosEspecializacoes />
      <CursosDescubra />
      <CursosCards />
      <CursosFeedbacks />
      <CursosFAQ />
      <Footer variant="cursos" />
    </main>
  );
}
