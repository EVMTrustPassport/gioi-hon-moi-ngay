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
 * Chỉ gồm:
 *
 * + Cộng
 * - Trừ
 *
 * Không có:
 *
 * - So sánh
 * - Tìm số thiếu
 * - Dãy số
 * - Bài toán chữ
 *
 * Vì bé chưa đọc chữ.
 *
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
 * SAVE / LOAD
 * ============================================================
 *
 * Đây là 2 hàm mà page.tsx của mày đang import.
 *
 * Trước đó file thiếu nên VS Code báo:
 *
 * no exported member 'loadMathProfile'
 * no exported member 'saveMathProfile'
 *
 * ============================================================
 */

const STORAGE_KEY =
  "grade1-math-learning-profile";

export function loadMathProfile(): MathLearningProfile {
  if (
    typeof window === "undefined"
  ) {
    return createDefaultMathProfile();
  }

  try {
    const raw =
      localStorage.getItem(
        STORAGE_KEY
      );

    if (!raw) {
      return createDefaultMathProfile();
    }

    const parsed =
      JSON.parse(raw);

    /**
     * Merge với default để tránh
     * lỗi nếu sau này thêm skill.
     */
    const defaultProfile =
      createDefaultMathProfile();

    return {
      ...defaultProfile,
      ...parsed,

      skills: {
        ...defaultProfile.skills,
        ...(parsed.skills ?? {}),
      },
    };
  } catch {
    return createDefaultMathProfile();
  }
}

export function saveMathProfile(
  profile: MathLearningProfile
): void {
  if (
    typeof window === "undefined"
  ) {
    return;
  }

  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(profile)
    );
  } catch {
    // Không làm crash game nếu localStorage lỗi.
  }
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

  return (
    stats.correct /
    stats.total
  );
}

/**
 * ============================================================
 * GLOBAL ACCURACY
 * ============================================================
 */

export function getOverallAccuracy(
  profile: MathLearningProfile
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

export function recordMathAnswer(
  profile: MathLearningProfile,
  skill: MathSkill,
  isCorrect: boolean
): MathLearningProfile {
  const next: MathLearningProfile =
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
    calculateAdaptiveLevel(next);

  return next;
}

/**
 * ============================================================
 * ADAPTIVE LEVEL
 * ============================================================
 *
 * Không dùng level để ép bé làm số khó kiểu:
 *
 * 660.000.000 + 6.431.075
 *
 * Mà level cao hơn chỉ mở rộng:
 *
 * 1.000
 * 10.000
 * 100.000
 * 1.000.000
 * 1.000.000.000
 * 1.000.000.000.000
 *
 * nhưng số luôn TRÒN.
 *
 * ============================================================
 */

export function calculateAdaptiveLevel(
  profile: MathLearningProfile
): number {
  /**
   * 5 câu đầu chưa tăng level.
   */
  if (
    profile.totalAnswered < 5
  ) {
    return profile.level;
  }

  const accuracy =
    getOverallAccuracy(profile);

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
   * 90%+ và streak 5
   * -> tăng.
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
 * Đây KHÔNG phải giới hạn phép tính.
 *
 * Nó chỉ quyết định độ lớn của các số tròn.
 *
 * ============================================================
 */

export function getMaxNumberForLevel(
  level: number
): bigint {
  const levels: bigint[] = [
    10n,
    100n,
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
    10000000000000000000n,
    100000000000000000000n,
    1000000000000000000000n,
  ];

  if (level <= 0) {
    return levels[0];
  }

  if (
    level <= levels.length
  ) {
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
 *
 * Difficulty chỉ phục vụ hệ thống.
 * Generator vẫn ưu tiên số TRÒN.
 * ============================================================
 */

export function getDifficultyForLevel(
  level: number
): QuestionDifficulty {
  if (level <= 7) {
    return "easy";
  }

  if (level <= 15) {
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
        profile.skills[skill]
          .total > 0
    );

  if (
    testedSkills.length === 0
  ) {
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
      weakest = skill;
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
 * 70% kỹ năng yếu
 * 30% kỹ năng còn lại
 * ============================================================
 */

export function chooseAdaptiveSkill(
  profile: MathLearningProfile
): MathSkill {
  const weakest =
    getWeakestSkill(profile);

  if (
    Math.random() < 0.7
  ) {
    return weakest;
  }

  return Math.random() < 0.5
    ? "addition"
    : "subtraction";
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

    accuracy: Math.round(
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