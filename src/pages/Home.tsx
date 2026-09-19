import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Star, GitFork,
  ExternalLink, Download, Copy, Check, Sparkles,
} from 'lucide-react';
import type { IconType } from 'react-icons';
import {
  SiNodedotjs, SiExpress, SiSpringboot, SiReact, SiNextdotjs, SiTypescript, SiJavascript,
  SiHtml5, SiCss, SiPostgresql, SiMysql, SiDocker, SiLinux, SiGit, SiGithub,
  SiTailwindcss, SiFramer, SiPrisma, SiJsonwebtokens, SiZod, SiVercel, SiRailway, SiPhp,
} from 'react-icons/si';
import { FaJava, FaAws, FaWindows, FaNetworkWired, FaShieldAlt, FaLock, FaKey, FaLayerGroup, FaCubes } from 'react-icons/fa';
import { DiMsqlServer } from 'react-icons/di';
import {
  developerInfo, aboutBullets, skills, projects, featuredProject, practicalExperience, trajetoria,
  certifications,
  heroContent, aboutContent, skillsContent, featuredContent, projectsContent,
  experienceContent, githubContent, statsContent, contactContent, certificationsContent,
} from '@/Hell';
import { HeroBackdrop } from '@/components/hero/HeroBackdrop';
import { buildMailto } from '@/lib/mailto';



// -------- Tech brand icons --------
const techIcons: Record<string, { Icon: IconType; color: string }> = {
  'HTML': { Icon: SiHtml5, color: '#E34F26' },
  'CSS': { Icon: SiCss, color: '#1572B6' },
  'JavaScript': { Icon: SiJavascript, color: '#F7DF1E' },
  'TypeScript': { Icon: SiTypescript, color: '#3178C6' },
  'React': { Icon: SiReact, color: '#61DAFB' },
  'Next.js': { Icon: SiNextdotjs, color: '#FFFFFF' },
  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  'Express': { Icon: SiExpress, color: '#FFFFFF' },
  'Java': { Icon: FaJava, color: '#EA2D2E' },
  'Spring Boot': { Icon: SiSpringboot, color: '#6DB33F' },
  'PostgreSQL': { Icon: SiPostgresql, color: '#4169E1' },
  'MySQL': { Icon: SiMysql, color: '#4479A1' },
  'SQL Server': { Icon: DiMsqlServer, color: '#CC2927' },
  'Git': { Icon: SiGit, color: '#F05032' },
  'GitHub': { Icon: SiGithub, color: '#FFFFFF' },
  'Docker': { Icon: SiDocker, color: '#2496ED' },
  'AWS': { Icon: FaAws, color: '#FF9900' },
  'Windows': { Icon: FaWindows, color: '#0078D6' },
  'Linux': { Icon: SiLinux, color: '#FCC624' },
  'TCP/IP': { Icon: FaNetworkWired, color: '#94A3B8' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38BDF8' },
  'Framer Motion': { Icon: SiFramer, color: '#FFFFFF' },
  'Prisma': { Icon: SiPrisma, color: '#5A67D8' },
  'JWT': { Icon: SiJsonwebtokens, color: '#D63AFF' },
  'Zod': { Icon: SiZod, color: '#3E67B1' },
  'Vercel': { Icon: SiVercel, color: '#FFFFFF' },
  'Railway': { Icon: SiRailway, color: '#B4A9FF' },
  'PHP': { Icon: SiPhp, color: '#777BB4' },
  'Docker Compose': { Icon: SiDocker, color: '#2496ED' },
  'SQL Injection': { Icon: FaShieldAlt, color: '#F87171' },
  'bcrypt': { Icon: FaLock, color: '#34D399' },
  'IDOR': { Icon: FaShieldAlt, color: '#FBBF24' },
  'Sessões': { Icon: FaKey, color: '#A78BFA' },
  'Clean Architecture': { Icon: FaLayerGroup, color: '#94A3B8' },
  'Repository Pattern': { Icon: FaCubes, color: '#94A3B8' },
  'Monorepo': { Icon: FaCubes, color: '#94A3B8' },
};


const fade = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
};

