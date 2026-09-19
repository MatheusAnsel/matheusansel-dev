import { motion } from 'framer-motion';
import { skills, skillsContent } from '@/content';
import { Chip } from '@/components/common/Chip';
import { SectionHeading } from '@/components/common/SectionHeading';
import { stagger } from '@/components/common/motion';

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={skillsContent.eyebrow} title={skillsContent.title} description={skillsContent.description} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skills.map(({ name, icon: Icon, items }, i) => (
            <motion.div key={name} {...stagger(i)} className="surface rounded-2xl p-6 card-shadow">
              <div className="inline-flex p-2 rounded-lg bg-secondary text-foreground mb-4">
                <Icon className="size-4" aria-hidden />
              </div>
              <h3 className="text-base font-semibold mb-4 tracking-tight">{name}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((it) => <Chip key={it} label={it} />)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
