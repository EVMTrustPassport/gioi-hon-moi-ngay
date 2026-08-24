import type {
  QuestionDifficulty,
  QuizQuestion,
} from "./types";

import {
  generateScienceQuestion,
  type ScienceSkill,
} from "./grade1-science-generator";

/**
 * ============================================================
 * ADAPTIVE DIFFICULTY - KHOA HỌC LỚP 1
 * ============================================================
 *
 * Bé yếu phần nào
 *      ↓
 * luyện phần đó nhiều hơn
 *
 * Bé giỏi
 *      ↓
 * tăng level
 *
 * Bé sai nhiều
 *      ↓
 * giảm level
 *
 * ============================================================
 */

export type ScienceSkillStats = {
  correct: number;
  wrong: number;
  total: number;

  streak: number;
  bestStreak: number;
};

export type ScienceLearningProfile = {
  level: number;

  totalAnswered: number;
  totalCorrect: number;
  totalWrong: number;

  currentStreak: number;
  bestStreak: number;

  skills: Record<
    ScienceSkill,
    ScienceSkillStats
  >;
};

/**
 * ============================================================
 * DEFAULT PROFILE
 * ============================================================
 */

export function createDefaultScienceProfile(): ScienceLearningProfile {
  return {
    level: 1,

    totalAnswered: 0,
    totalCorrect: 0,
    totalWrong: 0,

    currentStreak: 0,
    bestStreak: 0,

    skills: {
      animals:
        createSkillStats(),

      plants:
        createSkillStats(),

      humanBody:
        createSkillStats(),

      health:
        createSkillStats(),

      nature:
        createSkillStats(),

      materials:
        createSkillStats(),

      environment:
        createSkillStats(),

      safety:
        createSkillStats(),

      livingThings:
        createSkillStats(),
    },
  };
}

function createSkillStats(): ScienceSkillStats {
  return {
    correct: 0,
    wrong: 0,
    total: 0,

    streak: 0,
    bestStreak: 0,
  };
}

/**
 * ============================================================
 * ACCURACY
 * ============================================================
 */

export function getScienceAccuracy(
  stats: ScienceSkillStats
): number {
  if (stats.total === 0) {
    return 0;
  }

  return (
    stats.correct /
    stats.total
  );
}

/**
 * ============================================================
 * OVERALL ACCURACY
 * ============================================================
 */

export function getOverallScienceAccuracy(
  profile: ScienceLearningProfile
): number {
  if (
    profile.totalAnswered === 0
  ) {
    return 0;
  }

  return (
    profile.totalCorrect /
    profile.totalAnswered
  );
}

/**
 * ============================================================
 * RECORD ANSWER
 * ============================================================
 */

export function recordScienceAnswer(
  profile: ScienceLearningProfile,
  skill: ScienceSkill,
  isCorrect: boolean
): ScienceLearningProfile {
  const next =
    structuredClone(profile);

  const stats =
    next.skills[skill];

  stats.total++;

  next.totalAnswered++;

  if (isCorrect) {
    stats.correct++;

    next.totalCorrect++;

    stats.streak++;

    if (
      stats.streak >
      stats.bestStreak
    ) {
      stats.bestStreak =
        stats.streak;
    }

    next.currentStreak++;

    if (
      next.currentStreak >
      next.bestStreak
    ) {
      next.bestStreak =
        next.currentStreak;
    }
  } else {
    stats.wrong++;

    next.totalWrong++;

    stats.streak = 0;

    next.currentStreak = 0;
  }

  next.level =
    calculateScienceLevel(next);

  return next;
}

/**
 * ============================================================
 * CALCULATE LEVEL
 * ============================================================
 */

export function calculateScienceLevel(
  profile: ScienceLearningProfile
): number {
  if (
    profile.totalAnswered < 5
  ) {
    return profile.level;
  }

  const accuracy =
    getOverallScienceAccuracy(
      profile
    );

  /**
   * Sai nhiều -> giảm level.
   */

  if (
    accuracy < 0.45 &&
    profile.level > 1
  ) {
    return profile.level - 1;
  }

  /**
   * Giỏi + streak -> tăng level.
   */

  if (
    accuracy >= 0.9 &&
    profile.currentStreak >= 5 &&
    profile.level < 7
  ) {
    return profile.level + 1;
  }

  return profile.level;
}

/**
 * ============================================================
 * LEVEL -> DIFFICULTY
 * ============================================================
 */

