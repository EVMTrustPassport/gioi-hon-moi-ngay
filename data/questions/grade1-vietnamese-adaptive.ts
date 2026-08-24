import type {
  QuestionDifficulty,
  QuizQuestion,
} from "./types";

import {
  generateVietnameseQuestion,
  type VietnameseSkill,
} from "./grade1-vietnamese-generator";

/**
 * ============================================================
 * ADAPTIVE DIFFICULTY - TIẾNG VIỆT LỚP 1
 * ============================================================
 *
 * Mục tiêu:
 *
 * Bé yếu dạng nào -> luyện dạng đó nhiều hơn.
 * Bé giỏi -> tăng level.
 *
 * Không dạy lại bảng chữ cái.
 *
 * Tập trung:
 * - Nhận biết từ
 * - Từ -> hình
 * - Hình -> từ
 * - Từ theo chủ đề
 * ============================================================
 */

export type VietnameseSkillStats = {
  correct: number;
  wrong: number;
  total: number;
  streak: number;
  bestStreak: number;
};

export type VietnameseLearningProfile = {
  level: number;

  totalAnswered: number;
  totalCorrect: number;
  totalWrong: number;

  currentStreak: number;
  bestStreak: number;

  skills: Record<
    VietnameseSkill,
    VietnameseSkillStats
  >;
};

/**
 * ============================================================
 * DEFAULT PROFILE
 * ============================================================
 */

export function createDefaultVietnameseProfile(): VietnameseLearningProfile {
  return {
    level: 1,

    totalAnswered: 0,
    totalCorrect: 0,
    totalWrong: 0,

    currentStreak: 0,
    bestStreak: 0,

    skills: {
      imageToWord:
        createSkillStats(),

      wordToImage:
        createSkillStats(),

      topicWord:
        createSkillStats(),

      wordRecognition:
        createSkillStats(),
    },
  };
}

function createSkillStats(): VietnameseSkillStats {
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

export function getVietnameseAccuracy(
  stats: VietnameseSkillStats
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

export function getOverallVietnameseAccuracy(
  profile: VietnameseLearningProfile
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

export function recordVietnameseAnswer(
  profile: VietnameseLearningProfile,
  skill: VietnameseSkill,
  isCorrect: boolean
): VietnameseLearningProfile {
  const next: VietnameseLearningProfile =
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
    calculateVietnameseLevel(
      next
    );

  return next;
}

/**
 * ============================================================
 * CALCULATE LEVEL
 * ============================================================
 */

export function calculateVietnameseLevel(
  profile: VietnameseLearningProfile
): number {
  /**
   * Chưa đủ dữ liệu.
   */
  if (
    profile.totalAnswered < 5
  ) {
    return profile.level;
  }

  const accuracy =
    getOverallVietnameseAccuracy(
      profile
    );

  /**
   * Sai nhiều -> giảm.
   */
  if (
    accuracy < 0.45 &&
    profile.level > 1
  ) {
    return profile.level - 1;
  }

  /**
   * Giỏi và có streak -> tăng.
   */
  if (
    accuracy >= 0.9 &&
    profile.currentStreak >= 5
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

export function getVietnameseDifficulty(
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

export function getWeakestVietnameseSkill(
  profile: VietnameseLearningProfile
): VietnameseSkill {
  const skills: VietnameseSkill[] = [
    "imageToWord",
    "wordToImage",
    "topicWord",
    "wordRecognition",
  ];

  const tested =
    skills.filter(
      skill =>
        profile.skills[skill]
          .total > 0
    );

  /**
   * Chưa làm gì -> ưu tiên
   * hình -> từ.
   */
  if (tested.length === 0) {
    return "imageToWord";
  }

  let weakest =
    tested[0];

  let weakestAccuracy =
    getVietnameseAccuracy(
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
      getVietnameseAccuracy(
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
 *   luyện dạng yếu
 *
 * 30%:
 *   ôn dạng khác
 * ============================================================
 */

export function chooseAdaptiveVietnameseSkill(
  profile: VietnameseLearningProfile
): VietnameseSkill {
  const weakest =
    getWeakestVietnameseSkill(
      profile
    );

  if (
    Math.random() < 0.7
  ) {
    return weakest;
  }

  const skills: VietnameseSkill[] = [
    "imageToWord",
    "wordToImage",
    "topicWord",
    "wordRecognition",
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

export function generateAdaptiveVietnameseQuestion(
  profile: VietnameseLearningProfile,
  questionNumber: number
): {
  question: QuizQuestion;
  skill: VietnameseSkill;
} {
  const skill =
    chooseAdaptiveVietnameseSkill(
      profile
    );

  const difficulty =
    getVietnameseDifficulty(
      profile.level
    );

  const question =
    generateVietnameseQuestion(
      `grade1-vietnamese-adaptive-${Date.now()}-${questionNumber}`,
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

export function getVietnameseProgress(
  profile: VietnameseLearningProfile
) {
  const accuracy =
    getOverallVietnameseAccuracy(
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
      getWeakestVietnameseSkill(
        profile
      ),
  };
}

export function loadVietnameseProfile(): VietnameseLearningProfile {
  if (typeof window === "undefined") {
    return createDefaultVietnameseProfile();
  }

  try {
    const raw = localStorage.getItem(
      "grade1-vietnamese-learning-profile"
    );

    if (!raw) {
      return createDefaultVietnameseProfile();
    }

    return JSON.parse(raw) as VietnameseLearningProfile;
  } catch {
    return createDefaultVietnameseProfile();
  }
}

export function saveVietnameseProfile(
  profile: VietnameseLearningProfile
): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(
      "grade1-vietnamese-learning-profile",
      JSON.stringify(profile)
    );
  } catch {
    // Không làm game crash nếu localStorage lỗi
  }
}