import type { QuizQuestion } from "./types";

import cellQuestions from "./biology/cell.json";
import humanQuestions from "./biology/human.json";
import plantsQuestions from "./biology/plants.json";
import animalsQuestions from "./biology/animals.json";
import geneticsQuestions from "./biology/genetics.json";
import ecologyQuestions from "./biology/ecology.json";

export const biologyQuestions: QuizQuestion[] = [
  ...cellQuestions,
  ...humanQuestions,
  ...plantsQuestions,
  ...animalsQuestions,
  ...geneticsQuestions,
  ...ecologyQuestions,
] as QuizQuestion[];