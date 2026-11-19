// Resumo do portfolio em JSON, publicado em /me.json no build (scripts/prerender.ts).
// O README do perfil no GitHub (MatheusAnsel/MatheusAnsel) le este arquivo todo dia para montar o
// terminal animado e o painel de testes. Nao escreva nada aqui que nao esteja no resto do site:
// tudo sai de profile.ts, content.ts e projects.ts.
import { heroContent } from './content';
import { developerInfo } from './profile';
import { projects, type Project } from './projects';
import { qualityStats } from './stack';

export interface MeProject {
  id: string;
  nome: string;
  status: string;
  stack: string[];
  repo?: string;
  demo?: string;
  /** Testes automatizados, como o site informa. "aproximado" quando o texto diz "mais de"/"cerca de". */
  testes?: { total: number; aproximado: boolean };
}

/** Numero de testes que o ponto "Testes" do projeto declara. Sem numero no texto, nada. */
export function testsOf(p: Project): MeProject['testes'] {
  if (p.id === 'syre') return { total: qualityStats.syreTotal, aproximado: false };
  const text = p.points.find((pt) => pt.tag === 'Testes')?.text;
  if (!text) return undefined;
  // "290 testes: 259 ... e 31 ..." -> o total vem antes dos dois-pontos.
  const head = text.match(/^(\d+)\s+testes\s*:/i);
  if (head) return { total: Number(head[1]), aproximado: false };
  const nums = [...text.matchAll(/(\d+)\s+(?:testes?|de integra|no navegador|unit|no front)/gi)].map((m) => Number(m[1]));
  if (!nums.length) return undefined;
  return { total: nums.reduce((a, b) => a + b, 0), aproximado: /mais de|cerca de/i.test(text) };
}

export function buildMe() {
  const emProducao = heroContent.proof.find((p) => p.label === 'Em produção')?.text;
  return {
    nome: developerInfo.name,
    cargo: developerInfo.role,
    local: developerInfo.location,
    stack: developerInfo.stackLine,
    disponivel: developerInfo.availability,
    ...(emProducao ? { emProducao } : {}),
    links: {
      portfolio: developerInfo.socials.portfolio,
      github: developerInfo.socials.github,
      linkedin: developerInfo.socials.linkedin,
      email: developerInfo.email,
    },
    projetos: projects.map(
      (p): MeProject => ({
        id: p.id,
        nome: p.title,
        status: p.status,
        stack: p.stack,
        ...(p.repo ? { repo: p.repo } : {}),
        ...(p.demo ? { demo: p.demo } : {}),
        ...(testsOf(p) ? { testes: testsOf(p) } : {}),
      }),
    ),
  };
}
