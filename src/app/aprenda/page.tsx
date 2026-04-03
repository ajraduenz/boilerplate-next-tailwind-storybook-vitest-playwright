import type { Metadata } from "next";

import { HeroSection } from "@/components/HeroSection";

export const metadata: Metadata = {
  title: "Boilerplate as ferramentas",
};

/**
 * Página de referência rápida — o conteúdo visível abaixo replica dicas dos comentários do projeto.
 */
export default function AprendaPage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-4 py-12 sm:px-6">
      <HeroSection
        eyebrow="Guia"
        title="Como usar Storybook, Vitest e Playwright neste repo"
        description="Use esta página como checklist. Os detalhes técnicos também estão em comentários nos arquivos de configuração e de teste."
      />

      <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Storybook
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          <li>
            <strong>Comando:</strong>{" "}
            <code className="font-mono text-xs">npm run storybook</code> — abre
            em geral em{" "}
            <code className="font-mono text-xs">http://localhost:6006</code>.
          </li>
          <li>
            <strong>O que é:</strong> ambiente isolado para desenvolver e
            documentar componentes UI sem precisar navegar por todas as rotas do
            Next.js.
          </li>
          <li>
            <strong>Onde olhar:</strong> arquivos{" "}
            <code className="font-mono text-xs">*.stories.tsx</code> em{" "}
            <code className="font-mono text-xs">src/components</code>. Cada
            export é um estado do componente.
          </li>
          <li>
            <strong>Addons úteis aqui:</strong> Docs (documentação automática),
            A11y (acessibilidade), Vitest (liga stories a testes no navegador
            Chromium).
          </li>
        </ul>
      </section>

      <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Vitest
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          <li>
            <strong>Dois projetos no vitest.config.ts:</strong>{" "}
            <code className="font-mono text-xs">unit</code> (jsdom + Testing
            Library) e <code className="font-mono text-xs">storybook</code>{" "}
            (stories no browser via Playwright).
          </li>
          <li>
            <strong>Testes unitários:</strong> arquivos{" "}
            <code className="font-mono text-xs">*.test.tsx</code>. Exemplo:{" "}
            <code className="font-mono text-xs">FeatureCard.test.tsx</code>.
          </li>
          <li>
            <strong>Comandos:</strong>{" "}
            <code className="font-mono text-xs">npm run test:unit</code> para
            rodar só unitários;{" "}
            <code className="font-mono text-xs">npm run test:storybook</code>{" "}
            para o projeto Storybook;{" "}
            <code className="font-mono text-xs">npx vitest</code> interativo
            para tudo.
          </li>
          <li>
            <strong>Dica:</strong> prefira consultas acessíveis (
            <code className="font-mono text-xs">getByRole</code>,{" "}
            <code className="font-mono text-xs">getByLabelText</code>) em vez de
            depender só de classes CSS.
          </li>
        </ul>
      </section>

      <section className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
          Playwright (E2E)
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
          <li>
            <strong>Comando:</strong>{" "}
            <code className="font-mono text-xs">npm run test:e2e</code> — pasta{" "}
            <code className="font-mono text-xs">e2e/</code>, config em{" "}
            <code className="font-mono text-xs">playwright.config.ts</code>.
          </li>
          <li>
            <strong>O que cobre:</strong> fluxo real no Chromium (navegação,
            cliques). Complementa testes unitários que não substituem um usuário
            de verdade.
          </li>
          <li>
            <strong>webServer:</strong> o config inicia{" "}
            <code className="font-mono text-xs">npm run dev</code>{" "}
            automaticamente se nada estiver na porta 3000 (exceto em CI você
            pode ajustar).
          </li>
          <li>
            <strong>UI mode:</strong>{" "}
            <code className="font-mono text-xs">npm run test:e2e:ui</code> para
            depurar passo a passo.
          </li>
        </ul>
      </section>
    </main>
  );
}