function SectionHeading({ eyebrow, title, description, align = 'left' }: {
  eyebrow: string; title: string; description?: string; align?: 'left' | 'center';
}) {
  return (
    <motion.div {...fade} className={`max-w-2xl mb-14 ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <div className={`text-xs uppercase tracking-[0.24em] text-muted-foreground mb-4`}>{eyebrow}</div>
      <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">{title}</h2>
      {description && <p className="mt-4 text-lg text-muted-foreground leading-relaxed">{description}</p>}
    </motion.div>
  );
}

// -------- GitHub hook --------
interface GhRepo {
  id: number; name: string; description: string | null; html_url: string;
  language: string | null; stargazers_count: number; forks_count: number;
  pushed_at: string; fork: boolean;
}
interface GhUser { public_repos: number; followers: number; avatar_url: string; html_url: string; }

const GH_CACHE_TTL = 10 * 60 * 1000;

function readGhCache(key: string): { t: number; u: GhUser; r: GhRepo[] } | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeGhCache(key: string, value: { t: number; u: GhUser; r: GhRepo[] }) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage indisponivel (modo privado, cota cheia): segue sem cache.
  }
}

// A API publica do GitHub limita 60 requisicoes/hora por IP. O cache de sessao evita
// gastar o limite a cada recarga e serve de reserva quando a API recusa a chamada.
function useGithub(user: string) {
  const [repos, setRepos] = useState<GhRepo[]>([]);
  const [profile, setProfile] = useState<GhUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const key = `gh:${user}`;
    const cached = readGhCache(key);
    const apply = (u: GhUser, r: GhRepo[]) => {
      if (!active) return;
      setProfile(u);
      setRepos(r.filter((x) => !x.fork));
    };

    if (cached && Date.now() - cached.t < GH_CACHE_TTL) {
      apply(cached.u, cached.r);
      setLoading(false);
      return () => { active = false; };
    }

    Promise.all([
      fetch(`https://api.github.com/users/${user}`).then((r) => r.ok ? r.json() : Promise.reject(r.status)),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`).then((r) => r.ok ? r.json() : Promise.reject(r.status)),
    ])
      .then(([u, r]: [GhUser, GhRepo[]]) => {
        writeGhCache(key, { t: Date.now(), u, r });
        apply(u, r);
      })
      .catch(() => {
        if (cached) apply(cached.u, cached.r);
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [user]);

  return { repos, profile, loading };
}

function languageStats(repos: GhRepo[]) {
  const map = new Map<string, number>();
  repos.forEach((r) => { if (r.language) map.set(r.language, (map.get(r.language) || 0) + 1); });
  return Array.from(map.entries()).sort((a, b) => b[1] - a[1]).slice(0, 8);
}

// -------- Copy button --------
function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          // Clipboard indisponivel (http, permissao negada): abre o cliente de e-mail.
          window.location.href = `mailto:${email}`;
        }
      }}
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full surface text-sm hover:bg-secondary transition-colors min-h-11"
      aria-label="Copiar e-mail"
    >
      {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
      {copied ? contactContent.buttons.copyEmail.copied : contactContent.buttons.copyEmail.label}
    </button>
  );
}

// -------- Contact form (mailto) --------
function ContactForm() {
  const [state, setState] = useState({ name: '', email: '', message: '' });
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    window.location.href = buildMailto({
      to: developerInfo.email,
      subject: contactContent.form.subject,
      name: state.name,
      email: state.email,
      message: state.message,
    });
  };
  return (
    <form onSubmit={onSubmit} className="mt-10 surface rounded-2xl p-6 card-shadow grid gap-4 text-left">
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="grid gap-2 text-sm">
          <span className="text-muted-foreground">{contactContent.form.name}</span>
          <input
            required value={state.name} onChange={(e) => setState((s) => ({ ...s, name: e.target.value }))}
            className="bg-input border border-border rounded-lg px-4 py-3 min-h-11 focus:outline-none focus:ring-2 focus:ring-ring/60"
          />
        </label>
        <label className="grid gap-2 text-sm">
          <span className="text-muted-foreground">{contactContent.form.email}</span>
          <input
            required type="email" value={state.email} onChange={(e) => setState((s) => ({ ...s, email: e.target.value }))}
            className="bg-input border border-border rounded-lg px-4 py-3 min-h-11 focus:outline-none focus:ring-2 focus:ring-ring/60"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm">
        <span className="text-muted-foreground">{contactContent.form.message}</span>
        <textarea
          required rows={5} value={state.message} onChange={(e) => setState((s) => ({ ...s, message: e.target.value }))}
          className="bg-input border border-border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-ring/60 resize-y"
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary-glow transition-colors min-h-11"
      >
        <Mail className="size-4" /> {contactContent.form.submit}
      </button>
    </form>
  );
}

// -------- Tag chip --------
function Chip({ label }: { label: string }) {
  const tech = techIcons[label];
  const Icon = tech?.Icon;
  return (
    <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-md bg-secondary text-muted-foreground border border-border">
      {Icon && <Icon className="size-3.5" style={{ color: tech.color }} aria-hidden />}
      {label}
    </span>
  );
}

