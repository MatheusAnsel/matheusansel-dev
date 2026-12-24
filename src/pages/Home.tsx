import { Hero } from '@/components/sections/Hero';
import { FeaturedProjects } from '@/components/projects/FeaturedProjects';
import { Contact } from '@/components/sections/Contact';

// Ordem = ordem do menu (src/content/navigation.ts).
// Servicos (site e sistema para negocio) ficam em /servicos, com outra mensagem.
export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <FeaturedProjects />
      <Contact />
    </div>
  );
}
