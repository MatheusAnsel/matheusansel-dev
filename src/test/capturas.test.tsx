import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { imageInfo, parseReadmeImages, repoImagePath, shotAlt, type SyncedShot } from '@/lib/readmeSync';
import { shotsFor, type Project } from '@/content/projects';
import { discovered, synced } from '@/content/synced';

const png = (w: number, h: number) => {
  const b = new Uint8Array(33);
  b.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  new DataView(b.buffer).setUint32(16, w);
  new DataView(b.buffer).setUint32(20, h);
  return b;
};

describe('imagens do README', () => {
  it('pega so arquivos do repositorio, na ordem, ignorando badges e sites externos', () => {
    const md = [
      '# Projeto',
      '[![CI](https://github.com/u/r/actions/workflows/ci.yml/badge.svg)](https://github.com/u/r/actions)',
      '![Logo externo](https://example.com/logo.png)',
      '![Painel do sistema com os chamados abertos](docs/painel.png)',
      '<p><img src="./docs/mobile.webp" alt="Tela no celular" width="300"></p>',
      '![Repetida](docs/painel.png)',
      '![Diagrama](docs/arq.svg)',
      '![Fuga](../segredo.png)',
    ].join('\n');
    expect(parseReadmeImages(md, 'Projeto')).toEqual([
      { path: 'docs/painel.png', alt: 'Painel do sistema com os chamados abertos' },
      { path: 'docs/mobile.webp', alt: 'Captura de tela de Projeto: Tela no celular' },
    ]);
  });

  it('aceita caminhos com titulo, <> e query; rejeita "..", data: e esquema desconhecido', () => {
    expect(repoImagePath('docs/a.png "titulo"'.split(' ')[0])).toBe('docs/a.png');
    expect(repoImagePath('<docs/a b.png>')).toBe('docs/a b.png');
    expect(repoImagePath('/docs/a.jpg?raw=true')).toBe('docs/a.jpg');
    expect(repoImagePath('docs/../a.png')).toBeUndefined();
    expect(repoImagePath('data:image/png;base64,AAAA')).toBeUndefined();
    expect(repoImagePath('//cdn.site/a.png')).toBeUndefined();
    expect(repoImagePath('docs/a.gif')).toBeUndefined();
    expect(repoImagePath('docs/a.svg')).toBeUndefined();
  });

  it('texto alternativo: usa o do README se descritivo, senao junta o nome do projeto', () => {
    expect(shotAlt('Fila de chamados com filtro por status', 'ITSM')).toBe('Fila de chamados com filtro por status');
    expect(shotAlt('Painel', 'ITSM')).toBe('Captura de tela de ITSM: Painel');
    expect(shotAlt('', 'ITSM')).toBe('Captura de tela de ITSM');
    expect(shotAlt('', undefined)).toBe('Captura de tela do projeto');
    expect(shotAlt('x'.repeat(300))).toHaveLength(140);
  });

  it('remove emoji e HTML do texto alternativo', () => {
    const [img] = parseReadmeImages('![🚀 Tela **inicial** do <b>sistema</b> web](docs/a.png)');
    expect(img.alt).toBe('Tela inicial do sistema web');
  });
});

describe('tipo e tamanho reais da imagem', () => {
  it('le PNG', () => expect(imageInfo(png(780, 1622))).toEqual({ ext: 'png', width: 780, height: 1622 }));

  it('le JPEG (procura o marcador SOF depois de outros segmentos)', () => {
    const b = new Uint8Array([
      0xff, 0xd8, 0xff, 0xe0, 0x00, 0x04, 0x00, 0x00, // APP0 de 4 bytes
      0xff, 0xc0, 0x00, 0x0b, 0x08, 0x02, 0xbc, 0x06, 0x20, 0x01, 0x01, 0x11, 0x00, // SOF0: 1568 x 700
    ]);
    expect(imageInfo(b)).toEqual({ ext: 'jpg', width: 1568, height: 700 });
  });

  it('le WebP lossy, lossless e estendido', () => {
    const base = (fourcc: string) => {
      const b = new Uint8Array(40);
      b.set([...'RIFF'].map((c) => c.charCodeAt(0)), 0);
      b.set([...'WEBP'].map((c) => c.charCodeAt(0)), 8);
      b.set([...fourcc].map((c) => c.charCodeAt(0)), 12);
      return b;
    };
    const lossy = base('VP8 ');
    lossy[26] = 0x20; lossy[27] = 0x03; lossy[28] = 0x58; lossy[29] = 0x02; // 800 x 600
    expect(imageInfo(lossy)).toEqual({ ext: 'webp', width: 800, height: 600 });
    const ext = base('VP8X');
    ext[24] = 0x1f; ext[25] = 0x03; ext[27] = 0x57; ext[28] = 0x02; // 800 x 600 (valor - 1)
    expect(imageInfo(ext)).toEqual({ ext: 'webp', width: 800, height: 600 });
    const ll = base('VP8L');
    ll[21] = 0x1f; ll[22] = 0x03; // largura-1 = 799
    ll[23] = 0x56; ll[24] = 0x00; // altura-1 = 598 -> bits baixos em 23 e 22
    expect(imageInfo(ll)?.ext).toBe('webp');
  });

  it('recusa arquivo que nao e imagem, mesmo com extensao de imagem, e medidas absurdas', () => {
    expect(imageInfo(new TextEncoder().encode('<svg onload="alert(1)"></svg>'.padEnd(40)))).toBeUndefined();
    expect(imageInfo(new Uint8Array(10))).toBeUndefined();
    expect(imageInfo(png(0, 100))).toBeUndefined();
    expect(imageInfo(png(20000, 100))).toBeUndefined();
  });
});

