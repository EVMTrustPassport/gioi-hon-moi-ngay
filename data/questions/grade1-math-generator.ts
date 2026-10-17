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
 * 4. Số luôn TRÒN.
 *
 * 5. KHÔNG THU GỌN SỐ.
 *
 *    1.000
 *    1.000.000
 *    1.000.000.000
 *    1.000.000.000.000
 *    1.000.000.000.000.000
 *
 * 6. GIỚI HẠN TỐI ĐA 16 CHỮ SỐ.
 *
 *    1.000.000.000.000.000
 *
 *    = 1 triệu tỷ
 *
 *    Đây là mức lớn nhất được phép hiển thị.
 *
 * 7. Nếu adaptive truyền maxNumber lớn hơn giới hạn,
 *    generator tự giới hạn lại.
 *
 * 8. Không cắt số.
 *    Không đổi số thành "1 triệu tỷ".
 *    Nếu vượt giới hạn thì phải sinh số khác.
 *
 * 9. Không sinh số lẻ kiểu:
 *
 *    6.431.075
 *    660.123.456
 *
 * ============================================================
 */

/**
 * ============================================================
 * GIỚI HẠN HIỂN THỊ
 * ============================================================
 *
 * 16 chữ số:
 *
 * 1.000.000.000.000.000
 *
 * Đây là:
 *
 * 1 triệu tỷ
 *
 * Nhưng vẫn hiển thị đầy đủ bằng số.
 */

const MAX_DISPLAY_DIGITS = 16;

const MAX_DISPLAY_NUMBER =
  9999999999999999n;

/**
 * ============================================================
 * RANDOM INT
 * ============================================================
 */

function randomInt(
  min: number,
  max: number
): number {
  return (
    Math.floor(
      Math.random() *
        (max - min + 1)
    ) + min
  );
}

/**
 * ============================================================
 * SHUFFLE
 * ============================================================
 */

