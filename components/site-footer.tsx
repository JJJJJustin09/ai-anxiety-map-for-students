import Link from "next/link";
import { DISCLAIMER_TEXT } from "@/lib/quiz-data";

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t border-[color:var(--line)] bg-[color:var(--surface)]">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        <div>
          <h2 className="text-sm font-semibold text-[color:var(--ink-strong)]">
            Important Disclaimer
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[color:var(--ink)]">
            {DISCLAIMER_TEXT}
          </p>
        </div>

        <div className="flex flex-col gap-2 text-sm text-[color:var(--ink)] lg:items-end">
          <Link href="/about" className="hover:text-[color:var(--ink-strong)]">
            About this project
          </Link>
          <Link href="/resources" className="hover:text-[color:var(--ink-strong)]">
            Curated resources
          </Link>
          <p>Built for students worldwide.</p>
        </div>
      </div>
    </footer>
  );
}
