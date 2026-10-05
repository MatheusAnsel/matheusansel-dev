import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, fireEvent } from '@testing-library/react';
import { Analytics } from '@/components/common/Analytics';
import { TRACK_EVENT, resetTrackOnce, track, trackOnce } from '@/lib/analytics';

const events: { name: string; props: Record<string, unknown> }[] = [];
const listener = (e: Event) => events.push((e as CustomEvent).detail);

beforeEach(() => {
  events.length = 0;
  resetTrackOnce();
  window.addEventListener(TRACK_EVENT, listener);
});
afterEach(() => {
  window.removeEventListener(TRACK_EVENT, listener);
  delete window.plausible;
  delete window.dataLayer;
});

describe('medicao', () => {
  it('track emite o evento DOM e chama provedores presentes', () => {
    const plausible = vi.fn();
    window.plausible = plausible;
    window.dataLayer = [];
    track('cta_click', { id: 'x' });
    expect(events).toEqual([{ name: 'cta_click', props: { id: 'x' } }]);
    expect(plausible).toHaveBeenCalledWith('cta_click', { props: { id: 'x' } });
    expect(window.dataLayer).toEqual([{ event: 'cta_click', id: 'x' }]);
  });

  it('nao quebra sem nenhum provedor', () => {
    expect(() => track('qualquer')).not.toThrow();
  });

  it('trackOnce dispara uma unica vez por chave', () => {
    trackOnce('k', 'project_view', { id: 'syre' });
    trackOnce('k', 'project_view', { id: 'syre' });
    expect(events).toHaveLength(1);
  });

  it('cliques em [data-track] viram cta_click com o id do elemento', () => {
    render(
      <>
        <Analytics />
        <a href="#x" data-track="hero_github"><span>Ver GitHub</span></a>
        <a href="#y">sem rastreio</a>
      </>,
    );
    fireEvent.click(document.querySelector('[data-track] span')!);
    fireEvent.click(document.querySelector('a:not([data-track])')!);
    expect(events).toEqual([{ name: 'cta_click', props: { id: 'hero_github' } }]);
  });
});
