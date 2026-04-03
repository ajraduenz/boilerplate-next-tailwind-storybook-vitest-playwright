import type { Metadata } from "next";

import { HeroSection } from "@/components/HeroSection";

export const metadata: Metadata = {
  title: "Sobre",
};

export default function SobrePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-12 sm:px-6">
      <HeroSection
        eyebrow="Propósito"
        title="Por que este site existe?"
        description="Ele combina uma landing institucional simples com ferramentas de qualidade de código. A ideia é você alterar componentes, stories e testes e ver o feedback imediato de cada ferramenta."
      />
      <p className="max-w-3xl text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
        O código foi comentado nos pontos certos: configurações (
        <code className="font-mono text-sm">vitest.config.ts</code>,{" "}
        <code className="font-mono text-sm">playwright.config.ts</code>),
        exemplos de teste (
        <code className="font-mono text-sm">FeatureCard.test.tsx</code>) e
        stories (<code className="font-mono text-sm">*.stories.tsx</code>).
        Comece pela home e pela página{" "}
        <strong>Boilerplate as ferramentas</strong>.
      </p>
    </main>
  );
}
