import type {
  QuestionDifficulty,
  QuizQuestion,
} from "../types";

import {
  generateGrade5MathQuestion,
} from "./grade5-math-generator";

import {
  grade5MathSkills,
  type Grade5MathSkill,
} from "./grade5-math-data";

export type Grade5MathSkillStats = {
  correct: number;
  wrong: number;
  total: number;
};

export type Grade5MathLearningProfile = {
  level: number;
  totalAnswered: number;
  totalCorrect: number;
  totalWrong: number;
  skills: Record<
    Grade5MathSkill,
    Grade5MathSkillStats
  >;
};

function createStats(): Grade5MathSkillStats {
  return {
    correct: 0,
    wrong: 0,
    total: 0,
  };
}

export function createDefaultGrade5MathProfile(): Grade5MathLearningProfile {
  return {
    level: 1,
    totalAnswered: 0,
    totalCorrect: 0,
    totalWrong: 0,
    skills: {
      addition: createStats(),
      subtraction: createStats(),
      multiplication: createStats(),
      division: createStats(),
      fractions: createStats(),
      decimals: createStats(),
      geometry: createStats(),
      wordProblems: createStats(),
    },
  };
}

export function getGrade5MathDifficulty(
  level: number
): QuestionDifficulty {
  if (level <= 2) return "easy";
  if (level <= 5) return "medium";
  return "hard";
}

export function chooseGrade5MathSkill(
  profile: Grade5MathLearningProfile
): Grade5MathSkill {
  const tested = grade5MathSkills.filter(
    skill => profile.skills[skill].total > 0
  );

  if (tested.length === 0) {
    return "addition";
  }

  return [...tested].sort((a, b) => {
    const aStats = profile.skills[a];
    const bStats = profile.skills[b];

    const aRate =
      aStats.total === 0
        ? 1
        : aStats.correct / aStats.total;

    const bRate =
      bStats.total === 0
        ? 1
        : bStats.correct / bStats.total;

    return aRate - bRate;
  })[0];
}

export function recordGrade5MathAnswer(
  profile: Grade5MathLearningProfile,
  skill: Grade5MathSkill,
  isCorrect: boolean
): Grade5MathLearningProfile {
  const next =
    structuredClone(profile);

  next.totalAnswered++;
  next.skills[skill].total++;

  if (isCorrect) {
    next.totalCorrect++;
    next.skills[skill].correct++;
  } else {
    next.totalWrong++;
    next.skills[skill].wrong++;
  }

  if (
    next.totalAnswered >= 5 &&
    next.totalCorrect / next.totalAnswered >= 0.85
  ) {
    next.level = Math.min(7, next.level + 1);
  }

  if (
    next.totalAnswered >= 5 &&
    next.totalCorrect / next.totalAnswered < 0.45
  ) {
    next.level = Math.max(1, next.level - 1);
  }

  return next;
}

export function generateAdaptiveGrade5MathQuestion(
  profile: Grade5MathLearningProfile,
  questionNumber: number
): {
  question: QuizQuestion;
  skill: Grade5MathSkill;
} {
  const skill =
    chooseGrade5MathSkill(profile);

  const question =
    generateGrade5MathQuestion(
      `grade5-math-adaptive-${Date.now()}-${questionNumber}`,
      {
        skill,
        difficulty:
          getGrade5MathDifficulty(profile.level),
      }
    );

  return {
    question,
    skill,
  };
}