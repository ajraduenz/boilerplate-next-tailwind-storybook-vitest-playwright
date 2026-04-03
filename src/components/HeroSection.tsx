export type HeroSectionProps = {
  title: string;
  description: string;
  /** Texto opcional exibido abaixo da descrição (ex.: badge) */
  eyebrow?: string;
};

export function HeroSection({ title, description, eyebrow }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-zinc-200/80 bg-gradient-to-br from-white to-zinc-50 px-6 py-12 shadow-sm dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950 sm:px-10">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl" aria-hidden />
      {eyebrow ? (
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
        {title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>
    </section>
  );
}
