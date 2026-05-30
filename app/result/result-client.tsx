"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { TypeChip } from "@/components/type-chip";
import { MascotPanel } from "@/components/mascots/mascot-panel";
import { TYPE_LABELS, TYPE_ORDER } from "@/lib/quiz-data";
import {
  RESULT_STORAGE_KEY,
  buildResultSummary,
  makeShareUrl,
  toTypeLabel,
  type QuizResult,
} from "@/lib/scoring";
import {
  createSharedResult,
  getProfile,
  isAnxietyType,
  isResultType,
} from "@/lib/result-helpers";

type ResultSource = "local" | "shared" | "missing";

function resolveResult(
  typeParam: string | null,
  secondaryParam: string | null
): { result: QuizResult | null; source: ResultSource } {
  const hasSharedType = isResultType(typeParam);
  const hasSharedSecondary = isAnxietyType(secondaryParam)
    ? secondaryParam
    : null;

  if (hasSharedType) {
    return {
      result: createSharedResult(typeParam, hasSharedSecondary),
      source: "shared",
    };
  }

  const raw = localStorage.getItem(RESULT_STORAGE_KEY);
  if (!raw) {
    return { result: null, source: "missing" };
  }

  try {
    const parsed = JSON.parse(raw) as QuizResult;
    const validPrimary = parsed && isResultType(parsed.primaryType);
    const validSecondary =
      parsed.secondaryType === null || isAnxietyType(parsed.secondaryType);

    if (!validPrimary || !validSecondary) {
      return { result: null, source: "missing" };
    }

    return { result: parsed, source: "local" };
  } catch {
    return { result: null, source: "missing" };
  }
}

