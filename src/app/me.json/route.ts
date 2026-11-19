import { buildMe } from '@/content/me';

// /me.json: resumo do portfolio que o README do perfil no GitHub le todo dia. Gerado no build
// (arquivo estatico em dist/me.json); nada roda em servidor.
export const dynamic = 'force-static';

export function GET() {
  return Response.json({ ...buildMe(), geradoEm: new Date().toISOString() });
}
