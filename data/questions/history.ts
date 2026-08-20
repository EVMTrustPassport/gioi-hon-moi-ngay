import type { QuizQuestion } from "./types";

import vietnamQuestions from "./history/vietnam.json";
import worldQuestions from "./history/world.json";

export const historyQuestions: QuizQuestion[] = [
  ...vietnamQuestions,
  ...worldQuestions,
] as QuizQuestion[];