function shuffle<T>(
  array: T[]
): T[] {
  const result = [...array];

  for (
    let i = result.length - 1;
    i > 0;
    i--
  ) {
    const j = Math.floor(
      Math.random() * (i + 1)
    );

    [
      result[i],
      result[j],
    ] = [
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
 * BigInt vẫn được giữ nguyên giá trị.
 *
 * 1000
 *   -> 1.000
 *
 * 1000000
 *   -> 1.000.000
 *
 * 1000000000000000
 *   -> 1.000.000.000.000.000
 *
 * Không thu gọn thành chữ.
 */

function formatNumber(
  value: bigint
): string {
  return value.toLocaleString("vi-VN");
}

/**
 * ============================================================
 * LIMIT MAX NUMBER
 * ============================================================
 *
 * Adaptive có thể truyền maxNumber rất lớn.
 *
 * Nhưng giao diện lớp 1 chỉ cho phép tối đa
 * 16 chữ số.
 */

function getSafeMaxNumber(
  maxNumber?: bigint
): bigint {
  if (maxNumber === undefined) {
    return 100n;
  }

  if (maxNumber < 1n) {
    return 1n;
  }

  return maxNumber > 100n
    ? 100n
    : maxNumber;
}

/**
 * ============================================================
 * KIỂM TRA SỐ CÓ NẰM TRONG GIỚI HẠN
 * ============================================================
 */

function isDisplayableNumber(
  value: bigint
): boolean {
  return (
    value >= 0n &&
    value <= MAX_DISPLAY_NUMBER
  );
}

/**
 * ============================================================
 * TẠO SỐ TRÒN
 * ============================================================
 *
 * place:
 *
 * 0  -> 1
 * 1  -> 10
 * 2  -> 100
 * 3  -> 1.000
 * 6  -> 1.000.000
 * 9  -> 1.000.000.000
 * 12 -> 1.000.000.000.000
 * 15 -> 1.000.000.000.000.000
 *
 * coefficient từ 1 -> 9.
 */

function randomRoundNumber(
  maxNumber: bigint
): bigint {
  if (
    maxNumber <= 10n
  ) {
    return BigInt(
      randomInt(
        0,
        Number(maxNumber)
      )
    );
  }

  /**
   * Tìm bậc lớn nhất.
   */

  let place = 1n;

  while (
    place * 10n <=
    maxNumber
  ) {
    place *= 10n;
  }

  /**
   * Tạo các bậc:
   *
   * 1
   * 10
   * 100
   * 1.000
   * ...
   */

  const places: bigint[] = [];

  let current = 1n;

  while (
    current <= place
  ) {
    places.push(current);
    current *= 10n;
  }

  /**
   * Không chọn số 0.
   *
   * Bắt đầu từ 10 để ưu tiên
   * số có ý nghĩa về hàng.
   */

  const minIndex =
    places.length > 1
      ? 1
      : 0;

  const selectedPlace =
    places[
      randomInt(
        minIndex,
        places.length - 1
      )
    ];

  /**
   * Hệ số 1 -> 9.
   */

  let coefficient =
    BigInt(
      randomInt(1, 9)
    );

  let result =
    coefficient *
    selectedPlace;

  /**
   * Không vượt maxNumber.
   */

  while (
    result > maxNumber
  ) {
    coefficient =
      BigInt(
        randomInt(1, 9)
      );

    result =
      coefficient *
      selectedPlace;
  }

  return result;
}

/**
 * ============================================================
 * TẠO ĐÁP ÁN
 * ============================================================
 *
 * Đáp án cũng phải nằm trong giới hạn 16 chữ số.
 */

function createNumberAnswers(
  correct: bigint
): string[] {
  const answers =
    new Set<bigint>();

  answers.add(correct);

  /**
   * Xác định bước.
   *
   * Ví dụ:
   *
   * 5.000
   * -> step = 1.000
   *
   * 500.000
   * -> step = 100.000
   *
   * 2.000.000.000
   * -> step = 100.000.000
   */

  let step = 1n;

  if (
    correct >= 100n
  ) {
    let temp = correct;

    while (
      temp >= 100n
    ) {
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
    attempts < 200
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

    /**
     * Không âm.
     *
     * Không vượt 16 chữ số.
     */

    if (
      isDisplayableNumber(
        candidate
      )
    ) {
      answers.add(
        candidate
      );
    }
  }

  /**
   * Fallback.
   *
   * Vẫn đảm bảo không vượt
   * giới hạn hiển thị.
   */

  let fallback = step;

  while (
    answers.size < 4
  ) {
    if (
      isDisplayableNumber(
        fallback
      ) &&
      !answers.has(
        fallback
      )
    ) {
      answers.add(
        fallback
      );
    }

    fallback += step;

    /**
     * Không để vòng lặp chạy
     * vô hạn khi step quá lớn.
     */

    if (
      fallback >
      MAX_DISPLAY_NUMBER
    ) {
      fallback = 1n;

      while (
        answers.size < 4
      ) {
        if (
          !answers.has(
            fallback
          )
        ) {
          answers.add(
            fallback
          );
        }

        fallback++;
      }

      break;
    }
  }

  return shuffle(
    [...answers].map(
      formatNumber
    )
  );
}

/**
 * ============================================================
 * ADDITION
 * ============================================================
 */

function randomIntegerWithParity(
  maxNumber: bigint,
  parity: 0 | 1,
  minNumber: bigint = 1n
): bigint {
  const max = maxNumber < 1n ? 1n : maxNumber;
  let first = Number(minNumber < 1n ? 1n : minNumber);
  const upper = Number(max);

  if (first % 2 !== parity) {
    first++;
  }

  if (first > upper) {
    return max;
  }

  const count = Math.floor((upper - first) / 2) + 1;
  return BigInt(
    first + 2 * Math.floor(Math.random() * count)
  );
}

function randomPositiveRound(maxNumber: bigint): bigint {
  const max = maxNumber < 1n ? 1n : maxNumber;
  const value = randomRoundNumber(max);

  if (value < 1n) return 1n;
  return value > max ? max : value;
}
export function generateAdditionQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  maxNumber?: bigint
): QuizQuestion {
  const requestedMax = getSafeMaxNumber(maxNumber);
  const limit = requestedMax < 2n ? 2n : requestedMax;

  let a: bigint;
  let b: bigint;
  const mode = Math.floor(Math.random() * 4);

  if (mode === 0) {
    // So le + so le
    a = randomIntegerWithParity(limit - 1n, 1, 1n);
    b = randomIntegerWithParity(limit - a, 1, 1n);
  } else if (mode === 1) {
    // So le + so chan, hoac so chan + so le
    const firstParity: 0 | 1 = Math.random() < 0.5 ? 1 : 0;
    const secondParity: 0 | 1 = firstParity === 1 ? 0 : 1;
    const minA = firstParity === 1 ? 1n : 2n;
    const minB = secondParity === 1 ? 1n : 2n;
    const maxA = limit - minB;

    if (maxA >= minA) {
      a = randomIntegerWithParity(maxA, firstParity, minA);
      b = randomIntegerWithParity(limit - a, secondParity, minB);
    } else {
      a = randomIntegerWithParity(limit - 1n, 1, 1n);
      b = randomIntegerWithParity(limit - a, 1, 1n);
    }
  } else if (mode === 2 && limit >= 4n) {
    // So chan + so chan
    a = randomIntegerWithParity(limit - 2n, 0, 2n);
    b = randomIntegerWithParity(limit - a, 0, 2n);
  } else if (mode === 3) {
    // Giu dang so tron quen thuoc
    a = randomPositiveRound(limit / 2n);
    b = randomPositiveRound(limit - a);
  } else {
    a = randomIntegerWithParity(limit - 1n, 1, 1n);
    b = randomIntegerWithParity(limit - a, 1, 1n);
  }

  const correct = a + b;
  const answers = createNumberAnswers(correct);

  return {
    id,
    category: "grade1",
    topic: "math",
    difficulty,
    question: `${formatNumber(a)} + ${formatNumber(b)} = ?`,
    answers,
    correctAnswer: formatNumber(correct),
    questionType: "addition",
    explanation: `${formatNumber(a)} + ${formatNumber(b)} = ${formatNumber(correct)}`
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
  const max = getSafeMaxNumber(maxNumber);

  let a: bigint;
  let b: bigint;
  const mode = Math.floor(Math.random() * 5);

  if (mode === 4) {
    // Giu dang so tron
    a = randomPositiveRound(max);
    b = randomPositiveRound(a);
  } else {
    const parityA: 0 | 1 =
      mode === 0 || mode === 1 ? 1 : 0;

    const parityB: 0 | 1 =
      mode === 0 || mode === 2 ? 1 : 0;

    const minA =
      parityA === 1
        ? (parityB === 0 ? 3n : 1n)
        : 2n;

    const minB = parityB === 1 ? 1n : 2n;

    if (max >= minA) {
      a = randomIntegerWithParity(max, parityA, minA);
      b = randomIntegerWithParity(a, parityB, minB);
    } else {
      a = BigInt(
        Math.floor(Math.random() * Number(max)) + 1
      );
      b = BigInt(
        Math.floor(Math.random() * Number(a + 1n))
      );
    }
  }

  if (b > a) {
    [a, b] = [b, a];
  }

  const correct = a - b;
  const answers = createNumberAnswers(correct);

  return {
    id,
    category: "grade1",
    topic: "math",
    difficulty,
    question: `${formatNumber(a)} - ${formatNumber(b)} = ?`,
    answers,
    correctAnswer: formatNumber(correct),
    questionType: "subtraction",
    explanation: `${formatNumber(a)} - ${formatNumber(b)} = ${formatNumber(correct)}`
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
  difficulty: QuestionDifficulty =
    "easy",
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
  difficulty: QuestionDifficulty =
    "easy",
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
  difficulty: QuestionDifficulty =
    "easy",
  maxNumber?: bigint
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];

  for (
    let i = 0;
    i < count;
    i++
  ) {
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

