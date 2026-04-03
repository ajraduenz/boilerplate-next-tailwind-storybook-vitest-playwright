import path from "node:path";
import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

/**
 * Configuração do Vitest com DOIS projetos de teste:
 *
 * 1) "unit" — testes rápidos em jsdom (arquivos *.test.ts / *.test.tsx).
 *    Rode: `npm run test:unit` ou `npx vitest --project unit`
 *    - Ideal para funções puras e componentes com @testing-library/react.
 *    - `userEvent` e `render()` simulam o DOM sem abrir navegador real.
 *
 * 2) "storybook" — integração oficial: cada Story vira teste no Chromium via Playwright.
 *    Rode: `npm run test:storybook` ou `npx vitest --project storybook`
 *    - Útil para validar stories visualmente e com addon a11y.
 *    - Docs: https://storybook.js.org/docs/writing-tests/integrations/vitest-addon
 *
 * Comando geral interativo: `npx vitest` (executa ambos os projetos).
 */
const dirname =
  typeof __dirname !== "undefined" ? __dirname : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(dirname, "./src"),
    },
  },
  test: {
    projects: [
      {
        plugins: [react()],
        test: {
          name: "unit",
          environment: "jsdom",
          setupFiles: [path.join(dirname, "vitest.setup.ts")],
          include: ["src/**/*.{test,spec}.{ts,tsx}"],
          /** Exclui stories e pasta e2e — não são testes unitários */
          exclude: ["**/node_modules/**", "**/.storybook/**", "e2e/**"],
        },
      },
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: path.join(dirname, ".storybook"),
          }),
        ],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: "chromium" }],
          },
        },
      },
    ],
  },
});
