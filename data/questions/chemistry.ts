import type { QuestionDifficulty, QuizQuestion } from "./types";

type DraftQuestion = Omit<
  QuizQuestion,
  "id" | "category" | "answers" | "correctAnswer"
> & {
  id: string;
  questionType?: string;
  correctAnswer: string | number;
  distractors: Array<string | number>;
};

function hash(value: string) {
  let result = 2166136261;

  for (const character of value) {
    result ^= character.charCodeAt(0);
    result = Math.imul(result, 16777619);
  }

  return result >>> 0;
}

function difficulty(index: number): QuestionDifficulty {
  if (index % 5 === 0) return "hard";
  if (index % 2 === 0) return "medium";
  return "easy";
}

function createQuestion(draft: DraftQuestion): QuizQuestion {
  const correctAnswer = String(draft.correctAnswer);

  // Lấy đáp án đúng + distractors và loại trùng
  const uniqueAnswers = [
    ...new Set([
      correctAnswer,
      ...draft.distractors.map(String),
    ]),
  ];

  // Nếu chưa đủ 4 đáp án thì tự bổ sung
  if (uniqueAnswers.length < 4) {
    const numericCorrect = Number(correctAnswer);

    // Đáp án dạng số
    if (Number.isFinite(numericCorrect)) {
      const numericCandidates = [
        numericCorrect + 1,
        numericCorrect - 1,
        numericCorrect + 2,
        numericCorrect - 2,
        numericCorrect + 3,
        numericCorrect - 3,
        numericCorrect + 5,
        numericCorrect - 5,
      ];

      for (const value of numericCandidates) {
        const candidate = String(value);

        if (
          !uniqueAnswers.includes(candidate)
        ) {
          uniqueAnswers.push(candidate);
        }

        if (uniqueAnswers.length >= 4) {
          break;
        }
      }
    }
  }

  /*
   * Với đáp án dạng chữ, không tự bịa đáp án hóa học.
   * Nếu generator cung cấp chưa đủ thì dùng distractor
   * trung tính để tránh crash ứng dụng.
   */
  if (uniqueAnswers.length < 4) {
    const fallbackAnswers = [
      "Không có đáp án nào ở trên",
      "Không đủ dữ kiện để xác định",
      "Cả ba phương án còn lại đều sai",
      "Không xảy ra phản ứng",
      "Không thay đổi",
      "Không xác định",
    ];

    for (const candidate of fallbackAnswers) {
      if (
        candidate !== correctAnswer &&
        !uniqueAnswers.includes(candidate)
      ) {
        uniqueAnswers.push(candidate);
      }

      if (uniqueAnswers.length >= 4) {
        break;
      }
    }
  }

  if (uniqueAnswers.length < 4) {
    throw new Error(
      `Không tạo đủ bốn đáp án khác nhau cho câu ${draft.id}`,
    );
  }

  const selected = uniqueAnswers.slice(0, 4);

  /*
   * Đảo vị trí đáp án đúng dựa trên ID.
   * Cùng một ID luôn cho cùng một thứ tự.
   */
  const offset =
    hash(draft.id) % selected.length;

  const answers = [
    ...selected.slice(offset),
    ...selected.slice(0, offset),
  ];

  return {
    id: draft.id,
    category: "chemistry",
    topic: draft.topic,
    questionType:
      draft.questionType ??
      draft.topic,
    difficulty: draft.difficulty,
    question: draft.question,
    answers,
    correctAnswer,
    explanation: draft.explanation,
    fact: draft.fact,
    image: draft.image,
  };
}

/* =========================================================
   NGUYÊN TỐ
========================================================= */

type Element = {
  symbol: string;
  name: string;
  z: number;
  mass: number;
  group: number;
  period: number;
  kind:
    | "kim loại"
    | "phi kim"
    | "khí hiếm"
    | "á kim";
};

const elements: Element[] = [
  {
    symbol: "H",
    name: "hiđro",
    z: 1,
    mass: 1,
    group: 1,
    period: 1,
    kind: "phi kim",
  },
  {
    symbol: "He",
    name: "heli",
    z: 2,
    mass: 4,
    group: 18,
    period: 1,
    kind: "khí hiếm",
  },
  {
    symbol: "Li",
    name: "liti",
    z: 3,
    mass: 7,
    group: 1,
    period: 2,
    kind: "kim loại",
  },
  {
    symbol: "Be",
    name: "beri",
    z: 4,
    mass: 9,
    group: 2,
    period: 2,
    kind: "kim loại",
  },
  {
    symbol: "B",
    name: "bo",
    z: 5,
    mass: 11,
    group: 13,
    period: 2,
    kind: "á kim",
  },
  {
    symbol: "C",
    name: "cacbon",
    z: 6,
    mass: 12,
    group: 14,
    period: 2,
    kind: "phi kim",
  },
  {
    symbol: "N",
    name: "nitơ",
    z: 7,
    mass: 14,
    group: 15,
    period: 2,
    kind: "phi kim",
  },
  {
    symbol: "O",
    name: "oxi",
    z: 8,
    mass: 16,
    group: 16,
    period: 2,
    kind: "phi kim",
  },
  {
    symbol: "F",
    name: "flo",
    z: 9,
    mass: 19,
    group: 17,
    period: 2,
    kind: "phi kim",
  },
  {
    symbol: "Ne",
    name: "neon",
    z: 10,
    mass: 20,
    group: 18,
    period: 2,
    kind: "khí hiếm",
  },
  {
    symbol: "Na",
    name: "natri",
    z: 11,
    mass: 23,
    group: 1,
    period: 3,
    kind: "kim loại",
  },
  {
    symbol: "Mg",
    name: "magie",
    z: 12,
    mass: 24,
    group: 2,
    period: 3,
    kind: "kim loại",
  },
  {
    symbol: "Al",
    name: "nhôm",
    z: 13,
    mass: 27,
    group: 13,
    period: 3,
    kind: "kim loại",
  },
  {
    symbol: "Si",
    name: "silic",
    z: 14,
    mass: 28,
    group: 14,
    period: 3,
    kind: "á kim",
  },
  {
    symbol: "P",
    name: "photpho",
    z: 15,
    mass: 31,
    group: 15,
    period: 3,
    kind: "phi kim",
  },
  {
    symbol: "S",
    name: "lưu huỳnh",
    z: 16,
    mass: 32,
    group: 16,
    period: 3,
    kind: "phi kim",
  },
  {
    symbol: "Cl",
    name: "clo",
    z: 17,
    mass: 35.5,
    group: 17,
    period: 3,
    kind: "phi kim",
  },
  {
    symbol: "Ar",
    name: "argon",
    z: 18,
    mass: 40,
    group: 18,
    period: 3,
    kind: "khí hiếm",
  },
  {
    symbol: "K",
    name: "kali",
    z: 19,
    mass: 39,
    group: 1,
    period: 4,
    kind: "kim loại",
  },
  {
    symbol: "Ca",
    name: "canxi",
    z: 20,
    mass: 40,
    group: 2,
    period: 4,
    kind: "kim loại",
  },
  {
    symbol: "Fe",
    name: "sắt",
    z: 26,
    mass: 56,
    group: 8,
    period: 4,
    kind: "kim loại",
  },
  {
    symbol: "Cu",
    name: "đồng",
    z: 29,
    mass: 64,
    group: 11,
    period: 4,
    kind: "kim loại",
  },
  {
    symbol: "Zn",
    name: "kẽm",
    z: 30,
    mass: 65,
    group: 12,
    period: 4,
    kind: "kim loại",
  },
  {
    symbol: "Ag",
    name: "bạc",
    z: 47,
    mass: 108,
    group: 11,
    period: 5,
    kind: "kim loại",
  },
  {
    symbol: "Ba",
    name: "bari",
    z: 56,
    mass: 137,
    group: 2,
    period: 6,
    kind: "kim loại",
  },
];

function generateAtomicQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (const element of elements) {
    const defaultNeutrons =
      Math.round(element.mass) - element.z;

    for (
      let neutrons = Math.max(
        1,
        defaultNeutrons - 3,
      );
      neutrons <= defaultNeutrons + 3;
      neutrons++
    ) {
      index++;

      questions.push(
        createQuestion({
          id: `chem-atomic-z-${element.symbol}-${neutrons}`,
          topic: "atomic-periodic-table",
          difficulty: difficulty(index),
          question:
            `Nguyên tử ${element.symbol} có ` +
            `${element.z} proton. ` +
            `Số hiệu nguyên tử bằng bao nhiêu?`,
          correctAnswer: element.z,
          distractors: [
            element.z + 1,
            Math.max(0, element.z - 1),
            element.z + neutrons,
          ],
          explanation:
            `Số hiệu nguyên tử Z bằng số proton, ` +
            `nên Z = ${element.z}.`,
        }),
      );

      questions.push(
        createQuestion({
          id:
            `chem-atomic-mass-` +
            `${element.symbol}-${neutrons}`,
          topic: "atomic-periodic-table",
          difficulty: difficulty(index + 1),
          question:
            `Nguyên tử ${element.symbol} có ` +
            `${element.z} proton và ${neutrons} neutron. ` +
            `Số khối bằng bao nhiêu?`,
          correctAnswer:
            element.z + neutrons,
          distractors: [
            neutrons,
            element.z,
            element.z + neutrons + 1,
          ],
          explanation:
            `A = p + n = ${element.z} + ` +
            `${neutrons} = ` +
            `${element.z + neutrons}.`,
        }),
      );

      questions.push(
        createQuestion({
          id:
            `chem-atomic-electron-` +
            `${element.symbol}-${neutrons}`,
          topic: "atomic-periodic-table",
          difficulty: difficulty(index + 2),
          question:
            `Nguyên tử trung hòa ${element.symbol} ` +
            `có ${element.z} proton. ` +
            `Nó có bao nhiêu electron?`,
          correctAnswer: element.z,
          distractors: [
            element.z + 1,
            Math.max(0, element.z - 1),
            neutrons,
          ],
          explanation:
            `Nguyên tử trung hòa có số electron ` +
            `bằng số proton, nên có ` +
            `${element.z} electron.`,
        }),
      );
    }

    const otherSymbols = elements
      .filter(
        item =>
          item.symbol !== element.symbol,
      )
      .slice(
        hash(element.symbol) %
          (elements.length - 4),
      )
      .slice(0, 3)
      .map(item => item.symbol);

    questions.push(
      createQuestion({
        id:
          `chem-element-symbol-` +
          `${element.symbol}`,
        topic: "atomic-periodic-table",
        difficulty: difficulty(index++),
        question:
          `Ký hiệu hóa học của nguyên tố ` +
          `${element.name} là gì?`,
        correctAnswer: element.symbol,
        distractors: otherSymbols,
        explanation:
          `${element.symbol} là ký hiệu ` +
          `hóa học của ${element.name}.`,
      }),
    );

    questions.push(
      createQuestion({
        id:
          `chem-element-group-` +
          `${element.symbol}`,
        topic: "atomic-periodic-table",
        difficulty: difficulty(index++),
        question:
          `${element.symbol} thuộc nhóm nào ` +
          `trong bảng tuần hoàn hiện đại?`,
        correctAnswer: `Nhóm ${element.group}`,
        distractors: Array.from(
          { length: 18 },
          (_, i) => `Nhóm ${i + 1}`,
        )
          .filter(
            value =>
              value !== `Nhóm ${element.group}`,
          )
          .sort(
            (a, b) =>
              hash(element.symbol + a) -
              hash(element.symbol + b),
          )
          .slice(0, 3),
        explanation:
          `${element.symbol} thuộc nhóm ` +
          `${element.group}.`,
      }),
    );

    questions.push(
      createQuestion({
        id:
          `chem-element-period-` +
          `${element.symbol}`,
        topic: "atomic-periodic-table",
        difficulty: difficulty(index++),
        question:
          `${element.symbol} nằm ở chu kỳ nào?`,
        correctAnswer: `Chu kỳ ${element.period}`,
        distractors: Array.from(
          { length: 7 },
          (_, i) => `Chu kỳ ${i + 1}`,
        )
          .filter(
            value =>
              value !== `Chu kỳ ${element.period}`,
          )
          .sort(
            (a, b) =>
              hash(element.symbol + a) -
              hash(element.symbol + b),
          )
          .slice(0, 3),
        explanation:
          `${element.symbol} nằm ở chu kỳ ` +
          `${element.period}.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   HỢP CHẤT
========================================================= */

type Compound = {
  formula: string;
  name: string;
  molarMass: number;
  type:
    | "đơn chất"
    | "oxit"
    | "axit"
    | "bazơ"
    | "muối"
    | "hợp chất";
};

const compounds: Compound[] = [
  {
    formula: "H₂",
    name: "khí hiđro",
    molarMass: 2,
    type: "đơn chất",
  },
  {
    formula: "O₂",
    name: "khí oxi",
    molarMass: 32,
    type: "đơn chất",
  },
  {
    formula: "N₂",
    name: "khí nitơ",
    molarMass: 28,
    type: "đơn chất",
  },
  {
    formula: "Cl₂",
    name: "khí clo",
    molarMass: 71,
    type: "đơn chất",
  },
  {
    formula: "H₂O",
    name: "nước",
    molarMass: 18,
    type: "hợp chất",
  },
  {
    formula: "CO₂",
    name: "cacbon đioxit",
    molarMass: 44,
    type: "oxit",
  },
  {
    formula: "CO",
    name: "cacbon monoxit",
    molarMass: 28,
    type: "oxit",
  },
  {
    formula: "SO₂",
    name: "lưu huỳnh đioxit",
    molarMass: 64,
    type: "oxit",
  },
  {
    formula: "SO₃",
    name: "lưu huỳnh trioxit",
    molarMass: 80,
    type: "oxit",
  },
  {
    formula: "CaO",
    name: "canxi oxit",
    molarMass: 56,
    type: "oxit",
  },
  {
    formula: "MgO",
    name: "magie oxit",
    molarMass: 40,
    type: "oxit",
  },
  {
    formula: "Al₂O₃",
    name: "nhôm oxit",
    molarMass: 102,
    type: "oxit",
  },
  {
    formula: "Fe₂O₃",
    name: "sắt(III) oxit",
    molarMass: 160,
    type: "oxit",
  },
  {
    formula: "HCl",
    name: "axit clohiđric",
    molarMass: 36.5,
    type: "axit",
  },
  {
    formula: "H₂SO₄",
    name: "axit sulfuric",
    molarMass: 98,
    type: "axit",
  },
  {
    formula: "HNO₃",
    name: "axit nitric",
    molarMass: 63,
    type: "axit",
  },
  {
    formula: "NaOH",
    name: "natri hiđroxit",
    molarMass: 40,
    type: "bazơ",
  },
  {
    formula: "KOH",
    name: "kali hiđroxit",
    molarMass: 56,
    type: "bazơ",
  },
  {
    formula: "Ca(OH)₂",
    name: "canxi hiđroxit",
    molarMass: 74,
    type: "bazơ",
  },
  {
    formula: "NaCl",
    name: "natri clorua",
    molarMass: 58.5,
    type: "muối",
  },
  {
    formula: "KCl",
    name: "kali clorua",
    molarMass: 74.5,
    type: "muối",
  },
  {
    formula: "CaCO₃",
    name: "canxi cacbonat",
    molarMass: 100,
    type: "muối",
  },
  {
    formula: "Na₂CO₃",
    name: "natri cacbonat",
    molarMass: 106,
    type: "muối",
  },
  {
    formula: "CuSO₄",
    name: "đồng(II) sunfat",
    molarMass: 160,
    type: "muối",
  },
  {
    formula: "AgNO₃",
    name: "bạc nitrat",
    molarMass: 170,
    type: "muối",
  },
];

function compoundDistractors(
  compound: Compound,
  field: "formula" | "name",
) {
  const pool = compounds.filter(
    item =>
      item.formula !== compound.formula,
  );

  const start =
    hash(compound.formula + field) %
    (pool.length - 3);

  return pool
    .slice(start, start + 3)
    .map(item => item[field]);
}

function generateElementCompoundQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  const elementPool = elements;

  const compoundTypes = [
    "đơn chất",
    "oxit",
    "axit",
    "bazơ",
    "muối",
    "hợp chất",
  ];

  function shuffledValues(
    values: string[],
    seed: string,
  ) {
    return [...values].sort(
      (a, b) =>
        hash(seed + a) -
        hash(seed + b),
    );
  }

  function otherCompoundValues(
    compound: Compound,
    field: "formula" | "name",
    seed: string,
  ) {
    return shuffledValues(
      compounds
        .filter(
          item =>
            item.formula !==
            compound.formula,
        )
        .map(item => item[field]),
      seed,
    ).slice(0, 3);
  }

  function otherElementValues(
    element: Element,
    field: "symbol" | "name",
    seed: string,
  ) {
    return shuffledValues(
      elementPool
        .filter(
          item =>
            item.symbol !==
            element.symbol,
        )
        .map(item => item[field]),
      seed,
    ).slice(0, 3);
  }

  /* =====================================================
     1. TÊN HỢP CHẤT
  ===================================================== */

  for (const compound of compounds) {
    questions.push(
      createQuestion({
        id:
          `chem-compound-name-` +
          `${compound.formula}`,
        topic: "elements-compounds",
        questionType:
          "compound-name",
        difficulty:
          difficulty(index++),
        question:
          `${compound.formula} có tên ` +
          `nào phù hợp sau đây?`,
        correctAnswer:
          compound.name,
        distractors:
          otherCompoundValues(
            compound,
            "name",
            `name-${compound.formula}`,
          ),
        explanation:
          `${compound.formula} là ` +
          `${compound.name}.`,
      }),
    );
  }

  /* =====================================================
     2. CÔNG THỨC HÓA HỌC
  ===================================================== */

  for (const compound of compounds) {
    questions.push(
      createQuestion({
        id:
          `chem-compound-formula-` +
          `${compound.formula}`,
        topic: "elements-compounds",
        questionType:
          "compound-formula",
        difficulty:
          difficulty(index++),
        question:
          `Công thức hóa học của ` +
          `${compound.name} là gì?`,
        correctAnswer:
          compound.formula,
        distractors:
          otherCompoundValues(
            compound,
            "formula",
            `formula-${compound.formula}`,
          ),
        explanation:
          `Công thức của ` +
          `${compound.name} là ` +
          `${compound.formula}.`,
      }),
    );
  }

  /* =====================================================
     3. KHỐI LƯỢNG MOL
  ===================================================== */

  for (const compound of compounds) {
    questions.push(
      createQuestion({
        id:
          `chem-compound-molar-` +
          `${compound.formula}`,
        topic: "elements-compounds",
        questionType:
          "compound-molar-mass",
        difficulty:
          difficulty(index++),
        question:
          `Khối lượng mol gần đúng của ` +
          `${compound.formula} là bao nhiêu?`,
        correctAnswer:
          `${compound.molarMass} g/mol`,
        distractors: [
          `${compound.molarMass + 2} g/mol`,
          `${Math.max(
            1,
            compound.molarMass - 2,
          )} g/mol`,
          `${compound.molarMass + 10} g/mol`,
        ],
        explanation:
          `Khối lượng mol của ` +
          `${compound.formula} xấp xỉ ` +
          `${compound.molarMass} g/mol.`,
      }),
    );
  }

  /* =====================================================
     4. PHÂN LOẠI HỢP CHẤT
  ===================================================== */

  for (const compound of compounds) {
    questions.push(
      createQuestion({
        id:
          `chem-compound-type-` +
          `${compound.formula}`,
        topic: "elements-compounds",
        questionType:
          "compound-classification",
        difficulty:
          difficulty(index++),
        question:
          `${compound.formula} được ` +
          `xếp vào loại chất nào?`,
        correctAnswer:
          compound.type,
        distractors:
          shuffledValues(
            compoundTypes.filter(
              value =>
                value !==
                compound.type,
            ),
            `type-${compound.formula}`,
          ).slice(0, 3),
        explanation:
          `${compound.formula} ` +
          `(${compound.name}) được ` +
          `xếp vào loại ${compound.type}.`,
      }),
    );
  }

  /* =====================================================
     5. NHẬN BIẾT TÊN NGUYÊN TỐ
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-elements-name-` +
          `${element.symbol}`,
        topic: "elements-compounds",
        questionType:
          "element-name",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tố có ký hiệu ` +
          `${element.symbol} có tên là gì?`,
        correctAnswer:
          element.name,
        distractors:
          otherElementValues(
            element,
            "name",
            `element-name-${element.symbol}`,
          ),
        explanation:
          `${element.symbol} là ký hiệu ` +
          `hóa học của nguyên tố ` +
          `${element.name}.`,
      }),
    );
  }

  /* =====================================================
     6. NHẬN BIẾT KÝ HIỆU NGUYÊN TỐ
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-elements-symbol-` +
          `${element.symbol}`,
        topic: "elements-compounds",
        questionType:
          "element-symbol",
        difficulty:
          difficulty(index++),
        question:
          `Ký hiệu hóa học của nguyên tố ` +
          `${element.name} là gì?`,
        correctAnswer:
          element.symbol,
        distractors:
          otherElementValues(
            element,
            "symbol",
            `element-symbol-${element.symbol}`,
          ),
        explanation:
          `${element.name} có ký hiệu ` +
          `${element.symbol}.`,
      }),
    );
  }

  /* =====================================================
     7. SỐ HIỆU NGUYÊN TỬ
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-elements-z-` +
          `${element.symbol}`,
        topic: "elements-compounds",
        questionType:
          "element-atomic-number",
        difficulty:
          difficulty(index++),
        question:
          `Số hiệu nguyên tử của ` +
          `${element.symbol} là bao nhiêu?`,
        correctAnswer:
          element.z,
        distractors: [
          element.z + 1,
          Math.max(
            0,
            element.z - 1,
          ),
          element.z + 2,
        ],
        explanation:
          `${element.symbol} có số ` +
          `hiệu nguyên tử Z = ` +
          `${element.z}.`,
      }),
    );
  }

  /* =====================================================
     8. SỐ PROTON
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-elements-proton-` +
          `${element.symbol}`,
        topic: "elements-compounds",
        questionType:
          "element-proton",
        difficulty:
          difficulty(index++),
        question:
          `Một nguyên tử ${element.symbol} ` +
          `có số hiệu nguyên tử ` +
          `${element.z}. Nó có bao nhiêu proton?`,
        correctAnswer:
          element.z,
        distractors: [
          element.z + 1,
          Math.max(
            0,
            element.z - 1,
          ),
          Math.round(element.mass),
        ],
        explanation:
          `Số proton bằng số hiệu ` +
          `nguyên tử Z, nên nguyên tử ` +
          `${element.symbol} có ` +
          `${element.z} proton.`,
      }),
    );
  }

  /* =====================================================
     9. SỐ ELECTRON NGUYÊN TỬ TRUNG HÒA
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-elements-electron-` +
          `${element.symbol}`,
        topic: "elements-compounds",
        questionType:
          "element-electron",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tử trung hòa ` +
          `${element.symbol} có ` +
          `${element.z} proton. ` +
          `Số electron là bao nhiêu?`,
        correctAnswer:
          element.z,
        distractors: [
          element.z + 1,
          Math.max(
            0,
            element.z - 1,
          ),
          Math.round(element.mass),
        ],
        explanation:
          `Nguyên tử trung hòa có số ` +
          `electron bằng số proton, ` +
          `nên có ${element.z} electron.`,
      }),
    );
  }

  /* =====================================================
     10. PHÂN LOẠI NGUYÊN TỐ
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-elements-kind-` +
          `${element.symbol}`,
        topic: "elements-compounds",
        questionType:
          "element-classification",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tố ${element.symbol} ` +
          `được xếp vào nhóm nào sau đây?`,
        correctAnswer:
          element.kind,
        distractors: [
          "kim loại",
          "phi kim",
          "khí hiếm",
          "á kim",
        ]
          .filter(
            value =>
              value !== element.kind,
          )
          .slice(0, 3),
        explanation:
          `${element.symbol} ` +
          `(${element.name}) được xếp ` +
          `vào nhóm ${element.kind}.`,
      }),
    );
  }

  /* =====================================================
     11. NGUYÊN TỐ THEO SỐ PROTON
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-elements-from-proton-` +
          `${element.symbol}`,
        topic: "elements-compounds",
        questionType:
          "identify-element-from-proton",
        difficulty:
          difficulty(index++),
        question:
          `Một nguyên tử có ` +
          `${element.z} proton. ` +
          `Đó là nguyên tố nào?`,
        correctAnswer:
          element.symbol,
        distractors:
          otherElementValues(
            element,
            "symbol",
            `proton-symbol-${element.symbol}`,
          ),
        explanation:
          `Số proton quyết định nguyên tố. ` +
          `Z = ${element.z} tương ứng ` +
          `với ${element.symbol}.`,
      }),
    );
  }

  /* =====================================================
     12. NGUYÊN TỐ THEO TÊN + Z
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-elements-name-z-` +
          `${element.symbol}`,
        topic: "elements-compounds",
        questionType:
          "element-name-atomic-number",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tố ${element.name} ` +
          `có số hiệu nguyên tử nào?`,
        correctAnswer:
          element.z,
        distractors: [
          element.z + 1,
          Math.max(
            0,
            element.z - 1,
          ),
          element.z + 3,
        ],
        explanation:
          `${element.name} ` +
          `(${element.symbol}) có ` +
          `Z = ${element.z}.`,
      }),
    );
  }

  /* =====================================================
     13. SO SÁNH SỐ HIỆU NGUYÊN TỬ
     25 nguyên tố -> 300 cặp
  ===================================================== */

  for (
    let first = 0;
    first < elementPool.length;
    first++
  ) {
    for (
      let second = first + 1;
      second < elementPool.length;
      second++
    ) {
      const a = elementPool[first];
      const b = elementPool[second];

      const larger =
        a.z > b.z ? a : b;

      const smaller =
        a.z < b.z ? a : b;

      questions.push(
        createQuestion({
          id:
            `chem-elements-compare-z-` +
            `${a.symbol}-${b.symbol}`,
          topic: "elements-compounds",
          questionType:
            "compare-atomic-number",
          difficulty:
            difficulty(index++),
          question:
            `Giữa ${a.symbol} và ` +
            `${b.symbol}, nguyên tố nào ` +
            `có số hiệu nguyên tử lớn hơn?`,
          correctAnswer:
            larger.symbol,
          distractors: [
            smaller.symbol,
            "Hai nguyên tố có cùng Z",
            "Không thể xác định",
          ],
          explanation:
            `${a.symbol} có Z = ${a.z}, ` +
            `${b.symbol} có Z = ${b.z}. ` +
            `Vì ${larger.z} > ` +
            `${smaller.z}, đáp án là ` +
            `${larger.symbol}.`,
        }),
      );
    }
  }

  /* =====================================================
     14. SO SÁNH KHỐI LƯỢNG MOL
     Mỗi cặp compound tạo một câu.
  ===================================================== */

  for (
    let first = 0;
    first < compounds.length;
    first++
  ) {
    for (
      let second = first + 1;
      second < compounds.length;
      second++
    ) {
      const a = compounds[first];
      const b = compounds[second];

      if (
        a.molarMass ===
        b.molarMass
      ) {
        questions.push(
          createQuestion({
            id:
              `chem-compound-compare-molar-` +
              `${a.formula}-${b.formula}`,
            topic:
              "elements-compounds",
            questionType:
              "compare-molar-mass",
            difficulty:
              difficulty(index++),
            question:
              `So sánh khối lượng mol ` +
              `của ${a.formula} và ` +
              `${b.formula}.`,
            correctAnswer:
              "Hai chất có khối lượng mol bằng nhau",
            distractors: [
              `${a.formula} lớn hơn`,
              `${b.formula} lớn hơn`,
              "Không thể so sánh",
            ],
            explanation:
              `${a.formula} có M = ` +
              `${a.molarMass} g/mol và ` +
              `${b.formula} có M = ` +
              `${b.molarMass} g/mol, ` +
              `nên hai giá trị bằng nhau.`,
          }),
        );

        continue;
      }

      const heavier =
        a.molarMass >
        b.molarMass
          ? a
          : b;

      const lighter =
        a.molarMass <
        b.molarMass
          ? a
          : b;

      questions.push(
        createQuestion({
          id:
            `chem-compound-compare-molar-` +
            `${a.formula}-${b.formula}`,
          topic:
            "elements-compounds",
          questionType:
            "compare-molar-mass",
          difficulty:
            difficulty(index++),
          question:
            `Giữa ${a.formula} và ` +
            `${b.formula}, chất nào có ` +
            `khối lượng mol lớn hơn?`,
          correctAnswer:
            heavier.formula,
          distractors: [
            lighter.formula,
            "Hai chất có khối lượng mol bằng nhau",
            "Không thể xác định",
          ],
          explanation:
            `${a.formula} có M = ` +
            `${a.molarMass} g/mol, ` +
            `${b.formula} có M = ` +
            `${b.molarMass} g/mol. ` +
            `Vì vậy ${heavier.formula} ` +
            `có khối lượng mol lớn hơn.`,
        }),
      );
    }
  }

  /* =====================================================
     15. TÍNH KHỐI LƯỢNG TỪ SỐ MOL
     25 chất × 8 mức = 200 câu
  ===================================================== */

  const moleAmounts = [
    0.1,
    0.2,
    0.25,
    0.5,
    1,
    1.5,
    2,
    2.5,
  ];

  for (const compound of compounds) {
    for (const amount of moleAmounts) {
      const mass = Number(
        (
          compound.molarMass *
          amount
        ).toFixed(3),
      );

      questions.push(
        createQuestion({
          id:
            `chem-elements-compounds-mass-` +
            `${compound.formula}-` +
            `${String(amount).replace(
              ".",
              "_",
            )}`,
          topic:
            "elements-compounds",
          questionType:
            "compound-basic-mass",
          difficulty:
            difficulty(index++),
          question:
            `${amount} mol ` +
            `${compound.formula} có ` +
            `khối lượng bao nhiêu? ` +
            `Biết M = ` +
            `${compound.molarMass} g/mol.`,
          correctAnswer:
            `${mass} g`,
          distractors: [
            `${Number(
              (
                mass +
                compound.molarMass
              ).toFixed(3),
            )} g`,
            `${Number(
              (
                mass * 2
              ).toFixed(3),
            )} g`,
            `${Number(
              Math.max(
                0.01,
                mass / 2,
              ).toFixed(3),
            )} g`,
          ],
          explanation:
            `m = n × M = ` +
            `${amount} × ` +
            `${compound.molarMass} = ` +
            `${mass} g.`,
        }),
      );
    }
  }

  /* =====================================================
     16. TÍNH SỐ MOL TỪ KHỐI LƯỢNG
     25 chất × 6 mức = 150 câu
  ===================================================== */

  const amountFactors = [
    0.25,
    0.5,
    1,
    1.5,
    2,
    3,
  ];

  for (const compound of compounds) {
    for (const amount of amountFactors) {
      const mass = Number(
        (
          compound.molarMass *
          amount
        ).toFixed(3),
      );

      questions.push(
        createQuestion({
          id:
            `chem-elements-compounds-moles-` +
            `${compound.formula}-` +
            `${String(amount).replace(
              ".",
              "_",
            )}`,
          topic:
            "elements-compounds",
          questionType:
            "compound-basic-moles",
          difficulty:
            difficulty(index++),
          question:
            `${mass} g ` +
            `${compound.formula} tương ứng ` +
            `bao nhiêu mol? Biết ` +
            `M = ${compound.molarMass} g/mol.`,
          correctAnswer:
            `${amount} mol`,
          distractors: [
            `${Number(
              (amount * 2).toFixed(2),
            )} mol`,
            `${Number(
              Math.max(
                0.01,
                amount / 2,
              ).toFixed(2),
            )} mol`,
            `${Number(
              (amount + 1).toFixed(2),
            )} mol`,
          ],
          explanation:
            `n = m/M = ${mass}/` +
            `${compound.molarMass} = ` +
            `${amount} mol.`,
        }),
      );
    }
  }

  /* =====================================================
     17. NHẬN BIẾT ĐƠN CHẤT / HỢP CHẤT
  ===================================================== */

  for (const compound of compounds) {
    const classification =
      compound.type === "đơn chất"
        ? "đơn chất"
        : "hợp chất";

    questions.push(
      createQuestion({
        id:
          `chem-compound-simple-or-compound-` +
          `${compound.formula}`,
        topic:
          "elements-compounds",
        questionType:
          "simple-compound-classification",
        difficulty:
          difficulty(index++),
        question:
          `${compound.formula} được ` +
          `phân loại là đơn chất hay ` +
          `hợp chất?`,
        correctAnswer:
          classification,
        distractors: [
          classification === "đơn chất"
            ? "hợp chất"
            : "đơn chất",
          "hỗn hợp",
          "dung dịch",
        ],
        explanation:
          compound.type === "đơn chất"
            ? `${compound.formula} chỉ gồm ` +
              `một nguyên tố hóa học nên ` +
              `được xếp là đơn chất.`
            : `${compound.formula} được tạo ` +
              `từ các nguyên tố hóa học ` +
              `khác nhau nên được xếp ` +
              `là hợp chất.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   HÓA TRỊ VÀ CÔNG THỨC
========================================================= */

type Ion = {
  formula: string;
  charge: number;
  name: string;
};

const cations: Ion[] = [
  {
    formula: "Na",
    charge: 1,
    name: "natri",
  },
  {
    formula: "K",
    charge: 1,
    name: "kali",
  },
  {
    formula: "Ag",
    charge: 1,
    name: "bạc",
  },
  {
    formula: "Mg",
    charge: 2,
    name: "magie",
  },
  {
    formula: "Ca",
    charge: 2,
    name: "canxi",
  },
  {
    formula: "Ba",
    charge: 2,
    name: "bari",
  },
  {
    formula: "Zn",
    charge: 2,
    name: "kẽm",
  },
  {
    formula: "Cu",
    charge: 2,
    name: "đồng(II)",
  },
  {
    formula: "Fe",
    charge: 2,
    name: "sắt(II)",
  },
  {
    formula: "Al",
    charge: 3,
    name: "nhôm",
  },
];

const anions: Ion[] = [
  {
    formula: "Cl",
    charge: 1,
    name: "clorua",
  },
  {
    formula: "NO₃",
    charge: 1,
    name: "nitrat",
  },
  {
    formula: "OH",
    charge: 1,
    name: "hiđroxit",
  },
  {
    formula: "O",
    charge: 2,
    name: "oxit",
  },
  {
    formula: "SO₄",
    charge: 2,
    name: "sunfat",
  },
  {
    formula: "CO₃",
    charge: 2,
    name: "cacbonat",
  },
];

function gcd(
  a: number,
  b: number,
): number {
  return b === 0
    ? Math.abs(a)
    : gcd(b, a % b);
}

function subscript(n: number) {
  if (n === 1) return "";

  return String(n).replace(
    /[0-9]/g,
    digit =>
      "₀₁₂₃₄₅₆₇₈₉"[Number(digit)],
  );
}

function needsParentheses(
  formula: string,
  count: number,
) {
  if (count <= 1) return false;

  const polyatomicIons = [
    "NO₃",
    "OH",
    "SO₄",
    "CO₃",
  ];

  return polyatomicIons.includes(formula);
}

function ionicFormula(
  cation: Ion,
  anion: Ion,
) {
  const divisor = gcd(
    cation.charge,
    anion.charge,
  );

  const cationCount =
    anion.charge / divisor;

  const anionCount =
    cation.charge / divisor;

  const cationText =
    needsParentheses(
      cation.formula,
      cationCount,
    )
      ? `(${cation.formula})${subscript(
          cationCount,
        )}`
      : `${cation.formula}${subscript(
          cationCount,
        )}`;

  const anionText =
    needsParentheses(
      anion.formula,
      anionCount,
    )
      ? `(${anion.formula})${subscript(
          anionCount,
        )}`
      : `${anion.formula}${subscript(
          anionCount,
        )}`;

  return cationText + anionText;
}

function generateFormulaValencyQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (const cation of cations) {
    for (const anion of anions) {
      const formula =
        ionicFormula(cation, anion);

      const divisor = gcd(
        cation.charge,
        anion.charge,
      );

      const cationCount =
        anion.charge / divisor;

      const anionCount =
        cation.charge / divisor;

      // CÂU 1
      questions.push(
        createQuestion({
          id:
            `chem-formula-ionic-` +
            `${cation.formula}-` +
            `${cation.charge}-` +
            `${anion.formula}`,
          topic: "formula-valency",
          difficulty: difficulty(index++),
          question:
            `${cation.name} hóa trị ` +
            `${cation.charge} kết hợp với ` +
            `${anion.name} hóa trị ` +
            `${anion.charge}. ` +
            `Công thức đúng là gì?`,
          correctAnswer: formula,
          distractors: [
            `${cation.formula}${anion.formula}`,
            `${cation.formula}₂${anion.formula}`,
            `${cation.formula}${anion.formula}₂`,
            `${cation.formula}₂${anion.formula}₃`,
          ],
          explanation:
            `Chọn chỉ số sao cho tổng ` +
            `điện tích dương bằng tổng ` +
            `điện tích âm. Công thức ` +
            `thu được là ${formula}.`,
        }),
      );

      // CÂU 2
      questions.push(
        createQuestion({
          id:
            `chem-formula-ratio-` +
            `${cation.formula}-` +
            `${anion.formula}`,
          topic: "formula-valency",
          difficulty: difficulty(index++),
          question:
            `Trong hợp chất ${formula}, ` +
            `tỉ lệ số ion ${cation.name} ` +
            `và ${anion.name} là bao nhiêu?`,
          correctAnswer:
            `${cationCount}:${anionCount}`,
          distractors: [
            "1:1",
            "1:2",
            "2:1",
            "2:3",
            "3:2",
            "1:3",
            "3:1",
          ]
            .filter(
              value =>
                value !==
                `${cationCount}:${anionCount}`,
            )
            .slice(0, 3),
          explanation:
            `Từ công thức ${formula}, ` +
            `tỉ lệ là ` +
            `${cationCount}:${anionCount}.`,
        }),
      );
    }
  }

  return questions;
}

/* =========================================================
   PHẢN ỨNG HÓA HỌC
========================================================= */

type Reaction = {
  key: string;
  equation: string;
  reactants: string[];
  products: string[];
  coefficients: number[];
  type: string;
};

const reactions: Reaction[] = [
  {
    key: "h2-o2",
    equation:
      "2H₂ + O₂ → 2H₂O",
    reactants: ["H₂", "O₂"],
    products: ["H₂O"],
    coefficients: [2, 1, 2],
    type: "hóa hợp",
  },
  {
    key: "mg-o2",
    equation:
      "2Mg + O₂ → 2MgO",
    reactants: ["Mg", "O₂"],
    products: ["MgO"],
    coefficients: [2, 1, 2],
    type: "hóa hợp",
  },
  {
    key: "al-o2",
    equation:
      "4Al + 3O₂ → 2Al₂O₃",
    reactants: ["Al", "O₂"],
    products: ["Al₂O₃"],
    coefficients: [4, 3, 2],
    type: "hóa hợp",
  },
  {
    key: "c-o2",
    equation:
      "C + O₂ → CO₂",
    reactants: ["C", "O₂"],
    products: ["CO₂"],
    coefficients: [1, 1, 1],
    type: "cháy",
  },
  {
    key: "ch4-o2",
    equation:
      "CH₄ + 2O₂ → CO₂ + 2H₂O",
    reactants: ["CH₄", "O₂"],
    products: ["CO₂", "H₂O"],
    coefficients: [1, 2, 1, 2],
    type: "cháy",
  },
  {
    key: "caco3",
    equation:
      "CaCO₃ → CaO + CO₂",
    reactants: ["CaCO₃"],
    products: ["CaO", "CO₂"],
    coefficients: [1, 1, 1],
    type: "phân hủy",
  },
  {
    key: "kclo3",
    equation:
      "2KClO₃ → 2KCl + 3O₂",
    reactants: ["KClO₃"],
    products: ["KCl", "O₂"],
    coefficients: [2, 2, 3],
    type: "phân hủy",
  },
  {
    key: "zn-hcl",
    equation:
      "Zn + 2HCl → ZnCl₂ + H₂",
    reactants: ["Zn", "HCl"],
    products: ["ZnCl₂", "H₂"],
    coefficients: [1, 2, 1, 1],
    type: "thế",
  },
  {
    key: "fe-hcl",
    equation:
      "Fe + 2HCl → FeCl₂ + H₂",
    reactants: ["Fe", "HCl"],
    products: ["FeCl₂", "H₂"],
    coefficients: [1, 2, 1, 1],
    type: "thế",
  },
  {
    key: "zn-cuso4",
    equation:
      "Zn + CuSO₄ → ZnSO₄ + Cu",
    reactants: ["Zn", "CuSO₄"],
    products: ["ZnSO₄", "Cu"],
    coefficients: [1, 1, 1, 1],
    type: "thế",
  },
  {
    key: "hcl-naoh",
    equation:
      "HCl + NaOH → NaCl + H₂O",
    reactants: ["HCl", "NaOH"],
    products: ["NaCl", "H₂O"],
    coefficients: [1, 1, 1, 1],
    type: "trung hòa",
  },
  {
    key: "h2so4-naoh",
    equation:
      "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O",
    reactants: ["H₂SO₄", "NaOH"],
    products: ["Na₂SO₄", "H₂O"],
    coefficients: [1, 2, 1, 2],
    type: "trung hòa",
  },
  {
    key: "agno3-nacl",
    equation:
      "AgNO₃ + NaCl → AgCl↓ + NaNO₃",
    reactants: ["AgNO₃", "NaCl"],
    products: ["AgCl", "NaNO₃"],
    coefficients: [1, 1, 1, 1],
    type: "trao đổi",
  },
  {
    key: "cao-h2o",
    equation:
      "CaO + H₂O → Ca(OH)₂",
    reactants: ["CaO", "H₂O"],
    products: ["Ca(OH)₂"],
    coefficients: [1, 1, 1],
    type: "hóa hợp",
  },
];

function generateReactionQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  const reactionTypes = [
    "hóa hợp",
    "phân hủy",
    "thế",
    "trao đổi",
    "cháy",
    "trung hòa",
  ];

  for (const reaction of reactions) {
    questions.push(
      createQuestion({
        id:
          `chem-reaction-type-` +
          `${reaction.key}`,
        topic: "reactions-equations",
        difficulty: difficulty(index++),
        question:
          `Phản ứng ${reaction.equation} ` +
          `thuộc loại nào?`,
        correctAnswer: reaction.type,
        distractors: reactionTypes
          .filter(
            type =>
              type !== reaction.type,
          )
          .slice(0, 3),
        explanation:
          `Phản ứng trên thuộc loại ` +
          `${reaction.type}.`,
      }),
    );

    questions.push(
      createQuestion({
        id:
          `chem-reaction-product-` +
          `${reaction.key}`,
        topic: "reactions-equations",
        difficulty: difficulty(index++),
        question:
          `Trong phản ứng ` +
          `${reaction.equation}, ` +
          `chất nào là một sản phẩm?`,
        correctAnswer:
          reaction.products[0],
        distractors: [
          ...reaction.reactants,
          "NaOH",
          "O₂",
          "HCl",
        ]
          .filter(
            item =>
              !reaction.products.includes(
                item,
              ),
          )
          .slice(0, 3),
        explanation:
          `Sản phẩm nằm bên phải ` +
          `mũi tên. Phản ứng tạo ` +
          `${reaction.products.join(", ")}.`,
      }),
    );

    const coefficientSum =
      reaction.coefficients.reduce(
        (total, value) =>
          total + value,
        0,
      );

    questions.push(
      createQuestion({
        id:
          `chem-reaction-coeff-` +
          `${reaction.key}`,
        topic: "reactions-equations",
        difficulty: difficulty(index++),
        question:
          `Trong phương trình đã cân bằng ` +
          `${reaction.equation}, tổng các ` +
          `hệ số nguyên tối giản bằng bao nhiêu?`,
        correctAnswer: coefficientSum,
        distractors: [
          coefficientSum + 1,
          Math.max(
            1,
            coefficientSum - 1,
          ),
          coefficientSum + 2,
        ],
        explanation:
          `Cộng các hệ số ` +
          `${reaction.coefficients.join(
            " + ",
          )} = ${coefficientSum}.`,
      }),
    );

    for (
      let scale = 1;
      scale <= 40;
      scale++
    ) {
      const firstAmount =
        reaction.coefficients[0] *
        scale;

      const lastAmount =
        reaction.coefficients[
          reaction.coefficients.length - 1
        ] * scale;

      questions.push(
        createQuestion({
          id:
            `chem-reaction-ratio-` +
            `${reaction.key}-${scale}`,
          topic: "reactions-equations",
          difficulty:
            difficulty(index++),
          question:
            `Theo phương trình ` +
            `${reaction.equation}, nếu chất ` +
            `đầu tiên phản ứng theo tỉ lệ ` +
            `${firstAmount} mol thì lượng ` +
            `chất cuối cùng theo đúng tỉ lệ ` +
            `là bao nhiêu mol?`,
          correctAnswer:
            `${lastAmount} mol`,
          distractors: [
            lastAmount + scale,
            Math.max(0, lastAmount - scale),
            lastAmount + scale * 2,
            Math.max(0, lastAmount - scale * 2),
            firstAmount,
            firstAmount + scale,
          ]
            .map(value => `${value} mol`)
            .filter(
              (value, position, array) =>
                value !== `${lastAmount} mol` &&
                array.indexOf(value) === position,
            )
            .slice(0, 3),
          explanation:
            `Tỉ lệ mol bằng tỉ lệ hệ số. ` +
            `Nhân các hệ số với ${scale} ` +
            `cho kết quả ${lastAmount} mol.`,
        }),
      );
    }
  }

  return questions;
}

/* =========================================================
   MOL VÀ TÍNH TOÁN
========================================================= */

function generateMoleQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (const compound of compounds) {
    for (
      let tenths = 1;
      tenths <= 50;
      tenths++
    ) {
      const amount = tenths / 10;

      const mass = Number(
        (
          amount *
          compound.molarMass
        ).toFixed(2),
      );

      questions.push(
        createQuestion({
          id:
            `chem-mole-mass-` +
            `${compound.formula}-` +
            `${tenths}`,
          topic: "mole-calculations",
          difficulty:
            difficulty(index++),
          question:
            `${amount} mol ` +
            `${compound.formula} có ` +
            `khối lượng bao nhiêu?`,
          correctAnswer:
            `${mass} g`,
          distractors: [
            `${Number(
              (
                mass +
                compound.molarMass
              ).toFixed(2),
            )} g`,
            `${Number(
              Math.max(
                0.01,
                mass -
                  compound.molarMass /
                    2,
              ).toFixed(2),
            )} g`,
            `${Number(
              (mass * 2).toFixed(2),
            )} g`,
          ],
          explanation:
            `m = n × M = ${amount} × ` +
            `${compound.molarMass} = ` +
            `${mass} g.`,
        }),
      );

      if (tenths <= 30) {
        questions.push(
          createQuestion({
            id:
              `chem-mole-from-mass-` +
              `${compound.formula}-` +
              `${tenths}`,
            topic: "mole-calculations",
            difficulty:
              difficulty(index++),
            question:
              `${mass} g ` +
              `${compound.formula} ` +
              `tương ứng bao nhiêu mol?`,
            correctAnswer:
              `${amount} mol`,
            distractors: [
              `${Number(
                (amount + 0.5).toFixed(
                  1,
                ),
              )} mol`,
              `${Number(
                (amount + 1).toFixed(
                  1,
                ),
              )} mol`,
              `${Number(
                Math.max(
                  0.1,
                  amount / 2,
                ).toFixed(2),
              )} mol`,
            ],
            explanation:
              `n = m/M = ${mass}/` +
              `${compound.molarMass} = ` +
              `${amount} mol.`,
          }),
        );
      }
    }
  }

  for (
    let tenth = 1;
    tenth <= 100;
    tenth++
  ) {
    const amount = tenth / 10;

    const particles = Number(
      (amount * 6.022).toFixed(4),
    );

    questions.push(
      createQuestion({
        id:
          `chem-mole-particles-${tenth}`,
        topic: "mole-calculations",
        difficulty: difficulty(index++),
        question:
          `${amount} mol hạt chứa xấp xỉ ` +
          `bao nhiêu hạt? Dùng ` +
          `Nₐ = 6,022 × 10²³ mol⁻¹.`,
        correctAnswer:
          `${particles} × 10²³ hạt`,
        distractors: [
          `${Number(
            (
              particles + 6.022
            ).toFixed(4),
          )} × 10²³ hạt`,
          `${Number(
            (particles / 2).toFixed(4),
          )} × 10²³ hạt`,
          `${Number(
            (particles * 2).toFixed(4),
          )} × 10²³ hạt`,
        ],
        explanation:
          `N = n × Nₐ = ${amount} × ` +
          `6,022 × 10²³ ≈ ` +
          `${particles} × 10²³ hạt.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   AXIT - BAZƠ - MUỐI
========================================================= */

const acids = [
  "HCl",
  "H₂SO₄",
  "HNO₃",
];

const bases = [
  "NaOH",
  "KOH",
  "Ca(OH)₂",
];

const salts = [
  "NaCl",
  "KCl",
  "CaCO₃",
  "Na₂CO₃",
  "CuSO₄",
  "AgNO₃",
];

function generateAcidBaseQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  // =====================================================
  // 1. NHẬN BIẾT MÔI TRƯỜNG THEO pH
  // =====================================================

  for (let pH = 0; pH <= 14; pH++) {
    const environment =
      pH < 7
        ? "axit"
        : pH > 7
          ? "bazơ"
          : "trung tính";

    questions.push(
      createQuestion({
        id: `chem-acidbase-ph-class-${pH}`,
        topic: "acids-bases-salts",
        difficulty: difficulty(index++),
        question:
          `Dung dịch có pH = ${pH}. ` +
          `Dung dịch thuộc môi trường nào?`,
        correctAnswer: environment,
        distractors: [
          "axit",
          "bazơ",
          "trung tính",
          "không xác định",
        ]
          .filter(value => value !== environment)
          .slice(0, 3),
        explanation:
          `Dung dịch có pH < 7 là axit, ` +
          `pH = 7 là trung tính và pH > 7 là bazơ. ` +
          `Vì pH = ${pH} nên môi trường là ${environment}.`,
      }),
    );
  }

  // =====================================================
  // 2. SO SÁNH ĐỘ AXIT
  // =====================================================

  for (let pH1 = 0; pH1 <= 6; pH1++) {
    for (let pH2 = pH1 + 1; pH2 <= 6; pH2++) {
      questions.push(
        createQuestion({
          id: `chem-acidbase-acidity-${pH1}-${pH2}`,
          topic: "acids-bases-salts",
          difficulty: difficulty(index++),
          question:
            `Dung dịch A có pH = ${pH1}, ` +
            `dung dịch B có pH = ${pH2}. ` +
            `Dung dịch nào có tính axit mạnh hơn?`,
          correctAnswer: "Dung dịch A",
          distractors: [
            "Dung dịch B",
            "Hai dung dịch như nhau",
            "Không thể so sánh bằng pH",
          ],
          explanation:
            `Trong vùng axit, pH càng nhỏ thì ` +
            `tính axit càng mạnh. Vì ${pH1} < ${pH2}, ` +
            `dung dịch A có tính axit mạnh hơn.`,
        }),
      );
    }
  }

  // =====================================================
  // 3. SO SÁNH TÍNH BAZƠ
  // =====================================================

  for (let pH1 = 8; pH1 <= 14; pH1++) {
    for (let pH2 = 8; pH2 < pH1; pH2++) {
      questions.push(
        createQuestion({
          id: `chem-acidbase-basicity-${pH1}-${pH2}`,
          topic: "acids-bases-salts",
          difficulty: difficulty(index++),
          question:
            `Dung dịch A có pH = ${pH1}, ` +
            `dung dịch B có pH = ${pH2}. ` +
            `Dung dịch nào có tính bazơ mạnh hơn?`,
          correctAnswer: "Dung dịch A",
          distractors: [
            "Dung dịch B",
            "Hai dung dịch như nhau",
            "Không thể so sánh bằng pH",
          ],
          explanation:
            `Trong vùng bazơ, pH lớn hơn biểu thị ` +
            `môi trường bazơ mạnh hơn. ` +
            `Vì ${pH1} > ${pH2}, chọn dung dịch A.`,
        }),
      );
    }
  }

  // =====================================================
  // 4. NHẬN BIẾT AXIT
  // =====================================================

  for (const acid of acids) {
    questions.push(
      createQuestion({
        id: `chem-acid-identify-${acid}`,
        topic: "acids-bases-salts",
        difficulty: difficulty(index++),
        question:
          `${acid} thuộc loại hợp chất nào?`,
        correctAnswer: "axit",
        distractors: [
          "bazơ",
          "muối",
          "oxit",
        ],
        explanation:
          `${acid} được xếp vào nhóm axit.`,
      }),
    );

    questions.push(
      createQuestion({
        id: `chem-acid-ion-${acid}`,
        topic: "acids-bases-salts",
        difficulty: difficulty(index++),
        question:
          `Khi xét tính axit của dung dịch ${acid}, ` +
          `ion đặc trưng liên quan đến tính axit là ion nào?`,
        correctAnswer: "H⁺",
        distractors: [
          "OH⁻",
          "Na⁺",
          "Cl⁻",
        ],
        explanation:
          `Theo mô hình axit–bazơ phổ thông, ` +
          `axit trong nước tạo ion H⁺ ` +
          `(thực tế tồn tại dưới dạng ion hiđrat hóa).`,
      }),
    );
  }

  // =====================================================
  // 5. NHẬN BIẾT BAZƠ
  // =====================================================

  for (const base of bases) {
    questions.push(
      createQuestion({
        id: `chem-base-identify-${base}`,
        topic: "acids-bases-salts",
        difficulty: difficulty(index++),
        question:
          `${base} thuộc loại hợp chất nào?`,
        correctAnswer: "bazơ",
        distractors: [
          "axit",
          "muối",
          "oxit",
        ],
        explanation:
          `${base} là một bazơ.`,
      }),
    );

    questions.push(
      createQuestion({
        id: `chem-base-ion-${base}`,
        topic: "acids-bases-salts",
        difficulty: difficulty(index++),
        question:
          `Ion đặc trưng liên quan đến tính bazơ ` +
          `của dung dịch ${base} là ion nào?`,
        correctAnswer: "OH⁻",
        distractors: [
          "H⁺",
          "Cl⁻",
          "Na⁺",
        ],
        explanation:
          `Bazơ tan trong nước tạo ion OH⁻, ` +
          `làm dung dịch có tính bazơ.`,
      }),
    );
  }

  // =====================================================
  // 6. NHẬN BIẾT MUỐI
  // =====================================================

  for (const salt of salts) {
    questions.push(
      createQuestion({
        id: `chem-salt-identify-${salt}`,
        topic: "acids-bases-salts",
        difficulty: difficulty(index++),
        question:
          `${salt} được xếp vào loại hợp chất nào?`,
        correctAnswer: "muối",
        distractors: [
          "axit",
          "bazơ",
          "đơn chất",
        ],
        explanation:
          `${salt} là một muối.`,
      }),
    );
  }

  // =====================================================
  // 7. TRUNG HÒA HCl + NaOH
  // =====================================================

  for (let mmol = 1; mmol <= 100; mmol++) {
    const hcl = mmol;
    const naoh = mmol;

    questions.push(
      createQuestion({
        id: `chem-neutral-hcl-naoh-${mmol}`,
        topic: "acids-bases-salts",
        difficulty: difficulty(index++),
        question:
          `Cho ${hcl} mmol HCl phản ứng vừa đủ ` +
          `với NaOH. Cần bao nhiêu mmol NaOH?`,
        correctAnswer: `${naoh} mmol`,
        distractors: [
          `${naoh + 1} mmol`,
          `${naoh + 2} mmol`,
          `${naoh * 2} mmol`,
        ],
        explanation:
          `HCl + NaOH → NaCl + H₂O. ` +
          `Tỉ lệ mol HCl : NaOH = 1 : 1, ` +
          `nên cần ${naoh} mmol NaOH.`,
      }),
    );
  }

  // =====================================================
  // 8. TRUNG HÒA H2SO4 + NaOH
  // =====================================================

  for (let mmol = 1; mmol <= 100; mmol++) {
    const naoh = mmol * 2;

    questions.push(
      createQuestion({
        id: `chem-neutral-h2so4-naoh-${mmol}`,
        topic: "acids-bases-salts",
        difficulty: difficulty(index++),
        question:
          `Cho ${mmol} mmol H₂SO₄ phản ứng hoàn toàn ` +
          `với NaOH. Theo phương trình ` +
          `H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, ` +
          `cần bao nhiêu mmol NaOH?`,
        correctAnswer: `${naoh} mmol`,
        distractors: [
          `${mmol} mmol`,
          `${naoh + mmol} mmol`,
          `${naoh + 2} mmol`,
        ],
        explanation:
          `1 mol H₂SO₄ cần 2 mol NaOH. ` +
          `${mmol} mmol H₂SO₄ cần ` +
          `${mmol} × 2 = ${naoh} mmol NaOH.`,
      }),
    );
  }

  // =====================================================
  // 9. NỒNG ĐỘ H+ -> pH
  // =====================================================

  for (let exponent = 1; exponent <= 6; exponent++) {
    questions.push(
      createQuestion({
        id: `chem-ph-h-${exponent}`,
        topic: "acids-bases-salts",
        difficulty: difficulty(index++),
        question:
          `Dung dịch có [H⁺] = 10⁻${exponent} mol/L. ` +
          `pH của dung dịch bằng bao nhiêu?`,
        correctAnswer: String(exponent),
        distractors: [
          exponent + 1,
          Math.max(0, exponent - 1),
          14 - exponent,
        ],
        explanation:
          `pH = −log[H⁺] = −log(10⁻${exponent}) = ${exponent}.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   KIM LOẠI VÀ PHI KIM
========================================================= */

const activitySeries = [
  "K",
  "Ca",
  "Na",
  "Mg",
  "Al",
  "Zn",
  "Fe",
  "H",
  "Cu",
  "Ag",
];

function generateMetalNonmetalQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  const elementPool = elements;

  const metals = elementPool.filter(
    element => element.kind === "kim loại",
  );

  const nonmetals = elementPool.filter(
    element => element.kind === "phi kim",
  );

  const nobleGases = elementPool.filter(
    element => element.kind === "khí hiếm",
  );

  const metalloids = elementPool.filter(
    element => element.kind === "á kim",
  );

  function shuffledValues<T>(
    values: T[],
    seed: string,
  ): T[] {
    return [...values].sort(
      (a, b) =>
        hash(seed + String(a)) -
        hash(seed + String(b)),
    );
  }

  function otherElements(
    element: Element,
    seed: string,
  ) {
    return shuffledValues(
      elementPool.filter(
        item =>
          item.symbol !== element.symbol,
      ),
      seed,
    );
  }

  function symbolDistractors(
    element: Element,
    seed: string,
  ) {
    return otherElements(
      element,
      seed,
    )
      .map(item => item.symbol)
      .slice(0, 3);
  }

  function nameDistractors(
    element: Element,
    seed: string,
  ) {
    return otherElements(
      element,
      seed,
    )
      .map(item => item.name)
      .slice(0, 3);
  }

  /* =====================================================
     1. PHÂN LOẠI NGUYÊN TỐ
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-metal-nonmetal-kind-` +
          `${element.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "element-classification",
        difficulty:
          difficulty(index++),
        question:
          `${element.symbol} thuộc ` +
          `loại nguyên tố nào?`,
        correctAnswer:
          element.kind,
        distractors: [
          "kim loại",
          "phi kim",
          "khí hiếm",
          "á kim",
        ]
          .filter(
            value =>
              value !== element.kind,
          )
          .slice(0, 3),
        explanation:
          `${element.symbol} ` +
          `(${element.name}) được xếp ` +
          `vào nhóm ${element.kind}.`,
      }),
    );
  }

  /* =====================================================
     2. PHÂN LOẠI THEO TÊN NGUYÊN TỐ
  ===================================================== */

  for (const element of elementPool) {
    questions.push(
      createQuestion({
        id:
          `chem-metal-nonmetal-name-kind-` +
          `${element.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "element-name-classification",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tố ${element.name} ` +
          `thuộc nhóm nào?`,
        correctAnswer:
          element.kind,
        distractors: [
          "kim loại",
          "phi kim",
          "khí hiếm",
          "á kim",
        ]
          .filter(
            value =>
              value !== element.kind,
          )
          .slice(0, 3),
        explanation:
          `${element.name} ` +
          `(${element.symbol}) là ` +
          `${element.kind}.`,
      }),
    );
  }

  /* =====================================================
     3. TÌM KIM LOẠI
  ===================================================== */

  for (const metal of metals) {
    const wrong = shuffledValues(
      elementPool.filter(
        element =>
          element.kind !== "kim loại",
      ),
      `find-metal-${metal.symbol}`,
    )
      .map(element => element.symbol)
      .slice(0, 3);

    questions.push(
      createQuestion({
        id:
          `chem-find-metal-` +
          `${metal.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "identify-metal",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tố nào sau đây là ` +
          `kim loại?`,
        correctAnswer:
          metal.symbol,
        distractors:
          wrong,
        explanation:
          `${metal.symbol} ` +
          `(${metal.name}) là kim loại.`,
      }),
    );
  }

  /* =====================================================
     4. TÌM PHI KIM
  ===================================================== */

  for (const nonmetal of nonmetals) {
    const wrong = shuffledValues(
      elementPool.filter(
        element =>
          element.kind !== "phi kim",
      ),
      `find-nonmetal-${nonmetal.symbol}`,
    )
      .map(element => element.symbol)
      .slice(0, 3);

    questions.push(
      createQuestion({
        id:
          `chem-find-nonmetal-` +
          `${nonmetal.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "identify-nonmetal",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tố nào sau đây là ` +
          `phi kim?`,
        correctAnswer:
          nonmetal.symbol,
        distractors:
          wrong,
        explanation:
          `${nonmetal.symbol} ` +
          `(${nonmetal.name}) là phi kim.`,
      }),
    );
  }

  /* =====================================================
     5. TÌM KHÍ HIẾM
  ===================================================== */

  for (const nobleGas of nobleGases) {
    const wrong = shuffledValues(
      elementPool.filter(
        element =>
          element.kind !== "khí hiếm",
      ),
      `find-noble-${nobleGas.symbol}`,
    )
      .map(element => element.symbol)
      .slice(0, 3);

    questions.push(
      createQuestion({
        id:
          `chem-find-noble-gas-` +
          `${nobleGas.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "identify-noble-gas",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tố nào sau đây thuộc ` +
          `nhóm khí hiếm?`,
        correctAnswer:
          nobleGas.symbol,
        distractors:
          wrong,
        explanation:
          `${nobleGas.symbol} ` +
          `(${nobleGas.name}) thuộc ` +
          `nhóm khí hiếm.`,
      }),
    );
  }

  /* =====================================================
     6. TÌM Á KIM
  ===================================================== */

  for (const metalloid of metalloids) {
    const wrong = shuffledValues(
      elementPool.filter(
        element =>
          element.kind !== "á kim",
      ),
      `find-metalloid-${metalloid.symbol}`,
    )
      .map(element => element.symbol)
      .slice(0, 3);

    questions.push(
      createQuestion({
        id:
          `chem-find-metalloid-` +
          `${metalloid.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "identify-metalloid",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tố nào sau đây được ` +
          `xếp vào nhóm á kim?`,
        correctAnswer:
          metalloid.symbol,
        distractors:
          wrong,
        explanation:
          `${metalloid.symbol} ` +
          `(${metalloid.name}) được ` +
          `xếp vào nhóm á kim.`,
      }),
    );
  }

  /* =====================================================
     7. TÊN KIM LOẠI
  ===================================================== */

  for (const metal of metals) {
    questions.push(
      createQuestion({
        id:
          `chem-metal-name-` +
          `${metal.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "metal-name",
        difficulty:
          difficulty(index++),
        question:
          `Kim loại có ký hiệu ` +
          `${metal.symbol} có tên là gì?`,
        correctAnswer:
          metal.name,
        distractors:
          nameDistractors(
            metal,
            `metal-name-${metal.symbol}`,
          ),
        explanation:
          `${metal.symbol} là ký hiệu ` +
          `của nguyên tố ${metal.name}.`,
      }),
    );
  }

  /* =====================================================
     8. KÝ HIỆU KIM LOẠI
  ===================================================== */

  for (const metal of metals) {
    questions.push(
      createQuestion({
        id:
          `chem-metal-symbol-` +
          `${metal.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "metal-symbol",
        difficulty:
          difficulty(index++),
        question:
          `Ký hiệu hóa học của kim loại ` +
          `${metal.name} là gì?`,
        correctAnswer:
          metal.symbol,
        distractors:
          symbolDistractors(
            metal,
            `metal-symbol-${metal.symbol}`,
          ),
        explanation:
          `${metal.name} có ký hiệu ` +
          `hóa học là ${metal.symbol}.`,
      }),
    );
  }

  /* =====================================================
     9. TÊN PHI KIM
  ===================================================== */

  for (const nonmetal of nonmetals) {
    questions.push(
      createQuestion({
        id:
          `chem-nonmetal-name-` +
          `${nonmetal.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "nonmetal-name",
        difficulty:
          difficulty(index++),
        question:
          `Phi kim có ký hiệu ` +
          `${nonmetal.symbol} có tên là gì?`,
        correctAnswer:
          nonmetal.name,
        distractors:
          nameDistractors(
            nonmetal,
            `nonmetal-name-${nonmetal.symbol}`,
          ),
        explanation:
          `${nonmetal.symbol} là ký hiệu ` +
          `của nguyên tố ` +
          `${nonmetal.name}.`,
      }),
    );
  }

  /* =====================================================
     10. KÝ HIỆU PHI KIM
  ===================================================== */

  for (const nonmetal of nonmetals) {
    questions.push(
      createQuestion({
        id:
          `chem-nonmetal-symbol-` +
          `${nonmetal.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "nonmetal-symbol",
        difficulty:
          difficulty(index++),
        question:
          `Ký hiệu hóa học của phi kim ` +
          `${nonmetal.name} là gì?`,
        correctAnswer:
          nonmetal.symbol,
        distractors:
          symbolDistractors(
            nonmetal,
            `nonmetal-symbol-${nonmetal.symbol}`,
          ),
        explanation:
          `${nonmetal.name} có ký hiệu ` +
          `${nonmetal.symbol}.`,
      }),
    );
  }

  /* =====================================================
     11. SO SÁNH Z GIỮA KIM LOẠI
  ===================================================== */

  for (
    let first = 0;
    first < metals.length;
    first++
  ) {
    for (
      let second = first + 1;
      second < metals.length;
      second++
    ) {
      const a = metals[first];
      const b = metals[second];

      const larger =
        a.z > b.z ? a : b;

      const smaller =
        a.z < b.z ? a : b;

      questions.push(
        createQuestion({
          id:
            `chem-metal-compare-z-` +
            `${a.symbol}-${b.symbol}`,
          topic: "metals-nonmetals",
          questionType:
            "compare-metal-atomic-number",
          difficulty:
            difficulty(index++),
          question:
            `Giữa hai kim loại ` +
            `${a.symbol} và ${b.symbol}, ` +
            `nguyên tố nào có số hiệu ` +
            `nguyên tử lớn hơn?`,
          correctAnswer:
            larger.symbol,
          distractors: [
            smaller.symbol,
            "Hai nguyên tố có cùng Z",
            "Không thể xác định",
          ],
          explanation:
            `${a.symbol} có Z = ${a.z}, ` +
            `${b.symbol} có Z = ${b.z}. ` +
            `${larger.symbol} có Z lớn hơn.`,
        }),
      );
    }
  }

  /* =====================================================
     12. SO SÁNH Z GIỮA PHI KIM
  ===================================================== */

  for (
    let first = 0;
    first < nonmetals.length;
    first++
  ) {
    for (
      let second = first + 1;
      second < nonmetals.length;
      second++
    ) {
      const a = nonmetals[first];
      const b = nonmetals[second];

      const larger =
        a.z > b.z ? a : b;

      const smaller =
        a.z < b.z ? a : b;

      questions.push(
        createQuestion({
          id:
            `chem-nonmetal-compare-z-` +
            `${a.symbol}-${b.symbol}`,
          topic: "metals-nonmetals",
          questionType:
            "compare-nonmetal-atomic-number",
          difficulty:
            difficulty(index++),
          question:
            `Giữa hai phi kim ` +
            `${a.symbol} và ${b.symbol}, ` +
            `nguyên tố nào có số hiệu ` +
            `nguyên tử lớn hơn?`,
          correctAnswer:
            larger.symbol,
          distractors: [
            smaller.symbol,
            "Hai nguyên tố có cùng Z",
            "Không thể xác định",
          ],
          explanation:
            `${a.symbol} có Z = ${a.z}, ` +
            `${b.symbol} có Z = ${b.z}. ` +
            `${larger.symbol} có Z lớn hơn.`,
        }),
      );
    }
  }

  /* =====================================================
     13. KIM LOẠI / PHI KIM THEO SỐ PROTON
  ===================================================== */

  for (const element of [
    ...metals,
    ...nonmetals,
  ]) {
    questions.push(
      createQuestion({
        id:
          `chem-kind-from-proton-` +
          `${element.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "classification-from-proton",
        difficulty:
          difficulty(index++),
        question:
          `Một nguyên tử có ` +
          `${element.z} proton. ` +
          `Nguyên tố đó thuộc loại nào?`,
        correctAnswer:
          element.kind,
        distractors: [
          "kim loại",
          "phi kim",
          "khí hiếm",
          "á kim",
        ]
          .filter(
            value =>
              value !== element.kind,
          )
          .slice(0, 3),
        explanation:
          `Nguyên tử có ${element.z} ` +
          `proton có Z = ${element.z}, ` +
          `tương ứng với ${element.symbol} ` +
          `(${element.name}). Đây là ` +
          `${element.kind}.`,
      }),
    );
  }

  /* =====================================================
     14. CHỌN CẶP ĐỀU LÀ KIM LOẠI
  ===================================================== */

  for (
    let first = 0;
    first < metals.length;
    first++
  ) {
    for (
      let second = first + 1;
      second < metals.length;
      second++
    ) {
      const a = metals[first];
      const b = metals[second];

      const wrong1 =
        nonmetals[
          hash(
            `metal-pair-a-${a.symbol}-${b.symbol}`,
          ) %
            nonmetals.length
        ];

      const wrong2 =
        nonmetals[
          hash(
            `metal-pair-b-${a.symbol}-${b.symbol}`,
          ) %
            nonmetals.length
        ];

      const wrongMetal =
        metals[
          hash(
            `metal-pair-c-${a.symbol}-${b.symbol}`,
          ) %
            metals.length
        ];

      questions.push(
        createQuestion({
          id:
            `chem-metal-pair-` +
            `${a.symbol}-${b.symbol}`,
          topic: "metals-nonmetals",
          questionType:
            "identify-metal-pair",
          difficulty:
            difficulty(index++),
          question:
            `Cặp nguyên tố nào sau đây ` +
            `đều là kim loại?`,
          correctAnswer:
            `${a.symbol} và ${b.symbol}`,
          distractors: [
            `${a.symbol} và ${wrong1.symbol}`,
            `${wrong2.symbol} và ${b.symbol}`,
            `${wrong1.symbol} và ` +
              `${wrongMetal.symbol}`,
          ],
          explanation:
            `${a.symbol} và ${b.symbol} ` +
            `đều được xếp vào nhóm ` +
            `kim loại.`,
        }),
      );
    }
  }

  /* =====================================================
     15. CHỌN CẶP ĐỀU LÀ PHI KIM
  ===================================================== */

  for (
    let first = 0;
    first < nonmetals.length;
    first++
  ) {
    for (
      let second = first + 1;
      second < nonmetals.length;
      second++
    ) {
      const a = nonmetals[first];
      const b = nonmetals[second];

      const wrong1 =
        metals[
          hash(
            `nonmetal-pair-a-${a.symbol}-${b.symbol}`,
          ) %
            metals.length
        ];

      const wrong2 =
        metals[
          hash(
            `nonmetal-pair-b-${a.symbol}-${b.symbol}`,
          ) %
            metals.length
        ];

      const wrongNonmetal =
        nonmetals[
          hash(
            `nonmetal-pair-c-${a.symbol}-${b.symbol}`,
          ) %
            nonmetals.length
        ];

      questions.push(
        createQuestion({
          id:
            `chem-nonmetal-pair-` +
            `${a.symbol}-${b.symbol}`,
          topic: "metals-nonmetals",
          questionType:
            "identify-nonmetal-pair",
          difficulty:
            difficulty(index++),
          question:
            `Cặp nguyên tố nào sau đây ` +
            `đều là phi kim?`,
          correctAnswer:
            `${a.symbol} và ${b.symbol}`,
          distractors: [
            `${a.symbol} và ${wrong1.symbol}`,
            `${wrong2.symbol} và ${b.symbol}`,
            `${wrong1.symbol} và ` +
              `${wrongNonmetal.symbol}`,
          ],
          explanation:
            `${a.symbol} và ${b.symbol} ` +
            `đều được xếp vào nhóm ` +
            `phi kim.`,
        }),
      );
    }
  }

  /* =====================================================
     16. CẶP KIM LOẠI - PHI KIM
  ===================================================== */

  for (const metal of metals) {
    for (const nonmetal of nonmetals) {
      questions.push(
        createQuestion({
          id:
            `chem-metal-nonmetal-pair-` +
            `${metal.symbol}-` +
            `${nonmetal.symbol}`,
          topic: "metals-nonmetals",
          questionType:
            "metal-nonmetal-pair",
          difficulty:
            difficulty(index++),
          question:
            `Trong cặp ` +
            `${metal.symbol} và ` +
            `${nonmetal.symbol}, ` +
            `nhận xét nào đúng?`,
          correctAnswer:
            `${metal.symbol} là kim loại, ` +
            `${nonmetal.symbol} là phi kim`,
          distractors: [
            `${metal.symbol} là phi kim, ` +
              `${nonmetal.symbol} là kim loại`,
            `Cả ${metal.symbol} và ` +
              `${nonmetal.symbol} đều là kim loại`,
            `Cả ${metal.symbol} và ` +
              `${nonmetal.symbol} đều là phi kim`,
          ],
          explanation:
            `${metal.symbol} ` +
            `(${metal.name}) là kim loại; ` +
            `${nonmetal.symbol} ` +
            `(${nonmetal.name}) là phi kim.`,
        }),
      );
    }
  }

  /* =====================================================
     17. SO SÁNH KHỐI LƯỢNG NGUYÊN TỬ
     KIM LOẠI - PHI KIM
  ===================================================== */

  for (const metal of metals) {
    for (const nonmetal of nonmetals) {
      if (metal.mass === nonmetal.mass) {
        continue;
      }

      const heavier =
        metal.mass >
        nonmetal.mass
          ? metal
          : nonmetal;

      const lighter =
        metal.mass <
        nonmetal.mass
          ? metal
          : nonmetal;

      questions.push(
        createQuestion({
          id:
            `chem-metal-nonmetal-mass-` +
            `${metal.symbol}-` +
            `${nonmetal.symbol}`,
          topic: "metals-nonmetals",
          questionType:
            "compare-atomic-mass",
          difficulty:
            difficulty(index++),
          question:
            `Giữa ${metal.symbol} và ` +
            `${nonmetal.symbol}, nguyên tố ` +
            `nào có nguyên tử khối lớn hơn?`,
          correctAnswer:
            heavier.symbol,
          distractors: [
            lighter.symbol,
            "Hai nguyên tố bằng nhau",
            "Không thể xác định",
          ],
          explanation:
            `${metal.symbol} có nguyên tử ` +
            `khối gần đúng ${metal.mass}; ` +
            `${nonmetal.symbol} có nguyên tử ` +
            `khối gần đúng ${nonmetal.mass}. ` +
            `Vì vậy ${heavier.symbol} lớn hơn.`,
        }),
      );
    }
  }

  /* =====================================================
     18. SỐ ELECTRON NGUYÊN TỬ TRUNG HÒA
  ===================================================== */

  for (const element of [
    ...metals,
    ...nonmetals,
  ]) {
    questions.push(
      createQuestion({
        id:
          `chem-metal-nonmetal-electron-` +
          `${element.symbol}`,
        topic: "metals-nonmetals",
        questionType:
          "neutral-electron-count",
        difficulty:
          difficulty(index++),
        question:
          `Nguyên tử trung hòa ` +
          `${element.symbol} có ` +
          `Z = ${element.z}. ` +
          `Nó có bao nhiêu electron?`,
        correctAnswer:
          element.z,
        distractors: [
          element.z + 1,
          Math.max(
            0,
            element.z - 1,
          ),
          Math.round(element.mass),
        ],
        explanation:
          `Nguyên tử trung hòa có số ` +
          `electron bằng số proton và ` +
          `bằng Z. Vì vậy ` +
          `${element.symbol} có ` +
          `${element.z} electron.`,
      }),
    );
  }

  /* =====================================================
     19. ĐẾM KIM LOẠI TRONG NHÓM 4 NGUYÊN TỐ
  ===================================================== */

  for (
    let i = 0;
    i < elementPool.length;
    i++
  ) {
    const group = [
      elementPool[i],
      elementPool[
        (i + 3) %
          elementPool.length
      ],
      elementPool[
        (i + 7) %
          elementPool.length
      ],
      elementPool[
        (i + 11) %
          elementPool.length
      ],
    ];

    const unique = Array.from(
      new Map(
        group.map(element => [
          element.symbol,
          element,
        ]),
      ).values(),
    );

    if (unique.length !== 4) {
      continue;
    }

    const metalCount =
      unique.filter(
        element =>
          element.kind === "kim loại",
      ).length;

    questions.push(
      createQuestion({
        id:
          `chem-count-metals-` +
          `${unique
            .map(element => element.symbol)
            .join("-")}`,
        topic: "metals-nonmetals",
        questionType:
          "count-metals",
        difficulty:
          difficulty(index++),
        question:
          `Trong các nguyên tố ` +
          `${unique
            .map(element => element.symbol)
            .join(", ")}, có bao nhiêu ` +
          `nguyên tố là kim loại?`,
        correctAnswer:
          metalCount,
        distractors: [
          0,
          1,
          2,
          3,
          4,
        ]
          .filter(
            value =>
              value !== metalCount,
          )
          .slice(0, 3),
        explanation:
          `Các kim loại trong nhóm là: ` +
          `${
            unique
              .filter(
                element =>
                  element.kind ===
                  "kim loại",
              )
              .map(
                element =>
                  element.symbol,
              )
              .join(", ") ||
            "không có"
          }. Tổng cộng ${metalCount}.`,
      }),
    );
  }

  /* =====================================================
     20. ĐẾM PHI KIM TRONG NHÓM 4 NGUYÊN TỐ
  ===================================================== */

  for (
    let i = 0;
    i < elementPool.length;
    i++
  ) {
    const group = [
      elementPool[i],
      elementPool[
        (i + 2) %
          elementPool.length
      ],
      elementPool[
        (i + 6) %
          elementPool.length
      ],
      elementPool[
        (i + 10) %
          elementPool.length
      ],
    ];

    const unique = Array.from(
      new Map(
        group.map(element => [
          element.symbol,
          element,
        ]),
      ).values(),
    );

    if (unique.length !== 4) {
      continue;
    }

    const nonmetalCount =
      unique.filter(
        element =>
          element.kind === "phi kim",
      ).length;

    questions.push(
      createQuestion({
        id:
          `chem-count-nonmetals-` +
          `${unique
            .map(element => element.symbol)
            .join("-")}`,
        topic: "metals-nonmetals",
        questionType:
          "count-nonmetals",
        difficulty:
          difficulty(index++),
        question:
          `Trong các nguyên tố ` +
          `${unique
            .map(element => element.symbol)
            .join(", ")}, có bao nhiêu ` +
          `nguyên tố là phi kim?`,
        correctAnswer:
          nonmetalCount,
        distractors: [
          0,
          1,
          2,
          3,
          4,
        ]
          .filter(
            value =>
              value !== nonmetalCount,
          )
          .slice(0, 3),
        explanation:
          `Các phi kim trong nhóm là: ` +
          `${
            unique
              .filter(
                element =>
                  element.kind ===
                  "phi kim",
              )
              .map(
                element =>
                  element.symbol,
              )
              .join(", ") ||
            "không có"
          }. Tổng cộng ${nonmetalCount}.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   HÓA HỌC ĐỜI SỐNG
========================================================= */

const everydayChemistryFacts = [
  {
    key: "rust-condition",
    question:
      "Điều kiện nào thúc đẩy sắt bị gỉ trong đời sống?",
    correct:
      "Có oxi và độ ẩm",
    wrong: [
      "Chỉ có khí nitơ khô",
      "Chân không hoàn toàn",
      "Không có oxi và nước",
    ],
    explanation:
      "Sự ăn mòn tạo gỉ sắt thường cần sự tham gia của oxi và nước.",
  },
  {
    key: "rust-protection-paint",
    question:
      "Sơn phủ bề mặt sắt giúp hạn chế gỉ chủ yếu bằng cách nào?",
    correct:
      "Cách ly sắt với môi trường",
    wrong: [
      "Biến sắt thành vàng",
      "Làm tăng số proton của sắt",
      "Làm sắt nóng chảy",
    ],
    explanation:
      "Lớp sơn hạn chế sắt tiếp xúc với nước và oxi.",
  },
  {
    key: "oxygen-combustion",
    question:
      "Khí nào hỗ trợ sự cháy của nhiều nhiên liệu?",
    correct: "O₂",
    wrong: [
      "N₂",
      "Ar",
      "CO₂",
    ],
    explanation:
      "Oxi hỗ trợ quá trình cháy của nhiều chất.",
  },
  {
    key: "co2-combustion",
    question:
      "Tính chất nào của CO₂ liên quan đến việc nó được dùng trong một số thiết bị chữa cháy?",
    correct:
      "Không duy trì sự cháy",
    wrong: [
      "Cháy rất mạnh",
      "Là kim loại kiềm",
      "Luôn phát nổ trong không khí",
    ],
    explanation:
      "CO₂ không duy trì sự cháy và có thể giúp hạn chế tiếp xúc của vùng cháy với oxi trong ứng dụng phù hợp.",
  },
  {
    key: "natural-gas",
    question:
      "Thành phần chính của nhiều nguồn khí thiên nhiên là gì?",
    correct: "CH₄",
    wrong: [
      "NaCl",
      "O₂",
      "CaCO₃",
    ],
    explanation:
      "Metan CH₄ là thành phần chính của nhiều nguồn khí thiên nhiên.",
  },
  {
    key: "table-salt",
    question:
      "Chất chính trong muối ăn tinh khiết là gì?",
    correct: "NaCl",
    wrong: [
      "NaOH",
      "H₂SO₄",
      "CaO",
    ],
    explanation:
      "Muối ăn tinh khiết chủ yếu là natri clorua NaCl.",
  },
  {
    key: "water-formula",
    question:
      "Công thức hóa học của nước là gì?",
    correct: "H₂O",
    wrong: [
      "H₂O₂",
      "HO₂",
      "O₂",
    ],
    explanation:
      "Một phân tử nước gồm hai nguyên tử H và một nguyên tử O.",
  },
  {
    key: "lime-cao",
    question:
      "Tên gọi thông dụng của CaO là gì?",
    correct: "vôi sống",
    wrong: [
      "vôi tôi",
      "muối ăn",
      "đá vôi",
    ],
    explanation:
      "CaO là canxi oxit, thường được gọi là vôi sống.",
  },
  {
    key: "limestone",
    question:
      "Thành phần hóa học chính của đá vôi là chất nào?",
    correct: "CaCO₃",
    wrong: [
      "CaO",
      "NaCl",
      "NaOH",
    ],
    explanation:
      "Đá vôi có thành phần chính là canxi cacbonat CaCO₃.",
  },
  {
    key: "nitrogen-fertilizer",
    question:
      "Phân đạm chủ yếu được sử dụng để bổ sung nguyên tố nào cho cây?",
    correct: "nitơ",
    wrong: [
      "argon",
      "heli",
      "neon",
    ],
    explanation:
      "Phân đạm là nguồn cung cấp nitơ cho cây trồng.",
  },
  {
    key: "goggles",
    question:
      "Dụng cụ nào nên được dùng để bảo vệ mắt khi làm thí nghiệm hóa học?",
    correct: "kính bảo hộ",
    wrong: [
      "thước kẻ",
      "tai nghe",
      "bút chì",
    ],
    explanation:
      "Kính bảo hộ giúp giảm nguy cơ hóa chất bắn vào mắt.",
  },
  {
    key: "acid-dilution",
    question:
      "Khi pha loãng axit sulfuric đặc, thao tác cơ bản nào an toàn hơn?",
    correct:
      "Rót từ từ axit vào nước",
    wrong: [
      "Rót nhanh nước vào axit",
      "Dùng tay khuấy dung dịch",
      "Đổ axit lên bề mặt kim loại",
    ],
    explanation:
      "Pha loãng H₂SO₄ đặc tỏa nhiều nhiệt; axit cần được thêm từ từ vào nước theo quy trình an toàn.",
  },
  {
    key: "chemical-smell",
    question:
      "Trong phòng thí nghiệm, có nên đưa mũi sát miệng lọ để ngửi trực tiếp hóa chất không?",
    correct:
      "Không nên",
    wrong: [
      "Luôn luôn nên",
      "Chỉ cần ngửi thật mạnh",
      "Chỉ cần nhắm mắt",
    ],
    explanation:
      "Không nên ngửi trực tiếp hóa chất vì hơi hóa chất có thể gây nguy hiểm.",
  },
  {
    key: "chemical-label",
    question:
      "Trước khi sử dụng một chai hóa chất trong phòng thí nghiệm, việc nào quan trọng?",
    correct:
      "Đọc nhãn hóa chất",
    wrong: [
      "Xóa nhãn chai",
      "Trộn ngay với hóa chất khác",
      "Nếm thử hóa chất",
    ],
    explanation:
      "Nhãn cung cấp thông tin nhận dạng và cảnh báo cần thiết trước khi sử dụng hóa chất.",
  },
  {
    key: "vinegar",
    question:
      "Vị chua của giấm ăn chủ yếu liên quan đến axit nào?",
    correct: "axit axetic",
    wrong: [
      "axit sulfuric",
      "axit nitric",
      "natri hiđroxit",
    ],
    explanation:
      "Giấm ăn chứa dung dịch axit axetic ở nồng độ thấp.",
  },
  {
    key: "baking-soda",
    question:
      "Công thức của natri hiđrocacbonat, thường gọi là baking soda, là gì?",
    correct: "NaHCO₃",
    wrong: [
      "NaCl",
      "NaOH",
      "Na₂O",
    ],
    explanation:
      "Natri hiđrocacbonat có công thức NaHCO₃.",
  },
  {
    key: "carbon-monoxide",
    question:
      "Khí nào có thể sinh ra khi nhiên liệu chứa cacbon cháy không hoàn toàn?",
    correct: "CO",
    wrong: [
      "O₂",
      "He",
      "Ne",
    ],
    explanation:
      "Sự cháy không hoàn toàn của nhiên liệu chứa cacbon có thể tạo CO.",
  },
  {
    key: "carbon-dioxide-breathing",
    question:
      "Khí nào là một sản phẩm của quá trình hô hấp tế bào và được thở ra nhiều hơn so với không khí hít vào?",
    correct: "CO₂",
    wrong: [
      "H₂",
      "Cl₂",
      "He",
    ],
    explanation:
      "CO₂ được tạo ra trong chuyển hóa tế bào và được cơ thể thải qua hô hấp.",
  },
  {
    key: "distilled-water",
    question:
      "Nước cất khác nước muối chủ yếu ở điểm nào?",
    correct:
      "Chứa rất ít chất tan ion",
    wrong: [
      "Chứa rất nhiều NaCl",
      "Luôn có màu đỏ",
      "Là kim loại lỏng",
    ],
    explanation:
      "Quá trình chưng cất loại bỏ phần lớn các chất tan không bay hơi khỏi nước.",
  },
  {
    key: "soap-grease",
    question:
      "Xà phòng hỗ trợ làm sạch dầu mỡ chủ yếu nhờ khả năng nào?",
    correct:
      "Giúp phân tán dầu mỡ trong nước",
    wrong: [
      "Biến dầu thành kim loại",
      "Tạo ra khí oxi",
      "Làm nước biến mất",
    ],
    explanation:
      "Các phân tử chất hoạt động bề mặt giúp dầu mỡ phân tán trong nước để dễ rửa trôi.",
  },
];

function generateEverydayQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  /* =====================================================
     HELPER
  ===================================================== */

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
  ) {
    questions.push(
      createQuestion({
        id,
        topic: "everyday-chemistry",
        questionType,
        difficulty: difficulty(index++),
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. GIỮ TOÀN BỘ CÂU ĐỜI SỐNG CŨ
  ===================================================== */

  for (const fact of everydayChemistryFacts) {
    addQuestion(
      `chem-life-${fact.key}`,
      "everyday-basic",
      fact.question,
      fact.correct,
      fact.wrong,
      fact.explanation,
    );
  }

  /* =====================================================
     2. CHẤT THƯỜNG GẶP TRONG ĐỜI SỐNG
  ===================================================== */

  const householdSubstances = [
    {
      key: "water",
      commonName: "nước",
      formula: "H₂O",
      use: "uống, sinh hoạt và làm dung môi",
      type: "hợp chất",
    },
    {
      key: "salt",
      commonName: "muối ăn",
      formula: "NaCl",
      use: "nêm và bảo quản thực phẩm",
      type: "muối",
    },
    {
      key: "baking-soda",
      commonName: "baking soda",
      formula: "NaHCO₃",
      use: "làm bánh và một số công việc vệ sinh",
      type: "muối",
    },
    {
      key: "limestone",
      commonName: "đá vôi",
      formula: "CaCO₃",
      use: "sản xuất vật liệu xây dựng",
      type: "muối",
    },
    {
      key: "quicklime",
      commonName: "vôi sống",
      formula: "CaO",
      use: "sản xuất vật liệu và xử lý môi trường phù hợp",
      type: "oxit",
    },
    {
      key: "slaked-lime",
      commonName: "vôi tôi",
      formula: "Ca(OH)₂",
      use: "xử lý nước và vật liệu xây dựng",
      type: "bazơ",
    },
    {
      key: "carbon-dioxide",
      commonName: "cacbon đioxit",
      formula: "CO₂",
      use: "tạo gas cho một số đồ uống",
      type: "oxit",
    },
    {
      key: "oxygen",
      commonName: "khí oxi",
      formula: "O₂",
      use: "duy trì hô hấp và hỗ trợ sự cháy",
      type: "đơn chất",
    },
    {
      key: "nitrogen",
      commonName: "khí nitơ",
      formula: "N₂",
      use: "tạo môi trường khí trơ tương đối trong nhiều ứng dụng",
      type: "đơn chất",
    },
    {
      key: "methane",
      commonName: "metan",
      formula: "CH₄",
      use: "làm nhiên liệu",
      type: "hợp chất",
    },
    {
      key: "ethanol",
      commonName: "etanol",
      formula: "C₂H₅OH",
      use: "làm dung môi và nhiên liệu trong một số ứng dụng",
      type: "hợp chất",
    },
    {
      key: "acetic-acid",
      commonName: "axit axetic",
      formula: "CH₃COOH",
      use: "là thành phần tạo vị chua chính của giấm",
      type: "axit",
    },
  ];

  for (const substance of householdSubstances) {
    const formulaDistractors =
      householdSubstances
        .filter(
          item =>
            item.key !== substance.key,
        )
        .sort(
          (a, b) =>
            hash(
              substance.key +
                a.formula,
            ) -
            hash(
              substance.key +
                b.formula,
            ),
        )
        .slice(0, 3)
        .map(item => item.formula);

    const nameDistractors =
      householdSubstances
        .filter(
          item =>
            item.key !== substance.key,
        )
        .sort(
          (a, b) =>
            hash(
              "name-" +
                substance.key +
                a.commonName,
            ) -
            hash(
              "name-" +
                substance.key +
                b.commonName,
            ),
        )
        .slice(0, 3)
        .map(item => item.commonName);

    addQuestion(
      `chem-life-formula-${substance.key}`,
      "household-formula",
      `Công thức hóa học của ${substance.commonName} là gì?`,
      substance.formula,
      formulaDistractors,
      `${substance.commonName} có công thức hóa học ${substance.formula}.`,
    );

    addQuestion(
      `chem-life-name-${substance.key}`,
      "household-name",
      `${substance.formula} thường được gọi là gì trong ngữ cảnh này?`,
      substance.commonName,
      nameDistractors,
      `${substance.formula} tương ứng với ${substance.commonName}.`,
    );

    addQuestion(
      `chem-life-type-${substance.key}`,
      "household-classification",
      `${substance.formula} được xếp vào loại chất nào?`,
      substance.type,
      [
        "đơn chất",
        "hợp chất",
        "axit",
        "bazơ",
        "muối",
        "oxit",
      ]
        .filter(
          value =>
            value !== substance.type,
        )
        .slice(0, 3),
      `${substance.formula} được xếp vào nhóm ${substance.type}.`,
    );

    addQuestion(
      `chem-life-use-${substance.key}`,
      "household-use",
      `Ứng dụng nào phù hợp với ${substance.commonName}?`,
      substance.use,
      householdSubstances
        .filter(
          item =>
            item.key !== substance.key,
        )
        .sort(
          (a, b) =>
            hash(
              "use-" +
                substance.key +
                a.key,
            ) -
            hash(
              "use-" +
                substance.key +
                b.key,
            ),
        )
        .slice(0, 3)
        .map(item => item.use),
      `${substance.commonName} có thể được sử dụng để ${substance.use}.`,
    );
  }

  /* =====================================================
     3. ĂN MÒN VÀ GỈ SẮT
  ===================================================== */

  const corrosionSituations = [
    {
      key: "dry-air",
      situation:
        "để sắt trong môi trường không khí rất khô",
      corrosion: "chậm hơn",
      reason:
        "thiếu độ ẩm cần thiết cho quá trình gỉ thông thường",
    },
    {
      key: "humid-air",
      situation:
        "để sắt ngoài không khí ẩm",
      corrosion: "nhanh hơn",
      reason:
        "có cả oxi và độ ẩm",
    },
    {
      key: "salt-water",
      situation:
        "để sắt tiếp xúc với nước muối",
      corrosion: "nhanh hơn",
      reason:
        "dung dịch điện li thường làm quá trình ăn mòn điện hóa thuận lợi hơn",
    },
    {
      key: "paint",
      situation:
        "phủ kín bề mặt sắt bằng sơn thích hợp",
      corrosion: "chậm hơn",
      reason:
        "lớp sơn hạn chế tiếp xúc với nước và oxi",
    },
    {
      key: "oil",
      situation:
        "phủ dầu mỡ bảo vệ lên bề mặt sắt",
      corrosion: "chậm hơn",
      reason:
        "lớp dầu hạn chế tiếp xúc của sắt với môi trường",
    },
    {
      key: "scratch",
      situation:
        "làm trầy lớp sơn bảo vệ trên thép",
      corrosion: "dễ xảy ra hơn",
      reason:
        "phần kim loại bị lộ có thể tiếp xúc trực tiếp với môi trường",
    },
  ];

  for (const item of corrosionSituations) {
    addQuestion(
      `chem-life-corrosion-${item.key}`,
      "corrosion-situation",
      `Khi ${item.situation}, quá trình ăn mòn thường có xu hướng như thế nào?`,
      item.corrosion,
      [
        "nhanh hơn",
        "chậm hơn",
        "dễ xảy ra hơn",
        "dừng hoàn toàn trong mọi điều kiện",
      ]
        .filter(
          value =>
            value !== item.corrosion,
        )
        .slice(0, 3),
      `Trong trường hợp này, quá trình có xu hướng ${item.corrosion} vì ${item.reason}.`,
    );
  }

  /* =====================================================
     4. BẢO VỆ KIM LOẠI
  ===================================================== */

  const metalProtection = [
    {
      key: "paint",
      method: "sơn bề mặt",
      mechanism:
        "cách ly kim loại với nước và oxi",
    },
    {
      key: "oil",
      method: "bôi dầu mỡ",
      mechanism:
        "tạo lớp ngăn kim loại tiếp xúc trực tiếp với môi trường",
    },
    {
      key: "galvanize",
      method: "mạ kẽm",
      mechanism:
        "tạo lớp bảo vệ và kẽm có thể bảo vệ sắt trong điều kiện thích hợp",
    },
    {
      key: "dry-storage",
      method: "giữ vật dụng khô ráo",
      mechanism:
        "hạn chế độ ẩm thúc đẩy ăn mòn",
    },
  ];

  for (const method of metalProtection) {
    addQuestion(
      `chem-life-protection-${method.key}`,
      "corrosion-protection",
      `${method.method} giúp hạn chế ăn mòn kim loại chủ yếu bằng cơ chế nào?`,
      method.mechanism,
      metalProtection
        .filter(
          item =>
            item.key !== method.key,
        )
        .map(
          item =>
            item.mechanism,
        )
        .slice(0, 3),
      `${method.method} có tác dụng chủ yếu là ${method.mechanism}.`,
    );
  }

  /* =====================================================
     5. CHÁY VÀ NHIÊN LIỆU
  ===================================================== */

  const fuels = [
    {
      key: "methane",
      name: "metan",
      formula: "CH₄",
      completeProduct: "CO₂ và H₂O",
    },
    {
      key: "propane",
      name: "propan",
      formula: "C₃H₈",
      completeProduct: "CO₂ và H₂O",
    },
    {
      key: "butane",
      name: "butan",
      formula: "C₄H₁₀",
      completeProduct: "CO₂ và H₂O",
    },
    {
      key: "ethanol",
      name: "etanol",
      formula: "C₂H₅OH",
      completeProduct: "CO₂ và H₂O",
    },
  ];

  for (const fuel of fuels) {
    addQuestion(
      `chem-life-fuel-product-${fuel.key}`,
      "fuel-combustion",
      `Khi ${fuel.name} (${fuel.formula}) cháy hoàn toàn trong đủ oxi, các sản phẩm chính là gì?`,
      fuel.completeProduct,
      [
        "CO và H₂",
        "NaCl và H₂O",
        "CaCO₃ và H₂",
      ],
      `Khi cháy hoàn toàn, nhiên liệu chứa cacbon và hiđro như ${fuel.formula} chủ yếu tạo CO₂ và H₂O.`,
    );

    addQuestion(
      `chem-life-fuel-oxygen-${fuel.key}`,
      "fuel-combustion",
      `Khí nào cần thiết cho sự cháy hoàn toàn của ${fuel.formula}?`,
      "O₂",
      [
        "N₂",
        "He",
        "Ar",
      ],
      "Oxi tham gia phản ứng cháy của nhiên liệu.",
    );
  }

  /* =====================================================
     6. CHÁY HOÀN TOÀN / KHÔNG HOÀN TOÀN
  ===================================================== */

  const combustionCases = [
    {
      key: "blue-flame",
      observation:
        "ngọn lửa cháy tương đối xanh và có đủ không khí",
      conclusion:
        "Sự cháy có xu hướng hoàn toàn hơn",
    },
    {
      key: "yellow-soot",
      observation:
        "ngọn lửa vàng và xuất hiện nhiều muội than",
      conclusion:
        "Có dấu hiệu cháy không hoàn toàn",
    },
    {
      key: "co-production",
      observation:
        "nhiên liệu chứa cacbon cháy trong điều kiện thiếu oxi",
      conclusion:
        "Có thể tạo khí CO",
    },
  ];

  for (const item of combustionCases) {
    addQuestion(
      `chem-life-combustion-${item.key}`,
      "combustion-observation",
      `Quan sát thấy ${item.observation}. Nhận xét nào phù hợp nhất?`,
      item.conclusion,
      [
        "Không có phản ứng hóa học",
        "Nhiên liệu biến thành kim loại",
        "Oxi biến thành nitơ",
      ],
      `${item.observation} thường cho thấy: ${item.conclusion}.`,
    );
  }

  /* =====================================================
     7. KHÍ CO VÀ CO2
  ===================================================== */

  const gasFacts = [
    {
      key: "co-toxic",
      gas: "CO",
      question:
        "Vì sao CO nguy hiểm khi tích tụ trong phòng kín?",
      answer:
        "CO làm giảm khả năng vận chuyển oxi của máu",
      wrong: [
        "CO làm tăng số proton của cơ thể",
        "CO biến thành kim loại trong phổi",
        "CO luôn làm nước đóng băng",
      ],
      explanation:
        "CO liên kết mạnh với hemoglobin và cản trở vận chuyển oxi.",
    },
    {
      key: "co-incomplete",
      gas: "CO",
      question:
        "CO có thể hình thành nhiều hơn trong trường hợp nào?",
      answer:
        "Nhiên liệu chứa cacbon cháy không hoàn toàn",
      wrong: [
        "Khí hiếm được làm lạnh",
        "NaCl hòa tan trong nước",
        "Nước tinh khiết đông đặc",
      ],
      explanation:
        "Thiếu oxi có thể làm nhiên liệu chứa cacbon cháy không hoàn toàn và tạo CO.",
    },
    {
      key: "co2-breath",
      gas: "CO₂",
      question:
        "CO₂ trong hơi thở ra chủ yếu liên quan đến quá trình nào trong cơ thể?",
      answer:
        "Chuyển hóa và hô hấp tế bào",
      wrong: [
        "Kim loại hóa máu",
        "Tạo neutron",
        "Phân rã NaCl",
      ],
      explanation:
        "CO₂ là một sản phẩm của chuyển hóa tế bào và được thải qua phổi.",
    },
    {
      key: "co2-fire",
      gas: "CO₂",
      question:
        "Tính chất nào của CO₂ có ích trong một số ứng dụng chữa cháy?",
      answer:
        "Không duy trì sự cháy",
      wrong: [
        "Cháy mạnh hơn oxi",
        "Là kim loại",
        "Phản ứng nổ với mọi chất",
      ],
      explanation:
        "CO₂ không duy trì sự cháy và được dùng trong một số loại bình chữa cháy phù hợp.",
    },
  ];

  for (const item of gasFacts) {
    addQuestion(
      `chem-life-gas-${item.key}`,
      "everyday-gas",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
    );
  }

  /* =====================================================
     8. NƯỚC VÀ DUNG DỊCH
  ===================================================== */

  const waterFacts = [
    {
      key: "solvent",
      question:
        "Trong nước muối, nước đóng vai trò gì?",
      answer:
        "Dung môi",
      wrong: [
        "Chất tan",
        "Kết tủa",
        "Kim loại",
      ],
      explanation:
        "Nước hòa tan NaCl nên nước là dung môi.",
    },
    {
      key: "solute",
      question:
        "Trong dung dịch nước muối, NaCl đóng vai trò gì?",
      answer:
        "Chất tan",
      wrong: [
        "Dung môi",
        "Khí hiếm",
        "Chất xúc tác",
      ],
      explanation:
        "NaCl là chất được hòa tan trong nước.",
    },
    {
      key: "distillation",
      question:
        "Phương pháp nào có thể dùng để thu nước tinh khiết hơn từ nước muối?",
      answer:
        "Chưng cất",
      wrong: [
        "Dùng nam châm",
        "Sàng bằng rây khô",
        "Chỉ khuấy mạnh",
      ],
      explanation:
        "Chưng cất dựa vào sự bay hơi và ngưng tụ của nước để tách phần lớn chất tan không bay hơi.",
    },
    {
      key: "hard-water",
      question:
        "Nước cứng thường chứa đáng kể những ion nào?",
      answer:
        "Ca²⁺ và Mg²⁺",
      wrong: [
        "He và Ne",
        "Chỉ H₂",
        "Chỉ electron tự do",
      ],
      explanation:
        "Ion Ca²⁺ và Mg²⁺ là nguyên nhân chính gây độ cứng của nước.",
    },
  ];

  for (const item of waterFacts) {
    addQuestion(
      `chem-life-water-${item.key}`,
      "water-solution",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
    );
  }

  /* =====================================================
     9. ĐỘ TAN - NHIỆT ĐỘ
  ===================================================== */

  const solubilityStatements = [
    {
      key: "solid-general",
      question:
        "Với nhiều chất rắn hòa tan trong nước, khi tăng nhiệt độ thì độ tan thường có xu hướng nào?",
      answer:
        "Tăng",
      wrong: [
        "Luôn giảm về 0",
        "Luôn không đổi",
        "Mọi chất đều kết tủa hoàn toàn",
      ],
      explanation:
        "Độ tan của nhiều chất rắn tăng khi nhiệt độ tăng, dù không phải mọi chất đều tuân theo xu hướng này.",
    },
    {
      key: "gas-general",
      question:
        "Với nhiều chất khí hòa tan trong nước, khi tăng nhiệt độ thì độ tan thường có xu hướng nào?",
      answer:
        "Giảm",
      wrong: [
        "Luôn tăng vô hạn",
        "Luôn không đổi",
        "Biến khí thành kim loại",
      ],
      explanation:
        "Độ tan của nhiều chất khí trong nước giảm khi nhiệt độ tăng.",
    },
  ];

  for (const item of solubilityStatements) {
    addQuestion(
      `chem-life-solubility-${item.key}`,
      "solubility",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
    );
  }

  /* =====================================================
     10. pH TRONG ĐỜI SỐNG
  ===================================================== */

  const everydayPH = [
    {
      key: "lemon",
      substance: "nước chanh",
      environment: "axit",
    },
    {
      key: "vinegar",
      substance: "giấm ăn",
      environment: "axit",
    },
    {
      key: "pure-water",
      substance: "nước tinh khiết ở điều kiện gần thông thường",
      environment: "trung tính",
    },
    {
      key: "soap",
      substance: "dung dịch xà phòng thông thường",
      environment: "bazơ",
    },
    {
      key: "naoh",
      substance: "dung dịch NaOH",
      environment: "bazơ",
    },
    {
      key: "hcl",
      substance: "dung dịch HCl",
      environment: "axit",
    },
  ];

  for (const item of everydayPH) {
    addQuestion(
      `chem-life-ph-${item.key}`,
      "everyday-ph",
      `${item.substance} thường thuộc môi trường nào?`,
      item.environment,
      [
        "axit",
        "bazơ",
        "trung tính",
        "khí hiếm",
      ]
        .filter(
          value =>
            value !== item.environment,
        )
        .slice(0, 3),
      `${item.substance} thường được xếp vào môi trường ${item.environment} trong ngữ cảnh phổ thông.`,
    );
  }

  /* =====================================================
     11. QUỲ TÍM
  ===================================================== */

  const indicatorCases = [
    {
      key: "acid",
      environment: "axit",
      result: "Quỳ tím chuyển đỏ",
    },
    {
      key: "base",
      environment: "bazơ",
      result: "Quỳ tím chuyển xanh",
    },
    {
      key: "neutral",
      environment: "trung tính",
      result: "Quỳ tím không đổi màu đặc trưng",
    },
  ];

  for (const item of indicatorCases) {
    addQuestion(
      `chem-life-litmus-${item.key}`,
      "indicator",
      `Khi nhúng quỳ tím vào dung dịch ${item.environment}, hiện tượng phù hợp là gì?`,
      item.result,
      indicatorCases
        .filter(
          other =>
            other.key !== item.key,
        )
        .map(
          other =>
            other.result,
        )
        .concat(
          "Quỳ tím biến thành kim loại",
        )
        .slice(0, 3),
      `Trong môi trường ${item.environment}: ${item.result.toLowerCase()}.`,
    );
  }

  /* =====================================================
     12. PHÂN BÓN
  ===================================================== */

  const fertilizers = [
    {
      key: "nitrogen",
      type: "phân đạm",
      nutrient: "nitơ",
      symbol: "N",
    },
    {
      key: "phosphate",
      type: "phân lân",
      nutrient: "photpho",
      symbol: "P",
    },
    {
      key: "potassium",
      type: "phân kali",
      nutrient: "kali",
      symbol: "K",
    },
  ];

  for (const fertilizer of fertilizers) {
    addQuestion(
      `chem-life-fertilizer-${fertilizer.key}`,
      "fertilizer",
      `${fertilizer.type} chủ yếu cung cấp nguyên tố dinh dưỡng nào?`,
      fertilizer.nutrient,
      fertilizers
        .filter(
          item =>
            item.key !== fertilizer.key,
        )
        .map(
          item =>
            item.nutrient,
        )
        .concat("argon")
        .slice(0, 3),
      `${fertilizer.type} chủ yếu cung cấp ${fertilizer.nutrient} (${fertilizer.symbol}) cho cây.`,
    );

    addQuestion(
      `chem-life-fertilizer-symbol-${fertilizer.key}`,
      "fertilizer-symbol",
      `Ký hiệu của nguyên tố dinh dưỡng chính trong ${fertilizer.type} là gì?`,
      fertilizer.symbol,
      fertilizers
        .filter(
          item =>
            item.key !== fertilizer.key,
        )
        .map(
          item =>
            item.symbol,
        )
        .concat("Ar")
        .slice(0, 3),
      `${fertilizer.type} cung cấp chủ yếu ${fertilizer.nutrient}, ký hiệu ${fertilizer.symbol}.`,
    );
  }

  /* =====================================================
     13. ĐÁ VÔI - VÔI SỐNG - VÔI TÔI
  ===================================================== */

  const limeChemistry = [
    {
      key: "limestone-formula",
      question:
        "Thành phần chính của đá vôi là gì?",
      answer: "CaCO₃",
      wrong: [
        "CaO",
        "Ca(OH)₂",
        "NaCl",
      ],
      explanation:
        "Đá vôi có thành phần chính là canxi cacbonat CaCO₃.",
    },
    {
      key: "quicklime-formula",
      question:
        "Công thức của vôi sống là gì?",
      answer: "CaO",
      wrong: [
        "CaCO₃",
        "Ca(OH)₂",
        "NaOH",
      ],
      explanation:
        "Vôi sống là canxi oxit CaO.",
    },
    {
      key: "slaked-formula",
      question:
        "Công thức của vôi tôi là gì?",
      answer: "Ca(OH)₂",
      wrong: [
        "CaO",
        "CaCO₃",
        "KOH",
      ],
      explanation:
        "Vôi tôi là canxi hiđroxit Ca(OH)₂.",
    },
    {
      key: "quicklime-water",
      question:
        "Khi CaO phản ứng với nước, sản phẩm chính là gì?",
      answer: "Ca(OH)₂",
      wrong: [
        "CaCO₃",
        "CaCl₂",
        "NaOH",
      ],
      explanation:
        "CaO + H₂O → Ca(OH)₂.",
    },
    {
      key: "limestone-heat",
      question:
        "Khi nung CaCO₃ ở nhiệt độ thích hợp, sản phẩm chính là gì?",
      answer: "CaO và CO₂",
      wrong: [
        "Ca(OH)₂ và H₂",
        "NaCl và O₂",
        "Ca và CO",
      ],
      explanation:
        "CaCO₃ → CaO + CO₂ khi bị nhiệt phân.",
    },
  ];

  for (const item of limeChemistry) {
    addQuestion(
      `chem-life-lime-${item.key}`,
      "lime-chemistry",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
    );
  }

  /* =====================================================
     14. THỰC PHẨM VÀ HÓA HỌC
  ===================================================== */

  const foodChemistry = [
    {
      key: "refrigeration",
      question:
        "Vì sao bảo quản thực phẩm trong tủ lạnh thường giúp thực phẩm lâu hỏng hơn?",
      answer:
        "Nhiệt độ thấp làm chậm nhiều phản ứng và hoạt động của vi sinh vật",
      wrong: [
        "Tủ lạnh biến thực phẩm thành nguyên tố mới",
        "Mọi vi sinh vật biến mất ngay lập tức",
        "Nhiệt độ thấp làm mọi phản ứng nhanh hơn",
      ],
      explanation:
        "Nhiệt độ thấp thường làm giảm tốc độ nhiều quá trình hóa học, enzym và sinh học.",
    },
    {
      key: "salt-preservation",
      question:
        "Muối được sử dụng trong một số phương pháp bảo quản thực phẩm chủ yếu vì tác dụng nào?",
      answer:
        "Làm giảm hoạt độ nước và hạn chế nhiều vi sinh vật",
      wrong: [
        "Biến thực phẩm thành kim loại",
        "Tạo oxi tinh khiết liên tục",
        "Làm tăng số proton của thực phẩm",
      ],
      explanation:
        "Nồng độ muối cao có thể làm giảm lượng nước sẵn có cho nhiều vi sinh vật.",
    },
    {
      key: "sugar-preservation",
      question:
        "Nồng độ đường cao trong mứt góp phần bảo quản thực phẩm theo nguyên lý nào?",
      answer:
        "Làm giảm hoạt độ nước",
      wrong: [
        "Tạo ra kim loại",
        "Làm thực phẩm mất toàn bộ cacbon",
        "Tạo neutron mới",
      ],
      explanation:
        "Nồng độ đường cao làm giảm nước sẵn có cho nhiều vi sinh vật.",
    },
    {
      key: "vinegar-sour",
      question:
        "Chất nào tạo vị chua đặc trưng của giấm?",
      answer:
        "Axit axetic",
      wrong: [
        "NaOH",
        "CaO",
        "NaCl",
      ],
      explanation:
        "Giấm chứa axit axetic ở nồng độ thấp.",
    },
    {
      key: "carbonated-drink",
      question:
        "Khí nào tạo nên hiện tượng sủi bọt đặc trưng của nước giải khát có gas?",
      answer:
        "CO₂",
      wrong: [
        "Cl₂",
        "H₂",
        "He",
      ],
      explanation:
        "Đồ uống có gas chứa CO₂ hòa tan dưới áp suất.",
    },
  ];

  for (const item of foodChemistry) {
    addQuestion(
      `chem-life-food-${item.key}`,
      "food-chemistry",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
    );
  }

  /* =====================================================
     15. XÀ PHÒNG VÀ CHẤT TẨY RỬA
  ===================================================== */

  const cleaningFacts = [
    {
      key: "soap-oil",
      question:
        "Xà phòng giúp loại bỏ dầu mỡ khỏi bề mặt chủ yếu nhờ cơ chế nào?",
      answer:
        "Giúp phân tán dầu mỡ vào nước",
      wrong: [
        "Biến dầu thành sắt",
        "Làm nước biến mất",
        "Tạo proton mới",
      ],
      explanation:
        "Chất hoạt động bề mặt có phần tương tác với dầu mỡ và phần tương tác với nước, giúp dầu mỡ phân tán.",
    },
    {
      key: "detergent-water",
      question:
        "Vai trò quan trọng của chất hoạt động bề mặt trong chất tẩy rửa là gì?",
      answer:
        "Giảm sức căng bề mặt và hỗ trợ phân tán chất bẩn",
      wrong: [
        "Tăng số neutron của nước",
        "Biến nước thành kim loại",
        "Loại bỏ toàn bộ oxi khỏi nước",
      ],
      explanation:
        "Chất hoạt động bề mặt giúp nước tiếp xúc bề mặt tốt hơn và hỗ trợ cuốn chất bẩn.",
    },
    {
      key: "bleach-mixing",
      question:
        "Vì sao không nên tự ý trộn các chất tẩy rửa gia dụng?",
      answer:
        "Có thể tạo phản ứng hoặc khí nguy hiểm",
      wrong: [
        "Vì mọi chất tẩy đều biến thành vàng",
        "Vì hỗn hợp luôn đóng băng",
        "Vì chúng làm mất trọng lực",
      ],
      explanation:
        "Một số hóa chất gia dụng có thể phản ứng với nhau và giải phóng khí nguy hiểm.",
    },
  ];

  for (const item of cleaningFacts) {
    addQuestion(
      `chem-life-cleaning-${item.key}`,
      "cleaning-chemistry",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
    );
  }

  /* =====================================================
     16. MÔI TRƯỜNG
  ===================================================== */

  const environmentalFacts = [
    {
      key: "greenhouse-co2",
      question:
        "Khí nào sau đây là khí nhà kính quan trọng?",
      answer: "CO₂",
      wrong: [
        "He",
        "Ne",
        "Ar",
      ],
      explanation:
        "CO₂ hấp thụ bức xạ hồng ngoại và góp phần vào hiệu ứng nhà kính.",
    },
    {
      key: "acid-rain-so2",
      question:
        "Khí nào có thể góp phần hình thành mưa axit?",
      answer: "SO₂",
      wrong: [
        "He",
        "Ne",
        "Ar",
      ],
      explanation:
        "SO₂ có thể bị oxi hóa trong khí quyển và tạo các chất có tính axit.",
    },
    {
      key: "ozone",
      question:
        "Ozone ở tầng bình lưu có vai trò quan trọng nào?",
      answer:
        "Hấp thụ nhiều bức xạ tử ngoại có hại",
      wrong: [
        "Ngăn toàn bộ ánh sáng Mặt Trời",
        "Biến nitơ thành vàng",
        "Loại bỏ toàn bộ CO₂",
      ],
      explanation:
        "Tầng ozone hấp thụ mạnh nhiều bước sóng tử ngoại có hại.",
    },
    {
      key: "particulate",
      question:
        "Bụi mịn trong không khí chủ yếu được xem là vấn đề thuộc loại ô nhiễm nào?",
      answer:
        "Ô nhiễm không khí",
      wrong: [
        "Ô nhiễm ánh sáng duy nhất",
        "Ô nhiễm tiếng ồn duy nhất",
        "Không phải ô nhiễm",
      ],
      explanation:
        "Bụi mịn là một thành phần quan trọng của ô nhiễm không khí.",
    },
    {
      key: "wastewater",
      question:
        "Nước thải chứa hóa chất không nên xả trực tiếp ra môi trường chủ yếu vì sao?",
      answer:
        "Có thể gây ô nhiễm và ảnh hưởng sinh vật",
      wrong: [
        "Vì nước thải luôn biến thành vàng",
        "Vì nước thải không có phân tử",
        "Vì nước thải luôn là nước tinh khiết",
      ],
      explanation:
        "Các chất ô nhiễm trong nước thải có thể gây hại hệ sinh thái và chất lượng nguồn nước.",
    },
  ];

  for (const item of environmentalFacts) {
    addQuestion(
      `chem-life-environment-${item.key}`,
      "environmental-chemistry",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
    );
  }

  /* =====================================================
     17. AN TOÀN PHÒNG THÍ NGHIỆM
  ===================================================== */

  const labSafety = [
    {
      key: "goggles",
      situation:
        "thực hiện thí nghiệm có nguy cơ hóa chất bắn vào mắt",
      action:
        "Đeo kính bảo hộ",
    },
    {
      key: "label",
      situation:
        "chuẩn bị sử dụng một chai hóa chất",
      action:
        "Đọc kỹ nhãn hóa chất",
    },
    {
      key: "taste",
      situation:
        "muốn nhận biết một hóa chất chưa rõ",
      action:
        "Không nếm hóa chất",
    },
    {
      key: "smell",
      situation:
        "cần kiểm tra mùi theo hướng dẫn thí nghiệm",
      action:
        "Không đưa mũi sát miệng lọ để ngửi trực tiếp",
    },
    {
      key: "spill",
      situation:
        "làm đổ hóa chất trong phòng thí nghiệm",
      action:
        "Báo người phụ trách và xử lý theo quy trình an toàn",
    },
    {
      key: "broken-glass",
      situation:
        "phát hiện dụng cụ thủy tinh bị nứt",
      action:
        "Không tiếp tục sử dụng",
    },
  ];

  for (const item of labSafety) {
    addQuestion(
      `chem-life-lab-${item.key}`,
      "lab-safety",
      `Khi ${item.situation}, hành động nào phù hợp nhất?`,
      item.action,
      [
        "Bỏ qua mọi quy tắc an toàn",
        "Dùng tay trần xử lý mọi hóa chất",
        "Tự ý trộn thêm hóa chất khác",
      ],
      `Trong tình huống này nên: ${item.action}.`,
    );
  }

  /* =====================================================
     18. DỤNG CỤ PHÒNG THÍ NGHIỆM
  ===================================================== */

  const labEquipment = [
    {
      key: "test-tube",
      name: "ống nghiệm",
      use: "chứa hoặc thực hiện phản ứng với lượng nhỏ hóa chất",
    },
    {
      key: "beaker",
      name: "cốc thủy tinh",
      use: "chứa, trộn hoặc đun chất lỏng",
    },
    {
      key: "cylinder",
      name: "ống đong",
      use: "đo thể tích chất lỏng",
    },
    {
      key: "balance",
      name: "cân",
      use: "đo khối lượng mẫu",
    },
    {
      key: "thermometer",
      name: "nhiệt kế",
      use: "đo nhiệt độ",
    },
    {
      key: "funnel",
      name: "phễu",
      use: "hỗ trợ rót hoặc lọc chất lỏng",
    },
  ];

  for (const equipment of labEquipment) {
    addQuestion(
      `chem-life-equipment-${equipment.key}`,
      "lab-equipment",
      `${equipment.name} thường được dùng để làm gì?`,
      equipment.use,
      labEquipment
        .filter(
          item =>
            item.key !== equipment.key,
        )
        .sort(
          (a, b) =>
            hash(
              equipment.key +
                a.key,
            ) -
            hash(
              equipment.key +
                b.key,
            ),
        )
        .slice(0, 3)
        .map(item => item.use),
      `${equipment.name} thường dùng để ${equipment.use}.`,
    );
  }

  /* =====================================================
     19. BIẾN ĐỔI VẬT LÝ / HÓA HỌC
  ===================================================== */

  const changes = [
    {
      key: "ice-melting",
      situation: "nước đá tan thành nước",
      type: "biến đổi vật lý",
    },
    {
      key: "water-boiling",
      situation: "nước sôi tạo hơi nước",
      type: "biến đổi vật lý",
    },
    {
      key: "salt-dissolve",
      situation: "NaCl hòa tan trong nước",
      type: "biến đổi vật lý",
    },
    {
      key: "iron-rust",
      situation: "sắt để lâu ngoài không khí ẩm bị gỉ",
      type: "biến đổi hóa học",
    },
    {
      key: "wood-burning",
      situation: "gỗ cháy",
      type: "biến đổi hóa học",
    },
    {
      key: "methane-burning",
      situation: "metan cháy trong oxi",
      type: "biến đổi hóa học",
    },
    {
      key: "caco3-heating",
      situation: "CaCO₃ bị nhiệt phân tạo CaO và CO₂",
      type: "biến đổi hóa học",
    },
    {
      key: "sugar-dissolve",
      situation: "đường hòa tan trong nước",
      type: "biến đổi vật lý",
    },
  ];

  for (const change of changes) {
    addQuestion(
      `chem-life-change-${change.key}`,
      "physical-chemical-change",
      `Hiện tượng "${change.situation}" thuộc loại biến đổi nào?`,
      change.type,
      [
        "biến đổi vật lý",
        "biến đổi hóa học",
        "phản ứng hạt nhân",
        "không có biến đổi",
      ]
        .filter(
          value =>
            value !== change.type,
        )
        .slice(0, 3),
      `${change.situation} được xếp vào ${change.type}.`,
    );
  }

  /* =====================================================
     20. NHẬN BIẾT DẤU HIỆU PHẢN ỨNG
  ===================================================== */

  const reactionSigns = [
    {
      key: "gas",
      observation:
        "xuất hiện bọt khí do chất khí mới tạo thành",
      sign:
        "Có thể là dấu hiệu phản ứng hóa học",
    },
    {
      key: "precipitate",
      observation:
        "xuất hiện chất rắn không tan mới trong dung dịch",
      sign:
        "Có thể là dấu hiệu tạo kết tủa",
    },
    {
      key: "color",
      observation:
        "màu sắc thay đổi do hình thành chất mới",
      sign:
        "Có thể là dấu hiệu phản ứng hóa học",
    },
    {
      key: "temperature",
      observation:
        "nhiệt độ thay đổi đáng kể mà không do nguồn nhiệt ngoài trực tiếp",
      sign:
        "Có thể liên quan đến phản ứng tỏa nhiệt hoặc thu nhiệt",
    },
  ];

  for (const sign of reactionSigns) {
    addQuestion(
      `chem-life-reaction-sign-${sign.key}`,
      "reaction-observation",
      `Trong thí nghiệm thấy ${sign.observation}. Nhận xét nào phù hợp?`,
      sign.sign,
      [
        "Chắc chắn không có phản ứng",
        "Nguyên tử đã biến mất",
        "Mọi chất đã biến thành kim loại",
      ],
      `${sign.observation} ${sign.sign.toLowerCase()}.`,
    );
  }

  /* =====================================================
     21. MUỐI ĂN - NaCl
  ===================================================== */

  for (
    const mass of [
      5,
      10,
      20,
      25,
      50,
      100,
      200,
      500,
    ]
  ) {
    const moles = Number(
      (mass / 58.5).toFixed(2),
    );

    addQuestion(
      `chem-life-nacl-moles-${mass}`,
      "everyday-calculation",
      `${mass} g NaCl tương ứng xấp xỉ bao nhiêu mol? Biết M(NaCl) = 58,5 g/mol.`,
      `${moles} mol`,
      [
        `${Number(
          (moles * 2).toFixed(2),
        )} mol`,
        `${Number(
          Math.max(
            0.01,
            moles / 2,
          ).toFixed(2),
        )} mol`,
        `${Number(
          (moles + 1).toFixed(2),
        )} mol`,
      ],
      `n = m/M = ${mass}/58,5 ≈ ${moles} mol.`,
    );
  }

  /* =====================================================
     22. PHA DUNG DỊCH MUỐI ĐỜI SỐNG
  ===================================================== */

  for (
    const totalMass of [
      100,
      200,
      250,
      500,
      1000,
    ]
  ) {
    for (
      const percent of [
        1,
        2,
        5,
        10,
      ]
    ) {
      const saltMass =
        totalMass *
        percent /
        100;

      const waterMass =
        totalMass -
        saltMass;

      addQuestion(
        `chem-life-salt-solution-${totalMass}-${percent}`,
        "everyday-solution-calculation",
        `Muốn pha ${totalMass} g dung dịch NaCl ${percent}% theo khối lượng, cần bao nhiêu gam NaCl?`,
        `${saltMass} g`,
        [
          `${waterMass} g`,
          `${saltMass * 2} g`,
          `${totalMass} g`,
        ],
        `m(NaCl) = ${percent}% × ${totalMass} = ${saltMass} g.`,
      );

      addQuestion(
        `chem-life-salt-water-${totalMass}-${percent}`,
        "everyday-solution-calculation",
        `Để pha ${totalMass} g dung dịch NaCl ${percent}% từ NaCl và nước, cần khoảng bao nhiêu gam nước?`,
        `${waterMass} g`,
        [
          `${saltMass} g`,
          `${totalMass} g`,
          `${Number(
            (
              waterMass / 2
            ).toFixed(2),
          )} g`,
        ],
        `Khối lượng NaCl là ${saltMass} g nên khối lượng nước = ${totalMass} - ${saltMass} = ${waterMass} g.`,
      );
    }
  }

  /* =====================================================
     23. CO2 TỪ ĐỐT CHÁY METAN
  ===================================================== */

  for (
    let methaneMol = 1;
    methaneMol <= 30;
    methaneMol++
  ) {
    const oxygenMol =
      methaneMol * 2;

    const co2Mol =
      methaneMol;

    const waterMol =
      methaneMol * 2;

    addQuestion(
      `chem-life-methane-o2-${methaneMol}`,
      "fuel-calculation",
      `Đốt cháy hoàn toàn ${methaneMol} mol CH₄ theo CH₄ + 2O₂ → CO₂ + 2H₂O. Cần bao nhiêu mol O₂?`,
      `${oxygenMol} mol`,
      [
        `${methaneMol} mol`,
        `${methaneMol * 3} mol`,
        `${oxygenMol + 1} mol`,
      ],
      `Tỉ lệ CH₄ : O₂ = 1 : 2 nên cần ${oxygenMol} mol O₂.`,
    );

    addQuestion(
      `chem-life-methane-co2-${methaneMol}`,
      "fuel-calculation",
      `Đốt cháy hoàn toàn ${methaneMol} mol CH₄ tạo bao nhiêu mol CO₂?`,
      `${co2Mol} mol`,
      [
        `${oxygenMol} mol`,
        `${methaneMol * 3} mol`,
        `${methaneMol + 1} mol`,
      ],
      `Tỉ lệ CH₄ : CO₂ = 1 : 1 nên tạo ${co2Mol} mol CO₂.`,
    );

    addQuestion(
      `chem-life-methane-water-${methaneMol}`,
      "fuel-calculation",
      `Đốt cháy hoàn toàn ${methaneMol} mol CH₄ tạo bao nhiêu mol H₂O?`,
      `${waterMol} mol`,
      [
        `${methaneMol} mol`,
        `${methaneMol * 3} mol`,
        `${waterMol + 1} mol`,
      ],
      `Tỉ lệ CH₄ : H₂O = 1 : 2 nên tạo ${waterMol} mol H₂O.`,
    );
  }

  /* =====================================================
     24. ĐÁ VÔI TRONG THỰC TẾ
  ===================================================== */

  for (
    const mass of [
      10,
      20,
      50,
      100,
      200,
      500,
      1000,
    ]
  ) {
    const moles =
      Number(
        (mass / 100).toFixed(2),
      );

    const caoMass =
      Number(
        (moles * 56).toFixed(2),
      );

    const co2Mass =
      Number(
        (moles * 44).toFixed(2),
      );

    addQuestion(
      `chem-life-limestone-mole-${mass}`,
      "limestone-calculation",
      `${mass} g CaCO₃ tinh khiết chứa bao nhiêu mol CaCO₃? Biết M(CaCO₃) = 100 g/mol.`,
      `${moles} mol`,
      [
        `${Number(
          (moles * 2).toFixed(2),
        )} mol`,
        `${Number(
          Math.max(
            0.01,
            moles / 2,
          ).toFixed(2),
        )} mol`,
        `${Number(
          (moles + 1).toFixed(2),
        )} mol`,
      ],
      `n = m/M = ${mass}/100 = ${moles} mol.`,
    );

    addQuestion(
      `chem-life-limestone-cao-${mass}`,
      "limestone-calculation",
      `Nung hoàn toàn ${mass} g CaCO₃ tinh khiết theo CaCO₃ → CaO + CO₂. Khối lượng CaO lý thuyết thu được là bao nhiêu?`,
      `${caoMass} g`,
      [
        `${co2Mass} g`,
        `${mass} g`,
        `${Number(
          (caoMass * 2).toFixed(2),
        )} g`,
      ],
      `${moles} mol CaCO₃ tạo ${moles} mol CaO. m(CaO) = ${moles} × 56 = ${caoMass} g.`,
    );

    addQuestion(
      `chem-life-limestone-co2-${mass}`,
      "limestone-calculation",
      `Nung hoàn toàn ${mass} g CaCO₃ tinh khiết theo CaCO₃ → CaO + CO₂. Khối lượng CO₂ lý thuyết tạo ra là bao nhiêu?`,
      `${co2Mass} g`,
      [
        `${caoMass} g`,
        `${mass} g`,
        `${Number(
          (co2Mass * 2).toFixed(2),
        )} g`,
      ],
      `${moles} mol CaCO₃ tạo ${moles} mol CO₂. m(CO₂) = ${moles} × 44 = ${co2Mass} g.`,
    );
  }

  /* =====================================================
     25. TRUNG HÒA TRONG TÌNH HUỐNG ĐƠN GIẢN
  ===================================================== */

  for (
    let amount = 1;
    amount <= 50;
    amount++
  ) {
    addQuestion(
      `chem-life-neutral-hcl-${amount}`,
      "neutralization-calculation",
      `Có ${amount} mmol HCl. Theo HCl + NaOH → NaCl + H₂O, cần bao nhiêu mmol NaOH để phản ứng vừa đủ?`,
      `${amount} mmol`,
      [
        `${amount * 2} mmol`,
        `${amount + 1} mmol`,
        `${amount + 5} mmol`,
      ],
      `HCl và NaOH phản ứng theo tỉ lệ mol 1 : 1 nên cần ${amount} mmol NaOH.`,
    );
  }

  for (
    let amount = 1;
    amount <= 50;
    amount++
  ) {
    const naoh =
      amount * 2;

    addQuestion(
      `chem-life-neutral-h2so4-${amount}`,
      "neutralization-calculation",
      `Có ${amount} mmol H₂SO₄. Theo H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, cần bao nhiêu mmol NaOH?`,
      `${naoh} mmol`,
      [
        `${amount} mmol`,
        `${amount * 3} mmol`,
        `${naoh + 1} mmol`,
      ],
      `Tỉ lệ H₂SO₄ : NaOH = 1 : 2 nên ${amount} mmol H₂SO₄ cần ${naoh} mmol NaOH.`,
    );
  }

  /* =====================================================
     26. NỒNG ĐỘ MOL TRONG TÌNH HUỐNG THỰC TẾ
  ===================================================== */

  for (
    const amount of [
      0.1,
      0.2,
      0.5,
      1,
      1.5,
      2,
    ]
  ) {
    for (
      const volume of [
        0.5,
        1,
        2,
        2.5,
        5,
      ]
    ) {
      const concentration =
        Number(
          (
            amount /
            volume
          ).toFixed(2),
        );

      addQuestion(
        `chem-life-molarity-${String(
          amount,
        ).replace(".", "_")}-${String(
          volume,
        ).replace(".", "_")}`,
        "solution-concentration",
        `Một dung dịch chứa ${amount} mol chất tan trong ${volume} L dung dịch. Nồng độ mol bằng bao nhiêu?`,
        `${concentration} mol/L`,
        [
          `${Number(
            (
              concentration * 2
            ).toFixed(2),
          )} mol/L`,
          `${Number(
            (
              concentration / 2
            ).toFixed(2),
          )} mol/L`,
          `${Number(
            (
              concentration + 1
            ).toFixed(2),
          )} mol/L`,
        ],
        `C = n/V = ${amount}/${volume} = ${concentration} mol/L.`,
      );
    }
  }

  /* =====================================================
     27. NHIỆT ĐỘ VÀ TỐC ĐỘ PHẢN ỨNG
  ===================================================== */

  const reactionRateCases = [
    {
      key: "temperature",
      action:
        "tăng nhiệt độ trong giới hạn thích hợp",
      result:
        "tốc độ phản ứng thường tăng",
      reason:
        "các tiểu phân chuyển động nhanh hơn và số va chạm hiệu quả thường tăng",
    },
    {
      key: "surface",
      action:
        "nghiền nhỏ chất rắn phản ứng",
      result:
        "tốc độ phản ứng thường tăng",
      reason:
        "diện tích bề mặt tiếp xúc tăng",
    },
    {
      key: "concentration",
      action:
        "tăng nồng độ chất phản ứng trong nhiều hệ dung dịch",
      result:
        "tốc độ phản ứng thường tăng",
      reason:
        "số va chạm giữa các tiểu phân có thể tăng",
    },
    {
      key: "catalyst",
      action:
        "thêm chất xúc tác thích hợp",
      result:
        "tốc độ phản ứng có thể tăng",
      reason:
        "chất xúc tác cung cấp con đường phản ứng có năng lượng hoạt hóa thấp hơn",
    },
  ];

  for (const item of reactionRateCases) {
    addQuestion(
      `chem-life-rate-${item.key}`,
      "reaction-rate",
      `Khi ${item.action}, điều gì thường xảy ra?`,
      item.result,
      [
        "mọi phản ứng đều dừng ngay",
        "nguyên tố biến thành nguyên tố khác",
        "khối lượng mol của mọi chất bằng 0",
      ],
      `${item.result} vì ${item.reason}.`,
    );
  }

  /* =====================================================
     28. HIỆN TƯỢNG KẾT TỦA
  ===================================================== */

  const precipitates = [
    {
      key: "agcl",
      reaction:
        "AgNO₃ + NaCl",
      precipitate: "AgCl",
    },
    {
      key: "baso4",
      reaction:
        "BaCl₂ + Na₂SO₄",
      precipitate: "BaSO₄",
    },
    {
      key: "caco3",
      reaction:
        "CaCl₂ + Na₂CO₃",
      precipitate: "CaCO₃",
    },
  ];

  for (const item of precipitates) {
    addQuestion(
      `chem-life-precipitate-${item.key}`,
      "precipitate",
      `Khi trộn dung dịch chứa các chất ${item.reaction}, chất kết tủa thường được xét trong bài tập phổ thông là gì?`,
      item.precipitate,
      precipitates
        .filter(
          other =>
            other.key !== item.key,
        )
        .map(
          other =>
            other.precipitate,
        )
        .concat("NaCl")
        .slice(0, 3),
      `Trong phản ứng này tạo chất ít tan ${item.precipitate}.`,
    );
  }

  /* =====================================================
     29. MÀU SẮC MỘT SỐ CHẤT
  ===================================================== */

  const substanceColors = [
    {
      key: "cuso4-solution",
      substance:
        "dung dịch CuSO₄",
      color: "xanh",
    },
    {
      key: "agcl",
      substance:
        "kết tủa AgCl",
      color: "trắng",
    },
    {
      key: "copper",
      substance:
        "kim loại đồng",
      color: "đỏ đồng",
    },
    {
      key: "sulfur",
      substance:
        "lưu huỳnh",
      color: "vàng",
    },
  ];

  for (const item of substanceColors) {
    addQuestion(
      `chem-life-color-${item.key}`,
      "substance-color",
      `${item.substance} thường có màu nào trong mô tả phổ thông?`,
      item.color,
      substanceColors
        .filter(
          other =>
            other.key !== item.key,
        )
        .map(
          other =>
            other.color,
        )
        .slice(0, 3),
      `${item.substance} thường được mô tả có màu ${item.color}.`,
    );
  }

  /* =====================================================
     30. NHẬN DIỆN CHẤT TỪ ỨNG DỤNG
  ===================================================== */

  const applicationQuestions = [
    {
      key: "oxygen",
      application:
        "khí cần cho hô hấp và hỗ trợ sự cháy",
      substance: "O₂",
    },
    {
      key: "salt",
      application:
        "thành phần chính của muối ăn tinh khiết",
      substance: "NaCl",
    },
    {
      key: "limestone",
      application:
        "thành phần chính của đá vôi",
      substance: "CaCO₃",
    },
    {
      key: "quicklime",
      application:
        "chất được gọi là vôi sống",
      substance: "CaO",
    },
    {
      key: "water",
      application:
        "chất lỏng phổ biến có công thức gồm hai H và một O",
      substance: "H₂O",
    },
    {
      key: "methane",
      application:
        "thành phần chính của nhiều nguồn khí thiên nhiên",
      substance: "CH₄",
    },
    {
      key: "carbon-dioxide",
      application:
        "khí tạo gas cho nhiều loại nước giải khát",
      substance: "CO₂",
    },
    {
      key: "baking-soda",
      application:
        "chất thường gọi là baking soda",
      substance: "NaHCO₃",
    },
  ];

  for (const item of applicationQuestions) {
    addQuestion(
      `chem-life-application-${item.key}`,
      "application-identification",
      `Chất nào phù hợp với mô tả: ${item.application}?`,
      item.substance,
      applicationQuestions
        .filter(
          other =>
            other.key !== item.key,
        )
        .sort(
          (a, b) =>
            hash(
              item.key +
                a.substance,
            ) -
            hash(
              item.key +
                b.substance,
            ),
        )
        .slice(0, 3)
        .map(
          other =>
            other.substance,
        ),
      `Chất phù hợp là ${item.substance}.`,
    );
  }

  return questions;
}

/* =========================================================
   NGÂN HÀNG KIẾN THỨC HÓA HỌC MỞ RỘNG
   =========================================================
   Bao gồm:
   - Lịch sử hóa học
   - Nguyên tử
   - Bảng tuần hoàn
   - Liên kết hóa học
   - Phản ứng
   - Axit, bazơ, muối
   - Oxi hóa - khử
   - Dung dịch
   - Chất khí
   - Hóa hữu cơ
   - Hóa học đời sống
   - Môi trường
   - Phòng thí nghiệm
   - Hiện tượng thực tế
========================================================= */

type ChemistryTheoryDraft = {
  id: string;
  topic: string;
  questionType: string;
  difficulty: QuestionDifficulty;
  question: string;
  correctAnswer: string | number;
  distractors: Array<string | number>;
  explanation: string;
  fact?: string;
};

const chemistryTheoryData:
  ChemistryTheoryDraft[] = [

  /* =====================================================
     LỊCH SỬ HÓA HỌC
  ===================================================== */

  {
    id: "chem-theory-history-periodic-mendeleev",
    topic: "atomic-periodic-table",
    questionType: "history-scientist",
    difficulty: "easy",
    question:
      "Nhà khoa học nào nổi tiếng với việc xây dựng bảng tuần hoàn các nguyên tố hóa học vào thế kỷ XIX?",
    correctAnswer:
      "Dmitri Mendeleev",
    distractors: [
      "Isaac Newton",
      "Michael Faraday",
      "Albert Einstein",
    ],
    explanation:
      "Dmitri Mendeleev công bố một dạng bảng tuần hoàn có ảnh hưởng lớn vào năm 1869 và dự đoán tính chất của một số nguyên tố chưa được phát hiện.",
  },

  {
    id: "chem-theory-history-periodic-year",
    topic: "atomic-periodic-table",
    questionType: "history-year",
    difficulty: "medium",
    question:
      "Mendeleev công bố dạng bảng tuần hoàn nổi tiếng của mình vào khoảng năm nào?",
    correctAnswer:
      "1869",
    distractors: [
      "1669",
      "1769",
      "1969",
    ],
    explanation:
      "Mendeleev công bố hệ thống tuần hoàn của mình vào năm 1869.",
  },

  {
    id: "chem-theory-history-electron-thomson",
    topic: "atomic-periodic-table",
    questionType: "history-discovery",
    difficulty: "easy",
    question:
      "Nhà khoa học nào được ghi nhận phát hiện electron qua nghiên cứu tia catot?",
    correctAnswer:
      "J. J. Thomson",
    distractors: [
      "Ernest Rutherford",
      "James Chadwick",
      "Niels Bohr",
    ],
    explanation:
      "J. J. Thomson công bố kết quả về electron vào năm 1897.",
  },

  {
    id: "chem-theory-history-electron-year",
    topic: "atomic-periodic-table",
    questionType: "history-year",
    difficulty: "hard",
    question:
      "J. J. Thomson công bố phát hiện electron vào năm nào?",
    correctAnswer:
      "1897",
    distractors: [
      "1807",
      "1911",
      "1932",
    ],
    explanation:
      "Các thí nghiệm tia catot của Thomson dẫn đến việc nhận diện electron năm 1897.",
  },

  {
    id: "chem-theory-history-nucleus-rutherford",
    topic: "atomic-periodic-table",
    questionType: "history-discovery",
    difficulty: "medium",
    question:
      "Nhà khoa học nào gắn với khám phá hạt nhân nguyên tử thông qua thí nghiệm lá vàng?",
    correctAnswer:
      "Ernest Rutherford",
    distractors: [
      "J. J. Thomson",
      "Dmitri Mendeleev",
      "Robert Boyle",
    ],
    explanation:
      "Thí nghiệm tán xạ hạt alpha dẫn Rutherford đến mô hình nguyên tử có hạt nhân rất nhỏ và mang điện dương.",
  },

  {
    id: "chem-theory-history-neutron-chadwick",
    topic: "atomic-periodic-table",
    questionType: "history-discovery",
    difficulty: "medium",
    question:
      "Ai được ghi nhận phát hiện neutron?",
    correctAnswer:
      "James Chadwick",
    distractors: [
      "Niels Bohr",
      "J. J. Thomson",
      "Antoine Lavoisier",
    ],
    explanation:
      "James Chadwick công bố phát hiện neutron năm 1932.",
  },

  {
    id: "chem-theory-history-lavoisier",
    topic: "atomic-periodic-table",
    questionType: "history-scientist",
    difficulty: "medium",
    question:
      "Nhà khoa học nào thường được xem là một trong những người đặt nền móng cho hóa học hiện đại?",
    correctAnswer:
      "Antoine Lavoisier",
    distractors: [
      "Galileo Galilei",
      "Charles Darwin",
      "Nikola Tesla",
    ],
    explanation:
      "Lavoisier có đóng góp lớn vào định lượng hóa học, nghiên cứu sự cháy và hệ thống danh pháp hóa học.",
  },

  {
    id: "chem-theory-history-avogadro",
    topic: "atomic-periodic-table",
    questionType: "history-scientist",
    difficulty: "medium",
    question:
      "Hằng số Avogadro được đặt theo tên nhà khoa học nào?",
    correctAnswer:
      "Amedeo Avogadro",
    distractors: [
      "Robert Boyle",
      "John Dalton",
      "Joseph Priestley",
    ],
    explanation:
      "Tên hằng số Avogadro nhằm tưởng nhớ Amedeo Avogadro và đóng góp của ông cho lý thuyết phân tử.",
  },

  {
    id: "chem-theory-history-dalton",
    topic: "atomic-periodic-table",
    questionType: "history-theory",
    difficulty: "medium",
    question:
      "Nhà khoa học nào nổi tiếng với thuyết nguyên tử hiện đại đầu thế kỷ XIX?",
    correctAnswer:
      "John Dalton",
    distractors: [
      "James Watt",
      "Michael Faraday",
      "Louis Pasteur",
    ],
    explanation:
      "John Dalton phát triển một lý thuyết nguyên tử có ảnh hưởng lớn vào đầu thế kỷ XIX.",
  },

  {
    id: "chem-theory-history-bohr",
    topic: "atomic-periodic-table",
    questionType: "history-model",
    difficulty: "medium",
    question:
      "Mô hình nguyên tử với electron ở các mức năng lượng xác định thường gắn với nhà khoa học nào?",
    correctAnswer:
      "Niels Bohr",
    distractors: [
      "Mendeleev",
      "Lavoisier",
      "Chadwick",
    ],
    explanation:
      "Niels Bohr đề xuất mô hình nguyên tử năm 1913 với các trạng thái năng lượng lượng tử hóa.",
  },

  /* =====================================================
     CẤU TẠO NGUYÊN TỬ
  ===================================================== */

  {
    id: "chem-theory-atomic-proton-charge",
    topic: "atomic-periodic-table",
    questionType: "atomic-particle-charge",
    difficulty: "easy",
    question:
      "Proton mang điện tích gì?",
    correctAnswer:
      "Điện tích dương",
    distractors: [
      "Điện tích âm",
      "Không mang điện",
      "Có thể dương hoặc âm tùy nguyên tố",
    ],
    explanation:
      "Proton mang một đơn vị điện tích nguyên tố dương.",
  },

  {
    id: "chem-theory-atomic-electron-charge",
    topic: "atomic-periodic-table",
    questionType: "atomic-particle-charge",
    difficulty: "easy",
    question:
      "Electron mang điện tích gì?",
    correctAnswer:
      "Điện tích âm",
    distractors: [
      "Điện tích dương",
      "Không mang điện",
      "Luôn trung hòa",
    ],
    explanation:
      "Electron mang một đơn vị điện tích nguyên tố âm.",
  },

  {
    id: "chem-theory-atomic-neutron-charge",
    topic: "atomic-periodic-table",
    questionType: "atomic-particle-charge",
    difficulty: "easy",
    question:
      "Neutron có điện tích như thế nào?",
    correctAnswer:
      "Không mang điện",
    distractors: [
      "Mang điện dương",
      "Mang điện âm",
      "Mang hai điện tích dương",
    ],
    explanation:
      "Neutron là hạt trung hòa về điện.",
  },

  {
    id: "chem-theory-atomic-nucleus-components",
    topic: "atomic-periodic-table",
    questionType: "atomic-nucleus",
    difficulty: "easy",
    question:
      "Hạt nhân của phần lớn nguyên tử được cấu tạo chủ yếu từ những hạt nào?",
    correctAnswer:
      "Proton và neutron",
    distractors: [
      "Electron và photon",
      "Chỉ electron",
      "Electron và neutron",
    ],
    explanation:
      "Hạt nhân chứa proton và neutron, ngoại trừ đồng vị proti của hiđro chỉ có một proton.",
  },

  {
    id: "chem-theory-atomic-number-definition",
    topic: "atomic-periodic-table",
    questionType: "atomic-definition",
    difficulty: "easy",
    question:
      "Số hiệu nguyên tử Z của một nguyên tố bằng số hạt nào trong hạt nhân?",
    correctAnswer:
      "Số proton",
    distractors: [
      "Số neutron",
      "Tổng proton và neutron",
      "Số lớp electron",
    ],
    explanation:
      "Số hiệu nguyên tử Z được xác định bởi số proton trong hạt nhân.",
  },

  {
    id: "chem-theory-atomic-mass-number-definition",
    topic: "atomic-periodic-table",
    questionType: "atomic-definition",
    difficulty: "easy",
    question:
      "Số khối A bằng tổng của những hạt nào?",
    correctAnswer:
      "Proton và neutron",
    distractors: [
      "Proton và electron",
      "Neutron và electron",
      "Chỉ proton",
    ],
    explanation:
      "A = Z + N, tức số proton cộng số neutron.",
  },

  {
    id: "chem-theory-atomic-isotope-definition",
    topic: "atomic-periodic-table",
    questionType: "atomic-isotope",
    difficulty: "medium",
    question:
      "Các đồng vị của cùng một nguyên tố có đặc điểm nào?",
    correctAnswer:
      "Cùng số proton nhưng khác số neutron",
    distractors: [
      "Khác số proton nhưng cùng số neutron",
      "Khác cả proton và electron trong mọi trường hợp",
      "Luôn có cùng số khối",
    ],
    explanation:
      "Đồng vị thuộc cùng nguyên tố nên có cùng Z nhưng số neutron khác nhau.",
  },

  {
    id: "chem-theory-atomic-ion-definition",
    topic: "atomic-periodic-table",
    questionType: "atomic-ion",
    difficulty: "easy",
    question:
      "Ion là gì?",
    correctAnswer:
      "Hạt mang điện do nguyên tử hoặc nhóm nguyên tử nhận hay mất electron",
    distractors: [
      "Mọi nguyên tử trung hòa",
      "Chỉ là neutron tự do",
      "Một loại photon",
    ],
    explanation:
      "Sự mất hoặc nhận electron tạo ra ion mang điện.",
  },

  {
    id: "chem-theory-atomic-cation",
    topic: "atomic-periodic-table",
    questionType: "atomic-ion",
    difficulty: "easy",
    question:
      "Cation là ion mang điện tích gì?",
    correctAnswer:
      "Điện tích dương",
    distractors: [
      "Điện tích âm",
      "Không mang điện",
      "Luôn có điện tích bằng 0",
    ],
    explanation:
      "Cation thường hình thành khi nguyên tử hoặc nhóm nguyên tử mất electron.",
  },

  {
    id: "chem-theory-atomic-anion",
    topic: "atomic-periodic-table",
    questionType: "atomic-ion",
    difficulty: "easy",
    question:
      "Anion là ion mang điện tích gì?",
    correctAnswer:
      "Điện tích âm",
    distractors: [
      "Điện tích dương",
      "Không mang điện",
      "Chỉ mang điện khi nung nóng",
    ],
    explanation:
      "Anion hình thành khi nguyên tử hoặc nhóm nguyên tử nhận thêm electron.",
  },

  /* =====================================================
     BẢNG TUẦN HOÀN
  ===================================================== */

  {
    id: "chem-theory-periodic-modern-order",
    topic: "atomic-periodic-table",
    questionType: "periodic-principle",
    difficulty: "easy",
    question:
      "Bảng tuần hoàn hiện đại sắp xếp các nguyên tố chủ yếu theo đại lượng nào tăng dần?",
    correctAnswer:
      "Số hiệu nguyên tử",
    distractors: [
      "Khối lượng riêng",
      "Nhiệt độ nóng chảy",
      "Số neutron",
    ],
    explanation:
      "Bảng tuần hoàn hiện đại được sắp xếp theo số hiệu nguyên tử Z tăng dần.",
  },

  {
    id: "chem-theory-periodic-group",
    topic: "atomic-periodic-table",
    questionType: "periodic-definition",
    difficulty: "easy",
    question:
      "Trong bảng tuần hoàn, một cột dọc thường được gọi là gì?",
    correctAnswer:
      "Nhóm",
    distractors: [
      "Chu kỳ",
      "Đồng vị",
      "Phân tử",
    ],
    explanation:
      "Các cột dọc của bảng tuần hoàn được gọi là nhóm.",
  },

  {
    id: "chem-theory-periodic-period",
    topic: "atomic-periodic-table",
    questionType: "periodic-definition",
    difficulty: "easy",
    question:
      "Một hàng ngang trong bảng tuần hoàn được gọi là gì?",
    correctAnswer:
      "Chu kỳ",
    distractors: [
      "Nhóm",
      "Ion",
      "Hóa trị",
    ],
    explanation:
      "Các hàng ngang trong bảng tuần hoàn được gọi là chu kỳ.",
  },

  {
    id: "chem-theory-periodic-noble-gases",
    topic: "atomic-periodic-table",
    questionType: "periodic-family",
    difficulty: "easy",
    question:
      "Các khí hiếm như He, Ne và Ar thuộc nhóm nào?",
    correctAnswer:
      "Nhóm 18",
    distractors: [
      "Nhóm 1",
      "Nhóm 2",
      "Nhóm 17",
    ],
    explanation:
      "Khí hiếm nằm ở nhóm 18 của bảng tuần hoàn hiện đại.",
  },

  {
    id: "chem-theory-periodic-halogens",
    topic: "atomic-periodic-table",
    questionType: "periodic-family",
    difficulty: "medium",
    question:
      "Flo và clo thuộc họ nguyên tố nào?",
    correctAnswer:
      "Halogen",
    distractors: [
      "Kim loại kiềm",
      "Khí hiếm",
      "Kim loại kiềm thổ",
    ],
    explanation:
      "Flo và clo thuộc nhóm 17, thường được gọi là các halogen.",
  },

  {
    id: "chem-theory-periodic-alkali",
    topic: "atomic-periodic-table",
    questionType: "periodic-family",
    difficulty: "medium",
    question:
      "Li, Na và K thuộc họ nguyên tố nào?",
    correctAnswer:
      "Kim loại kiềm",
    distractors: [
      "Halogen",
      "Khí hiếm",
      "Kim loại chuyển tiếp",
    ],
    explanation:
      "Li, Na và K là các kim loại nhóm 1, thường gọi là kim loại kiềm.",
  },

  /* =====================================================
     LIÊN KẾT HÓA HỌC
  ===================================================== */

  {
    id: "chem-theory-bond-ionic",
    topic: "elements-compounds",
    questionType: "bond-definition",
    difficulty: "medium",
    question:
      "Liên kết ion được hình thành chủ yếu nhờ lực hút tĩnh điện giữa những hạt nào?",
    correctAnswer:
      "Các ion trái dấu",
    distractors: [
      "Các neutron",
      "Các electron tự do không mang điện",
      "Hai hạt nhân trung hòa",
    ],
    explanation:
      "Cation và anion hút nhau bằng lực hút tĩnh điện tạo nên liên kết ion.",
  },

  {
    id: "chem-theory-bond-covalent",
    topic: "elements-compounds",
    questionType: "bond-definition",
    difficulty: "medium",
    question:
      "Liên kết cộng hóa trị hình thành chủ yếu do điều gì?",
    correctAnswer:
      "Các nguyên tử dùng chung một hay nhiều cặp electron",
    distractors: [
      "Các nguyên tử dùng chung proton",
      "Electron biến thành neutron",
      "Hạt nhân hòa nhập hoàn toàn",
    ],
    explanation:
      "Đặc trưng của liên kết cộng hóa trị là sự dùng chung các cặp electron.",
  },

  {
    id: "chem-theory-bond-nacl",
    topic: "elements-compounds",
    questionType: "bond-identification",
    difficulty: "easy",
    question:
      "Liên kết chủ yếu trong NaCl rắn được xếp vào loại nào?",
    correctAnswer:
      "Liên kết ion",
    distractors: [
      "Liên kết cộng hóa trị không cực",
      "Liên kết kim loại thuần túy",
      "Không có liên kết",
    ],
    explanation:
      "NaCl tạo mạng tinh thể gồm Na⁺ và Cl⁻ hút nhau bằng tương tác ion.",
  },

  {
    id: "chem-theory-bond-h2",
    topic: "elements-compounds",
    questionType: "bond-identification",
    difficulty: "easy",
    question:
      "Trong phân tử H₂, hai nguyên tử H liên kết chủ yếu bằng loại liên kết nào?",
    correctAnswer:
      "Liên kết cộng hóa trị",
    distractors: [
      "Liên kết ion",
      "Liên kết kim loại",
      "Không có liên kết",
    ],
    explanation:
      "Hai nguyên tử H dùng chung một cặp electron tạo liên kết cộng hóa trị.",
  },

  /* =====================================================
     PHẢN ỨNG HÓA HỌC
  ===================================================== */

  {
    id: "chem-theory-reaction-definition",
    topic: "reactions-equations",
    questionType: "reaction-definition",
    difficulty: "easy",
    question:
      "Phản ứng hóa học là quá trình nào?",
    correctAnswer:
      "Biến đổi chất ban đầu thành chất mới",
    distractors: [
      "Chỉ làm thay đổi hình dạng vật thể",
      "Chỉ làm chất chuyển động",
      "Luôn chỉ làm thay đổi nhiệt độ",
    ],
    explanation:
      "Trong phản ứng hóa học, các chất phản ứng biến đổi thành những chất khác.",
  },

  {
    id: "chem-theory-reaction-reactants",
    topic: "reactions-equations",
    questionType: "reaction-equation",
    difficulty: "easy",
    question:
      "Trong phương trình hóa học, các chất nằm bên trái mũi tên thường là gì?",
    correctAnswer:
      "Chất phản ứng",
    distractors: [
      "Sản phẩm",
      "Chất xúc tác trong mọi trường hợp",
      "Kết tủa trong mọi trường hợp",
    ],
    explanation:
      "Chất phản ứng được viết bên trái và sản phẩm thường được viết bên phải mũi tên.",
  },

  {
    id: "chem-theory-reaction-conservation",
    topic: "reactions-equations",
    questionType: "reaction-law",
    difficulty: "medium",
    question:
      "Định luật bảo toàn khối lượng trong phản ứng hóa học phát biểu gần đúng như thế nào?",
    correctAnswer:
      "Tổng khối lượng các chất phản ứng bằng tổng khối lượng các sản phẩm trong hệ kín",
    distractors: [
      "Khối lượng sản phẩm luôn gấp đôi",
      "Khối lượng luôn giảm một nửa",
      "Nguyên tử bị biến mất sau phản ứng",
    ],
    explanation:
      "Trong một hệ kín, khối lượng được bảo toàn trong phản ứng hóa học.",
  },

  {
    id: "chem-theory-reaction-catalyst",
    topic: "reactions-equations",
    questionType: "reaction-catalyst",
    difficulty: "medium",
    question:
      "Chất xúc tác có vai trò chính nào?",
    correctAnswer:
      "Làm thay đổi tốc độ phản ứng mà không bị tiêu hao về tổng thể",
    distractors: [
      "Luôn trở thành sản phẩm chính",
      "Làm nguyên tử biến mất",
      "Luôn làm phản ứng dừng hoàn toàn",
    ],
    explanation:
      "Chất xúc tác cung cấp con đường phản ứng khác và được tái sinh về tổng thể.",
  },

  {
    id: "chem-theory-reaction-temperature-rate",
    topic: "reactions-equations",
    questionType: "reaction-rate-factor",
    difficulty: "medium",
    question:
      "Trong nhiều phản ứng, khi tăng nhiệt độ thì tốc độ phản ứng thường thay đổi thế nào?",
    correctAnswer:
      "Tăng",
    distractors: [
      "Luôn giảm về 0",
      "Luôn không đổi",
      "Phản ứng lập tức đảo chiều",
    ],
    explanation:
      "Nhiệt độ cao thường làm tăng số va chạm hiệu quả giữa các tiểu phân.",
  },

  {
    id: "chem-theory-reaction-surface-area",
    topic: "reactions-equations",
    questionType: "reaction-rate-factor",
    difficulty: "medium",
    question:
      "Nghiền nhỏ một chất rắn phản ứng thường làm phản ứng nhanh hơn chủ yếu vì sao?",
    correctAnswer:
      "Diện tích bề mặt tiếp xúc tăng",
    distractors: [
      "Số proton tăng",
      "Nguyên tố biến thành nguyên tố khác",
      "Khối lượng mol tự giảm",
    ],
    explanation:
      "Diện tích tiếp xúc lớn hơn cho phép nhiều vị trí phản ứng hơn.",
  },

  /* =====================================================
     AXIT - BAZƠ
  ===================================================== */

  {
    id: "chem-theory-acid-ph",
    topic: "acids-bases-salts",
    questionType: "acid-base-concept",
    difficulty: "easy",
    question:
      "Ở điều kiện thông thường trong chương trình phổ thông, dung dịch axit có pH như thế nào?",
    correctAnswer:
      "Nhỏ hơn 7",
    distractors: [
      "Luôn bằng 7",
      "Lớn hơn 7",
      "Luôn bằng 14",
    ],
    explanation:
      "Trong thang pH phổ thông, pH < 7 biểu thị môi trường axit.",
  },

  {
    id: "chem-theory-base-ph",
    topic: "acids-bases-salts",
    questionType: "acid-base-concept",
    difficulty: "easy",
    question:
      "Dung dịch bazơ ở điều kiện thông thường thường có pH như thế nào?",
    correctAnswer:
      "Lớn hơn 7",
    distractors: [
      "Nhỏ hơn 7",
      "Luôn bằng 0",
      "Luôn bằng 7",
    ],
    explanation:
      "Trong thang pH phổ thông, pH > 7 biểu thị môi trường bazơ.",
  },

  {
    id: "chem-theory-acid-litmus",
    topic: "acids-bases-salts",
    questionType: "indicator",
    difficulty: "easy",
    question:
      "Dung dịch axit làm quỳ tím chuyển thành màu gì?",
    correctAnswer:
      "Đỏ",
    distractors: [
      "Xanh",
      "Đen",
      "Không màu trong mọi trường hợp",
    ],
    explanation:
      "Quỳ tím chuyển đỏ trong môi trường axit.",
  },

  {
    id: "chem-theory-base-litmus",
    topic: "acids-bases-salts",
    questionType: "indicator",
    difficulty: "easy",
    question:
      "Dung dịch bazơ làm quỳ tím chuyển thành màu gì?",
    correctAnswer:
      "Xanh",
    distractors: [
      "Đỏ",
      "Vàng",
      "Đen",
    ],
    explanation:
      "Quỳ tím chuyển xanh trong môi trường bazơ.",
  },

  {
    id: "chem-theory-neutralization-products",
    topic: "acids-bases-salts",
    questionType: "neutralization-concept",
    difficulty: "easy",
    question:
      "Phản ứng giữa axit và bazơ thích hợp thường tạo ra những sản phẩm nào?",
    correctAnswer:
      "Muối và nước",
    distractors: [
      "Chỉ khí hiđro",
      "Kim loại và oxi",
      "Chỉ axit mới",
    ],
    explanation:
      "Phản ứng trung hòa điển hình: axit + bazơ → muối + nước.",
  },

  /* =====================================================
     OXI HÓA - KHỬ
  ===================================================== */

  {
    id: "chem-theory-reactions-equations-oxidation",
    topic: "reactions-equations",
    questionType: "reactions-equations-definition",
    difficulty: "medium",
    question:
      "Theo cách mô tả bằng electron, quá trình oxi hóa là gì?",
    correctAnswer:
      "Quá trình nhường electron",
    distractors: [
      "Quá trình nhận electron",
      "Quá trình nhận neutron",
      "Quá trình tạo proton",
    ],
    explanation:
      "Oxi hóa tương ứng với sự mất electron.",
  },

  {
    id: "chem-theory-reactions-equations-reduction",
    topic: "reactions-equations",
    questionType: "reactions-equations-definition",
    difficulty: "medium",
    question:
      "Theo cách mô tả bằng electron, quá trình khử là gì?",
    correctAnswer:
      "Quá trình nhận electron",
    distractors: [
      "Quá trình nhường electron",
      "Quá trình mất neutron",
      "Quá trình tạo photon",
    ],
    explanation:
      "Khử tương ứng với sự nhận electron.",
  },

  {
    id: "chem-theory-reactions-equations-oxidation-number-element",
    topic: "reactions-equations",
    questionType: "oxidation-number",
    difficulty: "medium",
    question:
      "Số oxi hóa của nguyên tố trong đơn chất như O₂, H₂ hoặc Fe bằng bao nhiêu?",
    correctAnswer:
      "0",
    distractors: [
      "+1",
      "-1",
      "+2",
    ],
    explanation:
      "Nguyên tố ở trạng thái đơn chất có số oxi hóa bằng 0.",
  },

  /* =====================================================
     MOL - DUNG DỊCH - KHÍ
  ===================================================== */

  {
    id: "chem-theory-mole-definition",
    topic: "mole-calculations",
    questionType: "mole-definition",
    difficulty: "easy",
    question:
      "Một mol chất chứa xấp xỉ bao nhiêu tiểu phân?",
    correctAnswer:
      "6,022 × 10²³",
    distractors: [
      "6,022 × 10²",
      "3,14 × 10²³",
      "9,81 × 10²³",
    ],
    explanation:
      "Một mol chứa số tiểu phân bằng hằng số Avogadro, khoảng 6,022 × 10²³ mol⁻¹.",
  },

  {
    id: "chem-theory-molar-mass-definition",
    topic: "mole-calculations",
    questionType: "mole-definition",
    difficulty: "easy",
    question:
      "Khối lượng mol thường được biểu diễn bằng đơn vị nào?",
    correctAnswer:
      "g/mol",
    distractors: [
      "mol/g²",
      "m/s",
      "N/kg",
    ],
    explanation:
      "Khối lượng mol là khối lượng của một mol chất, thường dùng đơn vị g/mol.",
  },

  {
    id: "chem-theory-concentration-molar",
    topic: "mole-calculations",
    questionType: "solution-definition",
    difficulty: "medium",
    question:
      "Nồng độ mol C của dung dịch được tính bằng công thức nào?",
    correctAnswer:
      "C = n/V",
    distractors: [
      "C = n × V",
      "C = V/n²",
      "C = m × V",
    ],
    explanation:
      "Nồng độ mol bằng số mol chất tan chia cho thể tích dung dịch tính theo lít.",
  },

  {
    id: "chem-theory-solution-solvent",
    topic: "mole-calculations",
    questionType: "solution-definition",
    difficulty: "easy",
    question:
      "Trong dung dịch nước muối, nếu nước là thành phần dùng để hòa tan NaCl thì nước được gọi là gì?",
    correctAnswer:
      "Dung môi",
    distractors: [
      "Chất tan",
      "Kết tủa",
      "Chất xúc tác",
    ],
    explanation:
      "Nước đóng vai trò dung môi còn NaCl là chất tan.",
  },

  {
    id: "chem-theory-solution-solute",
    topic: "mole-calculations",
    questionType: "solution-definition",
    difficulty: "easy",
    question:
      "Trong dung dịch NaCl trong nước, NaCl được gọi là gì?",
    correctAnswer:
      "Chất tan",
    distractors: [
      "Dung môi",
      "Chất xúc tác",
      "Khí hiếm",
    ],
    explanation:
      "NaCl hòa tan trong dung môi nước nên được gọi là chất tan.",
  },

  {
    id: "chem-theory-gas-pressure-volume",
    topic: "mole-calculations",
    questionType: "gas-concept",
    difficulty: "medium",
    question:
      "Với một lượng khí ở nhiệt độ không đổi, nếu thể tích giảm thì áp suất thường thay đổi thế nào?",
    correctAnswer:
      "Tăng",
    distractors: [
      "Giảm về 0",
      "Không đổi trong mọi trường hợp",
      "Khối lượng khí tự tăng",
    ],
    explanation:
      "Theo định luật Boyle cho khí lý tưởng ở nhiệt độ không đổi, áp suất tỉ lệ nghịch với thể tích.",
  },

  /* =====================================================
     HỮU CƠ
  ===================================================== */

  {
    id: "chem-theory-organic-hydrocarbon",
    topic: "elements-compounds",
    questionType: "organic-definition",
    difficulty: "easy",
    question:
      "Hiđrocacbon là hợp chất hữu cơ chỉ chứa những nguyên tố nào?",
    correctAnswer:
      "Cacbon và hiđro",
    distractors: [
      "Natri và clo",
      "Canxi và oxi",
      "Nitơ và lưu huỳnh",
    ],
    explanation:
      "Hiđrocacbon chỉ chứa C và H.",
  },

  {
    id: "chem-theory-organic-methane",
    topic: "elements-compounds",
    questionType: "organic-formula",
    difficulty: "easy",
    question:
      "Công thức phân tử của metan là gì?",
    correctAnswer:
      "CH₄",
    distractors: [
      "C₂H₆",
      "CO₂",
      "CH₃OH",
    ],
    explanation:
      "Metan là hiđrocacbon đơn giản nhất với công thức CH₄.",
  },

  {
    id: "chem-theory-organic-ethanol",
    topic: "elements-compounds",
    questionType: "organic-formula",
    difficulty: "medium",
    question:
      "Công thức thường viết của etanol là gì?",
    correctAnswer:
      "C₂H₅OH",
    distractors: [
      "CH₃COOH",
      "CH₄",
      "C₂H₄",
    ],
    explanation:
      "Etanol có công thức phân tử C₂H₆O, thường viết C₂H₅OH để thể hiện nhóm hydroxyl.",
  },

  {
    id: "chem-theory-organic-acetic-acid",
    topic: "elements-compounds",
    questionType: "organic-formula",
    difficulty: "medium",
    question:
      "Công thức thường viết của axit axetic là gì?",
    correctAnswer:
      "CH₃COOH",
    distractors: [
      "C₂H₅OH",
      "CH₄",
      "H₂CO₃",
    ],
    explanation:
      "Axit axetic có công thức CH₃COOH.",
  },

  /* =====================================================
     HÓA HỌC MÔI TRƯỜNG
  ===================================================== */

  {
    id: "chem-theory-environment-greenhouse-co2",
    topic: "everyday-chemistry",
    questionType: "environment-gas",
    difficulty: "easy",
    question:
      "Khí nào sau đây là một khí nhà kính quan trọng?",
    correctAnswer:
      "CO₂",
    distractors: [
      "He",
      "Ne",
      "Ar",
    ],
    explanation:
      "CO₂ hấp thụ bức xạ hồng ngoại và đóng góp vào hiệu ứng nhà kính.",
  },

  {
    id: "chem-theory-environment-acid-rain",
    topic: "everyday-chemistry",
    questionType: "environment-pollution",
    difficulty: "medium",
    question:
      "Khí SO₂ trong khí quyển có thể góp phần gây ra hiện tượng nào?",
    correctAnswer:
      "Mưa axit",
    distractors: [
      "Tạo chân không",
      "Làm biến mất nitơ",
      "Tạo kim loại vàng",
    ],
    explanation:
      "SO₂ có thể bị oxi hóa và tạo các chất có tính axit trong khí quyển, góp phần gây mưa axit.",
  },

  {
    id: "chem-theory-environment-ozone",
    topic: "everyday-chemistry",
    questionType: "environment-atmosphere",
    difficulty: "medium",
    question:
      "Tầng ozone trong tầng bình lưu có vai trò quan trọng nào?",
    correctAnswer:
      "Hấp thụ phần lớn bức xạ tử ngoại có hại từ Mặt Trời",
    distractors: [
      "Tạo toàn bộ oxi trên Trái Đất",
      "Ngăn hoàn toàn ánh sáng nhìn thấy",
      "Biến CO₂ thành kim loại",
    ],
    explanation:
      "Ozone tầng bình lưu hấp thụ mạnh nhiều bước sóng tử ngoại có hại.",
  },

  {
    id: "chem-theory-environment-co-danger",
    topic: "everyday-chemistry",
    questionType: "environment-toxic-gas",
    difficulty: "medium",
    question:
      "Vì sao khí CO đặc biệt nguy hiểm khi tích tụ trong không gian kín?",
    correctAnswer:
      "CO cản trở khả năng vận chuyển oxi của hemoglobin",
    distractors: [
      "CO biến thành kim loại trong phổi",
      "CO làm tăng số proton của máu",
      "CO luôn phát nổ khi gặp nước",
    ],
    explanation:
      "CO liên kết mạnh với hemoglobin, làm giảm khả năng vận chuyển oxi của máu.",
  },

  /* =====================================================
     PHÒNG THÍ NGHIỆM
  ===================================================== */

  {
    id: "chem-theory-lab-test-tube",
    topic: "everyday-chemistry",
    questionType: "lab-equipment",
    difficulty: "easy",
    question:
      "Ống nghiệm thường được sử dụng cho mục đích nào?",
    correctAnswer:
      "Chứa hoặc thực hiện phản ứng với lượng nhỏ hóa chất",
    distractors: [
      "Đo chính xác khối lượng",
      "Đo điện áp",
      "Đo chiều dài phòng",
    ],
    explanation:
      "Ống nghiệm thích hợp cho các phản ứng hoặc mẫu có thể tích nhỏ.",
  },

  {
    id: "chem-theory-lab-beaker",
    topic: "everyday-chemistry",
    questionType: "lab-equipment",
    difficulty: "easy",
    question:
      "Cốc thủy tinh becher thường phù hợp nhất với công việc nào?",
    correctAnswer:
      "Chứa, trộn hoặc đun chất lỏng",
    distractors: [
      "Đo thể tích với độ chính xác rất cao",
      "Đo khối lượng nguyên tử",
      "Tạo chân không tuyệt đối",
    ],
    explanation:
      "Becher dùng phổ biến để chứa, trộn và đun chất lỏng; vạch chia của nó chỉ mang tính gần đúng.",
  },

  {
    id: "chem-theory-lab-graduated-cylinder",
    topic: "everyday-chemistry",
    questionType: "lab-equipment",
    difficulty: "easy",
    question:
      "Ống đong được dùng chủ yếu để làm gì?",
    correctAnswer:
      "Đo thể tích chất lỏng",
    distractors: [
      "Đo nhiệt độ",
      "Đo khối lượng",
      "Đo điện trở",
    ],
    explanation:
      "Ống đong có các vạch chia để đo thể tích chất lỏng.",
  },

  {
    id: "chem-theory-lab-balance",
    topic: "everyday-chemistry",
    questionType: "lab-equipment",
    difficulty: "easy",
    question:
      "Cân trong phòng thí nghiệm được dùng để xác định đại lượng nào?",
    correctAnswer:
      "Khối lượng",
    distractors: [
      "Nhiệt độ",
      "Thể tích trực tiếp",
      "pH trực tiếp",
    ],
    explanation:
      "Cân được sử dụng để xác định khối lượng mẫu.",
  },

  {
    id: "chem-theory-lab-safety-taste",
    topic: "everyday-chemistry",
    questionType: "lab-safety",
    difficulty: "easy",
    question:
      "Có được nếm hóa chất trong phòng thí nghiệm để nhận biết chất không?",
    correctAnswer:
      "Không",
    distractors: [
      "Có, với mọi hóa chất",
      "Có nếu hóa chất không màu",
      "Có nếu chỉ nếm một giọt",
    ],
    explanation:
      "Không được nếm hóa chất vì có thể gây ngộ độc hoặc tổn thương.",
  },

  /* =====================================================
     NHẬN BIẾT HIỆN TƯỢNG
  ===================================================== */

  {
    id: "chem-theory-observation-precipitate",
    topic: "reactions-equations",
    questionType: "observation-definition",
    difficulty: "easy",
    question:
      "Trong dung dịch, 'kết tủa' thường chỉ hiện tượng nào?",
    correctAnswer:
      "Xuất hiện chất rắn không tan từ dung dịch",
    distractors: [
      "Chất rắn biến hoàn toàn thành ánh sáng",
      "Dung dịch luôn sôi",
      "Mọi chất biến thành khí",
    ],
    explanation:
      "Kết tủa là chất rắn ít tan hoặc không tan hình thành trong dung dịch.",
  },

  {
    id: "chem-theory-observation-agcl",
    topic: "reactions-equations",
    questionType: "observation-precipitate",
    difficulty: "medium",
    question:
      "Khi AgNO₃ phản ứng với NaCl trong dung dịch, chất kết tủa tạo thành là gì?",
    correctAnswer:
      "AgCl",
    distractors: [
      "NaNO₃",
      "HCl",
      "Ag",
    ],
    explanation:
      "Ag⁺ kết hợp với Cl⁻ tạo AgCl ít tan.",
  },

  {
    id: "chem-theory-observation-copper-sulfate",
    topic: "reactions-equations",
    questionType: "observation-color",
    difficulty: "medium",
    question:
      "Dung dịch CuSO₄ thường có màu đặc trưng nào trong chương trình phổ thông?",
    correctAnswer:
      "Màu xanh",
    distractors: [
      "Màu đỏ tươi",
      "Màu đen",
      "Không màu trong mọi trường hợp",
    ],
    explanation:
      "Dung dịch chứa ion Cu²⁺ hydrat hóa thường có màu xanh.",
  },

  /* =====================================================
     ĐỜI SỐNG
  ===================================================== */

  {
    id: "chem-theory-life-rust",
    topic: "everyday-chemistry",
    questionType: "life-corrosion",
    difficulty: "easy",
    question:
      "Gỉ sắt là kết quả của quá trình nào?",
    correctAnswer:
      "Ăn mòn và oxi hóa sắt trong môi trường thích hợp",
    distractors: [
      "Sắt biến thành nhôm",
      "Sắt mất toàn bộ proton",
      "Sắt chỉ bị nóng chảy",
    ],
    explanation:
      "Sắt bị oxi hóa trong môi trường có oxi và độ ẩm tạo các sản phẩm gỉ.",
  },

  {
    id: "chem-theory-life-refrigerator",
    topic: "everyday-chemistry",
    questionType: "life-food",
    difficulty: "easy",
    question:
      "Bảo quản thực phẩm ở nhiệt độ thấp thường giúp thực phẩm lâu hỏng hơn chủ yếu vì sao?",
    correctAnswer:
      "Làm chậm nhiều phản ứng và hoạt động của vi sinh vật",
    distractors: [
      "Biến thực phẩm thành nguyên tố mới",
      "Loại bỏ mọi phân tử nước ngay lập tức",
      "Tăng tốc mọi phản ứng hóa học",
    ],
    explanation:
      "Nhiệt độ thấp làm chậm nhiều quá trình hóa học, enzym và sự phát triển của vi sinh vật.",
  },

  {
    id: "chem-theory-life-antacid",
    topic: "everyday-chemistry",
    questionType: "life-acid-base",
    difficulty: "medium",
    question:
      "Về nguyên tắc hóa học, một chất có tính bazơ thích hợp có thể làm gì với axit?",
    correctAnswer:
      "Trung hòa axit",
    distractors: [
      "Biến axit thành kim loại",
      "Tăng số proton hạt nhân",
      "Luôn tạo khí oxi",
    ],
    explanation:
      "Axit và bazơ có thể phản ứng trung hòa với nhau.",
  },

  {
    id: "chem-theory-life-hard-water",
    topic: "everyday-chemistry",
    questionType: "life-water",
    difficulty: "medium",
    question:
      "Nước cứng thường liên quan nhiều đến sự có mặt của ion nào?",
    correctAnswer:
      "Ca²⁺ và Mg²⁺",
    distractors: [
      "Chỉ H⁺",
      "Chỉ Ag⁺",
      "He và Ne",
    ],
    explanation:
      "Độ cứng của nước chủ yếu liên quan đến các ion canxi và magie.",
  },

  {
    id: "chem-theory-life-bleach",
    topic: "everyday-chemistry",
    questionType: "life-household",
    difficulty: "medium",
    question:
      "Vì sao không nên tùy tiện trộn các chất tẩy rửa gia dụng với nhau?",
    correctAnswer:
      "Có thể xảy ra phản ứng tạo chất hoặc khí nguy hiểm",
    distractors: [
      "Vì mọi chất tẩy đều biến thành vàng",
      "Vì chúng luôn đóng băng",
      "Vì chúng làm mất trọng lực",
    ],
    explanation:
      "Một số hỗn hợp chất tẩy có thể phản ứng và giải phóng khí độc hoặc gây phản ứng nguy hiểm.",
  },
];

/* =========================================================
   TẠO CÂU LÝ THUYẾT
========================================================= */

function generateChemistryTheoryQuestions():
  QuizQuestion[] {
  return chemistryTheoryData.map(
    draft =>
      createQuestion({
        ...draft,
      }),
  );
}

/* =========================================================
   BÀI TOÁN THỰC TẾ MỞ RỘNG
========================================================= */

function generatePracticalCalculationQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  /* -----------------------------------------------------
     1. NỒNG ĐỘ MOL
  ----------------------------------------------------- */

  for (let molTenths = 1; molTenths <= 20; molTenths++) {
    const mol = molTenths / 10;

    for (
      const volume of [
        0.5,
        1,
        2,
        2.5,
        4,
        5,
      ]
    ) {
      const concentration =
        Number(
          (mol / volume).toFixed(2),
        );

      questions.push(
        createQuestion({
          id:
            `chem-practical-molarity-` +
            `${molTenths}-${volume}`,
          topic: "mole-calculations",
          questionType:
            "practical-molarity",
          difficulty:
            difficulty(index++),
          question:
            `Một dung dịch chứa ${mol} mol chất tan ` +
            `trong ${volume} L dung dịch. ` +
            `Nồng độ mol của dung dịch bằng bao nhiêu?`,
          correctAnswer:
            `${concentration} mol/L`,
          distractors: [
            `${Number(
              (
                concentration * 2
              ).toFixed(2),
            )} mol/L`,
            `${Number(
              (
                concentration / 2
              ).toFixed(2),
            )} mol/L`,
            `${Number(
              (
                concentration + 1
              ).toFixed(2),
            )} mol/L`,
          ],
          explanation:
            `C = n/V = ${mol}/${volume} = ` +
            `${concentration} mol/L.`,
        }),
      );
    }
  }

  /* -----------------------------------------------------
     2. PHA DUNG DỊCH NaCl
  ----------------------------------------------------- */

  for (
    const massSolution of [
      100,
      200,
      250,
      500,
      1000,
    ]
  ) {
    for (
      const percent of [
        5,
        10,
        15,
        20,
        25,
      ]
    ) {
      const saltMass =
        (massSolution * percent) /
        100;

      questions.push(
        createQuestion({
          id:
            `chem-practical-salt-solution-` +
            `${massSolution}-${percent}`,
          topic: "mole-calculations",
          questionType:
            "practical-mass-percent",
          difficulty:
            difficulty(index++),
          question:
            `Cần bao nhiêu gam NaCl để pha ` +
            `${massSolution} g dung dịch NaCl ` +
            `${percent}% theo khối lượng?`,
          correctAnswer:
            `${saltMass} g`,
          distractors: [
            `${saltMass + 5} g`,
            `${Math.max(
              1,
              saltMass - 5,
            )} g`,
            `${saltMass * 2} g`,
          ],
          explanation:
            `m chất tan = ${percent}% × ` +
            `${massSolution} = ${saltMass} g.`,
        }),
      );
    }
  }

  /* -----------------------------------------------------
     3. TÍNH KHỐI LƯỢNG NƯỚC CẦN THÊM
  ----------------------------------------------------- */

  for (
    const totalMass of [
      100,
      200,
      500,
      1000,
    ]
  ) {
    for (
      const percent of [
        5,
        10,
        20,
      ]
    ) {
      const solute =
        totalMass * percent / 100;

      const water =
        totalMass - solute;

      questions.push(
        createQuestion({
          id:
            `chem-practical-water-mass-` +
            `${totalMass}-${percent}`,
          topic: "mole-calculations",
          questionType:
            "practical-solution-preparation",
          difficulty:
            difficulty(index++),
          question:
            `Muốn pha ${totalMass} g dung dịch ` +
            `NaCl ${percent}% từ NaCl rắn và nước, ` +
            `cần khoảng bao nhiêu gam nước?`,
          correctAnswer:
            `${water} g`,
          distractors: [
            `${solute} g`,
            `${totalMass} g`,
            `${water + solute} g`,
          ],
          explanation:
            `Khối lượng NaCl = ${solute} g. ` +
            `Khối lượng nước = ${totalMass} - ` +
            `${solute} = ${water} g.`,
        }),
      );
    }
  }

  /* -----------------------------------------------------
     4. ĐÁ VÔI CaCO3
  ----------------------------------------------------- */

  for (
    const mass of [
      10,
      20,
      50,
      100,
      200,
      500,
    ]
  ) {
    const moles =
      Number(
        (mass / 100).toFixed(2),
      );

    questions.push(
      createQuestion({
        id:
          `chem-practical-limestone-` +
          `${mass}`,
        topic: "mole-calculations",
        questionType:
          "practical-limestone",
        difficulty:
          difficulty(index++),
        question:
          `Một mẫu đá vôi tinh khiết chứa ` +
          `${mass} g CaCO₃. Biết M(CaCO₃) = ` +
          `100 g/mol. Mẫu chứa bao nhiêu mol CaCO₃?`,
        correctAnswer:
          `${moles} mol`,
        distractors: [
          `${Number(
            (moles * 2).toFixed(2),
          )} mol`,
          `${Number(
            (moles / 2).toFixed(2),
          )} mol`,
          `${Number(
            (moles + 1).toFixed(2),
          )} mol`,
        ],
        explanation:
          `n = m/M = ${mass}/100 = ` +
          `${moles} mol.`,
      }),
    );
  }

  /* -----------------------------------------------------
     5. ĐỐT CHÁY METAN
     CH4 + 2O2 -> CO2 + 2H2O
  ----------------------------------------------------- */

  for (
    let methane = 1;
    methane <= 30;
    methane++
  ) {
    const oxygen =
      methane * 2;

    const carbonDioxide =
      methane;

    questions.push(
      createQuestion({
        id:
          `chem-practical-methane-o2-` +
          `${methane}`,
        topic: "mole-calculations",
        questionType:
          "practical-combustion",
        difficulty:
          difficulty(index++),
        question:
          `Đốt cháy hoàn toàn ${methane} mol CH₄. ` +
          `Theo CH₄ + 2O₂ → CO₂ + 2H₂O, ` +
          `cần bao nhiêu mol O₂?`,
        correctAnswer:
          `${oxygen} mol`,
        distractors: [
          `${methane} mol`,
          `${methane * 3} mol`,
          `${oxygen + 1} mol`,
        ],
        explanation:
          `1 mol CH₄ cần 2 mol O₂. ` +
          `${methane} mol CH₄ cần ` +
          `${oxygen} mol O₂.`,
      }),
    );

    questions.push(
      createQuestion({
        id:
          `chem-practical-methane-co2-` +
          `${methane}`,
        topic: "mole-calculations",
        questionType:
          "practical-combustion-product",
        difficulty:
          difficulty(index++),
        question:
          `Đốt cháy hoàn toàn ${methane} mol CH₄. ` +
          `Theo phương trình phản ứng, ` +
          `tạo ra bao nhiêu mol CO₂?`,
        correctAnswer:
          `${carbonDioxide} mol`,
        distractors: [
          `${methane * 2} mol`,
          `${methane + 1} mol`,
          `${methane * 3} mol`,
        ],
        explanation:
          `Tỉ lệ CH₄ : CO₂ = 1 : 1 nên ` +
          `${methane} mol CH₄ tạo ` +
          `${carbonDioxide} mol CO₂.`,
      }),
    );
  }

  /* -----------------------------------------------------
     6. TRUNG HÒA THỰC TẾ
  ----------------------------------------------------- */

  for (
    const acidAmount of [
      5,
      10,
      20,
      25,
      50,
      100,
    ]
  ) {
    questions.push(
      createQuestion({
        id:
          `chem-practical-neutralize-hcl-` +
          `${acidAmount}`,
        topic: "mole-calculations",
        questionType:
          "practical-neutralization",
        difficulty:
          difficulty(index++),
        question:
          `Một mẫu dung dịch chứa ${acidAmount} mmol HCl. ` +
          `Nếu trung hòa hoàn toàn bằng NaOH theo ` +
          `HCl + NaOH → NaCl + H₂O, ` +
          `cần bao nhiêu mmol NaOH?`,
        correctAnswer:
          `${acidAmount} mmol`,
        distractors: [
          `${acidAmount * 2} mmol`,
          `${acidAmount + 5} mmol`,
          `${Math.max(
            1,
            acidAmount / 2,
          )} mmol`,
        ],
        explanation:
          `Tỉ lệ mol HCl : NaOH = 1 : 1 nên ` +
          `cần ${acidAmount} mmol NaOH.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   EXPORT
========================================================= */

export const chemistryQuestions:
  QuizQuestion[] = [

    /*
     * LÝ THUYẾT ĐA CHỦ ĐỀ
     */
    ...generateChemistryTheoryQuestions(),

    /*
     * NGUYÊN TỬ - BẢNG TUẦN HOÀN
     */
    ...generateAtomicQuestions(),

    /*
     * NGUYÊN TỐ - HỢP CHẤT
     */
    ...generateElementCompoundQuestions(),

    /*
     * HÓA TRỊ - CÔNG THỨC
     */
    ...generateFormulaValencyQuestions(),

    /*
     * PHẢN ỨNG - PHƯƠNG TRÌNH
     */
    ...generateReactionQuestions(),

    /*
     * MOL - TÍNH TOÁN
     */
    ...generateMoleQuestions(),

    /*
     * AXIT - BAZƠ - MUỐI
     */
    ...generateAcidBaseQuestions(),

    /*
     * KIM LOẠI - PHI KIM
     */
    ...generateMetalNonmetalQuestions(),

    /*
     * HÓA HỌC ĐỜI SỐNG
     */
    ...generateEverydayQuestions(),

    /*
     * BÀI TOÁN THỰC TẾ
     */
    ...generatePracticalCalculationQuestions(),
  ];

/* =========================================================
   VALIDATION
========================================================= */

function validateChemistryQuestions(
  questions: QuizQuestion[],
) {
  const ids = new Set<string>();

  for (const question of questions) {
    if (ids.has(question.id)) {
      throw new Error(
        `Thư viện Hóa học có ID bị trùng: ${question.id}`,
      );
    }

    ids.add(question.id);

    if (
      question.category !==
      "chemistry"
    ) {
      throw new Error(
        `Sai category ở câu ${question.id}`,
      );
    }

    if (
      question.answers.length !== 4
    ) {
      throw new Error(
        `Câu ${question.id} không có đúng 4 đáp án.`,
      );
    }

    if (
      new Set(question.answers).size !==
      4
    ) {
      throw new Error(
        `Câu ${question.id} có đáp án bị trùng.`,
      );
    }

    if (
      !question.answers.includes(
        question.correctAnswer,
      )
    ) {
      throw new Error(
        `Đáp án đúng không nằm trong answers ở câu ${question.id}`,
      );
    }

    if (
      !question.explanation?.trim()
    ) {
      throw new Error(
        `Câu ${question.id} thiếu lời giải thích.`,
      );
    }
  }
}

validateChemistryQuestions(
  chemistryQuestions,
);