/** O site tem uma pagina so: "/" e a Home; qualquer outro caminho e 404 (sem roteador). */
export const isHomePath = (pathname: string) => pathname === '/' || pathname === '/index.html';
