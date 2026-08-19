import type {
  QuestionDifficulty,
  QuizQuestion,
} from "./types";

/* =========================================================
   TYPES
========================================================= */

type DraftQuestion = Omit<
  QuizQuestion,
  "id" | "category" | "answers" | "correctAnswer"
> & {
  id: string;
  questionType: string;
  correctAnswer: string | number;
  distractors: Array<string | number>;
};

/* =========================================================
   HELPERS
========================================================= */

function hash(value: string) {
  let result = 2166136261;

  for (const character of value) {
    result ^= character.charCodeAt(0);
    result = Math.imul(result, 16777619);
  }

  return result >>> 0;
}

function difficulty(
  index: number,
): QuestionDifficulty {
  if (index % 5 === 0) return "hard";
  if (index % 2 === 0) return "medium";
  return "easy";
}

function gcd(a: number, b: number): number {
  return b === 0
    ? Math.abs(a)
    : gcd(b, a % b);
}

function lcm(a: number, b: number) {
  return Math.abs(a * b) / gcd(a, b);
}

function fraction(
  numerator: number,
  denominator: number,
) {
  if (denominator === 0) {
    throw new Error(
      "Mẫu số không được bằng 0.",
    );
  }

  const sign =
    denominator < 0 ? -1 : 1;

  const n = numerator * sign;
  const d = Math.abs(denominator);

  const divisor = gcd(
    Math.abs(n),
    d,
  );

  const reducedN =
    n / divisor;

  const reducedD =
    d / divisor;

  if (reducedD === 1) {
    return String(reducedN);
  }

  return `${reducedN}/${reducedD}`;
}

function formatNumber(
  value: number,
) {
  return value.toLocaleString(
    "vi-VN",
  );
}

function createQuestion(
  draft: DraftQuestion,
): QuizQuestion {
  const correctAnswer =
    String(draft.correctAnswer);

  const uniqueAnswers: string[] = [];

  const addAnswer = (
    value: string | number,
  ) => {
    const text = String(value);

    if (
      text.trim() &&
      !uniqueAnswers.includes(text)
    ) {
      uniqueAnswers.push(text);
    }
  };

  addAnswer(correctAnswer);

  for (
    const distractor of
      draft.distractors
  ) {
    addAnswer(distractor);
  }

  /*
   * Nếu đáp án có dạng số hoặc số + đơn vị,
   * tự sinh thêm đáp án nhiễu khi bị thiếu/trùng.
   *
   * Ví dụ:
   * 20
   * 20 cm
   * 20 cm²
   * 20%
   * 200.000 đồng
   */
  const numericMatch =
    correctAnswer.match(
      /^(-?\d+(?:[.,]\d+)?)\s*(.*)$/,
    );

  if (
    uniqueAnswers.length < 4 &&
    numericMatch
  ) {
    const numericValue =
      Number(
        numericMatch[1].replace(
          ",",
          ".",
        ),
      );

    const unit =
      numericMatch[2].trim();

    const possibleValues = [
      numericValue + 1,
      numericValue - 1,
      numericValue + 2,
      numericValue - 2,
      numericValue + 5,
      numericValue - 5,
      numericValue * 2,
      numericValue / 2,
      numericValue * 1.5,
    ];

    for (
      const value of possibleValues
    ) {
      if (
        !Number.isFinite(value)
      ) {
        continue;
      }

      const rounded =
        Number(value.toFixed(2));

      const candidate =
        unit
          ? `${rounded} ${unit}`
          : String(rounded);

      addAnswer(candidate);

      if (
        uniqueAnswers.length >= 4
      ) {
        break;
      }
    }
  }

  /*
   * Đối với câu trả lời bằng chữ mà generator
   * chưa cung cấp đủ 4 lựa chọn:
   *
   * Không để cả ứng dụng crash.
   *
   * Đây chỉ là fallback cuối cùng.
   * Các generator chuẩn vẫn nên tự cung cấp
   * distractor có ý nghĩa.
   */
  const genericFallbacks = [
    "Không xác định",
    "Không có đáp án nào đúng",
    "Cả hai đều đúng",
    "Cả hai đều sai",
    "Không đủ dữ kiện",
  ];

  if (
    uniqueAnswers.length < 4
  ) {
    for (
      const fallback of
        genericFallbacks
    ) {
      addAnswer(fallback);

      if (
        uniqueAnswers.length >= 4
      ) {
        break;
      }
    }
  }

  if (
    uniqueAnswers.length < 4
  ) {
    throw new Error(
      `Không thể tạo đủ 4 đáp án cho câu ${draft.id}.`,
    );
  }

  const selectedAnswers =
    uniqueAnswers.slice(0, 4);

  /*
   * Đảo vị trí đáp án theo ID.
   * Cùng một ID luôn cho cùng thứ tự,
   * tránh đáp án đúng luôn nằm ở vị trí đầu.
   */
  const offset =
    hash(draft.id) %
    selectedAnswers.length;

  const answers = [
    ...selectedAnswers.slice(
      offset,
    ),
    ...selectedAnswers.slice(
      0,
      offset,
    ),
  ];

  return {
    id: draft.id,
    category: "math",
    topic: draft.topic,
    questionType:
      draft.questionType,
    difficulty:
      draft.difficulty,
    question:
      draft.question,
    answers,
    correctAnswer,
    explanation:
      draft.explanation,
    fact:
      draft.fact,
    image:
      draft.image,
  };
}

/* =========================================================
   1. SỐ HỌC
   TOPIC: arithmetic
========================================================= */

