import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { FeatureCard } from "./FeatureCard";

/**
 * Storybook agrupa "stories" por componente.
 *
 * - default: estado base (usado em documentação automática).
 * - Variantes: exporte mais objetos StoryObj para cobrir estados (com/sem ícone, textos longos).
 * - Rode `npm run storybook` e edite os controles no painel para ver props ao vivo.
 * - Com addon Vitest, estas stories também podem ser validadas nos testes do projeto "storybook".
 */
const meta = {
  title: "Componentes/FeatureCard",
  component: FeatureCard,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
  },
  args: {
    title: "Vitest",
    description: "Testes unitários e de integração rápidos, com API compatível com Jest.",
    icon: "✓",
  },
} satisfies Meta<typeof FeatureCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = {};

export const SemIcone: Story = {
  args: {
    icon: undefined,
    title: "Playwright",
    description: "Automatize o fluxo real do usuário no Chromium, Firefox ou WebKit.",
  },
};
