import { createRoot } from "react-dom/client";
import App from "./App.tsx";
// Fontes hospedadas no proprio site (so o subconjunto latino, que cobre o portugues): sem
// requisicao ao Google Fonts, e o texto aparece com a fonte certa mais cedo.
import "@fontsource/inter/latin-400.css";
import "@fontsource/inter/latin-500.css";
import "@fontsource/inter/latin-600.css";
import "@fontsource/source-serif-4/latin-500.css";
import "@fontsource/source-serif-4/latin-600.css";
import "./index.css";
import { initPerfTier } from "./lib/perf";

// Antes do primeiro desenho: define o modo leve se o navegador nao tem GPU.
initPerfTier();

createRoot(document.getElementById("root")!).render(<App />);
