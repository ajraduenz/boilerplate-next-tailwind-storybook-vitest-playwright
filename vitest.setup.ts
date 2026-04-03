/**
 * Setup do Vitest para testes de componentes React (projeto "unit").
 *
 * O pacote @testing-library/jest-dom adiciona matchers como:
 * - expect(el).toBeInTheDocument()
 * - expect(el).toHaveTextContent('...')
 * Documentação: https://testing-library.com/docs/ecosystem-jest-dom/
 */
import { cleanup } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";

/** Evita que `render()` de um teste vaze DOM para o próximo. */
afterEach(() => {
  cleanup();
});
