import type { QuizQuestion } from "./types";

import arithmeticQuestions from "./math/arithmetic.json";
import fractionsQuestions from "./math/fractions.json";
import percentQuestions from "./math/percent.json";
import algebraQuestions from "./math/algebra.json";
import geometryQuestions from "./math/geometry.json";
import powersQuestions from "./math/powers.json";
import logicQuestions from "./math/logic.json";
import practicalQuestions from "./math/practical.json";

export const mathQuestions: QuizQuestion[] = [
  ...arithmeticQuestions,
  ...fractionsQuestions,
  ...percentQuestions,
  ...algebraQuestions,
  ...geometryQuestions,
  ...powersQuestions,
  ...logicQuestions,
  ...practicalQuestions,
] as QuizQuestion[];