import { describe, expect, it } from 'vitest';
import { buildEntry, capText, cleanText, extractStack, KNOWN_TECH, normalizeDemo, parseProfileFeatured, parseReadme, parseTests } from '@/lib/readmeSync';
import { synced } from '@/content/synced';
import { discovery } from '@/content/sync';
import { projects, syncSources } from '@/content';

const SYRE = `<div align="center">

# Syre

**Sistema de controle financeiro full-stack** — clientes, fornecedores e vendas, com autenticação JWT e API REST própria.

[![React](https://img.shields.io/badge/React_18-61DAFB?style=flat-square&logo=react)](#)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square)](#)

</div>

## Stack

- **Frontend:** React 18, TypeScript, Vite
- **Deploy:** Vercel + Render

## Testes e integração contínua

248 testes no total. Os 231 do backend rodam contra um PostgreSQL real. Os 17 do frontend usam Testing Library.
`;

const OFICINA = `# Sistema Digital para Oficina

[![CI](https://github.com/x/y/actions/workflows/ci.yml/badge.svg)](https://github.com/x/y/actions)

Site institucional com captação de orçamento pelo WhatsApp e um sistema interno de gestão
(dashboard, ordens de serviço) para uma oficina mecânica real.

Projeto pessoal, do levantamento de requisito ao deploy.
`;

const TELECALL = `# Telecall

Aplicação acadêmica revisitada e submetida a uma auditoria completa de segurança, com correções.

| Vulnerabilidade encontrada | Correção aplicada |
|---|---|
| Consultas SQL por **concatenação** | Migrado para \`prepared statements\` |
| Senhas em texto puro | Hash com bcrypt |
`;

describe('parseReadme', () => {
  it('pega o primeiro paragrafo real, pulando badges e juntando linhas', () => {
    expect(parseReadme(OFICINA).pitch).toBe(
      'Site institucional com captação de orçamento pelo WhatsApp e um sistema interno de gestão (dashboard, ordens de serviço) para uma oficina mecânica real.',
    );
  });

  it('remove markdown do pitch', () => {
    expect(parseReadme(SYRE).pitch).toBe(
      'Sistema de controle financeiro full-stack — clientes, fornecedores e vendas, com autenticação JWT e API REST própria.',
    );
  });

  it('le a tabela de achados e limpa o markdown das celulas', () => {
    expect(parseReadme(TELECALL).findings).toEqual([
      { before: 'Consultas SQL por concatenação', after: 'Migrado para prepared statements' },
      { before: 'Senhas em texto puro', after: 'Hash com bcrypt' },
    ]);
  });

  it('README sem paragrafo util nao gera pitch', () => {
    expect(parseReadme('# X\n\n[![a](b)](c)\n\n## Stack\n- node').pitch).toBeUndefined();
  });
});

describe('contagem de testes', () => {
  it('le total, backend e frontend quando a soma bate', () => {
    expect(parseTests(SYRE)).toEqual({ total: 248, backend: 231, frontend: 17 });
  });
  it('descarta se a soma nao bate (README ambiguo)', () => {
    expect(parseTests('260 testes no total. Os 231 do backend. Os 17 do frontend.')).toBeUndefined();
  });
  it('aceita "Os N testes do backend", como esta no README do Syre', () => {
    const md = '290 testes no total. Os 259 testes do backend (Vitest + Supertest) rodam contra um PostgreSQL real. Os 31 do frontend (Vitest + React Testing Library).';
    expect(parseTests(md)).toEqual({ total: 290, backend: 259, frontend: 31 });
  });
  it('sem os tres numeros, nao publica', () => {
    expect(parseTests('248 testes no total.')).toBeUndefined();
  });
});

describe('tecnologias', () => {
  it('so reconhece nomes da lista conhecida: badges, depois secao Stack, depois topicos', () => {
    const p = parseReadme(SYRE, ['nodejs']);
    expect(extractStack(p.techText)).toEqual(['React', 'PostgreSQL', 'TypeScript', 'Vite', 'Vercel', 'Render', 'Node.js']);
  });

  it('nao inventa tecnologia que so aparece fora de badges, Stack e topicos', () => {
    const md = '# P\n\nUm projeto que, no futuro, poderia usar Docker e Redis para escalar bastante.\n\n## Roadmap\n- Docker\n- Redis';
    expect(extractStack(parseReadme(md).techText)).toEqual([]);
  });

  it('todo nome da lista conhecida tem icone ou e uma tecnologia ja exibida no site', () => {
    expect(new Set(KNOWN_TECH.map(([n]) => n)).size).toBe(KNOWN_TECH.length);
  });
});