export function ResultClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [result, setResult] = useState<QuizResult | null>(null);
  const [source, setSource] = useState<ResultSource>("missing");
  const [loaded, setLoaded] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  const typeParam = searchParams.get("type");
  const secondaryParam = searchParams.get("secondary");

  useEffect(() => {
    const resolved = resolveResult(typeParam, secondaryParam);

    const frame = requestAnimationFrame(() => {
      setResult(resolved.result);
      setSource(resolved.source);
      setLoaded(true);
    });

    return () => cancelAnimationFrame(frame);
  }, [typeParam, secondaryParam]);

  const profile = result ? getProfile(result.primaryType) : null;

  const shareUrl = useMemo(() => {
    if (!result || typeof window === "undefined") {
      return "";
    }
    return makeShareUrl(window.location.origin, result);
  }, [result]);

  async function copyResultSummary() {
    if (!result) {
      return;
    }

    try {
      await navigator.clipboard.writeText(buildResultSummary(result));
      setCopyStatus("Result copied.");
    } catch {
      setCopyStatus("Copy failed. Please try again.");
    }
  }

  async function copyCardText() {
    if (!result || !profile) {
      return;
    }

    const text = [
      `AI Anxiety Type: ${toTypeLabel(result.primaryType)}`,
      profile.mainMessage,
      `This week: ${profile.cardAction}`,
      shareUrl ? `Link: ${shareUrl}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Result card text copied.");
    } catch {
      setCopyStatus("Copy failed. Please try again.");
    }
  }

  async function shareResult() {
    if (!result || !shareUrl) {
      return;
    }

    const sharePayload = {
      title: "My AI Anxiety Type",
      text: buildResultSummary(result),
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(sharePayload);
        setCopyStatus("Shared.");
        return;
      }

      await navigator.clipboard.writeText(shareUrl);
      setCopyStatus("Share link copied.");
    } catch {
      setCopyStatus("Share canceled or unavailable.");
    }
  }

  function restartQuiz() {
    localStorage.removeItem(RESULT_STORAGE_KEY);
    router.push("/quiz");
  }

  if (!loaded) {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="section-shell p-8 text-center text-[color:var(--ink)]">
          Loading your result...
        </section>
      </div>
    );
  }

  if (!result || !profile || source === "missing") {
    return (
      <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <section className="section-shell p-8 sm:p-10">
          <h1 className="text-2xl font-semibold sm:text-3xl">No result yet</h1>
          <p className="mt-3 text-sm leading-7 text-[color:var(--ink)] sm:text-base">
            Start the 3-minute quiz first, then we will build your AI pressure
            map with primary and secondary type insights.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/quiz"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-[color:var(--ink-strong)] px-6 py-3 text-sm font-semibold text-white"
            >
              Start Quiz
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-6 py-3 text-sm font-semibold text-[color:var(--ink-strong)]"
            >
              Back to homepage
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const primaryLabel = toTypeLabel(result.primaryType);
  const secondaryLabel = result.secondaryType
    ? TYPE_LABELS[result.secondaryType]
    : null;
  const maxScore = Math.max(...TYPE_ORDER.map((type) => result.scores[type]), 25);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <section className="section-shell reveal p-6 sm:p-9">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--ink)]">
          Your result
        </p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">
          Your AI anxiety type: {primaryLabel}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <TypeChip type={result.primaryType} />
          {result.secondaryType ? <TypeChip type={result.secondaryType} /> : null}
          {source === "shared" ? (
            <span className="rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-3 py-1 text-xs font-medium text-[color:var(--ink)]">
              Shared snapshot
            </span>
          ) : null}
        </div>

        <p className="mt-6 text-lg leading-8 text-[color:var(--ink-strong)]">
          {profile.oneLineSummary}
        </p>
        <p className="mt-3 text-sm leading-7 text-[color:var(--ink)] sm:text-base">
          {profile.emotionalValidation}
        </p>

        <MascotPanel
          primaryType={result.primaryType}
          secondaryType={result.secondaryType}
        />

        {secondaryLabel ? (
          <p className="mt-4 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] px-4 py-3 text-sm text-[color:var(--ink)]">
            Secondary type: <span className="font-semibold">{secondaryLabel}</span>
          </p>
        ) : null}

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            onClick={copyResultSummary}
            className="min-h-11 rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-5 text-sm font-semibold text-[color:var(--ink-strong)] transition hover:bg-[color:var(--surface-strong)]"
          >
            Copy result
          </button>
          <button
            type="button"
            onClick={shareResult}
            className="min-h-11 rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-5 text-sm font-semibold text-[color:var(--ink-strong)] transition hover:bg-[color:var(--surface-strong)]"
          >
            Share result link
          </button>
          <button
            type="button"
            onClick={restartQuiz}
            className="min-h-11 rounded-full bg-[color:var(--ink-strong)] px-6 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Restart quiz
          </button>
        </div>
        {copyStatus ? <p className="mt-3 text-sm text-[color:var(--ink)]">{copyStatus}</p> : null}
      </section>

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Your score map</h2>
        <div className="mt-4 space-y-4">
          {TYPE_ORDER.map((type) => {
            const score = result.scores[type];
            const width = `${Math.max(8, (score / maxScore) * 100)}%`;

            return (
              <div key={type}>
                <div className="mb-1 flex items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-[color:var(--ink-strong)]">
                    {TYPE_LABELS[type]}
                  </span>
                  <span className="font-mono text-[color:var(--ink)]">{score} / 25</span>
                </div>
                <div className="h-2 rounded-full bg-[color:var(--surface-strong)]">
                  <div
                    className="h-2 rounded-full bg-[color:var(--accent)]"
                    style={{ width }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Core thought</h2>
        <p className="mt-3 text-sm leading-7 sm:text-base">{profile.coreThought}</p>

        <h3 className="mt-6 text-lg font-semibold">Typical signs</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 sm:text-base">
          {profile.signs.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3 className="mt-6 text-lg font-semibold">Why this happens</h3>
        <p className="mt-3 text-sm leading-7 sm:text-base">{profile.whyThisHappens}</p>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <article className="section-shell reveal p-6 sm:p-8">
          <h2 className="text-xl font-semibold">What to stop doing</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 sm:text-base">
            {profile.stopDoing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="section-shell reveal p-6 sm:p-8">
          <h2 className="text-xl font-semibold">What to start doing</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 sm:text-base">
            {profile.startDoing.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">3 immediate actions</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 sm:text-base">
          {profile.immediateActions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      {result.primaryType === "dependency" ? (
        <section className="section-shell reveal mt-6 p-6 sm:p-8">
          <h2 className="text-xl font-semibold">AI boundary checklist</h2>
          <ul className="mt-4 grid list-disc gap-2 pl-5 text-sm leading-7 sm:grid-cols-2 sm:text-base">
            <li>Did I think first for at least 3 minutes?</li>
            <li>Did I ask for help instead of full replacement?</li>
            <li>Did I verify and rewrite in my own words?</li>
            <li>Did I learn something from this process?</li>
          </ul>
        </section>
      ) : null}

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">7-day clarity plan</h2>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-7 sm:text-base">
          {profile.sevenDayPlan.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Shareable result card</h2>
        <div className="mt-4 rounded-3xl border border-[color:var(--line)] bg-[color:var(--surface)] p-5 sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--ink)]">
            AI pressure map
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-[color:var(--ink-strong)]">
            {primaryLabel}
          </h3>
          <p className="mt-3 text-sm leading-7 sm:text-base">{profile.mainMessage}</p>
          <p className="mt-4 rounded-xl border border-[color:var(--line)] bg-[color:var(--accent-soft)] px-3 py-2 text-sm font-medium text-[color:var(--ink-strong)]">
            This week: {profile.cardAction}
          </p>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={copyCardText}
            className="min-h-11 rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-5 text-sm font-semibold text-[color:var(--ink-strong)] transition hover:bg-[color:var(--surface-strong)]"
          >
            Copy result card
          </button>
          {shareUrl ? (
            <a
              href={shareUrl}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-5 text-sm font-semibold text-[color:var(--ink-strong)] transition hover:bg-[color:var(--surface-strong)]"
            >
              Open shareable link
            </a>
          ) : null}
        </div>
      </section>

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Optional resources</h2>
        <ul className="mt-4 space-y-3 text-sm leading-7 sm:text-base">
          {profile.resources.map((item) => (
            <li key={item.url} className="rounded-xl border border-[color:var(--line)] p-4">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[color:var(--ink-strong)] underline-offset-4 hover:underline"
              >
                {item.label}
              </a>
              <p className="mt-1 text-[color:var(--ink)]">{item.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section-shell reveal mt-6 p-6 sm:p-8">
        <h2 className="text-xl font-semibold">Key reminder</h2>
        <p className="mt-3 text-sm leading-7 sm:text-base">
          You do not need to keep up with every AI update. You need to
          understand your own AI anxiety and build skills that survive change.
        </p>
      </section>
    </div>
  );
}
