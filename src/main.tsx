import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { initPerfTier } from "./lib/perf";

// Antes do primeiro desenho: define o modo leve se o navegador nao tem GPU.
initPerfTier();

createRoot(document.getElementById("root")!).render(<App />);
