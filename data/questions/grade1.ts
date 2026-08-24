import { geographyQuestions } from "./geography";
import type { QuizQuestion } from "./types";

// ============================================================
// CÂU HỎI LỚP 1 CÓ SẴN
// ============================================================

const grade1FlagQuestions: QuizQuestion[] =
  geographyQuestions
    .filter(
      question =>
        "questionType" in question &&
        question.questionType === "country-from-flag"
    )
    .map(question => ({
      ...question,
      id: `grade1-${question.id}`,
      category: "grade1",
      topic: "flag",
      difficulty: "easy",
    }));

// ============================================================
// CÂU HỎI LỚP 1 CỐ ĐỊNH
// ============================================================

export const grade1Questions: QuizQuestion[] = [
  ...grade1FlagQuestions,
];