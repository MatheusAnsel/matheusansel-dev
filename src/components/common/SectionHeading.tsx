import { Reveal } from './Reveal';
import { SplitWords } from './SplitWords';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({ eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl mb-12 md:mb-16">
      {eyebrow && <Reveal as="p" className="eyebrow mb-4">{eyebrow}</Reveal>}
      <Reveal variant="mask">
        <h2 id={id} className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-balance"><SplitWords text={title} /></h2>
      </Reveal>
      {description && <Reveal as="p" delay={250} className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">{description}</Reveal>}
    </div>
  );
}
