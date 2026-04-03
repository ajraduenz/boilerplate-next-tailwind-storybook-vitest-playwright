import type { StorybookConfig } from "@storybook/nextjs-vite";

/**
 * Config principal do Storybook.
 * - `stories`: onde buscar .mdx e .stories.* (componentes em src/components).
 * - `staticDirs`: arquivos estáticos (imagens do /public) nas stories.
 */
const config: StorybookConfig = {
  "stories": [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs"
  ],
  "framework": "@storybook/nextjs-vite",
  staticDirs: ["../public"],
};
export default config;