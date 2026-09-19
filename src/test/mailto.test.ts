import { describe, expect, it } from 'vitest';
import { buildMailto } from '@/lib/mailto';

const base = { to: 'contato@exemplo.com', subject: 'Contato pelo portfólio' };

describe('buildMailto', () => {
  it('codifica o assunto', () => {
    const url = buildMailto({ ...base, name: 'Ana', email: 'ana@x.com', message: 'oi' });
    expect(url.startsWith('mailto:contato@exemplo.com?subject=')).toBe(true);
    expect(url).toContain(encodeURIComponent('Contato pelo portfólio'));
  });

  it('nao deixa &, # ou quebras de linha do visitante quebrarem o link', () => {
    const url = buildMailto({
      ...base,
      name: 'Ana & Cia #1',
      email: 'ana@x.com',
      message: 'Linha 1\nLinha 2 & mais=teste',
    });
    // Depois do "?" so pode haver dois parametros: subject e body.
    const query = url.split('?')[1];
    expect(query.split('&')).toHaveLength(2);
    expect(url).not.toContain('#');

    const params = new URLSearchParams(query);
    const body = params.get('body') ?? '';
    expect(body).toContain('Nome: Ana & Cia #1');
    expect(body).toContain('Linha 2 & mais=teste');
  });

  it('preserva acentos ao decodificar', () => {
    const url = buildMailto({ ...base, name: 'João', email: 'joao@x.com', message: 'Olá, tudo bem?' });
    const body = new URLSearchParams(url.split('?')[1]).get('body');
    expect(body).toContain('Nome: João');
    expect(body).toContain('Olá, tudo bem?');
  });
});
