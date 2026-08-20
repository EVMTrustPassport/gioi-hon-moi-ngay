import type { QuizQuestion } from "./types";

import atomicPeriodicTableQuestions from "./chemistry/atomic-periodic-table.json";
import elementsCompoundsQuestions from "./chemistry/elements-compounds.json";
import reactionsEquationsQuestions from "./chemistry/reactions-equations.json";
import acidsBasesSaltsQuestions from "./chemistry/acids-bases-salts.json";
import moleCalculationsQuestions from "./chemistry/mole-calculations.json";
import everydayChemistryQuestions from "./chemistry/everyday-chemistry.json";
import formulaValencyQuestions from "./chemistry/formula-valency.json";
import metalsNonmetalsQuestions from "./chemistry/metals-nonmetals.json";

export const chemistryQuestions: QuizQuestion[] = [
  ...atomicPeriodicTableQuestions,
  ...elementsCompoundsQuestions,
  ...reactionsEquationsQuestions,
  ...acidsBasesSaltsQuestions,
  ...moleCalculationsQuestions,
  ...everydayChemistryQuestions,
  ...formulaValencyQuestions,
  ...metalsNonmetalsQuestions,
] as QuizQuestion[];