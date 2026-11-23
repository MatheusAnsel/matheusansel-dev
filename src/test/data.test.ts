import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  aboutBullets, allCvOptions, certifications, cvOptions, developerInfo, education, experience, heroContent, navLinks, projects,
  moreProjects, qualityStats, securityContent, securityStages, stackLayers, stackRelations, workStyle,
} from '@/content';
import { techIcons } from '@/lib/techIcons';

const root = resolve(__dirname, '../..');

// Repositorios publicos da conta no GitHub. Se um projeto apontar para outro nome,
// o link publicado no portfolio quebra (404) para quem visita.
const PUBLIC_REPOS = ['syre', 'Sistema-para-oficina', 'ITSM', 'brasil-econ-dashboard', 'streamer-landing-page', 'Ecanbuy'];
// Ficaram privados em 18/11/2026: nenhum link do site pode apontar para eles.
const PRIVATE_REPOS = ['borrachariasilva', 'ConnectCall'];

describe('dados do portfolio', () => {
  it('e-mail e links sociais sao validos', () => {
    expect(developerInfo.email).toMatch(/^[^@\s]+@[^@\s]+\.[^@\s]+$/);
    expect(developerInfo.socials.github).toMatch(/^https:\/\/github\.com\/[\w-]+$/);
    expect(developerInfo.socials.linkedin).toMatch(/^https:\/\/(www\.)?linkedin\.com\/in\//);
  });

  it('os PDFs dos curriculos existem em public/', () => {
    expect(existsSync(resolve(root, 'public', developerInfo.cvUrl.replace(/^\//, '')))).toBe(true);
    // Link antigo, que pode estar em candidaturas ja enviadas: continua abrindo.
    expect(existsSync(resolve(root, 'public', 'cv-matheus-ansel.pdf'))).toBe(true);
  });

  it('o site mostra so os curriculos dos cargos-alvo; os outros PDFs continuam no ar para mandar por link', () => {
    expect(cvOptions.map((c) => c.id)).toEqual(['desenvolvedor', 'analista-sistemas']);
    allCvOptions.forEach((c) => {
      expect(existsSync(resolve(root, 'public', c.href.replace(/^\//, ''))), c.label).toBe(true);
    });
    expect(new Set(cvOptions.map((c) => c.href)).size).toBe(cvOptions.length);
    cvOptions.forEach((c) => {
      expect(existsSync(resolve(root, 'public', c.href.replace(/^\//, ''))), c.label).toBe(true);
    });
    expect(cvOptions.map((c) => c.href)).toContain(developerInfo.cvUrl);
  });

  it('o conteudo nao repete o que foi corrigido (impressoras, barbearia entregue, comercio)', () => {
    const texto = JSON.stringify({ aboutBullets, experience });
    expect(texto).not.toMatch(/impressora|pequenos neg[oó]cios|barbearia|Comércio digital/i);
  });

  it('todo link de repositorio aponta para um repositorio publico existente', () => {
    projects.forEach((p) => {
      if (!p.repo) return;
      const name = p.repo.replace('https://github.com/MatheusAnsel/', '');
      expect(PUBLIC_REPOS, p.title).toContain(name);
    });
  });

  it('projetos seguem a ordem da vitrine do perfil do GitHub e os de fora dela vem depois', () => {
    expect(projects.map((p) => p.id)).toEqual(['oficina', 'syre', 'itsm', 'brasil-econ', 'jotajogadbd', 'silva-pneus', 'ecanbuy', 'barbearia']);
  });

  it('demos usam https, ids e titulos nao se repetem e cada projeto traz arquitetura ou achados', () => {
    projects.forEach((p) => {
      if (p.demo) expect(p.demo, p.title).toMatch(/^https:\/\//);
      expect(p.stack.length, p.title).toBeGreaterThan(0);
      expect(p.points.length, p.title).toBeGreaterThan(0);
      expect(Boolean(p.layers?.length || p.findings?.length), p.title).toBe(true);
    });
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
    expect(new Set(projects.map((p) => p.title)).size).toBe(projects.length);
  });

  it('capturas so existem quando sao reais: todas tem alt, dimensoes e o arquivo no repositorio', () => {
    projects.forEach((p) => {
      (p.shots ?? []).forEach((s) => {
        expect(s.alt.length, p.title).toBeGreaterThan(10);
        expect(s.width && s.height, p.title).toBeTruthy();
        expect(s.src, p.title).toMatch(/\.(webp|png|jpe?g)$/);
      });
      if (p.shots?.length) expect(p.shotKind, p.title).toBeDefined();
    });
  });

  it('o projeto de codigo privado e apresentado como nao publico e sem link de repositorio', () => {
    const b = projects.find((p) => p.id === 'barbearia')!;
    expect(b.repo).toBeUndefined();
    expect(b.status.toLowerCase()).toContain('não público');
  });

  it('o rotulo de codigo bate com o repositorio: link => "público", sem link => "não público"', () => {
    for (const p of projects) {
      const s = p.status.toLowerCase();
      if (p.repo) expect(s, p.title).not.toContain('não público');
      else if (/código/.test(s)) expect(s, p.title).toContain('não público');
    }
    const ecan = projects.find((p) => p.id === 'ecanbuy')!;
    expect(ecan.repo).toBe('https://github.com/MatheusAnsel/Ecanbuy');
    expect(ecan.shotsCaption?.toLowerCase()).not.toContain('não é público');
  });

  it('nenhum projeto ou cartao linka repositorio privado (o visitante veria 404)', () => {
    const links = [...projects.map((p) => p.repo ?? ''), ...moreProjects.map((p) => p.repo)].join(' ').toLowerCase();
    PRIVATE_REPOS.forEach((r) => expect(links, r).not.toContain(r.toLowerCase()));
    const silva = projects.find((p) => p.id === 'silva-pneus')!;
    expect(silva.repo).toBeUndefined();
    expect(silva.status.toLowerCase()).toContain('não público');
    expect(silva.shots?.[0].src).toMatch(/^\/shots\//);
    expect(existsSync(resolve(root, 'public', silva.shots![0].src.replace(/^\//, '')))).toBe(true);
  });

  it('o Telecall nao aparece no site (repositorio privado) nem em destaque', () => {
    expect(projects.some((p) => p.id === 'telecall')).toBe(false);
    expect(moreProjects.some((p) => p.id === 'telecall')).toBe(false);
    const corpus = JSON.stringify({ heroContent, securityStages, securityContent }).toLowerCase();
    expect(corpus).not.toContain('telecall');
  });

  it('tecnologias de marca exibidas tem icone mapeado', () => {
    const branded = ['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker', 'Prisma', 'PHP', 'MySQL'];
    const shown = new Set(projects.flatMap((p) => p.stack));
    branded.filter((b) => shown.has(b)).forEach((b) => expect(techIcons[b], b).toBeDefined());
  });

  it('links do menu sao ancoras', () => {
    navLinks.forEach((l) => expect(l.href).toMatch(/^#[\w-]+$/));
  });

});

describe('Stack (arquitetura viva)', () => {
  const nodes = stackLayers.flatMap((l) => l.nodes);
  const ids = new Set(nodes.map((n) => n.id));
  const projectIds = new Set(projects.map((p) => p.id));

  it('ids de tecnologia sao unicos e cada uma tem ao menos um projeto que a comprova', () => {
    expect(ids.size).toBe(nodes.length);
    nodes.forEach((n) => {
      expect(n.usedIn.length, n.label).toBeGreaterThan(0);
      n.usedIn.forEach((p) => expect(projectIds.has(p), `${n.label} -> ${p}`).toBe(true));
    });
  });

  it('toda conexao liga duas tecnologias que existem', () => {
    stackRelations.forEach(([a, b]) => {
      expect(ids.has(a), a).toBe(true);
      expect(ids.has(b), b).toBe(true);
      expect(a).not.toBe(b);
    });
  });

  it('segue as cinco camadas pedidas', () => {
    expect(stackLayers.map((l) => l.id)).toEqual(['frontend', 'apis', 'dados', 'seguranca', 'infra']);
  });

  it('a camada de seguranca cobre os conceitos pedidos', () => {
    const labels = stackLayers.flatMap((l) => l.nodes.map((n) => n.label.toLowerCase())).join(' ');
    ['refresh token rotativo', 'perfis de acesso', 'rls', 'hmac', 'rate limiting', 'jwt'].forEach((c) => {
      expect(labels, c).toContain(c);
    });
    // Itens basicos demais para destaque de seguranca.
    ['bcrypt', 'helmet', 'cors'].forEach((c) => expect(labels, c).not.toContain(c));
    expect(securityStages.length).toBeGreaterThanOrEqual(4);
  });

  it('usa a infraestrutura real: Render e Supabase, nunca Railway', () => {
    const corpus = JSON.stringify({ stackLayers, projects }).toLowerCase();
    expect(corpus).not.toContain('railway');
    expect(corpus).toContain('render');
    expect(corpus).toContain('supabase');
  });
});

describe('coerencia com LinkedIn e GitHub', () => {
  const corpus = JSON.stringify({ aboutBullets, experience, education, certifications, developerInfo, projects, workStyle });
  const lower = corpus.toLowerCase();

  it('nao usa a palavra "freelancer" (o perfil usa "Autonomo")', () => {
    expect(lower).not.toContain('freelancer');
  });

  it('nao afirma clientes em financas ou telecom (Syre e Telecall nao foram entregas a clientes)', () => {
    expect(lower).not.toMatch(/clientes? (reais )?(em|de) (serviços, )?finanças/);
    expect(lower).not.toContain('telecomunicações');
  });

  it('nao se apresenta acima do proprio nivel', () => {
    ['sênior', 'senior', 'especialista', 'arquiteto de software', 'software architect'].forEach((w) => {
      expect(lower, w).not.toContain(w);
    });
  });

  it('nao usa metricas de efeito sem evidencia', () => {
    ['99%', '10x', 'enterprise', 'cobertura de'].forEach((w) => expect(lower, w).not.toContain(w));
  });

  it('o numero de testes do Syre e coerente (back-end + front-end = total) em todo o site', () => {
    expect(qualityStats.parts.reduce((s, p) => s + p.value, 0)).toBe(qualityStats.total);
    const syre = String(qualityStats.syreTotal);
    expect(projects.find((p) => p.id === 'syre')!.points.some((pt) => pt.text.includes(syre))).toBe(true);
    const global = String(qualityStats.total);
    expect(heroContent.proof.some((x) => x.text.includes(global))).toBe(true);
  });

  it('o cargo do hero e o mesmo do perfil do GitHub', () => {
    expect(developerInfo.role).toBe('Analista de Sistemas e Desenvolvedor Full Stack');
    expect(developerInfo.stackLine).toEqual(['Node.js', 'TypeScript', 'React', 'PostgreSQL']);
  });

  it('inclui a formacao pela UNISUAM e nao usa o selo da NASA como destaque', () => {
    const corpus = JSON.stringify({ aboutBullets, certifications, experience }).toLowerCase();
    expect(corpus).not.toMatch(/nasa|space apps|galactic/);
    expect(education.institution).toContain('UNISUAM');
  });

  it('a mensagem sobre IA deixa claro que as decisoes tecnicas continuam sendo dele', () => {
    expect(workStyle.ai).toMatch(/arquitetura/);
    expect(workStyle.ai).toMatch(/segurança/);
    expect(workStyle.ai).toMatch(/testes/);
  });
});
