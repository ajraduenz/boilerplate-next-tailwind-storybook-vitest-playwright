import Link from "next/link";

const nav = [
  { href: "/", label: "Início", testId: "nav-home" },
  { href: "/sobre", label: "Sobre", testId: "nav-sobre" },
  {
    href: "/boilerplate",
    label: "Boilerplate as ferramentas",
    testId: "nav-boilerplate",
  },
] as const;

export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200/80 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50"
          data-testid="site-logo"
        >
          DevLab<span className="text-emerald-600">.</span>institucional
        </Link>
        <nav
          aria-label="Principal"
          className="flex flex-wrap items-center gap-4 text-sm font-medium"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-zinc-600 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
              data-testid={item.testId}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
