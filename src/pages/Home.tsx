import { Hero } from '@/components/sections/Hero';
import { FeaturedProjects } from '@/components/projects/FeaturedProjects';
import { Contact } from '@/components/sections/Contact';
import { useContent } from '@/hooks/useContent';
import { ChevronDown, Download } from 'lucide-react';

// Ordem = ordem do menu (src/content/navigation.ts). Seguranca e Testes nao sao mais secoes:
// a prova fica dentro de cada projeto (ficha tecnica com o numero de testes e os pontos de
// engenharia). "Sobre" vem antes de "Experiencia": os fatos que mais pesam aparecem antes da linha do tempo.
// Servicos (site e sistema para negocio) ficam em /servicos, com outra mensagem.
export default function Home() {
  const { aboutContent, allCvOptions, developerInfo } = useContent();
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
          <details className="group mt-7 rounded-2xl border border-foreground/15">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 py-3 font-medium [&::-webkit-details-marker]:hidden">
              Baixar CV
              <ChevronDown aria-hidden className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <div className="grid gap-2 border-t border-foreground/10 p-3">
              {allCvOptions.map((cv) => (
                <a key={cv.id} href={cv.href} download className="inline-flex items-center justify-between gap-3 rounded-xl px-3 py-3 hover:bg-secondary">
                  <span>{cv.label}</span>
                  <Download aria-hidden className="size-4" />
                </a>
              ))}
            </div>
          </details>
          <p className="sr-only">{developerInfo.fullName}</p>
        </div>
      </section>
      <Contact />
    </div>
  );
}
