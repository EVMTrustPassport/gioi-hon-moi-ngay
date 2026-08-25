import type { QuizQuestion } from "../types";
import { grade5MathQuestions } from "./grade5-math-generator";

export const grade5Questions: QuizQuestion[] = [
  ...grade5MathQuestions,
];