import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { StackMap } from '@/components/stack/StackMap';
import { SecurityLayer } from '@/components/stack/SecurityLayer';
import { Quality } from '@/components/stack/Quality';
import { Experience } from '@/components/sections/Experience';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { TechMarquee } from '@/components/common/TechMarquee';

// Ordem = ordem do menu (src/content/navigation.ts). Seguranca e Testes ficam dentro de "Como
// construo" (#stack), com ancoras proprias (#security e #quality). "Sobre" vem antes de
// "Experiencia": os fatos que mais pesam para quem avalia aparecem antes da linha do tempo.
export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <TechMarquee />
      <Projects />
      <StackMap>
        <div className="mt-10 grid gap-6 lg:grid-cols-2 items-start">
          <SecurityLayer />
          <Quality />
        </div>
      </StackMap>
      <About />
      <Experience />
      <Contact />
    </div>
  );
}
