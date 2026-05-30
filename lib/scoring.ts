import {
  PROFILES,
  QUESTIONS,
  TYPE_LABELS,
  TYPE_ORDER,
  type AnxietyType,
  type ResultType,
} from "@/lib/quiz-data";

export const RESULT_STORAGE_KEY = "ai-anxiety-map-result-v1";
const LOW_ANXIETY_THRESHOLD = 12;

export type ScoreMap = Record<AnxietyType, number>;

export interface QuizResult {
  primaryType: ResultType;
  secondaryType: AnxietyType | null;
  scores: ScoreMap;
  createdAt: string;
  answers: Record<string, number>;
}

export function emptyScores(): ScoreMap {
  return {
    update: 0,
    job: 0,
    skill: 0,
    dependency: 0,
    future: 0,
  };
}

export function calculateScores(answers: Record<string, number>): ScoreMap {
  const scores = emptyScores();

  for (const question of QUESTIONS) {
    const value = answers[question.id] ?? 0;
    scores[question.type] += value;
  }

  return scores;
}

export function resolveResult(scores: ScoreMap): {
  primaryType: ResultType;
  secondaryType: AnxietyType | null;
} {
  const ranking = TYPE_ORDER.map((type) => ({ type, score: scores[type] })).sort(
    (a, b) => b.score - a.score
  );

  const [first, second] = ranking;

  if (!first || first.score <= LOW_ANXIETY_THRESHOLD) {
    return { primaryType: "balanced", secondaryType: null };
  }

  const secondaryType =
    second && first.score - second.score <= 3 ? second.type : null;

  return { primaryType: first.type, secondaryType };
}

export function buildQuizResult(answers: Record<string, number>): QuizResult {
  const scores = calculateScores(answers);
  const { primaryType, secondaryType } = resolveResult(scores);

  return {
    primaryType,
    secondaryType,
    scores,
    answers,
    createdAt: new Date().toISOString(),
  };
}

export function toTypeLabel(type: ResultType | AnxietyType): string {
  return type === "balanced" ? PROFILES.balanced.title : TYPE_LABELS[type];
}

export function buildResultSummary(result: QuizResult): string {
  const profile = PROFILES[result.primaryType];
  const primaryLabel = toTypeLabel(result.primaryType);
  const secondaryLine = result.secondaryType
    ? `Secondary type: ${TYPE_LABELS[result.secondaryType]}`
    : "Secondary type: None";

  return [
    `My AI Anxiety Type: ${primaryLabel}`,
    secondaryLine,
    "",
    profile.oneLineSummary,
    `Main message: ${profile.mainMessage}`,
    `This week: ${profile.cardAction}`,
  ].join("\n");
}

export function makeShareUrl(baseUrl: string, result: QuizResult): string {
  const url = new URL("/result", baseUrl);
  url.searchParams.set("type", result.primaryType);
  if (result.secondaryType) {
    url.searchParams.set("secondary", result.secondaryType);
  }
  return url.toString();
}
