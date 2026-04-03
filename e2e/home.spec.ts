import { expect, test } from "@playwright/test";

/**
 * Teste E2E com Playwright.
 *
 * - `test` define um caso; `expect` faz asserções.
 * - use baseURL do playwright.config.ts para paths relativos ("/" = http://127.0.0.1:3000/).
 * - Priorize getByRole / getByText para espelhar uso real e acessibilidade.
 *
 * Docs: https://playwright.dev/docs/writing-tests
 */
test.describe("Página inicial", () => {
  test("exibe o título principal e os cards de ferramentas", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /Boilerplate testes UI Playwright/i }),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: "Storybook" }),
    ).toBeVisible();
    await expect(page.getByRole("heading", { name: "Vitest" })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Playwright" }),
    ).toBeVisible();
  });

  test("link para a página Boilerplate está acessível", async ({ page }) => {
    await page.goto("/");

    const link = page.getByTestId("link-boilerplate-home");
    await expect(link).toBeVisible();
    await link.click();

    await expect(page).toHaveURL(/\/boilerplate$/);
    await expect(
      page.getByRole("heading", { name: /Como usar Storybook/i }),
    ).toBeVisible();
  });
});