export function getScienceDifficulty(
  level: number
): QuestionDifficulty {
  if (level <= 3) {
    return "easy";
  }

  if (level <= 6) {
    return "medium";
  }

  return "hard";
}

/**
 * ============================================================
 * WEAKEST SKILL
 * ============================================================
 */

export function getWeakestScienceSkill(
  profile: ScienceLearningProfile
): ScienceSkill {
  const skills: ScienceSkill[] = [
    "animals",
    "plants",
    "humanBody",
    "health",
    "nature",
    "materials",
    "environment",
    "safety",
    "livingThings",
  ];

  const tested =
    skills.filter(
      skill =>
        profile.skills[skill]
          .total > 0
    );

  /**
   * Chưa làm gì:
   * ưu tiên động vật.
   */

  if (tested.length === 0) {
    return "animals";
  }

  let weakest =
    tested[0];

  let weakestAccuracy =
    getScienceAccuracy(
      profile.skills[weakest]
    );

  for (
    let i = 1;
    i < tested.length;
    i++
  ) {
    const skill =
      tested[i];

    const accuracy =
      getScienceAccuracy(
        profile.skills[skill]
      );

    if (
      accuracy <
      weakestAccuracy
    ) {
      weakest =
        skill;

      weakestAccuracy =
        accuracy;
    }
  }

  return weakest;
}

/**
 * ============================================================
 * CHOOSE ADAPTIVE SKILL
 * ============================================================
 *
 * 70%:
 *   luyện phần yếu
 *
 * 30%:
 *   ôn phần khác
 * ============================================================
 */

export function chooseAdaptiveScienceSkill(
  profile: ScienceLearningProfile
): ScienceSkill {
  const weakest =
    getWeakestScienceSkill(
      profile
    );

  if (
    Math.random() < 0.7
  ) {
    return weakest;
  }

  const skills: ScienceSkill[] = [
    "animals",
    "plants",
    "humanBody",
    "health",
    "nature",
    "materials",
    "environment",
    "safety",
    "livingThings",
  ];

  return skills[
    Math.floor(
      Math.random() *
        skills.length
    )
  ];
}

/**
 * ============================================================
 * GENERATE ADAPTIVE QUESTION
 * ============================================================
 */

export function generateAdaptiveScienceQuestion(
  profile: ScienceLearningProfile,
  questionNumber: number
): {
  question: QuizQuestion;
  skill: ScienceSkill;
} {
  const skill =
    chooseAdaptiveScienceSkill(
      profile
    );

  const difficulty =
    getScienceDifficulty(
      profile.level
    );

  const question =
    generateScienceQuestion(
      `grade1-science-adaptive-${Date.now()}-${questionNumber}`,
      skill,
      difficulty,
      profile.level
    );

  return {
    question,
    skill,
  };
}

/**
 * ============================================================
 * PROGRESS
 * ============================================================
 */

export function getScienceProgress(
  profile: ScienceLearningProfile
) {
  const accuracy =
    getOverallScienceAccuracy(
      profile
    );

  return {
    level:
      profile.level,

    totalAnswered:
      profile.totalAnswered,

    totalCorrect:
      profile.totalCorrect,

    totalWrong:
      profile.totalWrong,

    accuracy:
      Math.round(
        accuracy * 100
      ),

    currentStreak:
      profile.currentStreak,

    bestStreak:
      profile.bestStreak,

    weakestSkill:
      getWeakestScienceSkill(
        profile
      ),
  };
}

/**
 * ============================================================
 * LOAD PROFILE
 * ============================================================
 */

export function loadScienceProfile(): ScienceLearningProfile {
  if (
    typeof window ===
    "undefined"
  ) {
    return createDefaultScienceProfile();
  }

  try {
    const raw =
      localStorage.getItem(
        "grade1-science-learning-profile"
      );

    if (!raw) {
      return createDefaultScienceProfile();
    }

    return JSON.parse(
      raw
    ) as ScienceLearningProfile;
  } catch {
    return createDefaultScienceProfile();
  }
}

/**
 * ============================================================
 * SAVE PROFILE
 * ============================================================
 */

export function saveScienceProfile(
  profile: ScienceLearningProfile
): void {
  if (
    typeof window ===
    "undefined"
  ) {
    return;
  }

  try {
    localStorage.setItem(
      "grade1-science-learning-profile",
      JSON.stringify(profile)
    );
  } catch {
    /**
     * Không làm app crash
     * nếu localStorage lỗi.
     */
  }
}