import type {
  QuizQuestion,
  QuestionDifficulty,
} from "./types";

export type MathSkill =
  | "addition"
  | "subtraction";

export type MathGeneratorOptions = {
  skill?: MathSkill;
  difficulty?: QuestionDifficulty;
  maxNumber?: bigint;
};

/**
 * ============================================================
 * TOÁN LỚP 1 - GENERATOR
 * ============================================================
 *
 * NGUYÊN TẮC:
 *
 * 1. Chỉ phép cộng và trừ.
 * 2. Không có chữ trong câu hỏi.
 * 3. Số có thể rất lớn.
 * 4. Nhưng số luôn TRÒN:
 *
 *    1.000
 *    5.000
 *    10.000
 *    500.000
 *    1.000.000
 *    1.500.000.000
 *    500.000.000.000
 *
 * 5. Không sinh số lẻ kiểu:
 *
 *    6.431.075
 *    660.123.456
 *
 * ============================================================
 */

/**
 * ============================================================
 * RANDOM INT
 * ============================================================
 */

function randomInt(min: number, max: number): number {
  return (
    Math.floor(Math.random() * (max - min + 1)) + min
  );
}

/**
 * ============================================================
 * SHUFFLE
 * ============================================================
 */

function shuffle<T>(array: T[]): T[] {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [result[i], result[j]] = [
      result[j],
      result[i],
    ];
  }

  return result;
}

/**
 * ============================================================
 * FORMAT NUMBER
 * ============================================================
 *
 * 1000 -> 1.000
 * 1500000 -> 1.500.000
 * 1500000000 -> 1.500.000.000
 */

function formatNumber(value: bigint): string {
  return value.toLocaleString("vi-VN");
}

/**
 * ============================================================
 * TẠO SỐ TRÒN
 * ============================================================
 *
 * place:
 *
 * 0 -> 1
 * 1 -> 10
 * 2 -> 100
 * 3 -> 1.000
 * 6 -> 1.000.000
 * 9 -> 1.000.000.000
 * 12 -> 1.000.000.000.000
 *
 * coefficient từ 1 -> 9
 *
 * Ví dụ:
 *
 * 5 × 1.000 = 5.000
 * 2 × 1.000.000 = 2.000.000
 * 5 × 1.000.000.000 = 5.000.000.000
 */

function randomRoundNumber(
  maxNumber: bigint
): bigint {
  if (maxNumber <= 10n) {
    return BigInt(randomInt(0, Number(maxNumber)));
  }

  /**
   * Tìm bậc lớn nhất.
   */
  let place = 1n;

  while (place * 10n <= maxNumber) {
    place *= 10n;
  }

  /**
   * Chọn một bậc tròn.
   *
   * Ví dụ max = 1.000.000.000
   *
   * có thể chọn:
   *
   * 10
   * 100
   * 1.000
   * 10.000
   * ...
   * 1.000.000.000
   */
  const places: bigint[] = [];

  let current = 1n;

  while (current <= place) {
    places.push(current);
    current *= 10n;
  }

  /**
   * Không chọn quá lớn một cách liên tục.
   * Có xu hướng chọn số tròn vừa phải.
   */
  const selectedPlace =
    places[randomInt(1, places.length - 1)];

  /**
   * Hệ số 1 -> 9.
   */
  let coefficient = BigInt(
    randomInt(1, 9)
  );

  let result =
    coefficient * selectedPlace;

  /**
   * Không vượt maxNumber.
   */
  while (result > maxNumber) {
    coefficient = BigInt(
      randomInt(1, 5)
    );

    result =
      coefficient * selectedPlace;
  }

  return result;
}

/**
 * ============================================================
 * TẠO ĐÁP ÁN
 * ============================================================
 *
 * Đáp án cũng phải TRÒN.
 */

function createNumberAnswers(
  correct: bigint
): string[] {
  const answers = new Set<bigint>();

  answers.add(correct);

  /**
   * Xác định độ lớn của số.
   *
   * Ví dụ:
   *
   * 5.000 -> 1.000
   * 500.000 -> 100.000
   * 2.000.000.000 -> 100.000.000
   */
  let step = 1n;

  if (correct >= 100n) {
    let temp = correct;

    while (temp >= 100n) {
      temp /= 10n;
      step *= 10n;
    }
  }

  /**
   * Tạo các đáp án gần nhau.
   */
  let attempts = 0;

  while (
    answers.size < 4 &&
    attempts < 100
  ) {
    attempts++;

    const offset =
      BigInt(
        randomInt(1, 5)
      ) * step;

    const candidate =
      Math.random() < 0.5
        ? correct - offset
        : correct + offset;

    if (candidate >= 0n) {
      answers.add(candidate);
    }
  }

  /**
   * Fallback.
   */
  let fallback = step;

  while (answers.size < 4) {
    if (!answers.has(fallback)) {
      answers.add(fallback);
    }

    fallback += step;
  }

  return shuffle(
    [...answers].map(formatNumber)
  );
}

