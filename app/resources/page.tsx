import type { Metadata } from "next";
import { DISCLAIMER_TEXT, RESOURCE_GROUPS } from "@/lib/quiz-data";

export const metadata: Metadata = {
  title: "Resources",
  description:
    "Curated global resources for AI tools, AI learning, career risk context, healthy habits, and future path exploration.",
};

export default function ResourcesPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <section className="section-shell reveal p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--ink)]">
          Curated resources
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
          Small list, clear purpose
        </h1>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[color:var(--ink)] sm:text-base">
          This page is intentionally curated. Use resources only when you know
          your goal. More links do not always mean more clarity.
        </p>
      </section>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {RESOURCE_GROUPS.map((group) => (
          <section key={group.title} className="section-shell reveal p-6 sm:p-7">
            <h2 className="text-xl font-semibold">{group.title}</h2>
            <p className="mt-2 text-sm leading-7 text-[color:var(--ink)] sm:text-base">
              {group.description}
            </p>

            <ul className="mt-4 space-y-3">
              {group.resources.map((item) => (
                <li key={item.url} className="rounded-xl border border-[color:var(--line)] p-4">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[color:var(--ink-strong)] underline-offset-4 hover:underline sm:text-base"
                  >
                    {item.label}
                  </a>
                  <p className="mt-1 text-sm leading-7 text-[color:var(--ink)]">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Usage note</h2>
        <p className="mt-3 text-sm leading-7 text-[color:var(--ink)] sm:text-base">
          Start with one question, one resource, and one action. If resources
          increase stress, pause and return to your result page action plan.
        </p>
        <p className="mt-4 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 text-sm leading-7 text-[color:var(--ink)]">
          {DISCLAIMER_TEXT}
        </p>
      </section>
    </div>
  );
}