describe('limpeza e seguranca do texto', () => {
  it('remove emojis (material de carreira sem emojis)', () => {
    expect(cleanText('🚀 Sistema **rápido** ✅ de verdade')).toBe('Sistema rápido de verdade');
  });
  it('nao deixa passar HTML nem scripts', () => {
    expect(cleanText('Oi <script>alert(1)</script><b>mundo</b> [link](javascript:alert(1))')).toBe('Oi alert(1)mundo link');
  });
  it('corta em fim de frase', () => {
    const s = 'Primeira frase longa e completa aqui. ' + 'x'.repeat(100);
    expect(capText(s, 60)).toBe('Primeira frase longa e completa aqui.');
  });
  it('sempre respeita o limite', () => {
    expect(capText('palavra '.repeat(200), 100).length).toBeLessThanOrEqual(101);
  });
});

describe('demo', () => {
  it('aceita dominio sem esquema e forca https', () => {
    expect(normalizeDemo('syre-six.vercel.app')).toBe('https://syre-six.vercel.app/');
  });
  it('rejeita http, vazio e lixo', () => {
    expect(normalizeDemo('http://x.com')).toBeUndefined();
    expect(normalizeDemo('')).toBeUndefined();
    expect(normalizeDemo(null)).toBeUndefined();
    expect(normalizeDemo('javascript:alert(1)')).toBeUndefined();
    expect(normalizeDemo('localhost')).toBeUndefined();
  });
  it('policy none nunca publica demo', () => {
    expect(buildEntry(parseReadme(OFICINA), { homepage: 'https://x.vercel.app', demo: 'none' }).demo).toBeUndefined();
  });
});

