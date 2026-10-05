import { describe, expect, it } from 'vitest';
import { buildEntry, capText, cleanText, extractStack, KNOWN_TECH, normalizeDemo, parseReadme, parseTests } from '@/lib/readmeSync';
import { synced } from '@/content/synced';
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

  it('o Telecall nunca recebe demo (a demonstracao na AWS saiu do ar)', () => {
    expect(synced.projects.telecall.demo).toBeUndefined();
    expect(projects.find((p) => p.id === 'telecall')!.demo).toBeUndefined();
  });

  it('o numero de testes do site e o do README sincronizado', () => {
    const t = synced.projects.syre.tests!;
    expect(t.backend + t.frontend).toBe(t.total);
    const point = projects.find((p) => p.id === 'syre')!.points.find((pt) => pt.tag === 'Testes')!;
    expect(point.text).toContain(String(t.total));
  });
});
