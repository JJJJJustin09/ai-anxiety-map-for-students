import type { Metadata } from "next";
import Link from "next/link";
import { DISCLAIMER_TEXT, SITE_NAME, TYPE_LABELS, TYPE_ORDER } from "@/lib/quiz-data";

const typePreviews = {
  update: "Overwhelmed by nonstop AI releases and constant catch-up pressure.",
  job: "Worried that AI may reshape job opportunities before you graduate.",
  skill: "Afraid your current learning effort may lose value in an AI world.",
  dependency: "Concerned AI convenience may weaken independent thinking.",
  future: "Unsure what major or path is still worth committing to.",
} as const;

export const metadata: Metadata = {
  title: "Home",
  description:
    "Take a 3-minute self-reflection check to identify your AI anxiety type and regain clarity.",
};

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    description:
      "A student-centered self-reflection tool for identifying AI anxiety type.",
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <section className="section-shell reveal relative overflow-hidden p-6 sm:p-10 lg:p-14">
        <div className="floating-accent absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[color:var(--accent-soft)] blur-2xl" />

        <p className="inline-flex rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[color:var(--ink)]">
          Student AI Anxiety Identifier
        </p>

        <h1 className="mt-5 max-w-4xl font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
          Do you often feel anxious about AI, but cannot fully explain why?
        </h1>

        <div className="mt-6 grid gap-5 text-base leading-8 text-[color:var(--ink)] sm:text-lg lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-4">
            <p>
              Maybe you are not afraid of AI itself. Maybe you are afraid of
              falling behind, losing career direction, or depending on AI too
              much.
            </p>
            <p>
              This is a place to slow down and understand your personal AI
              pressure map. In 3 minutes, take a short self-reflection check and
              discover your AI anxiety type.
            </p>
            <p className="font-semibold text-[color:var(--ink-strong)]">
              Before you try to beat AI anxiety, understand it.
            </p>
          </div>

          <aside className="rounded-2xl border border-[color:var(--line)] bg-[color:var(--surface)] p-5 text-sm leading-7">
            <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[color:var(--ink-strong)]">
              Why this exists
            </h2>
            <p className="mt-2">
              Students do not need more AI noise. They need clarity about what
              exactly is creating pressure.
            </p>
            <p className="mt-3 text-[color:var(--ink)]">{DISCLAIMER_TEXT}</p>
          </aside>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/quiz"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--ink-strong)] px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Start 3-Minute Quiz
          </Link>
          <Link
            href="/about"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-6 py-3 text-sm font-semibold text-[color:var(--ink-strong)] transition hover:bg-[color:var(--surface-strong)]"
          >
            How this tool works
          </Link>
        </div>
      </section>

      <section className="mt-10 reveal">
        <h2 className="text-xl font-semibold sm:text-2xl">The 5 anxiety types</h2>
        <p className="mt-2 max-w-3xl text-sm text-[color:var(--ink)] sm:text-base">
          AI anxiety is not one single feeling. Different pressure patterns need
          different responses.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {TYPE_ORDER.map((type) => (
            <article
              key={type}
              className="section-shell min-h-44 rounded-2xl p-4 sm:min-h-48"
            >
              <h3 className="text-sm font-semibold leading-6 text-[color:var(--ink-strong)]">
                {TYPE_LABELS[type]}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[color:var(--ink)]">
                {typePreviews[type]}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 reveal section-shell p-6 sm:p-8">
        <h2 className="text-xl font-semibold sm:text-2xl">What you get</h2>
        <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm leading-7 sm:grid-cols-2 sm:text-base">
          <li>Primary AI anxiety type and possible secondary type</li>
          <li>Emotionally clear explanation for why this pattern happens</li>
          <li>Stop/start guidance to reduce pressure</li>
          <li>Three immediate actions you can do this week</li>
          <li>A short 7-day clarity plan</li>
          <li>Shareable result card and copy-ready summary</li>
        </ul>
      </section>
    </div>
  );
}