describe('arquivo sincronizado publicado (src/content/projects.synced.json)', () => {
  const emoji = /[\p{Extended_Pictographic}]/u;

  it('cobre todos os projetos listados em sync.ts', () => {
    syncSources.forEach((s) => expect(synced.projects[s.id], s.id).toBeDefined());
  });

  it('todo campo sincronizado e valido: texto sem emoji/HTML, demo https, stack conhecida', () => {
    const known = new Set(KNOWN_TECH.map(([n]) => n));
    Object.entries(synced.projects).forEach(([id, p]) => {
      if (p.pitch) {
        expect(p.pitch.length, id).toBeGreaterThanOrEqual(40);
        expect(p.pitch.length, id).toBeLessThanOrEqual(421);
        expect(p.pitch, id).not.toMatch(emoji);
        expect(p.pitch, id).not.toMatch(/[<>]/);
      }
      p.stack?.forEach((t) => expect(known.has(t), `${id}: ${t}`).toBe(true));
      if (p.demo) expect(p.demo, id).toMatch(/^https:\/\//);
      p.findings?.forEach((f) => {
        expect(f.before + f.after, id).not.toMatch(emoji);
        expect(f.before.length && f.after.length, id).toBeTruthy();
      });
    });
  });

  it('repositorios privados (Telecall, Silva Pneus) nao sao sincronizados nem descobertos', () => {
    expect(syncSources.some((s) => s.repo === 'MatheusAnsel/ConnectCall')).toBe(false);
    expect(syncSources.some((s) => s.repo === 'MatheusAnsel/borrachariasilva')).toBe(false);
    expect(discovery.ignore).toContain('ConnectCall');
  });

  it('o numero de testes do site e o do README sincronizado', () => {
    const t = synced.projects.syre.tests!;
    expect(t.backend + t.frontend).toBe(t.total);
    const point = projects.find((p) => p.id === 'syre')!.points.find((pt) => pt.tag === 'Testes')!;
    expect(point.text).toContain(String(t.total));
  });
});

// ---------------------------------------------------------------------------
// Descoberta automatica de repositorios
// ---------------------------------------------------------------------------
import { buildDiscovered, isDiscoverable, parseStatus, slugify, type RepoInfo } from '@/lib/readmeSync';
import { discovered } from '@/content';

const repo = (over: Partial<RepoInfo> = {}): RepoInfo => ({
  name: 'novo-projeto',
  full_name: 'MatheusAnsel/novo-projeto',
  private: false,
  fork: false,
  archived: false,
  language: 'TypeScript',
  homepage: null,
  topics: [],
  created_at: '2026-10-05T00:00:00Z',
  ...over,
});
const rules = { ignore: ['lixo'], optOutTopic: 'portfolio-ignore', max: 12, profileRepo: 'MatheusAnsel' };
const curated = ['MatheusAnsel/syre'];

describe('isDiscoverable', () => {
  it('aceita repositorio publico, proprio e novo', () => {
    expect(isDiscoverable(repo(), rules, curated)).toBe(true);
  });
  it('recusa privado, fork e arquivado', () => {
    expect(isDiscoverable(repo({ private: true }), rules, curated)).toBe(false);
    expect(isDiscoverable(repo({ fork: true }), rules, curated)).toBe(false);
    expect(isDiscoverable(repo({ archived: true }), rules, curated)).toBe(false);
  });
  it('recusa o repositorio do perfil e os ignorados (sem diferenciar maiusculas)', () => {
    expect(isDiscoverable(repo({ name: 'matheusansel', full_name: 'MatheusAnsel/matheusansel' }), rules, curated)).toBe(false);
    expect(isDiscoverable(repo({ name: 'Lixo', full_name: 'MatheusAnsel/Lixo' }), rules, curated)).toBe(false);
  });
  it('recusa o que ja e um projeto curado', () => {
    expect(isDiscoverable(repo({ name: 'syre', full_name: 'matheusansel/SYRE' }), rules, curated)).toBe(false);
  });
  it('o topico portfolio-ignore esconde o repositorio', () => {
    expect(isDiscoverable(repo({ topics: ['react', 'portfolio-ignore'] }), rules, curated)).toBe(false);
  });
});

describe('buildDiscovered', () => {
  const md = `# Meu App: gestão de estoque

> **Status: Fase 1 em andamento.** Ja existe a API.

Aplicativo web para controlar o estoque de uma loja pequena, com cadastro de produtos e alertas de reposição.

## Stack
- Next.js, Prisma e PostgreSQL
`;
  it('monta titulo, descricao, status, stack e demo a partir do README e do repo', () => {
    const d = buildDiscovered(repo({ homepage: 'meuapp.vercel.app', topics: ['docker'] }), md)!;
    expect(d.title).toBe('Meu App: gestão de estoque');
    expect(d.pitch).toMatch(/^Aplicativo web para controlar o estoque/);
    expect(d.status).toBe('Fase 1 em andamento');
    expect(d.stack).toEqual(['Next.js', 'Prisma', 'PostgreSQL', 'Docker']);
    expect(d.demo).toBe('https://meuapp.vercel.app/');
    expect(d.id).toBe('novo-projeto');
    expect(d.language).toBe('TypeScript');
  });
  it('sem linha de status usa um status neutro', () => {
    expect(buildDiscovered(repo(), md.replace(/> \*\*Status.*\n/, ''))!.status).toBe('Repositório público');
  });
  it('README sem descricao util nao publica o projeto ainda', () => {
    expect(buildDiscovered(repo(), '# X\n\n## Instalacao\n- npm i')).toBeUndefined();
  });
  it('sem titulo no README usa o nome do repositorio', () => {
    expect(buildDiscovered(repo({ name: 'meu-app-legal' }), 'Aplicativo muito legal para organizar tarefas pessoais e metas semanais.')!.title).toBe('meu app legal');
  });
  it('demo invalido e descartado e emojis saem do texto', () => {
    const d = buildDiscovered(repo({ homepage: 'javascript:alert(1)' }), '# 🚀 App\n\nSistema ✅ completo para gerenciar clientes, pedidos e entregas de uma loja.')!;
    expect(d.demo).toBeUndefined();
    expect(d.title).toBe('App');
    expect(d.pitch).toBe('Sistema completo para gerenciar clientes, pedidos e entregas de uma loja.');
  });
  it('parseStatus e slugify', () => {
    expect(parseStatus('> **Status: Beta.**')).toBe('Beta');
    expect(parseStatus('sem status')).toBeUndefined();
    expect(slugify('Sistema Para Ação!')).toBe('sistema-para-acao');
  });
});

describe('repositorios descobertos publicados (projects.synced.json)', () => {
  it('nenhum repetido nem igual a um projeto curado, e todos publicos do dono', () => {
    const curatedRepos = syncSources.map((s) => s.repo.toLowerCase());
    const seen = new Set<string>();
    discovered.forEach((d) => {
      expect(seen.has(d.repo), d.repo).toBe(false);
      seen.add(d.repo);
      expect(curatedRepos, d.repo).not.toContain(d.repo.toLowerCase());
      expect(d.repo.startsWith(`${discovery.owner}/`), d.repo).toBe(true);
      expect(d.repo.toLowerCase(), d.repo).not.toBe(`${discovery.owner}/${discovery.profileRepo}`.toLowerCase());
      expect(d.pitch.length, d.repo).toBeGreaterThanOrEqual(40);
      expect(d.pitch + d.title + d.status, d.repo).not.toMatch(/[\p{Extended_Pictographic}<>]/u);
      if (d.demo) expect(d.demo, d.repo).toMatch(/^https:\/\//);
      d.stack.forEach((t) => expect(KNOWN_TECH.map(([n]) => n), `${d.repo}: ${t}`).toContain(t));
    });
    expect(discovered.length).toBeLessThanOrEqual(discovery.max);
  });
});

describe('README do perfil: Projetos em destaque', () => {
  const PERFIL = `# Fulano

## Projetos em destaque

<table>
<tr>
<td width="50%" valign="top">
<a href="https://demo.vercel.app"><img src="assets/projetos/a.jpg" alt="Tela inicial do projeto A" width="100%"></a>
<h3>Projeto A</h3>
<b>Cliente real, em produção.</b> Gestão de pedidos com <code>RLS</code> e testes automatizados.
<br><br>
<sub>Next.js 15 · TypeScript · PostgreSQL · GraphQL</sub>
<br><br>
<a href="https://demo.vercel.app"><img src="https://img.shields.io/badge/Demo-2ea44f" alt="Demo"></a>
<a href="https://github.com/Fulano/projeto-a"><img src="https://img.shields.io/badge/Codigo-24292f" alt="Código"></a>
</td>
<td>
<h3>Sem link de codigo</h3>
Descrição longa o bastante para passar do mínimo de caracteres.
</td>
<td>
<a href="https://github.com/Fulano/projeto-b">x</a>
<h3>Projeto B</h3>
API de agendamento multi-tenant com documentação OpenAPI.
</td>
</tr>
</table>

## Sobre mim

<table><tr><td><h3>Nao e projeto</h3>Texto fora da secao. <a href="https://github.com/Fulano/c">c</a></td></tr></table>
`;

  it('le os cartoes na ordem, so dentro da secao, e descarta os sem link de codigo', () => {
    const f = parseProfileFeatured(PERFIL);
    expect(f.map((x) => x.repo)).toEqual(['Fulano/projeto-a', 'Fulano/projeto-b']);
    expect(f[0]).toEqual({
      repo: 'Fulano/projeto-a',
      title: 'Projeto A',
      pitch: 'Cliente real, em produção. Gestão de pedidos com RLS e testes automatizados.',
      stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'GraphQL'],
      demo: 'https://demo.vercel.app/',
      cover: { path: 'assets/projetos/a.jpg', alt: 'Tela inicial do projeto A' },
    });
    expect(f[1].demo).toBeUndefined();
    expect(f[1].cover).toBeUndefined();
  });

  it('README sem a secao nao gera destaques', () => {
    expect(parseProfileFeatured('# Fulano\n\nTexto.')).toEqual([]);
  });

  it('os dados sincronizados do perfil apontam para repositorios curados e definem a ordem do site', () => {
    const featured = synced.profile?.featured ?? [];
    expect(featured.length).toBeGreaterThan(0);
    featured.forEach((f) => expect(syncSources.some((s) => s.repo.toLowerCase() === f.repo.toLowerCase()), f.repo).toBe(true));
    const ids = featured.map((f) => syncSources.find((s) => s.repo.toLowerCase() === f.repo.toLowerCase())!.id);
    expect(projects.slice(0, ids.length).map((p) => p.id)).toEqual(ids);
    featured.forEach((f) => expect(projects.find((p) => p.title === f.title)?.pitch).toBe(f.pitch));
  });
});
