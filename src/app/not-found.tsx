import NotFound from '@/views/NotFound';

// Vira dist/404.html no build; o Cloudflare Pages a entrega com status 404 em caminhos que nao existem.
// O Next ja marca esta pagina com noindex.
export default function NotFoundPage() {
  return <NotFound />;
}
