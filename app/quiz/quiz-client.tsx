"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DISCLAIMER_TEXT,
  QUESTIONS,
  SCALE_OPTIONS,
  TYPE_LABELS,
} from "@/lib/quiz-data";
import { RESULT_STORAGE_KEY, buildQuizResult } from "@/lib/scoring";

const QUESTION_COUNT = QUESTIONS.length;

export function QuizClient() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>(
    () => new Array(QUESTION_COUNT).fill(0)
  );
  const [errorMessage, setErrorMessage] = useState<string>("");

  const question = QUESTIONS[currentIndex];
  const selected = answers[currentIndex];
  const answeredCount = answers.filter((value) => value > 0).length;
  const progressPercent = Math.round(((currentIndex + 1) / QUESTION_COUNT) * 100);

  const answerMap = useMemo(() => {
    return Object.fromEntries(
      QUESTIONS.map((item, index) => [item.id, answers[index]])
    ) as Record<string, number>;
  }, [answers]);

  function chooseAnswer(value: number) {
    setErrorMessage("");
    const next = [...answers];
    next[currentIndex] = value;
    setAnswers(next);
  }

  function goToPrevious() {
    setErrorMessage("");
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }

  function goToNext() {
    if (selected === 0) {
      setErrorMessage("Please choose one option before continuing.");
      return;
    }

    setErrorMessage("");
    setCurrentIndex((index) => Math.min(index + 1, QUESTION_COUNT - 1));
  }

  function submitQuiz() {
    if (selected === 0) {
      setErrorMessage("Please choose one option before seeing your result.");
      return;
    }

    const firstMissingIndex = answers.findIndex((value) => value === 0);
    if (firstMissingIndex !== -1) {
      setCurrentIndex(firstMissingIndex);
      setErrorMessage(
        `Please answer question ${firstMissingIndex + 1} before submitting.`
      );
      return;
    }

    const result = buildQuizResult(answerMap);
    localStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(result));
    router.push("/result");
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
      <header className="section-shell reveal p-5 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--ink)]">
          AI confidence check
        </p>
        <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">
          3-minute self-reflection quiz
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[color:var(--ink)] sm:text-base">
          Answer based on your real feelings in recent weeks. There are no right
          or wrong answers.
        </p>
        <p className="mt-3 rounded-xl border border-[color:var(--line)] bg-[color:var(--surface)] p-3 text-xs leading-6 text-[color:var(--ink)] sm:text-sm">
          {DISCLAIMER_TEXT}
        </p>
      </header>

      <section className="section-shell reveal mt-6 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--ink)]">
            Question {currentIndex + 1} / {QUESTION_COUNT}
          </p>
          <p className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs font-medium text-[color:var(--ink-strong)]">
            {TYPE_LABELS[question.type]}
          </p>
        </div>

        <label htmlFor="progress" className="mt-4 block text-xs text-[color:var(--ink)]">
          Progress: {answeredCount}/{QUESTION_COUNT} answered
        </label>
        <progress
          id="progress"
          value={currentIndex + 1}
          max={QUESTION_COUNT}
          className="mt-2 h-2 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-[color:var(--surface-strong)] [&::-webkit-progress-value]:bg-[color:var(--accent)] [&::-moz-progress-bar]:bg-[color:var(--accent)]"
        />
        <p className="mt-1 text-right text-xs text-[color:var(--ink)]">{progressPercent}%</p>

        <fieldset className="mt-6">
          <legend className="text-lg leading-8 text-[color:var(--ink-strong)] sm:text-xl">
            {question.prompt}
          </legend>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-5">
            {SCALE_OPTIONS.map((option) => {
              const inputId = `${question.id}-${option.value}`;
              const active = selected === option.value;

              return (
                <label
                  key={option.value}
                  htmlFor={inputId}
                  className={`group relative flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border px-3 py-3 text-sm transition ${
                    active
                      ? "border-[color:var(--accent)] bg-[color:var(--accent-soft)] text-[color:var(--ink-strong)]"
                      : "border-[color:var(--line)] bg-[color:var(--surface)] text-[color:var(--ink)] hover:border-[color:var(--accent)]"
                  }`}
                >
                  <input
                    id={inputId}
                    name={`question-${question.id}`}
                    type="radio"
                    value={option.value}
                    checked={active}
                    onChange={() => chooseAnswer(option.value)}
                    className="h-4 w-4 accent-[color:var(--accent)]"
                  />
                  <span className="leading-5">{option.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {errorMessage ? (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {errorMessage}
          </p>
        ) : null}

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
          <button
            type="button"
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            className="min-h-11 rounded-full border border-[color:var(--line)] bg-[color:var(--surface)] px-5 text-sm font-semibold text-[color:var(--ink-strong)] transition hover:bg-[color:var(--surface-strong)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Previous
          </button>

          {currentIndex < QUESTION_COUNT - 1 ? (
            <button
              type="button"
              onClick={goToNext}
              className="min-h-11 rounded-full bg-[color:var(--ink-strong)] px-6 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Next question
            </button>
          ) : (
            <button
              type="button"
              onClick={submitQuiz}
              className="min-h-11 rounded-full bg-[color:var(--ink-strong)] px-6 text-sm font-semibold text-white transition hover:opacity-90"
            >
              See my AI anxiety type
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
