import type { QuizQuestion } from "./types";
import vocabularyQuestions from "./english/vocabulary.json";
import grammarQuestions from "./english/grammar.json";

export const englishQuestions: QuizQuestion[] = [
  ...vocabularyQuestions,
  ...grammarQuestions,
] as QuizQuestion[];