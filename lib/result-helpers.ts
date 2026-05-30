import {
  PROFILES,
  TYPE_ORDER,
  type AnxietyType,
  type ResultType,
} from "@/lib/quiz-data";
import { type QuizResult, emptyScores } from "@/lib/scoring";

export function isAnxietyType(value: string | null): value is AnxietyType {
  return Boolean(value && TYPE_ORDER.includes(value as AnxietyType));
}

export function isResultType(value: string | null): value is ResultType {
  return value === "balanced" || isAnxietyType(value);
}

export function createSharedResult(
  primaryType: ResultType,
  secondaryType: AnxietyType | null
): QuizResult {
  const scores = emptyScores();

  if (primaryType !== "balanced") {
    scores[primaryType] = 18;
  }

  if (secondaryType) {
    scores[secondaryType] = 16;
  }

  return {
    primaryType,
    secondaryType,
    scores,
    answers: {},
    createdAt: new Date().toISOString(),
  };
}

export function typeColorClass(type: ResultType): string {
  if (type === "balanced") {
    return "text-teal-700 bg-teal-50 border-teal-200";
  }

  const map: Record<AnxietyType, string> = {
    update: "text-sky-700 bg-sky-50 border-sky-200",
    job: "text-amber-700 bg-amber-50 border-amber-200",
    skill: "text-violet-700 bg-violet-50 border-violet-200",
    dependency: "text-rose-700 bg-rose-50 border-rose-200",
    future: "text-emerald-700 bg-emerald-50 border-emerald-200",
  };

  return map[type];
}

export function getProfile(type: ResultType) {
  return PROFILES[type];
}