describe('capturas no site', () => {
  const shot = (w: number, h: number, n = 1): SyncedShot => ({ src: `/synced/x-${n}.png`, alt: 'a', width: w, height: h });
  const base = (kind: Project['shotKind']): Project => ({
    id: 'p', title: 'P', kicker: '', status: '', pitch: '', points: [], stack: [], shotKind: kind,
    shots: [{ src: 'local.webp', alt: 'local', width: 1, height: 1 }],
  });

  it('usa as do README quando ha imagens suficientes com a orientacao do layout', () => {
    expect(shotsFor(base('mobile'), [shot(780, 1600, 1), shot(780, 1400, 2)])?.map((s) => s.src)).toEqual(['/synced/x-1.png', '/synced/x-2.png']);
    expect(shotsFor(base('desktop'), [shot(1440, 900, 1), shot(1440, 900, 2), shot(1440, 900, 3)])).toHaveLength(2);
    expect(shotsFor(base('single'), [shot(1000, 1000)])).toHaveLength(1);
  });

  it('mantem as de src/assets quando faltam imagens ou a orientacao nao serve', () => {
    expect(shotsFor(base('mobile'))?.[0].src).toBe('local.webp');
    expect(shotsFor(base('mobile'), [shot(780, 1600)])?.[0].src).toBe('local.webp');
    expect(shotsFor(base('mobile'), [shot(1440, 900, 1), shot(1440, 900, 2)])?.[0].src).toBe('local.webp');
    expect(shotsFor(base('desktop'), [shot(780, 1600, 1), shot(780, 1600, 2)])?.[0].src).toBe('local.webp');
  });

  it('projeto sem layout de capturas ignora as imagens do README (antes isso travava o sync)', () => {
    const semLayout = { ...base(undefined), shots: undefined };
    expect(shotsFor(semLayout, [shot(1440, 900, 1), shot(1440, 900, 2)])).toBeUndefined();
  });

  it('os arquivos publicados existem, tem o tipo e o tamanho declarados e texto alternativo limpo', () => {
    const all = [...Object.values(synced.projects), ...discovered].flatMap((p) => p.shots ?? []);
    expect(all.length).toBeGreaterThan(0);
    all.forEach((s) => {
      expect(s.src, s.src).toMatch(/^\/synced\/[a-z0-9-]+-\d-[0-9a-f]{8}\.(png|jpg|webp)$/);
      const file = resolve(process.cwd(), `public${s.src}`);
      expect(existsSync(file), s.src).toBe(true);
      const info = imageInfo(readFileSync(file));
      expect(info, s.src).toMatchObject({ width: s.width, height: s.height });
      expect(s.alt, s.src).not.toMatch(/[\p{Extended_Pictographic}<>]/u);
      expect(s.alt.length, s.src).toBeGreaterThan(5);
    });
  });
});

describe('Mais projetos com captura', () => {
  it('mostra a primeira captura do repositorio com dimensoes e texto alternativo', async () => {
    vi.resetModules();
    vi.doMock('@/content/synced', () => ({
      synced: { generatedAt: '', projects: {} },
      syncedTests: undefined,
      testsPoint: () => '',
      profileFeatured: [],
      discovered: [
        {
          id: 'novo', repo: 'MatheusAnsel/novo', title: 'Novo', pitch: 'Um projeto novo com descricao suficiente para aparecer.',
          status: 'Repositório público', stack: [], createdAt: '2026-01-01',
          shots: [{ src: '/synced/novo-1-abcdef12.png', alt: 'Captura de tela de Novo', width: 1440, height: 900 }],
        },
        {
          id: 'sem', repo: 'MatheusAnsel/sem', title: 'Sem', pitch: 'Outro projeto sem nenhuma imagem no README dele.',
          status: 'Repositório público', stack: [], createdAt: '2026-01-02',
        },
      ],
    }));
    const { MoreProjects } = await import('@/components/projects/MoreProjects');
    render(<MoreProjects />);
    const img = screen.getByRole('img', { name: 'Captura de tela de Novo' });
    expect(img).toHaveAttribute('src', '/synced/novo-1-abcdef12.png');
    expect(img).toHaveAttribute('width', '1440');
    expect(img).toHaveAttribute('height', '900');
    expect(screen.queryByRole('img', { name: /de Sem/ })).toBeNull();
    vi.doUnmock('@/content/synced');
  });
});
