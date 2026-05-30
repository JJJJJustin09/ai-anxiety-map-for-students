import type { Metadata } from "next";
import { Suspense } from "react";
import { ResultClient } from "@/app/result/result-client";

export const metadata: Metadata = {
  title: "Result",
  description:
    "View your AI anxiety type result, practical actions, and a 7-day clarity plan.",
};

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <section className="section-shell p-8 text-center text-[color:var(--ink)]">
            Loading your result...
          </section>
        </div>
      }
    >
      <ResultClient />
    </Suspense>
  );
}
