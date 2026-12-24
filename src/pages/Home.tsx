import { CountdownHome } from '@/components/sections/CountdownHome';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { StackMap } from '@/components/stack/StackMap';
import { Experience } from '@/components/sections/Experience';
import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';

// Ordem = ordem do menu (src/content/navigation.ts). Seguranca e Testes nao sao mais secoes:
// a prova fica dentro de cada projeto (ficha tecnica com o numero de testes e os pontos de
// engenharia). "Sobre" vem antes de "Experiencia": os fatos que mais pesam aparecem antes da linha do tempo.
// Servicos (site e sistema para negocio) ficam em /servicos, com outra mensagem.
export default function Home() {
  return (
    <div className="relative">
      <CountdownHome />
      <section id="more-info">
        <Hero />
        <Projects />
        <StackMap />
        <About />
        <Experience />
        <Contact />
      </section>
    </div>
  );
}