function generateArithmeticQuestions() {
  const questions:
    QuizQuestion[] = [];

  let index = 0;

  /* -------------------------------------------------------
     DẠNG 1: CỘNG
  ------------------------------------------------------- */

  for (
    let a = 15;
    a <= 300;
    a += 7
  ) {
    const b =
      11 + (a % 47);

    const answer = a + b;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-add-${a}-${b}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-add",
        difficulty:
          difficulty(index++),
        question:
          `${a} + ${b} bằng bao nhiêu?`,
        correctAnswer: answer,
        distractors: [
          answer + 10,
          answer - 10,
          answer + 2,
        ],
        explanation:
          `${a} + ${b} = ${answer}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 2: TRỪ
  ------------------------------------------------------- */

  for (
    let a = 40;
    a <= 400;
    a += 9
  ) {
    const b =
      5 + (a % 31);

    const answer = a - b;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-subtract-${a}-${b}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-subtract",
        difficulty:
          difficulty(index++),
        question:
          `${a} − ${b} bằng bao nhiêu?`,
        correctAnswer: answer,
        distractors: [
          a + b,
          answer + 10,
          answer - 5,
        ],
        explanation:
          `${a} − ${b} = ${answer}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 3: NHÂN
  ------------------------------------------------------- */

  for (
    let a = 3;
    a <= 30;
    a++
  ) {
    const b =
      2 + (a % 11);

    const answer = a * b;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-multiply-${a}-${b}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-multiply",
        difficulty:
          difficulty(index++),
        question:
          `${a} × ${b} bằng bao nhiêu?`,
        correctAnswer: answer,
        distractors: [
          a + b,
          a * (b + 1),
          (a + 1) * b,
        ],
        explanation:
          `${a} × ${b} = ${answer}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 4: CHIA
  ------------------------------------------------------- */

  for (
    let divisor = 2;
    divisor <= 20;
    divisor++
  ) {
    const quotient =
      3 + divisor;

    const dividend =
      divisor * quotient;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-divide-${dividend}-${divisor}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-divide",
        difficulty:
          difficulty(index++),
        question:
          `${dividend} ÷ ${divisor} bằng bao nhiêu?`,
        correctAnswer:
          quotient,
        distractors: [
          quotient + 1,
          quotient - 1,
          divisor,
        ],
        explanation:
          `${dividend} ÷ ${divisor} = ${quotient}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 5: TÌM SỐ HẠNG CHƯA BIẾT
  ------------------------------------------------------- */

  for (
    let x = 5;
    x <= 50;
    x += 3
  ) {
    const b =
      7 + (x % 9);

    const total =
      x + b;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-missing-addend-${x}-${b}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-missing-addend",
        difficulty:
          difficulty(index++),
        question:
          `Điền số thích hợp vào ô trống: □ + ${b} = ${total}.`,
        correctAnswer: x,
        distractors: [
          x + b,
          x + 1,
          x - 1,
        ],
        explanation:
          `Số cần tìm là ${total} − ${b} = ${x}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 6: TÌM SỐ BỊ TRỪ
  ------------------------------------------------------- */

  for (
    let x = 20;
    x <= 100;
    x += 5
  ) {
    const b =
      4 + (x % 13);

    const result =
      x - b;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-missing-minuend-${x}-${b}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-missing-minuend",
        difficulty:
          difficulty(index++),
        question:
          `Tìm số □ biết □ − ${b} = ${result}.`,
        correctAnswer: x,
        distractors: [
          result - b,
          result,
          x + b,
        ],
        explanation:
          `□ = ${result} + ${b} = ${x}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 7: TÌM THỪA SỐ
  ------------------------------------------------------- */

  for (
    let x = 2;
    x <= 20;
    x++
  ) {
    const multiplier =
      3 + (x % 7);

    const product =
      x * multiplier;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-missing-factor-${x}-${multiplier}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-missing-factor",
        difficulty:
          difficulty(index++),
        question:
          `Tìm x: ${multiplier} × x = ${product}.`,
        correctAnswer: x,
        distractors: [
          x + 1,
          x - 1,
          multiplier,
        ],
        explanation:
          `x = ${product} ÷ ${multiplier} = ${x}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 8: THỨ TỰ PHÉP TÍNH
  ------------------------------------------------------- */

  for (
    let a = 2;
    a <= 25;
    a++
  ) {
    const b =
      2 + (a % 7);

    const c =
      2 + (a % 5);

    const answer =
      a + b * c;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-order-${a}-${b}-${c}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-order-operations",
        difficulty:
          difficulty(index++),
        question:
          `Tính ${a} + ${b} × ${c}.`,
        correctAnswer: answer,
        distractors: [
          (a + b) * c,
          answer + c,
          answer - b,
        ],
        explanation:
          `Thực hiện phép nhân trước: ${b} × ${c} = ${
            b * c
          }, sau đó cộng ${a}. Kết quả là ${answer}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 9: PHÉP TÍNH CÓ NGOẶC
  ------------------------------------------------------- */

  for (
    let a = 3;
    a <= 25;
    a++
  ) {
    const b =
      2 + (a % 8);

    const c =
      2 + (a % 4);

    const answer =
      (a + b) * c;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-parentheses-${a}-${b}-${c}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-parentheses",
        difficulty:
          difficulty(index++),
        question:
          `Tính (${a} + ${b}) × ${c}.`,
        correctAnswer: answer,
        distractors: [
          a + b * c,
          answer + c,
          answer - c,
        ],
        explanation:
          `Tính trong ngoặc trước: ${a} + ${b} = ${
            a + b
          }. Sau đó nhân ${c}, được ${answer}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 10: TRUNG BÌNH CỘNG
  ------------------------------------------------------- */

  for (
    let middle = 10;
    middle <= 100;
    middle += 5
  ) {
    const a =
      middle - 4;

    const b = middle;

    const c =
      middle + 4;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-average-${middle}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-average",
        difficulty:
          difficulty(index++),
        question:
          `Trung bình cộng của ${a}, ${b} và ${c} là bao nhiêu?`,
        correctAnswer:
          middle,
        distractors: [
          middle + 4,
          middle - 4,
          a + b + c,
        ],
        explanation:
          `(${a} + ${b} + ${c}) ÷ 3 = ${middle}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 11: CHIA CÓ DƯ
  ------------------------------------------------------- */

  for (
    let divisor = 3;
    divisor <= 20;
    divisor++
  ) {
    const quotient =
      4 + (divisor % 6);

    const remainder =
      Math.max(
        1,
        divisor - 2,
      );

    const dividend =
      divisor * quotient +
      remainder;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-remainder-${dividend}-${divisor}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-remainder",
        difficulty:
          difficulty(index++),
        question:
          `${dividend} chia ${divisor} dư bao nhiêu?`,
        correctAnswer:
          remainder,
        distractors: [
          quotient,
          remainder + 1,
          Math.max(
            0,
            remainder - 1,
          ),
        ],
        explanation:
          `${dividend} = ${divisor} × ${quotient} + ${remainder}, nên số dư là ${remainder}.`,
      }),
    );
  }

 /* -------------------------------------------------------
   DẠNG 12: SO SÁNH BIỂU THỨC
------------------------------------------------------- */

for (
  let a = 5;
  a <= 40;
  a += 2
) {
  const left = a * 3;
  const right = a * 2 + 5;

  const answer =
    left > right
      ? ">"
      : left < right
        ? "<"
        : "=";

  questions.push(
    createQuestion({
      id: `math-arithmetic-compare-${a}`,
      topic: "arithmetic",
      questionType:
        "arithmetic-compare-expression",
      difficulty:
        difficulty(index++),

      question:
        `Điền dấu thích hợp vào ô trống: ${a} × 3 □ ${a} × 2 + 5.`,

      correctAnswer: answer,

      distractors: [
        ">",
        "<",
        "=",
        "Không xác định",
      ].filter(
        item => item !== answer,
      ),

      explanation:
        `Ta có ${a} × 3 = ${left} và ${a} × 2 + 5 = ${right}. ` +
        `Vì vậy dấu thích hợp là "${answer}".`,
    }),
  );
}

  /* -------------------------------------------------------
     DẠNG 13: LÀM TRÒN
  ------------------------------------------------------- */

  for (
    let number = 123;
    number <= 999;
    number += 37
  ) {
    const answer =
      Math.round(
        number / 10,
      ) * 10;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-round-${number}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-rounding",
        difficulty:
          difficulty(index++),
        question:
          `Làm tròn số ${number} đến hàng chục.`,
        correctAnswer: answer,
        distractors: [
          Math.floor(
            number / 10,
          ) * 10,
          Math.ceil(
            number / 100,
          ) * 100,
          number,
        ],
        explanation:
          `${number} làm tròn đến hàng chục được ${answer}.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 14: SỐ LIỀN TRƯỚC / LIỀN SAU
  ------------------------------------------------------- */

  for (
    let number = 20;
    number <= 200;
    number += 9
  ) {
    questions.push(
      createQuestion({
        id:
          `math-arithmetic-successor-${number}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-successor",
        difficulty:
          difficulty(index++),
        question:
          `Số tự nhiên liền sau của ${number} là số nào?`,
        correctAnswer:
          number + 1,
        distractors: [
          number - 1,
          number + 2,
          number + 10,
        ],
        explanation:
          `Số liền sau của ${number} là ${
            number + 1
          }.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 15: TÍNH CHẤT CHIA HẾT
  ------------------------------------------------------- */

  for (
    let n = 12;
    n <= 150;
    n += 6
  ) {
    questions.push(
      createQuestion({
        id:
          `math-arithmetic-divisibility-${n}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-divisibility",
        difficulty:
          difficulty(index++),
        question:
          `Trong các số sau, số nào chắc chắn là ước của ${n}?`,
        correctAnswer: 2,
        distractors: [
          n + 1,
          n + 3,
          n + 5,
        ],
        explanation:
          `${n} là số chẵn nên chia hết cho 2.`,
      }),
    );
  }

  /* -------------------------------------------------------
     DẠNG 16: BÀI TOÁN LỜI VĂN
  ------------------------------------------------------- */

  for (
    let boxes = 3;
    boxes <= 20;
    boxes++
  ) {
    const perBox =
      4 + (boxes % 8);

    const total =
      boxes * perBox;

    questions.push(
      createQuestion({
        id:
          `math-arithmetic-word-box-${boxes}-${perBox}`,
        topic: "arithmetic",
        questionType:
          "arithmetic-word-problem",
        difficulty:
          difficulty(index++),
        question:
          `Có ${boxes} hộp, mỗi hộp có ${perBox} chiếc bút. Tổng cộng có bao nhiêu chiếc bút?`,
        correctAnswer:
          `${total} chiếc`,
        distractors: [
          `${boxes + perBox} chiếc`,
          `${total + perBox} chiếc`,
          `${total - perBox} chiếc`,
        ],
        explanation:
          `${boxes} × ${perBox} = ${total} chiếc bút.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   2. PHÂN SỐ
   TOPIC: fractions
========================================================= */

function generateFractionQuestions() {
  const questions:
    QuizQuestion[] = [];

  let index = 0;

  /* 1. Cộng cùng mẫu */

  for (
    let denominator = 5;
    denominator <= 30;
    denominator++
  ) {
    const a = 1;
    const b =
      2 + (denominator % 3);

    questions.push(
      createQuestion({
        id:
          `math-fraction-add-same-${denominator}`,
        topic: "fractions",
        questionType:
          "fraction-add-same-denominator",
        difficulty:
          difficulty(index++),
        question:
          `${a}/${denominator} + ${b}/${denominator} bằng bao nhiêu?`,
        correctAnswer:
          fraction(
            a + b,
            denominator,
          ),
        distractors: [
          `${a + b}/${denominator * 2}`,
          fraction(
            b - a,
            denominator,
          ),
          fraction(
            a + b + 1,
            denominator,
          ),
        ],
        explanation:
          `Cùng mẫu số nên cộng tử: (${a} + ${b})/${denominator}.`,
      }),
    );
  }

  /* 2. Trừ cùng mẫu */

  for (
    let denominator = 6;
    denominator <= 30;
    denominator++
  ) {
    const a =
      denominator - 1;

    const b =
      1 + (denominator % 3);

    questions.push(
      createQuestion({
        id:
          `math-fraction-subtract-same-${denominator}`,
        topic: "fractions",
        questionType:
          "fraction-subtract-same-denominator",
        difficulty:
          difficulty(index++),
        question:
          `${a}/${denominator} − ${b}/${denominator} bằng bao nhiêu?`,
        correctAnswer:
          fraction(
            a - b,
            denominator,
          ),
        distractors: [
          `${a - b}/${denominator * 2}`,
          fraction(
            a + b,
            denominator,
          ),
          fraction(
            a - b + 1,
            denominator,
          ),
        ],
        explanation:
          `Cùng mẫu số nên trừ tử số: (${a} − ${b})/${denominator}.`,
      }),
    );
  }

  /* 3. Cộng khác mẫu */

  for (
    let a = 2;
    a <= 20;
    a++
  ) {
    const d1 =
      2 + (a % 5);

    const d2 =
      d1 + 1;

    const common =
      lcm(d1, d2);

    const answer =
      fraction(
        common / d1 +
          common / d2,
        common,
      );

    questions.push(
      createQuestion({
        id:
          `math-fraction-add-different-${a}-${d1}-${d2}`,
        topic: "fractions",
        questionType:
          "fraction-add-different-denominator",
        difficulty:
          difficulty(index++),
        question:
          `1/${d1} + 1/${d2} bằng bao nhiêu?`,
        correctAnswer:
          answer,
        distractors: [
          `2/${d1 + d2}`,
          fraction(
            1,
            d1 + d2,
          ),
          fraction(
            2,
            common,
          ),
        ],
        explanation:
          `Quy đồng mẫu số ${common}, sau đó cộng hai phân số.`,
      }),
    );
  }

  /* 4. Trừ khác mẫu */

  for (
    let d = 3;
    d <= 20;
    d++
  ) {
    const d2 =
      d + 1;

    const answer =
      fraction(
        d2 - d,
        d * d2,
      );

    questions.push(
      createQuestion({
        id:
          `math-fraction-subtract-different-${d}`,
        topic: "fractions",
        questionType:
          "fraction-subtract-different-denominator",
        difficulty:
          difficulty(index++),
        question:
          `1/${d} − 1/${d2} bằng bao nhiêu?`,
        correctAnswer:
          answer,
        distractors: [
          `0`,
          `1/${d + d2}`,
          `2/${d * d2}`,
        ],
        explanation:
          `Quy đồng: 1/${d} − 1/${d2} = (${d2} − ${d})/${
            d * d2
          } = ${answer}.`,
      }),
    );
  }

  /* 5. Nhân phân số */

  for (
    let a = 2;
    a <= 20;
    a++
  ) {
    const b =
      a + 1;

    const answer =
      fraction(
        a,
        3 * b,
      );

    questions.push(
      createQuestion({
        id:
          `math-fraction-multiply-${a}`,
        topic: "fractions",
        questionType:
          "fraction-multiply",
        difficulty:
          difficulty(index++),
        question:
          `${a}/${b} × 1/3 bằng bao nhiêu?`,
        correctAnswer:
          answer,
        distractors: [
          fraction(
            a + 1,
            b + 3,
          ),
          fraction(
            a,
            b,
          ),
          fraction(
            a * 3,
            b,
          ),
        ],
        explanation:
          `Nhân tử với tử, mẫu với mẫu rồi rút gọn.`,
      }),
    );
  }

  /* 6. Chia phân số */

  for (
    let a = 2;
    a <= 20;
    a++
  ) {
    const denominator =
      a + 2;

    const answer =
      fraction(
        a * 2,
        denominator,
      );

    questions.push(
      createQuestion({
        id:
          `math-fraction-divide-${a}`,
        topic: "fractions",
        questionType:
          "fraction-divide",
        difficulty:
          difficulty(index++),
        question:
          `${a}/${denominator} ÷ 1/2 bằng bao nhiêu?`,
        correctAnswer:
          answer,
        distractors: [
          fraction(
            a,
            denominator * 2,
          ),
          fraction(
            a,
            denominator,
          ),
          fraction(
            a + 2,
            denominator,
          ),
        ],
        explanation:
          `Chia cho 1/2 tương đương nhân với 2.`,
      }),
    );
  }

  /* 7. Rút gọn */

  for (
    let factor = 2;
    factor <= 25;
    factor++
  ) {
    const numerator =
      3 * factor;

    const denominator =
      5 * factor;

    questions.push(
      createQuestion({
        id:
          `math-fraction-simplify-${factor}`,
        topic: "fractions",
        questionType:
          "fraction-simplify",
        difficulty:
          difficulty(index++),
        question:
          `Rút gọn phân số ${numerator}/${denominator}.`,
        correctAnswer: "3/5",
        distractors: [
          "2/5",
          "3/4",
          "5/3",
        ],
        explanation:
          `Chia cả tử và mẫu cho ${factor}, được 3/5.`,
      }),
    );
  }

  /* 8. Phân số tương đương */

  for (
    let factor = 2;
    factor <= 20;
    factor++
  ) {
    questions.push(
      createQuestion({
        id:
          `math-fraction-equivalent-${factor}`,
        topic: "fractions",
        questionType:
          "fraction-equivalent",
        difficulty:
          difficulty(index++),
        question:
          `Phân số nào bằng 2/3?`,
        correctAnswer:
          `${2 * factor}/${
            3 * factor
          }`,
        distractors: [
          `${2 * factor}/${
            3 * factor + 1
          }`,
          `${2 + factor}/${
            3 + factor
          }`,
          `${3 * factor}/${
            2 * factor
          }`,
        ],
        explanation:
          `Nhân cả tử và mẫu của 2/3 với ${factor}.`,
      }),
    );
  }

  /* 9. So sánh phân số */

  for (
    let d = 4;
    d <= 30;
    d++
  ) {
    questions.push(
      createQuestion({
        id:
          `math-fraction-compare-${d}`,
        topic: "fractions",
        questionType:
          "fraction-compare",
        difficulty:
          difficulty(index++),
        question:
          `Phân số nào lớn hơn: 1/${d} hay 1/${
            d + 1
          }?`,
        correctAnswer:
          `1/${d}`,
        distractors: [
          `1/${d + 1}`,
          "Hai phân số bằng nhau",
          "Không thể so sánh",
        ],
        explanation:
          `Hai phân số có cùng tử dương 1; mẫu nhỏ hơn thì phân số lớn hơn.`,
      }),
    );
  }

  /* 10. Phân số của một số */

  for (
    let value = 20;
    value <= 200;
    value += 10
  ) {
    const answer =
      value / 2;

    questions.push(
      createQuestion({
        id:
          `math-fraction-of-number-${value}`,
        topic: "fractions",
        questionType:
          "fraction-of-number",
        difficulty:
          difficulty(index++),
        question:
          `1/2 của ${value} bằng bao nhiêu?`,
        correctAnswer:
          answer,
        distractors: [
          value * 2,
          answer + 10,
          value - 2,
        ],
        explanation:
          `${value} × 1/2 = ${answer}.`,
      }),
    );
  }

  /* 11. Tìm số ban đầu */

  for (
    let original = 20;
    original <= 200;
    original += 10
  ) {
    const half =
      original / 2;

    questions.push(
      createQuestion({
        id:
          `math-fraction-find-whole-${original}`,
        topic: "fractions",
        questionType:
          "fraction-find-whole",
        difficulty:
          difficulty(index++),
        question:
          `1/2 của một số bằng ${half}. Số đó là bao nhiêu?`,
        correctAnswer:
          original,
        distractors: [
          half,
          half + 2,
          original + 10,
        ],
        explanation:
          `Số cần tìm = ${half} × 2 = ${original}.`,
      }),
    );
  }

  /* 12. Phần còn lại */

  for (
    let total = 20;
    total <= 200;
    total += 10
  ) {
    const used =
      total / 2;

    questions.push(
      createQuestion({
        id:
          `math-fraction-remaining-${total}`,
        topic: "fractions",
        questionType:
          "fraction-remaining",
        difficulty:
          difficulty(index++),
        question:
          `Một hộp có ${total} viên bi. An lấy 1/2 số bi. Hộp còn lại bao nhiêu viên?`,
        correctAnswer:
          total - used,
        distractors: [
          total,
          used + 5,
          total - 5,
        ],
        explanation:
          `An lấy ${used} viên, nên còn ${
            total - used
          } viên.`,
      }),
    );
  }

  /* 13. Đổi số nguyên thành phân số */

  for (
    let n = 2;
    n <= 30;
    n++
  ) {
    questions.push(
      createQuestion({
        id:
          `math-fraction-integer-${n}`,
        topic: "fractions",
        questionType:
          "fraction-integer-form",
        difficulty:
          difficulty(index++),
        question:
          `Phân số nào có giá trị bằng số nguyên ${n}?`,
        correctAnswer:
          `${n * 3}/3`,
        distractors: [
          `${n}/3`,
          `${n + 3}/3`,
          `3/${n}`,
        ],
        explanation:
          `${n * 3}/3 = ${n}.`,
      }),
    );
  }

  /* 14. Tìm tử số */

  for (
    let numerator = 2;
    numerator <= 20;
    numerator++
  ) {
    const denominator =
      numerator + 5;

    questions.push(
      createQuestion({
        id:
          `math-fraction-find-numerator-${numerator}`,
        topic: "fractions",
        questionType:
          "fraction-find-numerator",
        difficulty:
          difficulty(index++),
        question:
          `Điền số vào □ để □/${denominator} = ${
            numerator * 2
          }/${denominator * 2}.`,
        correctAnswer:
          numerator,
        distractors: [
          numerator * 2,
          denominator,
          numerator + 1,
        ],
        explanation:
          `Phân số bên phải rút gọn được ${numerator}/${denominator}.`,
      }),
    );
  }

  /* 15. Tìm mẫu số */

  for (
    let denominator = 3;
    denominator <= 20;
    denominator++
  ) {
    questions.push(
      createQuestion({
        id:
          `math-fraction-find-denominator-${denominator}`,
        topic: "fractions",
        questionType:
          "fraction-find-denominator",
        difficulty:
          difficulty(index++),
        question:
          `Điền số vào □ để 2/□ = 4/${
            denominator * 2
          }.`,
        correctAnswer:
          denominator,
        distractors: [
          denominator * 2,
          denominator + 1,
          2,
        ],
        explanation:
          `4/${
            denominator * 2
          } rút gọn bằng 2/${denominator}.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   3. PHẦN TRĂM
   TOPIC: percent
========================================================= */

function generatePercentQuestions() {
  const questions:
    QuizQuestion[] = [];

  let index = 0;

  const percents = [
    10,
    20,
    25,
    40,
    50,
    75,
  ];

  /* 1. Tính x% của số */

  for (const percent of percents) {
    for (
      let number = 100;
      number <= 500;
      number += 100
    ) {
      const answer =
        (percent * number) /
        100;

      questions.push(
        createQuestion({
          id:
            `math-percent-of-${percent}-${number}`,
          topic: "percent",
          questionType:
            "percent-of-number",
          difficulty:
            difficulty(index++),
          question:
            `${percent}% của ${number} bằng bao nhiêu?`,
          correctAnswer:
            answer,
          distractors: [
            answer + 10,
            number - answer,
            percent,
          ],
          explanation:
            `${number} × ${percent}/100 = ${answer}.`,
        }),
      );
    }
  }

  /* 2. Tìm tỷ lệ phần trăm */

  for (
    let total = 100;
    total <= 500;
    total += 100
  ) {
    const part =
      total / 4;

    questions.push(
      createQuestion({
        id:
          `math-percent-rate-${total}`,
        topic: "percent",
        questionType:
          "percent-find-rate",
        difficulty:
          difficulty(index++),
        question:
          `${part} chiếm bao nhiêu phần trăm của ${total}?`,
        correctAnswer:
          "25%",
        distractors: [
          "20%",
          "50%",
          "75%",
        ],
        explanation:
          `${part}/${total} × 100% = 25%.`,
      }),
    );
  }

  /* 3. Tìm số ban đầu */

  for (
    let original = 100;
    original <= 1000;
    original += 100
  ) {
    const half =
      original / 2;

    questions.push(
      createQuestion({
        id:
          `math-percent-find-whole-${original}`,
        topic: "percent",
        questionType:
          "percent-find-original",
        difficulty:
          difficulty(index++),
        question:
          `50% của một số bằng ${half}. Số đó bằng bao nhiêu?`,
        correctAnswer:
          original,
        distractors: [
          half,
          original + 50,
          half * 3,
        ],
        explanation:
          `${half} ÷ 50% = ${original}.`,
      }),
    );
  }

  /* 4. Giảm giá */

  for (
    let price = 100;
    price <= 1000;
    price += 100
  ) {
    const discount = 20;
    const finalPrice =
      price * 0.8;

    questions.push(
      createQuestion({
        id:
          `math-percent-discount-${price}`,
        topic: "percent",
        questionType:
          "percent-discount",
        difficulty:
          difficulty(index++),
        question:
          `Một sản phẩm giá ${price}.000 đồng được giảm ${discount}%. Giá sau giảm là bao nhiêu?`,
        correctAnswer:
          `${finalPrice}.000 đồng`,
        distractors: [
          `${price - 20}.000 đồng`,
          `${price * 0.2}.000 đồng`,
          `${price + 20}.000 đồng`,
        ],
        explanation:
          `Sau khi giảm 20%, khách trả 80% giá gốc: ${price} × 0,8 = ${finalPrice} nghìn đồng.`,
      }),
    );
  }

  /* 5. Số tiền được giảm */

  for (
    let price = 200;
    price <= 1000;
    price += 100
  ) {
    const discount =
      price * 0.25;

    questions.push(
      createQuestion({
        id:
          `math-percent-discount-amount-${price}`,
        topic: "percent",
        questionType:
          "percent-discount-amount",
        difficulty:
          difficulty(index++),
        question:
          `Một món hàng giá ${price}.000 đồng giảm 25%. Khách được giảm bao nhiêu tiền?`,
        correctAnswer:
          `${discount}.000 đồng`,
        distractors: [
          `${price - discount}.000 đồng`,
          `${price / 2}.000 đồng`,
          `25.000 đồng`,
        ],
        explanation:
          `Tiền giảm = ${price} × 25% = ${discount} nghìn đồng.`,
      }),
    );
  }

  /* 6. Tăng giá */

  for (
    let price = 100;
    price <= 800;
    price += 100
  ) {
    const newPrice =
      price * 1.1;

    questions.push(
      createQuestion({
        id:
          `math-percent-increase-${price}`,
        topic: "percent",
        questionType:
          "percent-increase",
        difficulty:
          difficulty(index++),
        question:
          `Một sản phẩm giá ${price}.000 đồng tăng giá 10%. Giá mới là bao nhiêu?`,
        correctAnswer:
          `${newPrice}.000 đồng`,
        distractors: [
          `${price + 10}.000 đồng`,
          `${price * 0.1}.000 đồng`,
          `${price - 10}.000 đồng`,
        ],
        explanation:
          `Giá mới = ${price} × 110% = ${newPrice} nghìn đồng.`,
      }),
    );
  }

  /* 7. Tăng dân số */

  for (
    let population = 1000;
    population <= 5000;
    population += 500
  ) {
    const increase =
      population * 0.1;

    const result =
      population + increase;

    questions.push(
      createQuestion({
        id:
          `math-percent-population-${population}`,
        topic: "percent",
        questionType:
          "percent-growth",
        difficulty:
          difficulty(index++),
        question:
          `Một khu vực có ${population} người. Dân số tăng 10%. Dân số mới là bao nhiêu?`,
        correctAnswer:
          result,
        distractors: [
          population + 10,
          increase,
          population - increase,
        ],
        explanation:
          `Tăng ${increase} người, nên dân số mới là ${result}.`,
      }),
    );
  }

  /* 8. Điểm đúng */

  for (
    let total = 20;
    total <= 100;
    total += 20
  ) {
    const correct =
      total * 0.8;

    questions.push(
      createQuestion({
        id:
          `math-percent-test-${total}`,
        topic: "percent",
        questionType:
          "percent-test-score",
        difficulty:
          difficulty(index++),
        question:
          `Một bài có ${total} câu. Học sinh làm đúng 80%. Học sinh làm đúng bao nhiêu câu?`,
        correctAnswer:
          correct,
        distractors: [
          total - correct,
          correct + 2,
          total,
        ],
        explanation:
          `${total} × 80% = ${correct} câu.`,
      }),
    );
  }

  /* 9. Tỷ lệ sai */

  for (
    let total = 20;
    total <= 100;
    total += 20
  ) {
    const wrong =
      total / 5;

    questions.push(
      createQuestion({
        id:
          `math-percent-wrong-rate-${total}`,
        topic: "percent",
        questionType:
          "percent-error-rate",
        difficulty:
          difficulty(index++),
        question:
          `Trong ${total} câu hỏi, một học sinh sai ${wrong} câu. Tỷ lệ câu sai là bao nhiêu?`,
        correctAnswer:
          "20%",
        distractors: [
          "10%",
          "25%",
          "80%",
        ],
        explanation:
          `${wrong}/${total} × 100% = 20%.`,
      }),
    );
  }

  /* 10. Lãi */

  for (
    let cost = 100;
    cost <= 1000;
    cost += 100
  ) {
    const profit =
      cost * 0.2;

    questions.push(
      createQuestion({
        id:
          `math-percent-profit-${cost}`,
        topic: "percent",
        questionType:
          "percent-profit",
        difficulty:
          difficulty(index++),
        question:
          `Một món hàng vốn ${cost}.000 đồng, bán lãi 20% so với vốn. Tiền lãi là bao nhiêu?`,
        correctAnswer:
          `${profit}.000 đồng`,
        distractors: [
          `${cost + profit}.000 đồng`,
          `${cost - profit}.000 đồng`,
          `20.000 đồng`,
        ],
        explanation:
          `Tiền lãi = ${cost} × 20% = ${profit} nghìn đồng.`,
      }),
    );
  }

  /* 11. Giá bán sau lãi */

  for (
    let cost = 100;
    cost <= 800;
    cost += 100
  ) {
    const selling =
      cost * 1.25;

    questions.push(
      createQuestion({
        id:
          `math-percent-selling-price-${cost}`,
        topic: "percent",
        questionType:
          "percent-selling-price",
        difficulty:
          difficulty(index++),
        question:
          `Một sản phẩm có giá vốn ${cost}.000 đồng. Nếu bán lãi 25% giá vốn thì giá bán là bao nhiêu?`,
        correctAnswer:
          `${selling}.000 đồng`,
        distractors: [
          `${cost * 0.25}.000 đồng`,
          `${cost + 25}.000 đồng`,
          `${cost * 0.75}.000 đồng`,
        ],
        explanation:
          `Giá bán = 125% giá vốn = ${selling} nghìn đồng.`,
      }),
    );
  }

  /* 12. Tìm giá gốc sau giảm */

  for (
    let original = 200;
    original <= 1000;
    original += 200
  ) {
    const sale =
      original * 0.8;

    questions.push(
      createQuestion({
        id:
          `math-percent-original-price-${original}`,
        topic: "percent",
        questionType:
          "percent-original-price",
        difficulty:
          difficulty(index++),
        question:
          `Sau khi giảm 20%, một sản phẩm còn ${sale}.000 đồng. Giá ban đầu là bao nhiêu?`,
        correctAnswer:
          `${original}.000 đồng`,
        distractors: [
          `${sale + 20}.000 đồng`,
          `${sale * 1.2}.000 đồng`,
          `${original - 20}.000 đồng`,
        ],
        explanation:
          `${sale} nghìn đồng bằng 80% giá gốc. Giá gốc = ${sale} ÷ 0,8 = ${original} nghìn đồng.`,
      }),
    );
  }

  /* 13. Thành phần trong tổng */

  for (
    let total = 100;
    total <= 1000;
    total += 100
  ) {
    const girls =
      total * 0.4;

    questions.push(
      createQuestion({
        id:
          `math-percent-group-${total}`,
        topic: "percent",
        questionType:
          "percent-group-composition",
        difficulty:
          difficulty(index++),
        question:
          `Một nhóm có ${total} người, trong đó 40% là nữ. Có bao nhiêu nữ?`,
        correctAnswer:
          girls,
        distractors: [
          total - girls,
          total * 0.4 + 10,
          40,
        ],
        explanation:
          `${total} × 40% = ${girls}.`,
      }),
    );
  }

  /* 14. Phần trăm còn lại */

  for (
    let used = 10;
    used <= 80;
    used += 10
  ) {
    const remaining =
      100 - used;

    questions.push(
      createQuestion({
        id:
          `math-percent-remaining-${used}`,
        topic: "percent",
        questionType:
          "percent-remaining",
        difficulty:
          difficulty(index++),
        question:
          `Một bình nước đã dùng ${used}% lượng nước. Còn lại bao nhiêu phần trăm?`,
        correctAnswer:
          `${remaining}%`,
        distractors: [
          `${used}%`,
          `${remaining - 10}%`,
          `${remaining + 5}%`,
        ],
        explanation:
          `100% − ${used}% = ${remaining}%.`,
      }),
    );
  }

  /* 15. Tăng rồi giảm */

  for (
    let value = 100;
    value <= 1000;
    value += 100
  ) {
    const increased =
      value * 1.2;

    const final =
      increased * 0.8;

    questions.push(
      createQuestion({
        id:
          `math-percent-up-down-${value}`,
        topic: "percent",
        questionType:
          "percent-successive-change",
        difficulty:
          "hard",
        question:
          `Một giá trị ${value} tăng 20%, sau đó giảm 20% so với giá trị vừa tăng. Kết quả cuối cùng là bao nhiêu?`,
        correctAnswer:
          final,
        distractors: [
          value,
          value * 0.8,
          value * 1.2,
        ],
        explanation:
          `${value} × 1,2 × 0,8 = ${final}. Tăng 20% rồi giảm 20% không trở về giá trị ban đầu.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   4. ĐẠI SỐ
   TOPIC: algebra
========================================================= */

function generateAlgebraQuestions() {
  const questions:
    QuizQuestion[] = [];

  let index = 0;

  for (
    let x = 2;
    x <= 30;
    x++
  ) {
    const a =
      2 + (x % 5);

    const b =
      3 + (x % 7);

    /* 1 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-add-${x}`,
        topic: "algebra",
        questionType:
          "algebra-x-plus-a",
        difficulty:
          difficulty(index++),
        question:
          `Tìm x: x + ${a} = ${
            x + a
          }.`,
        correctAnswer: x,
        distractors: [
          x + a,
          x + 1,
          x - 1,
        ],
        explanation:
          `x = ${
            x + a
          } − ${a} = ${x}.`,
      }),
    );

    /* 2 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-subtract-${x}`,
        topic: "algebra",
        questionType:
          "algebra-x-minus-a",
        difficulty:
          difficulty(index++),
        question:
          `Tìm x: x − ${a} = ${
            x - a
          }.`,
        correctAnswer: x,
        distractors: [
          x - a,
          x + a,
          x + 1,
        ],
        explanation:
          `x = ${
            x - a
          } + ${a} = ${x}.`,
      }),
    );

    /* 3 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-multiply-${x}`,
        topic: "algebra",
        questionType:
          "algebra-ax-equals-b",
        difficulty:
          difficulty(index++),
        question:
          `Tìm x: ${a}x = ${
            a * x
          }.`,
        correctAnswer: x,
        distractors: [
          x + a,
          x - 1,
          a,
        ],
        explanation:
          `x = ${
            a * x
          } ÷ ${a} = ${x}.`,
      }),
    );

    /* 4 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-linear-${x}`,
        topic: "algebra",
        questionType:
          "algebra-ax-plus-b",
        difficulty:
          difficulty(index++),
        question:
          `Giải phương trình ${a}x + ${b} = ${
            a * x + b
          }.`,
        correctAnswer: x,
        distractors: [
          x + 1,
          x - 1,
          x + b,
        ],
        explanation:
          `${a}x = ${
            a * x + b
          } − ${b} = ${
            a * x
          }, nên x = ${x}.`,
      }),
    );

    /* 5 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-linear-minus-${x}`,
        topic: "algebra",
        questionType:
          "algebra-ax-minus-b",
        difficulty:
          difficulty(index++),
        question:
          `Giải phương trình ${a}x − ${b} = ${
            a * x - b
          }.`,
        correctAnswer: x,
        distractors: [
          x + 1,
          x - 1,
          a * x,
        ],
        explanation:
          `${a}x = ${
            a * x - b
          } + ${b} = ${
            a * x
          }, nên x = ${x}.`,
      }),
    );

    /* 6 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-expression-${x}`,
        topic: "algebra",
        questionType:
          "algebra-evaluate-expression",
        difficulty:
          difficulty(index++),
        question:
          `Cho x = ${x}. Giá trị của 3x + 2 bằng bao nhiêu?`,
        correctAnswer:
          3 * x + 2,
        distractors: [
          3 * (x + 2),
          x + 5,
          3 * x,
        ],
        explanation:
          `Thay x = ${x}: 3 × ${x} + 2 = ${
            3 * x + 2
          }.`,
      }),
    );

    /* 7 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-double-${x}`,
        topic: "algebra",
        questionType:
          "algebra-double-number",
        difficulty:
          difficulty(index++),
        question:
          `Hai lần một số bằng ${
            x * 2
          }. Số đó là bao nhiêu?`,
        correctAnswer: x,
        distractors: [
          x * 2,
          x + 2,
          x - 2,
        ],
        explanation:
          `${
            x * 2
          } ÷ 2 = ${x}.`,
      }),
    );

    /* 8 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-triple-plus-${x}`,
        topic: "algebra",
        questionType:
          "algebra-word-equation",
        difficulty:
          difficulty(index++),
        question:
          `Ba lần một số cộng thêm 5 bằng ${
            3 * x + 5
          }. Số đó là bao nhiêu?`,
        correctAnswer: x,
        distractors: [
          x + 5,
          x - 1,
          3 * x,
        ],
        explanation:
          `3x + 5 = ${
            3 * x + 5
          } ⇒ 3x = ${
            3 * x
          } ⇒ x = ${x}.`,
      }),
    );

    /* 9 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-consecutive-${x}`,
        topic: "algebra",
        questionType:
          "algebra-consecutive-numbers",
        difficulty:
          difficulty(index++),
        question:
          `Hai số tự nhiên liên tiếp có tổng là ${
            x + (x + 1)
          }. Số nhỏ hơn là bao nhiêu?`,
        correctAnswer: x,
        distractors: [
          x + 1,
          x - 1,
          x + 2,
        ],
        explanation:
          `${x} + ${
            x + 1
          } = ${
            x + x + 1
          }.`,
      }),
    );

    /* 10 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-perimeter-${x}`,
        topic: "algebra",
        questionType:
          "algebra-from-perimeter",
        difficulty:
          difficulty(index++),
        question:
          `Một hình vuông có chu vi ${
            x * 4
          } cm. Gọi cạnh là x. Giá trị x bằng bao nhiêu?`,
        correctAnswer:
          `${x} cm`,
        distractors: [
          `${x * 2} cm`,
          `${x + 4} cm`,
          `${x * 4} cm`,
        ],
        explanation:
          `Cạnh = chu vi ÷ 4 = ${
            x * 4
          } ÷ 4 = ${x} cm.`,
      }),
    );

    /* 11 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-half-${x}`,
        topic: "algebra",
        questionType:
          "algebra-half-number",
        difficulty:
          difficulty(index++),
        question:
          `Một nửa của một số bằng ${x}. Số đó là bao nhiêu?`,
        correctAnswer:
          x * 2,
        distractors: [
          x / 2,
          x + 2,
          x,
        ],
        explanation:
          `Số cần tìm = ${x} × 2 = ${
            x * 2
          }.`,
      }),
    );

    /* 12 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-square-${x}`,
        topic: "algebra",
        questionType:
          "algebra-square-value",
        difficulty:
          difficulty(index++),
        question:
          `Cho x = ${x}. x² bằng bao nhiêu?`,
        correctAnswer:
          x * x,
        distractors: [
          x * 2,
          x * x + x,
          x + 2,
        ],
        explanation:
          `x² = ${x} × ${x} = ${
            x * x
          }.`,
      }),
    );

    /* 13 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-two-variables-${x}`,
        topic: "algebra",
        questionType:
          "algebra-two-variables",
        difficulty:
          difficulty(index++),
        question:
          `Cho x = ${x}, y = ${a}. Giá trị x + 2y bằng bao nhiêu?`,
        correctAnswer:
          x + 2 * a,
        distractors: [
          (x + a) * 2,
          x + a,
          2 * x + a,
        ],
        explanation:
          `${x} + 2 × ${a} = ${
            x + 2 * a
          }.`,
      }),
    );

    /* 14 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-distributive-${x}`,
        topic: "algebra",
        questionType:
          "algebra-distributive",
        difficulty:
          difficulty(index++),
        question:
          `Biểu thức 3(x + 2) tương đương với biểu thức nào?`,
        correctAnswer:
          "3x + 6",
        distractors: [
          "3x + 2",
          "x + 6",
          "6x",
        ],
        explanation:
          `Theo tính chất phân phối: 3(x + 2) = 3x + 6.`,
      }),
    );

    /* 15 */

    questions.push(
      createQuestion({
        id:
          `math-algebra-balance-${x}`,
        topic: "algebra",
        questionType:
          "algebra-balance",
        difficulty:
          difficulty(index++),
        question:
          `Nếu x + ${a} = ${
            x + a
          }, muốn cô lập x thì cần thực hiện phép toán nào ở cả hai vế?`,
        correctAnswer:
          `Trừ ${a}`,
        distractors: [
          `Cộng ${a}`,
          `Nhân ${a}`,
          `Chia ${a}`,
        ],
        explanation:
          `Phải trừ ${a} ở cả hai vế để loại ${a} khỏi vế chứa x.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   5. HÌNH HỌC
   TOPIC: geometry
========================================================= */

function generateGeometryQuestions() {
  const questions:
    QuizQuestion[] = [];

  let index = 0;

  for (
    let n = 3;
    n <= 30;
    n++
  ) {
    const width = n;
    const length =
      n + 4;

    /* 1. Diện tích HCN */

    questions.push(
      createQuestion({
        id:
          `math-geometry-rectangle-area-${n}`,
        topic: "geometry",
        questionType:
          "geometry-rectangle-area",
        difficulty:
          difficulty(index++),
        question:
          `Hình chữ nhật dài ${length} cm, rộng ${width} cm có diện tích bao nhiêu?`,
        correctAnswer:
          `${
            length * width
          } cm²`,
        distractors: [
          `${
            2 *
            (length + width)
          } cm²`,
          `${
            length + width
          } cm²`,
          `${
            length * width +
            width
          } cm²`,
        ],
        explanation:
          `S = ${length} × ${width} = ${
            length * width
          } cm².`,
      }),
    );

    /* 2. Chu vi HCN */

    questions.push(
      createQuestion({
        id:
          `math-geometry-rectangle-perimeter-${n}`,
        topic: "geometry",
        questionType:
          "geometry-rectangle-perimeter",
        difficulty:
          difficulty(index++),
        question:
          `Hình chữ nhật dài ${length} cm, rộng ${width} cm có chu vi bao nhiêu?`,
        correctAnswer:
          `${
            2 *
            (length + width)
          } cm`,
        distractors: [
          `${
            length * width
          } cm`,
          `${
            length + width
          } cm`,
          `${
            2 * length +
            width
          } cm`,
        ],
        explanation:
          `P = 2 × (${length} + ${width}) = ${
            2 *
            (length + width)
          } cm.`,
      }),
    );

    /* 3. Tìm chiều dài */

    const area =
      length * width;

    questions.push(
      createQuestion({
        id:
          `math-geometry-find-length-${n}`,
        topic: "geometry",
        questionType:
          "geometry-find-rectangle-side",
        difficulty:
          difficulty(index++),
        question:
          `Hình chữ nhật có diện tích ${area} cm² và chiều rộng ${width} cm. Chiều dài là bao nhiêu?`,
        correctAnswer:
          `${length} cm`,
        distractors: [
          `${width} cm`,
          `${
            length + width
          } cm`,
          `${
            length - 1
          } cm`,
        ],
        explanation:
          `Chiều dài = diện tích ÷ chiều rộng = ${area} ÷ ${width} = ${length} cm.`,
      }),
    );

    /* 4. Diện tích hình vuông */

    questions.push(
      createQuestion({
        id:
          `math-geometry-square-area-${n}`,
        topic: "geometry",
        questionType:
          "geometry-square-area",
        difficulty:
          difficulty(index++),
        question:
          `Hình vuông cạnh ${n} cm có diện tích bao nhiêu?`,
        correctAnswer:
          `${n * n} cm²`,
        distractors: [
          `${n * 4} cm²`,
          `${n * 2} cm²`,
          `${
            n * n + n
          } cm²`,
        ],
        explanation:
          `S = ${n}² = ${
            n * n
          } cm².`,
      }),
    );

    /* 5. Chu vi hình vuông */

    questions.push(
      createQuestion({
        id:
          `math-geometry-square-perimeter-${n}`,
        topic: "geometry",
        questionType:
          "geometry-square-perimeter",
        difficulty:
          difficulty(index++),
        question:
          `Hình vuông cạnh ${n} cm có chu vi bao nhiêu?`,
        correctAnswer:
          `${4 * n} cm`,
        distractors: [
          `${n * n} cm`,
          `${2 * n} cm`,
          `${4 * n + 2} cm`,
        ],
        explanation:
          `P = 4 × ${n} = ${
            4 * n
          } cm.`,
      }),
    );

    /* 6. Tìm cạnh hình vuông */

    questions.push(
      createQuestion({
        id:
          `math-geometry-square-side-${n}`,
        topic: "geometry",
        questionType:
          "geometry-find-square-side",
        difficulty:
          difficulty(index++),
        question:
          `Một hình vuông có chu vi ${
            n * 4
          } cm. Cạnh của nó dài bao nhiêu?`,
        correctAnswer:
          `${n} cm`,
        distractors: [
          `${n * 2} cm`,
          `${n * 4} cm`,
          `${n + 4} cm`,
        ],
        explanation:
          `Cạnh = ${
            n * 4
          } ÷ 4 = ${n} cm.`,
      }),
    );

    /* 7. Tam giác */

    const base =
      n * 2;

    const height =
      n;

    questions.push(
      createQuestion({
        id:
          `math-geometry-triangle-area-${n}`,
        topic: "geometry",
        questionType:
          "geometry-triangle-area",
        difficulty:
          difficulty(index++),
        question:
          `Tam giác có đáy ${base} cm và chiều cao ${height} cm. Diện tích bằng bao nhiêu?`,
        correctAnswer:
          `${
            (base * height) /
            2
          } cm²`,
        distractors: [
          `${
            base * height
          } cm²`,
          `${
            base + height
          } cm²`,
          `${
            (base + height) /
            2
          } cm²`,
        ],
        explanation:
          `S = đáy × chiều cao ÷ 2 = ${base} × ${height} ÷ 2 = ${
            (base * height) /
            2
          } cm².`,
      }),
    );

    /* 8. Tổng góc tam giác */

    const angleA =
      30 + (n % 30);

    const angleB =
      50;

    const angleC =
      180 -
      angleA -
      angleB;

    questions.push(
      createQuestion({
        id:
          `math-geometry-triangle-angle-${n}`,
        topic: "geometry",
        questionType:
          "geometry-triangle-angle",
        difficulty:
          difficulty(index++),
        question:
          `Một tam giác có hai góc ${angleA}° và ${angleB}°. Góc còn lại bằng bao nhiêu?`,
        correctAnswer:
          `${angleC}°`,
        distractors: [
          `${
            angleC + 10
          }°`,
          `${
            angleC - 10
          }°`,
          `${
            angleA + angleB
          }°`,
        ],
        explanation:
          `Tổng ba góc tam giác là 180°, nên góc còn lại = 180° − ${angleA}° − ${angleB}° = ${angleC}°.`,
      }),
    );

    /* 9. Góc vuông */

    questions.push(
      createQuestion({
        id:
          `math-geometry-right-angle-${n}`,
        topic: "geometry",
        questionType:
          "geometry-angle-type",
        difficulty:
          difficulty(index++),
        question:
          `Góc có số đo 90° được gọi là gì?`,
        correctAnswer:
          "Góc vuông",
        distractors: [
          "Góc nhọn",
          "Góc tù",
          "Góc bẹt",
        ],
        explanation:
          `Góc 90° là góc vuông.`,
      }),
    );

    /* 10. Góc bẹt */

    questions.push(
      createQuestion({
        id:
          `math-geometry-straight-angle-${n}`,
        topic: "geometry",
        questionType:
          "geometry-straight-angle",
        difficulty:
          difficulty(index++),
        question:
          `Góc bẹt có số đo bao nhiêu độ?`,
        correctAnswer:
          "180°",
        distractors: [
          "90°",
          "360°",
          "45°",
        ],
        explanation:
          `Góc bẹt có số đo 180°.`,
      }),
    );

    /* 11. Đường tròn - đường kính */

    const radius = n;

    questions.push(
      createQuestion({
        id:
          `math-geometry-diameter-${n}`,
        topic: "geometry",
        questionType:
          "geometry-circle-diameter",
        difficulty:
          difficulty(index++),
        question:
          `Một đường tròn có bán kính ${radius} cm. Đường kính bằng bao nhiêu?`,
        correctAnswer:
          `${
            radius * 2
          } cm`,
        distractors: [
          `${radius} cm`,
          `${
            radius * 4
          } cm`,
          `${
            radius + 2
          } cm`,
        ],
        explanation:
          `Đường kính = 2 × bán kính = ${
            radius * 2
          } cm.`,
      }),
    );

    /* 12. Chu vi đường tròn */

    const circumference =
      Number(
        (
          2 *
          3.14 *
          radius
        ).toFixed(2),
      );

    questions.push(
      createQuestion({
        id:
          `math-geometry-circle-circumference-${n}`,
        topic: "geometry",
        questionType:
          "geometry-circle-circumference",
        difficulty:
          difficulty(index++),
        question:
          `Lấy π ≈ 3,14. Đường tròn bán kính ${radius} cm có chu vi xấp xỉ bao nhiêu?`,
        correctAnswer:
          `${circumference} cm`,
        distractors: [
          `${
            3.14 * radius
          } cm`,
          `${
            radius * radius
          } cm`,
          `${
            circumference +
            radius
          } cm`,
        ],
        explanation:
          `C = 2πr = 2 × 3,14 × ${radius} = ${circumference} cm.`,
      }),
    );

    /* 13. Thể tích hộp */

    const boxLength =
      n + 2;

    const boxWidth =
      n;

    const boxHeight = 2;

    const volume =
      boxLength *
      boxWidth *
      boxHeight;

    questions.push(
      createQuestion({
        id:
          `math-geometry-box-volume-${n}`,
        topic: "geometry",
        questionType:
          "geometry-rectangular-prism-volume",
        difficulty:
          difficulty(index++),
        question:
          `Hình hộp chữ nhật dài ${boxLength} cm, rộng ${boxWidth} cm, cao ${boxHeight} cm có thể tích bao nhiêu?`,
        correctAnswer:
          `${volume} cm³`,
        distractors: [
          `${
            boxLength *
            boxWidth
          } cm³`,
          `${
            boxLength +
            boxWidth +
            boxHeight
          } cm³`,
          `${
            volume +
            boxHeight
          } cm³`,
        ],
        explanation:
          `V = dài × rộng × cao = ${boxLength} × ${boxWidth} × ${boxHeight} = ${volume} cm³.`,
      }),
    );

    /* 14. Pythagore */

    const scale =
      Math.max(
        1,
        Math.floor(
          n / 3,
        ),
      );

    const sideA =
      3 * scale;

    const sideB =
      4 * scale;

    const hypotenuse =
      5 * scale;

    questions.push(
      createQuestion({
        id:
          `math-geometry-pythagoras-${n}`,
        topic: "geometry",
        questionType:
          "geometry-pythagoras",
        difficulty:
          "hard",
        question:
          `Tam giác vuông có hai cạnh góc vuông dài ${sideA} cm và ${sideB} cm. Cạnh huyền dài bao nhiêu?`,
        correctAnswer:
          `${hypotenuse} cm`,
        distractors: [
          `${
            sideA + sideB
          } cm`,
          `${
            hypotenuse + scale
          } cm`,
          `${
            hypotenuse - scale
          } cm`,
        ],
        explanation:
          `Theo Pythagore: c² = ${sideA}² + ${sideB}², suy ra c = ${hypotenuse} cm.`,
      }),
    );

    /* 15. Đối xứng */

    questions.push(
      createQuestion({
        id:
          `math-geometry-square-symmetry-${n}`,
        topic: "geometry",
        questionType:
          "geometry-symmetry",
        difficulty:
          difficulty(index++),
        question:
          `Hình vuông có bao nhiêu trục đối xứng?`,
        correctAnswer: 4,
        distractors: [
          1,
          2,
          3,
        ],
        explanation:
          `Hình vuông có 4 trục đối xứng.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   6. LOGIC
   TOPIC: logic
========================================================= */

function generateLogicQuestions() {
  const questions:
    QuizQuestion[] = [];

  let index = 0;

  for (
    let n = 2;
    n <= 40;
    n++
  ) {
    /* 1. Cấp số cộng */

    const step =
      2 + (n % 5);

    const sequence = [
      n,
      n + step,
      n + step * 2,
      n + step * 3,
    ];

    questions.push(
      createQuestion({
        id:
          `math-logic-add-sequence-${n}`,
        topic: "logic",
        questionType:
          "logic-arithmetic-sequence",
        difficulty:
          difficulty(index++),
        question:
          `Số tiếp theo của dãy ${sequence.join(
            ", ",
          )}, ... là số nào?`,
        correctAnswer:
          n + step * 4,
        distractors: [
          n + step * 5,
          n + step * 4 + 1,
          n + step * 3 + 1,
        ],
        explanation:
          `Mỗi số tăng ${step}.`,
      }),
    );

    /* 2. Cấp số nhân */

    const start =
      1 + (n % 4);

    const geometric = [
      start,
      start * 2,
      start * 4,
      start * 8,
    ];

    questions.push(
      createQuestion({
        id:
          `math-logic-geometric-${n}`,
        topic: "logic",
        questionType:
          "logic-geometric-sequence",
        difficulty:
          difficulty(index++),
        question:
          `Số tiếp theo của dãy ${geometric.join(
            ", ",
          )}, ... là số nào?`,
        correctAnswer:
          start * 16,
        distractors: [
          start * 10,
          start * 12,
          start * 18,
        ],
        explanation:
          `Mỗi số gấp đôi số đứng trước.`,
      }),
    );

    /* 3. Dãy giảm */

    const high =
      100 + n;

    questions.push(
      createQuestion({
        id:
          `math-logic-decrease-${n}`,
        topic: "logic",
        questionType:
          "logic-decreasing-sequence",
        difficulty:
          difficulty(index++),
        question:
          `Điền số tiếp theo: ${high}, ${
            high - 5
          }, ${high - 10}, ${
            high - 15
          }, ...`,
        correctAnswer:
          high - 20,
        distractors: [
          high - 16,
          high - 25,
          high - 10,
        ],
        explanation:
          `Mỗi số giảm 5.`,
      }),
    );

    /* 4. Số thiếu */

    questions.push(
      createQuestion({
        id:
          `math-logic-missing-${n}`,
        topic: "logic",
        questionType:
          "logic-missing-number",
        difficulty:
          difficulty(index++),
        question:
          `Điền số còn thiếu: ${n}, ${
            n + 3
          }, □, ${n + 9}, ${
            n + 12
          }.`,
        correctAnswer:
          n + 6,
        distractors: [
          n + 5,
          n + 7,
          n + 9,
        ],
        explanation:
          `Dãy tăng đều 3 đơn vị.`,
      }),
    );

    /* 5. Số chẵn tiếp theo */

    const even =
      n * 2;

    questions.push(
      createQuestion({
        id:
          `math-logic-even-${n}`,
        topic: "logic",
        questionType:
          "logic-even-number",
        difficulty:
          difficulty(index++),
        question:
          `Số chẵn liền sau ${even} là số nào?`,
        correctAnswer:
          even + 2,
        distractors: [
          even + 1,
          even + 3,
          even + 4,
        ],
        explanation:
          `Hai số chẵn liên tiếp cách nhau 2.`,
      }),
    );

    /* 6. Số lẻ */

    const odd =
      n * 2 + 1;

    questions.push(
      createQuestion({
        id:
          `math-logic-odd-${n}`,
        topic: "logic",
        questionType:
          "logic-odd-number",
        difficulty:
          difficulty(index++),
        question:
          `Số lẻ liền sau ${odd} là số nào?`,
        correctAnswer:
          odd + 2,
        distractors: [
          odd + 1,
          odd + 3,
          odd + 4,
        ],
        explanation:
          `Hai số lẻ liên tiếp cách nhau 2.`,
      }),
    );

    /* 7. Xen kẽ */

    questions.push(
      createQuestion({
        id:
          `math-logic-alternating-${n}`,
        topic: "logic",
        questionType:
          "logic-alternating-sequence",
        difficulty:
          difficulty(index++),
        question:
          `Điền số tiếp theo: ${n}, ${
            n + 2
          }, ${n + 1}, ${
            n + 3
          }, ${n + 2}, ...`,
        correctAnswer:
          n + 4,
        distractors: [
          n + 3,
          n + 5,
          n + 2,
        ],
        explanation:
          `Quy luật xen kẽ +2, −1, +2, −1, nên bước tiếp theo là +2.`,
      }),
    );

    /* 8. Bình phương */

    const squareStart =
      1 + (n % 5);

    questions.push(
      createQuestion({
        id:
          `math-logic-square-sequence-${n}`,
        topic: "logic",
        questionType:
          "logic-square-sequence",
        difficulty:
          difficulty(index++),
        question:
          `Số tiếp theo: ${
            squareStart ** 2
          }, ${
            (squareStart + 1) **
            2
          }, ${
            (squareStart + 2) **
            2
          }, ${
            (squareStart + 3) **
            2
          }, ...`,
        correctAnswer:
          (squareStart + 4) **
          2,
        distractors: [
          (squareStart + 5) **
            2,
          (squareStart + 4) *
            2,
          (squareStart + 3) **
            2 +
            2,
        ],
        explanation:
          `Đây là dãy bình phương của các số tự nhiên liên tiếp.`,
      }),
    );

    /* 9. Gấp đôi cộng 1 */

    const first =
      1 + (n % 3);

    const second =
      first * 2 + 1;

    const third =
      second * 2 + 1;

    const fourth =
      third * 2 + 1;

    const fifth =
      fourth * 2 + 1;

    questions.push(
      createQuestion({
        id:
          `math-logic-double-plus-one-${n}`,
        topic: "logic",
        questionType:
          "logic-double-plus-one",
        difficulty:
          difficulty(index++),
        question:
          `Tìm số tiếp theo: ${first}, ${second}, ${third}, ${fourth}, ...`,
        correctAnswer:
          fifth,
        distractors: [
          fourth * 2,
          fifth + 1,
          fifth - 2,
        ],
        explanation:
          `Mỗi số bằng số trước × 2 + 1.`,
      }),
    );

    /* 10. Tổng hai số trước */

    questions.push(
      createQuestion({
        id:
          `math-logic-sum-previous-${n}`,
        topic: "logic",
        questionType:
          "logic-sum-previous",
        difficulty:
          difficulty(index++),
        question:
          `Dãy 2, 3, 5, 8, 13, ... có số tiếp theo là bao nhiêu?`,
        correctAnswer: 21,
        distractors: [
          18,
          20,
          26,
        ],
        explanation:
          `Mỗi số bằng tổng hai số đứng trước: 8 + 13 = 21.`,
      }),
    );

    /* 11. Thứ trong tuần */

    const days = [
      "Thứ Hai",
      "Thứ Ba",
      "Thứ Tư",
      "Thứ Năm",
      "Thứ Sáu",
      "Thứ Bảy",
      "Chủ Nhật",
    ];

    const offset =
      n % 7;

    const answerDay =
      days[
        (offset + 3) %
          7
      ];

    questions.push(
      createQuestion({
        id:
          `math-logic-weekday-${n}`,
        topic: "logic",
        questionType:
          "logic-weekday",
        difficulty:
          difficulty(index++),
        question:
          `Nếu hôm nay là ${days[offset]}, sau 3 ngày là thứ mấy?`,
        correctAnswer:
          answerDay,
        distractors: days
          .filter(
            day =>
              day !==
              answerDay,
          )
          .slice(0, 3),
        explanation:
          `Đếm tiến 3 ngày từ ${days[offset]} được ${answerDay}.`,
      }),
    );

    /* 12. Tuổi */

    const age =
      10 + n;

    questions.push(
      createQuestion({
        id:
          `math-logic-age-${n}`,
        topic: "logic",
        questionType:
          "logic-age",
        difficulty:
          difficulty(index++),
        question:
          `An ${age} tuổi. Bình ít hơn An 4 tuổi. Bình bao nhiêu tuổi?`,
        correctAnswer:
          age - 4,
        distractors: [
          age + 4,
          age - 2,
          age,
        ],
        explanation:
          `${age} − 4 = ${
            age - 4
          }.`,
      }),
    );

    /* 13. Đếm chân */

    const dogs =
      2 + (n % 8);

    questions.push(
      createQuestion({
        id:
          `math-logic-legs-${n}`,
        topic: "logic",
        questionType:
          "logic-count-legs",
        difficulty:
          difficulty(index++),
        question:
          `Có ${dogs} con chó. Nếu mỗi con có 4 chân thì tổng cộng có bao nhiêu chân?`,
        correctAnswer:
          dogs * 4,
        distractors: [
          dogs * 2,
          dogs + 4,
          dogs * 4 + 4,
        ],
        explanation:
          `${dogs} × 4 = ${
            dogs * 4
          } chân.`,
      }),
    );

    /* 14. Chia nhóm */

    const groups =
      2 + (n % 6);

    const each =
      3 + (n % 5);

    const total =
      groups * each;

    questions.push(
      createQuestion({
        id:
          `math-logic-groups-${n}`,
        topic: "logic",
        questionType:
          "logic-equal-groups",
        difficulty:
          difficulty(index++),
        question:
          `${total} học sinh được chia đều thành ${groups} nhóm. Mỗi nhóm có bao nhiêu học sinh?`,
        correctAnswer:
          each,
        distractors: [
          groups,
          each + 1,
          total - groups,
        ],
        explanation:
          `${total} ÷ ${groups} = ${each}.`,
      }),
    );

    /* 15. Suy luận so sánh */

    questions.push(
      createQuestion({
        id:
          `math-logic-transitive-${n}`,
        topic: "logic",
        questionType:
          "logic-transitive-comparison",
        difficulty:
          difficulty(index++),
        question:
          `Biết A > B và B > C. Khẳng định nào chắc chắn đúng?`,
        correctAnswer:
          "A > C",
        distractors: [
          "A < C",
          "A = C",
          "C > A",
        ],
        explanation:
          `Theo tính chất bắc cầu, A > B và B > C thì A > C.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   7. TOÁN THỰC TẾ
   TOPIC: practical
========================================================= */

function generatePracticalQuestions() {
  const questions:
    QuizQuestion[] = [];

  let index = 0;

  for (
    let n = 2;
    n <= 30;
    n++
  ) {
    const price =
      10 + n * 5;

    const quantity =
      2 + (n % 5);

    const total =
      price * quantity;

    /* 1. Mua hàng */

    questions.push(
      createQuestion({
        id:
          `math-practical-shopping-${n}`,
        topic: "practical",
        questionType:
          "practical-shopping-total",
        difficulty:
          difficulty(index++),
        question:
          `Một quyển vở giá ${price}.000 đồng. Mua ${quantity} quyển hết bao nhiêu tiền?`,
        correctAnswer:
          `${total}.000 đồng`,
        distractors: [
          `${
            price + quantity
          }.000 đồng`,
          `${
            total + price
          }.000 đồng`,
          `${
            total - price
          }.000 đồng`,
        ],
        explanation:
          `${price}.000 × ${quantity} = ${total}.000 đồng.`,
      }),
    );

    /* 2. Tiền thừa */

    const paid =
      total + 50;

    questions.push(
      createQuestion({
        id:
          `math-practical-change-${n}`,
        topic: "practical",
        questionType:
          "practical-change",
        difficulty:
          difficulty(index++),
        question:
          `Món hàng giá ${total}.000 đồng. Khách đưa ${paid}.000 đồng. Người bán phải trả lại bao nhiêu?`,
        correctAnswer:
          "50.000 đồng",
        distractors: [
          `${total}.000 đồng`,
          `${paid}.000 đồng`,
          "25.000 đồng",
        ],
        explanation:
          `${paid}.000 − ${total}.000 = 50.000 đồng.`,
      }),
    );

    /* 3. Chia tiền */

    const people =
      2 + (n % 6);

    const perPerson =
      20 + n;

    const bill =
      people * perPerson;

    questions.push(
      createQuestion({
        id:
          `math-practical-split-bill-${n}`,
        topic: "practical",
        questionType:
          "practical-split-bill",
        difficulty:
          difficulty(index++),
        question:
          `Hóa đơn ${bill}.000 đồng được chia đều cho ${people} người. Mỗi người trả bao nhiêu?`,
        correctAnswer:
          `${perPerson}.000 đồng`,
        distractors: [
          `${bill}.000 đồng`,
          `${
            perPerson +
            people
          }.000 đồng`,
          `${
            perPerson - 1
          }.000 đồng`,
        ],
        explanation:
          `${bill}.000 ÷ ${people} = ${perPerson}.000 đồng.`,
      }),
    );

    /* 4. Thời gian */

    const hours =
      1 + (n % 5);

    questions.push(
      createQuestion({
        id:
          `math-practical-time-${n}`,
        topic: "practical",
        questionType:
          "practical-hours-minutes",
        difficulty:
          difficulty(index++),
        question:
          `${hours} giờ bằng bao nhiêu phút?`,
        correctAnswer:
          `${
            hours * 60
          } phút`,
        distractors: [
          `${hours * 30} phút`,
          `${hours * 100} phút`,
          `${hours + 60} phút`,
        ],
        explanation:
          `1 giờ = 60 phút, nên ${hours} giờ = ${
            hours * 60
          } phút.`,
      }),
    );

    /* 5. Quãng đường */

    const speed =
      30 + n;

    const time = 2;

    questions.push(
      createQuestion({
        id:
          `math-practical-distance-${n}`,
        topic: "practical",
        questionType:
          "practical-distance",
        difficulty:
          difficulty(index++),
        question:
          `Một xe đi với tốc độ ${speed} km/h trong ${time} giờ. Nếu tốc độ không đổi, xe đi được bao nhiêu km?`,
        correctAnswer:
          `${
            speed * time
          } km`,
        distractors: [
          `${
            speed + time
          } km`,
          `${speed} km`,
          `${
            speed * time +
            speed
          } km`,
        ],
        explanation:
          `Quãng đường = tốc độ × thời gian = ${speed} × ${time} = ${
            speed * time
          } km.`,
      }),
    );

    /* 6. Tìm thời gian */

    const travelTime =
      2 + (n % 4);

    const travelSpeed =
      40;

    const distance =
      travelTime *
      travelSpeed;

    questions.push(
      createQuestion({
        id:
          `math-practical-find-time-${n}`,
        topic: "practical",
        questionType:
          "practical-find-time",
        difficulty:
          difficulty(index++),
        question:
          `Một xe đi ${distance} km với tốc độ trung bình ${travelSpeed} km/h. Thời gian đi là bao lâu?`,
        correctAnswer:
          `${travelTime} giờ`,
        distractors: [
          `${
            travelTime + 1
          } giờ`,
          `${
            travelTime - 1
          } giờ`,
          `${travelSpeed} giờ`,
        ],
        explanation:
          `Thời gian = ${distance} ÷ ${travelSpeed} = ${travelTime} giờ.`,
      }),
    );

    /* 7. Đổi mét sang km */

    const km =
      1 + (n % 10);

    questions.push(
      createQuestion({
        id:
          `math-practical-meter-km-${n}`,
        topic: "practical",
        questionType:
          "practical-length-conversion",
        difficulty:
          difficulty(index++),
        question:
          `${
            km * 1000
          } mét bằng bao nhiêu kilômét?`,
        correctAnswer:
          `${km} km`,
        distractors: [
          `${km * 10} km`,
          `${km * 100} km`,
          `${km / 10} km`,
        ],
        explanation:
          `1 km = 1.000 m.`,
      }),
    );

    /* 8. Khối lượng */

    const kg =
      1 + (n % 20);

    questions.push(
      createQuestion({
        id:
          `math-practical-kg-g-${n}`,
        topic: "practical",
        questionType:
          "practical-mass-conversion",
        difficulty:
          difficulty(index++),
        question:
          `${kg} kg bằng bao nhiêu gam?`,
        correctAnswer:
          `${
            kg * 1000
          } g`,
        distractors: [
          `${kg * 100} g`,
          `${kg * 10} g`,
          `${kg + 1000} g`,
        ],
        explanation:
          `1 kg = 1.000 g.`,
      }),
    );

    /* 9. Dung tích */

    const liters =
      1 + (n % 10);

    questions.push(
      createQuestion({
        id:
          `math-practical-liter-${n}`,
        topic: "practical",
        questionType:
          "practical-volume-conversion",
        difficulty:
          difficulty(index++),
        question:
          `${liters} lít bằng bao nhiêu mililít?`,
        correctAnswer:
          `${
            liters * 1000
          } ml`,
        distractors: [
          `${
            liters * 100
          } ml`,
          `${
            liters * 10
          } ml`,
          `${
            liters + 1000
          } ml`,
        ],
        explanation:
          `1 lít = 1.000 ml.`,
      }),
    );

    /* 10. Năng suất */

    const days =
      2 + (n % 6);

    const perDay =
      10 + n;

    questions.push(
      createQuestion({
        id:
          `math-practical-production-${n}`,
        topic: "practical",
        questionType:
          "practical-production",
        difficulty:
          difficulty(index++),
        question:
          `Một máy làm được ${perDay} sản phẩm mỗi ngày. Trong ${days} ngày máy làm được bao nhiêu sản phẩm nếu năng suất không đổi?`,
        correctAnswer:
          perDay * days,
        distractors: [
          perDay + days,
          perDay * days +
            perDay,
          perDay,
        ],
        explanation:
          `${perDay} × ${days} = ${
            perDay * days
          } sản phẩm.`,
      }),
    );

    /* 11. Chia bánh */

    const children =
      2 + (n % 6);

    const cakesEach =
      3 + (n % 4);

    const cakes =
      children *
      cakesEach;

    questions.push(
      createQuestion({
        id:
          `math-practical-share-${n}`,
        topic: "practical",
        questionType:
          "practical-equal-sharing",
        difficulty:
          difficulty(index++),
        question:
          `Có ${cakes} chiếc bánh chia đều cho ${children} bạn. Mỗi bạn nhận bao nhiêu chiếc?`,
        correctAnswer:
          cakesEach,
        distractors: [
          children,
          cakesEach + 1,
          cakes - children,
        ],
        explanation:
          `${cakes} ÷ ${children} = ${cakesEach}.`,
      }),
    );

    /* 12. Tuổi */

    const currentAge =
      10 + n;

    questions.push(
      createQuestion({
        id:
          `math-practical-age-future-${n}`,
        topic: "practical",
        questionType:
          "practical-future-age",
        difficulty:
          difficulty(index++),
        question:
          `Hiện nay một người ${currentAge} tuổi. Sau 5 năm người đó bao nhiêu tuổi?`,
        correctAnswer:
          currentAge + 5,
        distractors: [
          currentAge - 5,
          currentAge + 10,
          currentAge,
        ],
        explanation:
          `${currentAge} + 5 = ${
            currentAge + 5
          }.`,
      }),
    );

    /* 13. Lịch */

    const weeks =
      1 + (n % 8);

    questions.push(
      createQuestion({
        id:
          `math-practical-weeks-${n}`,
        topic: "practical",
        questionType:
          "practical-weeks-days",
        difficulty:
          difficulty(index++),
        question:
          `${weeks} tuần có bao nhiêu ngày?`,
        correctAnswer:
          `${
            weeks * 7
          } ngày`,
        distractors: [
          `${weeks * 5} ngày`,
          `${weeks * 10} ngày`,
          `${weeks + 7} ngày`,
        ],
        explanation:
          `1 tuần = 7 ngày, nên ${weeks} tuần = ${
            weeks * 7
          } ngày.`,
      }),
    );

    /* 14. Tiết kiệm */

    const save =
      20 + n;

    const months = 6;

    questions.push(
      createQuestion({
        id:
          `math-practical-saving-${n}`,
        topic: "practical",
        questionType:
          "practical-saving",
        difficulty:
          difficulty(index++),
        question:
          `Mỗi tháng Lan tiết kiệm ${save}.000 đồng. Sau ${months} tháng, nếu không rút tiền, Lan tiết kiệm được bao nhiêu?`,
        correctAnswer:
          `${
            save * months
          }.000 đồng`,
        distractors: [
          `${
            save + months
          }.000 đồng`,
          `${
            save * 5
          }.000 đồng`,
          `${save}.000 đồng`,
        ],
        explanation:
          `${save}.000 × ${months} = ${
            save * months
          }.000 đồng.`,
      }),
    );

    /* 15. Diện tích thực tế */

    const roomLength =
      4 + (n % 6);

    const roomWidth =
      3 + (n % 4);

    questions.push(
      createQuestion({
        id:
          `math-practical-room-${n}`,
        topic: "practical",
        questionType:
          "practical-room-area",
        difficulty:
          difficulty(index++),
        question:
          `Một căn phòng hình chữ nhật dài ${roomLength} m, rộng ${roomWidth} m. Diện tích sàn là bao nhiêu?`,
        correctAnswer:
          `${
            roomLength *
            roomWidth
          } m²`,
        distractors: [
          `${
            2 *
            (roomLength +
              roomWidth)
          } m²`,
          `${
            roomLength +
            roomWidth
          } m²`,
          `${
            roomLength *
              roomWidth +
            roomWidth
          } m²`,
        ],
        explanation:
          `Diện tích = ${roomLength} × ${roomWidth} = ${
            roomLength *
            roomWidth
          } m².`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   8. LŨY THỪA - CĂN
   TOPIC: powers
========================================================= */

function generatePowerQuestions() {
  const questions:
    QuizQuestion[] = [];

  let index = 0;

  for (
    let base = 2;
    base <= 25;
    base++
  ) {
    /* 1. Bình phương */

    questions.push(
      createQuestion({
        id:
          `math-power-square-${base}`,
        topic: "powers",
        questionType:
          "powers-square",
        difficulty:
          difficulty(index++),
        question:
          `${base}² bằng bao nhiêu?`,
        correctAnswer:
          base ** 2,
        distractors: [
          base * 2,
          base ** 2 + base,
          base ** 2 - 1,
        ],
        explanation:
          `${base}² = ${base} × ${base} = ${
            base ** 2
          }.`,
      }),
    );

    /* 2. Lập phương */

    questions.push(
      createQuestion({
        id:
          `math-power-cube-${base}`,
        topic: "powers",
        questionType:
          "powers-cube",
        difficulty:
          difficulty(index++),
        question:
          `${base}³ bằng bao nhiêu?`,
        correctAnswer:
          base ** 3,
        distractors: [
          base * 3,
          base ** 2,
          base ** 3 + base,
        ],
        explanation:
          `${base}³ = ${base} × ${base} × ${base} = ${
            base ** 3
          }.`,
      }),
    );

    /* 3. Căn bậc hai */

    const square =
      base ** 2;

    questions.push(
      createQuestion({
        id:
          `math-power-square-root-${base}`,
        topic: "powers",
        questionType:
          "powers-square-root",
        difficulty:
          difficulty(index++),
        question:
          `Căn bậc hai số học của ${square} bằng bao nhiêu?`,
        correctAnswer:
          base,
        distractors: [
          base + 1,
          base - 1,
          base * 2,
        ],
        explanation:
          `Vì ${base}² = ${square}, nên √${square} = ${base}.`,
      }),
    );

    /* 4. Nhân cùng cơ số */

    questions.push(
      createQuestion({
        id:
          `math-power-multiply-same-base-${base}`,
        topic: "powers",
        questionType:
          "powers-multiply-same-base",
        difficulty:
          difficulty(index++),
        question:
          `${base}² × ${base}³ bằng ${base} mũ bao nhiêu?`,
        correctAnswer: 5,
        distractors: [
          6,
          1,
          9,
        ],
        explanation:
          `Cùng cơ số, khi nhân ta cộng số mũ: 2 + 3 = 5.`,
      }),
    );

    /* 5. Chia cùng cơ số */

    questions.push(
      createQuestion({
        id:
          `math-power-divide-same-base-${base}`,
        topic: "powers",
        questionType:
          "powers-divide-same-base",
        difficulty:
          difficulty(index++),
        question:
          `${base}⁵ ÷ ${base}² bằng ${base} mũ bao nhiêu?`,
        correctAnswer: 3,
        distractors: [
          7,
          10,
          2,
        ],
        explanation:
          `Cùng cơ số, khi chia ta trừ số mũ: 5 − 2 = 3.`,
      }),
    );

    /* 6. Lũy thừa của lũy thừa */

    questions.push(
      createQuestion({
        id:
          `math-power-power-of-power-${base}`,
        topic: "powers",
        questionType:
          "powers-power-of-power",
        difficulty:
          difficulty(index++),
        question:
          `(${base}²)³ bằng ${base} mũ bao nhiêu?`,
        correctAnswer: 6,
        distractors: [
          5,
          8,
          9,
        ],
        explanation:
          `(a²)³ = a^(2×3) = a⁶.`,
      }),
    );

    /* 7. Số mũ 0 */

    questions.push(
      createQuestion({
        id:
          `math-power-zero-${base}`,
        topic: "powers",
        questionType:
          "powers-zero-exponent",
        difficulty:
          difficulty(index++),
        question:
          `${base}⁰ bằng bao nhiêu?`,
        correctAnswer: 1,
        distractors: [
          0,
          base,
          base ** 2,
        ],
        explanation:
          `Mọi số khác 0 lũy thừa 0 đều bằng 1.`,
      }),
    );

    /* 8. Số mũ 1 */

    questions.push(
      createQuestion({
        id:
          `math-power-one-${base}`,
        topic: "powers",
        questionType:
          "powers-one-exponent",
        difficulty:
          difficulty(index++),
        question:
          `${base}¹ bằng bao nhiêu?`,
        correctAnswer:
          base,
        distractors: [
          1,
          base + 1,
          base ** 2,
        ],
        explanation:
          `Một số mũ 1 bằng chính số đó.`,
      }),
    );

    /* 9. Tìm cơ số */

    questions.push(
      createQuestion({
        id:
          `math-power-find-base-${base}`,
        topic: "powers",
        questionType:
          "powers-find-base",
        difficulty:
          difficulty(index++),
        question:
          `Số dương nào có bình phương bằng ${square}?`,
        correctAnswer:
          base,
        distractors: [
          base + 1,
          base - 1,
          base * 2,
        ],
        explanation:
          `${base} × ${base} = ${square}.`,
      }),
    );

    /* 10. Tìm số mũ */

    questions.push(
      createQuestion({
        id:
          `math-power-find-exponent-${base}`,
        topic: "powers",
        questionType:
          "powers-find-exponent",
        difficulty:
          difficulty(index++),
        question:
          `${base} mũ bao nhiêu bằng ${
            base ** 3
          }?`,
        correctAnswer: 3,
        distractors: [
          2,
          4,
          base,
        ],
        explanation:
          `${base}³ = ${
            base ** 3
          }.`,
      }),
    );

    /* 11. So sánh */

    questions.push(
      createQuestion({
        id:
          `math-power-compare-${base}`,
        topic: "powers",
        questionType:
          "powers-compare",
        difficulty:
          difficulty(index++),
        question:
          `Với ${base} > 1, biểu thức nào lớn hơn?`,
        correctAnswer:
          `${base}³`,
        distractors: [
          `${base}²`,
          `${base}¹`,
          "Hai biểu thức bằng nhau",
        ],
        explanation:
          `Với cơ số lớn hơn 1, số mũ lớn hơn cho giá trị lớn hơn.`,
      }),
    );

    /* 12. Dạng tích */

    questions.push(
      createQuestion({
        id:
          `math-power-product-form-${base}`,
        topic: "powers",
        questionType:
          "powers-product-form",
        difficulty:
          difficulty(index++),
        question:
          `${base} × ${base} × ${base} × ${base} được viết dưới dạng lũy thừa như thế nào?`,
        correctAnswer:
          `${base}⁴`,
        distractors: [
          `${base}³`,
          `${base}²`,
          `${base * 4}⁴`,
        ],
        explanation:
          `${base} được nhân với chính nó 4 lần nên bằng ${base}⁴.`,
      }),
    );

    /* 13. Căn và bình phương */

    questions.push(
      createQuestion({
        id:
          `math-power-root-square-${base}`,
        topic: "powers",
        questionType:
          "powers-root-of-square",
        difficulty:
          difficulty(index++),
        question:
          `√(${base}²) bằng bao nhiêu khi ${base} là số dương?`,
        correctAnswer:
          base,
        distractors: [
          base ** 2,
          base * 2,
          1,
        ],
        explanation:
          `Với ${base} > 0, √(${base}²) = ${base}.`,
      }),
    );

    /* 14. Bình phương tổng */

    const plusOne =
      base + 1;

    questions.push(
      createQuestion({
        id:
          `math-power-square-next-${base}`,
        topic: "powers",
        questionType:
          "powers-next-square",
        difficulty:
          difficulty(index++),
        question:
          `Số chính phương liền sau ${square} trong dãy 1², 2², 3²,... là số nào?`,
        correctAnswer:
          plusOne ** 2,
        distractors: [
          square + 1,
          square + base,
          base ** 3,
        ],
        explanation:
          `${square} = ${base}², nên số chính phương tiếp theo là ${
            plusOne
          }² = ${
            plusOne ** 2
          }.`,
      }),
    );

    /* 15. 10 mũ n */

    const exponent =
      1 + (base % 5);

    questions.push(
      createQuestion({
        id:
          `math-power-ten-${base}`,
        topic: "powers",
        questionType:
          "powers-ten",
        difficulty:
          difficulty(index++),
        question:
          `10 mũ ${exponent} bằng bao nhiêu?`,
        correctAnswer:
          10 ** exponent,
        distractors: [
          10 * exponent,
          10 **
            Math.max(
              0,
              exponent - 1,
            ),
          10 **
            (exponent + 1),
        ],
        explanation:
          `10^${exponent} là số 1 theo sau bởi ${exponent} chữ số 0.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   LÝ THUYẾT TOÁN HỌC
   =========================================================

   Mục tiêu:
   - Bổ sung câu hỏi KHÔNG chỉ tính toán.
   - Tăng độ đa dạng trong mỗi lượt chơi.
   - ID dùng namespace math-theory-*.
   - questionType được chia nhỏ để bộ chọn câu
     có thể lấy nhiều dạng khác nhau.
========================================================= */

type MathTheoryDraft = {
  id: string;
  topic: string;
  questionType: string;
  difficulty: QuestionDifficulty;
  question: string;
  correctAnswer: string;
  distractors: string[];
  explanation: string;
  fact?: string;
};

function createMathTheoryQuestion(
  draft: MathTheoryDraft,
): QuizQuestion {
  const answers = [
    draft.correctAnswer,
    ...draft.distractors,
  ];

  const uniqueAnswers = [
    ...new Set(answers),
  ];

  if (uniqueAnswers.length < 4) {
    throw new Error(
      `Math theory không đủ 4 đáp án: ${draft.id}`,
    );
  }

  /*
   * Chỉ lấy đúng 4 đáp án.
   */
  const selected =
    uniqueAnswers.slice(0, 4);

  /*
   * Đảo vị trí đáp án cố định theo ID.
   */
  const offset =
    hash(draft.id) % 4;

  const shuffledAnswers = [
    ...selected.slice(offset),
    ...selected.slice(0, offset),
  ];

  return {
    id: draft.id,
    category: "math",
    topic: draft.topic,
    questionType:
      draft.questionType,
    difficulty:
      draft.difficulty,
    question:
      draft.question,
    answers:
      shuffledAnswers,
    correctAnswer:
      draft.correctAnswer,
    explanation:
      draft.explanation,
    fact:
      draft.fact,
  };
}

/* =========================================================
   DỮ LIỆU LÝ THUYẾT
========================================================= */

const mathTheoryData:
  MathTheoryDraft[] = [

  // =====================================================
  // SỐ HỌC
  // =====================================================

  {
    id: "math-theory-arithmetic-prime-definition",
    topic: "arithmetic",
    questionType: "definition-prime-number",
    difficulty: "easy",
    question:
      "Số nguyên tố là số tự nhiên có đặc điểm nào?",
    correctAnswer:
      "Lớn hơn 1 và chỉ có đúng hai ước dương là 1 và chính nó",
    distractors: [
      "Chỉ chia hết cho 2",
      "Có ít nhất ba ước dương",
      "Luôn là số lẻ",
    ],
    explanation:
      "Số nguyên tố là số tự nhiên lớn hơn 1 có đúng hai ước dương: 1 và chính nó.",
  },

  {
    id: "math-theory-arithmetic-composite-definition",
    topic: "arithmetic",
    questionType: "definition-composite-number",
    difficulty: "easy",
    question:
      "Hợp số là gì?",
    correctAnswer:
      "Số tự nhiên lớn hơn 1 có nhiều hơn hai ước dương",
    distractors: [
      "Số chỉ có một ước",
      "Mọi số lẻ",
      "Mọi số âm",
    ],
    explanation:
      "Hợp số là số tự nhiên lớn hơn 1 không phải số nguyên tố và có nhiều hơn hai ước dương.",
  },

  {
    id: "math-theory-arithmetic-number-one",
    topic: "arithmetic",
    questionType: "classification-number-one",
    difficulty: "easy",
    question:
      "Số 1 được xếp vào loại nào?",
    correctAnswer:
      "Không phải số nguyên tố cũng không phải hợp số",
    distractors: [
      "Số nguyên tố",
      "Hợp số",
      "Số vô tỉ",
    ],
    explanation:
      "Số 1 chỉ có một ước dương nên không thỏa định nghĩa số nguyên tố hoặc hợp số.",
  },

  {
    id: "math-theory-arithmetic-even-definition",
    topic: "arithmetic",
    questionType: "definition-even-number",
    difficulty: "easy",
    question:
      "Một số nguyên được gọi là số chẵn khi nào?",
    correctAnswer:
      "Khi chia hết cho 2",
    distractors: [
      "Khi chia hết cho 3",
      "Khi lớn hơn 2",
      "Khi tận cùng bằng 5",
    ],
    explanation:
      "Số chẵn là số nguyên có dạng 2k với k là số nguyên.",
  },

  {
    id: "math-theory-arithmetic-odd-definition",
    topic: "arithmetic",
    questionType: "definition-odd-number",
    difficulty: "easy",
    question:
      "Số lẻ có thể biểu diễn dưới dạng nào với k là số nguyên?",
    correctAnswer:
      "2k + 1",
    distractors: [
      "2k",
      "4k",
      "10k",
    ],
    explanation:
      "Mọi số lẻ đều có thể viết dưới dạng 2k + 1.",
  },

  {
    id: "math-theory-arithmetic-divisible-two",
    topic: "arithmetic",
    questionType: "divisibility-rule-two",
    difficulty: "easy",
    question:
      "Dấu hiệu chia hết cho 2 là gì?",
    correctAnswer:
      "Chữ số tận cùng là 0, 2, 4, 6 hoặc 8",
    distractors: [
      "Tổng các chữ số chia hết cho 3",
      "Chữ số tận cùng là 5",
      "Hai chữ số cuối chia hết cho 25",
    ],
    explanation:
      "Một số nguyên chia hết cho 2 nếu chữ số hàng đơn vị là số chẵn.",
  },

  {
    id: "math-theory-arithmetic-divisible-three",
    topic: "arithmetic",
    questionType: "divisibility-rule-three",
    difficulty: "easy",
    question:
      "Một số chia hết cho 3 khi nào?",
    correctAnswer:
      "Tổng các chữ số của nó chia hết cho 3",
    distractors: [
      "Chữ số cuối chia hết cho 3",
      "Hai chữ số cuối chia hết cho 3",
      "Số đó phải là số chẵn",
    ],
    explanation:
      "Dấu hiệu chia hết cho 3 dựa vào tổng các chữ số.",
  },

  {
    id: "math-theory-arithmetic-divisible-nine",
    topic: "arithmetic",
    questionType: "divisibility-rule-nine",
    difficulty: "easy",
    question:
      "Một số chia hết cho 9 khi nào?",
    correctAnswer:
      "Tổng các chữ số chia hết cho 9",
    distractors: [
      "Chữ số cuối là 9",
      "Hai chữ số cuối chia hết cho 9",
      "Số đó phải là số lẻ",
    ],
    explanation:
      "Một số nguyên chia hết cho 9 khi tổng các chữ số của nó chia hết cho 9.",
  },

  {
    id: "math-theory-arithmetic-divisible-five",
    topic: "arithmetic",
    questionType: "divisibility-rule-five",
    difficulty: "easy",
    question:
      "Số nguyên chia hết cho 5 có chữ số tận cùng là gì?",
    correctAnswer:
      "0 hoặc 5",
    distractors: [
      "1 hoặc 5",
      "2 hoặc 4",
      "3 hoặc 6",
    ],
    explanation:
      "Dấu hiệu chia hết cho 5 là chữ số tận cùng bằng 0 hoặc 5.",
  },

  {
    id: "math-theory-arithmetic-gcd-definition",
    topic: "arithmetic",
    questionType: "definition-gcd",
    difficulty: "medium",
    question:
      "Ước chung lớn nhất của hai số là gì?",
    correctAnswer:
      "Số lớn nhất đồng thời là ước của cả hai số",
    distractors: [
      "Tổng của hai số",
      "Số nhỏ nhất chia hết cho cả hai số",
      "Tích của hai số",
    ],
    explanation:
      "ƯCLN là ước chung có giá trị lớn nhất.",
  },

  {
    id: "math-theory-arithmetic-lcm-definition",
    topic: "arithmetic",
    questionType: "definition-lcm",
    difficulty: "medium",
    question:
      "Bội chung nhỏ nhất của hai số dương là gì?",
    correctAnswer:
      "Số dương nhỏ nhất chia hết cho cả hai số",
    distractors: [
      "Ước lớn nhất của hai số",
      "Hiệu của hai số",
      "Tổng của hai số",
    ],
    explanation:
      "BCNN là bội chung dương nhỏ nhất của các số đang xét.",
  },

  // =====================================================
  // PHÂN SỐ
  // =====================================================

  {
    id: "math-theory-fractions-equivalent",
    topic: "fractions",
    questionType: "fraction-equivalence",
    difficulty: "easy",
    question:
      "Hai phân số được gọi là bằng nhau khi nào?",
    correctAnswer:
      "Khi chúng biểu diễn cùng một giá trị",
    distractors: [
      "Khi có cùng tử số",
      "Khi có cùng mẫu số",
      "Khi tổng tử và mẫu bằng nhau",
    ],
    explanation:
      "Hai phân số bằng nhau nếu chúng biểu diễn cùng một số.",
  },

  {
    id: "math-theory-fractions-denominator-zero",
    topic: "fractions",
    questionType: "fraction-denominator-rule",
    difficulty: "easy",
    question:
      "Mẫu số của một phân số có được bằng 0 không?",
    correctAnswer:
      "Không",
    distractors: [
      "Có, trong mọi trường hợp",
      "Chỉ khi tử số bằng 1",
      "Chỉ với phân số âm",
    ],
    explanation:
      "Phép chia cho 0 không được xác định nên mẫu số phải khác 0.",
  },

  {
    id: "math-theory-fractions-reciprocal",
    topic: "fractions",
    questionType: "fraction-reciprocal",
    difficulty: "easy",
    question:
      "Số nghịch đảo của a/b với a và b khác 0 là gì?",
    correctAnswer:
      "b/a",
    distractors: [
      "-a/b",
      "a+b",
      "a-b",
    ],
    explanation:
      "Hai số nghịch đảo có tích bằng 1.",
  },

  {
    id: "math-theory-fractions-add-same-denominator",
    topic: "fractions",
    questionType: "fraction-addition-rule",
    difficulty: "easy",
    question:
      "Khi cộng hai phân số cùng mẫu, ta thực hiện thế nào?",
    correctAnswer:
      "Cộng các tử số và giữ nguyên mẫu số",
    distractors: [
      "Cộng cả tử và mẫu",
      "Nhân các tử số",
      "Giữ tử và cộng mẫu",
    ],
    explanation:
      "Với cùng mẫu b: a/b + c/b = (a+c)/b.",
  },

  {
    id: "math-theory-fractions-division-rule",
    topic: "fractions",
    questionType: "fraction-division-rule",
    difficulty: "medium",
    question:
      "Muốn chia một phân số cho một phân số khác 0, ta làm gì?",
    correctAnswer:
      "Nhân phân số thứ nhất với nghịch đảo của phân số thứ hai",
    distractors: [
      "Nhân trực tiếp hai phân số",
      "Cộng hai phân số",
      "Đảo cả hai rồi cộng",
    ],
    explanation:
      "a/b : c/d = a/b × d/c, với c khác 0.",
  },

  // =====================================================
  // PHẦN TRĂM
  // =====================================================

  {
    id: "math-theory-percent-definition",
    topic: "percent",
    questionType: "percent-definition",
    difficulty: "easy",
    question:
      "Ký hiệu % có nghĩa là gì?",
    correctAnswer:
      "Phần trăm, tức là trên một trăm",
    distractors: [
      "Phần nghìn",
      "Phép nhân",
      "Căn bậc hai",
    ],
    explanation:
      "1% = 1/100.",
  },

  {
    id: "math-theory-percent-one-hundred",
    topic: "percent",
    questionType: "percent-concept-100",
    difficulty: "easy",
    question:
      "100% của một đại lượng bằng bao nhiêu so với chính đại lượng đó?",
    correctAnswer:
      "Bằng chính đại lượng đó",
    distractors: [
      "Bằng một nửa",
      "Gấp đôi",
      "Bằng 0",
    ],
    explanation:
      "100% = 100/100 = 1.",
  },

  {
    id: "math-theory-percent-fifty",
    topic: "percent",
    questionType: "percent-concept-50",
    difficulty: "easy",
    question:
      "50% tương đương với phân số nào?",
    correctAnswer:
      "1/2",
    distractors: [
      "1/4",
      "1/5",
      "2/5",
    ],
    explanation:
      "50% = 50/100 = 1/2.",
  },

  {
    id: "math-theory-percent-twenty-five",
    topic: "percent",
    questionType: "percent-concept-25",
    difficulty: "easy",
    question:
      "25% tương đương với phân số tối giản nào?",
    correctAnswer:
      "1/4",
    distractors: [
      "1/2",
      "1/3",
      "3/4",
    ],
    explanation:
      "25/100 rút gọn thành 1/4.",
  },

  // =====================================================
  // ĐẠI SỐ
  // =====================================================

  {
    id: "math-theory-algebra-variable",
    topic: "algebra",
    questionType: "algebra-variable-definition",
    difficulty: "easy",
    question:
      "Trong đại số, biến thường dùng để biểu diễn điều gì?",
    correctAnswer:
      "Một giá trị có thể thay đổi hoặc chưa biết",
    distractors: [
      "Chỉ số 0",
      "Chỉ số nguyên tố",
      "Một đơn vị đo cố định",
    ],
    explanation:
      "Biến là ký hiệu đại diện cho giá trị chưa biết hoặc có thể thay đổi.",
  },

  {
    id: "math-theory-algebra-equation",
    topic: "algebra",
    questionType: "equation-definition",
    difficulty: "easy",
    question:
      "Phương trình là gì?",
    correctAnswer:
      "Một đẳng thức chứa một hoặc nhiều ẩn",
    distractors: [
      "Một bất đẳng thức không có biến",
      "Một phép cộng hai số",
      "Một hình hình học",
    ],
    explanation:
      "Phương trình là đẳng thức chứa ẩn mà ta cần tìm giá trị làm cho đẳng thức đúng.",
  },

  {
    id: "math-theory-algebra-equation-solution",
    topic: "algebra",
    questionType: "equation-solution-definition",
    difficulty: "easy",
    question:
      "Nghiệm của một phương trình là gì?",
    correctAnswer:
      "Giá trị của ẩn làm phương trình trở thành đẳng thức đúng",
    distractors: [
      "Mọi số tự nhiên",
      "Hệ số lớn nhất",
      "Số đứng bên phải dấu bằng",
    ],
    explanation:
      "Thay nghiệm vào phương trình sẽ tạo ra một đẳng thức đúng.",
  },

  {
    id: "math-theory-algebra-distributive",
    topic: "algebra",
    questionType: "algebra-distributive-property",
    difficulty: "medium",
    question:
      "Công thức nào thể hiện tính chất phân phối của phép nhân đối với phép cộng?",
    correctAnswer:
      "a(b + c) = ab + ac",
    distractors: [
      "a(b + c) = ab + c",
      "a(b + c) = a + bc",
      "a(b + c) = abc",
    ],
    explanation:
      "Phép nhân phân phối đối với phép cộng: a(b+c)=ab+ac.",
  },

  {
    id: "math-theory-algebra-commutative-addition",
    topic: "algebra",
    questionType: "algebra-commutative-addition",
    difficulty: "easy",
    question:
      "Tính chất giao hoán của phép cộng được viết như thế nào?",
    correctAnswer:
      "a + b = b + a",
    distractors: [
      "a - b = b - a",
      "a + b = ab",
      "a + b = a - b",
    ],
    explanation:
      "Đổi thứ tự các số hạng không làm thay đổi tổng.",
  },

  {
    id: "math-theory-algebra-associative-addition",
    topic: "algebra",
    questionType: "algebra-associative-addition",
    difficulty: "medium",
    question:
      "Công thức nào thể hiện tính chất kết hợp của phép cộng?",
    correctAnswer:
      "(a + b) + c = a + (b + c)",
    distractors: [
      "(a + b)c = a + bc",
      "a + b = b + a",
      "a(b + c) = ab + ac",
    ],
    explanation:
      "Cách nhóm các số hạng trong phép cộng không làm thay đổi tổng.",
  },

  {
    id: "math-theory-algebra-identity-addition",
    topic: "algebra",
    questionType: "algebra-additive-identity",
    difficulty: "easy",
    question:
      "Phần tử trung hòa của phép cộng là số nào?",
    correctAnswer:
      "0",
    distractors: [
      "1",
      "-1",
      "10",
    ],
    explanation:
      "Với mọi a, ta có a + 0 = a.",
  },

  {
    id: "math-theory-algebra-identity-multiplication",
    topic: "algebra",
    questionType: "algebra-multiplicative-identity",
    difficulty: "easy",
    question:
      "Phần tử đơn vị của phép nhân là số nào?",
    correctAnswer:
      "1",
    distractors: [
      "0",
      "-1",
      "2",
    ],
    explanation:
      "Với mọi a, ta có a × 1 = a.",
  },

  // =====================================================
  // HÌNH HỌC
  // =====================================================

  {
    id: "math-theory-geometry-triangle-angle-sum",
    topic: "geometry",
    questionType: "geometry-triangle-angle-sum",
    difficulty: "easy",
    question:
      "Tổng ba góc trong một tam giác bằng bao nhiêu độ?",
    correctAnswer:
      "180°",
    distractors: [
      "90°",
      "270°",
      "360°",
    ],
    explanation:
      "Trong hình học Euclid, tổng ba góc trong một tam giác bằng 180°.",
  },

  {
    id: "math-theory-geometry-right-angle",
    topic: "geometry",
    questionType: "geometry-angle-definition-right",
    difficulty: "easy",
    question:
      "Góc vuông có số đo bằng bao nhiêu?",
    correctAnswer:
      "90°",
    distractors: [
      "45°",
      "180°",
      "360°",
    ],
    explanation:
      "Theo định nghĩa, góc vuông có số đo 90°.",
  },

  {
    id: "math-theory-geometry-straight-angle",
    topic: "geometry",
    questionType: "geometry-angle-definition-straight",
    difficulty: "easy",
    question:
      "Góc bẹt có số đo bằng bao nhiêu?",
    correctAnswer:
      "180°",
    distractors: [
      "90°",
      "45°",
      "360°",
    ],
    explanation:
      "Góc bẹt tạo thành một đường thẳng và có số đo 180°.",
  },

  {
    id: "math-theory-geometry-acute-angle",
    topic: "geometry",
    questionType: "geometry-angle-definition-acute",
    difficulty: "easy",
    question:
      "Góc nhọn là góc có số đo như thế nào?",
    correctAnswer:
      "Lớn hơn 0° và nhỏ hơn 90°",
    distractors: [
      "Bằng 90°",
      "Lớn hơn 90° và nhỏ hơn 180°",
      "Bằng 180°",
    ],
    explanation:
      "Góc nhọn có số đo nằm giữa 0° và 90°.",
  },

  {
    id: "math-theory-geometry-obtuse-angle",
    topic: "geometry",
    questionType: "geometry-angle-definition-obtuse",
    difficulty: "easy",
    question:
      "Góc tù có số đo thuộc khoảng nào?",
    correctAnswer:
      "Lớn hơn 90° và nhỏ hơn 180°",
    distractors: [
      "Từ 0° đến dưới 90°",
      "Bằng 90°",
      "Lớn hơn 180°",
    ],
    explanation:
      "Góc tù lớn hơn góc vuông nhưng nhỏ hơn góc bẹt.",
  },

  {
    id: "math-theory-geometry-square-properties",
    topic: "geometry",
    questionType: "geometry-square-property",
    difficulty: "easy",
    question:
      "Hình vuông có tính chất nào sau đây?",
    correctAnswer:
      "Bốn cạnh bằng nhau và bốn góc vuông",
    distractors: [
      "Chỉ có hai cạnh",
      "Không có góc vuông",
      "Bốn cạnh luôn khác nhau",
    ],
    explanation:
      "Hình vuông vừa có bốn cạnh bằng nhau vừa có bốn góc 90°.",
  },

  {
    id: "math-theory-geometry-rectangle-properties",
    topic: "geometry",
    questionType: "geometry-rectangle-property",
    difficulty: "easy",
    question:
      "Hình chữ nhật có đặc điểm nào?",
    correctAnswer:
      "Có bốn góc vuông",
    distractors: [
      "Có ba góc vuông",
      "Không có cạnh song song",
      "Chỉ có ba cạnh",
    ],
    explanation:
      "Hình chữ nhật là tứ giác có bốn góc vuông.",
  },

  {
    id: "math-theory-geometry-parallelogram",
    topic: "geometry",
    questionType: "geometry-parallelogram-property",
    difficulty: "medium",
    question:
      "Hình bình hành có tính chất cơ bản nào?",
    correctAnswer:
      "Hai cặp cạnh đối song song",
    distractors: [
      "Bốn góc luôn vuông",
      "Bốn cạnh luôn bằng nhau",
      "Chỉ có một cặp cạnh",
    ],
    explanation:
      "Theo định nghĩa, hình bình hành có hai cặp cạnh đối song song.",
  },

  {
    id: "math-theory-geometry-rhombus",
    topic: "geometry",
    questionType: "geometry-rhombus-property",
    difficulty: "medium",
    question:
      "Hình thoi có đặc điểm nào?",
    correctAnswer:
      "Bốn cạnh bằng nhau",
    distractors: [
      "Bốn góc luôn vuông",
      "Chỉ có ba cạnh",
      "Không có cạnh song song",
    ],
    explanation:
      "Hình thoi là hình bình hành có bốn cạnh bằng nhau.",
  },

  {
    id: "math-theory-geometry-circle-radius",
    topic: "geometry",
    questionType: "geometry-circle-radius",
    difficulty: "easy",
    question:
      "Bán kính của đường tròn là đoạn thẳng nối tâm với đâu?",
    correctAnswer:
      "Một điểm trên đường tròn",
    distractors: [
      "Một điểm bất kỳ ngoài đường tròn",
      "Tâm của đường tròn khác",
      "Chỉ với điểm thấp nhất",
    ],
    explanation:
      "Mọi đoạn nối tâm với một điểm trên đường tròn đều là bán kính.",
  },

  {
    id: "math-theory-geometry-diameter-radius",
    topic: "geometry",
    questionType: "geometry-diameter-radius-relation",
    difficulty: "easy",
    question:
      "Đường kính của một đường tròn bằng bao nhiêu lần bán kính?",
    correctAnswer:
      "2 lần",
    distractors: [
      "1/2 lần",
      "3 lần",
      "4 lần",
    ],
    explanation:
      "Đường kính d = 2r.",
  },

  {
    id: "math-theory-geometry-pythagorean",
    topic: "geometry",
    questionType: "geometry-theorem-pythagorean",
    difficulty: "medium",
    question:
      "Định lý Pythagoras áp dụng trực tiếp cho loại tam giác nào?",
    correctAnswer:
      "Tam giác vuông",
    distractors: [
      "Chỉ tam giác đều",
      "Chỉ tam giác cân",
      "Mọi tứ giác",
    ],
    explanation:
      "Trong tam giác vuông, bình phương cạnh huyền bằng tổng bình phương hai cạnh góc vuông.",
    fact:
      "Định lý mang tên nhà toán học Hy Lạp Pythagoras.",
  },

  {
    id: "math-theory-geometry-pythagorean-formula",
    topic: "geometry",
    questionType: "geometry-theorem-formula",
    difficulty: "medium",
    question:
      "Nếu c là cạnh huyền của tam giác vuông và a, b là hai cạnh góc vuông, hệ thức nào đúng?",
    correctAnswer:
      "c² = a² + b²",
    distractors: [
      "c = a + b",
      "c² = a² - b²",
      "c² = ab",
    ],
    explanation:
      "Đây là hệ thức Pythagoras.",
  },

  {
    id: "math-theory-geometry-pi",
    topic: "geometry",
    questionType: "geometry-pi-definition",
    difficulty: "medium",
    question:
      "Số π biểu thị tỉ số nào của một đường tròn?",
    correctAnswer:
      "Chu vi chia cho đường kính",
    distractors: [
      "Diện tích chia cho bán kính",
      "Đường kính chia cho chu vi",
      "Bán kính chia cho diện tích",
    ],
    explanation:
      "Với mọi đường tròn Euclid, C/d = π.",
  },

  // =====================================================
  // LŨY THỪA - CĂN
  // =====================================================

  {
    id: "math-theory-powers-zero-exponent",
    topic: "powers",
    questionType: "powers-zero-exponent-rule",
    difficulty: "medium",
    question:
      "Với a khác 0, a⁰ bằng bao nhiêu?",
    correctAnswer:
      "1",
    distractors: [
      "0",
      "a",
      "-1",
    ],
    explanation:
      "Theo quy tắc lũy thừa, a⁰ = 1 với a ≠ 0.",
  },

  {
    id: "math-theory-powers-one-exponent",
    topic: "powers",
    questionType: "powers-one-exponent-rule",
    difficulty: "easy",
    question:
      "Với mọi số a, a¹ bằng gì?",
    correctAnswer:
      "a",
    distractors: [
      "1",
      "0",
      "a²",
    ],
    explanation:
      "Một số mũ 1 bằng chính số đó.",
  },

  {
    id: "math-theory-powers-product-same-base",
    topic: "powers",
    questionType: "powers-product-rule",
    difficulty: "medium",
    question:
      "Khi nhân hai lũy thừa cùng cơ số, ta làm gì với số mũ?",
    correctAnswer:
      "Cộng các số mũ",
    distractors: [
      "Nhân các số mũ",
      "Trừ các số mũ",
      "Giữ nguyên số mũ đầu",
    ],
    explanation:
      "aᵐ × aⁿ = aᵐ⁺ⁿ.",
  },

  {
    id: "math-theory-powers-quotient-same-base",
    topic: "powers",
    questionType: "powers-quotient-rule",
    difficulty: "medium",
    question:
      "Với a khác 0, khi chia hai lũy thừa cùng cơ số aᵐ/aⁿ, số mũ kết quả là gì?",
    correctAnswer:
      "m - n",
    distractors: [
      "m + n",
      "mn",
      "m/n",
    ],
    explanation:
      "aᵐ/aⁿ = aᵐ⁻ⁿ với a ≠ 0.",
  },

  {
    id: "math-theory-powers-square-root",
    topic: "powers",
    questionType: "square-root-definition",
    difficulty: "medium",
    question:
      "Căn bậc hai số học của một số không âm a là gì?",
    correctAnswer:
      "Số không âm có bình phương bằng a",
    distractors: [
      "Mọi số âm",
      "Số có lập phương bằng a",
      "Nghịch đảo của a",
    ],
    explanation:
      "√a là số không âm x sao cho x² = a.",
  },

  // =====================================================
  // LOGIC
  // =====================================================

  {
    id: "math-theory-logic-proposition",
    topic: "logic",
    questionType: "logic-proposition-definition",
    difficulty: "medium",
    question:
      "Trong logic toán học, mệnh đề là gì?",
    correctAnswer:
      "Một câu khẳng định có thể xác định là đúng hoặc sai",
    distractors: [
      "Mọi câu hỏi",
      "Mọi câu cảm thán",
      "Một phép tính không có ý nghĩa",
    ],
    explanation:
      "Mệnh đề phải có giá trị chân lý xác định: đúng hoặc sai.",
  },

  {
    id: "math-theory-logic-negation",
    topic: "logic",
    questionType: "logic-negation",
    difficulty: "medium",
    question:
      "Phủ định của một mệnh đề đúng có giá trị chân lý nào?",
    correctAnswer:
      "Sai",
    distractors: [
      "Đúng",
      "Vừa đúng vừa sai",
      "Không xác định trong mọi trường hợp",
    ],
    explanation:
      "Phép phủ định đảo giá trị chân lý của mệnh đề.",
  },

  {
    id: "math-theory-logic-conjunction",
    topic: "logic",
    questionType: "logic-conjunction",
    difficulty: "hard",
    question:
      "Mệnh đề 'P và Q' đúng khi nào?",
    correctAnswer:
      "Khi cả P và Q đều đúng",
    distractors: [
      "Khi ít nhất một mệnh đề đúng",
      "Chỉ khi P sai",
      "Chỉ khi Q sai",
    ],
    explanation:
      "Phép hội P ∧ Q chỉ đúng khi cả hai thành phần đều đúng.",
  },

  {
    id: "math-theory-logic-disjunction",
    topic: "logic",
    questionType: "logic-disjunction",
    difficulty: "hard",
    question:
      "Theo phép tuyển thông thường, 'P hoặc Q' sai khi nào?",
    correctAnswer:
      "Khi cả P và Q đều sai",
    distractors: [
      "Khi cả hai đều đúng",
      "Khi P đúng",
      "Khi Q đúng",
    ],
    explanation:
      "Phép tuyển P ∨ Q chỉ sai khi cả P và Q đều sai.",
  },

  // =====================================================
  // TOÁN THỰC TẾ - ĐƠN VỊ
  // =====================================================

  {
    id: "math-theory-practical-kilometer-meter",
    topic: "practical",
    questionType: "unit-length-km-m",
    difficulty: "easy",
    question:
      "Một kilômét bằng bao nhiêu mét?",
    correctAnswer:
      "1000 mét",
    distractors: [
      "100 mét",
      "10 mét",
      "10000 mét",
    ],
    explanation:
      "1 km = 1000 m.",
  },

  {
    id: "math-theory-practical-meter-centimeter",
    topic: "practical",
    questionType: "unit-length-m-cm",
    difficulty: "easy",
    question:
      "Một mét bằng bao nhiêu xentimét?",
    correctAnswer:
      "100 cm",
    distractors: [
      "10 cm",
      "1000 cm",
      "1 cm",
    ],
    explanation:
      "1 m = 100 cm.",
  },

  {
    id: "math-theory-practical-kilogram-gram",
    topic: "practical",
    questionType: "unit-mass-kg-g",
    difficulty: "easy",
    question:
      "Một kilôgam bằng bao nhiêu gam?",
    correctAnswer:
      "1000 g",
    distractors: [
      "100 g",
      "10 g",
      "10000 g",
    ],
    explanation:
      "1 kg = 1000 g.",
  },

  {
    id: "math-theory-practical-hour-minute",
    topic: "practical",
    questionType: "unit-time-hour-minute",
    difficulty: "easy",
    question:
      "Một giờ bằng bao nhiêu phút?",
    correctAnswer:
      "60 phút",
    distractors: [
      "100 phút",
      "30 phút",
      "24 phút",
    ],
    explanation:
      "1 giờ = 60 phút.",
  },

  {
    id: "math-theory-practical-minute-second",
    topic: "practical",
    questionType: "unit-time-minute-second",
    difficulty: "easy",
    question:
      "Một phút bằng bao nhiêu giây?",
    correctAnswer:
      "60 giây",
    distractors: [
      "100 giây",
      "30 giây",
      "24 giây",
    ],
    explanation:
      "1 phút = 60 giây.",
  },

  // =====================================================
  // LỊCH SỬ TOÁN HỌC
  // =====================================================

  {
    id: "math-theory-history-pythagoras",
    topic: "geometry",
    questionType: "history-pythagoras",
    difficulty: "medium",
    question:
      "Định lý nổi tiếng về quan hệ giữa ba cạnh của tam giác vuông thường mang tên nhà toán học nào?",
    correctAnswer:
      "Pythagoras",
    distractors: [
      "Isaac Newton",
      "Galileo Galilei",
      "Michael Faraday",
    ],
    explanation:
      "Định lý Pythagoras mang tên nhà toán học Hy Lạp cổ đại Pythagoras.",
  },

  {
    id: "math-theory-history-euclid",
    topic: "geometry",
    questionType: "history-euclid",
    difficulty: "medium",
    question:
      "Nhà toán học cổ đại nào nổi tiếng với tác phẩm 'Elements' (Cơ sở)?",
    correctAnswer:
      "Euclid",
    distractors: [
      "Euler",
      "Gauss",
      "Fibonacci",
    ],
    explanation:
      "Euclid là tác giả của Elements, một trong những tác phẩm có ảnh hưởng lớn nhất trong lịch sử toán học.",
  },

  {
    id: "math-theory-history-fibonacci",
    topic: "logic",
    questionType: "history-fibonacci",
    difficulty: "medium",
    question:
      "Dãy số 1, 1, 2, 3, 5, 8, ... thường được gọi theo tên ai?",
    correctAnswer:
      "Fibonacci",
    distractors: [
      "Euclid",
      "Descartes",
      "Newton",
    ],
    explanation:
      "Dãy Fibonacci được đặt theo tên Leonardo Fibonacci.",
  },

  {
    id: "math-theory-history-descartes",
    topic: "geometry",
    questionType: "history-descartes",
    difficulty: "hard",
    question:
      "Hệ tọa độ Descartes được đặt theo tên nhà toán học nào?",
    correctAnswer:
      "René Descartes",
    distractors: [
      "Leonhard Euler",
      "Carl Gauss",
      "Blaise Pascal",
    ],
    explanation:
      "Tên Cartesian/Descartes bắt nguồn từ René Descartes.",
  },

  {
    id: "math-theory-history-pascal",
    topic: "arithmetic",
    questionType: "history-pascal-triangle",
    difficulty: "hard",
    question:
      "Tam giác số nổi tiếng thường được gọi là tam giác gì trong toán học phương Tây?",
    correctAnswer:
      "Tam giác Pascal",
    distractors: [
      "Tam giác Newton",
      "Tam giác Euclid",
      "Tam giác Gauss",
    ],
    explanation:
      "Cách sắp xếp các hệ số nhị thức này thường được gọi là tam giác Pascal trong toán học phương Tây.",
  },

  {
    id: "math-theory-history-euler",
    topic: "algebra",
    questionType: "history-euler",
    difficulty: "hard",
    question:
      "Ký hiệu e cho cơ số của logarithm tự nhiên gắn đặc biệt với nhà toán học nào?",
    correctAnswer:
      "Leonhard Euler",
    distractors: [
      "Euclid",
      "Archimedes",
      "Fibonacci",
    ],
    explanation:
      "Euler có đóng góp lớn trong việc chuẩn hóa và phổ biến nhiều ký hiệu toán học, trong đó có e.",
  },

  // =====================================================
  // NHẬN BIẾT CÔNG THỨC
  // =====================================================

  {
    id: "math-theory-formula-rectangle-area",
    topic: "geometry",
    questionType: "formula-recognition-rectangle-area",
    difficulty: "easy",
    question:
      "Công thức tính diện tích hình chữ nhật có chiều dài a và chiều rộng b là gì?",
    correctAnswer:
      "S = a × b",
    distractors: [
      "S = 2(a + b)",
      "S = a + b",
      "S = a² + b²",
    ],
    explanation:
      "Diện tích hình chữ nhật bằng chiều dài nhân chiều rộng.",
  },

  {
    id: "math-theory-formula-rectangle-perimeter",
    topic: "geometry",
    questionType: "formula-recognition-rectangle-perimeter",
    difficulty: "easy",
    question:
      "Công thức tính chu vi hình chữ nhật là gì?",
    correctAnswer:
      "P = 2(a + b)",
    distractors: [
      "P = ab",
      "P = a + b",
      "P = a² + b²",
    ],
    explanation:
      "Chu vi hình chữ nhật bằng hai lần tổng chiều dài và chiều rộng.",
  },

  {
    id: "math-theory-formula-square-area",
    topic: "geometry",
    questionType: "formula-recognition-square-area",
    difficulty: "easy",
    question:
      "Hình vuông cạnh a có diện tích bằng bao nhiêu?",
    correctAnswer:
      "S = a²",
    distractors: [
      "S = 4a",
      "S = 2a",
      "S = a³",
    ],
    explanation:
      "Diện tích hình vuông bằng cạnh nhân cạnh.",
  },

  {
    id: "math-theory-formula-circle-circumference",
    topic: "geometry",
    questionType: "formula-recognition-circle-circumference",
    difficulty: "medium",
    question:
      "Đường tròn bán kính r có chu vi bằng công thức nào?",
    correctAnswer:
      "C = 2πr",
    distractors: [
      "C = πr²",
      "C = πr",
      "C = 4πr",
    ],
    explanation:
      "Chu vi đường tròn C = 2πr.",
  },

  {
    id: "math-theory-formula-circle-area",
    topic: "geometry",
    questionType: "formula-recognition-circle-area",
    difficulty: "medium",
    question:
      "Diện tích hình tròn bán kính r được tính bằng công thức nào?",
    correctAnswer:
      "S = πr²",
    distractors: [
      "S = 2πr",
      "S = πr",
      "S = 2πr²",
    ],
    explanation:
      "Diện tích hình tròn S = πr².",
  },

  {
    id: "math-theory-formula-triangle-area",
    topic: "geometry",
    questionType: "formula-recognition-triangle-area",
    difficulty: "medium",
    question:
      "Tam giác có đáy a và chiều cao tương ứng h có diện tích bằng bao nhiêu?",
    correctAnswer:
      "S = ah/2",
    distractors: [
      "S = ah",
      "S = 2ah",
      "S = a + h",
    ],
    explanation:
      "Diện tích tam giác bằng một nửa tích của đáy và chiều cao tương ứng.",
  },
];

/* =========================================================
   GENERATOR LÝ THUYẾT
========================================================= */

function generateMathTheoryQuestions():
  QuizQuestion[] {
  return mathTheoryData.map(
    createMathTheoryQuestion,
  );
}

/* =========================================================
   EXPORT
========================================================= */

export const mathQuestions: QuizQuestion[] = [
  /*
   * LÝ THUYẾT
   */
  ...generateMathTheoryQuestions(),

  /*
   * BÀI TẬP / TÍNH TOÁN
   */
  ...generateArithmeticQuestions(),
  ...generateFractionQuestions(),
  ...generatePercentQuestions(),
  ...generateAlgebraQuestions(),
  ...generateGeometryQuestions(),
  ...generateLogicQuestions(),
  ...generatePracticalQuestions(),
  ...generatePowerQuestions(),
];

/* =========================================================
   VALIDATION
========================================================= */

function validateMathQuestions(
  questions: QuizQuestion[],
) {
  const ids =
    new Set<string>();

  for (const question of questions) {
    /*
     * ID không được trùng.
     */
    if (
      ids.has(question.id)
    ) {
      throw new Error(
        `Thư viện Toán có ID bị trùng: ${question.id}`,
      );
    }

    ids.add(question.id);

    /*
     * Category phải là math.
     */
    if (
      question.category !==
      "math"
    ) {
      throw new Error(
        `Sai category ở câu ${question.id}`,
      );
    }

    /*
     * Bắt buộc có questionType.
     */
    if (
      !question.questionType
    ) {
      throw new Error(
        `Câu ${question.id} thiếu questionType.`,
      );
    }

    /*
     * Phải đúng 4 đáp án.
     */
    if (
      question.answers.length !==
      4
    ) {
      throw new Error(
        `Câu ${question.id} không có đúng 4 đáp án.`,
      );
    }

    /*
     * 4 đáp án phải khác nhau.
     */
    if (
      new Set(
        question.answers,
      ).size !== 4
    ) {
      throw new Error(
        `Câu ${question.id} có đáp án bị trùng.`,
      );
    }

    /*
     * Đáp án đúng phải tồn tại.
     */
    if (
      !question.answers.includes(
        question.correctAnswer,
      )
    ) {
      throw new Error(
        `Đáp án đúng không nằm trong answers ở câu ${question.id}.`,
      );
    }

    /*
     * Nội dung câu hỏi.
     */
    if (
      !question.question.trim()
    ) {
      throw new Error(
        `Câu ${question.id} thiếu nội dung.`,
      );
    }

    /*
     * Lời giải.
     */
    if (
      !question.explanation?.trim()
    ) {
      throw new Error(
        `Câu ${question.id} thiếu lời giải.`,
      );
    }
  }
}

validateMathQuestions(
  mathQuestions,
);