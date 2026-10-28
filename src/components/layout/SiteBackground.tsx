/**
 * Fundo fixo do site inteiro: preto liso, sem imagem nem video atras do texto. O conteudo
 * (projetos e capturas reais) fica com toda a atencao, e o site carrega mais leve.
 */
export function SiteBackground() {
  return <div aria-hidden className="pointer-events-none fixed inset-0 z-0 bg-background" />;
}
