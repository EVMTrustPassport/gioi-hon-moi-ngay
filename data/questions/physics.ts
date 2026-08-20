import type { QuizQuestion } from "./types";

import mechanicsQuestions from "./physics/mechanics.json";
import motionQuestions from "./physics/motion.json";
import pressureQuestions from "./physics/pressure.json";
import energyQuestions from "./physics/energy.json";
import electricityQuestions from "./physics/electricity.json";
import heatQuestions from "./physics/heat.json";
import opticsQuestions from "./physics/optics.json";
import soundQuestions from "./physics/sound.json";

export const physicsQuestions: QuizQuestion[] = [
  ...mechanicsQuestions,
  ...motionQuestions,
  ...pressureQuestions,
  ...energyQuestions,
  ...electricityQuestions,
  ...heatQuestions,
  ...opticsQuestions,
  ...soundQuestions,
] as QuizQuestion[];