export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-zinc-200/80 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 dark:text-zinc-400">
        <p>
          Projeto de aprendizado — Next.js, Tailwind, Storybook, Vitest e
          Playwright.
        </p>
        <p className="text-xs text-zinc-500">
          Use os comentários no código e a página &quot;Boilerplate&quot; como
          guia.
        </p>
      </div>
    </footer>
  );
}
