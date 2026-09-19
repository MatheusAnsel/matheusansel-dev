import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { developerInfo, featuredProject, projects, skills } from '@/data/developer';
import { navLinks } from '@/Hell';

const root = resolve(__dirname, '../..');

describe('dados do portfolio', () => {
  it('e-mail e links sociais sao validos', () => {
    expect(developerInfo.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(developerInfo.socials.github).toMatch(/^https:\/\/github\.com\/[\w-]+$/);
    expect(developerInfo.socials.linkedin).toMatch(/^https:\/\/(www\.)?linkedin\.com\/in\//);
  });

  it('o PDF do curriculo existe em public/', () => {
    expect(existsSync(resolve(root, 'public', developerInfo.cvUrl.replace(/^\//, '')))).toBe(true);
  });

  it('todo projeto tem link https e titulos nao se repetem', () => {
    const all = [featuredProject, ...projects];
    all.forEach((p) => {
      if (p.repo) expect(p.repo).toMatch(/^https:\/\/github\.com\/MatheusAnsel/);
      if (p.demo) expect(p.demo).toMatch(/^https:\/\//);
      expect(p.stack.length).toBeGreaterThan(0);
    });
    expect(new Set(all.map((p) => p.title)).size).toBe(all.length);
  });

  it('skills nao tem itens duplicados dentro da mesma categoria', () => {
    skills.forEach((s) => expect(new Set(s.items).size).toBe(s.items.length));
  });

  it('links do menu sao ancoras', () => {
    navLinks.forEach((l) => expect(l.href).toMatch(/^#[\w-]+$/));
  });
});
