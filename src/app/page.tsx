import Link from "next/link";

import { FeatureCard } from "@/components/FeatureCard";
import { HeroSection } from "@/components/HeroSection";

const features = [
  {
    title: "Storybook",
    description:
      "Isola cada componente em stories, documenta props e testa acessibilidade com addons.",
    icon: "📖",
  },
  {
    title: "Vitest",
    description:
      "Roda testes unitários muito rápido; aqui usamos jsdom para componentes e o plugin oficial para stories.",
    icon: "⚡",
  },
  {
    title: "Playwright",
    description:
      "Garante fluxos reais no navegador (E2E). Complementa os testes rápidos do Vitest.",
    icon: "🎭",
  },
] as const;

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 px-4 py-12 sm:px-6">
      <HeroSection
        eyebrow="Laboratório front-end"
        title="Boilerplate testes UI Playwright"
        description="Este projeto é um site institucional mínimo com comentários e uma página dedicada explicando como usar Storybook, Vitest e Playwright no dia a dia."
      />

      <section
        aria-labelledby="pilares-heading"
        className="grid gap-6 sm:grid-cols-3"
      >
        <h2 id="pilares-heading" className="sr-only">
          Pilares do aprendizado
        </h2>
        {features.map((f) => (
          <FeatureCard
            key={f.title}
            title={f.title}
            description={f.description}
            icon={f.icon}
          />
        ))}
      </section>

      <section
        className="rounded-2xl border border-dashed border-emerald-500/40 bg-emerald-50/50 p-6 dark:border-emerald-500/30 dark:bg-emerald-950/20"
        aria-labelledby="proximos-passos"
      >
        <h2
          id="proximos-passos"
          className="text-lg font-semibold text-zinc-900 dark:text-zinc-50"
        >
          Próximos passos
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          <li>
            Rode{" "}
            <code className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">
              npm run storybook
            </code>{" "}
            e navegue pelas stories em <strong>Componentes</strong>.
          </li>
          <li>
            Execute{" "}
            <code className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">
              npm run test:unit
            </code>{" "}
            para ver o Vitest com Testing Library.
          </li>
          <li>
            Use{" "}
            <code className="rounded bg-zinc-200/80 px-1.5 py-0.5 font-mono text-xs dark:bg-zinc-800">
              npm run test:e2e
            </code>{" "}
            após subir o app (o Playwright sobe o dev server automaticamente).
          </li>
        </ol>
        <p className="mt-4 text-sm">
          <Link
            href="/boilerplate"
            className="font-medium text-emerald-700 underline-offset-4 hover:underline dark:text-emerald-400"
            data-testid="link-boilerplate-home"
          >
            Abrir guia completo →
          </Link>
        </p>
      </section>
    </main>
  );
}
