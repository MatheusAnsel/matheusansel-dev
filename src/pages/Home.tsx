import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="relative">
      <Hero />
      <Projects />
      <Contact />
    </div>
  );
}
