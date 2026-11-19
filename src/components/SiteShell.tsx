'use client';

import type { ReactNode } from 'react';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { Layout } from '@/components/layout/Layout';
import { SkipToContent } from '@/components/ui/SkipToContent';
import { initPerfTier } from '@/lib/perf';
import { applyDocumentLang } from '@/lib/lang';

// Roda uma vez no navegador, quando este modulo carrega (antes de o React hidratar a pagina):
// - modo leve se o navegador nao tem GPU (sem a cortina de abertura);
// - quem ja escolheu ingles numa visita anterior ve o site em ingles (lang, titulo e descricao).
// No build (pre-render no servidor) nada disso roda: o HTML sai em portugues e no modo completo.
if (typeof window !== 'undefined') {
  if (initPerfTier() === 'lite') document.documentElement.classList.remove('intro');
  applyDocumentLang();
}

/**
 * Casca do site no cliente: tela de erro, link de pular para o conteudo, cabecalho, rodape e efeitos.
 * Tudo que tem estado ou evento de navegador fica daqui para baixo; o layout do App Router
 * (src/app/layout.tsx) so cuida do <head> e da cortina de abertura.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <SkipToContent />
      <Layout>{children}</Layout>
    </ErrorBoundary>
  );
}
