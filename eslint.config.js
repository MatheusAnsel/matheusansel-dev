import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Regras do Next.js (Core Web Vitals, React, hooks, acessibilidade) e do TypeScript.
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(["dist/**", ".next/**", "next-env.d.ts", "node_modules/**"]),
  {
    rules: {
      // Export estatico com images.unoptimized: <Image> do Next viraria o mesmo <img>, sem ganho.
      // As imagens ja tem width/height, loading="lazy" e WebP.
      "@next/next/no-img-element": "off",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_", destructuredArrayIgnorePattern: "^_" }],
    },
  },
]);
