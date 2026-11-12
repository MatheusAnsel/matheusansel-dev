import { createRoot } from "react-dom/client";
import App from "./App.tsx";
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

createRoot(document.getElementById("root")!).render(<App />);
