import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  aboutBullets, certifications, developerInfo, education, experience,
  featuredProject, navLinks, projects, skills,
} from '@/content';
import { techIcons } from '@/lib/techIcons';

const root = resolve(__dirname, '../..');

// Repositorios publicos da conta no GitHub. Se um projeto apontar para outro nome,
// o link publicado no portfolio quebra (404) para quem visita.
const PUBLIC_REPOS = ['syre', 'Sistema-para-oficina', 'streamer-landing-page', 'Ecanbuy', 'ConnectCall'];
const allProjects = [featuredProject, ...projects];

describe('dados do portfolio', () => {
  it('e-mail e links sociais sao validos', () => {
    expect(developerInfo.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(developerInfo.socials.github).toMatch(/^https:\/\/github\.com\/[\w-]+$/);
    expect(developerInfo.socials.linkedin).toMatch(/^https:\/\/(www\.)?linkedin\.com\/in\//);
  });

  it('o PDF do curriculo existe em public/', () => {
    expect(existsSync(resolve(root, 'public', developerInfo.cvUrl.replace(/^\//, '')))).toBe(true);
  });

  it('todo link de repositorio aponta para um repositorio publico existente', () => {
    allProjects.forEach((p) => {
      if (!p.repo) return;
      const name = p.repo.replace('https://github.com/MatheusAnsel/', '');
      expect(PUBLIC_REPOS, p.title).toContain(name);
    });
  });

  it('demos usam https e titulos nao se repetem', () => {
    allProjects.forEach((p) => {
      if (p.demo) expect(p.demo, p.title).toMatch(/^https:\/\//);
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.features.length).toBeGreaterThan(0);
    });
    expect(new Set(allProjects.map((p) => p.title)).size).toBe(allProjects.length);
  });

  it('o projeto em destaque sem imagem traz destaques numericos para preencher o painel', () => {
    if (!featuredProject.image) expect(featuredProject.highlights?.length).toBeGreaterThanOrEqual(2);
  });

  it('skills nao tem itens duplicados dentro da mesma categoria', () => {
    skills.forEach((s) => expect(new Set(s.items).size).toBe(s.items.length));
  });

  it('tecnologias de projetos e skills de marca tem icone mapeado quando ha icone conhecido', () => {
    const branded = ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Prisma', 'PHP', 'MySQL'];
    const shown = new Set([...skills.flatMap((s) => s.items), ...allProjects.flatMap((p) => p.stack)]);
    branded.filter((b) => shown.has(b)).forEach((b) => expect(techIcons[b], b).toBeDefined());
  });

  it('links do menu sao ancoras', () => {
    navLinks.forEach((l) => expect(l.href).toMatch(/^#[\w-]+$/));
  });
});

describe('coerencia com LinkedIn e GitHub', () => {
  const corpus = JSON.stringify({ aboutBullets, experience, education, certifications, developerInfo, allProjects });

  it('nao usa a palavra "freelancer" (o perfil usa "Autonomo")', () => {
    expect(corpus.toLowerCase()).not.toContain('freelancer');
  });

  it('nao afirma clientes em financas ou telecom (Syre e Telecall nao foram entregas a clientes)', () => {
    expect(corpus.toLowerCase()).not.toMatch(/clientes? (reais )?(em|de) (serviços, )?finanças/);
    expect(corpus.toLowerCase()).not.toContain('telecomunicações');
  });

  it('o cargo do hero e o mesmo do perfil do GitHub', () => {
    expect(developerInfo.role).toContain('Desenvolvedor Full Stack Júnior');
  });

  it('inclui o reconhecimento da NASA e a formacao pela UNISUAM', () => {
    expect(certifications.some((c) => /Space Apps/.test(c.issuer))).toBe(true);
    expect(education.institution).toContain('UNISUAM');
  });

  it('cobre os dois projetos listados no LinkedIn (oficina e barbearia)', () => {
    const titles = allProjects.map((p) => p.title.toLowerCase());
    expect(titles.some((t) => t.includes('oficina'))).toBe(true);
    expect(titles.some((t) => t.includes('barbearia'))).toBe(true);
  });
});