/**
 * ============================================================
 * ADDITION
 * ============================================================
 */

export function generateAdditionQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  maxNumber?: bigint
): QuizQuestion {
  /**
   * Nếu adaptive truyền maxNumber,
   * dùng nó.
   *
   * Nếu không:
   * vẫn cho phép số lớn.
   */
  const max =
    maxNumber ?? 1000000000000n;

  let a = randomRoundNumber(max);
  let b = randomRoundNumber(max);

  /**
   * Tránh trường hợp cả hai số quá nhỏ
   * khi max rất lớn.
   */
  if (max >= 1000n) {
    while (
      a < 1000n &&
      b < 1000n
    ) {
      a = randomRoundNumber(max);
      b = randomRoundNumber(max);
    }
  }

  const correct = a + b;

  const answers =
    createNumberAnswers(correct);

  return {
    id,
    category: "grade1",
    topic: "math",
    difficulty,

    /**
     * CHỈ PHÉP TÍNH.
     */
    question:
      `${formatNumber(a)} + ${formatNumber(b)} = ?`,

    answers,

    correctAnswer:
      formatNumber(correct),

    questionType: "addition",

    explanation:
      `${formatNumber(a)} + ${formatNumber(b)} = ${formatNumber(correct)}`
  };
}

/**
 * ============================================================
 * SUBTRACTION
 * ============================================================
 */

export function generateSubtractionQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  maxNumber?: bigint
): QuizQuestion {
  const max =
    maxNumber ?? 1000000000000n;

  let a = randomRoundNumber(max);
  let b = randomRoundNumber(max);

  /**
   * Không cho kết quả âm.
   */
  if (b > a) {
    [a, b] = [b, a];
  }

  /**
   * Tránh những câu 0 - 0.
   */
  if (a === b) {
    b = 0n;
  }

  const correct = a - b;

  const answers =
    createNumberAnswers(correct);

  return {
    id,
    category: "grade1",
    topic: "math",
    difficulty,

    /**
     * CHỈ PHÉP TÍNH.
     */
    question:
      `${formatNumber(a)} - ${formatNumber(b)} = ?`,

    answers,

    correctAnswer:
      formatNumber(correct),

    questionType: "subtraction",

    explanation:
      `${formatNumber(a)} - ${formatNumber(b)} = ${formatNumber(correct)}`
  };
}

/**
 * ============================================================
 * GENERATE BY SKILL
 * ============================================================
 */

export function generateMathQuestion(
  id: string,
  skill: MathSkill,
  difficulty: QuestionDifficulty = "easy",
  maxNumber?: bigint
): QuizQuestion {
  switch (skill) {
    case "addition":
      return generateAdditionQuestion(
        id,
        difficulty,
        maxNumber
      );

    case "subtraction":
      return generateSubtractionQuestion(
        id,
        difficulty,
        maxNumber
      );

    default:
      return generateAdditionQuestion(
        id,
        difficulty,
        maxNumber
      );
  }
}

/**
 * ============================================================
 * RANDOM MATH QUESTION
 * ============================================================
 */

export function generateRandomMathQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  maxNumber?: bigint
): QuizQuestion {
  const skills: MathSkill[] = [
    "addition",
    "subtraction",
  ];

  const skill =
    skills[
      randomInt(
        0,
        skills.length - 1
      )
    ];

  return generateMathQuestion(
    id,
    skill,
    difficulty,
    maxNumber
  );
}

/**
 * ============================================================
 * GENERATE BATCH
 * ============================================================
 */

export function generateMathQuestions(
  count: number,
  difficulty: QuestionDifficulty = "easy",
  maxNumber?: bigint
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];

  for (let i = 0; i < count; i++) {
    questions.push(
      generateRandomMathQuestion(
        `grade1-math-generated-${Date.now()}-${i}`,
        difficulty,
        maxNumber
      )
    );
  }

  return questions;
}