// =============================================================
// PAGE
// =============================================================
export default function Home() {
  const { repos, profile, loading } = useGithub(developerInfo.socials.githubUser);
  const topRepos = useMemo(
    () => [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count || +new Date(b.pushed_at) - +new Date(a.pushed_at)).slice(0, 6),
    [repos],
  );
  const recentRepos = useMemo(
    () => [...repos].sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at)).slice(0, 3),
    [repos],
  );
  const langs = languageStats(repos);
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);
  const totalProjects = projects.length + 1; // featured + others

  return (
    <div className="relative">
      {/* ============= HERO ============= */}
      <section id="hero" className="relative min-h-[92vh] flex items-center overflow-hidden noise">
        <HeroBackdrop />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'var(--gradient-fade)' }} />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 py-32 w-full">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full surface text-xs text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inset-0 rounded-full bg-foreground animate-ping opacity-40" />
                <span className="relative rounded-full size-2 bg-foreground" />
              </span>
              {heroContent.eyebrow}
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.02]">
              {developerInfo.firstName} <span className="text-muted-foreground/70">{developerInfo.lastName}</span>
            </h1>

            <p className="mt-6 text-xl md:text-2xl text-foreground/90 font-light max-w-2xl">
              {developerInfo.role}
            </p>

            <p className="mt-5 text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed">
              {developerInfo.heroIntro}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href={heroContent.ctas.projects.href}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary-glow transition-all min-h-11"
              >
                {heroContent.ctas.projects.label}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={heroContent.ctas.github.href}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-all min-h-11"
              >
                <Github className="size-4" /> {heroContent.ctas.github.label}
              </a>
              <a
                href={heroContent.ctas.linkedin.href}
                target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-all min-h-11"
              >
                <Linkedin className="size-4" /> {heroContent.ctas.linkedin.label}
              </a>
              <a
                href={heroContent.ctas.cv.href}
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-all min-h-11"
              >
                <Download className="size-4" /> {heroContent.ctas.cv.label}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============= ABOUT ============= */}
      <section id="about" className="relative py-24 md:py-32 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow={aboutContent.eyebrow} title={aboutContent.title} />
          <div className="grid md:grid-cols-5 gap-8">
            <motion.ul {...fade} className="md:col-span-3 space-y-4">
              {aboutBullets.map(({ icon: Icon, text }, i) => (
                <li key={i} className="flex gap-4 items-start surface rounded-xl p-5 card-shadow">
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
                  <a href={`mailto:${developerInfo.email}`} className="ml-auto font-medium hover:underline truncate">{developerInfo.email}</a>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="size-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Telefone</span>
                  <span className="ml-auto font-medium">{developerInfo.phone}</span>
                </div>
                <div className="pt-4 border-t hairline flex items-center gap-1">
                  <a href={developerInfo.socials.github} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label="GitHub"><Github className="size-4" /></a>
                  <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label="LinkedIn"><Linkedin className="size-4" /></a>
                  <a href={`mailto:${developerInfo.email}`} className="p-2.5 rounded-lg hover:bg-secondary transition-colors min-h-11 min-w-11 inline-flex items-center justify-center" aria-label="Email"><Mail className="size-4" /></a>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ============= SKILLS ============= */}
      <section id="skills" className="relative py-24 md:py-32 px-6 lg:px-8 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow={skillsContent.eyebrow} title={skillsContent.title} description={skillsContent.description} />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="surface rounded-2xl p-6 card-shadow"
                >
                  <div className="inline-flex p-2 rounded-lg bg-secondary text-foreground mb-4">
                    <Icon className="size-4" aria-hidden />
                  </div>
                  <h3 className="text-base font-semibold mb-4 tracking-tight">{s.name}</h3>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((it) => <Chip key={it} label={it} />)}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============= FEATURED PROJECT ============= */}
      <section id="featured" className="relative py-24 md:py-32 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow={featuredContent.eyebrow} title={featuredContent.title} description={featuredContent.description} />
          <motion.article {...fade} className="surface rounded-3xl p-6 md:p-10 elevated-shadow overflow-hidden">
            <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
              <div className="lg:col-span-3 order-2 lg:order-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary text-xs text-muted-foreground mb-4">
                  <Sparkles className="size-3" aria-hidden /> {featuredContent.labels.featured}
                </div>
                <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">{featuredProject.title}</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{featuredProject.description}</p>

                <div className="mt-6 grid sm:grid-cols-2 gap-5">
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{featuredContent.labels.features}</div>
                    <ul className="space-y-1.5">
                      {featuredProject.features.map((f) => (
                        <li key={f} className="flex gap-2 text-sm text-foreground/90">
                          <span className="mt-1.5 size-1.5 rounded-full bg-foreground shrink-0" />{f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{featuredContent.labels.stack}</div>
                    <div className="flex flex-wrap gap-2">{featuredProject.stack.map((t) => <Chip key={t} label={t} />)}</div>
                  </div>
                  {featuredProject.architecture && (
                    <div className="sm:col-span-2">
                      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{featuredContent.labels.architecture}</div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{featuredProject.architecture}</p>
                    </div>
                  )}
                  {featuredProject.challenges && (
                    <div className="sm:col-span-2">
                      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{featuredContent.labels.challenges}</div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{featuredProject.challenges}</p>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {featuredProject.repo && (
                    <a href={featuredProject.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-glow transition-colors min-h-11">
                      <Github className="size-4" /> {featuredContent.labels.repo}
                    </a>
                  )}
                  {featuredProject.demo && (
                    <a href={featuredProject.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full surface text-sm font-medium hover:bg-secondary transition-colors min-h-11">
                      <ExternalLink className="size-4" /> {featuredContent.labels.demo}
                    </a>
                  )}
                </div>
              </div>

              <div className="lg:col-span-2 order-1 lg:order-2">
                <div className="aspect-[4/3] w-full rounded-2xl border border-border bg-secondary/50 overflow-hidden relative">
                  {featuredProject.image ? (
                    <img src={featuredProject.image} alt={featuredProject.title} loading="lazy" decoding="async" className="size-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-sm p-6 text-center">
                      Adicione um print do projeto em <code className="ml-1 px-1.5 py-0.5 rounded bg-background border border-border">featuredProject.image</code>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* ============= OTHER PROJECTS ============= */}
      <section id="projects" className="relative py-24 md:py-32 px-6 lg:px-8 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow={projectsContent.eyebrow} title={projectsContent.title} description={projectsContent.description} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects.map((p, i) => (
              <motion.article
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="group surface rounded-2xl p-6 card-shadow flex flex-col"
              >
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
                  <div className="flex items-center gap-1">
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noreferrer" aria-label={`${p.title} — GitHub`} className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                        <Github className="size-4" />
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" aria-label={`${p.title} — Demo`} className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                        <ExternalLink className="size-4" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{p.description}</p>
                {p.features.length > 0 && (
                  <ul className="space-y-1.5 mb-4">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2 text-xs text-muted-foreground">
                        <span className="mt-1.5 size-1 rounded-full bg-muted-foreground shrink-0" />{f}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex flex-wrap gap-2">{p.stack.map((t) => <Chip key={t} label={t} />)}</div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ============= PRACTICAL EXPERIENCE ============= */}
      <section id="experience" className="relative py-24 md:py-32 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow={experienceContent.eyebrow} title={experienceContent.title} description={experienceContent.description} />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {practicalExperience.map((a, i) => {
              const Icon = a.icon;
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="surface rounded-2xl p-6 card-shadow"
                >
                  <div className="inline-flex p-2 rounded-lg bg-secondary text-foreground mb-4"><Icon className="size-4" aria-hidden /></div>
                  <h3 className="text-base font-semibold tracking-tight">{a.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1.5 leading-relaxed">{a.description}</p>
                  <ul className="mt-4 space-y-1.5">
                    {a.items.map((it) => (
                      <li key={it} className="flex gap-2 text-sm text-foreground/85">
                        <span className="mt-1.5 size-1 rounded-full bg-foreground shrink-0" />{it}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* Formação */}
          <div className="mt-16 grid md:grid-cols-2 gap-5">
            {trajetoria.slice(0, 2).map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.title} className="surface rounded-2xl p-6 card-shadow">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-secondary text-foreground"><Icon className="size-4" aria-hidden /></div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="text-base font-semibold tracking-tight">{t.title}</h3>
                        <span className="text-sm text-muted-foreground">{t.period}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">{t.subtitle}</p>
                      <p className="text-sm text-foreground/85 mt-3 leading-relaxed">{t.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Certificações */}
          <div className="mt-16">
            <h3 className="text-lg font-semibold tracking-tight mb-5">{certificationsContent.title}</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {certifications.map((c) => (
                <div key={c.title} className="surface rounded-xl p-5 card-shadow">
                  <p className="text-sm font-medium leading-snug">{c.title}</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {c.issuer}{c.year ? ` · ${c.year}` : ''}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </section>

      {/* ============= GITHUB ============= */}
      <section id="repos" className="relative py-24 md:py-32 px-6 lg:px-8 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow={githubContent.eyebrow} title={githubContent.title} description={githubContent.description} />

          {langs.length > 0 && (
            <motion.div {...fade} className="surface rounded-2xl p-6 card-shadow mb-10">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-4">{githubContent.topLanguagesLabel}</div>
              <div className="flex flex-wrap gap-2">
                {langs.map(([lang, count]) => (
                  <span key={lang} className="text-sm px-3 py-1.5 rounded-full bg-secondary border border-border">
                    {lang} <span className="text-muted-foreground">· {count}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {loading && Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="surface rounded-xl p-5 card-shadow animate-pulse h-36" />
            ))}
            {!loading && topRepos.length === 0 && (
              <p className="text-muted-foreground col-span-full">{githubContent.emptyState}</p>
            )}
            {topRepos.map((r, i) => (
              <motion.a
                key={r.id} href={r.html_url} target="_blank" rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="group surface rounded-xl p-5 card-shadow hover:bg-secondary/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Github className="size-4" />
                  <span className="font-mono font-medium group-hover:underline truncate">{r.name}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 min-h-[2.5rem] line-clamp-2">
                  {r.description || githubContent.noDescription}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
                  {r.language && (
                    <span className="flex items-center gap-1.5">
                      <span className="size-2 rounded-full bg-foreground" />{r.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1"><Star className="size-3.5" /> {r.stargazers_count}</span>
                  <span className="flex items-center gap-1"><GitFork className="size-3.5" /> {r.forks_count}</span>
                </div>
              </motion.a>
            ))}
          </div>

          {recentRepos.length > 0 && (
            <div className="mt-10">
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-3">{githubContent.recentLabel}</div>
              <ul className="surface rounded-2xl divide-y divide-border card-shadow">
                {recentRepos.map((r) => (
                  <li key={r.id} className="flex items-center justify-between px-5 py-3 text-sm gap-4">
                    <a href={r.html_url} target="_blank" rel="noreferrer" className="font-mono truncate hover:underline">{r.name}</a>
                    <span className="text-xs text-muted-foreground shrink-0">{new Date(r.pushed_at).toLocaleDateString('pt-BR')}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 text-center">
            <a
              href={developerInfo.socials.github} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-all min-h-11"
            >
              <Github className="size-4" /> {githubContent.profileButton.label}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ============= STATS ============= */}
      <section id="stats" className="relative py-24 md:py-32 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow={statsContent.eyebrow} title={statsContent.title} align="center" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: statsContent.labels.repos,     value: profile?.public_repos ?? (loading ? '—' : 0) },
              { label: statsContent.labels.languages, value: loading ? '—' : langs.length },
              { label: statsContent.labels.projects,  value: totalProjects },
              { label: statsContent.labels.stars,     value: loading ? '—' : totalStars },
            ].map((s) => (
              <div key={s.label} className="surface rounded-2xl p-6 card-shadow text-center">
                <div className="text-4xl md:text-5xl font-semibold tracking-tight">{s.value}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============= CONTACT ============= */}
      <section id="contact" className="relative py-24 md:py-32 px-6 lg:px-8 border-t border-border overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'var(--gradient-fade)' }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <motion.div {...fade}>
            <div className="text-xs uppercase tracking-[0.24em] text-muted-foreground mb-4">{contactContent.eyebrow}</div>
            <h2 className="text-4xl md:text-6xl font-semibold tracking-tight">
              {contactContent.titlePrefix}<span className="text-muted-foreground/70">{contactContent.titleHighlight}</span>{contactContent.titleSuffix}
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{contactContent.description}</p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href={`mailto:${developerInfo.email}`} className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary-glow transition-colors min-h-11">
                <Mail className="size-4" /> {developerInfo.email}
              </a>
              <CopyEmail email={developerInfo.email} />
              <a href={developerInfo.socials.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-colors min-h-11">
                <Linkedin className="size-4" /> {contactContent.buttons.linkedin.label}
              </a>
              <a href={developerInfo.socials.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-full surface font-medium hover:bg-secondary transition-colors min-h-11">
                <Github className="size-4" /> {contactContent.buttons.github.label}
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Phone className="size-4" /> {developerInfo.phone}</span>
              <span className="inline-flex items-center gap-2"><MapPin className="size-4" /> {developerInfo.location}</span>
            </div>

            <ContactForm />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
