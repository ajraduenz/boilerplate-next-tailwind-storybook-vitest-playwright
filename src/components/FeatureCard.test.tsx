/**
 * Teste de componente com Vitest + Testing Library.
 *
 * Fluxo típico:
 * 1) render() monta o componente em um DOM virtual (jsdom).
 * 2) screen.getByRole / getByText encontram elementos como um usuário faria.
 * 3) expect(...) valida o resultado (matchers do jest-dom vêm do vitest.setup.ts).
 *
 * Comandos:
 * - `npm run test:unit` — roda só estes testes em modo run único.
 * - `npx vitest --project unit` — idem, explícito.
 * - `npx vitest --project unit` + modo watch: adicione sem "run" para reexecutar ao salvar.
 */
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FeatureCard } from "./FeatureCard";

describe("FeatureCard", () => {
  it("renderiza título e descrição", () => {
    render(
      <FeatureCard title="Storybook" description="Catálogo interativo de componentes." icon="✓" />,
    );

    expect(screen.getByRole("heading", { name: "Storybook" })).toBeInTheDocument();
    expect(screen.getByText(/Catálogo interativo/i)).toBeInTheDocument();
    expect(screen.getByText("✓")).toBeInTheDocument();
  });

  it("funciona sem ícone", () => {
    render(<FeatureCard title="Só texto" description="Sem ícone decorativo." />);

    const article = screen.getByRole("article");
    expect(article).toHaveAttribute("data-testid", "feature-card");
    /** Sem prop `icon`, não deve existir o span decorativo do emoji */
    expect(article.querySelector("span.text-2xl")).toBeNull();
  });
});
