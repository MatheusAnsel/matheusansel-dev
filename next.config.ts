import type { NextConfig } from 'next';

/**
 * Site 100% estatico: `next build` gera HTML, CSS e JS em dist/ (o mesmo diretorio que o
 * Cloudflare Pages ja publica), sem servidor Node em producao. Depois do build,
 * scripts/postbuild.ts confere o HTML, ajusta a pagina 404 e grava os hashes da CSP.
 */
const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'dist',
  reactStrictMode: true,
  poweredByHeader: false,
  // Sem otimizador de imagens (precisaria de servidor): as imagens ja saem em WebP do repositorio.
  images: { unoptimized: true },
  // O `next dev` nao cria AGENTS.md no repositorio.
  agentRules: false,
};

export default nextConfig;
