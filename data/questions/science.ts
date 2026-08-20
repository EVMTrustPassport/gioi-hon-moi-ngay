import type { QuizQuestion } from "./types";

import vehiclesQuestions from "./science/vehicles.json";
import aerospaceQuestions from "./science/aerospace.json";
import fuelsQuestions from "./science/fuels.json";
import spaceQuestions from "./science/space.json";
import inventionsQuestions from "./science/inventions.json";

export const scienceQuestions: QuizQuestion[] = [
  ...vehiclesQuestions,
  ...aerospaceQuestions,
  ...fuelsQuestions,
  ...spaceQuestions,
  ...inventionsQuestions,
] as QuizQuestion[];