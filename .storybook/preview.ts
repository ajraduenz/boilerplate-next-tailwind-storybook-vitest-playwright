import type { Preview } from "@storybook/nextjs-vite";

/**
 * Preview global do Storybook — afeta todas as stories.
 *
 * - Importe estilos globais do app para o Tailwind aparecer igual ao Next.js.
 * - Parâmetros abaixo configuram controles e o addon de acessibilidade (a11y).
 */
import "../src/app/globals.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;