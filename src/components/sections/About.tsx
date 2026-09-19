import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { aboutBullets, aboutContent, developerInfo } from '@/content';
import { SectionHeading } from '@/components/common/SectionHeading';
import { fade } from '@/components/common/motion';

const iconLink =
  'p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center';

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32 px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={aboutContent.eyebrow} title={aboutContent.title} />
        <div className="grid md:grid-cols-5 gap-8">
          <motion.ul {...fade} className="md:col-span-3 space-y-4">
            {aboutBullets.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-4 items-start surface rounded-xl p-5 card-shadow">
                <div className="p-2 rounded-lg bg-secondary text-foreground shrink-0">
                  <Icon className="size-4" aria-hidden />
                </div>
                <p className="text-base leading-relaxed text-foreground/90">{text}</p>
              </li>
            ))}
          </motion.ul>

          <motion.aside {...fade} className="md:col-span-2">
            <div className="surface rounded-2xl p-6 card-shadow space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <MapPin className="size-4 text-muted-foreground" />
                <span className="text-muted-foreground">Localização</span>
                <span className="ml-auto font-medium text-right">{developerInfo.location}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="size-4 text-muted-foreground" />
                <span className="text-muted-foreground">E-mail</span>
                <a href={`mailto:${developerInfo.email}`} className="ml-auto font-medium hover:underline truncate">
                  {developerInfo.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="size-4 text-muted-foreground" />
                <span className="text-muted-foreground">Telefone</span>
                <span className="ml-auto font-medium">{developerInfo.phone}</span>
              </div>
              <div className="pt-4 border-t hairline flex items-center gap-1">
                <a href={developerInfo.socials.github} target="_blank" rel="noreferrer" className={iconLink} aria-label="GitHub">
                  <Github className="size-4" />
                </a>
                <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" className={iconLink} aria-label="LinkedIn">
                  <Linkedin className="size-4" />
                </a>
                <a href={`mailto:${developerInfo.email}`} className={iconLink} aria-label="E-mail">
                  <Mail className="size-4" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
