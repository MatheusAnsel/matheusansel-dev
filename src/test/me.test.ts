import { describe, expect, it } from 'vitest';
import { buildMe } from '@/content/me';

describe('me.json', () => {
  const me = buildMe();
  it('traz identidade e links do site', () => {
    expect(me.cargo).toBe('Analista de Sistemas e Desenvolvedor Full Stack');
    expect(me.links.portfolio).toBe('https://matheusansel.com');
    expect(me.emProducao).toMatch(/oficina/);
  });
  it('conta os testes que o site declara', () => {
    const t = (id: string) => me.projetos.find((p) => p.id === id)?.testes;
    expect(t('syre')?.total).toBeGreaterThanOrEqual(280);
    expect(t('itsm')).toEqual({ total: 306, aproximado: true });
    expect(t('brasil-econ')).toEqual({ total: 96, aproximado: false });
    expect(t('oficina')).toBeUndefined();
  });
});
