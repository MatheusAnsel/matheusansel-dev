import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { DEMO_HEALTH, resetWokenDemos, wakeDemo } from '@/lib/wakeDemo';
import { projects } from '@/content';

const headers = readFileSync(resolve(__dirname, '../../public/_headers'), 'utf8');

describe('acordar a API das demos', () => {
  beforeEach(() => resetWokenDemos());

  it('faz uma unica requisicao por API por visita, sem ler a resposta', () => {
    const f = vi.fn().mockResolvedValue(new Response(null));
    expect(wakeDemo('itsm', f)).toBe(true);
    expect(wakeDemo('itsm', f)).toBe(false);
    expect(f).toHaveBeenCalledTimes(1);
    expect(f).toHaveBeenCalledWith(DEMO_HEALTH.itsm, expect.objectContaining({ mode: 'no-cors', credentials: 'omit' }));
  });

  it('projeto sem API nao gera requisicao', () => {
    const f = vi.fn();
    expect(wakeDemo('jotajogadbd', f)).toBe(false);
    expect(f).not.toHaveBeenCalled();
  });

  it('falha de rede nao quebra a pagina', async () => {
    const f = vi.fn().mockRejectedValue(new TypeError('offline'));
    expect(() => wakeDemo('syre', f)).not.toThrow();
    await Promise.resolve();
  });

  it('cada API acordada esta liberada no connect-src da CSP e pertence a um projeto com demo', () => {
    const csp = headers.match(/connect-src ([^;]+);/)![1];
    for (const [id, url] of Object.entries(DEMO_HEALTH)) {
      expect(csp, id).toContain(new URL(url).origin);
      expect(new URL(url).protocol).toBe('https:');
      expect(projects.find((p) => p.id === id)?.demo, id).toBeTruthy();
    }
  });
});
