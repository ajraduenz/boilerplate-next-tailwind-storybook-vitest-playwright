import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { HeroSection } from "./HeroSection";

const meta = {
  title: "Componentes/HeroSection",
  component: HeroSection,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof HeroSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Institucional: Story = {
  args: {
    eyebrow: "Boas-vindas",
    title: "Boilerplate testes e documentação de UI",
    description:
      "Este boilerplate une Next.js, Storybook, Vitest e Playwright para você praticar com exemplos reais.",
  },
};
