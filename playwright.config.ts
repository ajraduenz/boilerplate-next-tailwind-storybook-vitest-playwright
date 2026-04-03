import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright — testes E2E (ponta a ponta) no navegador real.
 *
 * Diferença resumida:
 * - Vitest + Testing Library: rápido, DOM simulado (jsdom) ou browser via addon Vitest.
 * - Playwright E2E: abre o site como usuário (cliques, navegação, rede).
 *
 * Fluxo típico:
 * 1) `npm run dev` sobe o Next em http://127.0.0.1:3000
 * 2) `npm run test:e2e` inicia o servidor (webServer) e roda os arquivos em /e2e
 *
 * Seletores: prefira roles e texto acessível (getByRole, getByText) em vez de só CSS.
 * Docs: https://playwright.dev/docs/intro
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "on-first-retry",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
