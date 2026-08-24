import type {
  QuestionDifficulty,
  QuizQuestion,
} from "./types";

import {
  generateMathQuestion,
  type MathSkill,
} from "./grade1-math-generator";

/**
 * ============================================================
 * ADAPTIVE DIFFICULTY - TOÁN LỚP 1
 * ============================================================
 *
 * Hiện tại chỉ tập trung:
 *
 * - Cộng
 * - Trừ
 *
 * Không giới hạn số nhỏ.
 *
 * Ví dụ:
 * 1.000 + 5.000
 * 1.500.000 + 2.500.000
 * 500.000.000.000 + 1.000.000.000.000
 *
 * Nhưng generator sẽ ưu tiên các số TRÒN,
 * phù hợp để trẻ nhẩm nhanh.
 * ============================================================
 */

export type SkillStats = {
  correct: number;
  wrong: number;
  total: number;
  streak: number;
  bestStreak: number;
};

export type MathLearningProfile = {
  level: number;
  totalAnswered: number;
  totalCorrect: number;
  totalWrong: number;
  currentStreak: number;
  bestStreak: number;

  skills: Record<
    MathSkill,
    SkillStats
  >;
};

/**
 * ============================================================
 * DEFAULT PROFILE
 * ============================================================
 */

export function createDefaultMathProfile(): MathLearningProfile {
  return {
    level: 1,

    totalAnswered: 0,
    totalCorrect: 0,
    totalWrong: 0,

    currentStreak: 0,
    bestStreak: 0,

    skills: {
      addition: createSkillStats(),
      subtraction: createSkillStats(),
    },
  };
}

function createSkillStats(): SkillStats {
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

export function getSkillAccuracy(
  stats: SkillStats
): number {
  if (stats.total === 0) {
    return 0;
  }

  return stats.correct / stats.total;
}

/**
 * ============================================================
 * GLOBAL ACCURACY
 * ============================================================
 */

export function getOverallAccuracy(
  profile: MathLearningProfile
): number {
  if (profile.totalAnswered === 0) {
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

export function recordMathAnswer(
  profile: MathLearningProfile,
  skill: MathSkill,
  isCorrect: boolean
): MathLearningProfile {
  const next: MathLearningProfile =
    structuredClone(profile);

  const stats = next.skills[skill];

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
    calculateAdaptiveLevel(next);

  return next;
}

/**
 * ============================================================
 * CALCULATE ADAPTIVE LEVEL
 * ============================================================
 *
 * Không tăng level quá nhanh.
 *
 * - Chưa đủ 5 câu -> giữ level
 * - Accuracy < 45% -> giảm
 * - Accuracy >= 90% + streak >= 5 -> tăng
 * ============================================================
 */

export function calculateAdaptiveLevel(
  profile: MathLearningProfile
): number {
  if (profile.totalAnswered < 5) {
    return profile.level;
  }

  const accuracy =
    getOverallAccuracy(profile);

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
   * Làm tốt liên tục -> tăng level.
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
 * LEVEL -> MAX NUMBER
 * ============================================================
 *
 * Quan trọng:
 *
 * Không dùng kiểu:
 * Level 1 = 10
 * Level 2 = 20
 * Level 3 = 50
 *
 * nữa.
 *
 * Vì trẻ đã có thể nhẩm số lớn.
 *
 * Level chủ yếu dùng để điều chỉnh độ khó
 * và độ phức tạp của phép tính.
 *
 * Generator sẽ quyết định số tròn phù hợp.
 * ============================================================
 */

export function getMaxNumberForLevel(
  level: number
): bigint {
  /**
   * Không giới hạn thực tế ở mức nhỏ.
   *
   * Generator dùng BigInt nên có thể xử lý
   * số rất lớn.
   */

  const levels: bigint[] = [
    1000n,
    10000n,
    100000n,
    1000000n,
    10000000n,
    100000000n,
    1000000000n,
    10000000000n,
    100000000000n,
    1000000000000n,
    10000000000000n,
    100000000000000n,
    1000000000000000n,
    10000000000000000n,
    100000000000000000n,
    1000000000000000000n,
  ];

  if (level <= 0) {
    return levels[0];
  }

  if (level <= levels.length) {
    return levels[level - 1];
  }

  let result =
    levels[levels.length - 1];

  for (
    let i = levels.length + 1;
    i <= level;
    i++
  ) {
    result *= 10n;
  }

  return result;
}

/**
 * ============================================================
 * LEVEL -> DIFFICULTY
 * ============================================================
 */

export function getDifficultyForLevel(
  level: number
): QuestionDifficulty {
  if (level <= 4) {
    return "easy";
  }

  if (level <= 10) {
    return "medium";
  }

  return "hard";
}

/**
 * ============================================================
 * FIND WEAKEST SKILL
 * ============================================================
 */

export function getWeakestSkill(
  profile: MathLearningProfile
): MathSkill {
  const skills: MathSkill[] = [
    "addition",
    "subtraction",
  ];

  const testedSkills =
    skills.filter(
      skill =>
        profile.skills[skill].total > 0
    );

  /**
   * Chưa làm câu nào.
   */
  if (testedSkills.length === 0) {
    return "addition";
  }

  let weakest =
    testedSkills[0];

  let weakestAccuracy =
    getSkillAccuracy(
      profile.skills[weakest]
    );

  for (
    let i = 1;
    i < testedSkills.length;
    i++
  ) {
    const skill =
      testedSkills[i];

    const accuracy =
      getSkillAccuracy(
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
 * CHOOSE SKILL
 * ============================================================
 *
 * 70%:
 *   luyện dạng yếu
 *
 * 30%:
 *   dạng còn lại
 * ============================================================
 */

export function chooseAdaptiveSkill(
  profile: MathLearningProfile
): MathSkill {
  const weakest =
    getWeakestSkill(profile);

  /**
   * 70% luyện kỹ năng yếu.
   */
  if (Math.random() < 0.7) {
    return weakest;
  }

  /**
   * 30% chọn ngẫu nhiên cộng/trừ.
   */
  const skills: MathSkill[] = [
    "addition",
    "subtraction",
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

export function generateAdaptiveMathQuestion(
  profile: MathLearningProfile,
  questionNumber: number
): {
  question: QuizQuestion;
  skill: MathSkill;
} {
  const skill =
    chooseAdaptiveSkill(profile);

  const difficulty =
    getDifficultyForLevel(
      profile.level
    );

  const maxNumber =
    getMaxNumberForLevel(
      profile.level
    );

  const question =
    generateMathQuestion(
      `grade1-adaptive-math-${Date.now()}-${questionNumber}`,
      skill,
      difficulty,
      maxNumber
    );

  return {
    question,
    skill,
  };
}

/**
 * ============================================================
 * PROGRESS SUMMARY
 * ============================================================
 */

export function getMathProgress(
  profile: MathLearningProfile
) {
  const accuracy =
    getOverallAccuracy(profile);

  return {
    level: profile.level,

    maxNumber:
      getMaxNumberForLevel(
        profile.level
      ).toString(),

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
      getWeakestSkill(profile),
  };
}