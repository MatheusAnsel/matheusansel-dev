/**
 * Inlina o CSS crítico no HTML pré-renderizado usando Critters.
 * Roda depois do prerender:
 *
 *   vite build && vite-node scripts/prerender.ts && vite-node scripts/inline-critical-css.ts
 *
 * Lê dist/index.html, extrai o CSS necessário para a renderização inicial (above the fold),
 * insere um <style> inline no <head> e converte o <link> do CSS completo para carregamento
 * assíncrono (media="print" onload="this.media='all'"), eliminando o bloqueio de renderização.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import Critters from 'critters';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const indexPath = `${dist}index.html`;

const html = readFileSync(indexPath, 'utf-8');

const critters = new Critters({
  path: dist,
  // Inlina o CSS crítico e converte o restante para carregamento assíncrono.
  preload: 'media',
  // Inclui regras de keyframes referenciadas pelo CSS crítico.
  inlineFonts: false,
  // Comprime o CSS inline removendo espaços desnecessários.
  compress: true,
  // Loga warnings mas não falha o build.
  logLevel: 'warn',
});

const result = await critters.process(html);

writeFileSync(indexPath, result);

const inlineMatch = result.match(/<style[^>]*>([\s\S]*?)<\/style>/);
const inlineSize = inlineMatch ? (inlineMatch[1].length / 1024).toFixed(1) : '?';
console.log(`Critical CSS inlined: ~${inlineSize} kB inline, restante carregado de forma assíncrona.`);
