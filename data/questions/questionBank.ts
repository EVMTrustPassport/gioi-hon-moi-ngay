import { geographyQuestions } from "./geography";
import { historyQuestions } from "./history";
import { mathQuestions } from "./math";
import { chemistryQuestions } from "./chemistry";
import { physicsQuestions } from "./physics";
import { biologyQuestions } from "./biology";
import { scienceQuestions } from "./science";
import { englishQuestions } from "./english";
import type { QuizQuestion } from "./types";

export const questionBank: QuizQuestion[] = [
  ...geographyQuestions,
  ...historyQuestions,
  ...mathQuestions,
  ...chemistryQuestions,
  ...physicsQuestions,
  ...biologyQuestions,
  ...scienceQuestions,
  ...englishQuestions,
];
