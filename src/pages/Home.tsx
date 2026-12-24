import { Hero } from '@/components/sections/Hero';
import { FeaturedProjects } from '@/components/projects/FeaturedProjects';
import { Contact } from '@/components/sections/Contact';
import { useContent } from '@/hooks/useContent';

// Ordem = ordem do menu (src/content/navigation.ts). Seguranca e Testes nao sao mais secoes:
// a prova fica dentro de cada projeto (ficha tecnica com o numero de testes e os pontos de
// engenharia). "Sobre" vem antes de "Experiencia": os fatos que mais pesam aparecem antes da linha do tempo.
// Servicos (site e sistema para negocio) ficam em /servicos, com outra mensagem.
export default function Home() {
  const { aboutContent, developerInfo } = useContent();
  return (
    <div className="relative">
      <Hero />
      <FeaturedProjects />
      <section id="about" className="border-t border-foreground/15 py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight">{aboutContent.title}</h2>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Desenvolvedor full stack do banco de dados à interface. Trabalho com dados e atuo em suporte técnico de TI desde 2019.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Desenvolvo para clientes desde 2026 e sou formado em Análise e Desenvolvimento de Sistemas pela UNISUAM.
          </p>
          <p className="sr-only">{developerInfo.fullName}</p>
        </div>
      </section>
      <Contact />
    </div>
  );
}
