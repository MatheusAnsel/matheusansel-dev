import { motion } from 'framer-motion';
import { fade } from './motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <motion.div {...fade} className={`max-w-2xl mb-14 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground mb-4">{eyebrow}</div>
      <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">{title}</h2>
      {description && <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{description}</p>}
    </motion.div>
  );
}
