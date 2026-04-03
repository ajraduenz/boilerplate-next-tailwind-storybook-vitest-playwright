export type FeatureCardProps = {
  title: string;
  description: string;
  /** Emoji ou caractere curto para identificar o bloco visualmente */
  icon?: string;
};

/**
 * Card reutilizável para destacar tópicos (usado na home e no Storybook).
 * Para testar no Vitest: veja FeatureCard.test.tsx ao lado.
 */
export function FeatureCard({ title, description, icon }: FeatureCardProps) {
  return (
    <article
      className="flex flex-col gap-2 rounded-xl border border-zinc-200/90 bg-white p-5 shadow-sm transition hover:border-emerald-500/30 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/50"
      data-testid="feature-card"
    >
      <div className="flex items-start gap-3">
        {icon ? (
          <span className="text-2xl" aria-hidden>
            {icon}
          </span>
        ) : null}
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
      </div>
      <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
    </article>
  );
}
