import type { Metadata } from "next";
import { QuizClient } from "@/app/quiz/quiz-client";

export const metadata: Metadata = {
  title: "Quiz",
  description:
    "A 25-question AI confidence check for students. Identify your primary AI anxiety type in about 3 minutes.",
};

export default function QuizPage() {
  return <QuizClient />;
}
