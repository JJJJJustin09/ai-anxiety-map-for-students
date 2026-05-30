import type { Metadata } from "next";
import { DISCLAIMER_TEXT } from "@/lib/quiz-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn why this student AI anxiety identifier exists and how to use it as a non-clinical self-reflection tool.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <section className="section-shell reveal p-6 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--ink)]">
          About this project
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
          Why this AI anxiety map exists
        </h1>

        <div className="mt-6 space-y-4 text-sm leading-7 text-[color:var(--ink)] sm:text-base">
          <p>
            Students worldwide are hearing constant AI updates while making major
            decisions about study, skills, and careers. Many feel anxious, but
            cannot name what kind of anxiety they are experiencing.
          </p>
          <p>
            This project focuses on <strong>identification first</strong>. It
            helps students understand whether their pressure is mainly about
            update overload, job uncertainty, skill value, AI dependency, or
            future direction.
          </p>
          <p>
            Solutions matter, but clarity comes first. Once students can label
            their pattern, they can make better learning and career decisions.
          </p>
        </div>
      </section>

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">What this tool is</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 sm:text-base">
          <li>A short self-reflection check designed for students</li>
          <li>A practical map of five AI anxiety patterns</li>
          <li>A clarity-first experience with simple next steps</li>
          <li>A non-judgmental companion for AI-era decision pressure</li>
        </ul>

        <h2 className="mt-8 text-xl font-semibold">What this tool is not</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 sm:text-base">
          <li>Not a mental health diagnosis system</li>
          <li>Not therapy or clinical treatment</li>
          <li>Not an AI hype feed or trend directory</li>
          <li>Not a guarantee about future jobs or majors</li>
        </ul>
      </section>

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Core philosophy</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 sm:text-base">
          <li>Students do not need more AI noise.</li>
          <li>Different anxieties need different responses.</li>
          <li>The goal is clarity and control, not panic.</li>
          <li>Human judgment still matters deeply.</li>
          <li>AI should support thinking, not replace it.</li>
        </ol>

        <p className="mt-6 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 text-sm leading-7 text-[color:var(--ink)]">
          {DISCLAIMER_TEXT}
        </p>
      </section>
    </div>
  );
}
