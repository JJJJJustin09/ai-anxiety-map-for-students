import Link from "next/link";
import { SITE_NAME } from "@/lib/quiz-data";

const links = [
  { href: "/quiz", label: "Start Quiz" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--line)] bg-[color:var(--surface)]/92 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="max-w-[70%] text-sm font-semibold tracking-tight text-[color:var(--ink-strong)] sm:text-base"
        >
          {SITE_NAME}
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-1 sm:gap-2">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-2 text-xs font-medium text-[color:var(--ink)] transition hover:bg-[color:var(--surface-strong)] hover:text-[color:var(--ink-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] sm:text-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
