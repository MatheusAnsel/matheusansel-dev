import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import { pageFor } from "./lib/route";
// Fontes hospedadas no proprio site (so o subconjunto latino, que cobre o portugues): sem
// requisicao ao Google Fonts, e o texto aparece com a fonte certa mais cedo.
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/inter/latin-700.css";
import "@fontsource/inter/latin-800.css";
import "./index.css";
import { initPerfTier } from "./lib/perf";
import { applyDocumentLang } from "./lib/lang";

// Antes do primeiro desenho: define o modo leve se o navegador nao tem GPU.
// No modo leve a cortina de abertura nem chega a aparecer.
if (initPerfTier() === 'lite') document.documentElement.classList.remove('intro');
// Quem ja escolheu ingles numa visita anterior abre o site direto em ingles (lang, titulo e descricao).
applyDocumentLang();

// No build, o #root ja vem com a pagina pre-renderizada (Home ou /servicos): o React hidrata em vez de
// apagar e redesenhar, e o texto do topo aparece sem esperar o JavaScript (melhor LCP no celular). Em dev
// ou na pagina 404 (dist/404.html, servida com status 404 pelo Cloudflare Pages), desenha do zero.
const container = document.getElementById("root")!;
if (container.firstElementChild && pageFor(window.location.pathname) !== "notFound") {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
