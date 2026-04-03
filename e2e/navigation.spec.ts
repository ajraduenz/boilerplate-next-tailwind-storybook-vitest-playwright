import { expect, test } from "@playwright/test";

test.describe("Navegação global", () => {
  test("acessa Sobre a partir do cabeçalho", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("nav-sobre").click();
    await expect(page).toHaveURL(/\/sobre$/);
    await expect(
      page.getByRole("heading", { name: /Por que este site existe/i }),
    ).toBeVisible();
  });

  test("acessa Boilerplate a partir do cabeçalho", async ({ page }) => {
    await page.goto("/sobre");

    await page.getByTestId("nav-boilerplate").click();
    await expect(page).toHaveURL(/\/boilerplate$/);
  });
});
