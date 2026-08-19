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
  correctAnswer: string | number;
  distractors: Array<string | number>;
  questionType: string;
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

function createQuestion(
  draft: DraftQuestion,
): QuizQuestion {
  const correctAnswer =
    String(draft.correctAnswer);

  const uniqueAnswers = [
    ...new Set([
      correctAnswer,
      ...draft.distractors.map(String),
    ]),
  ];

  /*
   * Bảo hiểm cuối cùng.
   * Nếu generator nào đó vô tình tạo
   * đáp án số bị trùng thì tự bổ sung.
   */
  if (uniqueAnswers.length < 4) {
    const match = correctAnswer.match(
      /^(-?\d+(?:[.,]\d+)?)\s*(.*)$/,
    );

    if (match) {
      const value = Number(
        match[1].replace(",", "."),
      );

      const unit = match[2];

      const candidates = [
        value + 1,
        value - 1,
        value + 2,
        value - 2,
        value * 2,
        value / 2,
        value + 5,
        value - 5,
      ];

      for (const candidate of candidates) {
        const answer =
          `${Number(candidate.toFixed(2))}${unit}`;

        if (
          answer !== correctAnswer &&
          !uniqueAnswers.includes(answer)
        ) {
          uniqueAnswers.push(answer);
        }

        if (uniqueAnswers.length >= 4) {
          break;
        }
      }
    }
  }

  /*
   * Không crash ứng dụng chỉ vì
   * một generator bị thiếu distractor.
   */
  const emergencyAnswers = [
    "Không đủ dữ kiện",
    "Không thể xác định",
    "Các phương án trên đều sai",
    "Đại lượng không thay đổi",
  ];

  for (const answer of emergencyAnswers) {
    if (
      uniqueAnswers.length < 4 &&
      answer !== correctAnswer &&
      !uniqueAnswers.includes(answer)
    ) {
      uniqueAnswers.push(answer);
    }
  }

  const selected =
    uniqueAnswers.slice(0, 4);

  const offset =
    hash(draft.id) % 4;

  const answers = [
    ...selected.slice(offset),
    ...selected.slice(0, offset),
  ];

  return {
    id: draft.id,
    category: "physics",
    topic: draft.topic,
    difficulty: draft.difficulty,
    questionType: draft.questionType,
    question: draft.question,
    answers,
    correctAnswer,
    explanation: draft.explanation,
    fact: draft.fact,
    image: draft.image,
  };
}

/* =========================================================
   CÂU HỎI LÝ THUYẾT
========================================================= */

type TheoryTemplate = {
  key: string;
  topic: string;
  type: string;
  difficulty: QuestionDifficulty;
  question: string;
  answer: string;
  wrong: [string, string, string];
  explanation: string;
  fact?: string;
};

const theoryQuestions: TheoryTemplate[] = [
  /* ================= CƠ HỌC ================= */

  ...generateMechanicsBlock1Questions(),

  /* ================= CHUYỂN ĐỘNG ================= */

  ...generateMotionBlock1Questions(),

  /* ================= NĂNG LƯỢNG ================= */

  ...generateEnergyBlock1Questions(),

  /* ================= ĐIỆN HỌC ================= */

  ...generateElectricityBlock1Questions(),


];
  /* ================= CƠ HỌC — BLOCK 1 ================= */
function generateMechanicsBlock1Questions(): TheoryTemplate[] {
  return [
    {
      key: "mechanics-inertia",
      topic: "mechanics",
      type: "mechanics-inertia",
      difficulty: "easy",
      question:
        "Quán tính của một vật thể hiện xu hướng nào?",
      answer:
        "Giữ nguyên trạng thái đứng yên hoặc chuyển động",
      wrong: [
        "Luôn tăng vận tốc",
        "Luôn giảm khối lượng",
        "Luôn chuyển động tròn",
      ],
      explanation:
        "Quán tính là xu hướng bảo toàn trạng thái chuyển động của vật.",
    },

    {
      key: "mechanics-newton1",
      topic: "mechanics",
      type: "mechanics-newton-first-law",
      difficulty: "medium",
      question:
        "Nếu hợp lực tác dụng lên một vật bằng 0, vật có thể ở trạng thái nào?",
      answer:
        "Đứng yên hoặc chuyển động thẳng đều",
      wrong: [
        "Chỉ có thể đứng yên",
        "Luôn nhanh dần",
        "Luôn chuyển động tròn",
      ],
      explanation:
        "Theo định luật I Newton, khi hợp lực bằng 0, vận tốc của vật không thay đổi.",
    },

    {
      key: "mechanics-newton2",
      topic: "mechanics",
      type: "mechanics-newton-second-law",
      difficulty: "easy",
      question:
        "Theo định luật II Newton, gia tốc của vật cùng hướng với đại lượng nào?",
      answer:
        "Hợp lực tác dụng lên vật",
      wrong: [
        "Khối lượng của vật",
        "Quãng đường vật đi",
        "Thời gian chuyển động",
      ],
      explanation:
        "Từ F = ma, vector gia tốc cùng hướng với vector hợp lực.",
    },

    {
      key: "mechanics-newton3",
      topic: "mechanics",
      type: "mechanics-newton-third-law",
      difficulty: "medium",
      question:
        "Lực và phản lực trong định luật III Newton có đặc điểm nào?",
      answer:
        "Cùng độ lớn, ngược hướng và tác dụng lên hai vật khác nhau",
      wrong: [
        "Cùng hướng và tác dụng lên cùng một vật",
        "Khác độ lớn và cùng hướng",
        "Luôn triệt tiêu nhau vì cùng tác dụng lên một vật",
      ],
      explanation:
        "Hai lực tương tác có cùng độ lớn, ngược hướng nhưng đặt lên hai vật khác nhau.",
    },

    {
      key: "mechanics-mass",
      topic: "mechanics",
      type: "mechanics-mass-concept",
      difficulty: "easy",
      question:
        "Trong cơ học Newton, khối lượng đặc trưng cho tính chất nào của vật?",
      answer:
        "Mức quán tính",
      wrong: [
        "Màu sắc",
        "Nhiệt độ",
        "Điện tích",
      ],
      explanation:
        "Khối lượng càng lớn thì vật càng khó thay đổi vận tốc.",
    },

    {
      key: "mechanics-weight",
      topic: "mechanics",
      type: "mechanics-weight-concept",
      difficulty: "easy",
      question:
        "Trọng lực tác dụng lên vật gần mặt đất có hướng nào?",
      answer:
        "Thẳng đứng xuống dưới",
      wrong: [
        "Thẳng đứng lên trên",
        "Luôn nằm ngang",
        "Theo hướng chuyển động",
      ],
      explanation:
        "Trọng lực hướng về phía tâm Trái Đất.",
    },

    {
      key: "mechanics-friction",
      topic: "mechanics",
      type: "mechanics-friction-direction",
      difficulty: "medium",
      question:
        "Lực ma sát trượt thường có hướng như thế nào?",
      answer:
        "Ngược chiều chuyển động tương đối giữa hai bề mặt",
      wrong: [
        "Luôn hướng thẳng đứng",
        "Luôn cùng chiều chuyển động",
        "Luôn hướng về tâm Trái Đất",
      ],
      explanation:
        "Ma sát trượt cản trở chuyển động tương đối của hai bề mặt tiếp xúc.",
    },

    {
      key: "mechanics-friction-use",
      topic: "mechanics",
      type: "mechanics-friction-application",
      difficulty: "easy",
      question:
        "Tại sao lốp xe thường được tạo các rãnh trên bề mặt?",
      answer:
        "Để tăng khả năng bám đường",
      wrong: [
        "Để loại bỏ hoàn toàn trọng lực",
        "Để tăng khối lượng xe",
        "Để xe không cần động cơ",
      ],
      explanation:
        "Hoa lốp giúp tăng độ bám và hỗ trợ thoát nước.",
    },

    {
      key: "mechanics-freefall",
      topic: "mechanics",
      type: "mechanics-free-fall",
      difficulty: "medium",
      question:
        "Nếu bỏ qua sức cản không khí, các vật rơi tự do gần mặt đất có đặc điểm nào?",
      answer:
        "Có cùng gia tốc trọng trường tại cùng một nơi",
      wrong: [
        "Vật nặng luôn có gia tốc lớn hơn",
        "Vật nhẹ không có gia tốc",
        "Gia tốc phụ thuộc màu sắc vật",
      ],
      explanation:
        "Trong mô hình rơi tự do, gia tốc g không phụ thuộc khối lượng vật.",
    },

    {
      key: "mechanics-balanced-force",
      topic: "mechanics",
      type: "mechanics-balanced-force",
      difficulty: "medium",
      question:
        "Hai lực cân bằng tác dụng lên cùng một vật phải có đặc điểm cơ bản nào?",
      answer:
        "Cùng phương, ngược chiều và cùng độ lớn",
      wrong: [
        "Cùng chiều và khác độ lớn",
        "Vuông góc nhau",
        "Tác dụng lên hai vật khác nhau",
      ],
      explanation:
        "Hai lực cân bằng có hợp lực bằng 0.",
    },

    {
      key: "mechanics-spring",
      topic: "mechanics",
      type: "mechanics-elastic-force",
      difficulty: "easy",
      question:
        "Khi một lò xo bị kéo dãn trong giới hạn đàn hồi, nó tác dụng lực có xu hướng nào?",
      answer:
        "Đưa lò xo trở về trạng thái ban đầu",
      wrong: [
        "Làm lò xo dãn mãi",
        "Làm mất trọng lực",
        "Tăng khối lượng lò xo",
      ],
      explanation:
        "Lực đàn hồi chống lại biến dạng của vật.",
    },

    {
      key: "mechanics-density",
      topic: "mechanics",
      type: "mechanics-density-concept",
      difficulty: "easy",
      question:
        "Khối lượng riêng được xác định bằng công thức nào?",
      answer:
        "ρ = m/V",
      wrong: [
        "ρ = mV",
        "ρ = V/m²",
        "ρ = m + V",
      ],
      explanation:
        "Khối lượng riêng bằng khối lượng chia cho thể tích.",
    },

    {
      key: "mechanics-center-mass",
      topic: "mechanics",
      type: "mechanics-center-of-mass",
      difficulty: "hard",
      question:
        "Hạ thấp trọng tâm của một vật thường làm khả năng cân bằng của vật thay đổi thế nào?",
      answer:
        "Ổn định hơn",
      wrong: [
        "Luôn kém ổn định hơn",
        "Mất hoàn toàn trọng lực",
        "Không thể đứng yên",
      ],
      explanation:
        "Trọng tâm thấp thường giúp vật khó bị lật hơn.",
    },

    {
      key: "mechanics-momentum",
      topic: "mechanics",
      type: "mechanics-momentum-concept",
      difficulty: "medium",
      question:
        "Động lượng của một vật được xác định từ khối lượng và đại lượng nào?",
      answer:
        "Vận tốc",
      wrong: [
        "Nhiệt độ",
        "Thể tích",
        "Áp suất",
      ],
      explanation:
        "Động lượng p = mv.",
    },

    {
      key: "mechanics-momentum-conservation",
      topic: "mechanics",
      type: "mechanics-momentum-conservation",
      difficulty: "hard",
      question:
        "Trong một hệ kín không chịu ngoại lực đáng kể, đại lượng nào được bảo toàn khi các vật va chạm?",
      answer:
        "Tổng động lượng",
      wrong: [
        "Tổng vận tốc",
        "Khối lượng từng vật",
        "Gia tốc từng vật",
      ],
      explanation:
        "Tổng động lượng của hệ kín được bảo toàn.",
    },
  ];
}
  /* ================= CHUYỂN ĐỘNG — BLOCK 1 ================= */
function generateMotionBlock1Questions(): TheoryTemplate[] {
  return [
    {
      key: "motion-speed",
      topic: "motion",
      type: "motion-speed-definition",
      difficulty: "easy",
      question:
        "Tốc độ trung bình được tính bằng công thức nào?",
      answer:
        "Quãng đường chia cho thời gian",
      wrong: [
        "Thời gian chia cho quãng đường",
        "Quãng đường nhân thời gian",
        "Quãng đường cộng thời gian",
      ],
      explanation:
        "v = s/t.",
    },

    {
      key: "motion-uniform",
      topic: "motion",
      type: "motion-uniform-concept",
      difficulty: "easy",
      question:
        "Trong chuyển động thẳng đều, vận tốc có đặc điểm nào?",
      answer:
        "Không đổi",
      wrong: [
        "Tăng đều",
        "Giảm đều",
        "Luôn bằng 0",
      ],
      explanation:
        "Chuyển động thẳng đều có vector vận tốc không đổi.",
    },

    {
      key: "motion-acceleration",
      topic: "motion",
      type: "motion-acceleration-definition",
      difficulty: "medium",
      question:
        "Gia tốc mô tả mức độ thay đổi của đại lượng nào theo thời gian?",
      answer:
        "Vận tốc",
      wrong: [
        "Khối lượng",
        "Thể tích",
        "Nhiệt lượng",
      ],
      explanation:
        "Gia tốc là tốc độ biến thiên của vận tốc theo thời gian.",
    },

    {
      key: "motion-negative-acceleration",
      topic: "motion",
      type: "motion-deceleration",
      difficulty: "medium",
      question:
        "Một xe đang chạy thẳng về phía trước nhưng chậm dần. Vector gia tốc thường hướng thế nào so với vector vận tốc?",
      answer:
        "Ngược hướng",
      wrong: [
        "Cùng hướng",
        "Luôn vuông góc",
        "Gia tốc luôn bằng 0",
      ],
      explanation:
        "Khi chuyển động thẳng chậm dần, gia tốc ngược hướng vận tốc.",
    },

    {
      key: "motion-reference",
      topic: "motion",
      type: "motion-reference-frame",
      difficulty: "medium",
      question:
        "Một hành khách ngồi yên trên ghế của xe đang chạy. So với chiếc xe, hành khách ở trạng thái nào?",
      answer:
        "Đứng yên",
      wrong: [
        "Chuyển động nhanh dần",
        "Rơi tự do",
        "Chuyển động tròn",
      ],
      explanation:
        "Chuyển động phụ thuộc vật được chọn làm mốc.",
    },

    {
      key: "motion-relative",
      topic: "motion",
      type: "motion-relative-concept",
      difficulty: "medium",
      question:
        "Một người ngồi trên tàu đang chạy có thể đứng yên so với tàu nhưng chuyển động so với mặt đất. Điều này cho thấy điều gì?",
      answer:
        "Chuyển động có tính tương đối",
      wrong: [
        "Khối lượng có tính tương đối trong mọi trường hợp",
        "Trọng lực không tồn tại",
        "Thời gian luôn bằng 0",
      ],
      explanation:
        "Trạng thái chuyển động phụ thuộc hệ quy chiếu.",
    },

    {
      key: "motion-distance-displacement",
      topic: "motion",
      type: "motion-distance-displacement",
      difficulty: "hard",
      question:
        "Một người chạy một vòng sân rồi trở về đúng vị trí xuất phát. Độ dịch chuyển của người đó bằng bao nhiêu?",
      answer:
        "0",
      wrong: [
        "Bằng chiều dài một vòng sân",
        "Bằng nửa vòng sân",
        "Không thể xác định",
      ],
      explanation:
        "Vị trí cuối trùng vị trí đầu nên độ dịch chuyển bằng 0.",
    },

    {
      key: "motion-speedometer",
      topic: "motion",
      type: "motion-speedometer",
      difficulty: "easy",
      question:
        "Đồng hồ tốc độ trên ô tô chủ yếu cho biết đại lượng nào tại thời điểm quan sát?",
      answer:
        "Tốc độ tức thời",
      wrong: [
        "Tốc độ trung bình của cả chuyến đi",
        "Gia tốc trọng trường",
        "Khối lượng ô tô",
      ],
      explanation:
        "Speedometer hiển thị độ lớn vận tốc tại thời điểm gần hiện tại.",
    },

    {
      key: "motion-graph-position",
      topic: "motion",
      type: "motion-position-time-graph",
      difficulty: "hard",
      question:
        "Trên đồ thị vị trí - thời gian, độ dốc của đường biểu diễn cho biết đại lượng nào?",
      answer:
        "Vận tốc",
      wrong: [
        "Khối lượng",
        "Lực",
        "Nhiệt độ",
      ],
      explanation:
        "Độ dốc Δx/Δt chính là vận tốc.",
    },

    {
      key: "motion-graph-velocity",
      topic: "motion",
      type: "motion-velocity-time-graph",
      difficulty: "hard",
      question:
        "Trên đồ thị vận tốc - thời gian, độ dốc của đường biểu diễn cho biết đại lượng nào?",
      answer:
        "Gia tốc",
      wrong: [
        "Khối lượng",
        "Áp suất",
        "Công suất",
      ],
      explanation:
        "Độ dốc Δv/Δt là gia tốc.",
    },

    {
      key: "motion-vt-area",
      topic: "motion",
      type: "motion-vt-area",
      difficulty: "hard",
      question:
        "Trong trường hợp chuyển động một chiều, diện tích đại số dưới đồ thị vận tốc - thời gian biểu diễn đại lượng nào?",
      answer:
        "Độ dịch chuyển",
      wrong: [
        "Gia tốc",
        "Khối lượng",
        "Lực",
      ],
      explanation:
        "Tích phân vận tốc theo thời gian cho độ dịch chuyển.",
    },
  ];
}
  /* ================= ĐIỆN HỌC — BLOCK 1 ================= */
function generateElectricityBlock1Questions(): TheoryTemplate[] {
  return [
    {
      key: "electric-current",
      topic: "electricity",
      type: "electric-current-concept",
      difficulty: "easy",
      question:
        "Dòng điện là gì?",
      answer:
        "Dòng chuyển dời có hướng của các hạt mang điện",
      wrong: [
        "Chuyển động nhiệt hỗn loạn của mọi phân tử",
        "Dòng chuyển động của ánh sáng",
        "Sự truyền âm trong không khí",
      ],
      explanation:
        "Dòng điện là chuyển động có hướng của điện tích.",
    },

    {
      key: "electric-voltage",
      topic: "electricity",
      type: "electric-voltage-unit",
      difficulty: "easy",
      question:
        "Đơn vị SI của hiệu điện thế là gì?",
      answer:
        "Vôn (V)",
      wrong: [
        "Ampe (A)",
        "Ôm (Ω)",
        "Oát (W)",
      ],
      explanation:
        "Hiệu điện thế được đo bằng vôn.",
    },

    {
      key: "electric-current-unit",
      topic: "electricity",
      type: "electric-current-unit",
      difficulty: "easy",
      question:
        "Đơn vị SI của cường độ dòng điện là gì?",
      answer:
        "Ampe (A)",
      wrong: [
        "Vôn (V)",
        "Jun (J)",
        "Ôm (Ω)",
      ],
      explanation:
        "Cường độ dòng điện được đo bằng ampe.",
    },

    {
      key: "electric-resistance-unit",
      topic: "electricity",
      type: "electric-resistance-unit",
      difficulty: "easy",
      question:
        "Đơn vị của điện trở là gì?",
      answer:
        "Ôm (Ω)",
      wrong: [
        "Vôn (V)",
        "Ampe (A)",
        "Cu-lông (C)",
      ],
      explanation:
        "Điện trở được đo bằng ôm.",
    },

    {
      key: "electric-ammeter",
      topic: "electricity",
      type: "electric-ammeter-connection",
      difficulty: "medium",
      question:
        "Muốn đo cường độ dòng điện qua một thiết bị, ampe kế phải được mắc như thế nào với thiết bị?",
      answer:
        "Nối tiếp",
      wrong: [
        "Song song",
        "Không cần nối vào mạch",
        "Nối trực tiếp hai cực nguồn",
      ],
      explanation:
        "Ampe kế phải nằm trên đường dòng điện cần đo.",
    },

    {
      key: "electric-voltmeter",
      topic: "electricity",
      type: "electric-voltmeter-connection",
      difficulty: "medium",
      question:
        "Muốn đo hiệu điện thế giữa hai đầu một điện trở, vôn kế phải mắc thế nào?",
      answer:
        "Song song với điện trở",
      wrong: [
        "Nối tiếp với điện trở",
        "Nối tiếp với ampe kế bắt buộc",
        "Không nối vào mạch",
      ],
      explanation:
        "Vôn kế đo chênh lệch điện thế giữa hai điểm nên được mắc song song.",
    },

    {
      key: "electric-series-current",
      topic: "electricity",
      type: "electric-series-current",
      difficulty: "medium",
      question:
        "Trong mạch nối tiếp, cường độ dòng điện qua các phần tử có đặc điểm nào?",
      answer:
        "Bằng nhau",
      wrong: [
        "Luôn tăng dần",
        "Luôn giảm dần",
        "Bằng 0 ở phần tử cuối",
      ],
      explanation:
        "Mạch nối tiếp chỉ có một đường đi của dòng điện.",
    },

    {
      key: "electric-parallel-voltage",
      topic: "electricity",
      type: "electric-parallel-voltage",
      difficulty: "medium",
      question:
        "Trong mạch song song, hiệu điện thế giữa hai đầu các nhánh có đặc điểm nào?",
      answer:
        "Bằng nhau",
      wrong: [
        "Luôn khác nhau",
        "Luôn bằng 0",
        "Tăng theo số nhánh",
      ],
      explanation:
        "Các nhánh song song nối vào cùng hai nút của mạch.",
    },

    {
      key: "electric-short",
      topic: "electricity",
      type: "electric-short-circuit",
      difficulty: "medium",
      question:
        "Hiện tượng đoản mạch thường khiến cường độ dòng điện trong mạch thay đổi thế nào?",
      answer:
        "Tăng rất lớn",
      wrong: [
        "Luôn bằng 0",
        "Giảm về đúng 1 A",
        "Không thay đổi",
      ],
      explanation:
        "Điện trở của đường đoản mạch rất nhỏ nên dòng điện có thể tăng mạnh.",
    },

    {
      key: "electric-fuse",
      topic: "electricity",
      type: "electric-fuse",
      difficulty: "easy",
      question:
        "Cầu chì có tác dụng chính nào trong mạch điện?",
      answer:
        "Ngắt mạch khi dòng điện quá lớn",
      wrong: [
        "Tăng điện áp nguồn",
        "Tạo điện năng vô hạn",
        "Làm điện trở luôn bằng 0",
      ],
      explanation:
        "Dây chảy của cầu chì nóng chảy khi dòng điện vượt mức an toàn.",
    },
  ];
}
  /* ================= NĂNG LƯỢNG — BLOCK 1 ================= */
function generateEnergyBlock1Questions(): TheoryTemplate[] {
  return [
    {
      key: "energy-work",
      topic: "energy",
      type: "energy-work-concept",
      difficulty: "easy",
      question:
        "Khi lực cùng hướng với chuyển động, công cơ học được tính theo biểu thức nào?",
      answer: "A = Fs",
      wrong: [
        "A = F/s",
        "A = F + s",
        "A = s/F",
      ],
      explanation:
        "Nếu lực cùng hướng độ dịch chuyển thì A = Fs.",
    },

    {
      key: "energy-power",
      topic: "energy",
      type: "energy-power-concept",
      difficulty: "easy",
      question:
        "Công suất cho biết điều gì?",
      answer:
        "Tốc độ thực hiện công",
      wrong: [
        "Khối lượng của vật",
        "Thể tích vật",
        "Độ lớn trọng lực",
      ],
      explanation:
        "P = A/t.",
    },

    {
      key: "energy-kinetic",
      topic: "energy",
      type: "energy-kinetic-concept",
      difficulty: "easy",
      question:
        "Một vật có động năng vì nó đang có đặc điểm nào?",
      answer:
        "Đang chuyển động",
      wrong: [
        "Có màu sắc",
        "Có nhiệt độ bằng 0°C",
        "Luôn đứng yên",
      ],
      explanation:
        "Động năng là năng lượng gắn với chuyển động.",
    },

    {
      key: "energy-potential",
      topic: "energy",
      type: "energy-potential-gravity",
      difficulty: "medium",
      question:
        "Gần mặt đất, khi nâng một vật lên cao hơn và giữ nguyên khối lượng, thế năng trọng trường của nó thay đổi thế nào?",
      answer:
        "Tăng",
      wrong: [
        "Giảm",
        "Luôn bằng 0",
        "Không phụ thuộc độ cao",
      ],
      explanation:
        "Trong gần đúng quen thuộc, thế năng trọng trường Wt = mgh.",
    },

    {
      key: "energy-conservation",
      topic: "energy",
      type: "energy-conservation",
      difficulty: "medium",
      question:
        "Nếu chỉ có lực thế thực hiện công, tổng động năng và thế năng của vật được gọi là gì và có đặc điểm nào?",
      answer:
        "Cơ năng và được bảo toàn",
      wrong: [
        "Nhiệt năng và luôn tăng",
        "Điện năng và luôn giảm",
        "Công suất và bằng 0",
      ],
      explanation:
        "Khi bỏ qua các lực không bảo toàn, cơ năng được bảo toàn.",
    },
  ];
}

  /* =========================================================
   NHIỆT HỌC - BLOCK 1
   NHIỆT ĐỘ - NHIỆT NĂNG - TRUYỀN NHIỆT
   DẪN NHIỆT - ĐỐI LƯU - BỨC XẠ - NỞ VÌ NHIỆT
========================================================= */

function generateHeatBlock1Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-heat-b1-${id}`,
        topic: "heat",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. NHIỆT ĐỘ
  ===================================================== */

  addQuestion(
    "temperature-concept",
    "heat-temperature-concept",
    "Nhiệt độ của vật liên quan trực tiếp đến mức độ chuyển động nhiệt của các hạt cấu tạo nên vật như thế nào?",
    "Nhiệt độ cao thường tương ứng chuyển động nhiệt mạnh hơn",
    [
      "Nhiệt độ cao nghĩa là các hạt ngừng chuyển động",
      "Không có bất kỳ liên hệ nào",
      "Nhiệt độ chỉ phụ thuộc màu sắc",
    ],
    "Theo mô hình vi mô, nhiệt độ liên hệ với mức độ chuyển động nhiệt của các hạt cấu tạo nên vật.",
    "easy",
  );

  addQuestion(
    "temperature-hotter",
    "heat-temperature-concept",
    "Hai vật cùng loại, vật A có nhiệt độ cao hơn vật B. Nhìn chung các hạt trong vật A chuyển động nhiệt như thế nào so với vật B?",
    "Mạnh hơn",
    [
      "Yếu hơn",
      "Hoàn toàn đứng yên",
      "Luôn giống hệt vật B",
    ],
    "Nhiệt độ cao hơn thường tương ứng với chuyển động nhiệt của các hạt mạnh hơn.",
    "easy",
  );

  addQuestion(
    "temperature-measure",
    "heat-temperature",
    "Dụng cụ thường dùng để đo nhiệt độ là gì?",
    "Nhiệt kế",
    [
      "Lực kế",
      "Ampe kế",
      "Vôn kế",
    ],
    "Nhiệt kế là dụng cụ dùng để đo nhiệt độ.",
    "easy",
  );

  addQuestion(
    "temperature-celsius",
    "heat-temperature-unit",
    "Đơn vị độ C được ký hiệu như thế nào?",
    "°C",
    [
      "°F",
      "K",
      "J",
    ],
    "Độ Celsius được ký hiệu là °C.",
    "easy",
  );

  addQuestion(
    "temperature-kelvin",
    "heat-temperature-unit",
    "Đơn vị nhiệt độ trong hệ SI là gì?",
    "Kelvin (K)",
    [
      "Celsius (°C)",
      "Joule (J)",
      "Watt (W)",
    ],
    "Đơn vị nhiệt độ nhiệt động lực học trong hệ SI là kelvin, ký hiệu K.",
    "easy",
  );

  /* =====================================================
     2. CHUYỂN ĐỘNG NHIỆT CỦA CÁC HẠT
  ===================================================== */

  addQuestion(
    "particle-motion",
    "heat-particle-motion",
    "Các phân tử cấu tạo nên vật chất có đặc điểm chuyển động nào?",
    "Chuyển động không ngừng",
    [
      "Luôn đứng yên",
      "Chỉ chuyển động khi có ánh sáng",
      "Chỉ chuyển động trong chất khí",
    ],
    "Các hạt cấu tạo nên vật chất luôn chuyển động nhiệt.",
    "easy",
  );

  addQuestion(
    "particle-heating",
    "heat-particle-motion",
    "Khi nhiệt độ của một vật tăng, chuyển động nhiệt của các hạt cấu tạo nên vật thường thay đổi thế nào?",
    "Nhanh và mạnh hơn",
    [
      "Chậm dần rồi dừng hẳn",
      "Không thay đổi",
      "Các hạt biến mất",
    ],
    "Khi nhiệt độ tăng, chuyển động nhiệt của các hạt thường mạnh hơn.",
    "easy",
  );

  addQuestion(
    "particle-cooling",
    "heat-particle-motion",
    "Khi một vật nguội đi, chuyển động nhiệt của các hạt cấu tạo nên vật nhìn chung thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Luôn tăng gấp đôi",
      "Không liên quan đến nhiệt độ",
    ],
    "Khi nhiệt độ giảm, mức độ chuyển động nhiệt của các hạt nhìn chung giảm.",
    "easy",
  );

  addQuestion(
    "diffusion-temperature",
    "heat-particle-motion",
    "Hiện tượng khuếch tán thường xảy ra nhanh hơn khi nhiệt độ tăng chủ yếu vì sao?",
    "Các hạt chuyển động nhiệt mạnh hơn",
    [
      "Các hạt ngừng chuyển động",
      "Khối lượng mọi hạt giảm về 0",
      "Trọng lực biến mất",
    ],
    "Nhiệt độ cao làm chuyển động nhiệt của các hạt mạnh hơn nên quá trình khuếch tán thường diễn ra nhanh hơn.",
    "medium",
  );

  /* =====================================================
     3. NHIỆT NĂNG
  ===================================================== */

  addQuestion(
    "thermal-energy",
    "heat-thermal-energy",
    "Nhiệt năng của một vật liên quan đến năng lượng nào của các hạt cấu tạo nên vật?",
    "Năng lượng chuyển động nhiệt của các hạt",
    [
      "Chỉ thế năng trọng trường của cả vật",
      "Chỉ năng lượng ánh sáng",
      "Chỉ điện năng",
    ],
    "Nhiệt năng gắn với chuyển động nhiệt và trạng thái vi mô của các hạt cấu tạo nên vật.",
    "easy",
  );

  addQuestion(
    "thermal-energy-temperature",
    "heat-thermal-energy",
    "Khi một vật được làm nóng, nhiệt năng của vật thường thay đổi thế nào?",
    "Tăng",
    [
      "Giảm",
      "Luôn bằng 0",
      "Không thể thay đổi",
    ],
    "Khi vật nhận năng lượng và nóng lên, nhiệt năng của vật thường tăng.",
    "easy",
  );

  addQuestion(
    "thermal-energy-cooling",
    "heat-thermal-energy",
    "Một vật đang nóng nguội dần và truyền năng lượng ra môi trường. Nhiệt năng của vật thường thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Luôn không đổi",
      "Tăng vô hạn",
    ],
    "Khi vật truyền năng lượng nhiệt ra môi trường và nguội đi, nhiệt năng của vật giảm.",
    "easy",
  );

  /* =====================================================
     4. TRUYỀN NHIỆT
  ===================================================== */

  addQuestion(
    "heat-transfer-direction",
    "heat-transfer",
    "Khi hai vật có nhiệt độ khác nhau tiếp xúc với nhau, năng lượng nhiệt tự truyền chủ yếu theo chiều nào?",
    "Từ vật nóng hơn sang vật lạnh hơn",
    [
      "Từ vật lạnh hơn sang vật nóng hơn",
      "Luôn từ vật nhẹ sang vật nặng",
      "Không bao giờ truyền",
    ],
    "Năng lượng nhiệt tự truyền từ nơi có nhiệt độ cao hơn sang nơi có nhiệt độ thấp hơn.",
    "easy",
  );

  addQuestion(
    "heat-transfer-equal-temperature",
    "heat-transfer",
    "Hai vật tiếp xúc đã có cùng nhiệt độ. Khi đó sự truyền nhiệt thuần giữa chúng như thế nào?",
    "Không còn truyền nhiệt thuần",
    [
      "Luôn truyền từ vật thứ nhất sang vật thứ hai",
      "Luôn truyền từ vật nhẹ sang vật nặng",
      "Tăng liên tục",
    ],
    "Khi hai vật đạt cùng nhiệt độ, chúng ở trạng thái cân bằng nhiệt và không còn dòng nhiệt thuần giữa chúng.",
    "medium",
  );

  addQuestion(
    "heat-transfer-hot-water",
    "heat-transfer",
    "Thả một chiếc thìa lạnh vào cốc nước nóng. Ban đầu năng lượng nhiệt truyền chủ yếu theo chiều nào?",
    "Từ nước nóng sang thìa",
    [
      "Từ thìa sang nước",
      "Từ không khí vào nước בלבד",
      "Không có truyền nhiệt",
    ],
    "Nước có nhiệt độ cao hơn nên truyền năng lượng nhiệt sang chiếc thìa lạnh hơn.",
    "easy",
  );

  addQuestion(
    "heat-transfer-ice",
    "heat-transfer",
    "Thả một viên đá lạnh vào cốc nước ấm. Năng lượng nhiệt truyền chủ yếu theo chiều nào?",
    "Từ nước sang viên đá",
    [
      "Từ viên đá sang nước",
      "Không có truyền nhiệt",
      "Từ viên đá ra ngoài không khí בלבד",
    ],
    "Năng lượng nhiệt truyền từ nước có nhiệt độ cao hơn sang viên đá có nhiệt độ thấp hơn.",
    "easy",
  );

  /* =====================================================
     5. CÂN BẰNG NHIỆT
  ===================================================== */

  addQuestion(
    "thermal-equilibrium",
    "heat-equilibrium",
    "Hai vật tiếp xúc với nhau đạt trạng thái cân bằng nhiệt khi nào?",
    "Khi nhiệt độ của chúng bằng nhau",
    [
      "Khi khối lượng của chúng bằng nhau",
      "Khi thể tích của chúng bằng nhau",
      "Khi chúng có cùng màu",
    ],
    "Cân bằng nhiệt đạt được khi các vật tiếp xúc có cùng nhiệt độ.",
    "easy",
  );

  addQuestion(
    "equilibrium-hot-cold",
    "heat-equilibrium",
    "Một vật nóng tiếp xúc với một vật lạnh trong hệ cách nhiệt. Sau đủ lâu, điều gì xảy ra?",
    "Hai vật tiến tới cùng nhiệt độ",
    [
      "Vật nóng ngày càng nóng hơn",
      "Vật lạnh ngày càng lạnh hơn",
      "Cả hai luôn giữ nguyên nhiệt độ ban đầu",
    ],
    "Năng lượng truyền từ vật nóng sang vật lạnh cho tới khi hệ đạt cân bằng nhiệt.",
    "easy",
  );

  addQuestion(
    "equilibrium-final-temp",
    "heat-equilibrium",
    "Hai vật có nhiệt độ ban đầu khác nhau được cho tiếp xúc trong hệ cách nhiệt. Nhiệt độ cân bằng thường nằm ở đâu?",
    "Giữa hai nhiệt độ ban đầu",
    [
      "Luôn lớn hơn cả hai nhiệt độ ban đầu",
      "Luôn nhỏ hơn cả hai nhiệt độ ban đầu",
      "Luôn bằng 0°C",
    ],
    "Trong trường hợp thông thường không có chuyển pha hay nguồn nhiệt khác, nhiệt độ cân bằng nằm giữa hai nhiệt độ ban đầu.",
    "medium",
  );

  /* =====================================================
     6. DẪN NHIỆT
  ===================================================== */

  addQuestion(
    "conduction",
    "heat-conduction",
    "Một đầu thìa kim loại đặt trong nước nóng, sau một thời gian cán thìa cũng nóng lên chủ yếu do hình thức truyền nhiệt nào?",
    "Dẫn nhiệt",
    [
      "Đối lưu của kim loại",
      "Bay hơi",
      "Ngưng tụ",
    ],
    "Năng lượng truyền qua vật rắn từ vùng nóng sang vùng lạnh chủ yếu bằng dẫn nhiệt.",
    "easy",
  );

  addQuestion(
    "conduction-definition",
    "heat-conduction",
    "Dẫn nhiệt là hình thức truyền năng lượng nhiệt chủ yếu như thế nào?",
    "Từ phần nóng sang phần lạnh của vật hoặc giữa các vật tiếp xúc",
    [
      "Chỉ bằng chuyển động của cả khối chất lỏng",
      "Chỉ xảy ra trong chân không",
      "Chỉ xảy ra khi có ánh sáng",
    ],
    "Trong dẫn nhiệt, năng lượng truyền qua vật chất mà không cần có chuyển động khối của toàn bộ môi trường.",
    "easy",
  );

  addQuestion(
    "conduction-metal",
    "heat-conduction",
    "Vật liệu nào sau đây thường dẫn nhiệt tốt?",
    "Kim loại",
    [
      "Gỗ khô",
      "Xốp",
      "Không khí",
    ],
    "Kim loại nhìn chung là chất dẫn nhiệt tốt.",
    "easy",
  );

  addQuestion(
    "conduction-copper",
    "heat-conduction",
    "Vì sao đồng thường được dùng ở đáy hoặc phần truyền nhiệt của dụng cụ nấu ăn?",
    "Đồng dẫn nhiệt tốt",
    [
      "Đồng hoàn toàn không truyền nhiệt",
      "Đồng luôn có nhiệt độ 0°C",
      "Đồng ngăn mọi bức xạ",
    ],
    "Đồng có khả năng dẫn nhiệt tốt nên truyền năng lượng nhiệt hiệu quả.",
    "easy",
  );

  addQuestion(
    "conduction-handle",
    "heat-conduction",
    "Vì sao tay cầm của nhiều nồi hoặc chảo được làm bằng nhựa hay gỗ?",
    "Vì chúng dẫn nhiệt kém",
    [
      "Vì chúng dẫn nhiệt tốt hơn kim loại",
      "Vì chúng tạo ra nhiệt vô hạn",
      "Vì chúng làm tăng nhiệt độ tay",
    ],
    "Nhựa và gỗ dẫn nhiệt kém hơn kim loại nên giúp hạn chế nhiệt truyền tới tay.",
    "easy",
  );

  /* =====================================================
     7. CHẤT DẪN NHIỆT KÉM
  ===================================================== */

  addQuestion(
    "insulator",
    "heat-insulator",
    "Vật liệu dẫn nhiệt kém thường được gọi là gì?",
    "Chất cách nhiệt",
    [
      "Chất siêu dẫn điện",
      "Nguồn nhiệt",
      "Chất phóng xạ",
    ],
    "Chất cách nhiệt là vật liệu hạn chế sự truyền nhiệt.",
    "easy",
  );

  addQuestion(
    "wood-insulator",
    "heat-insulator",
    "So với kim loại, gỗ khô thường có khả năng dẫn nhiệt như thế nào?",
    "Kém hơn",
    [
      "Tốt hơn rất nhiều",
      "Luôn bằng nhau",
      "Dẫn nhiệt vô hạn",
    ],
    "Gỗ khô là chất dẫn nhiệt kém so với phần lớn kim loại.",
    "easy",
  );

  addQuestion(
    "air-insulator",
    "heat-insulator",
    "Không khí đứng yên thường có đặc điểm dẫn nhiệt nào?",
    "Dẫn nhiệt kém",
    [
      "Dẫn nhiệt cực tốt như kim loại",
      "Không có bất kỳ năng lượng nào",
      "Luôn dẫn nhiệt vô hạn",
    ],
    "Không khí đứng yên là chất dẫn nhiệt tương đối kém.",
    "medium",
  );

  addQuestion(
    "double-wall",
    "heat-insulator",
    "Lớp không khí giữa hai lớp kính có thể giúp giảm truyền nhiệt chủ yếu vì sao?",
    "Không khí dẫn nhiệt kém",
    [
      "Không khí là kim loại",
      "Không khí luôn có nhiệt độ 0 K",
      "Không khí làm nhiệt biến mất",
    ],
    "Lớp khí được giữ tương đối đứng yên giúp hạn chế dẫn nhiệt và đối lưu.",
    "medium",
  );

  /* =====================================================
     8. ĐỐI LƯU
  ===================================================== */

  addQuestion(
    "convection",
    "heat-convection",
    "Trong chất lỏng và chất khí, sự truyền nhiệt kèm chuyển động của các khối vật chất được gọi là gì?",
    "Đối lưu",
    [
      "Khúc xạ",
      "Phản xạ",
      "Nhiễm điện",
    ],
    "Đối lưu xảy ra do chuyển động của các phần chất lưu.",
    "easy",
  );

  addQuestion(
    "convection-medium",
    "heat-convection",
    "Đối lưu xảy ra chủ yếu trong những môi trường nào?",
    "Chất lỏng và chất khí",
    [
      "Chỉ trong chất rắn",
      "Chỉ trong chân không",
      "Chỉ trong kim loại",
    ],
    "Đối lưu gắn với chuyển động khối của chất lưu nên chủ yếu xảy ra trong chất lỏng và chất khí.",
    "easy",
  );

  addQuestion(
    "convection-heated-water",
    "heat-convection",
    "Khi đun nước từ phía dưới, phần nước nóng ở dưới thường có xu hướng như thế nào?",
    "Đi lên",
    [
      "Luôn đi xuống",
      "Đứng yên tuyệt đối",
      "Biến thành chất rắn ngay",
    ],
    "Nước nóng thường có khối lượng riêng nhỏ hơn và có xu hướng đi lên, tạo dòng đối lưu.",
    "easy",
  );

  addQuestion(
    "convection-cold-water",
    "heat-convection",
    "Trong dòng đối lưu của nước, phần nước lạnh hơn thường có xu hướng nào?",
    "Đi xuống",
    [
      "Đi lên nhanh hơn phần nóng",
      "Biến mất",
      "Luôn nằm ngang",
    ],
    "Phần nước lạnh thường có khối lượng riêng lớn hơn nên có xu hướng đi xuống.",
    "easy",
  );

  addQuestion(
    "convection-air",
    "heat-convection",
    "Không khí gần một nguồn nhiệt được làm nóng thường có xu hướng nào?",
    "Bốc lên",
    [
      "Chìm xuống ngay",
      "Đứng yên tuyệt đối",
      "Biến thành chất lỏng",
    ],
    "Không khí nóng thường nở ra, có khối lượng riêng nhỏ hơn và có xu hướng bốc lên.",
    "easy",
  );

  /* =====================================================
     9. ỨNG DỤNG ĐỐI LƯU
  ===================================================== */

  addQuestion(
    "convection-heater",
    "heat-convection-application",
    "Vì sao máy sưởi trong phòng thường được đặt tương đối thấp?",
    "Không khí nóng bốc lên và tạo dòng đối lưu",
    [
      "Không khí nóng luôn chìm xuống",
      "Nhiệt chỉ truyền theo phương ngang",
      "Để ngăn hoàn toàn bức xạ nhiệt",
    ],
    "Không khí được làm nóng gần máy sưởi bốc lên, còn không khí lạnh hơn đi xuống tạo dòng đối lưu.",
    "medium",
  );

  addQuestion(
    "convection-ac",
    "heat-convection-application",
    "Vì sao máy điều hòa thường được lắp ở vị trí tương đối cao trong phòng?",
    "Không khí lạnh có xu hướng đi xuống",
    [
      "Không khí lạnh luôn đi lên",
      "Không khí nóng luôn đi xuống",
      "Đối lưu không xảy ra trong không khí",
    ],
    "Không khí được làm lạnh có xu hướng đi xuống, góp phần tạo dòng đối lưu trong phòng.",
    "medium",
  );

  addQuestion(
    "convection-boiling",
    "heat-convection-application",
    "Khi đun một nồi nước từ đáy, nhiệt được phân bố trong nước chủ yếu nhờ hiện tượng nào?",
    "Đối lưu",
    [
      "Phản xạ ánh sáng",
      "Nhiễm điện",
      "Khúc xạ",
    ],
    "Các dòng nước nóng đi lên và nước lạnh đi xuống giúp truyền nhiệt trong chất lỏng.",
    "easy",
  );

  /* =====================================================
     10. BỨC XẠ NHIỆT
  ===================================================== */

  addQuestion(
    "radiation",
    "heat-radiation",
    "Năng lượng từ Mặt Trời truyền qua khoảng không vũ trụ tới Trái Đất chủ yếu bằng cách nào?",
    "Bức xạ điện từ",
    [
      "Dẫn nhiệt",
      "Đối lưu không khí từ Mặt Trời",
      "Dòng nước",
    ],
    "Bức xạ điện từ có thể truyền qua chân không.",
    "easy",
  );

  addQuestion(
    "radiation-vacuum",
    "heat-radiation",
    "Hình thức truyền nhiệt nào có thể truyền qua chân không?",
    "Bức xạ nhiệt",
    [
      "Dẫn nhiệt",
      "Đối lưu",
      "Cả dẫn nhiệt và đối lưu",
    ],
    "Bức xạ nhiệt không cần môi trường vật chất để truyền.",
    "easy",
  );

  addQuestion(
    "radiation-medium",
    "heat-radiation",
    "Bức xạ nhiệt có bắt buộc phải có môi trường vật chất để truyền không?",
    "Không",
    [
      "Có, luôn cần chất rắn",
      "Có, luôn cần chất lỏng",
      "Có, luôn cần không khí",
    ],
    "Bức xạ điện từ có thể truyền qua chân không.",
    "easy",
  );

  addQuestion(
    "radiation-fire",
    "heat-radiation",
    "Đứng gần một đống lửa, ta có thể cảm thấy nóng dù không chạm vào lửa. Một phần năng lượng truyền tới cơ thể bằng cách nào?",
    "Bức xạ nhiệt",
    [
      "Chỉ do dẫn nhiệt trực tiếp",
      "Chỉ do ngưng tụ",
      "Chỉ do đông đặc",
    ],
    "Đống lửa phát bức xạ điện từ, đặc biệt là bức xạ hồng ngoại, truyền năng lượng tới cơ thể.",
    "easy",
  );

  /* =====================================================
     11. SO SÁNH 3 HÌNH THỨC TRUYỀN NHIỆT
  ===================================================== */

  addQuestion(
    "transfer-solid",
    "heat-transfer-method",
    "Trong một thanh kim loại rắn, hình thức truyền nhiệt chủ yếu là gì?",
    "Dẫn nhiệt",
    [
      "Đối lưu",
      "Bay hơi",
      "Ngưng tụ",
    ],
    "Trong chất rắn, đặc biệt là kim loại, nhiệt thường truyền chủ yếu bằng dẫn nhiệt.",
    "easy",
  );

  addQuestion(
    "transfer-fluid",
    "heat-transfer-method",
    "Trong chất lỏng được đun nóng, hình thức truyền nhiệt gắn với chuyển động của các phần chất lỏng là gì?",
    "Đối lưu",
    [
      "Dẫn điện",
      "Phản xạ",
      "Khúc xạ",
    ],
    "Sự chuyển động khối của chất lỏng tạo nên dòng đối lưu.",
    "easy",
  );

  addQuestion(
    "transfer-space",
    "heat-transfer-method",
    "Trong khoảng chân không giữa Mặt Trời và Trái Đất, hình thức truyền năng lượng nhiệt phù hợp là gì?",
    "Bức xạ",
    [
      "Đối lưu",
      "Dẫn nhiệt",
      "Cả dẫn nhiệt và đối lưu",
    ],
    "Dẫn nhiệt và đối lưu cần vật chất, còn bức xạ có thể truyền qua chân không.",
    "easy",
  );

  addQuestion(
    "transfer-three",
    "heat-transfer-method",
    "Ba hình thức truyền nhiệt cơ bản thường được học là gì?",
    "Dẫn nhiệt, đối lưu và bức xạ nhiệt",
    [
      "Phản xạ, khúc xạ và giao thoa",
      "Bay hơi, nóng chảy và đông đặc",
      "Dòng điện, điện áp và điện trở",
    ],
    "Ba cơ chế truyền nhiệt cơ bản là dẫn nhiệt, đối lưu và bức xạ.",
    "easy",
  );

  /* =====================================================
     12. NỞ VÌ NHIỆT
  ===================================================== */

  addQuestion(
    "expansion",
    "heat-thermal-expansion",
    "Phần lớn vật rắn khi được nung nóng có xu hướng thay đổi kích thước thế nào?",
    "Nở ra",
    [
      "Co lại trong mọi trường hợp",
      "Biến mất",
      "Luôn giữ kích thước tuyệt đối",
    ],
    "Phần lớn vật liệu nở ra khi nhiệt độ tăng.",
    "easy",
  );

  addQuestion(
    "contraction",
    "heat-thermal-expansion",
    "Phần lớn vật rắn khi nguội đi có xu hướng thay đổi kích thước thế nào?",
    "Co lại",
    [
      "Nở ra mãi mãi",
      "Không bao giờ thay đổi kích thước",
      "Biến thành khí ngay",
    ],
    "Phần lớn vật rắn co lại khi nhiệt độ giảm.",
    "easy",
  );

  addQuestion(
    "expansion-particles",
    "heat-thermal-expansion",
    "Khi vật rắn nở vì nhiệt, khoảng cách trung bình giữa các hạt cấu tạo nên vật thường thay đổi thế nào?",
    "Tăng",
    [
      "Giảm về 0",
      "Luôn không đổi tuyệt đối",
      "Các hạt biến mất",
    ],
    "Khi nhiệt độ tăng, dao động nhiệt mạnh hơn và khoảng cách trung bình giữa các hạt thường tăng.",
    "medium",
  );

  /* =====================================================
     13. ỨNG DỤNG NỞ VÌ NHIỆT
  ===================================================== */

  addQuestion(
    "rail-gap",
    "heat-expansion-application",
    "Vì sao giữa các đoạn đường ray hoặc một số kết cấu kim loại cần có khe hở thích hợp?",
    "Để có chỗ cho vật liệu nở ra khi nhiệt độ tăng",
    [
      "Để làm kim loại dẫn điện kém đi",
      "Để ngăn hoàn toàn đối lưu",
      "Để tăng khối lượng đường ray",
    ],
    "Kim loại nở khi nóng lên nên cần khoảng trống để tránh biến dạng hoặc phát sinh ứng suất quá lớn.",
    "easy",
  );

  addQuestion(
    "bridge-gap",
    "heat-expansion-application",
    "Các khe co giãn trên cầu có tác dụng chủ yếu gì?",
    "Cho phép kết cấu thay đổi kích thước khi nhiệt độ thay đổi",
    [
      "Ngăn cầu hấp thụ ánh sáng",
      "Làm cầu nặng hơn",
      "Ngăn hoàn toàn dẫn nhiệt",
    ],
    "Kết cấu cầu nở và co theo nhiệt độ nên cần khe co giãn.",
    "easy",
  );

  addQuestion(
    "electric-wire",
    "heat-expansion-application",
    "Dây điện ngoài trời thường không được căng quá mức vì lý do nào liên quan đến nhiệt độ?",
    "Dây có thể co lại khi trời lạnh",
    [
      "Dây luôn dài thêm khi trời lạnh",
      "Dây không bao giờ thay đổi chiều dài",
      "Nhiệt độ làm trọng lực biến mất",
    ],
    "Dây kim loại co lại khi nhiệt độ giảm; nếu căng quá mức có thể tạo lực căng lớn.",
    "medium",
  );

  addQuestion(
    "jar-lid",
    "heat-expansion-application",
    "Khi nắp kim loại của lọ thủy tinh quá chặt, nhúng hoặc dội nước ấm lên nắp có thể giúp mở dễ hơn chủ yếu vì sao?",
    "Nắp kim loại nở ra khi nóng lên",
    [
      "Nắp kim loại co lại mạnh",
      "Thủy tinh biến mất",
      "Nước làm trọng lực giảm về 0",
    ],
    "Nắp kim loại được làm nóng sẽ nở ra, giúp việc mở nắp dễ hơn.",
    "medium",
  );

  /* =====================================================
     14. NỞ VÌ NHIỆT CỦA CHẤT LỎNG
  ===================================================== */

  addQuestion(
    "liquid-expansion",
    "heat-liquid-expansion",
    "Phần lớn chất lỏng khi được làm nóng có xu hướng thay đổi thể tích thế nào?",
    "Tăng",
    [
      "Giảm về 0",
      "Luôn không đổi",
      "Mất hoàn toàn khối lượng",
    ],
    "Phần lớn chất lỏng nở ra khi nhiệt độ tăng.",
    "easy",
  );

  addQuestion(
    "thermometer-liquid",
    "heat-liquid-expansion",
    "Nhiệt kế chất lỏng truyền thống hoạt động dựa chủ yếu vào hiện tượng nào?",
    "Sự nở vì nhiệt của chất lỏng",
    [
      "Phản xạ âm",
      "Nhiễm điện",
      "Cảm ứng điện từ",
    ],
    "Thể tích chất lỏng thay đổi theo nhiệt độ làm mức chất lỏng trong ống thay đổi.",
    "easy",
  );

  addQuestion(
    "liquid-cooling",
    "heat-liquid-expansion",
    "Phần lớn chất lỏng khi được làm lạnh có xu hướng như thế nào?",
    "Co lại",
    [
      "Nở ra trong mọi trường hợp",
      "Luôn giữ nguyên thể tích",
      "Biến thành plasma ngay",
    ],
    "Phần lớn chất lỏng co lại khi nhiệt độ giảm, dù có một số ngoại lệ như nước trong một khoảng nhiệt độ nhất định.",
    "medium",
  );

  /* =====================================================
     15. NỞ VÌ NHIỆT CỦA CHẤT KHÍ
  ===================================================== */

  addQuestion(
    "gas-expansion",
    "heat-gas-expansion",
    "Một lượng khí được làm nóng trong điều kiện có thể nở tự do thường có xu hướng thế nào?",
    "Nở ra",
    [
      "Co lại",
      "Mất hết phân tử",
      "Luôn biến thành chất rắn",
    ],
    "Khi được làm nóng và có thể nở tự do, chất khí thường tăng thể tích.",
    "easy",
  );

  addQuestion(
    "hot-air-balloon",
    "heat-gas-expansion",
    "Không khí trong khinh khí cầu được làm nóng. Khối lượng riêng của không khí nóng thường thay đổi thế nào?",
    "Giảm",
    [
      "Tăng vô hạn",
      "Luôn không đổi",
      "Bằng 0 tuyệt đối",
    ],
    "Không khí nóng nở ra nên với cùng lượng khí, khối lượng riêng thường giảm.",
    "medium",
  );

  addQuestion(
    "hot-air-rise",
    "heat-gas-expansion",
    "Vì sao không khí nóng thường có xu hướng đi lên trong không khí lạnh xung quanh?",
    "Không khí nóng thường có khối lượng riêng nhỏ hơn",
    [
      "Không khí nóng luôn có khối lượng bằng 0",
      "Không khí nóng không chịu trọng lực",
      "Không khí nóng là chất rắn",
    ],
    "Không khí nóng nở ra và thường có khối lượng riêng nhỏ hơn môi trường lạnh xung quanh.",
    "medium",
  );

  /* =====================================================
     16. CÂU PHÂN BIỆT KHÁI NIỆM
  ===================================================== */

  addQuestion(
    "temperature-vs-heat",
    "heat-concept",
    "Nhiệt độ và năng lượng truyền nhiệt có phải là cùng một đại lượng không?",
    "Không",
    [
      "Có, luôn hoàn toàn giống nhau",
      "Chỉ khác tên gọi",
      "Luôn có cùng đơn vị",
    ],
    "Nhiệt độ đặc trưng cho trạng thái nhiệt, còn năng lượng truyền do chênh lệch nhiệt độ là một dạng truyền năng lượng.",
    "medium",
  );

  addQuestion(
    "hot-small-cold-large",
    "heat-concept",
    "Có thể chỉ dựa vào nhiệt độ để kết luận chắc chắn vật nào có tổng nội năng lớn hơn không?",
    "Không",
    [
      "Có, vật nóng hơn luôn có nội năng lớn hơn",
      "Có, không cần biết lượng vật chất",
      "Có, không cần biết loại vật",
    ],
    "Nội năng còn phụ thuộc lượng vật chất, trạng thái và tính chất của vật chứ không chỉ nhiệt độ.",
    "hard",
  );

  addQuestion(
    "heat-needs-difference",
    "heat-concept",
    "Điều kiện cơ bản để có sự truyền nhiệt thuần giữa hai vật tiếp xúc là gì?",
    "Có sự chênh lệch nhiệt độ",
    [
      "Hai vật phải cùng khối lượng",
      "Hai vật phải cùng màu",
      "Hai vật phải có cùng thể tích",
    ],
    "Chênh lệch nhiệt độ tạo ra sự truyền năng lượng nhiệt thuần từ vật nóng hơn sang vật lạnh hơn.",
    "easy",
  );

  /* =====================================================
     17. CÂU TỔNG HỢP
  ===================================================== */

  addQuestion(
    "summary-1",
    "heat-summary",
    "Một thanh kim loại được nung nóng ở một đầu. Sau một thời gian đầu còn lại cũng nóng lên. Hiện tượng chính là gì?",
    "Dẫn nhiệt",
    [
      "Đối lưu",
      "Bay hơi",
      "Ngưng tụ",
    ],
    "Năng lượng truyền dọc theo thanh kim loại chủ yếu bằng dẫn nhiệt.",
    "easy",
  );

  addQuestion(
    "summary-2",
    "heat-summary",
    "Nước trong nồi đang được đun từ phía dưới. Các dòng nước nóng đi lên và nước lạnh đi xuống là biểu hiện của hiện tượng nào?",
    "Đối lưu",
    [
      "Phản xạ",
      "Khúc xạ",
      "Nhiễm điện",
    ],
    "Chuyển động của các khối chất lỏng do chênh lệch nhiệt độ tạo thành dòng đối lưu.",
    "easy",
  );

  addQuestion(
    "summary-3",
    "heat-summary",
    "Một vệ tinh nhận năng lượng nhiệt từ Mặt Trời khi đang ở ngoài không gian. Cơ chế truyền năng lượng chủ yếu là gì?",
    "Bức xạ",
    [
      "Đối lưu",
      "Dẫn nhiệt qua không khí",
      "Dẫn nhiệt qua nước",
    ],
    "Khoảng không vũ trụ gần chân không nên năng lượng từ Mặt Trời truyền tới vệ tinh chủ yếu bằng bức xạ.",
    "easy",
  );

  addQuestion(
    "summary-4",
    "heat-summary",
    "Một cốc nước nóng để trong phòng nguội dần. Điều gì đang xảy ra?",
    "Năng lượng nhiệt truyền từ cốc nước ra môi trường",
    [
      "Năng lượng nhiệt tự truyền từ môi trường lạnh hơn vào nước nóng",
      "Nước tự tạo thêm năng lượng vô hạn",
      "Không có bất kỳ trao đổi năng lượng nào",
    ],
    "Do nước nóng hơn môi trường nên năng lượng truyền từ nước và cốc ra môi trường.",
    "medium",
  );

  addQuestion(
    "summary-5",
    "heat-summary",
    "Hai vật A và B tiếp xúc nhau. A có nhiệt độ 80°C, B có nhiệt độ 20°C. Ban đầu năng lượng nhiệt truyền theo chiều nào?",
    "Từ A sang B",
    [
      "Từ B sang A",
      "Không truyền",
      "Truyền đồng thời thuần theo hai chiều bằng nhau",
    ],
    "Năng lượng nhiệt thuần truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn.",
    "easy",
  );

  addQuestion(
    "summary-6",
    "heat-summary",
    "Một vật kim loại được làm nóng và nở ra. Khi vật nguội trở lại nhiệt độ ban đầu, trong điều kiện thông thường kích thước của nó có xu hướng thế nào?",
    "Trở về gần kích thước ban đầu",
    [
      "Tiếp tục nở mãi",
      "Tăng gấp đôi",
      "Giảm về 0",
    ],
    "Sự nở vì nhiệt thông thường có tính thuận nghịch nếu vật không bị biến dạng vĩnh viễn.",
    "medium",
  );

  addQuestion(
    "summary-7",
    "heat-summary",
    "Trong ba hình thức dẫn nhiệt, đối lưu và bức xạ, hình thức nào không cần môi trường vật chất?",
    "Bức xạ",
    [
      "Dẫn nhiệt",
      "Đối lưu",
      "Cả dẫn nhiệt và đối lưu",
    ],
    "Bức xạ điện từ có thể truyền năng lượng qua chân không.",
    "easy",
  );

  addQuestion(
    "summary-8",
    "heat-summary",
    "Một vật nóng được đặt trong môi trường lạnh hơn. Nếu không có nguồn năng lượng khác, vật sẽ có xu hướng thế nào?",
    "Nguội dần",
    [
      "Nóng lên vô hạn",
      "Giữ nguyên nhiệt độ trong mọi trường hợp",
      "Lập tức đạt 0 K",
    ],
    "Vật truyền năng lượng nhiệt ra môi trường lạnh hơn nên nhiệt độ giảm dần.",
    "easy",
  );

  return questions;
}

/* =========================================================
   NHIỆT HỌC - BLOCK 2
   NHIỆT LƯỢNG: Q = mcΔT

   Q  : nhiệt lượng (J)
   m  : khối lượng (kg)
   c  : nhiệt dung riêng (J/kg.K)
   ΔT : độ biến thiên nhiệt độ (°C hoặc K)
========================================================= */

function generateHeatBlock2Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-heat-b2-${id}`,
        topic: "heat",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. CÔNG THỨC CƠ BẢN
  ===================================================== */

  addQuestion(
    "formula-q",
    "heat-quantity-formula",
    "Công thức tính nhiệt lượng một vật thu vào để tăng nhiệt độ, khi không có sự chuyển thể, là gì?",
    "Q = mcΔT",
    [
      "Q = m/cΔT",
      "Q = mc/ΔT",
      "Q = m + c + ΔT",
    ],
    "Nhiệt lượng vật thu vào được tính bằng Q = mcΔT.",
    "easy",
  );

  addQuestion(
    "formula-m",
    "heat-quantity-formula",
    "Từ công thức Q = mcΔT, công thức tính khối lượng m là gì?",
    "m = Q/(cΔT)",
    [
      "m = QcΔT",
      "m = cΔT/Q",
      "m = Qc/ΔT",
    ],
    "Từ Q = mcΔT suy ra m = Q/(cΔT).",
    "easy",
  );

  addQuestion(
    "formula-c",
    "heat-quantity-formula",
    "Từ công thức Q = mcΔT, công thức tính nhiệt dung riêng c là gì?",
    "c = Q/(mΔT)",
    [
      "c = QmΔT",
      "c = mΔT/Q",
      "c = Qm/ΔT",
    ],
    "Từ Q = mcΔT suy ra c = Q/(mΔT).",
    "easy",
  );

  addQuestion(
    "formula-delta-t",
    "heat-quantity-formula",
    "Từ công thức Q = mcΔT, công thức tính độ tăng nhiệt độ ΔT là gì?",
    "ΔT = Q/(mc)",
    [
      "ΔT = Qmc",
      "ΔT = mc/Q",
      "ΔT = Qm/c",
    ],
    "Từ Q = mcΔT suy ra ΔT = Q/(mc).",
    "easy",
  );

  /* =====================================================
     2. Ý NGHĨA CÁC ĐẠI LƯỢNG
  ===================================================== */

  addQuestion(
    "symbol-q",
    "heat-quantity-concept",
    "Trong công thức Q = mcΔT, Q biểu thị đại lượng nào?",
    "Nhiệt lượng",
    [
      "Khối lượng",
      "Nhiệt dung riêng",
      "Nhiệt độ",
    ],
    "Q là nhiệt lượng vật thu vào hoặc tỏa ra.",
    "easy",
  );

  addQuestion(
    "symbol-m",
    "heat-quantity-concept",
    "Trong công thức Q = mcΔT, m biểu thị đại lượng nào?",
    "Khối lượng của vật",
    [
      "Nhiệt lượng",
      "Nhiệt dung riêng",
      "Công suất",
    ],
    "m là khối lượng của vật, thường tính bằng kg.",
    "easy",
  );

  addQuestion(
    "symbol-c",
    "heat-quantity-concept",
    "Trong công thức Q = mcΔT, c biểu thị đại lượng nào?",
    "Nhiệt dung riêng của chất",
    [
      "Nhiệt lượng",
      "Khối lượng",
      "Công suất",
    ],
    "c là nhiệt dung riêng của chất cấu tạo nên vật.",
    "easy",
  );

  addQuestion(
    "symbol-delta-t",
    "heat-quantity-concept",
    "Trong công thức Q = mcΔT, ΔT biểu thị đại lượng nào?",
    "Độ biến thiên nhiệt độ",
    [
      "Khối lượng",
      "Nhiệt dung riêng",
      "Nhiệt lượng riêng",
    ],
    "ΔT là độ chênh lệch giữa nhiệt độ cuối và nhiệt độ đầu.",
    "easy",
  );

  /* =====================================================
     3. ĐƠN VỊ
  ===================================================== */

  addQuestion(
    "unit-q",
    "heat-quantity-unit",
    "Đơn vị SI của nhiệt lượng Q là gì?",
    "Joule (J)",
    [
      "Watt (W)",
      "Newton (N)",
      "Pascal (Pa)",
    ],
    "Nhiệt lượng là một dạng năng lượng nên có đơn vị joule (J).",
    "easy",
  );

  addQuestion(
    "unit-c",
    "heat-specific-capacity-unit",
    "Đơn vị thường dùng của nhiệt dung riêng c là gì?",
    "J/(kg·K)",
    [
      "J/kg",
      "W/kg",
      "N/kg",
    ],
    "Nhiệt dung riêng có đơn vị SI là J/(kg·K). Trong bài toán chênh lệch nhiệt độ, có thể dùng J/(kg·°C).",
    "easy",
  );

  addQuestion(
    "unit-m",
    "heat-quantity-unit",
    "Khi sử dụng Q = mcΔT với đơn vị SI, khối lượng m nên được đổi về đơn vị nào?",
    "kg",
    [
      "g",
      "cm",
      "mL",
    ],
    "Trong hệ SI, khối lượng dùng đơn vị kilogram.",
    "easy",
  );

  /* =====================================================
     4. NHIỆT DUNG RIÊNG
  ===================================================== */

  addQuestion(
    "specific-capacity-definition",
    "heat-specific-capacity",
    "Nhiệt dung riêng của một chất cho biết điều gì?",
    "Nhiệt lượng cần để làm 1 kg chất đó tăng thêm 1°C",
    [
      "Khối lượng của 1 m³ chất",
      "Nhiệt độ nóng chảy của chất",
      "Nhiệt lượng cần để làm mọi khối lượng tăng 100°C",
    ],
    "Nhiệt dung riêng cho biết nhiệt lượng cần thiết để làm 1 kg chất tăng nhiệt độ thêm 1°C hoặc 1 K.",
    "easy",
  );

  addQuestion(
    "water-c",
    "heat-specific-capacity",
    "Nhiệt dung riêng của nước thường được lấy gần bằng giá trị nào?",
    "4200 J/(kg·K)",
    [
      "420 J/(kg·K)",
      "42 J/(kg·K)",
      "42000 J/(kg·K)",
    ],
    "Trong các bài toán phổ thông, nhiệt dung riêng của nước thường lấy c = 4200 J/(kg·K).",
    "easy",
  );

  addQuestion(
    "specific-capacity-high",
    "heat-specific-capacity",
    "Hai vật có cùng khối lượng và nhận cùng nhiệt lượng. Vật có nhiệt dung riêng lớn hơn sẽ tăng nhiệt độ như thế nào?",
    "Ít hơn",
    [
      "Nhiều hơn",
      "Luôn tăng gấp đôi",
      "Không phụ thuộc nhiệt dung riêng",
    ],
    "Từ ΔT = Q/(mc), khi Q và m như nhau thì c càng lớn, ΔT càng nhỏ.",
    "medium",
  );

  /* =====================================================
     5. TÍNH NHIỆT LƯỢNG CỦA NƯỚC
     Q = mcΔT
  ===================================================== */

  const waterHeatCases = [
    [1, 10],
    [1, 20],
    [1, 30],
    [1, 40],
    [1, 50],

    [2, 10],
    [2, 20],
    [2, 30],
    [2, 40],
    [2, 50],

    [3, 10],
    [3, 20],
    [3, 30],
    [3, 40],
    [3, 50],
  ];

  for (const [mass, deltaT] of waterHeatCases) {
    const c = 4200;
    const q = mass * c * deltaT;

    addQuestion(
      `water-q-${mass}-${deltaT}`,
      "heat-quantity-calculation",

      `Cần cung cấp bao nhiêu nhiệt lượng để làm ${mass} kg nước ` +
        `tăng thêm ${deltaT}°C? Biết nhiệt dung riêng của nước ` +
        `c = 4200 J/(kg·K).`,

      `${q} J`,

      [
        `${q / 10} J`,
        `${q * 2} J`,
        `${mass * deltaT} J`,
      ],

      `Q = mcΔT = ${mass} × 4200 × ${deltaT} = ${q} J.`,

      "easy",
    );
  }

  /* =====================================================
     6. NHIỆT ĐỘ ĐẦU -> NHIỆT ĐỘ CUỐI
  ===================================================== */

  const waterTemperatureCases = [
    [1, 20, 30],
    [1, 20, 40],
    [1, 20, 50],
    [1, 25, 50],
    [1, 30, 60],

    [2, 20, 30],
    [2, 20, 40],
    [2, 20, 60],
    [2, 25, 50],
    [2, 30, 70],

    [3, 20, 40],
    [3, 20, 50],
    [3, 25, 55],
  ];

  for (const [mass, initialT, finalT] of waterTemperatureCases) {
    const deltaT = finalT - initialT;
    const q = mass * 4200 * deltaT;

    addQuestion(
      `water-temperature-${mass}-${initialT}-${finalT}`,
      "heat-temperature-calculation",

      `${mass} kg nước được đun từ ${initialT}°C lên ${finalT}°C. ` +
        `Biết c = 4200 J/(kg·K). Nước thu vào bao nhiêu nhiệt lượng?`,

      `${q} J`,

      [
        `${mass * 4200 * finalT} J`,
        `${q / 2} J`,
        `${q * 2} J`,
      ],

      `ΔT = ${finalT} - ${initialT} = ${deltaT}°C. ` +
        `Q = mcΔT = ${mass} × 4200 × ${deltaT} = ${q} J.`,

      "medium",
    );
  }

  /* =====================================================
     7. TÍNH KHỐI LƯỢNG
     m = Q / (cΔT)
  ===================================================== */

  const findMassCases = [
    [42000, 10],
    [84000, 20],
    [126000, 30],
    [168000, 40],
    [210000, 50],

    [84000, 10],
    [168000, 20],
    [252000, 30],
    [336000, 40],
    [420000, 50],
  ];

  for (const [q, deltaT] of findMassCases) {
    const mass = q / (4200 * deltaT);

    addQuestion(
      `find-mass-${q}-${deltaT}`,
      "heat-find-mass",

      `Một lượng nước nhận nhiệt lượng ${q} J và tăng nhiệt độ ` +
        `${deltaT}°C. Biết c = 4200 J/(kg·K). ` +
        `Khối lượng nước bằng bao nhiêu?`,

      `${mass} kg`,

      [
        `${mass * 2} kg`,
        `${mass / 2} kg`,
        `${q / 4200} kg`,
      ],

      `m = Q/(cΔT) = ${q}/(4200 × ${deltaT}) = ${mass} kg.`,

      "medium",
    );
  }

  /* =====================================================
     8. TÌM ΔT
     ΔT = Q / (mc)
  ===================================================== */

  const findDeltaTCases = [
    [1, 42000],
    [1, 84000],
    [1, 126000],
    [1, 168000],

    [2, 84000],
    [2, 168000],
    [2, 252000],
    [2, 336000],

    [3, 126000],
    [3, 252000],
    [3, 378000],
  ];

  for (const [mass, q] of findDeltaTCases) {
    const deltaT = q / (mass * 4200);

    addQuestion(
      `find-delta-t-${mass}-${q}`,
      "heat-find-temperature-change",

      `${mass} kg nước nhận nhiệt lượng ${q} J. ` +
        `Biết c = 4200 J/(kg·K). ` +
        `Nhiệt độ của nước tăng thêm bao nhiêu?`,

      `${deltaT}°C`,

      [
        `${deltaT * 2}°C`,
        `${deltaT / 2}°C`,
        `${q / 4200}°C`,
      ],

      `ΔT = Q/(mc) = ${q}/(${mass} × 4200) = ${deltaT}°C.`,

      "medium",
    );
  }

  /* =====================================================
     9. TÌM NHIỆT ĐỘ CUỐI
  ===================================================== */

  const findFinalTemperatureCases = [
    [1, 20, 42000],
    [1, 20, 84000],
    [1, 25, 105000],
    [1, 30, 126000],

    [2, 20, 84000],
    [2, 20, 168000],
    [2, 25, 210000],
    [2, 30, 252000],
  ];

  for (const [mass, initialT, q] of findFinalTemperatureCases) {
    const deltaT = q / (mass * 4200);
    const finalT = initialT + deltaT;

    addQuestion(
      `find-final-t-${mass}-${initialT}-${q}`,
      "heat-find-final-temperature",

      `${mass} kg nước ban đầu ở ${initialT}°C nhận nhiệt lượng ` +
        `${q} J. Biết c = 4200 J/(kg·K). ` +
        `Nhiệt độ cuối của nước là bao nhiêu?`,

      `${finalT}°C`,

      [
        `${deltaT}°C`,
        `${initialT + deltaT * 2}°C`,
        `${initialT + deltaT / 2}°C`,
      ],

      `ΔT = Q/(mc) = ${q}/(${mass} × 4200) = ${deltaT}°C. ` +
        `T₂ = T₁ + ΔT = ${initialT} + ${deltaT} = ${finalT}°C.`,

      "medium",
    );
  }

  /* =====================================================
     10. TÌM NHIỆT DUNG RIÊNG
     c = Q / (mΔT)
  ===================================================== */

  const findSpecificHeatCases = [
    [420, 1, 10],
    [880, 1, 10],
    [900, 1, 10],
    [2100, 1, 10],
    [4200, 1, 10],

    [420, 2, 20],
    [880, 2, 20],
    [900, 2, 20],
    [2100, 2, 20],
    [4200, 2, 20],
  ];

  for (const [c, mass, deltaT] of findSpecificHeatCases) {
    const q = c * mass * deltaT;

    addQuestion(
      `find-c-${c}-${mass}-${deltaT}`,
      "heat-find-specific-capacity",

      `Một vật khối lượng ${mass} kg nhận nhiệt lượng ${q} J ` +
        `và tăng nhiệt độ ${deltaT}°C. ` +
        `Nhiệt dung riêng của chất làm vật bằng bao nhiêu?`,

      `${c} J/(kg·K)`,

      [
        `${c * 2} J/(kg·K)`,
        `${c / 2} J/(kg·K)`,
        `${q / mass} J/(kg·K)`,
      ],

      `c = Q/(mΔT) = ${q}/(${mass} × ${deltaT}) ` +
        `= ${c} J/(kg·K).`,

      "medium",
    );
  }

  /* =====================================================
     11. ĐỔI g -> kg
  ===================================================== */

  const gramCases = [
    [100, 4200, 10],
    [200, 4200, 10],
    [250, 4200, 20],
    [500, 4200, 10],
    [500, 4200, 20],
    [750, 4200, 20],
    [1000, 4200, 10],

    [100, 900, 20],
    [200, 900, 20],
    [500, 900, 20],
  ];

  for (const [massGram, c, deltaT] of gramCases) {
    const massKg = massGram / 1000;
    const q = massKg * c * deltaT;

    addQuestion(
      `gram-${massGram}-${c}-${deltaT}`,
      "heat-mass-unit-conversion",

      `Một vật khối lượng ${massGram} g có nhiệt dung riêng ` +
        `${c} J/(kg·K). Cần cung cấp bao nhiêu nhiệt lượng để ` +
        `làm vật tăng thêm ${deltaT}°C?`,

      `${q} J`,

      [
        `${q * 1000} J`,
        `${q * 10} J`,
        `${q / 10} J`,
      ],

      `${massGram} g = ${massKg} kg. ` +
        `Q = mcΔT = ${massKg} × ${c} × ${deltaT} = ${q} J.`,

      "medium",
    );
  }

  /* =====================================================
     12. kJ -> J
  ===================================================== */

  const kiloJouleValues = [
    1,
    2,
    5,
    10,
    20,
    42,
    84,
    100,
    126,
    168,
  ];

  for (const value of kiloJouleValues) {
    const joule = value * 1000;

    addQuestion(
      `kj-j-${value}`,
      "heat-energy-unit-conversion",

      `${value} kJ bằng bao nhiêu joule?`,

      `${joule} J`,

      [
        `${value * 100} J`,
        `${value * 10} J`,
        `${value / 1000} J`,
      ],

      `1 kJ = 1000 J nên ${value} kJ = ${joule} J.`,

      "easy",
    );
  }

  /* =====================================================
     13. J -> kJ
  ===================================================== */

  const jouleValues = [
    1000,
    2000,
    5000,
    10000,
    20000,
    42000,
    84000,
    100000,
    126000,
    168000,
  ];

  for (const value of jouleValues) {
    const kiloJoule = value / 1000;

    addQuestion(
      `j-kj-${value}`,
      "heat-energy-unit-conversion",

      `${value} J bằng bao nhiêu kilojoule?`,

      `${kiloJoule} kJ`,

      [
        `${value / 100} kJ`,
        `${value / 10} kJ`,
        `${value * 1000} kJ`,
      ],

      `1 kJ = 1000 J nên ${value} J = ${kiloJoule} kJ.`,

      "easy",
    );
  }

  /* =====================================================
     14. SO SÁNH KHỐI LƯỢNG
  ===================================================== */

  const massRatios = [
    2,
    3,
    4,
    5,
  ];

  for (const ratio of massRatios) {
    addQuestion(
      `mass-ratio-${ratio}`,
      "heat-quantity-ratio",

      `Hai vật làm bằng cùng một chất và được tăng cùng một ` +
        `nhiệt độ. Nếu khối lượng vật B gấp ${ratio} lần vật A, ` +
        `nhiệt lượng vật B cần nhận bằng bao nhiêu lần vật A?`,

      `Gấp ${ratio} lần`,

      [
        `Bằng 1/${ratio}`,
        "Bằng nhau",
        `Gấp ${ratio * ratio} lần`,
      ],

      `Q = mcΔT. Khi c và ΔT không đổi, Q tỉ lệ thuận với m. ` +
        `Khối lượng tăng ${ratio} lần nên nhiệt lượng tăng ${ratio} lần.`,

      "medium",
    );
  }

  /* =====================================================
     15. SO SÁNH ΔT
  ===================================================== */

  const deltaTRatios = [
    2,
    3,
    4,
    5,
  ];

  for (const ratio of deltaTRatios) {
    addQuestion(
      `delta-t-ratio-${ratio}`,
      "heat-quantity-ratio",

      `Hai vật có cùng khối lượng và làm bằng cùng một chất. ` +
        `Nếu độ tăng nhiệt độ của vật B gấp ${ratio} lần vật A, ` +
        `nhiệt lượng vật B cần nhận bằng bao nhiêu lần vật A?`,

      `Gấp ${ratio} lần`,

      [
        `Bằng 1/${ratio}`,
        "Bằng nhau",
        `Gấp ${ratio * ratio} lần`,
      ],

      `Q = mcΔT. Khi m và c không đổi, Q tỉ lệ thuận với ΔT.`,

      "medium",
    );
  }

  /* =====================================================
     16. SO SÁNH NHIỆT DUNG RIÊNG
  ===================================================== */

  const specificHeatRatios = [
    2,
    3,
    4,
  ];

  for (const ratio of specificHeatRatios) {
    addQuestion(
      `c-ratio-${ratio}`,
      "heat-quantity-ratio",

      `Hai vật có cùng khối lượng và cùng độ tăng nhiệt độ. ` +
        `Nếu nhiệt dung riêng của vật B gấp ${ratio} lần vật A, ` +
        `nhiệt lượng vật B cần nhận bằng bao nhiêu lần vật A?`,

      `Gấp ${ratio} lần`,

      [
        `Bằng 1/${ratio}`,
        "Bằng nhau",
        `Gấp ${ratio * ratio} lần`,
      ],

      `Q = mcΔT. Khi m và ΔT không đổi, Q tỉ lệ thuận với c.`,

      "medium",
    );
  }

  /* =====================================================
     17. CẢ m VÀ ΔT THAY ĐỔI
  ===================================================== */

  const ratioCases = [
    { m: 2, t: 2, result: 4 },
    { m: 2, t: 3, result: 6 },
    { m: 3, t: 2, result: 6 },
    { m: 3, t: 3, result: 9 },
    { m: 4, t: 2, result: 8 },
    { m: 5, t: 2, result: 10 },
  ];

  ratioCases.forEach((item, index) => {
    addQuestion(
      `combined-ratio-${index}`,
      "heat-quantity-ratio-hard",

      `Hai vật làm bằng cùng một chất. So với vật A, vật B có ` +
        `khối lượng gấp ${item.m} lần và độ tăng nhiệt độ gấp ` +
        `${item.t} lần. Nhiệt lượng vật B cần nhận bằng bao nhiêu lần vật A?`,

      `Gấp ${item.result} lần`,

      [
        `Gấp ${item.m + item.t} lần`,
        `Gấp ${Math.max(item.m, item.t)} lần`,
        "Bằng nhau",
      ],

      `Q = mcΔT nên QB/QA = ${item.m} × ${item.t} ` +
        `= ${item.result}.`,

      "hard",
    );
  });

  /* =====================================================
     18. NƯỚC VÀ NHÔM
  ===================================================== */

  const compareMasses = [
    1,
    2,
    3,
    4,
    5,
  ];

  for (const mass of compareMasses) {
    const deltaT = 10;

    const waterQ =
      mass * 4200 * deltaT;

    const aluminumQ =
      mass * 880 * deltaT;

    addQuestion(
      `water-aluminum-${mass}`,
      "heat-specific-capacity-comparison",

      `${mass} kg nước và ${mass} kg nhôm cùng được tăng thêm ` +
        `${deltaT}°C. Biết c_nước = 4200 J/(kg·K), ` +
        `c_nhôm = 880 J/(kg·K). Chất nào cần nhiều nhiệt lượng hơn?`,

      "Nước",

      [
        "Nhôm",
        "Hai chất cần bằng nhau",
        "Không thể xác định",
      ],

      `Nước: Q = ${mass} × 4200 × ${deltaT} = ${waterQ} J. ` +
        `Nhôm: Q = ${mass} × 880 × ${deltaT} = ${aluminumQ} J. ` +
        `Nước cần nhiều nhiệt lượng hơn.`,

      "medium",
    );
  }

  /* =====================================================
     19. NƯỚC VÀ ĐỒNG
  ===================================================== */

  const copperSpecificHeat = 380;

  for (const mass of compareMasses) {
    const deltaT = 20;

    const waterQ =
      mass * 4200 * deltaT;

    const copperQ =
      mass * copperSpecificHeat * deltaT;

    addQuestion(
      `water-copper-${mass}`,
      "heat-specific-capacity-comparison",

      `${mass} kg nước và ${mass} kg đồng cùng tăng nhiệt độ thêm ` +
        `${deltaT}°C. Biết c_nước = 4200 J/(kg·K), ` +
        `c_đồng = ${copperSpecificHeat} J/(kg·K). ` +
        `Vật nào cần nhiều nhiệt lượng hơn?`,

      "Nước",

      [
        "Đồng",
        "Hai vật bằng nhau",
        "Không thể xác định",
      ],

      `Vì hai vật có cùng m và ΔT nên Q tỉ lệ với c. ` +
        `Nước có nhiệt dung riêng lớn hơn đồng nên cần nhiều nhiệt lượng hơn.`,

      "medium",
    );
  }

  /* =====================================================
     20. BÀI TOÁN NỒI NƯỚC
  ===================================================== */

  const kettleCases = [
    [1, 20, 100],
    [1.5, 20, 100],
    [2, 20, 100],
    [2.5, 20, 100],
    [3, 20, 100],

    [1, 25, 100],
    [2, 25, 100],
    [3, 25, 100],
  ];

  for (const [mass, initialT, finalT] of kettleCases) {
    const deltaT =
      finalT - initialT;

    const q =
      mass * 4200 * deltaT;

    addQuestion(
      `kettle-${mass}-${initialT}-${finalT}`,
      "heat-practical-calculation",

      `Một ấm chứa ${mass} kg nước ở ${initialT}°C. ` +
        `Bỏ qua nhiệt lượng làm nóng ấm và nhiệt thất thoát. ` +
        `Cần cung cấp bao nhiêu nhiệt lượng để nước đạt ${finalT}°C? ` +
        `Biết c_nước = 4200 J/(kg·K).`,

      `${q} J`,

      [
        `${mass * 4200 * finalT} J`,
        `${q / 2} J`,
        `${q * 2} J`,
      ],

      `ΔT = ${finalT} - ${initialT} = ${deltaT}°C. ` +
        `Q = mcΔT = ${mass} × 4200 × ${deltaT} = ${q} J.`,

      "medium",
    );
  }

  /* =====================================================
     21. BÀI TOÁN KHÓ HƠN - TÌM T BAN ĐẦU
  ===================================================== */

  const findInitialCases = [
    [1, 40, 84000],
    [1, 50, 126000],
    [1, 60, 168000],

    [2, 40, 168000],
    [2, 50, 252000],
    [2, 60, 336000],
  ];

  for (const [mass, finalT, q] of findInitialCases) {
    const deltaT =
      q / (mass * 4200);

    const initialT =
      finalT - deltaT;

    addQuestion(
      `find-initial-${mass}-${finalT}-${q}`,
      "heat-find-initial-temperature",

      `${mass} kg nước nhận nhiệt lượng ${q} J và đạt nhiệt độ ` +
        `${finalT}°C. Biết c = 4200 J/(kg·K). ` +
        `Nhiệt độ ban đầu của nước là bao nhiêu?`,

      `${initialT}°C`,

      [
        `${finalT + deltaT}°C`,
        `${deltaT}°C`,
        `${initialT + 10}°C`,
      ],

      `ΔT = Q/(mc) = ${q}/(${mass} × 4200) = ${deltaT}°C. ` +
        `T₁ = T₂ - ΔT = ${finalT} - ${deltaT} = ${initialT}°C.`,

      "hard",
    );
  }

  /* =====================================================
     22. CÂU LÝ THUYẾT TỔNG HỢP
  ===================================================== */

  addQuestion(
    "theory-mass",
    "heat-quantity-theory",
    "Cùng một chất và cùng độ tăng nhiệt độ, vật có khối lượng lớn hơn cần nhiệt lượng như thế nào?",
    "Lớn hơn",
    [
      "Nhỏ hơn",
      "Luôn bằng nhau",
      "Luôn bằng 0",
    ],
    "Theo Q = mcΔT, khi c và ΔT không đổi thì Q tỉ lệ thuận với m.",
    "easy",
  );

  addQuestion(
    "theory-delta-t",
    "heat-quantity-theory",
    "Cùng một vật, nếu cần làm vật tăng nhiệt độ nhiều hơn thì nhiệt lượng cần cung cấp thay đổi thế nào?",
    "Tăng",
    [
      "Giảm",
      "Không đổi",
      "Luôn bằng 0",
    ],
    "Q = mcΔT nên với cùng m và c, ΔT càng lớn thì Q càng lớn.",
    "easy",
  );

  addQuestion(
    "theory-specific-heat",
    "heat-quantity-theory",
    "Hai vật có cùng khối lượng và cùng độ tăng nhiệt độ. Vật có nhiệt dung riêng lớn hơn cần nhiệt lượng như thế nào?",
    "Lớn hơn",
    [
      "Nhỏ hơn",
      "Luôn bằng nhau",
      "Không phụ thuộc nhiệt dung riêng",
    ],
    "Q = mcΔT nên với cùng m và ΔT, c càng lớn thì Q càng lớn.",
    "easy",
  );

  addQuestion(
    "theory-water",
    "heat-quantity-theory",
    "Nước có nhiệt dung riêng tương đối lớn. Điều này có nghĩa là gì?",
    "Nước cần nhận hoặc tỏa khá nhiều nhiệt lượng để thay đổi nhiệt độ đáng kể",
    [
      "Nước luôn nóng lên ngay lập tức",
      "Nước không thể thay đổi nhiệt độ",
      "Nước không thể truyền nhiệt",
    ],
    "Nhiệt dung riêng lớn làm cho cùng một khối lượng nước cần nhiều năng lượng hơn để thay đổi nhiệt độ một lượng nhất định.",
    "medium",
  );

  return questions;
}

/* =========================================================
   NHIỆT HỌC - BLOCK 3
   CÂN BẰNG NHIỆT

   Nguyên lý:
   Q_tỏa = Q_thu

   Với:
   Q = mcΔT

   Giả sử:
   - Hệ cách nhiệt
   - Bỏ qua nhiệt lượng của bình chứa
   - Bỏ qua thất thoát nhiệt ra môi trường
========================================================= */

function generateHeatBlock3Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-heat-b3-${id}`,
        topic: "heat",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  function roundValue(
    value: number,
    digits = 1,
  ) {
    const factor =
      Math.pow(10, digits);

    return (
      Math.round(value * factor) /
      factor
    );
  }

  /* =====================================================
     1. NGUYÊN LÝ CÂN BẰNG NHIỆT
  ===================================================== */

  addQuestion(
    "balance-principle",
    "heat-balance-theory",

    "Trong một hệ cách nhiệt chỉ có hai vật trao đổi nhiệt với nhau, điều kiện cân bằng nhiệt được viết như thế nào?",

    "Q tỏa = Q thu",

    [
      "Q tỏa > Q thu",
      "Q tỏa < Q thu",
      "Q tỏa = 0 trong mọi trường hợp",
    ],

    "Khi bỏ qua nhiệt thất thoát ra môi trường, nhiệt lượng vật nóng tỏa ra bằng nhiệt lượng vật lạnh thu vào.",

    "easy",
  );

  addQuestion(
    "balance-direction",
    "heat-balance-theory",

    "Khi hai vật có nhiệt độ khác nhau tiếp xúc với nhau, nhiệt tự truyền theo chiều nào?",

    "Từ vật có nhiệt độ cao sang vật có nhiệt độ thấp",

    [
      "Từ vật lạnh sang vật nóng",
      "Luôn truyền từ vật nhẹ sang vật nặng",
      "Không có sự truyền nhiệt",
    ],

    "Nhiệt tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn cho tới khi đạt cân bằng nhiệt.",

    "easy",
  );

  addQuestion(
    "balance-final-temperature",
    "heat-balance-theory",

    "Khi hai vật đạt trạng thái cân bằng nhiệt, chúng có đại lượng nào bằng nhau?",

    "Nhiệt độ",

    [
      "Khối lượng",
      "Nhiệt dung riêng",
      "Thể tích",
    ],

    "Ở trạng thái cân bằng nhiệt, các vật tiếp xúc có cùng nhiệt độ.",

    "easy",
  );

  addQuestion(
    "balance-final-range",
    "heat-balance-theory",

    "Hai vật ban đầu có nhiệt độ 20°C và 80°C được cho tiếp xúc trong một hệ cách nhiệt. Nhiệt độ cân bằng phải nằm trong khoảng nào?",

    "Từ 20°C đến 80°C",

    [
      "Luôn lớn hơn 80°C",
      "Luôn nhỏ hơn 20°C",
      "Luôn bằng 100°C",
    ],

    "Nếu không có nguồn nhiệt bên ngoài hoặc chuyển thể đặc biệt, nhiệt độ cân bằng nằm giữa hai nhiệt độ ban đầu.",

    "easy",
  );

  addQuestion(
    "balance-same-temperature",
    "heat-balance-theory",

    "Hai vật đang có cùng nhiệt độ được đặt tiếp xúc với nhau. Nếu hệ cách nhiệt thì có sự truyền nhiệt ròng giữa chúng không?",

    "Không",

    [
      "Có, từ vật nặng sang vật nhẹ",
      "Có, từ vật nhỏ sang vật lớn",
      "Luôn có nhiệt truyền theo hai chiều với lượng khác nhau",
    ],

    "Khi hai vật có cùng nhiệt độ thì chúng đã ở trạng thái cân bằng nhiệt, nên không có sự truyền nhiệt ròng.",

    "easy",
  );

  /* =====================================================
     2. TRỘN HAI LƯỢNG NƯỚC CÙNG KHỐI LƯỢNG

     Vì cùng chất và cùng khối lượng:

     Tcb = (T1 + T2) / 2
  ===================================================== */

  const equalWaterTemperaturePairs = [
    [20, 40],
    [20, 50],
    [20, 60],
    [20, 70],
    [20, 80],

    [30, 50],
    [30, 60],
    [30, 70],
    [30, 80],
    [30, 90],

    [40, 60],
    [40, 70],
    [40, 80],
    [40, 90],
    [40, 100],
  ];

  for (
    const [
      coldTemperature,
      hotTemperature,
    ] of equalWaterTemperaturePairs
  ) {
    const finalTemperature =
      (
        coldTemperature +
        hotTemperature
      ) / 2;

    addQuestion(
      `equal-water-${coldTemperature}-${hotTemperature}`,

      "heat-balance-water",

      `Trộn hai lượng nước có khối lượng bằng nhau. ` +
        `Một lượng ở ${coldTemperature}°C và lượng còn lại ở ` +
        `${hotTemperature}°C. Bỏ qua thất thoát nhiệt. ` +
        `Nhiệt độ cân bằng của hỗn hợp là bao nhiêu?`,

      `${finalTemperature}°C`,

      [
        `${coldTemperature}°C`,
        `${hotTemperature}°C`,
        `${finalTemperature + 10}°C`,
      ],

      `Hai lượng nước có cùng khối lượng và cùng nhiệt dung riêng nên ` +
        `Tcb = (${coldTemperature} + ${hotTemperature})/2 = ` +
        `${finalTemperature}°C.`,

      "easy",
    );
  }

  /* =====================================================
     3. TRỘN HAI LƯỢNG NƯỚC KHÁC KHỐI LƯỢNG

     m1.c.(Tcb - T1)
     =
     m2.c.(T2 - Tcb)

     Vì cùng là nước:
     Tcb = (m1*T1 + m2*T2)/(m1+m2)
  ===================================================== */

  const mixedWaterCases = [
    [1, 20, 1, 60],
    [1, 20, 2, 50],
    [1, 20, 3, 60],
    [1, 30, 2, 60],
    [1, 30, 3, 70],

    [2, 20, 1, 80],
    [2, 20, 2, 60],
    [2, 20, 3, 80],
    [2, 30, 1, 90],
    [2, 30, 2, 70],

    [3, 20, 1, 100],
    [3, 20, 2, 80],
    [3, 30, 1, 90],
    [3, 30, 2, 70],
    [3, 40, 1, 80],
  ];

  for (
    const [
      coldMass,
      coldTemperature,
      hotMass,
      hotTemperature,
    ] of mixedWaterCases
  ) {
    const finalTemperature =
      roundValue(
        (
          coldMass *
            coldTemperature +
          hotMass *
            hotTemperature
        ) /
          (coldMass + hotMass),
        1,
      );

    addQuestion(
      `mixed-water-${coldMass}-${coldTemperature}-${hotMass}-${hotTemperature}`,

      "heat-balance-water",

      `Trộn ${coldMass} kg nước ở ${coldTemperature}°C với ` +
        `${hotMass} kg nước ở ${hotTemperature}°C. ` +
        `Bỏ qua nhiệt lượng của bình và sự thất thoát nhiệt. ` +
        `Nhiệt độ cân bằng của hỗn hợp gần bằng bao nhiêu?`,

      `${finalTemperature}°C`,

      [
        `${roundValue(
          (
            coldTemperature +
            hotTemperature
          ) / 2,
          1,
        )}°C`,

        `${roundValue(
          finalTemperature + 10,
          1,
        )}°C`,

        `${roundValue(
          finalTemperature - 10,
          1,
        )}°C`,
      ],

      `Vì cả hai đều là nước nên c triệt tiêu. ` +
        `Tcb = (m1T1 + m2T2)/(m1 + m2) = ` +
        `(${coldMass} × ${coldTemperature} + ` +
        `${hotMass} × ${hotTemperature})/` +
        `(${coldMass} + ${hotMass}) ≈ ${finalTemperature}°C.`,

      "medium",
    );
  }

  /* =====================================================
     4. TÌM KHỐI LƯỢNG NƯỚC NÓNG

     m_lạnh(Tcb - T_lạnh)
     =
     m_nóng(T_nóng - Tcb)

     m_nóng =
     m_lạnh(Tcb-T_lạnh)/(T_nóng-Tcb)
  ===================================================== */

  const findHotMassCases = [
    [1, 20, 80, 50],
    [2, 20, 80, 50],
    [3, 20, 80, 50],
    [4, 20, 80, 50],

    [1, 20, 100, 60],
    [2, 20, 100, 60],
    [3, 20, 100, 60],

    [1, 30, 90, 50],
    [2, 30, 90, 50],
    [3, 30, 90, 50],
  ];

  for (
    const [
      coldMass,
      coldTemperature,
      hotTemperature,
      finalTemperature,
    ] of findHotMassCases
  ) {
    const hotMass =
      roundValue(
        (
          coldMass *
          (
            finalTemperature -
            coldTemperature
          )
        ) /
          (
            hotTemperature -
            finalTemperature
          ),
        2,
      );

    addQuestion(
      `find-hot-mass-${coldMass}-${coldTemperature}-${hotTemperature}-${finalTemperature}`,

      "heat-balance-find-mass",

      `Có ${coldMass} kg nước ở ${coldTemperature}°C. ` +
        `Cần thêm bao nhiêu kg nước ở ${hotTemperature}°C ` +
        `để hỗn hợp đạt ${finalTemperature}°C? ` +
        `Bỏ qua thất thoát nhiệt.`,

      `${hotMass} kg`,

      [
        `${roundValue(
          hotMass * 2,
          2,
        )} kg`,

        `${roundValue(
          hotMass / 2,
          2,
        )} kg`,

        `${coldMass} kg`,
      ],

      `Qthu = Qtỏa nên ` +
        `${coldMass} × c × (${finalTemperature} - ${coldTemperature}) ` +
        `= m × c × (${hotTemperature} - ${finalTemperature}). ` +
        `Suy ra m = ${hotMass} kg.`,

      "hard",
    );
  }

  /* =====================================================
     5. TÌM KHỐI LƯỢNG NƯỚC LẠNH
  ===================================================== */

  const findColdMassCases = [
    [1, 80, 20, 50],
    [2, 80, 20, 50],
    [3, 80, 20, 50],

    [1, 100, 20, 60],
    [2, 100, 20, 60],
    [3, 100, 20, 60],

    [1, 90, 30, 50],
    [2, 90, 30, 50],
    [3, 90, 30, 50],
  ];

  for (
    const [
      hotMass,
      hotTemperature,
      coldTemperature,
      finalTemperature,
    ] of findColdMassCases
  ) {
    const coldMass =
      roundValue(
        (
          hotMass *
          (
            hotTemperature -
            finalTemperature
          )
        ) /
          (
            finalTemperature -
            coldTemperature
          ),
        2,
      );

    addQuestion(
      `find-cold-mass-${hotMass}-${hotTemperature}-${coldTemperature}-${finalTemperature}`,

      "heat-balance-find-mass",

      `Có ${hotMass} kg nước ở ${hotTemperature}°C. ` +
        `Cần thêm bao nhiêu kg nước ở ${coldTemperature}°C ` +
        `để nhiệt độ cân bằng là ${finalTemperature}°C? ` +
        `Bỏ qua thất thoát nhiệt.`,

      `${coldMass} kg`,

      [
        `${roundValue(
          coldMass * 2,
          2,
        )} kg`,

        `${roundValue(
          coldMass / 2,
          2,
        )} kg`,

        `${hotMass} kg`,
      ],

      `Nước nóng tỏa nhiệt bằng nước lạnh thu nhiệt. ` +
        `${hotMass}c(${hotTemperature} - ${finalTemperature}) = ` +
        `m c(${finalTemperature} - ${coldTemperature}). ` +
        `Suy ra m = ${coldMass} kg.`,

      "hard",
    );
  }

  /* =====================================================
     6. TÍNH NHIỆT LƯỢNG TRAO ĐỔI KHI TRỘN NƯỚC
  ===================================================== */

  const exchangedHeatCases = [
    [1, 20, 1, 60],
    [1, 20, 1, 80],
    [2, 20, 2, 60],
    [2, 20, 2, 80],
    [3, 20, 3, 60],

    [1, 30, 1, 70],
    [2, 30, 2, 70],
    [3, 30, 3, 70],
  ];

  for (
    const [
      coldMass,
      coldTemperature,
      hotMass,
      hotTemperature,
    ] of exchangedHeatCases
  ) {
    const finalTemperature =
      (
        coldMass *
          coldTemperature +
        hotMass *
          hotTemperature
      ) /
        (coldMass + hotMass);

    const heat =
      coldMass *
      4200 *
      (
        finalTemperature -
        coldTemperature
      );

    addQuestion(
      `exchange-q-${coldMass}-${coldTemperature}-${hotMass}-${hotTemperature}`,

      "heat-balance-energy",

      `Trộn ${coldMass} kg nước ở ${coldTemperature}°C với ` +
        `${hotMass} kg nước ở ${hotTemperature}°C. ` +
        `Bỏ qua thất thoát nhiệt. Nhiệt lượng mà phần nước lạnh ` +
        `thu vào bằng bao nhiêu?`,

      `${heat} J`,

      [
        `${heat * 2} J`,
        `${heat / 2} J`,
        `${coldMass * 4200 * hotTemperature} J`,
      ],

      `Nhiệt độ cân bằng là ${finalTemperature}°C. ` +
        `Qthu = mcΔT = ${coldMass} × 4200 × ` +
        `(${finalTemperature} - ${coldTemperature}) = ${heat} J.`,

      "medium",
    );
  }

  /* =====================================================
     7. KIM LOẠI NÓNG THẢ VÀO NƯỚC

     c_nước = 4200
     Một số c gần đúng thường dùng:
     nhôm 880
     sắt 460
     đồng 380
  ===================================================== */

  const metals = [
    {
      key: "aluminum",
      name: "nhôm",
      c: 880,
    },
    {
      key: "iron",
      name: "sắt",
      c: 460,
    },
    {
      key: "copper",
      name: "đồng",
      c: 380,
    },
  ];

  const metalWaterCases = [
    {
      metalMass: 1,
      metalT: 100,
      waterMass: 1,
      waterT: 20,
    },
    {
      metalMass: 2,
      metalT: 100,
      waterMass: 1,
      waterT: 20,
    },
    {
      metalMass: 1,
      metalT: 80,
      waterMass: 1,
      waterT: 20,
    },
    {
      metalMass: 2,
      metalT: 80,
      waterMass: 2,
      waterT: 20,
    },
  ];

  for (const metal of metals) {
    for (
      const item of metalWaterCases
    ) {
      const numerator =
        item.metalMass *
          metal.c *
          item.metalT +
        item.waterMass *
          4200 *
          item.waterT;

      const denominator =
        item.metalMass *
          metal.c +
        item.waterMass *
          4200;

      const finalTemperature =
        roundValue(
          numerator / denominator,
          1,
        );

      addQuestion(
        `metal-water-${metal.key}-${item.metalMass}-${item.metalT}-${item.waterMass}-${item.waterT}`,

        "heat-balance-metal-water",

        `Thả ${item.metalMass} kg ${metal.name} ở ` +
          `${item.metalT}°C vào ${item.waterMass} kg nước ở ` +
          `${item.waterT}°C. Biết c_${metal.name} = ` +
          `${metal.c} J/(kg·K), c_nước = 4200 J/(kg·K). ` +
          `Bỏ qua nhiệt lượng của bình và môi trường. ` +
          `Nhiệt độ cân bằng gần bằng bao nhiêu?`,

        `${finalTemperature}°C`,

        [
          `${roundValue(
            (
              item.metalT +
              item.waterT
            ) / 2,
            1,
          )}°C`,

          `${roundValue(
            finalTemperature + 10,
            1,
          )}°C`,

          `${roundValue(
            finalTemperature - 10,
            1,
          )}°C`,
        ],

        `Cân bằng nhiệt: ` +
          `${item.metalMass} × ${metal.c} × ` +
          `(${item.metalT} - T) = ` +
          `${item.waterMass} × 4200 × ` +
          `(T - ${item.waterT}). ` +
          `Giải phương trình được T ≈ ${finalTemperature}°C.`,

        "hard",
      );
    }
  }

  /* =====================================================
     8. TÌM NHIỆT DUNG RIÊNG CỦA KIM LOẠI

     m_kim loại * c * (T_hot - Tcb)
     =
     m_nước * 4200 * (Tcb - T_water)
  ===================================================== */

  const specificHeatCases = [
    {
      c: 400,
      metalMass: 1,
      metalT: 100,
      waterMass: 1,
      waterT: 20,
      finalT: 25,
    },

    {
      c: 800,
      metalMass: 1,
      metalT: 100,
      waterMass: 1,
      waterT: 20,
      finalT: 28.9,
    },

    {
      c: 400,
      metalMass: 2,
      metalT: 100,
      waterMass: 1,
      waterT: 20,
      finalT: 32.8,
    },
  ];

  for (
    const item of specificHeatCases
  ) {
    /*
     * Tính lại Q từ dữ liệu,
     * sau đó generator tìm c.
     *
     * Với case có Tcb thập phân,
     * ta dùng đáp án gần đúng.
     */

    const calculatedC =
      (
        item.waterMass *
        4200 *
        (
          item.finalT -
          item.waterT
        )
      ) /
      (
        item.metalMass *
        (
          item.metalT -
          item.finalT
        )
      );

    const answerC =
      Math.round(calculatedC);

    addQuestion(
      `find-specific-heat-${item.c}-${item.metalMass}-${item.metalT}-${item.finalT}`,

      "heat-balance-find-specific-capacity",

      `Một miếng kim loại khối lượng ${item.metalMass} kg ` +
        `ở ${item.metalT}°C được thả vào ${item.waterMass} kg ` +
        `nước ở ${item.waterT}°C. Nhiệt độ cân bằng là ` +
        `${item.finalT}°C. Biết c_nước = 4200 J/(kg·K). ` +
        `Bỏ qua thất thoát nhiệt. Nhiệt dung riêng của kim loại ` +
        `gần bằng bao nhiêu?`,

      `${answerC} J/(kg·K)`,

      [
        `${answerC * 2} J/(kg·K)`,
        `${Math.round(
          answerC / 2,
        )} J/(kg·K)`,
        `4200 J/(kg·K)`,
      ],

      `Q kim loại tỏa = Q nước thu. ` +
        `c = [${item.waterMass} × 4200 × ` +
        `(${item.finalT} - ${item.waterT})] / ` +
        `[${item.metalMass} × ` +
        `(${item.metalT} - ${item.finalT})] ` +
        `≈ ${answerC} J/(kg·K).`,

      "hard",
    );
  }

  /* =====================================================
     9. CÙNG CHẤT - VẬT NẶNG HƠN CHI PHỐI Tcb
  ===================================================== */

  addQuestion(
    "same-material-heavy-hot",

    "heat-balance-reasoning",

    "Hai vật làm bằng cùng một chất, một vật nóng và một vật lạnh. Nếu vật nóng có khối lượng lớn hơn rất nhiều vật lạnh, nhiệt độ cân bằng thường gần nhiệt độ ban đầu của vật nào hơn?",

    "Vật nóng",

    [
      "Vật lạnh",
      "Luôn đúng bằng trung bình cộng hai nhiệt độ",
      "Luôn bằng 0°C",
    ],

    "Cùng một chất thì nhiệt dung tỉ lệ với khối lượng. Vật nóng có khối lượng lớn hơn nhiều nên nhiệt độ cân bằng bị chi phối mạnh hơn bởi vật nóng.",

    "medium",
  );

  addQuestion(
    "same-material-heavy-cold",

    "heat-balance-reasoning",

    "Hai lượng nước có nhiệt độ khác nhau được trộn với nhau. Nếu lượng nước lạnh có khối lượng lớn hơn rất nhiều lượng nước nóng, nhiệt độ cân bằng sẽ gần giá trị nào hơn?",

    "Nhiệt độ ban đầu của nước lạnh",

    [
      "Nhiệt độ ban đầu của nước nóng",
      "Luôn bằng 100°C",
      "Luôn bằng trung bình cộng hai nhiệt độ",
    ],

    "Khối lượng nước lạnh lớn hơn nhiều nên nhiệt dung của phần nước lạnh lớn hơn và nhiệt độ cân bằng nằm gần nhiệt độ ban đầu của nó.",

    "medium",
  );

  /* =====================================================
     10. SO SÁNH NHIỆT DUNG

     C = mc

     Không nhầm:
     c = nhiệt dung riêng
     C = nhiệt dung của vật
  ===================================================== */

  addQuestion(
    "heat-capacity-definition",

    "heat-capacity",

    "Nhiệt dung của một vật được tính bằng biểu thức nào nếu vật có khối lượng m và nhiệt dung riêng c?",

    "C = mc",

    [
      "C = m/c",
      "C = c/m",
      "C = m + c",
    ],

    "Nhiệt dung của vật bằng tích khối lượng và nhiệt dung riêng: C = mc.",

    "easy",
  );

  addQuestion(
    "heat-capacity-meaning",

    "heat-capacity",

    "Một vật có nhiệt dung lớn hơn thường cần nhiệt lượng như thế nào để tăng thêm cùng một số độ?",

    "Nhiều hơn",

    [
      "Ít hơn",
      "Luôn bằng 0",
      "Không phụ thuộc nhiệt dung",
    ],

    "Q = CΔT. Với cùng ΔT, vật có nhiệt dung C lớn hơn cần nhiều nhiệt lượng hơn.",

    "easy",
  );

  /* =====================================================
     11. TÍNH NHIỆT DUNG C = mc
  ===================================================== */

  const heatCapacityCases = [
    [1, 4200],
    [2, 4200],
    [3, 4200],
    [4, 4200],

    [1, 880],
    [2, 880],
    [3, 880],

    [1, 460],
    [2, 460],
    [3, 460],

    [1, 380],
    [2, 380],
    [3, 380],
  ];

  for (
    const [
      mass,
      specificHeat,
    ] of heatCapacityCases
  ) {
    const heatCapacity =
      mass * specificHeat;

    addQuestion(
      `capacity-${mass}-${specificHeat}`,

      "heat-capacity-calculation",

      `Một vật có khối lượng ${mass} kg và nhiệt dung riêng ` +
        `${specificHeat} J/(kg·K). Nhiệt dung của vật bằng bao nhiêu?`,

      `${heatCapacity} J/K`,

      [
        `${specificHeat / mass} J/K`,
        `${heatCapacity * 2} J/K`,
        `${heatCapacity / 2} J/K`,
      ],

      `C = mc = ${mass} × ${specificHeat} = ${heatCapacity} J/K.`,

      "easy",
    );
  }

  /* =====================================================
     12. NHIỆT ĐỘ CÂN BẰNG DÙNG NHIỆT DUNG

     T =
     (C1*T1 + C2*T2)/(C1+C2)
  ===================================================== */

  const capacityBalanceCases = [
    [1000, 20, 1000, 80],
    [1000, 20, 2000, 80],
    [2000, 20, 1000, 80],

    [2000, 30, 3000, 70],
    [3000, 20, 2000, 80],

    [1000, 10, 4000, 60],
    [4000, 10, 1000, 60],
  ];

  for (
    const [
      c1,
      t1,
      c2,
      t2,
    ] of capacityBalanceCases
  ) {
    const finalTemperature =
      roundValue(
        (
          c1 * t1 +
          c2 * t2
        ) /
          (c1 + c2),
        1,
      );

    addQuestion(
      `capacity-balance-${c1}-${t1}-${c2}-${t2}`,

      "heat-capacity-balance",

      `Hai vật có nhiệt dung lần lượt là ${c1} J/K và ` +
        `${c2} J/K, nhiệt độ ban đầu tương ứng là ` +
        `${t1}°C và ${t2}°C. Cho hai vật trao đổi nhiệt trong ` +
        `hệ cách nhiệt. Nhiệt độ cân bằng gần bằng bao nhiêu?`,

      `${finalTemperature}°C`,

      [
        `${roundValue(
          (t1 + t2) / 2,
          1,
        )}°C`,

        `${roundValue(
          finalTemperature + 10,
          1,
        )}°C`,

        `${roundValue(
          finalTemperature - 10,
          1,
        )}°C`,
      ],

      `Tcb = (C1T1 + C2T2)/(C1 + C2) = ` +
        `(${c1} × ${t1} + ${c2} × ${t2})/` +
        `(${c1} + ${c2}) ≈ ${finalTemperature}°C.`,

      "hard",
    );
  }

  /* =====================================================
     13. TỈ LỆ NHIỆT LƯỢNG TỎA / THU
  ===================================================== */

  addQuestion(
    "balance-q-ratio",

    "heat-balance-theory",

    "Trong hệ cách nhiệt gồm một vật nóng và một vật lạnh trao đổi nhiệt cho nhau đến cân bằng, tỉ số giữa độ lớn nhiệt lượng vật nóng tỏa ra và nhiệt lượng vật lạnh thu vào bằng bao nhiêu?",

    "1",

    [
      "2",
      "0,5",
      "0",
    ],

    "Theo phương trình cân bằng nhiệt, |Q tỏa| = Q thu nên tỉ số bằng 1.",

    "easy",
  );

  /* =====================================================
     14. NHẬN BIẾT VẬT TỎA / THU NHIỆT
  ===================================================== */

  const directionCases = [
    [80, 20],
    [90, 30],
    [70, 40],
    [100, 25],
    [60, 10],
  ];

  for (
    const [
      temperatureA,
      temperatureB,
    ] of directionCases
  ) {
    addQuestion(
      `direction-${temperatureA}-${temperatureB}`,

      "heat-balance-direction",

      `Vật A có nhiệt độ ${temperatureA}°C và vật B có nhiệt độ ` +
        `${temperatureB}°C. Khi cho hai vật tiếp xúc trong hệ ` +
        `cách nhiệt, vật nào ban đầu tỏa nhiệt?`,

      "Vật A",

      [
        "Vật B",
        "Cả hai cùng tỏa nhiệt",
        "Không vật nào trao đổi nhiệt",
      ],

      `Vật A có nhiệt độ cao hơn vật B nên nhiệt truyền từ A sang B. ` +
        `A tỏa nhiệt và B thu nhiệt.`,

      "easy",
    );
  }

  /* =====================================================
     15. TÌM ΔT CỦA VẬT TỎA NHIỆT
  ===================================================== */

  const coolingCases = [
    [100, 80],
    [100, 70],
    [100, 60],
    [90, 70],
    [90, 60],
    [80, 60],
    [80, 50],
    [70, 50],
  ];

  for (
    const [
      initialTemperature,
      finalTemperature,
    ] of coolingCases
  ) {
    const deltaT =
      initialTemperature -
      finalTemperature;

    addQuestion(
      `cooling-delta-${initialTemperature}-${finalTemperature}`,

      "heat-temperature-change",

      `Một vật nguội từ ${initialTemperature}°C xuống ` +
        `${finalTemperature}°C. Độ giảm nhiệt độ của vật là bao nhiêu?`,

      `${deltaT}°C`,

      [
        `${initialTemperature + finalTemperature}°C`,
        `${deltaT * 2}°C`,
        `${deltaT / 2}°C`,
      ],

      `Độ giảm nhiệt độ = ${initialTemperature} - ` +
        `${finalTemperature} = ${deltaT}°C.`,

      "easy",
    );
  }

  /* =====================================================
     16. TÍNH Q TỎA KHI VẬT NGUỘI
  ===================================================== */

  const coolingHeatCases = [
    [1, 4200, 80, 60],
    [1, 4200, 80, 40],
    [2, 4200, 80, 60],

    [1, 880, 100, 50],
    [2, 880, 100, 50],

    [1, 460, 100, 50],
    [2, 460, 100, 50],

    [1, 380, 100, 50],
    [2, 380, 100, 50],
  ];

  for (
    const [
      mass,
      specificHeat,
      initialTemperature,
      finalTemperature,
    ] of coolingHeatCases
  ) {
    const deltaT =
      initialTemperature -
      finalTemperature;

    const q =
      mass *
      specificHeat *
      deltaT;

    addQuestion(
      `cooling-q-${mass}-${specificHeat}-${initialTemperature}-${finalTemperature}`,

      "heat-cooling-calculation",

      `Một vật khối lượng ${mass} kg, nhiệt dung riêng ` +
        `${specificHeat} J/(kg·K), nguội từ ` +
        `${initialTemperature}°C xuống ${finalTemperature}°C. ` +
        `Độ lớn nhiệt lượng vật tỏa ra là bao nhiêu?`,

      `${q} J`,

      [
        `${q * 2} J`,
        `${q / 2} J`,
        `${mass * specificHeat * initialTemperature} J`,
      ],

      `Q tỏa = mc(T1 - T2) = ${mass} × ${specificHeat} × ` +
        `(${initialTemperature} - ${finalTemperature}) = ${q} J.`,

      "medium",
    );
  }

  /* =====================================================
     17. TÍNH Q THU KHI VẬT NÓNG LÊN
  ===================================================== */

  const heatingCases = [
    [1, 4200, 20, 30],
    [1, 4200, 20, 40],
    [2, 4200, 20, 40],

    [1, 880, 20, 50],
    [2, 880, 20, 50],

    [1, 460, 20, 50],
    [2, 460, 20, 50],

    [1, 380, 20, 50],
    [2, 380, 20, 50],
  ];

  for (
    const [
      mass,
      specificHeat,
      initialTemperature,
      finalTemperature,
    ] of heatingCases
  ) {
    const deltaT =
      finalTemperature -
      initialTemperature;

    const q =
      mass *
      specificHeat *
      deltaT;

    addQuestion(
      `heating-q-${mass}-${specificHeat}-${initialTemperature}-${finalTemperature}`,

      "heat-heating-calculation",

      `Một vật khối lượng ${mass} kg, nhiệt dung riêng ` +
        `${specificHeat} J/(kg·K), nóng từ ` +
        `${initialTemperature}°C lên ${finalTemperature}°C. ` +
        `Nhiệt lượng vật thu vào bằng bao nhiêu?`,

      `${q} J`,

      [
        `${q * 2} J`,
        `${q / 2} J`,
        `${mass * specificHeat * finalTemperature} J`,
      ],

      `Q thu = mc(T2 - T1) = ${mass} × ${specificHeat} × ` +
        `(${finalTemperature} - ${initialTemperature}) = ${q} J.`,

      "medium",
    );
  }

  /* =====================================================
     18. CÂU SUY LUẬN - Tcb KHÔNG PHẢI LUÔN TRUNG BÌNH
  ===================================================== */

  addQuestion(
    "not-always-average",

    "heat-balance-reasoning",

    "Khi trộn hai lượng nước có nhiệt độ khác nhau, nhiệt độ cân bằng có luôn bằng trung bình cộng của hai nhiệt độ ban đầu không?",

    "Không, chỉ đúng trong trường hợp phù hợp như hai lượng nước có khối lượng bằng nhau",

    [
      "Có, luôn luôn đúng",
      "Chỉ đúng khi một lượng nước có khối lượng bằng 0",
      "Nhiệt độ cân bằng luôn bằng nhiệt độ cao hơn",
    ],

    "Với cùng chất, Tcb là trung bình có trọng số theo khối lượng. Nếu hai khối lượng bằng nhau thì mới bằng trung bình cộng đơn giản.",

    "medium",
  );

  addQuestion(
    "final-closer-capacity",

    "heat-balance-reasoning",

    "Hai vật có nhiệt dung khác nhau trao đổi nhiệt trong hệ cách nhiệt. Nhiệt độ cân bằng thường gần nhiệt độ ban đầu của vật nào hơn?",

    "Vật có nhiệt dung lớn hơn",

    [
      "Vật có nhiệt dung nhỏ hơn",
      "Luôn gần vật nóng hơn",
      "Luôn gần vật lạnh hơn",
    ],

    "Vật có nhiệt dung lớn cần nhiều nhiệt lượng hơn để thay đổi cùng một số độ, nên nhiệt độ của nó thay đổi ít hơn và nhiệt độ cân bằng gần nhiệt độ ban đầu của nó hơn.",

    "hard",
  );

  /* =====================================================
     19. CÂU KIỂM TRA CÔNG THỨC
  ===================================================== */

  addQuestion(
    "equation-hot-cold",

    "heat-balance-equation",

    "Một vật nóng có khối lượng m1, nhiệt dung riêng c1, nhiệt độ ban đầu T1; vật lạnh có m2, c2, nhiệt độ ban đầu T2. Nếu T1 > Tcb > T2, phương trình cân bằng nhiệt đúng là gì?",

    "m1c1(T1 - Tcb) = m2c2(Tcb - T2)",

    [
      "m1c1(Tcb - T1) = m2c2(Tcb - T2)",
      "m1c1T1 = m2c2T2",
      "m1 + c1 + T1 = m2 + c2 + T2",
    ],

    "Vật nóng giảm nhiệt độ từ T1 xuống Tcb nên Qtỏa = m1c1(T1 - Tcb). Vật lạnh tăng từ T2 lên Tcb nên Qthu = m2c2(Tcb - T2).",

    "medium",
  );

  /* =====================================================
     20. BÀI TOÁN NGƯỢC - TÌM NHIỆT ĐỘ NƯỚC NÓNG
  ===================================================== */

  const findHotTemperatureCases = [
    [1, 20, 1, 50],
    [1, 20, 2, 40],
    [2, 20, 1, 40],
    [2, 30, 2, 50],
    [3, 20, 1, 40],
  ];

  for (
    const [
      coldMass,
      coldTemperature,
      hotMass,
      finalTemperature,
    ] of findHotTemperatureCases
  ) {
    /*
     * m_cold(Tf-Tcold)
     * =
     * m_hot(Thot-Tf)
     *
     * Thot =
     * Tf +
     * m_cold(Tf-Tcold)/m_hot
     */

    const hotTemperature =
      roundValue(
        finalTemperature +
          (
            coldMass *
            (
              finalTemperature -
              coldTemperature
            )
          ) /
            hotMass,
        1,
      );

    addQuestion(
      `find-hot-temperature-${coldMass}-${coldTemperature}-${hotMass}-${finalTemperature}`,

      "heat-balance-find-temperature",

      `Trộn ${coldMass} kg nước ở ${coldTemperature}°C với ` +
        `${hotMass} kg nước nóng chưa biết nhiệt độ. ` +
        `Sau khi cân bằng, hỗn hợp có nhiệt độ ${finalTemperature}°C. ` +
        `Bỏ qua thất thoát nhiệt. Nhiệt độ ban đầu của nước nóng là bao nhiêu?`,

      `${hotTemperature}°C`,

      [
        `${finalTemperature}°C`,
        `${roundValue(
          hotTemperature + 10,
          1,
        )}°C`,
        `${roundValue(
          hotTemperature - 10,
          1,
        )}°C`,
      ],

      `Cân bằng nhiệt: ` +
        `${coldMass}(${finalTemperature} - ${coldTemperature}) = ` +
        `${hotMass}(T_nóng - ${finalTemperature}). ` +
        `Suy ra T_nóng = ${hotTemperature}°C.`,

      "hard",
    );
  }

  /* =====================================================
     21. BÀI TOÁN NGƯỢC - TÌM NHIỆT ĐỘ NƯỚC LẠNH
  ===================================================== */

  const findColdTemperatureCases = [
    [1, 80, 1, 50],
    [1, 80, 2, 60],
    [2, 80, 1, 60],
    [2, 90, 2, 60],
    [3, 80, 1, 70],
  ];

  for (
    const [
      hotMass,
      hotTemperature,
      coldMass,
      finalTemperature,
    ] of findColdTemperatureCases
  ) {
    /*
     * m_hot(Thot-Tf)
     * =
     * m_cold(Tf-Tcold)
     *
     * Tcold =
     * Tf -
     * m_hot(Thot-Tf)/m_cold
     */

    const coldTemperature =
      roundValue(
        finalTemperature -
          (
            hotMass *
            (
              hotTemperature -
              finalTemperature
            )
          ) /
            coldMass,
        1,
      );

    addQuestion(
      `find-cold-temperature-${hotMass}-${hotTemperature}-${coldMass}-${finalTemperature}`,

      "heat-balance-find-temperature",

      `Trộn ${hotMass} kg nước ở ${hotTemperature}°C với ` +
        `${coldMass} kg nước lạnh chưa biết nhiệt độ. ` +
        `Nhiệt độ cân bằng là ${finalTemperature}°C. ` +
        `Bỏ qua thất thoát nhiệt. Nhiệt độ ban đầu của nước lạnh là bao nhiêu?`,

      `${coldTemperature}°C`,

      [
        `${finalTemperature}°C`,
        `${roundValue(
          coldTemperature + 10,
          1,
        )}°C`,
        `${roundValue(
          coldTemperature - 10,
          1,
        )}°C`,
      ],

      `Cân bằng nhiệt: ` +
        `${hotMass}(${hotTemperature} - ${finalTemperature}) = ` +
        `${coldMass}(${finalTemperature} - T_lạnh). ` +
        `Suy ra T_lạnh = ${coldTemperature}°C.`,

      "hard",
    );
  }

  return questions;
}

/* =========================================================
   NHIỆT HỌC - BLOCK 4
   CHUYỂN THỂ

   Công thức chính:

   Nóng chảy:
   Q = λm

   Đông đặc:
   Q = λm

   Hóa hơi:
   Q = Lm

   Ngưng tụ:
   Q = Lm

   Trong đó:
   λ: nhiệt nóng chảy riêng (J/kg)
   L: nhiệt hóa hơi riêng (J/kg)

   Giá trị thường dùng cho nước:
   λ_nước đá = 3.4 × 10^5 J/kg
   L_nước = 2.3 × 10^6 J/kg
   c_nước = 4200 J/(kg.K)
========================================================= */

function generateHeatBlock4Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-heat-b4-${id}`,
        topic: "heat",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  function formatScientific(value: number) {
    if (value === 0) return "0 J";

    if (value >= 1000000) {
      const n = value / 1000000;

      if (Number.isInteger(n)) {
        return `${n} × 10^6 J`;
      }

      return `${Number(n.toFixed(2))} × 10^6 J`;
    }

    if (value >= 100000) {
      const n = value / 100000;

      if (Number.isInteger(n)) {
        return `${n} × 10^5 J`;
      }

      return `${Number(n.toFixed(2))} × 10^5 J`;
    }

    if (value >= 1000) {
      return `${value} J`;
    }

    return `${value} J`;
  }

  const ICE_LATENT_HEAT = 340000;
  const WATER_VAPORIZATION_HEAT = 2300000;
  const WATER_SPECIFIC_HEAT = 4200;

  /* =====================================================
     1. KHÁI NIỆM CHUYỂN THỂ
  ===================================================== */

  addQuestion(
    "melting-definition",
    "heat-phase-change-theory",

    "Sự chuyển từ thể rắn sang thể lỏng được gọi là gì?",

    "Nóng chảy",

    [
      "Đông đặc",
      "Ngưng tụ",
      "Hóa hơi",
    ],

    "Nóng chảy là quá trình vật chuyển từ thể rắn sang thể lỏng.",

    "easy",
  );

  addQuestion(
    "freezing-definition",
    "heat-phase-change-theory",

    "Sự chuyển từ thể lỏng sang thể rắn được gọi là gì?",

    "Đông đặc",

    [
      "Nóng chảy",
      "Hóa hơi",
      "Ngưng tụ",
    ],

    "Đông đặc là quá trình chất chuyển từ thể lỏng sang thể rắn.",

    "easy",
  );

  addQuestion(
    "vaporization-definition",
    "heat-phase-change-theory",

    "Sự chuyển từ thể lỏng sang thể khí được gọi chung là gì?",

    "Hóa hơi",

    [
      "Đông đặc",
      "Nóng chảy",
      "Ngưng tụ",
    ],

    "Hóa hơi là quá trình chất chuyển từ thể lỏng sang thể khí.",

    "easy",
  );

  addQuestion(
    "condensation-definition",
    "heat-phase-change-theory",

    "Sự chuyển từ thể khí sang thể lỏng được gọi là gì?",

    "Ngưng tụ",

    [
      "Hóa hơi",
      "Nóng chảy",
      "Đông đặc",
    ],

    "Ngưng tụ là quá trình chất chuyển từ thể khí sang thể lỏng.",

    "easy",
  );

  /* =====================================================
     2. THU NHIỆT - TỎA NHIỆT
  ===================================================== */

  addQuestion(
    "melting-energy",
    "heat-phase-change-energy",

    "Trong quá trình nóng chảy, một vật thường có xu hướng như thế nào về năng lượng?",

    "Thu nhiệt",

    [
      "Tỏa nhiệt",
      "Không trao đổi năng lượng",
      "Luôn mất toàn bộ nội năng",
    ],

    "Để chuyển từ thể rắn sang thể lỏng, chất phải thu nhiệt từ môi trường.",

    "easy",
  );

  addQuestion(
    "freezing-energy",
    "heat-phase-change-energy",

    "Trong quá trình đông đặc, chất thường có xu hướng như thế nào?",

    "Tỏa nhiệt",

    [
      "Thu nhiệt",
      "Không trao đổi nhiệt",
      "Luôn tăng nhiệt độ",
    ],

    "Khi chuyển từ thể lỏng sang thể rắn, chất tỏa nhiệt ra môi trường.",

    "easy",
  );

  addQuestion(
    "vaporization-energy",
    "heat-phase-change-energy",

    "Trong quá trình hóa hơi, chất lỏng phải làm gì?",

    "Thu nhiệt",

    [
      "Tỏa nhiệt",
      "Không cần năng lượng",
      "Luôn đông đặc trước",
    ],

    "Hóa hơi cần năng lượng để các phân tử thoát khỏi trạng thái lỏng.",

    "easy",
  );

  addQuestion(
    "condensation-energy",
    "heat-phase-change-energy",

    "Khi hơi ngưng tụ thành chất lỏng, nó thường làm gì?",

    "Tỏa nhiệt",

    [
      "Thu nhiệt",
      "Không trao đổi nhiệt",
      "Luôn nóng chảy",
    ],

    "Khi chuyển từ thể khí sang thể lỏng, chất tỏa nhiệt.",

    "easy",
  );

  /* =====================================================
     3. NHIỆT ĐỘ TRONG QUÁ TRÌNH CHUYỂN THỂ
  ===================================================== */

  addQuestion(
    "melting-temperature",

    "heat-phase-change-temperature",

    "Trong quá trình nóng chảy của một chất rắn kết tinh tinh khiết ở áp suất không đổi, nhiệt độ của chất thường thay đổi thế nào?",

    "Không đổi trong thời gian nóng chảy",

    [
      "Tăng liên tục",
      "Giảm liên tục",
      "Luôn bằng 100°C",
    ],

    "Trong quá trình nóng chảy ở nhiệt độ nóng chảy, nhiệt lượng cung cấp chủ yếu dùng để chuyển thể nên nhiệt độ không đổi.",

    "medium",
  );

  addQuestion(
    "boiling-temperature",

    "heat-phase-change-temperature",

    "Khi một chất lỏng tinh khiết đang sôi ở áp suất không đổi, tiếp tục cung cấp nhiệt thì nhiệt độ của chất lỏng thường thế nào?",

    "Không đổi trong thời gian sôi",

    [
      "Tăng liên tục",
      "Giảm liên tục",
      "Lập tức bằng 0°C",
    ],

    "Trong thời gian sôi, nhiệt lượng cung cấp chủ yếu dùng cho quá trình hóa hơi.",

    "medium",
  );

  addQuestion(
    "ice-melting-temperature",

    "heat-phase-change-temperature",

    "Một hỗn hợp nước và nước đá tinh khiết đang cân bằng ở 0°C dưới áp suất khí quyển. Khi cung cấp nhiệt và nước đá đang tiếp tục tan, nhiệt độ hỗn hợp gần bằng bao nhiêu?",

    "0°C",

    [
      "50°C",
      "100°C",
      "Luôn tăng ngay lập tức",
    ],

    "Trong quá trình nước đá đang nóng chảy ở điều kiện chuẩn, nhiệt độ hỗn hợp giữ gần 0°C cho tới khi đá tan hết.",

    "easy",
  );

  /* =====================================================
     4. CÔNG THỨC NÓNG CHẢY Q = λm
  ===================================================== */

  addQuestion(
    "melting-formula",

    "heat-latent-heat-formula",

    "Công thức tính nhiệt lượng cần thiết để làm nóng chảy hoàn toàn vật có khối lượng m ở đúng nhiệt độ nóng chảy là gì?",

    "Q = λm",

    [
      "Q = mcΔT",
      "Q = λ/m",
      "Q = m/λ",
    ],

    "Nhiệt lượng nóng chảy được tính bằng Q = λm.",

    "easy",
  );

  addQuestion(
    "lambda-meaning",

    "heat-latent-heat-theory",

    "Trong công thức Q = λm, λ biểu thị đại lượng nào?",

    "Nhiệt nóng chảy riêng",

    [
      "Nhiệt dung riêng",
      "Nhiệt hóa hơi riêng",
      "Công suất",
    ],

    "λ là nhiệt nóng chảy riêng của chất.",

    "easy",
  );

  addQuestion(
    "lambda-unit",

    "heat-latent-heat-unit",

    "Đơn vị SI của nhiệt nóng chảy riêng λ là gì?",

    "J/kg",

    [
      "J/(kg·K)",
      "W",
      "N/kg",
    ],

    "Từ Q = λm suy ra λ = Q/m nên đơn vị là J/kg.",

    "easy",
  );

  /* =====================================================
     5. TÍNH Q NÓNG CHẢY NƯỚC ĐÁ
  ===================================================== */

  const iceMeltingMasses = [
    0.1,
    0.2,
    0.5,
    1,
    2,
    3,
    4,
    5,
  ];

  for (const mass of iceMeltingMasses) {
    const heat =
      mass * ICE_LATENT_HEAT;

    addQuestion(
      `ice-melting-${mass}`,

      "heat-melting-calculation",

      `Cần cung cấp bao nhiêu nhiệt lượng để làm nóng chảy hoàn toàn ` +
        `${mass} kg nước đá ở 0°C? Biết nhiệt nóng chảy riêng của ` +
        `nước đá λ = 3,4 × 10^5 J/kg.`,

      formatScientific(heat),

      [
        formatScientific(
          heat * 2,
        ),

        formatScientific(
          heat / 2,
        ),

        formatScientific(
          mass *
            WATER_SPECIFIC_HEAT,
        ),
      ],

      `Q = λm = 3,4 × 10^5 × ${mass} = ${heat} J.`,

      "medium",
    );
  }

  /* =====================================================
     6. TÌM KHỐI LƯỢNG TỪ Q = λm
  ===================================================== */

  const findIceMassCases = [
    34000,
    68000,
    170000,
    340000,
    680000,
    1020000,
  ];

  for (
    const heat of findIceMassCases
  ) {
    const mass =
      heat / ICE_LATENT_HEAT;

    addQuestion(
      `find-ice-mass-${heat}`,

      "heat-melting-find-mass",

      `Cung cấp ${formatScientific(
        heat,
      )} để làm nóng chảy hoàn toàn nước đá ở 0°C. ` +
        `Biết λ = 3,4 × 10^5 J/kg. Khối lượng nước đá là bao nhiêu?`,

      `${mass} kg`,

      [
        `${mass * 2} kg`,
        `${mass / 2} kg`,
        `${mass + 1} kg`,
      ],

      `Từ Q = λm suy ra m = Q/λ = ${heat}/340000 = ${mass} kg.`,

      "medium",
    );
  }

  /* =====================================================
     7. TÌM λ
  ===================================================== */

  const findLambdaCases = [
    [0.5, 170000],
    [1, 340000],
    [2, 680000],
    [3, 1020000],
  ];

  for (
    const [
      mass,
      heat,
    ] of findLambdaCases
  ) {
    const lambda =
      heat / mass;

    addQuestion(
      `find-lambda-${mass}-${heat}`,

      "heat-melting-find-latent",

      `Để làm nóng chảy hoàn toàn ${mass} kg một chất ở nhiệt độ ` +
        `nóng chảy cần ${formatScientific(
          heat,
        )}. Nhiệt nóng chảy riêng của chất bằng bao nhiêu?`,

      `${lambda} J/kg`,

      [
        `${lambda * 2} J/kg`,
        `${lambda / 2} J/kg`,
        `${lambda} J/(kg·K)`,
      ],

      `λ = Q/m = ${heat}/${mass} = ${lambda} J/kg.`,

      "medium",
    );
  }

  /* =====================================================
     8. HÓA HƠI Q = Lm
  ===================================================== */

  addQuestion(
    "vaporization-formula",

    "heat-vaporization-formula",

    "Công thức tính nhiệt lượng cần để hóa hơi hoàn toàn khối lượng m chất lỏng ở nhiệt độ sôi là gì?",

    "Q = Lm",

    [
      "Q = mcΔT",
      "Q = L/m",
      "Q = m/L",
    ],

    "Nhiệt lượng hóa hơi ở nhiệt độ sôi được tính bằng Q = Lm.",

    "easy",
  );

  addQuestion(
    "L-meaning",

    "heat-vaporization-theory",

    "Trong công thức Q = Lm, L biểu thị đại lượng nào?",

    "Nhiệt hóa hơi riêng",

    [
      "Nhiệt dung riêng",
      "Nhiệt nóng chảy riêng",
      "Khối lượng riêng",
    ],

    "L là nhiệt hóa hơi riêng của chất.",

    "easy",
  );

  addQuestion(
    "L-unit",

    "heat-vaporization-unit",

    "Đơn vị SI của nhiệt hóa hơi riêng L là gì?",

    "J/kg",

    [
      "J/(kg·K)",
      "J·kg",
      "W/kg",
    ],

    "Từ Q = Lm suy ra L = Q/m nên đơn vị của L là J/kg.",

    "easy",
  );

  /* =====================================================
     9. TÍNH Q HÓA HƠI NƯỚC
  ===================================================== */

  const vaporizationMasses = [
    0.1,
    0.2,
    0.5,
    1,
    2,
    3,
    4,
  ];

  for (
    const mass of vaporizationMasses
  ) {
    const heat =
      mass *
      WATER_VAPORIZATION_HEAT;

    addQuestion(
      `water-vapor-${mass}`,

      "heat-vaporization-calculation",

      `Cần bao nhiêu nhiệt lượng để hóa hơi hoàn toàn ${mass} kg ` +
        `nước đang ở 100°C? Biết nhiệt hóa hơi riêng của nước ` +
        `L = 2,3 × 10^6 J/kg.`,

      formatScientific(heat),

      [
        formatScientific(
          heat * 2,
        ),

        formatScientific(
          heat / 2,
        ),

        formatScientific(
          mass *
            ICE_LATENT_HEAT,
        ),
      ],

      `Q = Lm = 2,3 × 10^6 × ${mass} = ${heat} J.`,

      "medium",
    );
  }

  /* =====================================================
     10. TÌM KHỐI LƯỢNG HÓA HƠI
  ===================================================== */

  const findVaporMassCases = [
    230000,
    460000,
    1150000,
    2300000,
    4600000,
    6900000,
  ];

  for (
    const heat of findVaporMassCases
  ) {
    const mass =
      heat /
      WATER_VAPORIZATION_HEAT;

    addQuestion(
      `find-vapor-mass-${heat}`,

      "heat-vaporization-find-mass",

      `Dùng ${formatScientific(
        heat,
      )} để hóa hơi hoàn toàn nước đang ở 100°C. ` +
        `Biết L = 2,3 × 10^6 J/kg. Khối lượng nước đã hóa hơi là bao nhiêu?`,

      `${mass} kg`,

      [
        `${mass * 2} kg`,
        `${mass / 2} kg`,
        `${mass + 1} kg`,
      ],

      `m = Q/L = ${heat}/2300000 = ${mass} kg.`,

      "medium",
    );
  }

  /* =====================================================
     11. TÌM NHIỆT HÓA HƠI RIÊNG L
  ===================================================== */

  const findLCases = [
    [0.5, 1150000],
    [1, 2300000],
    [2, 4600000],
    [3, 6900000],
  ];

  for (
    const [
      mass,
      heat,
    ] of findLCases
  ) {
    const L =
      heat / mass;

    addQuestion(
      `find-L-${mass}-${heat}`,

      "heat-vaporization-find-latent",

      `Cần ${formatScientific(
        heat,
      )} để hóa hơi hoàn toàn ${mass} kg một chất lỏng ` +
        `đang ở nhiệt độ sôi. Nhiệt hóa hơi riêng của chất là bao nhiêu?`,

      `${L} J/kg`,

      [
        `${L * 2} J/kg`,
        `${L / 2} J/kg`,
        `${L} J/(kg·K)`,
      ],

      `L = Q/m = ${heat}/${mass} = ${L} J/kg.`,

      "medium",
    );
  }

  /* =====================================================
     12. ĐÔNG ĐẶC
  ===================================================== */

  const freezingMasses = [
    0.5,
    1,
    2,
    3,
  ];

  for (
    const mass of freezingMasses
  ) {
    const heat =
      mass *
      ICE_LATENT_HEAT;

    addQuestion(
      `water-freezing-${mass}`,

      "heat-freezing-calculation",

      `${mass} kg nước ở 0°C đông đặc hoàn toàn thành nước đá ở 0°C. ` +
        `Biết λ = 3,4 × 10^5 J/kg. Độ lớn nhiệt lượng mà nước tỏa ra là bao nhiêu?`,

      formatScientific(heat),

      [
        formatScientific(
          heat * 2,
        ),

        formatScientific(
          heat / 2,
        ),

        formatScientific(
          mass *
            WATER_SPECIFIC_HEAT,
        ),
      ],

      `Khi đông đặc, độ lớn nhiệt lượng tỏa ra Q = λm = ` +
        `340000 × ${mass} = ${heat} J.`,

      "medium",
    );
  }

  /* =====================================================
     13. NGƯNG TỤ
  ===================================================== */

  const condensationMasses = [
    0.1,
    0.5,
    1,
    2,
    3,
  ];

  for (
    const mass of condensationMasses
  ) {
    const heat =
      mass *
      WATER_VAPORIZATION_HEAT;

    addQuestion(
      `steam-condensation-${mass}`,

      "heat-condensation-calculation",

      `${mass} kg hơi nước ở 100°C ngưng tụ hoàn toàn thành nước ở 100°C. ` +
        `Biết L = 2,3 × 10^6 J/kg. Độ lớn nhiệt lượng hơi nước tỏa ra là bao nhiêu?`,

      formatScientific(heat),

      [
        formatScientific(
          heat * 2,
        ),

        formatScientific(
          heat / 2,
        ),

        formatScientific(
          mass *
            ICE_LATENT_HEAT,
        ),
      ],

      `Khi ngưng tụ, hơi nước tỏa nhiệt có độ lớn Q = Lm = ` +
        `2300000 × ${mass} = ${heat} J.`,

      "medium",
    );
  }

  /* =====================================================
     14. NƯỚC TỪ T < 100°C ĐẾN 100°C

     Q = mcΔT
  ===================================================== */

  const waterHeatingToBoilCases = [
    [1, 20],
    [1, 40],
    [1, 60],
    [2, 20],
    [2, 50],
    [3, 20],
  ];

  for (
    const [
      mass,
      initialTemperature,
    ] of waterHeatingToBoilCases
  ) {
    const heat =
      mass *
      WATER_SPECIFIC_HEAT *
      (
        100 -
        initialTemperature
      );

    addQuestion(
      `water-to-boil-${mass}-${initialTemperature}`,

      "heat-multistage-heating",

      `Cần bao nhiêu nhiệt lượng để đun ${mass} kg nước từ ` +
        `${initialTemperature}°C lên 100°C? ` +
        `Biết c_nước = 4200 J/(kg·K). Chưa tính quá trình hóa hơi.`,

      formatScientific(heat),

      [
        formatScientific(
          heat * 2,
        ),

        formatScientific(
          heat / 2,
        ),

        formatScientific(
          mass *
            WATER_SPECIFIC_HEAT *
            100,
        ),
      ],

      `Q = mcΔT = ${mass} × 4200 × ` +
        `(100 - ${initialTemperature}) = ${heat} J.`,

      "medium",
    );
  }

  /* =====================================================
     15. ĐUN NƯỚC RỒI HÓA HƠI HOÀN TOÀN

     Q_total =
     mc(100 - T0) + Lm
  ===================================================== */

  const heatAndVaporizeCases = [
    [0.5, 20],
    [1, 20],
    [1, 40],
    [1, 60],
    [2, 20],
    [2, 50],
    [3, 20],
  ];

  for (
    const [
      mass,
      initialTemperature,
    ] of heatAndVaporizeCases
  ) {
    const heatingHeat =
      mass *
      WATER_SPECIFIC_HEAT *
      (
        100 -
        initialTemperature
      );

    const vaporizationHeat =
      mass *
      WATER_VAPORIZATION_HEAT;

    const totalHeat =
      heatingHeat +
      vaporizationHeat;

    addQuestion(
      `heat-vaporize-${mass}-${initialTemperature}`,

      "heat-multistage-vaporization",

      `Cần cung cấp tổng cộng bao nhiêu nhiệt lượng để biến ` +
        `${mass} kg nước ở ${initialTemperature}°C thành hơi nước ` +
        `hoàn toàn ở 100°C? Biết c = 4200 J/(kg·K), ` +
        `L = 2,3 × 10^6 J/kg.`,

      formatScientific(totalHeat),

      [
        formatScientific(
          vaporizationHeat,
        ),

        formatScientific(
          heatingHeat,
        ),

        formatScientific(
          totalHeat * 2,
        ),
      ],

      `Gồm hai giai đoạn: ` +
        `Q1 = mc(100 - ${initialTemperature}) = ${heatingHeat} J; ` +
        `Q2 = Lm = ${vaporizationHeat} J. ` +
        `Q = Q1 + Q2 = ${totalHeat} J.`,

      "hard",
    );
  }

  /* =====================================================
     16. NƯỚC ĐÁ 0°C -> NƯỚC Ở T > 0°C

     Q =
     λm + mcΔT
  ===================================================== */

  const meltThenHeatCases = [
    [0.5, 20],
    [1, 20],
    [1, 40],
    [1, 60],
    [2, 20],
    [2, 50],
    [3, 20],
  ];

  for (
    const [
      mass,
      finalTemperature,
    ] of meltThenHeatCases
  ) {
    const meltingHeat =
      mass *
      ICE_LATENT_HEAT;

    const heatingHeat =
      mass *
      WATER_SPECIFIC_HEAT *
      finalTemperature;

    const totalHeat =
      meltingHeat +
      heatingHeat;

    addQuestion(
      `melt-heat-${mass}-${finalTemperature}`,

      "heat-multistage-melting",

      `Cần bao nhiêu nhiệt lượng để biến ${mass} kg nước đá ở 0°C ` +
        `thành nước ở ${finalTemperature}°C? ` +
        `Biết λ = 3,4 × 10^5 J/kg và c_nước = 4200 J/(kg·K).`,

      formatScientific(totalHeat),

      [
        formatScientific(
          meltingHeat,
        ),

        formatScientific(
          heatingHeat,
        ),

        formatScientific(
          totalHeat * 2,
        ),
      ],

      `Giai đoạn 1: làm tan đá, Q1 = λm = ${meltingHeat} J. ` +
        `Giai đoạn 2: làm nóng nước, Q2 = mcΔT = ${heatingHeat} J. ` +
        `Tổng Q = ${totalHeat} J.`,

      "hard",
    );
  }

  /* =====================================================
     17. NƯỚC ĐÁ 0°C -> HƠI NƯỚC 100°C

     Q =
     λm
     + mc(100)
     + Lm
  ===================================================== */

  const iceToSteamMasses = [
    0.1,
    0.5,
    1,
    2,
    3,
  ];

  for (
    const mass of iceToSteamMasses
  ) {
    const meltingHeat =
      mass *
      ICE_LATENT_HEAT;

    const heatingWaterHeat =
      mass *
      WATER_SPECIFIC_HEAT *
      100;

    const vaporizationHeat =
      mass *
      WATER_VAPORIZATION_HEAT;

    const totalHeat =
      meltingHeat +
      heatingWaterHeat +
      vaporizationHeat;

    addQuestion(
      `ice-to-steam-${mass}`,

      "heat-multistage-full",

      `Cần tổng cộng bao nhiêu nhiệt lượng để biến ${mass} kg ` +
        `nước đá ở 0°C thành hơi nước ở 100°C? ` +
        `Cho λ = 3,4 × 10^5 J/kg, c_nước = 4200 J/(kg·K), ` +
        `L = 2,3 × 10^6 J/kg.`,

      formatScientific(totalHeat),

      [
        formatScientific(
          meltingHeat +
            heatingWaterHeat,
        ),

        formatScientific(
          vaporizationHeat,
        ),

        formatScientific(
          meltingHeat +
            vaporizationHeat,
        ),
      ],

      `Có ba giai đoạn: ` +
        `Q1 = λm = ${meltingHeat} J; ` +
        `Q2 = mc(100 - 0) = ${heatingWaterHeat} J; ` +
        `Q3 = Lm = ${vaporizationHeat} J. ` +
        `Tổng Q = ${totalHeat} J.`,

      "hard",
    );
  }

  /* =====================================================
     18. SO SÁNH NHIỆT NÓNG CHẢY / HÓA HƠI
  ===================================================== */

  addQuestion(
    "compare-water-lambda-L",

    "heat-phase-change-comparison",

    "Với cùng 1 kg nước ở điều kiện chuyển thể tương ứng, quá trình nào cần nhiều nhiệt lượng hơn: làm tan 1 kg nước đá ở 0°C hay hóa hơi 1 kg nước ở 100°C?",

    "Hóa hơi nước",

    [
      "Làm tan nước đá",
      "Hai quá trình luôn cần bằng nhau",
      "Cả hai không cần nhiệt lượng",
    ],

    "Với nước, L ≈ 2,3 × 10^6 J/kg lớn hơn λ ≈ 3,4 × 10^5 J/kg nên hóa hơi cần nhiều nhiệt lượng hơn.",

    "medium",
  );

  addQuestion(
    "ratio-L-lambda",

    "heat-phase-change-comparison",

    "Cho nhiệt hóa hơi riêng của nước L = 2,3 × 10^6 J/kg và nhiệt nóng chảy riêng của nước đá λ = 3,4 × 10^5 J/kg. Đại lượng nào lớn hơn?",

    "L",

    [
      "λ",
      "Hai đại lượng bằng nhau",
      "Không thể so sánh vì khác đơn vị",
    ],

    "Cả L và λ đều có đơn vị J/kg. Với nước, L lớn hơn λ.",

    "easy",
  );

  /* =====================================================
     19. TỈ LỆ THEO KHỐI LƯỢNG
  ===================================================== */

  addQuestion(
    "melting-mass-double",

    "heat-phase-change-ratio",

    "Hai khối nước đá đều ở 0°C và cùng loại. Nếu khối lượng khối thứ hai gấp đôi khối thứ nhất thì nhiệt lượng cần để làm nóng chảy hoàn toàn khối thứ hai bằng bao nhiêu lần khối thứ nhất?",

    "Gấp 2 lần",

    [
      "Gấp 4 lần",
      "Bằng nhau",
      "Bằng một nửa",
    ],

    "Q = λm nên với cùng λ, nhiệt lượng nóng chảy tỉ lệ thuận với khối lượng.",

    "easy",
  );

  addQuestion(
    "vapor-mass-triple",

    "heat-phase-change-ratio",

    "Cùng một chất lỏng đang ở nhiệt độ sôi. Nếu khối lượng tăng gấp 3 lần thì nhiệt lượng cần để hóa hơi hoàn toàn thay đổi thế nào?",

    "Tăng gấp 3 lần",

    [
      "Tăng gấp 9 lần",
      "Giảm 3 lần",
      "Không đổi",
    ],

    "Q = Lm nên khi L không đổi, Q tỉ lệ thuận với m.",

    "easy",
  );

  /* =====================================================
     20. SUY LUẬN VỀ NHIỆT ẨN
  ===================================================== */

  addQuestion(
    "latent-heat-temperature",

    "heat-phase-change-reasoning",

    "Một chất đang nóng chảy ở nhiệt độ nóng chảy. Chất vẫn thu nhiệt nhưng nhiệt độ không tăng. Năng lượng thu vào chủ yếu được dùng để làm gì?",

    "Thực hiện quá trình chuyển từ thể rắn sang thể lỏng",

    [
      "Làm khối lượng của chất biến mất",
      "Làm nhiệt độ tăng vô hạn",
      "Làm chất ngừng chuyển động hoàn toàn",
    ],

    "Nhiệt lượng trong giai đoạn chuyển thể được dùng để thay đổi trạng thái của chất thay vì làm tăng nhiệt độ.",

    "medium",
  );

  addQuestion(
    "boiling-energy-use",

    "heat-phase-change-reasoning",

    "Nước đang sôi ở 100°C dưới áp suất khí quyển. Tiếp tục cung cấp nhiệt nhưng nhiệt độ gần như không tăng. Năng lượng cung cấp chủ yếu dùng để làm gì?",

    "Hóa hơi nước",

    [
      "Làm nước đông đặc",
      "Làm nhiệt độ giảm xuống 0°C",
      "Làm nước biến thành chất rắn",
    ],

    "Trong quá trình sôi, nhiệt lượng cung cấp chủ yếu dùng để chuyển nước từ thể lỏng sang thể hơi.",

    "medium",
  );

  /* =====================================================
     21. BAY HƠI VÀ SÔI
  ===================================================== */

  addQuestion(
    "evaporation-surface",

    "heat-evaporation-theory",

    "Sự bay hơi của chất lỏng xảy ra chủ yếu ở đâu?",

    "Trên mặt thoáng của chất lỏng",

    [
      "Chỉ ở đáy bình",
      "Chỉ ở tâm chất lỏng",
      "Chỉ khi nhiệt độ bằng 0°C",
    ],

    "Bay hơi là quá trình hóa hơi xảy ra trên mặt thoáng của chất lỏng.",

    "easy",
  );

  addQuestion(
    "boiling-throughout",

    "heat-boiling-theory",

    "Khi chất lỏng sôi, sự hóa hơi xảy ra chủ yếu như thế nào?",

    "Cả trong lòng và trên mặt thoáng của chất lỏng",

    [
      "Chỉ ở đáy bình",
      "Chỉ trên mặt thoáng",
      "Không có sự hóa hơi",
    ],

    "Khi sôi, các bọt hơi hình thành trong lòng chất lỏng đồng thời sự hóa hơi vẫn xảy ra trên mặt thoáng.",

    "medium",
  );

  addQuestion(
    "evaporation-any-temperature",

    "heat-evaporation-theory",

    "Chất lỏng có thể bay hơi khi chưa đạt tới nhiệt độ sôi không?",

    "Có",

    [
      "Không",
      "Chỉ khi ở 0°C",
      "Chỉ trong chân không tuyệt đối",
    ],

    "Bay hơi có thể xảy ra ở nhiều nhiệt độ, không cần chất lỏng phải đạt tới nhiệt độ sôi.",

    "easy",
  );

  /* =====================================================
     22. YẾU TỐ ẢNH HƯỞNG TỐC ĐỘ BAY HƠI
  ===================================================== */

  addQuestion(
    "evaporation-temperature-factor",

    "heat-evaporation-factor",

    "Thông thường, khi nhiệt độ của chất lỏng tăng thì tốc độ bay hơi thay đổi thế nào?",

    "Tăng",

    [
      "Giảm",
      "Không đổi trong mọi trường hợp",
      "Bằng 0",
    ],

    "Nhiệt độ cao hơn làm các phân tử chất lỏng có chuyển động nhiệt mạnh hơn, nên bay hơi thường nhanh hơn.",

    "easy",
  );

  addQuestion(
    "evaporation-area-factor",

    "heat-evaporation-factor",

    "Giữ các điều kiện khác như nhau, tăng diện tích mặt thoáng của chất lỏng thường làm tốc độ bay hơi thế nào?",

    "Tăng",

    [
      "Giảm",
      "Không đổi",
      "Dừng hoàn toàn",
    ],

    "Mặt thoáng lớn hơn tạo điều kiện cho nhiều phân tử thoát khỏi chất lỏng hơn.",

    "easy",
  );

  addQuestion(
    "evaporation-wind-factor",

    "heat-evaporation-factor",

    "Gió thổi qua bề mặt chất lỏng thường làm chất lỏng bay hơi như thế nào?",

    "Nhanh hơn",

    [
      "Chậm hơn trong mọi trường hợp",
      "Ngừng bay hơi",
      "Không ảnh hưởng trong mọi trường hợp",
    ],

    "Không khí chuyển động giúp đưa hơi ở gần bề mặt đi nơi khác, làm quá trình bay hơi thường nhanh hơn.",

    "easy",
  );

  /* =====================================================
     23. ỨNG DỤNG THỰC TẾ
  ===================================================== */

  addQuestion(
    "clothes-sun",

    "heat-evaporation-application",

    "Vì sao quần áo thường khô nhanh hơn khi phơi dưới trời nóng?",

    "Nhiệt độ cao làm nước bay hơi nhanh hơn",

    [
      "Nước bị đông đặc nhanh hơn",
      "Nhiệt độ cao làm nước ngừng bay hơi",
      "Khối lượng quần áo tự giảm về 0",
    ],

    "Nhiệt độ cao làm tốc độ bay hơi của nước trong quần áo tăng.",

    "easy",
  );

  addQuestion(
    "clothes-spread",

    "heat-evaporation-application",

    "Vì sao khi phơi quần áo người ta thường trải rộng quần áo thay vì vo thành một cục?",

    "Để tăng diện tích tiếp xúc với không khí và tăng tốc độ bay hơi",

    [
      "Để giảm diện tích bay hơi",
      "Để nước đông đặc nhanh hơn",
      "Để giảm nhiệt độ xuống 0 K",
    ],

    "Trải rộng làm tăng diện tích bề mặt tiếp xúc với không khí nên nước bay hơi nhanh hơn.",

    "easy",
  );

  addQuestion(
    "sweat-cooling",

    "heat-evaporation-application",

    "Vì sao sự bay hơi của mồ hôi có thể làm cơ thể cảm thấy mát hơn?",

    "Mồ hôi thu nhiệt từ cơ thể để bay hơi",

    [
      "Mồ hôi tỏa toàn bộ nhiệt vào cơ thể",
      "Mồ hôi làm nhiệt độ cơ thể tăng vô hạn",
      "Bay hơi không liên quan đến trao đổi năng lượng",
    ],

    "Quá trình bay hơi cần năng lượng. Mồ hôi lấy một phần nhiệt từ da để bay hơi nên giúp làm mát.",

    "medium",
  );

  /* =====================================================
     24. ĐỌC ĐỒ THỊ NHIỆT ĐỘ - THỜI GIAN
  ===================================================== */

  addQuestion(
    "graph-horizontal-phase",

    "heat-phase-change-graph",

    "Trên đồ thị nhiệt độ theo thời gian khi nung một chất tinh khiết, một đoạn nằm ngang trong khi vẫn tiếp tục cung cấp nhiệt có thể biểu thị điều gì?",

    "Chất đang chuyển thể",

    [
      "Chất chắc chắn không nhận nhiệt",
      "Khối lượng chất bằng 0",
      "Nhiệt dung riêng luôn bằng 0",
    ],

    "Trong quá trình chuyển thể ở nhiệt độ xác định, chất vẫn nhận nhiệt nhưng nhiệt độ có thể giữ không đổi.",

    "medium",
  );

  addQuestion(
    "graph-before-melting",

    "heat-phase-change-graph",

    "Trước khi một chất rắn đạt nhiệt độ nóng chảy, nhiệt lượng cung cấp chủ yếu làm gì nếu chưa có chuyển thể?",

    "Làm tăng nhiệt độ của chất rắn",

    [
      "Làm chất hóa hơi ngay",
      "Làm nhiệt độ luôn không đổi",
      "Làm chất mất khối lượng hoàn toàn",
    ],

    "Trước nhiệt độ nóng chảy, nhiệt lượng làm tăng nội năng và thường làm nhiệt độ chất rắn tăng.",

    "easy",
  );

  /* =====================================================
     25. PHÂN BIỆT c, λ, L
  ===================================================== */

  addQuestion(
    "compare-c-lambda",

    "heat-formula-identification",

    "Đại lượng nào dưới đây có đơn vị J/(kg·K)?",

    "Nhiệt dung riêng c",

    [
      "Nhiệt nóng chảy riêng λ",
      "Nhiệt hóa hơi riêng L",
      "Cả λ và L",
    ],

    "Nhiệt dung riêng c có đơn vị J/(kg·K), còn λ và L có đơn vị J/kg.",

    "easy",
  );

  addQuestion(
    "formula-no-temperature-change",

    "heat-formula-identification",

    "Một khối nước đá đã ở đúng 0°C và chỉ được làm nóng chảy hoàn toàn thành nước ở 0°C. Công thức nào cần dùng trực tiếp?",

    "Q = λm",

    [
      "Q = mcΔT",
      "Q = Lm",
      "Q = Pt²",
    ],

    "Không có thay đổi nhiệt độ; đây là quá trình nóng chảy nên dùng Q = λm.",

    "easy",
  );

  addQuestion(
    "formula-boiling-water",

    "heat-formula-identification",

    "Một lượng nước đã ở 100°C và được hóa hơi hoàn toàn ở 100°C. Công thức nào dùng trực tiếp?",

    "Q = Lm",

    [
      "Q = mcΔT",
      "Q = λm",
      "Q = m/L",
    ],

    "Nước đã ở nhiệt độ sôi nên nhiệt lượng cung cấp cho quá trình hóa hơi được tính bằng Q = Lm.",

    "easy",
  );

  /* =====================================================
     26. BÀI SUY LUẬN NHIỀU GIAI ĐOẠN
  ===================================================== */

  addQuestion(
    "stages-ice-to-water",

    "heat-multistage-reasoning",

    "Để biến nước đá ở 0°C thành nước ở 50°C cần xét bao nhiêu giai đoạn nhiệt chính?",

    "2 giai đoạn",

    [
      "1 giai đoạn",
      "3 giai đoạn",
      "4 giai đoạn",
    ],

    "Giai đoạn 1: làm nóng chảy nước đá ở 0°C. Giai đoạn 2: làm nóng nước từ 0°C lên 50°C.",

    "medium",
  );

  addQuestion(
    "stages-water-to-steam",

    "heat-multistage-reasoning",

    "Để biến nước ở 20°C thành hơi nước ở 100°C cần xét bao nhiêu giai đoạn nhiệt chính?",

    "2 giai đoạn",

    [
      "1 giai đoạn",
      "3 giai đoạn",
      "4 giai đoạn",
    ],

    "Giai đoạn 1: đun nước từ 20°C đến 100°C. Giai đoạn 2: hóa hơi nước ở 100°C.",

    "medium",
  );

  addQuestion(
    "stages-ice-to-steam",

    "heat-multistage-reasoning",

    "Để biến nước đá ở 0°C thành hơi nước ở 100°C cần xét bao nhiêu giai đoạn chính?",

    "3 giai đoạn",

    [
      "1 giai đoạn",
      "2 giai đoạn",
      "4 giai đoạn",
    ],

    "Ba giai đoạn là: nóng chảy đá, đun nước từ 0°C đến 100°C và hóa hơi nước.",

    "medium",
  );

  /* =====================================================
     27. CÔNG THỨC TỔNG HỢP
  ===================================================== */

  addQuestion(
    "formula-ice0-waterT",

    "heat-multistage-formula",

    "Công thức tổng nhiệt lượng để biến khối lượng m nước đá ở 0°C thành nước ở nhiệt độ T > 0°C là gì?",

    "Q = mλ + mcT",

    [
      "Q = mcT",
      "Q = mL + mcT",
      "Q = mλ",
    ],

    "Phải cung cấp nhiệt nóng chảy mλ rồi tiếp tục cung cấp nhiệt mcT để làm nước nóng từ 0°C lên T.",

    "hard",
  );

  addQuestion(
    "formula-waterT-steam",

    "heat-multistage-formula",

    "Công thức tổng nhiệt lượng để biến m kg nước ở nhiệt độ T < 100°C thành hơi nước ở 100°C là gì?",

    "Q = mc(100 - T) + mL",

    [
      "Q = mcT + mλ",
      "Q = mL",
      "Q = mc(100 + T)",
    ],

    "Đầu tiên đun nước từ T đến 100°C, sau đó hóa hơi ở 100°C.",

    "hard",
  );

  addQuestion(
    "formula-ice0-steam100",

    "heat-multistage-formula",

    "Công thức tổng nhiệt lượng để biến m kg nước đá ở 0°C thành hơi nước ở 100°C là gì?",

    "Q = mλ + mc·100 + mL",

    [
      "Q = mc·100",
      "Q = mλ + mL",
      "Q = mc·100 + mL",
    ],

    "Phải cộng nhiệt nóng chảy, nhiệt làm nóng nước từ 0°C đến 100°C và nhiệt hóa hơi.",

    "hard",
  );

  return questions;
}
/* =========================================================
   NHIỆT HỌC - BLOCK 5
   NỘI NĂNG - NGUYÊN LÝ I NHIỆT ĐỘNG LỰC HỌC

   Quy ước dùng trong block này:

   ΔU = A + Q

   Q > 0: hệ nhận nhiệt
   Q < 0: hệ tỏa nhiệt

   A > 0: hệ nhận công
   A < 0: hệ thực hiện công

========================================================= */

function generateHeatBlock5Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-heat-b5-${id}`,
        topic: "heat",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. KHÁI NIỆM NỘI NĂNG
  ===================================================== */

  addQuestion(
    "internal-energy-definition",
    "heat-internal-energy-theory",

    "Nội năng của một vật liên quan chủ yếu đến năng lượng nào của các phân tử cấu tạo nên vật?",

    "Động năng chuyển động nhiệt và thế năng tương tác giữa các phân tử",

    [
      "Chỉ động năng chuyển động của cả vật",
      "Chỉ thế năng trọng trường của vật",
      "Chỉ năng lượng điện của vật",
    ],

    "Nội năng gồm động năng do chuyển động nhiệt của các phân tử và thế năng tương tác giữa chúng.",

    "easy",
  );

  addQuestion(
    "internal-energy-symbol",
    "heat-internal-energy-theory",

    "Đại lượng nào thường được dùng để ký hiệu nội năng?",

    "U",

    [
      "Q",
      "A",
      "P",
    ],

    "Trong nhiệt động lực học, nội năng thường được ký hiệu là U.",

    "easy",
  );

  addQuestion(
    "internal-energy-change-symbol",
    "heat-internal-energy-theory",

    "Độ biến thiên nội năng thường được ký hiệu như thế nào?",

    "ΔU",

    [
      "ΔQ",
      "ΔA",
      "ΔP",
    ],

    "Độ biến thiên nội năng được ký hiệu là ΔU.",

    "easy",
  );

  addQuestion(
    "internal-energy-unit",
    "heat-internal-energy-unit",

    "Đơn vị SI của nội năng là gì?",

    "Joule (J)",

    [
      "Watt (W)",
      "Pascal (Pa)",
      "Newton (N)",
    ],

    "Nội năng là một dạng năng lượng nên đơn vị SI là joule (J).",

    "easy",
  );

  /* =====================================================
     2. THAY ĐỔI NỘI NĂNG
  ===================================================== */

  addQuestion(
    "internal-energy-methods",
    "heat-internal-energy-change",

    "Có hai cách cơ bản nào làm thay đổi nội năng của một vật?",

    "Thực hiện công và truyền nhiệt",

    [
      "Phản xạ và khúc xạ",
      "Nóng chảy và đông đặc",
      "Nhiễm điện và phóng điện",
    ],

    "Nội năng có thể thay đổi bằng thực hiện công hoặc truyền nhiệt.",

    "easy",
  );

  addQuestion(
    "rub-hands",
    "heat-work-internal-energy",

    "Khi xoa hai bàn tay vào nhau, tay nóng lên. Nội năng của tay tăng chủ yếu do cách nào?",

    "Thực hiện công",

    [
      "Khúc xạ ánh sáng",
      "Ngưng tụ",
      "Nhiễm điện",
    ],

    "Công của lực ma sát làm nội năng của hai bàn tay tăng.",

    "easy",
  );

  addQuestion(
    "heat-water",
    "heat-transfer-internal-energy",

    "Đặt một cốc nước lạnh vào môi trường nóng làm nước nóng dần lên. Nội năng của nước tăng chủ yếu do cách nào?",

    "Truyền nhiệt",

    [
      "Phản xạ",
      "Thực hiện công cơ học bắt buộc",
      "Nhiễm điện",
    ],

    "Nhiệt truyền từ môi trường nóng sang nước lạnh làm nội năng của nước tăng.",

    "easy",
  );

  addQuestion(
    "hammer-metal",
    "heat-work-internal-energy",

    "Dùng búa đập nhiều lần vào một miếng kim loại khiến miếng kim loại nóng lên. Nội năng tăng chủ yếu do đâu?",

    "Có công được thực hiện lên miếng kim loại",

    [
      "Kim loại tự sinh ra năng lượng vô hạn",
      "Kim loại không thay đổi nội năng",
      "Ánh sáng bị phản xạ hoàn toàn",
    ],

    "Công cơ học tác dụng lên miếng kim loại có thể làm tăng nội năng của nó.",

    "easy",
  );

  /* =====================================================
     3. TRUYỀN NHIỆT
  ===================================================== */

  addQuestion(
    "heat-transfer-direction",
    "heat-transfer-theory",

    "Khi hai vật có nhiệt độ khác nhau tiếp xúc và chỉ trao đổi nhiệt với nhau, nhiệt tự truyền theo chiều nào?",

    "Từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn",

    [
      "Từ vật lạnh sang vật nóng trong mọi trường hợp",
      "Không có sự truyền nhiệt",
      "Luôn truyền từ vật nhẹ sang vật nặng",
    ],

    "Nhiệt tự truyền từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn.",

    "easy",
  );

  addQuestion(
    "thermal-equilibrium",
    "heat-transfer-theory",

    "Khi hai vật tiếp xúc đạt trạng thái cân bằng nhiệt thì đại lượng nào của chúng bằng nhau?",

    "Nhiệt độ",

    [
      "Khối lượng",
      "Thể tích",
      "Nhiệt dung riêng",
    ],

    "Ở trạng thái cân bằng nhiệt, hai vật có cùng nhiệt độ.",

    "easy",
  );

  addQuestion(
    "hot-object-loses-energy",
    "heat-transfer-theory",

    "Một vật nóng truyền nhiệt cho một vật lạnh. Nếu không có tác động khác, nội năng của vật nóng thường thay đổi thế nào?",

    "Giảm",

    [
      "Tăng",
      "Luôn không đổi",
      "Tăng vô hạn",
    ],

    "Vật nóng tỏa nhiệt nên nội năng của nó thường giảm.",

    "easy",
  );

  addQuestion(
    "cold-object-gains-energy",
    "heat-transfer-theory",

    "Một vật lạnh nhận nhiệt từ một vật nóng. Nếu không có tác động khác, nội năng của vật lạnh thường thay đổi thế nào?",

    "Tăng",

    [
      "Giảm",
      "Luôn bằng 0",
      "Không thể thay đổi",
    ],

    "Vật lạnh nhận năng lượng dưới dạng nhiệt nên nội năng thường tăng.",

    "easy",
  );

  /* =====================================================
     4. NGUYÊN LÝ I NHIỆT ĐỘNG LỰC HỌC
  ===================================================== */

  addQuestion(
    "first-law-formula",
    "heat-first-law-formula",

    "Theo quy ước ΔU = A + Q, công thức nào biểu diễn nguyên lý I nhiệt động lực học?",

    "ΔU = A + Q",

    [
      "ΔU = A - Q",
      "ΔU = AQ",
      "ΔU = A/Q",
    ],

    "Theo quy ước đang sử dụng, độ biến thiên nội năng bằng tổng công hệ nhận được và nhiệt lượng hệ nhận được.",

    "easy",
  );

  addQuestion(
    "first-law-meaning",
    "heat-first-law-theory",

    "Trong công thức ΔU = A + Q, ΔU biểu thị đại lượng nào?",

    "Độ biến thiên nội năng",

    [
      "Nhiệt lượng",
      "Công suất",
      "Áp suất",
    ],

    "ΔU là độ biến thiên nội năng của hệ.",

    "easy",
  );

  addQuestion(
    "first-law-Q",
    "heat-first-law-theory",

    "Trong công thức ΔU = A + Q, Q biểu thị đại lượng nào?",

    "Nhiệt lượng trao đổi với hệ",

    [
      "Công suất",
      "Áp suất",
      "Khối lượng",
    ],

    "Q biểu thị nhiệt lượng trao đổi giữa hệ và môi trường.",

    "easy",
  );

  addQuestion(
    "first-law-A",
    "heat-first-law-theory",

    "Trong công thức ΔU = A + Q theo quy ước của block này, A biểu thị gì?",

    "Công mà hệ nhận được",

    [
      "Nhiệt lượng hệ nhận",
      "Áp suất của hệ",
      "Nhiệt độ tuyệt đối",
    ],

    "Theo quy ước ΔU = A + Q, A là công mà ngoại lực thực hiện lên hệ.",

    "easy",
  );

  /* =====================================================
     5. QUY ƯỚC DẤU CỦA Q
  ===================================================== */

  addQuestion(
    "Q-positive",
    "heat-first-law-sign",

    "Theo quy ước của công thức ΔU = A + Q, khi hệ nhận nhiệt thì Q có dấu gì?",

    "Q > 0",

    [
      "Q < 0",
      "Q = 0 trong mọi trường hợp",
      "Q luôn âm vô hạn",
    ],

    "Hệ nhận nhiệt thì Q được lấy giá trị dương.",

    "easy",
  );

  addQuestion(
    "Q-negative",
    "heat-first-law-sign",

    "Theo quy ước của công thức ΔU = A + Q, khi hệ tỏa nhiệt thì Q có dấu gì?",

    "Q < 0",

    [
      "Q > 0",
      "Q luôn bằng 0",
      "Q luôn bằng A",
    ],

    "Khi hệ tỏa nhiệt, năng lượng truyền từ hệ ra môi trường nên Q < 0.",

    "easy",
  );

  /* =====================================================
     6. QUY ƯỚC DẤU CỦA A
  ===================================================== */

  addQuestion(
    "A-positive",
    "heat-first-law-sign",

    "Theo quy ước ΔU = A + Q, khi ngoại lực thực hiện công lên hệ thì A có dấu gì?",

    "A > 0",

    [
      "A < 0",
      "A luôn bằng 0",
      "A luôn bằng Q",
    ],

    "Khi hệ nhận công từ môi trường thì A > 0.",

    "easy",
  );

  addQuestion(
    "A-negative",
    "heat-first-law-sign",

    "Theo quy ước ΔU = A + Q, khi hệ thực hiện công ra bên ngoài thì A có dấu gì?",

    "A < 0",

    [
      "A > 0",
      "A luôn bằng 0",
      "A luôn dương vô hạn",
    ],

    "Khi hệ thực hiện công ra môi trường, hệ mất năng lượng nên A < 0 theo quy ước này.",

    "easy",
  );

  /* =====================================================
     7. Ý NGHĨA DẤU CỦA ΔU
  ===================================================== */

  addQuestion(
    "deltaU-positive",
    "heat-internal-energy-sign",

    "Nếu ΔU > 0 thì nội năng của hệ thay đổi thế nào?",

    "Tăng",

    [
      "Giảm",
      "Không đổi",
      "Luôn bằng 0",
    ],

    "ΔU > 0 nghĩa là nội năng sau lớn hơn nội năng ban đầu.",

    "easy",
  );

  addQuestion(
    "deltaU-negative",
    "heat-internal-energy-sign",

    "Nếu ΔU < 0 thì nội năng của hệ thay đổi thế nào?",

    "Giảm",

    [
      "Tăng",
      "Không đổi",
      "Tăng gấp đôi",
    ],

    "ΔU < 0 nghĩa là nội năng của hệ giảm.",

    "easy",
  );

  addQuestion(
    "deltaU-zero",
    "heat-internal-energy-sign",

    "Nếu ΔU = 0 thì điều nào đúng?",

    "Nội năng của hệ không đổi",

    [
      "Nội năng chắc chắn bằng 0",
      "Hệ không thể trao đổi nhiệt",
      "Hệ không thể thực hiện công",
    ],

    "ΔU = 0 chỉ có nghĩa nội năng cuối bằng nội năng đầu; hệ vẫn có thể trao đổi nhiệt và công.",

    "medium",
  );

  /* =====================================================
     8. TÍNH ΔU = A + Q
  ===================================================== */

  const deltaUCases = [
    [100, 200],
    [200, 300],
    [500, 100],
    [1000, 500],
    [2000, 1000],
    [3000, 2000],
    [5000, 3000],
  ];

  for (const [A, Q] of deltaUCases) {
    const deltaU = A + Q;

    addQuestion(
      `calculate-deltau-${A}-${Q}`,
      "heat-first-law-calculation",

      `Một hệ nhận công ${A} J và nhận nhiệt lượng ${Q} J. ` +
        `Theo ΔU = A + Q, độ biến thiên nội năng của hệ bằng bao nhiêu?`,

      `${deltaU} J`,

      [
        `${Math.abs(Q - A)} J`,
        `${A * 2 + Q} J`,
        `${A + Q * 2} J`,
      ],

      `ΔU = A + Q = ${A} + ${Q} = ${deltaU} J.`,

      "medium",
    );
  }

  /* =====================================================
     9. HỆ NHẬN NHIỆT VÀ THỰC HIỆN CÔNG
  ===================================================== */

  const receiveHeatDoWorkCases = [
    [500, 100],
    [800, 200],
    [1000, 400],
    [1500, 500],
    [2000, 800],
    [3000, 1000],
  ];

  for (
    const [heatReceived, workDone]
    of receiveHeatDoWorkCases
  ) {
    // Hệ thực hiện công -> A < 0
    const A = -workDone;
    const Q = heatReceived;
    const deltaU = A + Q;

    addQuestion(
      `receive-heat-do-work-${heatReceived}-${workDone}`,
      "heat-first-law-calculation",

      `Một hệ nhận nhiệt lượng ${heatReceived} J và thực hiện công ` +
        `${workDone} J ra môi trường. Theo quy ước ΔU = A + Q, ` +
        `độ biến thiên nội năng của hệ bằng bao nhiêu?`,

      `${deltaU} J`,

      [
        `${heatReceived + workDone} J`,
        `${workDone - heatReceived} J`,
        `${heatReceived * 2} J`,
      ],

      `Hệ nhận nhiệt nên Q = +${heatReceived} J. ` +
        `Hệ thực hiện công nên A = -${workDone} J. ` +
        `ΔU = A + Q = -${workDone} + ${heatReceived} = ${deltaU} J.`,

      "medium",
    );
  }

  /* =====================================================
     10. HỆ TỎA NHIỆT VÀ NHẬN CÔNG
  ===================================================== */

  const loseHeatReceiveWorkCases = [
    [500, 200],
    [800, 300],
    [1000, 400],
    [1500, 600],
    [2000, 500],
  ];

  for (
    const [workReceived, heatReleased]
    of loseHeatReceiveWorkCases
  ) {
    const A = workReceived;
    const Q = -heatReleased;
    const deltaU = A + Q;

    addQuestion(
      `receive-work-release-heat-${workReceived}-${heatReleased}`,
      "heat-first-law-calculation",

      `Một hệ nhận công ${workReceived} J đồng thời tỏa ra môi trường ` +
        `${heatReleased} J nhiệt lượng. Độ biến thiên nội năng của hệ là bao nhiêu?`,

      `${deltaU} J`,

      [
        `${workReceived + heatReleased} J`,
        `${-(workReceived + heatReleased)} J`,
        `${heatReleased - workReceived} J`,
      ],

      `A = +${workReceived} J vì hệ nhận công. ` +
        `Q = -${heatReleased} J vì hệ tỏa nhiệt. ` +
        `ΔU = ${workReceived} - ${heatReleased} = ${deltaU} J.`,

      "medium",
    );
  }

  /* =====================================================
     11. HỆ VỪA TỎA NHIỆT VỪA THỰC HIỆN CÔNG
  ===================================================== */

  const releaseAndWorkCases = [
    [200, 100],
    [500, 200],
    [800, 300],
    [1000, 500],
  ];

  for (
    const [heatReleased, workDone]
    of releaseAndWorkCases
  ) {
    const Q = -heatReleased;
    const A = -workDone;
    const deltaU = A + Q;

    addQuestion(
      `release-and-work-${heatReleased}-${workDone}`,
      "heat-first-law-calculation",

      `Một hệ tỏa ${heatReleased} J nhiệt lượng đồng thời thực hiện ` +
        `công ${workDone} J ra môi trường. Độ biến thiên nội năng bằng bao nhiêu?`,

      `${deltaU} J`,

      [
        `${heatReleased + workDone} J`,
        `${heatReleased - workDone} J`,
        `${workDone - heatReleased} J`,
      ],

      `Q = -${heatReleased} J và A = -${workDone} J. ` +
        `ΔU = A + Q = -${workDone} - ${heatReleased} = ${deltaU} J.`,

      "hard",
    );
  }

  /* =====================================================
     12. TÌM Q TỪ ΔU = A + Q

     Q = ΔU - A
  ===================================================== */

  const findQCases = [
    [500, 100],
    [800, 200],
    [1000, 300],
    [1500, 500],
    [2000, 800],
  ];

  for (
    const [deltaU, A]
    of findQCases
  ) {
    const Q = deltaU - A;

    addQuestion(
      `find-q-${deltaU}-${A}`,
      "heat-first-law-find-heat",

      `Nội năng của một hệ tăng ${deltaU} J và hệ nhận công ${A} J. ` +
        `Theo ΔU = A + Q, nhiệt lượng hệ nhận được bằng bao nhiêu?`,

      `${Q} J`,

      [
        `${deltaU + A} J`,
        `${A} J`,
        `${deltaU} J`,
      ],

      `Q = ΔU - A = ${deltaU} - ${A} = ${Q} J.`,

      "medium",
    );
  }

  /* =====================================================
     13. TÌM A TỪ ΔU = A + Q

     A = ΔU - Q
  ===================================================== */

  const findACases = [
    [500, 200],
    [800, 300],
    [1000, 400],
    [1500, 500],
    [2000, 800],
  ];

  for (
    const [deltaU, Q]
    of findACases
  ) {
    const A = deltaU - Q;

    addQuestion(
      `find-a-${deltaU}-${Q}`,
      "heat-first-law-find-work",

      `Một hệ nhận nhiệt lượng ${Q} J và nội năng tăng ${deltaU} J. ` +
        `Công mà hệ nhận được bằng bao nhiêu?`,

      `${A} J`,

      [
        `${deltaU + Q} J`,
        `${Q - deltaU} J`,
        `${deltaU} J`,
      ],

      `A = ΔU - Q = ${deltaU} - ${Q} = ${A} J.`,

      "medium",
    );
  }

  /* =====================================================
     14. TRƯỜNG HỢP KHÔNG THỰC HIỆN CÔNG
  ===================================================== */

  addQuestion(
    "no-work-formula",
    "heat-first-law-special-case",

    "Nếu hệ không nhận công và cũng không thực hiện công, A = 0. Khi đó nguyên lý I trở thành công thức nào?",

    "ΔU = Q",

    [
      "ΔU = A",
      "ΔU = -Q",
      "ΔU = 0 trong mọi trường hợp",
    ],

    "Khi A = 0 thì ΔU = A + Q = Q.",

    "easy",
  );

  addQuestion(
    "no-work-receive-heat",
    "heat-first-law-special-case",

    "Một hệ không thực hiện công và nhận 500 J nhiệt lượng. Nội năng của hệ thay đổi thế nào?",

    "Tăng 500 J",

    [
      "Giảm 500 J",
      "Không đổi",
      "Tăng 1000 J",
    ],

    "A = 0, Q = +500 J nên ΔU = 500 J.",

    "easy",
  );

  addQuestion(
    "no-work-release-heat",
    "heat-first-law-special-case",

    "Một hệ không thực hiện công và tỏa 800 J nhiệt lượng. Nội năng của hệ thay đổi thế nào?",

    "Giảm 800 J",

    [
      "Tăng 800 J",
      "Không đổi",
      "Giảm 400 J",
    ],

    "A = 0 và Q = -800 J nên ΔU = -800 J.",

    "easy",
  );

  /* =====================================================
     15. TRƯỜNG HỢP KHÔNG TRAO ĐỔI NHIỆT
  ===================================================== */

  addQuestion(
    "no-heat-formula",
    "heat-first-law-special-case",

    "Nếu hệ không trao đổi nhiệt với môi trường, Q = 0. Theo ΔU = A + Q ta có gì?",

    "ΔU = A",

    [
      "ΔU = Q",
      "ΔU = -A trong mọi trường hợp",
      "ΔU luôn bằng 0",
    ],

    "Khi Q = 0 thì ΔU = A.",

    "easy",
  );

  addQuestion(
    "adiabatic-compression-simple",
    "heat-first-law-special-case",

    "Một lượng khí không trao đổi nhiệt với môi trường và nhận công 400 J. Nội năng của khí thay đổi thế nào?",

    "Tăng 400 J",

    [
      "Giảm 400 J",
      "Không đổi",
      "Tăng 800 J",
    ],

    "Q = 0, A = +400 J nên ΔU = 400 J.",

    "medium",
  );

  addQuestion(
    "adiabatic-expansion-simple",
    "heat-first-law-special-case",

    "Một lượng khí không trao đổi nhiệt với môi trường và thực hiện công 300 J. Nội năng của khí thay đổi thế nào?",

    "Giảm 300 J",

    [
      "Tăng 300 J",
      "Không đổi",
      "Tăng 600 J",
    ],

    "Khí thực hiện công nên A = -300 J. Q = 0 nên ΔU = -300 J.",

    "medium",
  );

  /* =====================================================
     16. ΔU = 0
  ===================================================== */

  addQuestion(
    "constant-internal-energy",
    "heat-first-law-equilibrium",

    "Nếu nội năng của hệ không đổi thì theo ΔU = A + Q ta có quan hệ nào?",

    "A + Q = 0",

    [
      "A = Q trong mọi trường hợp",
      "A + Q = 1",
      "A và Q đều bắt buộc bằng 0",
    ],

    "Nội năng không đổi nghĩa là ΔU = 0, do đó A + Q = 0.",

    "medium",
  );

  addQuestion(
    "receive-heat-equal-work",
    "heat-first-law-equilibrium",

    "Một hệ nhận 500 J nhiệt lượng và nội năng không đổi. Hệ phải thực hiện công ra môi trường có độ lớn bao nhiêu?",

    "500 J",

    [
      "250 J",
      "1000 J",
      "0 J",
    ],

    "ΔU = 0. Q = +500 J nên A = -500 J, tức hệ thực hiện công có độ lớn 500 J.",

    "medium",
  );

  /* =====================================================
     17. NÉN KHÍ
  ===================================================== */

  addQuestion(
    "gas-compression",
    "heat-gas-compression",

    "Khi dùng pittông nén một lượng khí, ngoại lực đang làm gì đối với khí?",

    "Thực hiện công lên khí",

    [
      "Khí chắc chắn không nhận công",
      "Làm nội năng khí luôn bằng 0",
      "Làm khối lượng khí biến mất",
    ],

    "Khi nén khí, ngoại lực thực hiện công lên khí.",

    "easy",
  );

  addQuestion(
    "gas-compression-sign",
    "heat-gas-compression",

    "Theo quy ước ΔU = A + Q, khi khí bị nén và nhận công thì dấu của A là gì?",

    "A > 0",

    [
      "A < 0",
      "A = 0 bắt buộc",
      "Không xác định được trong mọi trường hợp",
    ],

    "Khí bị nén nghĩa là môi trường thực hiện công lên khí, nên khí nhận công và A > 0.",

    "easy",
  );

  addQuestion(
    "pump-heats",
    "heat-gas-compression",

    "Khi bơm xe đạp nhanh, thân bơm có thể nóng lên. Một nguyên nhân quan trọng là gì?",

    "Công thực hiện khi nén khí làm nội năng tăng",

    [
      "Khí bị nén làm nội năng luôn giảm",
      "Không có công nào được thực hiện",
      "Nhiệt độ không liên quan đến nội năng",
    ],

    "Khi nén khí, công được thực hiện lên khí có thể làm nội năng và nhiệt độ của khí tăng.",

    "medium",
  );

  /* =====================================================
     18. KHÍ GIÃN NỞ
  ===================================================== */

  addQuestion(
    "gas-expansion",
    "heat-gas-expansion",

    "Khi một lượng khí giãn nở đẩy pittông ra ngoài, khí đang làm gì?",

    "Thực hiện công lên pittông",

    [
      "Chỉ nhận công từ pittông",
      "Không có trao đổi năng lượng",
      "Nội năng bắt buộc tăng",
    ],

    "Khí giãn nở có thể tác dụng lực làm pittông dịch chuyển, tức khí thực hiện công.",

    "easy",
  );

  addQuestion(
    "gas-expansion-sign",
    "heat-gas-expansion",

    "Theo quy ước ΔU = A + Q, khi khí giãn nở và thực hiện công ra môi trường thì A có dấu gì?",

    "A < 0",

    [
      "A > 0",
      "A luôn bằng 0",
      "A luôn bằng Q",
    ],

    "Khi hệ thực hiện công ra ngoài, A < 0 theo quy ước đang sử dụng.",

    "easy",
  );

  addQuestion(
    "expansion-no-heat",
    "heat-gas-expansion",

    "Một lượng khí giãn nở thực hiện công nhưng không nhận nhiệt từ môi trường. Nội năng của khí có xu hướng thế nào?",

    "Giảm",

    [
      "Tăng",
      "Luôn không đổi",
      "Tăng vô hạn",
    ],

    "Q = 0 và khí thực hiện công nên A < 0. Vì vậy ΔU < 0.",

    "medium",
  );

  /* =====================================================
     19. NHẬN DIỆN QUÁ TRÌNH
  ===================================================== */

  addQuestion(
    "identify-work",
    "heat-process-identification",

    "Trường hợp nào dưới đây làm thay đổi nội năng chủ yếu bằng thực hiện công?",

    "Nén khí trong xi lanh",

    [
      "Đặt cốc nước cạnh bếp nóng",
      "Phơi nước dưới ánh nắng",
      "Đặt thìa kim loại vào nước nóng",
    ],

    "Nén khí là quá trình ngoại lực thực hiện công lên khí.",

    "easy",
  );

  addQuestion(
    "identify-heat-transfer",
    "heat-process-identification",

    "Trường hợp nào dưới đây làm thay đổi nội năng chủ yếu bằng truyền nhiệt?",

    "Đun nóng một nồi nước trên bếp",

    [
      "Nén khí bằng pittông",
      "Xoa hai bàn tay",
      "Dùng búa đập vào kim loại",
    ],

    "Khi đun nước, năng lượng được truyền từ nguồn nóng sang nước dưới dạng nhiệt.",

    "easy",
  );

  /* =====================================================
     20. SUY LUẬN DẤU
  ===================================================== */

  addQuestion(
    "sign-receive-both",
    "heat-first-law-sign-reasoning",

    "Một hệ vừa nhận nhiệt vừa nhận công. Theo quy ước ΔU = A + Q, dấu của A và Q là gì?",

    "A > 0 và Q > 0",

    [
      "A < 0 và Q < 0",
      "A > 0 và Q < 0",
      "A < 0 và Q > 0",
    ],

    "Nhận công thì A > 0 và nhận nhiệt thì Q > 0.",

    "easy",
  );

  addQuestion(
    "sign-release-and-work",
    "heat-first-law-sign-reasoning",

    "Một hệ vừa tỏa nhiệt vừa thực hiện công ra môi trường. Theo quy ước ΔU = A + Q, dấu của A và Q là gì?",

    "A < 0 và Q < 0",

    [
      "A > 0 và Q > 0",
      "A > 0 và Q < 0",
      "A < 0 và Q > 0",
    ],

    "Hệ thực hiện công nên A < 0; hệ tỏa nhiệt nên Q < 0.",

    "easy",
  );

  addQuestion(
    "sign-work-receive-heat-release",
    "heat-first-law-sign-reasoning",

    "Một hệ nhận công nhưng đồng thời tỏa nhiệt. Theo quy ước ΔU = A + Q, dấu của A và Q là gì?",

    "A > 0 và Q < 0",

    [
      "A < 0 và Q > 0",
      "A > 0 và Q > 0",
      "A < 0 và Q < 0",
    ],

    "Nhận công tương ứng A > 0, còn tỏa nhiệt tương ứng Q < 0.",

    "easy",
  );

  addQuestion(
    "sign-work-out-heat-in",
    "heat-first-law-sign-reasoning",

    "Một hệ thực hiện công ra môi trường nhưng đồng thời nhận nhiệt. Dấu của A và Q là gì?",

    "A < 0 và Q > 0",

    [
      "A > 0 và Q < 0",
      "A > 0 và Q > 0",
      "A < 0 và Q < 0",
    ],

    "Hệ thực hiện công nên A < 0; hệ nhận nhiệt nên Q > 0.",

    "easy",
  );

  /* =====================================================
     21. BÀI TOÁN DẤU ÂM
  ===================================================== */

  addQuestion(
    "negative-deltau-1",
    "heat-first-law-calculation",

    "Một hệ nhận 300 J nhiệt lượng nhưng thực hiện công 500 J ra môi trường. Độ biến thiên nội năng bằng bao nhiêu?",

    "-200 J",

    [
      "800 J",
      "200 J",
      "-800 J",
    ],

    "Q = +300 J, A = -500 J. ΔU = A + Q = -500 + 300 = -200 J.",

    "medium",
  );

  addQuestion(
    "negative-deltau-2",
    "heat-first-law-calculation",

    "Một hệ nhận công 400 J nhưng tỏa 700 J nhiệt lượng. Độ biến thiên nội năng bằng bao nhiêu?",

    "-300 J",

    [
      "1100 J",
      "300 J",
      "-1100 J",
    ],

    "A = +400 J, Q = -700 J nên ΔU = 400 - 700 = -300 J.",

    "medium",
  );

  /* =====================================================
     22. BÀI TOÁN ΔU = 0
  ===================================================== */

  addQuestion(
    "zero-deltau-1",
    "heat-first-law-calculation",

    "Một hệ nhận 1000 J nhiệt lượng và thực hiện công 1000 J ra môi trường. Độ biến thiên nội năng bằng bao nhiêu?",

    "0 J",

    [
      "1000 J",
      "2000 J",
      "-2000 J",
    ],

    "Q = +1000 J, A = -1000 J nên ΔU = 0 J.",

    "medium",
  );

  addQuestion(
    "zero-deltau-2",
    "heat-first-law-calculation",

    "Một hệ nhận công 600 J và tỏa 600 J nhiệt lượng. Độ biến thiên nội năng bằng bao nhiêu?",

    "0 J",

    [
      "600 J",
      "1200 J",
      "-1200 J",
    ],

    "A = +600 J, Q = -600 J nên ΔU = 0.",

    "medium",
  );

  /* =====================================================
     23. BÀI TOÁN KHÓ - TÌM CÔNG HỆ THỰC HIỆN
  ===================================================== */

  const findWorkDoneCases = [
    [1000, 600],
    [1500, 900],
    [2000, 1200],
    [3000, 1800],
  ];

  for (
    const [heatReceived, deltaU]
    of findWorkDoneCases
  ) {
    const workDone =
      heatReceived - deltaU;

    addQuestion(
      `find-work-done-${heatReceived}-${deltaU}`,
      "heat-first-law-find-work",

      `Một hệ nhận ${heatReceived} J nhiệt lượng. Nội năng của hệ chỉ tăng ` +
        `${deltaU} J. Phần năng lượng còn lại được hệ dùng để thực hiện công. ` +
        `Độ lớn công hệ thực hiện là bao nhiêu?`,

      `${workDone} J`,

      [
        `${heatReceived + deltaU} J`,
        `${deltaU} J`,
        `${heatReceived} J`,
      ],

      `Q = +${heatReceived} J. Vì hệ thực hiện công nên A âm. ` +
        `ΔU = Q - A_out. Do đó A_out = Q - ΔU = ` +
        `${heatReceived} - ${deltaU} = ${workDone} J.`,

      "hard",
    );
  }

  /* =====================================================
     24. BÀI TOÁN KHÓ - TÌM NHIỆT TỎA
  ===================================================== */

  const findHeatReleasedCases = [
    [1000, 600],
    [1500, 800],
    [2000, 1200],
    [3000, 2000],
  ];

  for (
    const [workReceived, deltaU]
    of findHeatReleasedCases
  ) {
    const heatReleased =
      workReceived - deltaU;

    addQuestion(
      `find-heat-released-${workReceived}-${deltaU}`,
      "heat-first-law-find-heat",

      `Một hệ nhận công ${workReceived} J nhưng nội năng chỉ tăng ` +
        `${deltaU} J. Phần năng lượng còn lại được tỏa ra dưới dạng nhiệt. ` +
        `Độ lớn nhiệt lượng hệ tỏa ra là bao nhiêu?`,

      `${heatReleased} J`,

      [
        `${workReceived + deltaU} J`,
        `${workReceived} J`,
        `${deltaU} J`,
      ],

      `A = +${workReceived} J. Hệ tỏa nhiệt nên Q âm. ` +
        `ΔU = A - Q_out. Vì vậy Q_out = A - ΔU = ` +
        `${workReceived} - ${deltaU} = ${heatReleased} J.`,

      "hard",
    );
  }

  /* =====================================================
     25. BẢO TOÀN NĂNG LƯỢNG
  ===================================================== */

  addQuestion(
    "energy-conservation",
    "heat-first-law-theory",

    "Nguyên lý I nhiệt động lực học về bản chất thể hiện định luật nào?",

    "Định luật bảo toàn và chuyển hóa năng lượng",

    [
      "Định luật phản xạ ánh sáng",
      "Định luật Coulomb",
      "Định luật khúc xạ ánh sáng",
    ],

    "Nguyên lý I nhiệt động lực học là biểu hiện của định luật bảo toàn và chuyển hóa năng lượng đối với các quá trình nhiệt.",

    "medium",
  );

  addQuestion(
    "energy-not-created",
    "heat-first-law-theory",

    "Theo định luật bảo toàn năng lượng, năng lượng có thể được hiểu như thế nào?",

    "Có thể chuyển hóa và truyền từ vật này sang vật khác",

    [
      "Có thể tự sinh ra từ hư vô",
      "Có thể tự biến mất hoàn toàn",
      "Chỉ tồn tại dưới dạng nhiệt",
    ],

    "Năng lượng không tự sinh ra hoặc tự mất đi mà có thể truyền và chuyển hóa giữa các dạng.",

    "easy",
  );

  /* =====================================================
     26. CÂU HỎI TỔNG HỢP
  ===================================================== */

  addQuestion(
    "compression-no-heat-result",
    "heat-first-law-reasoning",

    "Một lượng khí bị nén nhanh và coi như không kịp trao đổi nhiệt với môi trường. Điều nào phù hợp nhất?",

    "Khí nhận công nên nội năng tăng",

    [
      "Khí thực hiện công nên nội năng giảm",
      "Nội năng bắt buộc không đổi",
      "Khí tỏa toàn bộ nội năng ngay lập tức",
    ],

    "Nén khí nghĩa là ngoại lực thực hiện công lên khí. Nếu Q ≈ 0 thì ΔU ≈ A > 0.",

    "medium",
  );

  addQuestion(
    "expansion-no-heat-result",
    "heat-first-law-reasoning",

    "Một lượng khí giãn nở nhanh, thực hiện công và coi như không trao đổi nhiệt với môi trường. Điều nào phù hợp nhất?",

    "Nội năng của khí giảm",

    [
      "Nội năng của khí tăng",
      "Nội năng bắt buộc không đổi",
      "Nội năng trở thành vô hạn",
    ],

    "Khí thực hiện công nên A < 0. Với Q ≈ 0, ta có ΔU < 0.",

    "medium",
  );

  addQuestion(
    "heat-more-than-work",
    "heat-first-law-reasoning",

    "Một hệ nhận nhiệt và đồng thời thực hiện công. Nếu nhiệt lượng nhận được lớn hơn độ lớn công hệ thực hiện thì nội năng thay đổi thế nào?",

    "Tăng",

    [
      "Giảm",
      "Không đổi",
      "Luôn bằng 0",
    ],

    "ΔU = Q - A_out. Nếu Q > A_out thì ΔU > 0 nên nội năng tăng.",

    "medium",
  );

  addQuestion(
    "work-more-than-heat",
    "heat-first-law-reasoning",

    "Một hệ nhận nhiệt và đồng thời thực hiện công. Nếu độ lớn công hệ thực hiện lớn hơn nhiệt lượng nhận được thì nội năng thay đổi thế nào?",

    "Giảm",

    [
      "Tăng",
      "Không đổi",
      "Luôn tăng gấp đôi",
    ],

    "ΔU = Q - A_out. Nếu A_out > Q thì ΔU < 0.",

    "medium",
  );

  addQuestion(
    "heat-equals-work",
    "heat-first-law-reasoning",

    "Một hệ nhận nhiệt lượng Q và thực hiện công có độ lớn đúng bằng Q. Nội năng của hệ thay đổi thế nào?",

    "Không đổi",

    [
      "Tăng",
      "Giảm",
      "Tăng gấp đôi",
    ],

    "Năng lượng hệ nhận dưới dạng nhiệt bằng năng lượng hệ truyền ra dưới dạng công nên ΔU = 0.",

    "medium",
  );

  /* =====================================================
     27. PHÂN BIỆT NỘI NĂNG VÀ NHIỆT LƯỢNG
  ===================================================== */

  addQuestion(
    "heat-vs-internal-energy",
    "heat-concept-comparison",

    "Phát biểu nào đúng về nhiệt lượng và nội năng?",

    "Nhiệt lượng là năng lượng truyền giữa các vật do chênh lệch nhiệt độ",

    [
      "Nhiệt lượng là toàn bộ nội năng chứa sẵn trong vật",
      "Nội năng chỉ tồn tại khi vật đang nhận nhiệt",
      "Nhiệt lượng và nội năng luôn là cùng một đại lượng",
    ],

    "Nội năng là năng lượng bên trong hệ, còn nhiệt lượng mô tả năng lượng truyền do chênh lệch nhiệt độ.",

    "medium",
  );

  addQuestion(
    "object-contains-heat",
    "heat-concept-comparison",

    "Cách nói nào chính xác hơn trong vật lý?",

    "Một vật có nội năng và có thể nhận hoặc truyền nhiệt lượng",

    [
      "Một vật chứa sẵn một lượng nhiệt lượng cố định",
      "Nhiệt lượng chính là nhiệt độ của vật",
      "Vật chỉ có nội năng khi nhiệt độ trên 100°C",
    ],

    "Nội năng là đại lượng trạng thái của hệ; nhiệt lượng là năng lượng truyền trong một quá trình.",

    "medium",
  );

  /* =====================================================
     28. CÂU TỔNG KẾT BLOCK
  ===================================================== */

  addQuestion(
    "summary-positive",
    "heat-first-law-summary",

    "Theo quy ước ΔU = A + Q, trường hợp nào chắc chắn làm nội năng hệ tăng?",

    "Hệ vừa nhận công vừa nhận nhiệt",

    [
      "Hệ vừa thực hiện công vừa tỏa nhiệt",
      "Hệ tỏa nhiệt và thực hiện công",
      "A < 0 và Q < 0",
    ],

    "Nếu hệ vừa nhận công vừa nhận nhiệt thì A > 0 và Q > 0, do đó ΔU > 0.",

    "medium",
  );

  addQuestion(
    "summary-negative",
    "heat-first-law-summary",

    "Theo quy ước ΔU = A + Q, trường hợp nào chắc chắn làm nội năng hệ giảm?",

    "Hệ vừa thực hiện công vừa tỏa nhiệt",

    [
      "Hệ vừa nhận công vừa nhận nhiệt",
      "A > 0 và Q > 0",
      "Hệ nhận nhiệt và nhận công",
    ],

    "Thực hiện công làm A < 0 và tỏa nhiệt làm Q < 0, vì vậy ΔU < 0.",

    "medium",
  );

  return questions;
}
  /* ================= QUANG HỌC ================= */

  /* =========================================================
   QUANG HỌC - BLOCK 1
   KIẾN THỨC NỀN HIỆN CÓ
========================================================= */

function generateOpticsBlock1Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-optics-b1-${id}`,
        topic: "optics",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     PHẢN XẠ ÁNH SÁNG
  ===================================================== */

  addQuestion(
    "reflection-law",
    "optics-law-reflection",

    "Theo định luật phản xạ ánh sáng, góc phản xạ có quan hệ thế nào với góc tới?",

    "Bằng góc tới",

    [
      "Luôn gấp đôi",
      "Luôn bằng 0",
      "Luôn bằng 90°",
    ],

    "Định luật phản xạ ánh sáng cho i = r.",

    "easy",
  );

  /* =====================================================
     GƯƠNG PHẲNG
  ===================================================== */

  addQuestion(
    "plane-mirror-image",
    "optics-plane-mirror-image",

    "Ảnh của vật tạo bởi gương phẳng có đặc điểm nào?",

    "Ảnh ảo, cùng chiều và bằng vật",

    [
      "Ảnh thật và luôn nhỏ hơn vật",
      "Ảnh thật và ngược chiều",
      "Không tạo được ảnh",
    ],

    "Gương phẳng tạo ảnh ảo đối xứng với vật qua mặt gương.",

    "easy",
  );

  /* =====================================================
     KHÚC XẠ ÁNH SÁNG
  ===================================================== */

  addQuestion(
    "refraction-concept",
    "optics-refraction-concept",

    "Hiện tượng tia sáng đổi hướng khi truyền xiên từ môi trường trong suốt này sang môi trường trong suốt khác gọi là gì?",

    "Khúc xạ ánh sáng",

    [
      "Nhiễm điện",
      "Đối lưu",
      "Cộng hưởng âm",
    ],

    "Sự thay đổi hướng truyền khi ánh sáng qua mặt phân cách giữa hai môi trường trong suốt là hiện tượng khúc xạ ánh sáng.",

    "medium",
  );

  /* =====================================================
     THẤU KÍNH HỘI TỤ
  ===================================================== */

  addQuestion(
    "converging-lens",
    "optics-converging-lens",

    "Một chùm tia tới song song với trục chính đi qua thấu kính hội tụ sẽ có xu hướng nào?",

    "Hội tụ tại tiêu điểm ảnh",

    [
      "Luôn phản xạ trở lại",
      "Không đổi hướng trong mọi trường hợp",
      "Tách thành sóng âm",
    ],

    "Chùm tia tới song song với trục chính sau khi qua thấu kính hội tụ sẽ hội tụ tại tiêu điểm ảnh.",

    "medium",
  );

  /* =====================================================
     MẮT - CẬN THỊ
  ===================================================== */

  addQuestion(
    "myopia",
    "optics-myopia",

    "Người bị cận thị thường được hỗ trợ bằng loại kính nào?",

    "Thấu kính phân kỳ",

    [
      "Thấu kính hội tụ",
      "Gương phẳng",
      "Lăng kính bắt buộc",
    ],

    "Kính phân kỳ giúp điều chỉnh chùm tia để ảnh của vật ở xa rơi đúng lên võng mạc.",

    "medium",
  );

  return questions;
}

/* =========================================================
   QUANG HỌC - BLOCK 2
   NGUỒN SÁNG - TRUYỀN THẲNG ÁNH SÁNG
   BÓNG TỐI - BÓNG NỬA TỐI
   NHẬT THỰC - NGUYỆT THỰC
========================================================= */

function generateOpticsBlock2Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-optics-b2-${id}`,
        topic: "optics",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. ÁNH SÁNG VÀ NHÌN THẤY VẬT
  ===================================================== */

  addQuestion(
    "see-object",
    "optics-vision",
    "Điều kiện cơ bản để mắt nhìn thấy một vật là gì?",
    "Có ánh sáng từ vật truyền vào mắt",
    [
      "Mắt phải phát ánh sáng tới vật",
      "Vật phải luôn tự phát sáng",
      "Vật phải có nhiệt độ cao",
    ],
    "Ta nhìn thấy vật khi có ánh sáng từ vật truyền vào mắt.",
    "easy",
  );

  addQuestion(
    "see-object-dark-room",
    "optics-vision",
    "Trong một căn phòng hoàn toàn tối, vì sao ta không nhìn thấy một quyển sách?",
    "Không có ánh sáng từ quyển sách truyền vào mắt",
    [
      "Quyển sách mất màu trong bóng tối",
      "Mắt ngừng hoạt động hoàn toàn",
      "Quyển sách không còn phản xạ được âm",
    ],
    "Muốn nhìn thấy vật phải có ánh sáng từ vật truyền tới mắt.",
    "easy",
  );

  addQuestion(
    "see-reflected-object",
    "optics-vision",
    "Ta có thể nhìn thấy một chiếc bàn dưới ánh sáng đèn chủ yếu vì sao?",
    "Ánh sáng từ đèn phản xạ trên bàn rồi truyền vào mắt",
    [
      "Chiếc bàn tự phát ra ánh sáng mạnh",
      "Mắt phát ánh sáng tới chiếc bàn",
      "Chiếc bàn phát ra sóng âm tới mắt",
    ],
    "Vật không tự phát sáng vẫn có thể được nhìn thấy nhờ phản xạ ánh sáng từ nguồn sáng.",
    "easy",
  );

  addQuestion(
    "eye-light-direction",
    "optics-vision",
    "Khi ta nhìn thấy một vật không tự phát sáng, hướng truyền ánh sáng phù hợp là hướng nào?",
    "Nguồn sáng → vật → mắt",
    [
      "Mắt → vật → nguồn sáng",
      "Vật → nguồn sáng → mắt",
      "Mắt → nguồn sáng → vật",
    ],
    "Ánh sáng từ nguồn chiếu vào vật, sau đó ánh sáng phản xạ từ vật truyền tới mắt.",
    "easy",
  );

  /* =====================================================
     2. NGUỒN SÁNG - VẬT SÁNG
  ===================================================== */

  addQuestion(
    "light-source-definition",
    "optics-light-source",
    "Nguồn sáng là gì?",
    "Vật tự phát ra ánh sáng",
    [
      "Mọi vật có thể nhìn thấy",
      "Mọi vật phản xạ âm",
      "Vật chỉ hấp thụ ánh sáng",
    ],
    "Nguồn sáng là vật tự nó phát ra ánh sáng.",
    "easy",
  );

  addQuestion(
    "light-source-sun",
    "optics-light-source",
    "Trong các vật sau, vật nào là nguồn sáng tự nhiên?",
    "Mặt Trời",
    [
      "Mặt Trăng",
      "Quyển sách",
      "Chiếc bàn",
    ],
    "Mặt Trời tự phát ra ánh sáng nên là một nguồn sáng.",
    "easy",
  );

  addQuestion(
    "light-source-lamp",
    "optics-light-source",
    "Một bóng đèn đang sáng được xếp vào loại nào?",
    "Nguồn sáng",
    [
      "Chỉ là vật chắn sáng",
      "Chỉ là vật phản xạ âm",
      "Không phải vật sáng",
    ],
    "Bóng đèn đang hoạt động tự phát ra ánh sáng nên là nguồn sáng.",
    "easy",
  );

  addQuestion(
    "moon-not-source",
    "optics-light-source",
    "Vì sao Mặt Trăng thông thường không được coi là nguồn sáng?",
    "Mặt Trăng chủ yếu phản xạ ánh sáng Mặt Trời",
    [
      "Mặt Trăng hoàn toàn không có ánh sáng tới",
      "Mặt Trăng không thể nhìn thấy",
      "Mặt Trăng hấp thụ toàn bộ ánh sáng",
    ],
    "Ánh sáng nhìn thấy từ Mặt Trăng chủ yếu là ánh sáng Mặt Trời được bề mặt Mặt Trăng phản xạ.",
    "easy",
  );

  addQuestion(
    "candle-source",
    "optics-light-source",
    "Ngọn nến đang cháy có phải là nguồn sáng không?",
    "Có",
    [
      "Không",
      "Chỉ khi có gương",
      "Chỉ khi đặt ngoài trời",
    ],
    "Ngọn lửa tự phát ra ánh sáng nên là nguồn sáng.",
    "easy",
  );

  addQuestion(
    "mirror-source",
    "optics-light-source",
    "Một chiếc gương được chiếu sáng có phải là nguồn sáng theo nghĩa vật tự phát sáng không?",
    "Không",
    [
      "Có, trong mọi trường hợp",
      "Có, vì gương tạo ra năng lượng ánh sáng",
      "Chỉ phụ thuộc kích thước gương",
    ],
    "Gương chủ yếu phản xạ ánh sáng tới chứ không tự phát ra ánh sáng nhìn thấy.",
    "easy",
  );

  addQuestion(
    "luminous-object",
    "optics-luminous-object",
    "Khái niệm vật sáng bao gồm những vật nào?",
    "Nguồn sáng và những vật hắt lại ánh sáng chiếu vào nó",
    [
      "Chỉ những vật tự phát sáng",
      "Chỉ những vật màu trắng",
      "Chỉ những vật có nhiệt độ cao",
    ],
    "Vật sáng gồm nguồn sáng và các vật hắt lại ánh sáng chiếu tới.",
    "medium",
  );

  /* =====================================================
     3. MÔI TRƯỜNG TRUYỀN ÁNH SÁNG
  ===================================================== */

  addQuestion(
    "light-vacuum",
    "optics-light-propagation",
    "Ánh sáng có thể truyền qua chân không không?",
    "Có",
    [
      "Không",
      "Chỉ ánh sáng đỏ",
      "Chỉ khi có không khí",
    ],
    "Khác với âm thanh, ánh sáng có thể truyền qua chân không.",
    "easy",
  );

  addQuestion(
    "sun-earth-vacuum",
    "optics-light-propagation",
    "Ánh sáng từ Mặt Trời có thể truyền tới Trái Đất qua khoảng không vũ trụ chứng tỏ điều gì?",
    "Ánh sáng có thể truyền qua chân không",
    [
      "Ánh sáng chỉ truyền được trong chất khí",
      "Âm thanh truyền được qua chân không",
      "Ánh sáng cần nước để truyền",
    ],
    "Phần lớn không gian giữa Mặt Trời và Trái Đất gần chân không nhưng ánh sáng vẫn truyền qua được.",
    "easy",
  );

  addQuestion(
    "transparent-air",
    "optics-transparent-medium",
    "Không khí sạch thường được xem gần đúng là môi trường gì đối với ánh sáng nhìn thấy?",
    "Trong suốt",
    [
      "Hoàn toàn chắn sáng",
      "Luôn phản xạ toàn bộ ánh sáng",
      "Không cho ánh sáng truyền qua",
    ],
    "Không khí sạch cho phần lớn ánh sáng nhìn thấy truyền qua.",
    "easy",
  );

  addQuestion(
    "transparent-glass",
    "optics-transparent-medium",
    "Tấm kính trong sạch cho ánh sáng truyền qua tương đối tốt nên được gọi là vật gì?",
    "Vật trong suốt",
    [
      "Vật hoàn toàn chắn sáng",
      "Nguồn âm",
      "Vật nhiễm điện",
    ],
    "Vật trong suốt cho phần lớn ánh sáng nhìn thấy truyền qua.",
    "easy",
  );

  addQuestion(
    "opaque-object",
    "optics-opaque-object",
    "Một tấm kim loại dày thông thường được coi là vật gì đối với ánh sáng nhìn thấy?",
    "Vật không trong suốt",
    [
      "Môi trường hoàn toàn trong suốt",
      "Nguồn sáng tự nhiên",
      "Thấu kính hội tụ",
    ],
    "Tấm kim loại dày không cho ánh sáng nhìn thấy truyền xuyên qua.",
    "easy",
  );

  addQuestion(
    "translucent-object",
    "optics-translucent",
    "Kính mờ cho một phần ánh sáng truyền qua nhưng không cho nhìn rõ vật phía sau. Kính mờ thuộc loại nào?",
    "Vật trong mờ",
    [
      "Nguồn sáng",
      "Vật trong suốt hoàn toàn",
      "Gương phẳng lý tưởng",
    ],
    "Vật trong mờ cho ánh sáng truyền qua một phần nhưng làm ánh sáng bị tán xạ mạnh.",
    "medium",
  );

  /* =====================================================
     4. ĐỊNH LUẬT TRUYỀN THẲNG ÁNH SÁNG
  ===================================================== */

  addQuestion(
    "straight-line-law",
    "optics-straight-line",
    "Trong môi trường trong suốt và đồng tính, ánh sáng truyền theo đường nào?",
    "Đường thẳng",
    [
      "Đường tròn",
      "Đường xoắn ốc",
      "Luôn là đường cong",
    ],
    "Trong môi trường trong suốt và đồng tính, ánh sáng truyền theo đường thẳng.",
    "easy",
  );

  addQuestion(
    "straight-line-condition",
    "optics-straight-line",
    "Điều kiện thường dùng khi phát biểu định luật truyền thẳng của ánh sáng là gì?",
    "Môi trường trong suốt và đồng tính",
    [
      "Chỉ cần môi trường có màu trắng",
      "Môi trường phải là chân không tuyệt đối",
      "Môi trường phải có nhiệt độ 0°C",
    ],
    "Định luật truyền thẳng được áp dụng trong môi trường trong suốt và đồng tính.",
    "medium",
  );

  addQuestion(
    "laser-straight",
    "optics-straight-line",
    "Trong không khí đồng tính, đường truyền của một tia laser hẹp được mô tả gần đúng như thế nào?",
    "Một đường thẳng",
    [
      "Một đường tròn",
      "Một đường parabol do ánh sáng có khối lượng lớn",
      "Một đường xoắn ốc",
    ],
    "Trong môi trường đồng tính, ánh sáng truyền thẳng.",
    "easy",
  );

  addQuestion(
    "three-holes",
    "optics-straight-line-application",
    "Ba tấm bìa có các lỗ nhỏ. Khi nào mắt có thể nhìn thấy ngọn nến qua cả ba lỗ?",
    "Khi ba lỗ và mắt nằm gần trên cùng một đường thẳng với ngọn nến",
    [
      "Khi ba lỗ nằm hoàn toàn ngẫu nhiên",
      "Khi lỗ giữa bị che kín",
      "Khi không có ánh sáng từ nến",
    ],
    "Thí nghiệm các lỗ thẳng hàng minh họa sự truyền thẳng của ánh sáng.",
    "medium",
  );

  addQuestion(
    "bend-card",
    "optics-straight-line-application",
    "Nếu dịch một trong ba tấm bìa có lỗ đang thẳng hàng sang bên cạnh, ta thường không còn nhìn thấy ngọn nến qua các lỗ. Điều này minh họa hiện tượng nào?",
    "Sự truyền thẳng của ánh sáng",
    [
      "Sự truyền âm",
      "Sự nhiễm điện",
      "Sự đối lưu",
    ],
    "Khi các lỗ không còn thẳng hàng, đường truyền thẳng từ nguồn sáng tới mắt bị chắn.",
    "medium",
  );

  /* =====================================================
     5. TIA SÁNG
  ===================================================== */

  addQuestion(
    "ray-definition",
    "optics-light-ray",
    "Trong hình học quang học, tia sáng thường được biểu diễn như thế nào?",
    "Một đường thẳng có mũi tên chỉ hướng truyền",
    [
      "Một đường tròn không có hướng",
      "Một hình vuông",
      "Một đường thẳng không cần biểu diễn hướng",
    ],
    "Tia sáng được mô hình hóa bằng đường thẳng có mũi tên biểu diễn hướng truyền ánh sáng.",
    "easy",
  );

  addQuestion(
    "ray-arrow",
    "optics-light-ray",
    "Mũi tên trên hình biểu diễn tia sáng cho biết điều gì?",
    "Hướng truyền của ánh sáng",
    [
      "Khối lượng của ánh sáng",
      "Nhiệt độ nguồn sáng",
      "Màu của vật chắn",
    ],
    "Mũi tên được dùng để chỉ chiều truyền của tia sáng.",
    "easy",
  );

  /* =====================================================
     6. CHÙM SÁNG
  ===================================================== */

  addQuestion(
    "parallel-beam",
    "optics-light-beam",
    "Chùm sáng gồm các tia sáng không giao nhau và có phương song song được gọi là gì?",
    "Chùm sáng song song",
    [
      "Chùm sáng hội tụ",
      "Chùm sáng phân kỳ",
      "Chùm âm",
    ],
    "Trong chùm song song, các tia sáng có phương song song với nhau.",
    "easy",
  );

  addQuestion(
    "converging-beam",
    "optics-light-beam",
    "Chùm sáng có các tia tiến lại gần nhau theo chiều truyền được gọi là gì?",
    "Chùm sáng hội tụ",
    [
      "Chùm sáng phân kỳ",
      "Chùm sáng song song",
      "Chùm âm phản xạ",
    ],
    "Các tia trong chùm hội tụ tiến lại gần nhau và có thể gặp nhau.",
    "easy",
  );

  addQuestion(
    "diverging-beam",
    "optics-light-beam",
    "Chùm sáng có các tia ngày càng xa nhau theo chiều truyền được gọi là gì?",
    "Chùm sáng phân kỳ",
    [
      "Chùm sáng hội tụ",
      "Chùm sáng song song",
      "Chùm sáng đứng yên",
    ],
    "Các tia của chùm phân kỳ ngày càng tách xa nhau.",
    "easy",
  );

  addQuestion(
    "point-source-beam",
    "optics-light-beam",
    "Các tia sáng phát ra từ một nguồn sáng điểm theo nhiều hướng tạo thành chùm sáng có xu hướng nào?",
    "Phân kỳ",
    [
      "Hội tụ về chính nguồn",
      "Luôn song song",
      "Không truyền đi",
    ],
    "Các tia xuất phát từ một điểm và đi ra xa nhau tạo thành chùm phân kỳ.",
    "medium",
  );

  /* =====================================================
     7. BÓNG TỐI
  ===================================================== */

  addQuestion(
    "shadow-cause",
    "optics-shadow",
    "Bóng tối phía sau một vật cản hình thành chủ yếu do tính chất nào của ánh sáng?",
    "Ánh sáng truyền thẳng",
    [
      "Ánh sáng luôn truyền theo đường tròn",
      "Ánh sáng không truyền được trong không khí",
      "Ánh sáng luôn biến thành âm thanh",
    ],
    "Vật cản ngăn các tia sáng truyền thẳng tới vùng phía sau, tạo ra bóng.",
    "easy",
  );

  addQuestion(
    "shadow-region",
    "optics-shadow",
    "Bóng tối nằm ở đâu?",
    "Phía sau vật cản và không nhận được ánh sáng từ nguồn",
    [
      "Luôn nằm giữa nguồn sáng và vật cản",
      "Bên trong nguồn sáng",
      "Chỉ tồn tại trong gương",
    ],
    "Vùng không nhận được ánh sáng trực tiếp từ nguồn tạo thành bóng tối.",
    "easy",
  );

  addQuestion(
    "opaque-shadow",
    "optics-shadow",
    "Loại vật nào dễ tạo bóng tối rõ phía sau khi được chiếu sáng?",
    "Vật không trong suốt",
    [
      "Không khí sạch",
      "Kính trong lý tưởng",
      "Chân không",
    ],
    "Vật không trong suốt chắn ánh sáng nên tạo vùng bóng phía sau.",
    "easy",
  );

  addQuestion(
    "point-source-shadow",
    "optics-shadow",
    "Với một nguồn sáng điểm và vật cản không trong suốt, phía sau vật cản chủ yếu xuất hiện vùng nào?",
    "Bóng tối",
    [
      "Chỉ bóng nửa tối",
      "Không có bóng",
      "Một nguồn sáng mới",
    ],
    "Nguồn điểm tạo ranh giới bóng tương đối rõ; vùng bị vật chắn hoàn toàn là bóng tối.",
    "medium",
  );

  /* =====================================================
     8. BÓNG NỬA TỐI
  ===================================================== */

  addQuestion(
    "penumbra-definition",
    "optics-penumbra",
    "Bóng nửa tối là vùng như thế nào?",
    "Chỉ nhận được ánh sáng từ một phần của nguồn sáng",
    [
      "Không nhận được bất kỳ ánh sáng nào",
      "Nhận toàn bộ ánh sáng từ mọi phần nguồn",
      "Chỉ nhận được sóng âm",
    ],
    "Bóng nửa tối hình thành khi vật cản chỉ che một phần nguồn sáng đối với vùng quan sát.",
    "medium",
  );

  addQuestion(
    "extended-source-penumbra",
    "optics-penumbra",
    "Bóng nửa tối dễ xuất hiện rõ khi sử dụng loại nguồn sáng nào?",
    "Nguồn sáng có kích thước đáng kể",
    [
      "Nguồn sáng điểm lý tưởng",
      "Không có nguồn sáng",
      "Nguồn âm",
    ],
    "Nguồn sáng rộng cho phép một vùng nhận ánh sáng từ một phần nguồn và bị che phần còn lại.",
    "medium",
  );

  addQuestion(
    "penumbra-brightness",
    "optics-penumbra",
    "So với vùng bóng tối hoàn toàn, vùng bóng nửa tối thường như thế nào?",
    "Sáng hơn",
    [
      "Tối hơn tuyệt đối",
      "Không nhận được ánh sáng",
      "Luôn sáng hơn nguồn sáng",
    ],
    "Bóng nửa tối vẫn nhận ánh sáng từ một phần nguồn nên sáng hơn vùng bóng tối hoàn toàn.",
    "easy",
  );

  addQuestion(
    "umbra-no-direct-light",
    "optics-shadow",
    "Một điểm nằm trong vùng bóng tối hoàn toàn của một nguồn sáng có kích thước hữu hạn nhận được bao nhiêu ánh sáng trực tiếp từ nguồn đó?",
    "Không nhận được ánh sáng trực tiếp từ nguồn",
    [
      "Nhận toàn bộ ánh sáng từ nguồn",
      "Nhận đúng một nửa trong mọi trường hợp",
      "Nhận nhiều ánh sáng hơn vùng sáng",
    ],
    "Trong vùng bóng tối hoàn toàn, toàn bộ nguồn bị vật cản che khuất.",
    "medium",
  );

  /* =====================================================
     9. THAY ĐỔI KÍCH THƯỚC BÓNG
  ===================================================== */

  addQuestion(
    "object-near-source-shadow",
    "optics-shadow-size",
    "Với nguồn sáng gần giống nguồn điểm, màn và nguồn giữ cố định. Khi đưa vật cản lại gần nguồn sáng hơn, kích thước bóng trên màn thường thay đổi thế nào?",
    "Lớn hơn",
    [
      "Nhỏ hơn",
      "Luôn không đổi",
      "Biến mất hoàn toàn",
    ],
    "Theo hình học tia sáng, đưa vật gần nguồn hơn làm chùm tia bị chắn tạo bóng phóng đại hơn trên màn.",
    "medium",
  );

  addQuestion(
    "object-near-screen-shadow",
    "optics-shadow-size",
    "Với nguồn sáng gần giống nguồn điểm và màn cố định, đưa vật cản lại gần màn hơn thường làm bóng trên màn thế nào?",
    "Nhỏ hơn",
    [
      "Lớn hơn vô hạn",
      "Không đổi trong mọi trường hợp",
      "Biến thành nguồn sáng",
    ],
    "Khi vật tiến gần màn, độ phóng đại hình học của bóng giảm.",
    "medium",
  );

  /* =====================================================
     10. NHẬT THỰC
  ===================================================== */

  addQuestion(
    "solar-eclipse-order",
    "optics-solar-eclipse",
    "Khi xảy ra nhật thực, ba thiên thể có thứ tự gần đúng nào?",
    "Mặt Trời – Mặt Trăng – Trái Đất",
    [
      "Mặt Trời – Trái Đất – Mặt Trăng",
      "Mặt Trăng – Mặt Trời – Trái Đất",
      "Trái Đất – Mặt Trời – Mặt Trăng",
    ],
    "Nhật thực xảy ra khi Mặt Trăng nằm giữa Mặt Trời và Trái Đất.",
    "easy",
  );

  addQuestion(
    "solar-eclipse-middle",
    "optics-solar-eclipse",
    "Thiên thể nào nằm giữa Mặt Trời và Trái Đất khi xảy ra nhật thực?",
    "Mặt Trăng",
    [
      "Sao Hỏa",
      "Sao Kim",
      "Không có thiên thể nào",
    ],
    "Mặt Trăng chắn một phần hoặc toàn bộ ánh sáng Mặt Trời tới một số vùng trên Trái Đất.",
    "easy",
  );

  addQuestion(
    "total-solar-eclipse",
    "optics-solar-eclipse",
    "Người quan sát trên Trái Đất nằm trong vùng bóng tối hoàn toàn của Mặt Trăng có thể quan sát hiện tượng nào?",
    "Nhật thực toàn phần",
    [
      "Nguyệt thực toàn phần",
      "Cầu vồng",
      "Không có hiện tượng quang học",
    ],
    "Trong vùng bóng tối của Mặt Trăng, đĩa Mặt Trời có thể bị Mặt Trăng che khuất hoàn toàn.",
    "medium",
  );

  addQuestion(
    "partial-solar-eclipse",
    "optics-solar-eclipse",
    "Người quan sát nằm trong vùng bóng nửa tối của Mặt Trăng trên Trái Đất thường thấy hiện tượng nào?",
    "Nhật thực một phần",
    [
      "Nhật thực toàn phần",
      "Nguyệt thực toàn phần",
      "Không thể nhìn thấy Mặt Trời",
    ],
    "Trong vùng bóng nửa tối, Mặt Trăng chỉ che một phần đĩa Mặt Trời.",
    "medium",
  );

  addQuestion(
    "solar-eclipse-shadow",
    "optics-solar-eclipse",
    "Trong nhật thực, bóng của thiên thể nào đổ lên Trái Đất?",
    "Mặt Trăng",
    [
      "Trái Đất",
      "Mặt Trời",
      "Sao Hỏa",
    ],
    "Mặt Trăng chắn ánh sáng Mặt Trời và tạo bóng trên một phần bề mặt Trái Đất.",
    "easy",
  );

  /* =====================================================
     11. NGUYỆT THỰC
  ===================================================== */

  addQuestion(
    "lunar-eclipse-order",
    "optics-lunar-eclipse",
    "Khi xảy ra nguyệt thực, thứ tự gần đúng của ba thiên thể là gì?",
    "Mặt Trời – Trái Đất – Mặt Trăng",
    [
      "Mặt Trời – Mặt Trăng – Trái Đất",
      "Mặt Trăng – Mặt Trời – Trái Đất",
      "Trái Đất – Mặt Trăng – Mặt Trời",
    ],
    "Nguyệt thực xảy ra khi Trái Đất nằm giữa Mặt Trời và Mặt Trăng.",
    "easy",
  );

  addQuestion(
    "lunar-eclipse-middle",
    "optics-lunar-eclipse",
    "Thiên thể nào nằm giữa Mặt Trời và Mặt Trăng khi xảy ra nguyệt thực?",
    "Trái Đất",
    [
      "Sao Kim",
      "Sao Hỏa",
      "Mặt Trăng",
    ],
    "Trái Đất chắn ánh sáng Mặt Trời truyền tới Mặt Trăng.",
    "easy",
  );

  addQuestion(
    "lunar-eclipse-shadow",
    "optics-lunar-eclipse",
    "Nguyệt thực xảy ra khi Mặt Trăng đi vào vùng nào?",
    "Vùng bóng của Trái Đất",
    [
      "Vùng bóng của Mặt Trời",
      "Vùng sáng do Mặt Trăng tạo ra",
      "Khí quyển của Mặt Trời",
    ],
    "Trái Đất chắn ánh sáng Mặt Trời và tạo vùng bóng phía sau; Mặt Trăng đi vào vùng này gây nguyệt thực.",
    "medium",
  );

  addQuestion(
    "total-lunar-eclipse",
    "optics-lunar-eclipse",
    "Nguyệt thực toàn phần xảy ra khi nào?",
    "Toàn bộ Mặt Trăng đi vào vùng bóng tối của Trái Đất",
    [
      "Mặt Trăng nằm giữa Mặt Trời và Trái Đất",
      "Trái Đất đi vào bóng của Mặt Trăng",
      "Mặt Trời đi vào bóng của Trái Đất",
    ],
    "Khi toàn bộ Mặt Trăng nằm trong vùng bóng tối của Trái Đất, xảy ra nguyệt thực toàn phần.",
    "medium",
  );

  addQuestion(
    "solar-vs-lunar",
    "optics-eclipse-comparison",
    "Điểm khác nhau cơ bản về vị trí của Mặt Trăng giữa nhật thực và nguyệt thực là gì?",
    "Nhật thực: Mặt Trăng ở giữa; nguyệt thực: Trái Đất ở giữa",
    [
      "Cả hai đều có Mặt Trăng ở giữa",
      "Cả hai đều có Trái Đất ở giữa",
      "Cả hai đều có Mặt Trời ở giữa",
    ],
    "Nhật thực có thứ tự Mặt Trời–Mặt Trăng–Trái Đất; nguyệt thực có thứ tự Mặt Trời–Trái Đất–Mặt Trăng.",
    "medium",
  );

  /* =====================================================
     12. CÂU HỎI SUY LUẬN
  ===================================================== */

  addQuestion(
    "shadow-proof",
    "optics-straight-line-reasoning",
    "Sự hình thành bóng rõ nét phía sau một vật cản nhỏ khi dùng nguồn sáng gần giống nguồn điểm là bằng chứng trực quan cho tính chất nào?",
    "Ánh sáng truyền gần như theo đường thẳng trong môi trường đồng tính",
    [
      "Ánh sáng luôn truyền theo đường cong",
      "Ánh sáng không có hướng truyền",
      "Ánh sáng cần môi trường vật chất giống âm thanh",
    ],
    "Nếu ánh sáng không truyền gần theo đường thẳng thì ranh giới hình học của bóng sẽ không được giải thích theo mô hình tia sáng.",
    "medium",
  );

  addQuestion(
    "two-sources-shadow",
    "optics-shadow-reasoning",
    "Một vật được chiếu bởi hai nguồn sáng điểm đặt ở hai vị trí khác nhau. Vì sao phía sau vật có thể xuất hiện các vùng sáng tối khác nhau?",
    "Mỗi nguồn tạo hệ bóng riêng và các vùng bóng có thể chồng lên nhau",
    [
      "Hai nguồn làm ánh sáng ngừng truyền thẳng",
      "Vật cản tự phát sáng",
      "Ánh sáng biến thành âm khi gặp vật",
    ],
    "Mỗi nguồn tạo một vùng bị chắn riêng; sự chồng lấp của chúng tạo các mức chiếu sáng khác nhau.",
    "hard",
  );

  addQuestion(
    "larger-source-penumbra",
    "optics-penumbra-reasoning",
    "Giữ vật cản và màn cố định. Nếu tăng kích thước nguồn sáng, vùng bóng nửa tối thường có xu hướng nào?",
    "Rộng hơn",
    [
      "Biến mất hoàn toàn",
      "Luôn hẹp hơn",
      "Không thể xuất hiện",
    ],
    "Nguồn càng rộng thì càng có nhiều vị trí mà chỉ một phần nguồn bị vật cản che, làm vùng nửa tối rộng hơn.",
    "hard",
  );

  addQuestion(
    "point-source-sharp-shadow",
    "optics-shadow-reasoning",
    "Tại sao nguồn sáng rất nhỏ thường tạo bóng có ranh giới rõ hơn nguồn sáng rộng?",
    "Nguồn nhỏ làm vùng bóng nửa tối rất hẹp",
    [
      "Nguồn nhỏ làm ánh sáng không truyền thẳng",
      "Nguồn nhỏ không phát ánh sáng",
      "Nguồn nhỏ làm vật cản trở nên trong suốt",
    ],
    "Khi kích thước nguồn tiến gần nguồn điểm, vùng chỉ bị che một phần nguồn trở nên rất nhỏ.",
    "hard",
  );

  return questions;
}

/* =========================================================
   QUANG HỌC - BLOCK 3
   PHẢN XẠ ÁNH SÁNG - GƯƠNG PHẲNG
   GÓC TỚI - GÓC PHẢN XẠ - PHÁP TUYẾN
========================================================= */

function generateOpticsBlock3Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-optics-b3-${id}`,
        topic: "optics",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. KHÁI NIỆM PHẢN XẠ ÁNH SÁNG
  ===================================================== */

  addQuestion(
    "reflection-definition",
    "optics-reflection-concept",
    "Hiện tượng ánh sáng bị hắt trở lại môi trường cũ khi gặp một bề mặt được gọi là gì?",
    "Phản xạ ánh sáng",
    [
      "Khúc xạ ánh sáng",
      "Tán sắc ánh sáng",
      "Giao thoa ánh sáng",
    ],
    "Phản xạ ánh sáng là hiện tượng ánh sáng bị hắt trở lại môi trường cũ khi gặp một bề mặt.",
    "easy",
  );

  addQuestion(
    "reflection-example-mirror",
    "optics-reflection-concept",
    "Hiện tượng nào sau đây là ví dụ điển hình của phản xạ ánh sáng?",
    "Nhìn thấy ảnh của mình trong gương",
    [
      "Ánh sáng đổi hướng khi đi từ không khí vào nước",
      "Ánh sáng trắng qua lăng kính tạo nhiều màu",
      "Âm thanh truyền qua không khí",
    ],
    "Gương phản xạ ánh sáng từ vật về phía mắt và tạo ra ảnh.",
    "easy",
  );

  addQuestion(
    "reflection-medium",
    "optics-reflection-concept",
    "Sau khi phản xạ trên gương phẳng, tia sáng truyền trong môi trường nào so với tia tới?",
    "Trở lại môi trường chứa tia tới",
    [
      "Bắt buộc sang môi trường khác",
      "Biến thành sóng âm",
      "Không còn truyền đi",
    ],
    "Trong phản xạ, ánh sáng bị hắt trở lại môi trường mà tia tới đang truyền.",
    "easy",
  );

  addQuestion(
    "reflective-surface",
    "optics-reflection-concept",
    "Bề mặt nào thường phản xạ ánh sáng theo hướng xác định tốt nhất?",
    "Bề mặt nhẵn và bóng",
    [
      "Bề mặt rất gồ ghề",
      "Một lớp không khí",
      "Bông xốp rất thô",
    ],
    "Bề mặt nhẵn tạo phản xạ có quy luật rõ, thuận lợi cho việc tạo ảnh.",
    "easy",
  );

  /* =====================================================
     2. TIA TỚI - TIA PHẢN XẠ
  ===================================================== */

  addQuestion(
    "incident-ray",
    "optics-reflection-ray",
    "Tia sáng truyền đến và gặp mặt gương được gọi là gì?",
    "Tia tới",
    [
      "Tia phản xạ",
      "Pháp tuyến",
      "Tiêu tuyến",
    ],
    "Tia tới là tia sáng truyền tới bề mặt phản xạ.",
    "easy",
  );

  addQuestion(
    "reflected-ray",
    "optics-reflection-ray",
    "Tia sáng bị hắt ra khỏi mặt gương sau khi tia tới gặp gương được gọi là gì?",
    "Tia phản xạ",
    [
      "Tia tới",
      "Pháp tuyến",
      "Trục chính",
    ],
    "Tia phản xạ là tia sáng rời khỏi mặt phản xạ sau hiện tượng phản xạ.",
    "easy",
  );

  addQuestion(
    "point-of-incidence",
    "optics-reflection-ray",
    "Điểm mà tia tới gặp mặt gương được gọi là gì?",
    "Điểm tới",
    [
      "Tiêu điểm",
      "Quang tâm",
      "Điểm cực",
    ],
    "Điểm tới là giao điểm giữa tia tới và mặt phản xạ.",
    "easy",
  );

  addQuestion(
    "incident-reflected-meet",
    "optics-reflection-ray",
    "Tia tới và tia phản xạ gặp nhau tại đâu?",
    "Điểm tới",
    [
      "Tiêu điểm của gương",
      "Quang tâm",
      "Một điểm bất kỳ phía sau gương",
    ],
    "Tia tới gặp gương tại điểm tới và tia phản xạ xuất phát từ chính điểm đó.",
    "easy",
  );

  /* =====================================================
     3. PHÁP TUYẾN
  ===================================================== */

  addQuestion(
    "normal-definition",
    "optics-normal",
    "Pháp tuyến tại điểm tới là đường thẳng có đặc điểm nào?",
    "Vuông góc với mặt gương tại điểm tới",
    [
      "Song song với mặt gương",
      "Trùng với mặt gương",
      "Luôn nằm ngang",
    ],
    "Pháp tuyến là đường vuông góc với mặt phản xạ tại điểm tới.",
    "easy",
  );

  addQuestion(
    "normal-angle-mirror",
    "optics-normal",
    "Góc giữa pháp tuyến và mặt gương phẳng bằng bao nhiêu?",
    90,
    [
      0,
      45,
      180,
    ],
    "Theo định nghĩa, pháp tuyến vuông góc với mặt gương nên tạo góc 90°.",
    "easy",
  );

  addQuestion(
    "normal-purpose",
    "optics-normal",
    "Trong bài toán phản xạ ánh sáng, pháp tuyến chủ yếu được dùng làm gì?",
    "Làm mốc để xác định góc tới và góc phản xạ",
    [
      "Xác định màu của ánh sáng",
      "Xác định tốc độ âm thanh",
      "Xác định khối lượng của gương",
    ],
    "Góc tới và góc phản xạ đều được đo so với pháp tuyến.",
    "easy",
  );

  addQuestion(
    "normal-through",
    "optics-normal",
    "Pháp tuyến của gương tại điểm tới phải đi qua điểm nào?",
    "Điểm tới",
    [
      "Tiêu điểm bất kỳ",
      "Vật sáng",
      "Mắt người quan sát",
    ],
    "Pháp tuyến được dựng vuông góc với gương ngay tại điểm tới.",
    "easy",
  );

  /* =====================================================
     4. GÓC TỚI
  ===================================================== */

  addQuestion(
    "incident-angle-definition",
    "optics-incidence-angle",
    "Góc tới là góc tạo bởi những đường nào?",
    "Tia tới và pháp tuyến",
    [
      "Tia tới và mặt gương",
      "Tia phản xạ và mặt gương",
      "Mặt gương và chính nó",
    ],
    "Góc tới được đo giữa tia tới và pháp tuyến tại điểm tới.",
    "easy",
  );

  addQuestion(
    "incident-angle-symbol",
    "optics-incidence-angle",
    "Góc tới thường được ký hiệu bằng chữ nào?",
    "i",
    [
      "r",
      "f",
      "P",
    ],
    "Trong quang học phổ thông, góc tới thường được ký hiệu là i.",
    "easy",
  );

  addQuestion(
    "incident-not-mirror",
    "optics-incidence-angle",
    "Góc tới có được đo trực tiếp giữa tia tới và mặt gương không?",
    "Không",
    [
      "Có",
      "Chỉ khi góc tới bằng 90°",
      "Chỉ khi dùng gương cầu",
    ],
    "Góc tới được đo giữa tia tới và pháp tuyến, không phải giữa tia tới và mặt gương.",
    "easy",
  );

  /* =====================================================
     5. GÓC PHẢN XẠ
  ===================================================== */

  addQuestion(
    "reflection-angle-definition",
    "optics-reflection-angle",
    "Góc phản xạ là góc tạo bởi những đường nào?",
    "Tia phản xạ và pháp tuyến",
    [
      "Tia phản xạ và mặt gương",
      "Tia tới và mặt gương",
      "Pháp tuyến và mặt gương",
    ],
    "Góc phản xạ được đo giữa tia phản xạ và pháp tuyến.",
    "easy",
  );

  addQuestion(
    "reflection-angle-symbol",
    "optics-reflection-angle",
    "Góc phản xạ thường được ký hiệu là gì?",
    "r",
    [
      "i",
      "S",
      "F",
    ],
    "Góc phản xạ thường được ký hiệu bằng r.",
    "easy",
  );

  addQuestion(
    "reflection-angle-not-mirror",
    "optics-reflection-angle",
    "Góc phản xạ có được đo giữa tia phản xạ và mặt gương không?",
    "Không",
    [
      "Có",
      "Luôn luôn là 90°",
      "Chỉ khi tia tới vuông góc",
    ],
    "Góc phản xạ được đo với pháp tuyến.",
    "easy",
  );

  /* =====================================================
     6. ĐỊNH LUẬT PHẢN XẠ
  ===================================================== */

  addQuestion(
    "reflection-law-angle",
    "optics-reflection-law",
    "Theo định luật phản xạ ánh sáng, góc phản xạ r có quan hệ thế nào với góc tới i?",
    "r = i",
    [
      "r = 2i",
      "r = i/2",
      "r + i = 180°",
    ],
    "Định luật phản xạ ánh sáng cho góc phản xạ bằng góc tới.",
    "easy",
  );

  addQuestion(
    "reflection-law-plane",
    "optics-reflection-law",
    "Theo định luật phản xạ, tia tới, tia phản xạ và pháp tuyến tại điểm tới có đặc điểm nào?",
    "Cùng nằm trong một mặt phẳng",
    [
      "Luôn vuông góc từng đôi một",
      "Nằm trong ba mặt phẳng khác nhau",
      "Không có quan hệ hình học",
    ],
    "Tia tới, tia phản xạ và pháp tuyến tại điểm tới cùng nằm trong một mặt phẳng.",
    "medium",
  );

  addQuestion(
    "reflection-law-sides",
    "optics-reflection-law",
    "Tia tới và tia phản xạ nằm ở vị trí nào so với pháp tuyến?",
    "Ở hai phía của pháp tuyến",
    [
      "Luôn cùng một phía",
      "Đều nằm trên mặt gương",
      "Luôn vuông góc với pháp tuyến",
    ],
    "Trong phản xạ gương, tia tới và tia phản xạ nằm ở hai phía của pháp tuyến.",
    "medium",
  );

  addQuestion(
    "reflection-symmetry",
    "optics-reflection-law",
    "Tia tới và tia phản xạ có thể xem là đối xứng với nhau qua đường nào?",
    "Pháp tuyến tại điểm tới",
    [
      "Mặt gương",
      "Một đường song song với gương",
      "Trục chính của thấu kính",
    ],
    "Do i = r, hai tia đối xứng nhau qua pháp tuyến.",
    "medium",
  );

  /* =====================================================
     7. TÍNH GÓC CƠ BẢN
  ===================================================== */

  addQuestion(
    "calc-i20",
    "optics-reflection-calculation",
    "Một tia sáng tới gương phẳng với góc tới 20°. Góc phản xạ bằng bao nhiêu?",
    20,
    [
      10,
      40,
      70,
    ],
    "Theo định luật phản xạ, r = i = 20°.",
    "easy",
  );

  addQuestion(
    "calc-i30",
    "optics-reflection-calculation",
    "Góc tới bằng 30°. Góc phản xạ bằng bao nhiêu?",
    30,
    [
      60,
      15,
      90,
    ],
    "Góc phản xạ bằng góc tới nên r = 30°.",
    "easy",
  );

  addQuestion(
    "calc-i45",
    "optics-reflection-calculation",
    "Một tia sáng có góc tới 45°. Góc phản xạ bằng bao nhiêu?",
    45,
    [
      90,
      22.5,
      135,
    ],
    "Theo định luật phản xạ, r = i = 45°.",
    "easy",
  );

  addQuestion(
    "calc-i60",
    "optics-reflection-calculation",
    "Nếu góc tới là 60° thì góc phản xạ là bao nhiêu?",
    60,
    [
      30,
      120,
      90,
    ],
    "r = i nên góc phản xạ bằng 60°.",
    "easy",
  );

  addQuestion(
    "calc-r25",
    "optics-reflection-calculation",
    "Góc phản xạ của một tia sáng trên gương phẳng là 25°. Góc tới bằng bao nhiêu?",
    25,
    [
      50,
      65,
      12.5,
    ],
    "Do i = r nên góc tới bằng 25°.",
    "easy",
  );

  addQuestion(
    "calc-r70",
    "optics-reflection-calculation",
    "Góc phản xạ bằng 70°. Góc tới bằng bao nhiêu?",
    70,
    [
      20,
      35,
      140,
    ],
    "Theo định luật phản xạ, i = r = 70°.",
    "easy",
  );

  /* =====================================================
     8. GÓC VỚI MẶT GƯƠNG
  ===================================================== */

  addQuestion(
    "mirror-angle-i30",
    "optics-reflection-mirror-angle",
    "Tia tới tạo với pháp tuyến góc 30°. Tia tới tạo với mặt gương góc bao nhiêu?",
    60,
    [
      30,
      90,
      120,
    ],
    "Pháp tuyến vuông góc với gương nên góc giữa tia tới và mặt gương là 90° - 30° = 60°.",
    "medium",
  );

  addQuestion(
    "mirror-angle-i40",
    "optics-reflection-mirror-angle",
    "Góc tới bằng 40°. Góc giữa tia tới và mặt gương bằng bao nhiêu?",
    50,
    [
      40,
      80,
      130,
    ],
    "Góc với mặt gương bằng 90° - i = 50°.",
    "medium",
  );

  addQuestion(
    "mirror-angle-i65",
    "optics-reflection-mirror-angle",
    "Một tia sáng có góc tới 65°. Góc giữa tia tới và mặt gương là bao nhiêu?",
    25,
    [
      65,
      115,
      130,
    ],
    "Góc giữa tia tới và gương bằng 90° - 65° = 25°.",
    "medium",
  );

  addQuestion(
    "from-mirror-angle20",
    "optics-reflection-mirror-angle",
    "Tia tới tạo với mặt gương một góc 20°. Góc tới bằng bao nhiêu?",
    70,
    [
      20,
      40,
      110,
    ],
    "Góc tới được đo với pháp tuyến nên i = 90° - 20° = 70°.",
    "medium",
  );

  addQuestion(
    "from-mirror-angle35",
    "optics-reflection-mirror-angle",
    "Tia tới hợp với mặt gương góc 35°. Góc phản xạ bằng bao nhiêu?",
    55,
    [
      35,
      70,
      145,
    ],
    "i = 90° - 35° = 55°, do đó r = 55°.",
    "medium",
  );

  addQuestion(
    "reflected-mirror-angle50",
    "optics-reflection-mirror-angle",
    "Tia phản xạ hợp với mặt gương góc 50°. Góc phản xạ bằng bao nhiêu?",
    40,
    [
      50,
      100,
      130,
    ],
    "Góc phản xạ đo với pháp tuyến nên r = 90° - 50° = 40°.",
    "medium",
  );

  /* =====================================================
     9. GÓC GIỮA TIA TỚI VÀ TIA PHẢN XẠ
  ===================================================== */

  addQuestion(
    "ray-angle-i20",
    "optics-reflection-ray-angle",
    "Góc tới bằng 20°. Góc nhỏ giữa tia tới và tia phản xạ bằng bao nhiêu?",
    40,
    [
      20,
      70,
      140,
    ],
    "Do i = r nên góc nhỏ giữa tia tới và tia phản xạ bằng i + r = 40°.",
    "medium",
  );

  addQuestion(
    "ray-angle-i30",
    "optics-reflection-ray-angle",
    "Nếu góc tới bằng 30° thì góc nhỏ giữa tia tới và tia phản xạ bằng bao nhiêu?",
    60,
    [
      30,
      90,
      120,
    ],
    "Góc giữa hai tia bằng 2i = 60°.",
    "medium",
  );

  addQuestion(
    "ray-angle-i45",
    "optics-reflection-ray-angle",
    "Góc tới bằng 45°. Góc nhỏ giữa tia tới và tia phản xạ bằng bao nhiêu?",
    90,
    [
      45,
      135,
      180,
    ],
    "Góc giữa hai tia bằng 2 × 45° = 90°.",
    "medium",
  );

  addQuestion(
    "ray-angle-i60",
    "optics-reflection-ray-angle",
    "Góc tới bằng 60°. Góc nhỏ giữa tia tới và tia phản xạ bằng bao nhiêu?",
    120,
    [
      60,
      30,
      90,
    ],
    "Góc giữa tia tới và tia phản xạ bằng 2i = 120°.",
    "medium",
  );

  addQuestion(
    "ray-angle40-find-i",
    "optics-reflection-ray-angle",
    "Góc nhỏ giữa tia tới và tia phản xạ bằng 40°. Góc tới bằng bao nhiêu?",
    20,
    [
      40,
      80,
      140,
    ],
    "Do góc giữa hai tia bằng 2i nên i = 40°/2 = 20°.",
    "medium",
  );

  addQuestion(
    "ray-angle100-find-i",
    "optics-reflection-ray-angle",
    "Góc nhỏ giữa tia tới và tia phản xạ bằng 100°. Góc phản xạ bằng bao nhiêu?",
    50,
    [
      100,
      80,
      25,
    ],
    "2i = 100° nên i = 50°. Vì r = i nên r = 50°.",
    "medium",
  );

  /* =====================================================
     10. TỚI VUÔNG GÓC
  ===================================================== */

  addQuestion(
    "normal-incidence-angle",
    "optics-normal-incidence",
    "Một tia sáng chiếu vuông góc với mặt gương. Góc tới bằng bao nhiêu?",
    0,
    [
      90,
      45,
      180,
    ],
    "Tia tới vuông góc mặt gương nghĩa là tia tới trùng với pháp tuyến nên i = 0°.",
    "easy",
  );

  addQuestion(
    "normal-incidence-reflection",
    "optics-normal-incidence",
    "Tia sáng tới vuông góc với gương phẳng sẽ phản xạ theo hướng nào?",
    "Trở lại theo đường cũ",
    [
      "Song song với mặt gương",
      "Lệch 90° so với tia tới",
      "Không có tia phản xạ",
    ],
    "Khi i = 0° thì r = 0°, vì vậy tia phản xạ đi ngược lại trên cùng đường truyền.",
    "medium",
  );

  addQuestion(
    "normal-incidence-r",
    "optics-normal-incidence",
    "Khi tia tới trùng với pháp tuyến của gương, góc phản xạ bằng bao nhiêu?",
    0,
    [
      45,
      90,
      180,
    ],
    "i = 0° nên theo định luật phản xạ r = 0°.",
    "easy",
  );

  /* =====================================================
     11. PHẢN XẠ GƯƠNG - PHẢN XẠ KHUẾCH TÁN
  ===================================================== */

  addQuestion(
    "specular-reflection",
    "optics-specular-reflection",
    "Phản xạ trên một bề mặt rất nhẵn thường được gọi là gì?",
    "Phản xạ gương",
    [
      "Khúc xạ",
      "Tán sắc",
      "Nhiễu xạ âm",
    ],
    "Bề mặt nhẵn tạo phản xạ có hướng rõ ràng, gọi là phản xạ gương.",
    "easy",
  );

  addQuestion(
    "diffuse-reflection",
    "optics-diffuse-reflection",
    "Ánh sáng chiếu vào bề mặt gồ ghề rồi bị phản xạ theo nhiều hướng được gọi là gì?",
    "Phản xạ khuếch tán",
    [
      "Phản xạ toàn phần",
      "Khúc xạ",
      "Hội tụ",
    ],
    "Các phần nhỏ của bề mặt có pháp tuyến khác nhau nên ánh sáng bị phản xạ theo nhiều hướng.",
    "medium",
  );

  addQuestion(
    "diffuse-law",
    "optics-diffuse-reflection",
    "Trong phản xạ khuếch tán, định luật phản xạ ánh sáng có còn đúng tại từng điểm nhỏ trên bề mặt không?",
    "Có",
    [
      "Không",
      "Chỉ đúng với ánh sáng đỏ",
      "Chỉ đúng trong chân không",
    ],
    "Mỗi phần rất nhỏ của bề mặt vẫn tuân theo i = r đối với pháp tuyến cục bộ tại đó.",
    "hard",
  );

  addQuestion(
    "rough-surface-directions",
    "optics-diffuse-reflection",
    "Vì sao bề mặt gồ ghề phản xạ ánh sáng theo nhiều hướng?",
    "Các phần nhỏ của bề mặt có hướng pháp tuyến khác nhau",
    [
      "Định luật phản xạ bị mất",
      "Ánh sáng tự đổi màu",
      "Tốc độ ánh sáng bằng 0 trên bề mặt",
    ],
    "Mỗi phần nhỏ vẫn phản xạ theo định luật phản xạ nhưng pháp tuyến khác nhau làm tia phản xạ đi theo nhiều hướng.",
    "hard",
  );

  addQuestion(
    "see-paper",
    "optics-diffuse-reflection",
    "Ta có thể nhìn thấy một tờ giấy từ nhiều hướng khác nhau chủ yếu nhờ hiện tượng nào?",
    "Phản xạ khuếch tán",
    [
      "Tờ giấy tự phát sáng mạnh",
      "Phản xạ toàn phần trong giấy",
      "Tán sắc thành cầu vồng",
    ],
    "Bề mặt giấy phản xạ ánh sáng theo nhiều hướng nên người quan sát ở nhiều vị trí có thể nhìn thấy giấy.",
    "medium",
  );

  /* =====================================================
     12. GƯƠNG PHẲNG
  ===================================================== */

  addQuestion(
    "plane-mirror-definition",
    "optics-plane-mirror",
    "Gương phẳng là gương có bề mặt phản xạ có dạng nào?",
    "Mặt phẳng",
    [
      "Mặt cầu bắt buộc",
      "Mặt trụ bắt buộc",
      "Mặt parabol bắt buộc",
    ],
    "Gương phẳng có bề mặt phản xạ phẳng.",
    "easy",
  );

  addQuestion(
    "plane-image-type",
    "optics-plane-mirror-image",
    "Ảnh của một vật qua gương phẳng là loại ảnh nào?",
    "Ảnh ảo",
    [
      "Ảnh thật",
      "Không có ảnh",
      "Luôn là ảnh thật nhỏ hơn vật",
    ],
    "Các tia phản xạ không thực sự gặp nhau phía sau gương; đường kéo dài của chúng mới gặp nhau nên ảnh là ảnh ảo.",
    "easy",
  );

  addQuestion(
    "plane-image-size",
    "optics-plane-mirror-image",
    "So với vật, ảnh tạo bởi gương phẳng có kích thước như thế nào?",
    "Bằng vật",
    [
      "Luôn lớn gấp đôi",
      "Luôn nhỏ một nửa",
      "Kích thước bằng 0",
    ],
    "Gương phẳng tạo ảnh có kích thước bằng kích thước của vật.",
    "easy",
  );

  addQuestion(
    "plane-image-orientation",
    "optics-plane-mirror-image",
    "Ảnh của một vật thẳng đứng qua gương phẳng có chiều như thế nào so với vật?",
    "Cùng chiều",
    [
      "Ngược chiều trên dưới",
      "Luôn nằm ngang",
      "Không xác định",
    ],
    "Ảnh qua gương phẳng cùng chiều với vật.",
    "easy",
  );

  addQuestion(
    "plane-image-distance",
    "optics-plane-mirror-image",
    "Khoảng cách từ ảnh đến gương phẳng có quan hệ thế nào với khoảng cách từ vật đến gương?",
    "Bằng nhau",
    [
      "Ảnh cách gương gấp đôi vật",
      "Ảnh luôn nằm sát gương",
      "Ảnh cách gương bằng một nửa vật",
    ],
    "Vật và ảnh đối xứng nhau qua mặt gương nên khoảng cách tới gương bằng nhau.",
    "easy",
  );

  addQuestion(
    "plane-image-symmetry",
    "optics-plane-mirror-image",
    "Vật và ảnh của nó qua gương phẳng có quan hệ hình học nào?",
    "Đối xứng nhau qua mặt gương",
    [
      "Trùng nhau trong mọi trường hợp",
      "Vuông góc với nhau",
      "Không có quan hệ",
    ],
    "Ảnh qua gương phẳng là hình đối xứng của vật qua mặt gương.",
    "medium",
  );

  addQuestion(
    "plane-image-screen",
    "optics-plane-mirror-image",
    "Có thể hứng trực tiếp ảnh tạo bởi gương phẳng trên màn chắn không?",
    "Không",
    [
      "Có",
      "Chỉ khi vật màu trắng",
      "Chỉ khi gương đặt nằm ngang",
    ],
    "Ảnh của gương phẳng là ảnh ảo nên không thể hứng trực tiếp trên màn.",
    "easy",
  );

  addQuestion(
    "plane-image-behind",
    "optics-plane-mirror-image",
    "Ảnh của vật qua gương phẳng có vị trí biểu kiến ở đâu?",
    "Phía sau gương",
    [
      "Trên bề mặt vật",
      "Luôn phía trên gương",
      "Bên trong mắt người",
    ],
    "Các tia phản xạ có đường kéo dài gặp nhau phía sau gương nên ảnh được nhìn thấy ở phía sau gương.",
    "easy",
  );

  /* =====================================================
     13. TÍNH KHOẢNG CÁCH VẬT - ẢNH
  ===================================================== */

  addQuestion(
    "distance-object10",
    "optics-plane-mirror-distance",
    "Một vật đặt cách gương phẳng 10 cm. Ảnh của vật cách gương bao nhiêu?",
    10,
    [
      5,
      20,
      30,
    ],
    "Ảnh qua gương phẳng cách gương một khoảng bằng khoảng cách từ vật tới gương.",
    "easy",
  );

  addQuestion(
    "distance-object25",
    "optics-plane-mirror-distance",
    "Một vật cách gương phẳng 25 cm. Khoảng cách từ ảnh tới gương là bao nhiêu?",
    25,
    [
      12.5,
      50,
      75,
    ],
    "Khoảng cách ảnh-gương bằng khoảng cách vật-gương nên bằng 25 cm.",
    "easy",
  );

  addQuestion(
    "object-image-distance10",
    "optics-plane-mirror-distance",
    "Một vật đặt cách gương phẳng 10 cm. Khoảng cách giữa vật và ảnh của nó là bao nhiêu?",
    20,
    [
      10,
      5,
      40,
    ],
    "Vật cách gương 10 cm và ảnh cách gương 10 cm ở phía đối diện nên khoảng cách vật-ảnh là 20 cm.",
    "medium",
  );

  addQuestion(
    "object-image-distance30",
    "optics-plane-mirror-distance",
    "Một vật cách gương phẳng 30 cm. Khoảng cách giữa vật và ảnh là bao nhiêu?",
    60,
    [
      30,
      15,
      90,
    ],
    "Khoảng cách vật-ảnh bằng 2 lần khoảng cách vật-gương: 2 × 30 = 60 cm.",
    "medium",
  );

  addQuestion(
    "find-object-from-image-distance",
    "optics-plane-mirror-distance",
    "Khoảng cách giữa một vật và ảnh của nó qua gương phẳng là 80 cm. Vật cách gương bao nhiêu?",
    40,
    [
      80,
      20,
      160,
    ],
    "Khoảng cách vật-ảnh bằng 2d nên d = 80/2 = 40 cm.",
    "medium",
  );

  addQuestion(
    "find-object120",
    "optics-plane-mirror-distance",
    "Vật và ảnh qua gương phẳng cách nhau 120 cm. Khoảng cách từ vật đến gương là bao nhiêu?",
    60,
    [
      120,
      240,
      30,
    ],
    "Gương nằm chính giữa vật và ảnh nên khoảng cách vật-gương bằng 120/2 = 60 cm.",
    "medium",
  );

  /* =====================================================
     14. VẬT DI CHUYỂN SO VỚI GƯƠNG
  ===================================================== */

  addQuestion(
    "move-toward10",
    "optics-plane-mirror-motion",
    "Một người tiến lại gần gương phẳng 10 cm. Ảnh của người đó tiến lại gần gương bao nhiêu?",
    10,
    [
      5,
      20,
      0,
    ],
    "Ảnh luôn cách gương một khoảng bằng khoảng cách vật tới gương nên ảnh cũng tiến gần gương 10 cm.",
    "medium",
  );

  addQuestion(
    "move-away15",
    "optics-plane-mirror-motion",
    "Một vật dịch ra xa gương phẳng 15 cm. Ảnh của nó dịch ra xa gương bao nhiêu?",
    15,
    [
      30,
      7.5,
      0,
    ],
    "Ảnh đối xứng với vật qua gương nên dịch chuyển cùng độ lớn so với gương.",
    "medium",
  );

  addQuestion(
    "object-image-close20",
    "optics-plane-mirror-motion",
    "Một người tiến lại gần gương phẳng 20 cm. Khoảng cách giữa người và ảnh giảm bao nhiêu?",
    40,
    [
      20,
      10,
      80,
    ],
    "Người tiến 20 cm về phía gương và ảnh đối xứng cũng tiến 20 cm về phía gương nên khoảng cách vật-ảnh giảm 40 cm.",
    "hard",
  );

  addQuestion(
    "object-image-away12",
    "optics-plane-mirror-motion",
    "Một vật dịch ra xa gương phẳng 12 cm. Khoảng cách giữa vật và ảnh tăng bao nhiêu?",
    24,
    [
      12,
      6,
      48,
    ],
    "Vật và ảnh mỗi bên tăng khoảng cách với gương 12 cm nên khoảng cách giữa chúng tăng 24 cm.",
    "hard",
  );

  /* =====================================================
     15. GƯƠNG PHẲNG - SUY LUẬN
  ===================================================== */

  addQuestion(
    "mirror-halfway",
    "optics-plane-mirror-reasoning",
    "Một vật và ảnh của nó qua gương phẳng cách nhau 2 m. Gương nằm ở vị trí nào trên đoạn nối vật và ảnh?",
    "Chính giữa vật và ảnh",
    [
      "Trùng với vật",
      "Trùng với ảnh",
      "Cách vật gấp ba lần cách ảnh",
    ],
    "Vật và ảnh cách đều mặt gương nên gương nằm chính giữa.",
    "medium",
  );

  addQuestion(
    "image-real-rays",
    "optics-plane-mirror-reasoning",
    "Các tia sáng phản xạ từ gương phẳng có thực sự đi qua vị trí ảnh phía sau gương không?",
    "Không",
    [
      "Có",
      "Chỉ vào ban đêm",
      "Chỉ khi vật sát gương",
    ],
    "Ảnh là ảnh ảo; chỉ đường kéo dài của các tia phản xạ gặp nhau tại vị trí ảnh.",
    "medium",
  );

  addQuestion(
    "image-ray-extension",
    "optics-plane-mirror-reasoning",
    "Vị trí ảnh ảo qua gương phẳng được xác định bởi giao điểm của những đường nào?",
    "Đường kéo dài của các tia phản xạ",
    [
      "Các tia tới trước khi gặp gương",
      "Các pháp tuyến bất kỳ",
      "Các tia âm thanh",
    ],
    "Mắt suy ngược các tia phản xạ thành đường thẳng phía sau gương; các đường kéo dài gặp nhau tại ảnh.",
    "medium",
  );

  addQuestion(
    "mirror-image-size-distance",
    "optics-plane-mirror-reasoning",
    "Khi một người tiến lại gần gương phẳng, kích thước thật của ảnh qua gương thay đổi thế nào?",
    "Không đổi",
    [
      "Tăng gấp đôi",
      "Giảm còn một nửa",
      "Tăng vô hạn",
    ],
    "Độ phóng đại của gương phẳng bằng 1 nên kích thước ảnh luôn bằng kích thước vật.",
    "medium",
  );

  /* =====================================================
     16. ĐỔI HƯỚNG TIA PHẢN XẠ
  ===================================================== */

  addQuestion(
    "rotate-mirror5",
    "optics-reflection-mirror-rotation",
    "Giữ tia tới cố định. Nếu quay gương phẳng một góc 5° thì tia phản xạ quay một góc bao nhiêu?",
    10,
    [
      5,
      2.5,
      20,
    ],
    "Khi gương quay một góc α và tia tới giữ cố định, tia phản xạ quay góc 2α.",
    "hard",
  );

  addQuestion(
    "rotate-mirror10",
    "optics-reflection-mirror-rotation",
    "Tia tới được giữ cố định. Gương phẳng quay 10°. Tia phản xạ quay bao nhiêu độ?",
    20,
    [
      10,
      5,
      40,
    ],
    "Tia phản xạ quay góc bằng hai lần góc quay của gương: 2 × 10° = 20°.",
    "hard",
  );

  addQuestion(
    "rotate-mirror15",
    "optics-reflection-mirror-rotation",
    "Một gương phẳng quay 15° trong khi phương tia tới không đổi. Phương tia phản xạ thay đổi bao nhiêu độ?",
    30,
    [
      15,
      7.5,
      45,
    ],
    "Độ quay của tia phản xạ bằng 2α = 30°.",
    "hard",
  );

  addQuestion(
    "reflection-rotate-find-mirror",
    "optics-reflection-mirror-rotation",
    "Tia phản xạ quay 40° khi tia tới được giữ cố định. Gương đã quay một góc bao nhiêu?",
    20,
    [
      40,
      80,
      10,
    ],
    "Vì tia phản xạ quay 2α nên α = 40°/2 = 20°.",
    "hard",
  );

  /* =====================================================
     17. CÂU HỎI TỔNG HỢP
  ===================================================== */

  addQuestion(
    "combined-mirror30",
    "optics-reflection-combined",
    "Một tia sáng hợp với mặt gương góc 30°. Góc nhỏ giữa tia tới và tia phản xạ bằng bao nhiêu?",
    120,
    [
      60,
      30,
      90,
    ],
    "Góc tới i = 90° - 30° = 60°. Góc nhỏ giữa tia tới và tia phản xạ bằng 2i = 120°.",
    "hard",
  );

  addQuestion(
    "combined-ray80",
    "optics-reflection-combined",
    "Góc nhỏ giữa tia tới và tia phản xạ là 80°. Tia tới hợp với mặt gương góc bao nhiêu?",
    50,
    [
      40,
      80,
      20,
    ],
    "2i = 80° nên i = 40°. Góc giữa tia tới và mặt gương bằng 90° - 40° = 50°.",
    "hard",
  );

  addQuestion(
    "combined-ray140",
    "optics-reflection-combined",
    "Góc nhỏ giữa tia tới và tia phản xạ bằng 140°. Góc giữa tia phản xạ và mặt gương bằng bao nhiêu?",
    20,
    [
      70,
      40,
      140,
    ],
    "2i = 140° nên i = r = 70°. Góc giữa tia phản xạ và gương bằng 90° - 70° = 20°.",
    "hard",
  );

  addQuestion(
    "combined-mirror55",
    "optics-reflection-combined",
    "Tia phản xạ tạo với mặt gương góc 55°. Góc nhỏ giữa tia tới và tia phản xạ bằng bao nhiêu?",
    70,
    [
      55,
      110,
      35,
    ],
    "r = 90° - 55° = 35°. Vì i = r nên góc giữa hai tia bằng 2 × 35° = 70°.",
    "hard",
  );

  addQuestion(
    "combined-object-image",
    "optics-plane-mirror-combined",
    "Một người đứng cách gương phẳng 1,5 m. Khoảng cách từ người đến ảnh của mình là bao nhiêu?",
    3,
    [
      1.5,
      0.75,
      4.5,
    ],
    "Ảnh cách gương 1,5 m nên khoảng cách người-ảnh là 1,5 + 1,5 = 3 m.",
    "medium",
  );

  addQuestion(
    "combined-move",
    "optics-plane-mirror-combined",
    "Một người ban đầu đứng cách gương phẳng 2 m rồi tiến lại gần gương 0,5 m. Khoảng cách giữa người và ảnh sau đó là bao nhiêu?",
    3,
    [
      1.5,
      2,
      4,
    ],
    "Sau khi di chuyển, người cách gương 1,5 m. Ảnh cũng cách gương 1,5 m nên người và ảnh cách nhau 3 m.",
    "hard",
  );

  addQuestion(
    "combined-distance-change",
    "optics-plane-mirror-combined",
    "Một vật và ảnh của nó qua gương phẳng ban đầu cách nhau 100 cm. Vật tiến lại gần gương 15 cm. Khoảng cách mới giữa vật và ảnh là bao nhiêu?",
    70,
    [
      85,
      55,
      130,
    ],
    "Ban đầu vật cách gương 50 cm. Sau khi tiến 15 cm, vật cách gương 35 cm nên vật và ảnh cách nhau 70 cm.",
    "hard",
  );

  addQuestion(
    "reflection-core-rule",
    "optics-reflection-summary",
    "Quy tắc quan trọng nhất để dựng tia phản xạ trên gương phẳng là gì?",
    "Dựng pháp tuyến tại điểm tới rồi sử dụng i = r",
    [
      "Cho tia phản xạ luôn song song với gương",
      "Cho tia phản xạ luôn vuông góc với tia tới",
      "Cho góc phản xạ luôn bằng 90°",
    ],
    "Dựng pháp tuyến tại điểm tới rồi vẽ tia phản xạ ở phía bên kia pháp tuyến sao cho góc phản xạ bằng góc tới.",
    "medium",
  );

  return questions;
}

/* =========================================================
   QUANG HỌC - BLOCK 4
   KHÚC XẠ ÁNH SÁNG - CHIẾT SUẤT - ĐỊNH LUẬT SNELL
========================================================= */

function generateOpticsBlock4Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-optics-b4-${id}`,
        topic: "optics",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. KHÁI NIỆM KHÚC XẠ
  ===================================================== */

  addQuestion(
    "refraction-definition",
    "optics-refraction-concept",
    "Hiện tượng tia sáng đổi hướng khi truyền xiên qua mặt phân cách giữa hai môi trường trong suốt được gọi là gì?",
    "Khúc xạ ánh sáng",
    [
      "Phản xạ âm",
      "Nhiễm điện",
      "Đối lưu",
    ],
    "Khúc xạ ánh sáng là hiện tượng tia sáng đổi hướng khi truyền xiên qua mặt phân cách giữa hai môi trường trong suốt.",
    "easy",
  );

  addQuestion(
    "refraction-interface",
    "optics-refraction-concept",
    "Khúc xạ ánh sáng thường xảy ra khi ánh sáng truyền qua đâu?",
    "Mặt phân cách giữa hai môi trường trong suốt",
    [
      "Một vật hoàn toàn không cho ánh sáng truyền qua",
      "Nguồn âm đang dao động",
      "Một dây dẫn điện",
    ],
    "Khúc xạ xảy ra khi ánh sáng truyền từ môi trường trong suốt này sang môi trường trong suốt khác.",
    "easy",
  );

  addQuestion(
    "refraction-example",
    "optics-refraction-concept",
    "Hiện tượng chiếc đũa cắm nghiêng trong cốc nước trông như bị gãy tại mặt nước chủ yếu liên quan đến hiện tượng nào?",
    "Khúc xạ ánh sáng",
    [
      "Phản xạ âm",
      "Cộng hưởng",
      "Nhiễm điện",
    ],
    "Ánh sáng từ phần đũa trong nước bị khúc xạ khi truyền từ nước ra không khí.",
    "easy",
  );

  addQuestion(
    "refraction-pool",
    "optics-refraction-concept",
    "Một bể nước trong thường trông nông hơn độ sâu thật chủ yếu do hiện tượng nào?",
    "Khúc xạ ánh sáng",
    [
      "Phản xạ âm",
      "Dẫn nhiệt",
      "Cảm ứng điện từ",
    ],
    "Ánh sáng từ đáy bể bị khúc xạ khi truyền từ nước ra không khí làm đáy có vị trí biểu kiến cao hơn.",
    "medium",
  );

  addQuestion(
    "refraction-fish",
    "optics-refraction-concept",
    "Khi quan sát cá dưới nước từ trên bờ, vị trí nhìn thấy của cá có thể khác vị trí thật chủ yếu do hiện tượng nào?",
    "Khúc xạ ánh sáng",
    [
      "Giao thoa âm",
      "Đối lưu",
      "Nhiễm từ",
    ],
    "Ánh sáng từ cá truyền từ nước sang không khí bị khúc xạ nên vị trí biểu kiến khác vị trí thật.",
    "medium",
  );

  /* =====================================================
     2. TIA TỚI - TIA KHÚC XẠ
  ===================================================== */

  addQuestion(
    "refracted-ray-definition",
    "optics-refraction-ray",
    "Tia sáng tiếp tục truyền trong môi trường thứ hai sau khi đi qua mặt phân cách được gọi là gì?",
    "Tia khúc xạ",
    [
      "Tia tới",
      "Pháp tuyến",
      "Tiêu tuyến",
    ],
    "Tia khúc xạ là tia sáng truyền trong môi trường thứ hai sau khi qua mặt phân cách.",
    "easy",
  );

  addQuestion(
    "incident-ray-refraction",
    "optics-refraction-ray",
    "Trong hiện tượng khúc xạ, tia sáng truyền đến mặt phân cách được gọi là gì?",
    "Tia tới",
    [
      "Tia khúc xạ",
      "Tia ló ảo",
      "Tiêu điểm",
    ],
    "Tia tới là tia sáng truyền tới mặt phân cách.",
    "easy",
  );

  addQuestion(
    "refraction-point",
    "optics-refraction-ray",
    "Điểm tia tới gặp mặt phân cách giữa hai môi trường được gọi là gì?",
    "Điểm tới",
    [
      "Tiêu điểm",
      "Quang tâm",
      "Điểm cực",
    ],
    "Điểm tới là giao điểm của tia tới với mặt phân cách.",
    "easy",
  );

  addQuestion(
    "refraction-normal",
    "optics-refraction-ray",
    "Pháp tuyến tại điểm tới có phương như thế nào so với mặt phân cách?",
    "Vuông góc",
    [
      "Song song",
      "Trùng hoàn toàn",
      "Luôn tạo góc 45°",
    ],
    "Pháp tuyến được dựng vuông góc với mặt phân cách tại điểm tới.",
    "easy",
  );

  /* =====================================================
     3. GÓC TỚI - GÓC KHÚC XẠ
  ===================================================== */

  addQuestion(
    "incidence-angle-definition",
    "optics-refraction-angle",
    "Trong hiện tượng khúc xạ, góc tới là góc giữa tia tới và đường nào?",
    "Pháp tuyến",
    [
      "Mặt phân cách",
      "Tia khúc xạ",
      "Mặt đất",
    ],
    "Góc tới được đo giữa tia tới và pháp tuyến tại điểm tới.",
    "easy",
  );

  addQuestion(
    "refraction-angle-definition",
    "optics-refraction-angle",
    "Góc khúc xạ là góc giữa tia khúc xạ và đường nào?",
    "Pháp tuyến",
    [
      "Mặt phân cách",
      "Tia tới",
      "Trục chính của gương",
    ],
    "Góc khúc xạ được đo giữa tia khúc xạ và pháp tuyến.",
    "easy",
  );

  addQuestion(
    "refraction-angle-symbol",
    "optics-refraction-angle",
    "Trong công thức khúc xạ n₁sin(i) = n₂sin(r), r biểu thị đại lượng nào?",
    "Góc khúc xạ",
    [
      "Góc phản xạ bắt buộc",
      "Bán kính đường tròn",
      "Khoảng cách tới gương",
    ],
    "Trong định luật Snell, i là góc tới và r là góc khúc xạ.",
    "easy",
  );

  addQuestion(
    "incidence-angle-symbol",
    "optics-refraction-angle",
    "Trong định luật khúc xạ, ký hiệu i thường dùng cho đại lượng nào?",
    "Góc tới",
    [
      "Góc khúc xạ",
      "Chiết suất",
      "Tiêu cự",
    ],
    "Ký hiệu i thường dùng cho góc tới.",
    "easy",
  );

  /* =====================================================
     4. TỚI VUÔNG GÓC
  ===================================================== */

  addQuestion(
    "normal-incidence",
    "optics-refraction-normal-incidence",
    "Tia sáng truyền vuông góc với mặt phân cách giữa hai môi trường. Tia truyền qua có bị lệch hướng không?",
    "Không",
    [
      "Có, luôn lệch 90°",
      "Có, luôn quay ngược lại",
      "Không thể truyền qua",
    ],
    "Khi tia tới trùng với pháp tuyến thì i = 0° và tia truyền qua không đổi phương.",
    "easy",
  );

  addQuestion(
    "normal-incidence-i",
    "optics-refraction-normal-incidence",
    "Một tia sáng tới vuông góc với mặt phân cách. Góc tới bằng bao nhiêu?",
    0,
    [
      90,
      45,
      180,
    ],
    "Tia tới vuông góc với mặt phân cách nghĩa là tia tới trùng pháp tuyến nên i = 0°.",
    "easy",
  );

  addQuestion(
    "normal-incidence-r",
    "optics-refraction-normal-incidence",
    "Nếu tia sáng tới vuông góc với mặt phân cách thì góc khúc xạ bằng bao nhiêu?",
    0,
    [
      90,
      45,
      180,
    ],
    "Với i = 0°, định luật Snell cho r = 0°.",
    "easy",
  );

  /* =====================================================
     5. CHIẾT SUẤT
  ===================================================== */

  addQuestion(
    "refractive-index-definition",
    "optics-refractive-index",
    "Chiết suất tuyệt đối n của một môi trường được xác định bằng công thức nào?",
    "n = c/v",
    [
      "n = v/c",
      "n = cv",
      "n = c + v",
    ],
    "Chiết suất tuyệt đối được xác định bởi n = c/v.",
    "easy",
  );

  addQuestion(
    "refractive-index-c",
    "optics-refractive-index",
    "Trong công thức n = c/v, c là gì?",
    "Tốc độ ánh sáng trong chân không",
    [
      "Tốc độ âm thanh",
      "Tiêu cự thấu kính",
      "Cường độ dòng điện",
    ],
    "c là tốc độ ánh sáng trong chân không.",
    "easy",
  );

  addQuestion(
    "refractive-index-v",
    "optics-refractive-index",
    "Trong công thức n = c/v, v biểu thị đại lượng nào?",
    "Tốc độ ánh sáng trong môi trường",
    [
      "Vận tốc của nguồn âm",
      "Thể tích môi trường",
      "Hiệu điện thế",
    ],
    "v là tốc độ truyền ánh sáng trong môi trường đang xét.",
    "easy",
  );

  addQuestion(
    "refractive-index-unit",
    "optics-refractive-index",
    "Chiết suất tuyệt đối có đơn vị không?",
    "Không có đơn vị",
    [
      "Có đơn vị m/s",
      "Có đơn vị N",
      "Có đơn vị Pa",
    ],
    "Chiết suất là tỉ số giữa hai tốc độ nên không có đơn vị.",
    "easy",
  );

  addQuestion(
    "refractive-index-vacuum",
    "optics-refractive-index",
    "Chiết suất tuyệt đối của chân không bằng bao nhiêu?",
    1,
    [
      0,
      2,
      3,
    ],
    "Trong chân không v = c nên n = c/c = 1.",
    "easy",
  );

  addQuestion(
    "refractive-index-air",
    "optics-refractive-index",
    "Trong nhiều bài toán quang học phổ thông, chiết suất của không khí thường được lấy xấp xỉ bằng bao nhiêu?",
    1,
    [
      1.5,
      2,
      3,
    ],
    "Chiết suất không khí rất gần 1 nên thường lấy n ≈ 1.",
    "easy",
  );

  addQuestion(
    "refractive-index-water",
    "optics-refractive-index",
    "Chiết suất của nước đối với ánh sáng nhìn thấy thường được lấy xấp xỉ bằng giá trị nào trong bài tập phổ thông?",
    "1,33",
    [
      "1,00",
      "2,50",
      "0,50",
    ],
    "Chiết suất của nước thường được lấy xấp xỉ 1,33.",
    "easy",
  );

  addQuestion(
    "refractive-index-glass",
    "optics-refractive-index",
    "Trong nhiều bài tập phổ thông, chiết suất của thủy tinh thường được lấy xấp xỉ giá trị nào?",
    "1,5",
    [
      "0,5",
      "1,0",
      "3,0",
    ],
    "Nhiều loại thủy tinh có chiết suất khoảng 1,5.",
    "easy",
  );

  /* =====================================================
     6. TỐC ĐỘ ÁNH SÁNG VÀ CHIẾT SUẤT
  ===================================================== */

  addQuestion(
    "index-speed-relation",
    "optics-refractive-index-speed",
    "Môi trường có chiết suất càng lớn thì tốc độ ánh sáng trong môi trường đó thường như thế nào?",
    "Càng nhỏ",
    [
      "Càng lớn",
      "Luôn bằng 0",
      "Không liên quan",
    ],
    "Do v = c/n nên n càng lớn thì v càng nhỏ.",
    "medium",
  );

  addQuestion(
    "speed-index-relation",
    "optics-refractive-index-speed",
    "Nếu tốc độ ánh sáng trong một môi trường giảm thì chiết suất tuyệt đối của môi trường đó thay đổi thế nào?",
    "Tăng",
    [
      "Giảm",
      "Luôn bằng 0",
      "Không đổi trong mọi trường hợp",
    ],
    "Theo n = c/v, khi v giảm thì n tăng.",
    "medium",
  );

  /* =====================================================
     7. TÍNH CHIẾT SUẤT n = c/v
  ===================================================== */

  const speedCases = [
    {
      key: "v300",
      speed: 300000000,
      n: 1,
    },
    {
      key: "v250",
      speed: 250000000,
      n: 1.2,
    },
    {
      key: "v240",
      speed: 240000000,
      n: 1.25,
    },
    {
      key: "v200",
      speed: 200000000,
      n: 1.5,
    },
    {
      key: "v150",
      speed: 150000000,
      n: 2,
    },
    {
      key: "v120",
      speed: 120000000,
      n: 2.5,
    },
    {
      key: "v100",
      speed: 100000000,
      n: 3,
    },
  ];

  for (const item of speedCases) {
    addQuestion(
      `index-calc-${item.key}`,
      "optics-refractive-index-calculation",
      `Tốc độ ánh sáng trong một môi trường là ${item.speed} m/s. ` +
        `Lấy tốc độ ánh sáng trong chân không c = 300000000 m/s. ` +
        `Chiết suất của môi trường bằng bao nhiêu?`,
      item.n,
      [
        item.n * 2,
        item.n / 2,
        item.n + 1,
      ],
      `n = c/v = 300000000/${item.speed} = ${item.n}.`,
      "medium",
    );
  }

  /* =====================================================
     8. TÌM TỐC ĐỘ ÁNH SÁNG v = c/n
  ===================================================== */

  const indexSpeedCases = [
    {
      key: "n1",
      n: 1,
      speed: 300000000,
    },
    {
      key: "n1-2",
      n: 1.2,
      speed: 250000000,
    },
    {
      key: "n1-25",
      n: 1.25,
      speed: 240000000,
    },
    {
      key: "n1-5",
      n: 1.5,
      speed: 200000000,
    },
    {
      key: "n2",
      n: 2,
      speed: 150000000,
    },
    {
      key: "n2-5",
      n: 2.5,
      speed: 120000000,
    },
    {
      key: "n3",
      n: 3,
      speed: 100000000,
    },
  ];

  for (const item of indexSpeedCases) {
    addQuestion(
      `speed-calc-${item.key}`,
      "optics-light-speed-calculation",
      `Một môi trường có chiết suất n = ${item.n}. ` +
        `Lấy c = 300000000 m/s. ` +
        `Tốc độ ánh sáng trong môi trường là bao nhiêu?`,
      `${item.speed} m/s`,
      [
        `${item.speed / 2} m/s`,
        `${item.speed * 2} m/s`,
        `${300000000 * item.n} m/s`,
      ],
      `v = c/n = 300000000/${item.n} = ${item.speed} m/s.`,
      "medium",
    );
  }

  /* =====================================================
     9. ĐỊNH LUẬT SNELL
  ===================================================== */

  addQuestion(
    "snell-formula",
    "optics-snell-law",
    "Công thức nào biểu diễn định luật khúc xạ ánh sáng giữa hai môi trường có chiết suất n₁ và n₂?",
    "n₁sin(i) = n₂sin(r)",
    [
      "n₁i = n₂r²",
      "n₁ + i = n₂ + r",
      "n₁sin(r) = n₂sin(i) trong mọi cách đánh số môi trường",
    ],
    "Định luật Snell được viết n₁sin(i) = n₂sin(r), với tia tới truyền từ môi trường 1 sang môi trường 2.",
    "medium",
  );

  addQuestion(
    "snell-ratio",
    "optics-snell-law",
    "Từ n₁sin(i) = n₂sin(r), tỉ số sin(i)/sin(r) bằng đại lượng nào?",
    "n₂/n₁",
    [
      "n₁/n₂",
      "n₁ + n₂",
      "n₁n₂",
    ],
    "Chia hai vế cho n₁sin(r) ta được sin(i)/sin(r) = n₂/n₁.",
    "medium",
  );

  addQuestion(
    "snell-same-index",
    "optics-snell-law",
    "Nếu hai môi trường có cùng chiết suất thì tia sáng truyền qua mặt phân cách có đặc điểm nào?",
    "Không bị lệch hướng",
    [
      "Luôn phản xạ hoàn toàn",
      "Luôn lệch 90°",
      "Không thể truyền qua",
    ],
    "Nếu n₁ = n₂ thì sin(i) = sin(r), do đó trong miền góc thông thường i = r và tia không đổi hướng.",
    "medium",
  );

  /* =====================================================
     10. MÔI TRƯỜNG CHIẾT QUANG HƠN
  ===================================================== */

  addQuestion(
    "more-refractive",
    "optics-refraction-direction",
    "Nếu môi trường 2 có chiết suất lớn hơn môi trường 1 thì môi trường 2 được xem là gì so với môi trường 1?",
    "Chiết quang hơn",
    [
      "Chiết quang kém hơn",
      "Hoàn toàn không truyền sáng",
      "Không thể so sánh",
    ],
    "Môi trường có chiết suất lớn hơn được gọi là chiết quang hơn.",
    "easy",
  );

  addQuestion(
    "less-refractive",
    "optics-refraction-direction",
    "Nếu n₁ < n₂ thì môi trường 1 có đặc điểm nào so với môi trường 2?",
    "Chiết quang kém hơn",
    [
      "Chiết quang hơn",
      "Có cùng chiết suất",
      "Không truyền ánh sáng",
    ],
    "Chiết suất nhỏ hơn tương ứng với môi trường chiết quang kém hơn.",
    "easy",
  );

  /* =====================================================
     11. KHÔNG KHÍ -> NƯỚC
  ===================================================== */

  addQuestion(
    "air-water-direction",
    "optics-refraction-direction",
    "Tia sáng truyền xiên từ không khí vào nước thường bị lệch theo hướng nào?",
    "Lại gần pháp tuyến",
    [
      "Ra xa pháp tuyến",
      "Luôn quay ngược lại",
      "Song song với mặt phân cách",
    ],
    "Nước có chiết suất lớn hơn không khí nên tia khúc xạ lệch lại gần pháp tuyến.",
    "easy",
  );

  addQuestion(
    "air-water-angle",
    "optics-refraction-direction",
    "Ánh sáng truyền xiên từ không khí vào nước. So sánh góc khúc xạ r với góc tới i.",
    "r < i",
    [
      "r > i",
      "r luôn bằng 90°",
      "r luôn bằng 2i",
    ],
    "Tia đi từ môi trường chiết quang kém sang môi trường chiết quang hơn nên lệch gần pháp tuyến, do đó r < i.",
    "medium",
  );

  addQuestion(
    "air-glass-direction",
    "optics-refraction-direction",
    "Tia sáng truyền xiên từ không khí vào thủy tinh thường có tia khúc xạ như thế nào?",
    "Lệch lại gần pháp tuyến",
    [
      "Lệch ra xa pháp tuyến",
      "Luôn trùng mặt phân cách",
      "Biến thành sóng âm",
    ],
    "Thủy tinh có chiết suất lớn hơn không khí nên tia khúc xạ gần pháp tuyến hơn.",
    "easy",
  );

  /* =====================================================
     12. NƯỚC -> KHÔNG KHÍ
  ===================================================== */

  addQuestion(
    "water-air-direction",
    "optics-refraction-direction",
    "Tia sáng truyền xiên từ nước ra không khí và vẫn xảy ra khúc xạ. Tia khúc xạ thường lệch theo hướng nào?",
    "Ra xa pháp tuyến",
    [
      "Lại gần pháp tuyến",
      "Luôn quay ngược lại",
      "Trùng pháp tuyến trong mọi trường hợp",
    ],
    "Ánh sáng đi từ môi trường có chiết suất lớn sang môi trường có chiết suất nhỏ nên tia khúc xạ lệch xa pháp tuyến.",
    "easy",
  );

  addQuestion(
    "water-air-angle",
    "optics-refraction-direction",
    "Khi ánh sáng truyền từ nước ra không khí và có tia khúc xạ, quan hệ thường gặp giữa góc khúc xạ r và góc tới i là gì?",
    "r > i",
    [
      "r < i",
      "r = 0 trong mọi trường hợp",
      "r = i/2 trong mọi trường hợp",
    ],
    "Khi truyền từ môi trường chiết quang hơn sang môi trường chiết quang kém, tia khúc xạ lệch xa pháp tuyến nên r > i.",
    "medium",
  );

  addQuestion(
    "glass-air-direction",
    "optics-refraction-direction",
    "Ánh sáng truyền xiên từ thủy tinh ra không khí, nếu vẫn có tia khúc xạ thì tia khúc xạ thường như thế nào?",
    "Lệch ra xa pháp tuyến",
    [
      "Lệch lại gần pháp tuyến",
      "Luôn trùng pháp tuyến",
      "Luôn phản xạ ngược chính xác",
    ],
    "Ánh sáng truyền từ thủy tinh có chiết suất lớn sang không khí có chiết suất nhỏ nên tia khúc xạ lệch xa pháp tuyến.",
    "medium",
  );

  /* =====================================================
     13. SO SÁNH GÓC
  ===================================================== */

  addQuestion(
    "compare-n2-greater",
    "optics-refraction-angle-comparison",
    "Một tia sáng truyền từ môi trường có n₁ = 1 sang môi trường có n₂ = 1,5. Với góc tới khác 0°, góc khúc xạ thường như thế nào so với góc tới?",
    "Nhỏ hơn góc tới",
    [
      "Lớn hơn góc tới",
      "Luôn bằng 90°",
      "Luôn gấp đôi góc tới",
    ],
    "n₂ > n₁ nên tia sáng lệch lại gần pháp tuyến, do đó r < i.",
    "medium",
  );

  addQuestion(
    "compare-n2-smaller",
    "optics-refraction-angle-comparison",
    "Một tia sáng truyền từ môi trường n₁ = 1,5 sang môi trường n₂ = 1. Nếu có tia khúc xạ và i > 0°, góc khúc xạ thường thế nào?",
    "Lớn hơn góc tới",
    [
      "Nhỏ hơn góc tới",
      "Luôn bằng 0°",
      "Luôn bằng một nửa góc tới",
    ],
    "n₂ < n₁ nên tia khúc xạ lệch ra xa pháp tuyến và r > i.",
    "medium",
  );

  /* =====================================================
     14. BÀI SNELL VỚI GÓC ĐẸP
  ===================================================== */

  addQuestion(
    "snell-air-medium-i30-r19",
    "optics-snell-calculation",
    "Ánh sáng truyền từ không khí có n₁ = 1 vào một môi trường có n₂ = 1,5 với góc tới 30°. Biết sin30° = 0,5. Giá trị sin của góc khúc xạ bằng bao nhiêu?",
    "1/3",
    [
      "3/4",
      "1/2",
      "2/3",
    ],
    "n₁sin(i) = n₂sin(r), nên sin(r) = 1 × 0,5 / 1,5 = 1/3.",
    "medium",
  );

  addQuestion(
    "snell-air-medium-i30-n2",
    "optics-snell-calculation",
    "Tia sáng truyền từ không khí vào môi trường có chiết suất 2 với góc tới 30°. Biết sin30° = 0,5. sin(r) bằng bao nhiêu?",
    "0,25",
    [
      "0,5",
      "1",
      "0,75",
    ],
    "sin(r) = n₁sin(i)/n₂ = 1 × 0,5/2 = 0,25.",
    "medium",
  );

  addQuestion(
    "snell-find-n2",
    "optics-snell-calculation",
    "Ánh sáng truyền từ không khí vào một môi trường. Biết sin(i) = 0,6 và sin(r) = 0,4. Lấy n₁ = 1. Chiết suất n₂ bằng bao nhiêu?",
    "1,5",
    [
      "0,67",
      "1,0",
      "2,0",
    ],
    "n₂ = n₁sin(i)/sin(r) = 1 × 0,6/0,4 = 1,5.",
    "medium",
  );

  addQuestion(
    "snell-find-n1",
    "optics-snell-calculation",
    "Một tia sáng truyền từ môi trường 1 sang môi trường 2. Biết n₂ = 1,5, sin(i) = 0,75 và sin(r) = 0,5. Chiết suất n₁ bằng bao nhiêu?",
    "1",
    [
      "1,5",
      "2",
      "0,5",
    ],
    "n₁ = n₂sin(r)/sin(i) = 1,5 × 0,5/0,75 = 1.",
    "medium",
  );

  addQuestion(
    "snell-find-sini",
    "optics-snell-calculation",
    "Ánh sáng truyền từ môi trường n₁ = 1 sang môi trường n₂ = 1,5. Nếu sin(r) = 0,4 thì sin(i) bằng bao nhiêu?",
    "0,6",
    [
      "0,4",
      "0,2",
      "0,9",
    ],
    "n₁sin(i) = n₂sin(r), nên sin(i) = 1,5 × 0,4 = 0,6.",
    "medium",
  );

  /* =====================================================
     15. CHIẾT SUẤT TỈ ĐỐI
  ===================================================== */

  addQuestion(
    "relative-index-formula",
    "optics-relative-refractive-index",
    "Chiết suất tỉ đối của môi trường 2 đối với môi trường 1 được tính bằng công thức nào?",
    "n₂₁ = n₂/n₁",
    [
      "n₂₁ = n₁/n₂",
      "n₂₁ = n₁ + n₂",
      "n₂₁ = n₁n₂",
    ],
    "Chiết suất tỉ đối của môi trường 2 đối với môi trường 1 bằng n₂/n₁.",
    "medium",
  );

  addQuestion(
    "relative-index-calc",
    "optics-relative-refractive-index",
    "Môi trường 1 có chiết suất 1,2 và môi trường 2 có chiết suất 1,8. Chiết suất tỉ đối của môi trường 2 đối với môi trường 1 bằng bao nhiêu?",
    "1,5",
    [
      "0,67",
      "3,0",
      "2,16",
    ],
    "n₂₁ = n₂/n₁ = 1,8/1,2 = 1,5.",
    "medium",
  );

  addQuestion(
    "relative-index-direction",
    "optics-relative-refractive-index",
    "Nếu chiết suất tỉ đối n₂₁ > 1 thì môi trường 2 có đặc điểm nào so với môi trường 1?",
    "Chiết quang hơn",
    [
      "Chiết quang kém hơn",
      "Có cùng chiết suất",
      "Không truyền được ánh sáng",
    ],
    "n₂₁ = n₂/n₁ > 1 nghĩa là n₂ > n₁.",
    "medium",
  );

  /* =====================================================
     16. BƯỚC SÓNG KHI KHÚC XẠ
  ===================================================== */

  addQuestion(
    "frequency-refraction",
    "optics-refraction-frequency",
    "Khi ánh sáng truyền từ môi trường này sang môi trường khác, tần số của ánh sáng thay đổi thế nào?",
    "Không đổi",
    [
      "Luôn tăng",
      "Luôn giảm",
      "Bằng 0",
    ],
    "Tần số do nguồn sáng quyết định và không đổi khi ánh sáng truyền qua mặt phân cách.",
    "medium",
  );

  addQuestion(
    "speed-refraction",
    "optics-refraction-frequency",
    "Khi ánh sáng truyền từ không khí vào thủy tinh, tốc độ truyền của ánh sáng thường thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Không đổi trong mọi môi trường",
      "Bằng 0",
    ],
    "Thủy tinh có chiết suất lớn hơn nên v = c/n nhỏ hơn.",
    "medium",
  );

  addQuestion(
    "wavelength-glass",
    "optics-refraction-frequency",
    "Ánh sáng truyền từ không khí vào thủy tinh. Tần số không đổi nhưng tốc độ giảm. Bước sóng thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Không đổi",
      "Tăng vô hạn",
    ],
    "Do v = fλ và f không đổi, tốc độ giảm thì bước sóng λ giảm.",
    "hard",
  );

  addQuestion(
    "wavelength-air",
    "optics-refraction-frequency",
    "Ánh sáng truyền từ thủy tinh ra không khí. Nếu tần số không đổi và tốc độ tăng thì bước sóng thay đổi thế nào?",
    "Tăng",
    [
      "Giảm",
      "Không đổi",
      "Bằng 0",
    ],
    "Theo v = fλ, khi f không đổi và v tăng thì λ tăng.",
    "hard",
  );

  /* =====================================================
     17. TÍNH BƯỚC SÓNG TRONG MÔI TRƯỜNG
     λ = λ0 / n
  ===================================================== */

  const wavelengthCases = [
    {
      lambda0: 600,
      n: 1.5,
      lambda: 400,
    },
    {
      lambda0: 500,
      n: 1.25,
      lambda: 400,
    },
    {
      lambda0: 600,
      n: 2,
      lambda: 300,
    },
    {
      lambda0: 450,
      n: 1.5,
      lambda: 300,
    },
    {
      lambda0: 700,
      n: 1.4,
      lambda: 500,
    },
  ];

  wavelengthCases.forEach(
    (item, index) => {
      addQuestion(
        `wavelength-${index}`,
        "optics-wavelength-calculation",
        `Một ánh sáng có bước sóng trong chân không là ${item.lambda0} nm. ` +
          `Ánh sáng truyền vào môi trường có chiết suất n = ${item.n}. ` +
          `Bước sóng trong môi trường bằng bao nhiêu?`,
        `${item.lambda} nm`,
        [
          `${item.lambda0} nm`,
          `${item.lambda * 2} nm`,
          `${item.lambda0 * item.n} nm`,
        ],
        `λ = λ₀/n = ${item.lambda0}/${item.n} = ${item.lambda} nm.`,
        "hard",
      );
    },
  );

  /* =====================================================
     18. GÓC GIỚI HẠN - KHÁI NIỆM
  ===================================================== */

  addQuestion(
    "critical-angle-condition",
    "optics-critical-angle",
    "Góc giới hạn liên quan đến trường hợp ánh sáng truyền theo chiều nào?",
    "Từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ",
    [
      "Chỉ từ chân không vào thủy tinh",
      "Chỉ từ không khí vào nước",
      "Giữa hai môi trường có chiết suất bằng nhau",
    ],
    "Góc giới hạn được xét khi ánh sáng truyền từ môi trường chiết quang hơn sang môi trường chiết quang kém hơn.",
    "medium",
  );

  addQuestion(
    "critical-angle-refracted",
    "optics-critical-angle",
    "Khi góc tới bằng góc giới hạn, góc khúc xạ bằng bao nhiêu?",
    90,
    [
      0,
      45,
      180,
    ],
    "Tại góc giới hạn, tia khúc xạ đi sát mặt phân cách nên r = 90°.",
    "medium",
  );

  addQuestion(
    "critical-angle-formula",
    "optics-critical-angle",
    "Khi ánh sáng truyền từ môi trường n₁ sang môi trường n₂ với n₁ > n₂, công thức tính góc giới hạn i₍gh₎ là gì?",
    "sin(i₍gh₎) = n₂/n₁",
    [
      "sin(i₍gh₎) = n₁/n₂",
      "i₍gh₎ = n₁ + n₂",
      "sin(i₍gh₎) = n₁n₂",
    ],
    "Tại góc giới hạn r = 90°, nên n₁sin(i₍gh₎) = n₂ và sin(i₍gh₎) = n₂/n₁.",
    "hard",
  );

  /* =====================================================
     19. PHẢN XẠ TOÀN PHẦN CƠ BẢN
  ===================================================== */

  addQuestion(
    "tir-definition",
    "optics-total-internal-reflection",
    "Phản xạ toàn phần là hiện tượng nào?",
    "Toàn bộ tia sáng bị phản xạ trở lại môi trường cũ",
    [
      "Toàn bộ ánh sáng biến thành âm thanh",
      "Tia sáng luôn truyền thẳng sang môi trường mới",
      "Ánh sáng bị hấp thụ hoàn toàn trong mọi trường hợp",
    ],
    "Trong phản xạ toàn phần, không còn tia khúc xạ truyền sang môi trường thứ hai theo mô hình lý tưởng.",
    "medium",
  );

  addQuestion(
    "tir-condition1",
    "optics-total-internal-reflection",
    "Một điều kiện cần để xảy ra phản xạ toàn phần là gì?",
    "Ánh sáng truyền từ môi trường chiết suất lớn sang môi trường chiết suất nhỏ",
    [
      "Ánh sáng luôn truyền từ không khí vào nước",
      "Hai môi trường phải có cùng chiết suất",
      "Góc tới phải bằng 0°",
    ],
    "Phản xạ toàn phần chỉ có thể xảy ra khi ánh sáng đi từ môi trường chiết quang hơn sang môi trường chiết quang kém hơn.",
    "medium",
  );

  addQuestion(
    "tir-condition2",
    "optics-total-internal-reflection",
    "Ngoài điều kiện n₁ > n₂, góc tới phải thỏa mãn điều kiện nào để xảy ra phản xạ toàn phần?",
    "Lớn hơn góc giới hạn",
    [
      "Nhỏ hơn góc giới hạn",
      "Luôn bằng 0°",
      "Luôn bằng 90°",
    ],
    "Phản xạ toàn phần xảy ra khi i > i₍gh₎.",
    "medium",
  );

  addQuestion(
    "tir-air-water",
    "optics-total-internal-reflection",
    "Ánh sáng truyền từ không khí vào nước có thể xảy ra phản xạ toàn phần tại mặt phân cách không khí - nước theo chiều truyền này không?",
    "Không",
    [
      "Có với mọi góc tới",
      "Có khi góc tới bằng 0°",
      "Luôn xảy ra",
    ],
    "Ánh sáng đang truyền từ môi trường chiết suất nhỏ sang môi trường chiết suất lớn nên không thỏa điều kiện phản xạ toàn phần.",
    "medium",
  );

  addQuestion(
    "tir-water-air",
    "optics-total-internal-reflection",
    "Ánh sáng truyền từ nước ra không khí có khả năng xảy ra phản xạ toàn phần không?",
    "Có, nếu góc tới lớn hơn góc giới hạn",
    [
      "Không bao giờ",
      "Có với mọi góc tới",
      "Chỉ khi góc tới bằng 0°",
    ],
    "Nước có chiết suất lớn hơn không khí nên nếu góc tới đủ lớn có thể xảy ra phản xạ toàn phần.",
    "medium",
  );

  /* =====================================================
     20. ỨNG DỤNG PHẢN XẠ TOÀN PHẦN
  ===================================================== */

  addQuestion(
    "fiber-optic",
    "optics-total-internal-reflection-application",
    "Sợi quang dẫn ánh sáng hiệu quả chủ yếu dựa trên hiện tượng nào?",
    "Phản xạ toàn phần",
    [
      "Phản xạ âm",
      "Đối lưu",
      "Cảm ứng điện từ",
    ],
    "Ánh sáng được giữ trong lõi sợi quang nhờ các lần phản xạ toàn phần.",
    "easy",
  );

  addQuestion(
    "fiber-core-index",
    "optics-total-internal-reflection-application",
    "Để hỗ trợ phản xạ toàn phần trong sợi quang, chiết suất của lõi thường có quan hệ thế nào với lớp vỏ?",
    "Lớn hơn chiết suất lớp vỏ",
    [
      "Nhỏ hơn chiết suất lớp vỏ",
      "Bắt buộc bằng 0",
      "Luôn bằng chính xác chiết suất không khí",
    ],
    "Lõi cần có chiết suất lớn hơn lớp vỏ để ánh sáng có thể phản xạ toàn phần tại biên lõi-vỏ.",
    "hard",
  );

  addQuestion(
    "fiber-use",
    "optics-total-internal-reflection-application",
    "Ứng dụng nào sau đây sử dụng sợi quang?",
    "Truyền tín hiệu thông tin bằng ánh sáng",
    [
      "Đo khối lượng bằng cân lò xo",
      "Tạo dòng điện bằng pin hóa học",
      "Đo áp suất bằng lực kế",
    ],
    "Sợi quang được sử dụng rộng rãi để truyền tín hiệu bằng ánh sáng.",
    "easy",
  );

  /* =====================================================
     21. GÓC GIỚI HẠN - TÍNH TOÁN
  ===================================================== */

  addQuestion(
    "critical-n2-n1-half",
    "optics-critical-angle-calculation",
    "Ánh sáng truyền từ môi trường có n₁ = 2 sang môi trường có n₂ = 1. sin của góc giới hạn bằng bao nhiêu?",
    "0,5",
    [
      "2",
      "1",
      "0,25",
    ],
    "sin(i₍gh₎) = n₂/n₁ = 1/2 = 0,5.",
    "medium",
  );

  addQuestion(
    "critical-angle30",
    "optics-critical-angle-calculation",
    "Một môi trường có n₁ = 2, môi trường bên ngoài có n₂ = 1. Biết sin30° = 0,5. Góc giới hạn bằng bao nhiêu?",
    "30°",
    [
      "60°",
      "45°",
      "90°",
    ],
    "sin(i₍gh₎) = 1/2 = 0,5 nên i₍gh₎ = 30°.",
    "medium",
  );

  addQuestion(
    "critical-n1-1-5",
    "optics-critical-angle-calculation",
    "Ánh sáng truyền từ thủy tinh có n₁ = 1,5 ra không khí có n₂ = 1. sin của góc giới hạn bằng bao nhiêu?",
    "2/3",
    [
      "3/2",
      "1/3",
      "1/2",
    ],
    "sin(i₍gh₎) = n₂/n₁ = 1/1,5 = 2/3.",
    "medium",
  );

  /* =====================================================
     22. BÀI SUY LUẬN TỔNG HỢP
  ===================================================== */

  addQuestion(
    "combined-index-speed",
    "optics-refraction-combined",
    "Hai môi trường A và B có chiết suất lần lượt là 1,2 và 1,6. Ánh sáng truyền chậm hơn trong môi trường nào?",
    "Môi trường B",
    [
      "Môi trường A",
      "Tốc độ bằng nhau",
      "Không thể xác định từ chiết suất",
    ],
    "v = c/n. Môi trường B có chiết suất lớn hơn nên ánh sáng truyền chậm hơn.",
    "medium",
  );

  addQuestion(
    "combined-bending",
    "optics-refraction-combined",
    "Tia sáng truyền từ môi trường A có n = 1,2 sang môi trường B có n = 1,6. Với góc tới khác 0°, tia khúc xạ lệch theo hướng nào?",
    "Lại gần pháp tuyến",
    [
      "Ra xa pháp tuyến",
      "Không bao giờ khúc xạ",
      "Luôn song song mặt phân cách",
    ],
    "Ánh sáng truyền sang môi trường có chiết suất lớn hơn nên tia khúc xạ lệch gần pháp tuyến.",
    "medium",
  );

  addQuestion(
    "combined-bending-reverse",
    "optics-refraction-combined",
    "Tia sáng truyền từ môi trường có n = 1,8 sang môi trường có n = 1,2. Nếu có tia khúc xạ, nó lệch như thế nào?",
    "Ra xa pháp tuyến",
    [
      "Lại gần pháp tuyến",
      "Luôn trùng pháp tuyến",
      "Không phụ thuộc chiết suất",
    ],
    "Ánh sáng truyền sang môi trường có chiết suất nhỏ hơn nên tia khúc xạ lệch xa pháp tuyến.",
    "medium",
  );

  addQuestion(
    "combined-frequency-speed",
    "optics-refraction-combined",
    "Ánh sáng đi từ không khí vào nước. Đại lượng nào không đổi khi ánh sáng qua mặt phân cách?",
    "Tần số",
    [
      "Tốc độ",
      "Bước sóng",
      "Hướng truyền trong mọi trường hợp",
    ],
    "Tần số ánh sáng không đổi khi truyền từ môi trường này sang môi trường khác.",
    "medium",
  );

  addQuestion(
    "combined-speed-wavelength",
    "optics-refraction-combined",
    "Ánh sáng truyền sang môi trường có chiết suất lớn hơn. Tần số không đổi. Tốc độ và bước sóng thay đổi thế nào?",
    "Tốc độ giảm và bước sóng giảm",
    [
      "Tốc độ tăng và bước sóng tăng",
      "Tốc độ giảm nhưng bước sóng tăng",
      "Cả hai luôn không đổi",
    ],
    "n tăng làm v = c/n giảm. Vì f không đổi và λ = v/f nên bước sóng cũng giảm.",
    "hard",
  );

  addQuestion(
    "combined-tir-check",
    "optics-refraction-combined",
    "Ánh sáng truyền từ môi trường n₁ = 1,5 sang môi trường n₂ = 1. Nếu góc tới lớn hơn góc giới hạn thì hiện tượng nào xảy ra theo mô hình lý tưởng?",
    "Phản xạ toàn phần",
    [
      "Tia khúc xạ lệch gần pháp tuyến",
      "Ánh sáng ngừng tồn tại",
      "Tia khúc xạ luôn có góc 45°",
    ],
    "Do n₁ > n₂ và i > i₍gh₎ nên xảy ra phản xạ toàn phần.",
    "hard",
  );

  return questions;
}

/* =========================================================
   QUANG HỌC - BLOCK 5
   THẤU KÍNH - TIÊU ĐIỂM - TẠO ẢNH - CÔNG THỨC THẤU KÍNH
========================================================= */

function generateOpticsBlock5Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-optics-b5-${id}`,
        topic: "optics",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. KHÁI NIỆM THẤU KÍNH
  ===================================================== */

  addQuestion(
    "lens-definition",
    "optics-lens-concept",
    "Thấu kính là một khối chất trong suốt thường được giới hạn bởi các mặt có đặc điểm nào?",
    "Ít nhất một mặt cong",
    [
      "Chỉ gồm các mặt phẳng song song",
      "Luôn là một mặt gương",
      "Không cho ánh sáng truyền qua",
    ],
    "Thấu kính là khối chất trong suốt được giới hạn bởi hai mặt, trong đó thường có ít nhất một mặt cong.",
    "easy",
  );

  addQuestion(
    "lens-types",
    "optics-lens-concept",
    "Hai loại thấu kính cơ bản thường gặp trong quang học là gì?",
    "Thấu kính hội tụ và thấu kính phân kỳ",
    [
      "Gương phẳng và gương cầu",
      "Lăng kính và gương phẳng",
      "Gương lõm và gương lồi",
    ],
    "Thấu kính được chia thành hai nhóm cơ bản là hội tụ và phân kỳ.",
    "easy",
  );

  addQuestion(
    "converging-shape",
    "optics-lens-concept",
    "Thấu kính hội tụ trong không khí thường có đặc điểm hình dạng nào?",
    "Phần giữa dày hơn phần rìa",
    [
      "Phần giữa mỏng hơn phần rìa",
      "Mọi vị trí luôn có cùng độ dày",
      "Không có bề mặt cong",
    ],
    "Thấu kính hội tụ thông dụng thường dày ở giữa và mỏng ở rìa.",
    "easy",
  );

  addQuestion(
    "diverging-shape",
    "optics-lens-concept",
    "Thấu kính phân kỳ trong không khí thường có đặc điểm nào?",
    "Phần giữa mỏng hơn phần rìa",
    [
      "Phần giữa dày hơn phần rìa",
      "Luôn là một tấm phẳng",
      "Không cho ánh sáng đi qua",
    ],
    "Thấu kính phân kỳ thông dụng thường mỏng ở giữa và dày ở rìa.",
    "easy",
  );

  /* =====================================================
     2. QUANG TÂM - TRỤC CHÍNH
  ===================================================== */

  addQuestion(
    "optical-center",
    "optics-lens-elements",
    "Điểm đặc biệt gần giữa thấu kính mà tia sáng đi qua gần như không bị lệch hướng trong mô hình thấu kính mỏng được gọi là gì?",
    "Quang tâm",
    [
      "Tiêu điểm",
      "Điểm tới",
      "Ảnh chính",
    ],
    "Quang tâm thường được ký hiệu O.",
    "easy",
  );

  addQuestion(
    "optical-center-symbol",
    "optics-lens-elements",
    "Quang tâm của thấu kính thường được ký hiệu bằng chữ nào?",
    "O",
    [
      "F",
      "S",
      "P",
    ],
    "Quang tâm của thấu kính thường được ký hiệu O.",
    "easy",
  );

  addQuestion(
    "principal-axis",
    "optics-lens-elements",
    "Đường thẳng đi qua quang tâm và đóng vai trò trục đối xứng quang học của thấu kính được gọi là gì?",
    "Trục chính",
    [
      "Pháp tuyến của gương",
      "Tiêu diện",
      "Tia phản xạ",
    ],
    "Trục chính là đường chuẩn quan trọng khi nghiên cứu sự tạo ảnh qua thấu kính.",
    "easy",
  );

  /* =====================================================
     3. TIÊU ĐIỂM - TIÊU CỰ
  ===================================================== */

  addQuestion(
    "focus-symbol",
    "optics-lens-focus",
    "Tiêu điểm của thấu kính thường được ký hiệu bằng chữ nào?",
    "F",
    [
      "O",
      "S",
      "M",
    ],
    "Tiêu điểm thường được ký hiệu F hoặc F'.",
    "easy",
  );

  addQuestion(
    "focal-length-definition",
    "optics-lens-focus",
    "Tiêu cự của thấu kính là khoảng cách từ đâu đến đâu?",
    "Từ quang tâm đến tiêu điểm",
    [
      "Từ vật đến ảnh",
      "Từ vật đến thấu kính",
      "Từ ảnh đến màn",
    ],
    "Tiêu cự là khoảng cách từ quang tâm O đến tiêu điểm F.",
    "easy",
  );

  addQuestion(
    "focal-length-symbol",
    "optics-lens-focus",
    "Tiêu cự của thấu kính thường được ký hiệu là gì?",
    "f",
    [
      "p",
      "m",
      "v",
    ],
    "Tiêu cự thường được ký hiệu bằng f.",
    "easy",
  );

  addQuestion(
    "focal-length-unit",
    "optics-lens-focus",
    "Trong hệ SI, tiêu cự của thấu kính có đơn vị nào?",
    "Mét (m)",
    [
      "Pascal (Pa)",
      "Newton (N)",
      "Watt (W)",
    ],
    "Tiêu cự là một độ dài nên đơn vị SI là mét.",
    "easy",
  );

  /* =====================================================
     4. THẤU KÍNH HỘI TỤ - TIA SONG SONG
  ===================================================== */

  addQuestion(
    "conv-parallel-ray",
    "optics-converging-ray",
    "Một tia tới song song với trục chính đi qua thấu kính hội tụ sẽ cho tia ló như thế nào?",
    "Đi qua tiêu điểm ảnh",
    [
      "Luôn quay ngược trở lại",
      "Song song với mặt thấu kính",
      "Không đổi hướng trong mọi trường hợp",
    ],
    "Tia tới song song trục chính qua thấu kính hội tụ cho tia ló đi qua tiêu điểm ảnh.",
    "easy",
  );

  addQuestion(
    "conv-center-ray",
    "optics-converging-ray",
    "Tia sáng đi qua quang tâm của thấu kính mỏng được coi gần đúng là truyền như thế nào?",
    "Truyền thẳng",
    [
      "Phản xạ ngược lại",
      "Luôn đi qua tiêu điểm",
      "Vuông góc với trục chính",
    ],
    "Trong mô hình thấu kính mỏng, tia qua quang tâm được coi là truyền thẳng.",
    "easy",
  );

  addQuestion(
    "conv-focus-ray",
    "optics-converging-ray",
    "Tia tới đi qua tiêu điểm vật của thấu kính hội tụ sẽ cho tia ló như thế nào?",
    "Song song với trục chính",
    [
      "Đi ngược lại tia tới",
      "Vuông góc trục chính",
      "Luôn đi qua quang tâm",
    ],
    "Một tia tới qua tiêu điểm vật sẽ cho tia ló song song với trục chính.",
    "medium",
  );

  /* =====================================================
     5. THẤU KÍNH PHÂN KỲ
  ===================================================== */

  addQuestion(
    "div-parallel-ray",
    "optics-diverging-ray",
    "Chùm tia tới song song với trục chính qua thấu kính phân kỳ có xu hướng như thế nào?",
    "Phân kỳ",
    [
      "Hội tụ tại một điểm thật phía sau kính",
      "Phản xạ hoàn toàn",
      "Không truyền qua kính",
    ],
    "Thấu kính phân kỳ làm chùm tia song song trở thành chùm tia phân kỳ.",
    "easy",
  );

  addQuestion(
    "div-parallel-extension",
    "optics-diverging-ray",
    "Đường kéo dài của tia ló sau thấu kính phân kỳ đối với tia tới song song trục chính đi qua đâu?",
    "Tiêu điểm ở cùng phía với tia tới",
    [
      "Quang tâm của gương phẳng",
      "Tiêu điểm thật phía sau kính",
      "Điểm bất kỳ trên trục chính",
    ],
    "Đường kéo dài của tia ló đi qua tiêu điểm vật của thấu kính phân kỳ.",
    "medium",
  );

  addQuestion(
    "div-center-ray",
    "optics-diverging-ray",
    "Một tia sáng đi qua quang tâm của thấu kính phân kỳ mỏng được coi gần đúng như thế nào?",
    "Truyền thẳng",
    [
      "Luôn phản xạ",
      "Luôn quay 90°",
      "Dừng tại quang tâm",
    ],
    "Tia qua quang tâm của thấu kính mỏng được coi gần như không đổi hướng.",
    "easy",
  );

  /* =====================================================
     6. ẢNH THẬT - ẢNH ẢO
  ===================================================== */

  addQuestion(
    "real-image-definition",
    "optics-image-concept",
    "Ảnh thật của một vật được tạo tại nơi nào?",
    "Nơi các tia ló thực sự gặp nhau",
    [
      "Nơi chỉ có đường kéo dài của tia ló gặp nhau",
      "Luôn tại quang tâm",
      "Luôn tại vật",
    ],
    "Ảnh thật được hình thành tại vị trí các tia sáng thực sự hội tụ.",
    "easy",
  );

  addQuestion(
    "virtual-image-definition",
    "optics-image-concept",
    "Ảnh ảo được tạo tại vị trí nào?",
    "Nơi đường kéo dài của các tia ló gặp nhau",
    [
      "Nơi các tia ló thực sự gặp nhau",
      "Luôn trên màn chắn",
      "Luôn tại tiêu điểm ảnh",
    ],
    "Ảnh ảo là giao điểm của các đường kéo dài của tia ló.",
    "easy",
  );

  addQuestion(
    "real-image-screen",
    "optics-image-concept",
    "Loại ảnh nào có thể hứng được trên màn?",
    "Ảnh thật",
    [
      "Ảnh ảo",
      "Mọi ảnh đều không thể hứng",
      "Chỉ ảnh của gương phẳng",
    ],
    "Ảnh thật được tạo bởi các tia sáng thực sự hội tụ nên có thể hứng trên màn.",
    "easy",
  );

  addQuestion(
    "virtual-image-screen",
    "optics-image-concept",
    "Ảnh ảo có thể hứng trực tiếp trên màn chắn không?",
    "Không",
    [
      "Có trong mọi trường hợp",
      "Chỉ khi vật rất xa",
      "Chỉ khi màn đặt tại quang tâm",
    ],
    "Các tia sáng không thực sự đi qua vị trí ảnh ảo nên không thể hứng trực tiếp ảnh ảo trên màn.",
    "easy",
  );

  /* =====================================================
     7. THẤU KÍNH HỘI TỤ - VẬT NGOÀI 2F
  ===================================================== */

  addQuestion(
    "conv-beyond-2f-type",
    "optics-converging-image",
    "Vật đặt ngoài khoảng 2F của thấu kính hội tụ tạo ảnh có tính chất nào?",
    "Ảnh thật, ngược chiều, nhỏ hơn vật",
    [
      "Ảnh ảo, cùng chiều, lớn hơn vật",
      "Ảnh thật, cùng chiều, bằng vật",
      "Không tạo ảnh",
    ],
    "Vật đặt ngoài 2F cho ảnh thật nằm giữa F và 2F, ngược chiều và nhỏ hơn vật.",
    "medium",
  );

  addQuestion(
    "conv-beyond-2f-position",
    "optics-converging-image",
    "Vật đặt ngoài 2F của thấu kính hội tụ. Ảnh thường nằm ở đâu?",
    "Giữa F và 2F phía bên kia thấu kính",
    [
      "Giữa O và F cùng phía vật",
      "Tại quang tâm",
      "Ngoài vô cực trong mọi trường hợp",
    ],
    "Khi d > 2f, ảnh thật nằm trong khoảng f < d' < 2f.",
    "medium",
  );

  /* =====================================================
     8. VẬT TẠI 2F
  ===================================================== */

  addQuestion(
    "conv-at-2f-type",
    "optics-converging-image",
    "Vật đặt tại vị trí cách thấu kính hội tụ một khoảng 2f tạo ảnh như thế nào?",
    "Ảnh thật, ngược chiều và bằng vật",
    [
      "Ảnh ảo, cùng chiều và lớn hơn vật",
      "Ảnh thật và nhỏ bằng một nửa vật",
      "Không tạo ảnh",
    ],
    "Vật tại 2F cho ảnh thật tại 2F phía bên kia, ngược chiều và bằng vật.",
    "medium",
  );

  addQuestion(
    "conv-at-2f-position",
    "optics-converging-image",
    "Vật đặt tại 2F trước thấu kính hội tụ thì ảnh nằm ở đâu?",
    "Tại 2F phía bên kia thấu kính",
    [
      "Tại F",
      "Tại quang tâm",
      "Giữa O và F cùng phía vật",
    ],
    "Trường hợp d = 2f cho d' = 2f.",
    "medium",
  );

  /* =====================================================
     9. VẬT GIỮA F VÀ 2F
  ===================================================== */

  addQuestion(
    "conv-between-f-2f",
    "optics-converging-image",
    "Vật đặt giữa F và 2F của thấu kính hội tụ tạo ảnh như thế nào?",
    "Ảnh thật, ngược chiều, lớn hơn vật",
    [
      "Ảnh ảo, nhỏ hơn vật",
      "Ảnh thật, cùng chiều, nhỏ hơn vật",
      "Không tạo ảnh",
    ],
    "Khi f < d < 2f, ảnh thật nằm ngoài 2F và lớn hơn vật.",
    "medium",
  );

  addQuestion(
    "conv-between-f-2f-position",
    "optics-converging-image",
    "Vật đặt giữa F và 2F trước thấu kính hội tụ. Ảnh nằm ở đâu?",
    "Ngoài 2F phía bên kia thấu kính",
    [
      "Giữa O và F",
      "Tại F",
      "Cùng vị trí với vật",
    ],
    "Với f < d < 2f thì d' > 2f.",
    "medium",
  );

  /* =====================================================
     10. VẬT TẠI F
  ===================================================== */

  addQuestion(
    "conv-at-f",
    "optics-converging-image",
    "Vật đặt tại tiêu điểm của thấu kính hội tụ. Chùm tia ló từ một điểm trên vật có xu hướng như thế nào?",
    "Trở thành chùm tia song song",
    [
      "Hội tụ ngay tại quang tâm",
      "Quay ngược hoàn toàn",
      "Luôn hội tụ tại 2F",
    ],
    "Khi vật nằm tại tiêu diện vật, các tia tương ứng sau thấu kính truyền song song.",
    "medium",
  );

  addQuestion(
    "conv-at-f-image",
    "optics-converging-image",
    "Theo mô hình thấu kính mỏng lý tưởng, khi vật đặt đúng tại tiêu điểm của thấu kính hội tụ thì ảnh được coi ở đâu?",
    "Ở vô cực",
    [
      "Tại quang tâm",
      "Tại 2F",
      "Ngay trên vật",
    ],
    "Khi d = f, công thức thấu kính cho 1/d' = 0 nên ảnh ở vô cực.",
    "hard",
  );

  /* =====================================================
     11. VẬT TRONG TIÊU CỰ
  ===================================================== */

  addQuestion(
    "conv-inside-f",
    "optics-converging-image",
    "Vật đặt trong khoảng từ quang tâm đến tiêu điểm của thấu kính hội tụ tạo ảnh như thế nào?",
    "Ảnh ảo, cùng chiều, lớn hơn vật",
    [
      "Ảnh thật, ngược chiều, nhỏ hơn vật",
      "Ảnh thật, cùng chiều, bằng vật",
      "Không có ảnh",
    ],
    "Khi d < f, thấu kính hội tụ tạo ảnh ảo, cùng chiều và phóng đại.",
    "medium",
  );

  addQuestion(
    "magnifying-glass",
    "optics-lens-application",
    "Kính lúp sử dụng loại thấu kính nào?",
    "Thấu kính hội tụ",
    [
      "Thấu kính phân kỳ",
      "Gương phẳng bắt buộc",
      "Lăng kính phản xạ",
    ],
    "Kính lúp là thấu kính hội tụ có tiêu cự ngắn.",
    "easy",
  );

  addQuestion(
    "magnifying-glass-object",
    "optics-lens-application",
    "Để kính lúp tạo ảnh ảo lớn hơn vật, vật cần được đặt như thế nào?",
    "Trong khoảng tiêu cự",
    [
      "Ngoài 2F",
      "Đúng tại 2F",
      "Ở vô cực",
    ],
    "Khi vật nằm trong tiêu cự của thấu kính hội tụ, ảnh tạo ra là ảnh ảo phóng đại.",
    "medium",
  );

  /* =====================================================
     12. ẢNH QUA THẤU KÍNH PHÂN KỲ
  ===================================================== */

  addQuestion(
    "div-image-type",
    "optics-diverging-image",
    "Với vật thật đặt trước thấu kính phân kỳ, ảnh thường có đặc điểm nào?",
    "Ảnh ảo, cùng chiều, nhỏ hơn vật",
    [
      "Ảnh thật, ngược chiều, lớn hơn vật",
      "Ảnh thật, cùng chiều, bằng vật",
      "Ảnh ảo, ngược chiều, lớn hơn vật",
    ],
    "Thấu kính phân kỳ với vật thật thông thường tạo ảnh ảo, cùng chiều và nhỏ hơn vật.",
    "easy",
  );

  addQuestion(
    "div-image-position",
    "optics-diverging-image",
    "Ảnh của vật thật qua thấu kính phân kỳ thường nằm ở đâu?",
    "Giữa quang tâm và tiêu điểm, cùng phía với vật",
    [
      "Ngoài 2F phía bên kia kính",
      "Tại 2F phía bên kia",
      "Luôn ở vô cực",
    ],
    "Ảnh ảo của thấu kính phân kỳ nằm giữa O và F cùng phía với vật.",
    "medium",
  );

  addQuestion(
    "div-image-screen",
    "optics-diverging-image",
    "Ảnh của vật thật qua thấu kính phân kỳ có hứng được trên màn không?",
    "Không",
    [
      "Có trong mọi trường hợp",
      "Chỉ khi vật ngoài 2F",
      "Chỉ khi vật tại F",
    ],
    "Ảnh thông thường của vật thật qua thấu kính phân kỳ là ảnh ảo nên không hứng được trên màn.",
    "easy",
  );

  /* =====================================================
     13. CÔNG THỨC THẤU KÍNH
  ===================================================== */

  addQuestion(
    "lens-formula",
    "optics-lens-formula",
    "Với thấu kính mỏng và quy ước dấu phù hợp, công thức liên hệ tiêu cự f, khoảng cách vật d và khoảng cách ảnh d' là gì?",
    "1/f = 1/d + 1/d'",
    [
      "f = d + d'",
      "1/f = d + d'",
      "f = dd'",
    ],
    "Công thức thấu kính mỏng thường được viết 1/f = 1/d + 1/d'.",
    "easy",
  );

  addQuestion(
    "lens-find-f",
    "optics-lens-formula",
    "Từ công thức 1/f = 1/d + 1/d', nếu d và d' đều là khoảng cách dương của vật thật và ảnh thật thì f được tính bằng công thức nào?",
    "f = dd'/(d + d')",
    [
      "f = d + d'",
      "f = d/d'",
      "f = dd'",
    ],
    "Quy đồng công thức thấu kính cho f = dd'/(d + d').",
    "medium",
  );

  addQuestion(
    "lens-find-image-distance",
    "optics-lens-formula",
    "Từ 1/f = 1/d + 1/d', công thức tìm d' là gì?",
    "d' = fd/(d - f)",
    [
      "d' = f + d",
      "d' = fd/(d + f)",
      "d' = d/f",
    ],
    "1/d' = 1/f - 1/d = (d - f)/(fd), nên d' = fd/(d - f).",
    "medium",
  );

  /* =====================================================
     14. TÍNH d'
  ===================================================== */

  const imageDistanceCases = [
    {
      key: "f10-d20",
      f: 10,
      d: 20,
      image: 20,
    },
    {
      key: "f10-d30",
      f: 10,
      d: 30,
      image: 15,
    },
    {
      key: "f10-d15",
      f: 10,
      d: 15,
      image: 30,
    },
    {
      key: "f20-d40",
      f: 20,
      d: 40,
      image: 40,
    },
    {
      key: "f20-d60",
      f: 20,
      d: 60,
      image: 30,
    },
    {
      key: "f15-d30",
      f: 15,
      d: 30,
      image: 30,
    },
  ];

  for (const item of imageDistanceCases) {
    addQuestion(
      `image-distance-${item.key}`,
      "optics-lens-calculation",
      `Một thấu kính hội tụ có tiêu cự ${item.f} cm. ` +
        `Vật thật đặt cách thấu kính ${item.d} cm. ` +
        `Khoảng cách từ ảnh thật đến thấu kính bằng bao nhiêu?`,
      `${item.image} cm`,
      [
        `${item.image + 10} cm`,
        `${item.image / 2} cm`,
        `${item.d + item.f} cm`,
      ],
      `1/d' = 1/${item.f} - 1/${item.d}, suy ra d' = ${item.image} cm.`,
      "medium",
    );
  }

  /* =====================================================
     15. TÍNH TIÊU CỰ
  ===================================================== */

  const focalCases = [
    {
      key: "d20-i20",
      d: 20,
      image: 20,
      f: 10,
    },
    {
      key: "d30-i15",
      d: 30,
      image: 15,
      f: 10,
    },
    {
      key: "d40-i40",
      d: 40,
      image: 40,
      f: 20,
    },
    {
      key: "d60-i30",
      d: 60,
      image: 30,
      f: 20,
    },
    {
      key: "d30-i30",
      d: 30,
      image: 30,
      f: 15,
    },
  ];

  for (const item of focalCases) {
    addQuestion(
      `focal-${item.key}`,
      "optics-lens-calculation",
      `Một vật thật cách thấu kính hội tụ ${item.d} cm và tạo ảnh thật cách thấu kính ${item.image} cm. ` +
        `Tiêu cự của thấu kính bằng bao nhiêu?`,
      `${item.f} cm`,
      [
        `${item.f * 2} cm`,
        `${item.f + 5} cm`,
        `${item.d + item.image} cm`,
      ],
      `f = dd'/(d + d') = ${item.d} × ${item.image}/(${item.d} + ${item.image}) = ${item.f} cm.`,
      "medium",
    );
  }

  /* =====================================================
     16. ĐỘ PHÓNG ĐẠI
  ===================================================== */

  addQuestion(
    "magnification-formula",
    "optics-lens-magnification",
    "Độ lớn của độ phóng đại ảnh qua thấu kính có thể tính bằng công thức nào?",
    "|k| = |d'/d|",
    [
      "|k| = |d + d'|",
      "|k| = |f/d'| trong mọi trường hợp",
      "|k| = |dd'|",
    ],
    "Độ lớn độ phóng đại bằng tỉ số độ lớn khoảng cách ảnh và khoảng cách vật.",
    "easy",
  );

  addQuestion(
    "magnification-height",
    "optics-lens-magnification",
    "Nếu ảnh cao h' và vật cao h thì độ lớn độ phóng đại được tính như thế nào?",
    "|k| = |h'/h|",
    [
      "|k| = |h + h'|",
      "|k| = |hh'|",
      "|k| = |h/h'| trong mọi quy ước",
    ],
    "Độ lớn độ phóng đại là tỉ số kích thước ảnh và kích thước vật.",
    "easy",
  );

  addQuestion(
    "magnification-k2",
    "optics-lens-magnification",
    "Một ảnh có độ lớn độ phóng đại |k| = 2. Điều này có nghĩa là gì?",
    "Ảnh cao gấp 2 lần vật",
    [
      "Ảnh nhỏ bằng một nửa vật",
      "Ảnh luôn cách kính 2 cm",
      "Tiêu cự bằng 2 cm",
    ],
    "|k| = 2 nghĩa là kích thước ảnh gấp 2 lần kích thước vật.",
    "easy",
  );

  addQuestion(
    "magnification-half",
    "optics-lens-magnification",
    "Nếu |k| = 0,5 thì kích thước ảnh so với vật như thế nào?",
    "Ảnh bằng một nửa vật",
    [
      "Ảnh gấp đôi vật",
      "Ảnh bằng vật",
      "Ảnh gấp bốn lần vật",
    ],
    "|k| = 0,5 nghĩa là ảnh có kích thước bằng 0,5 lần vật.",
    "easy",
  );

  /* =====================================================
     17. TÍNH ĐỘ PHÓNG ĐẠI
  ===================================================== */

  const magnificationCases = [
    {
      d: 20,
      image: 20,
      k: 1,
    },
    {
      d: 30,
      image: 15,
      k: 0.5,
    },
    {
      d: 15,
      image: 30,
      k: 2,
    },
    {
      d: 40,
      image: 20,
      k: 0.5,
    },
    {
      d: 20,
      image: 40,
      k: 2,
    },
  ];

  magnificationCases.forEach(
    (item, index) => {
      addQuestion(
        `magnification-${index}`,
        "optics-lens-magnification-calculation",
        `Một vật cách thấu kính ${item.d} cm và ảnh thật cách thấu kính ${item.image} cm. ` +
          `Độ lớn độ phóng đại |k| bằng bao nhiêu?`,
        item.k,
        [
          item.k * 2,
          item.k + 1,
          item.k / 2,
        ],
        `|k| = d'/d = ${item.image}/${item.d} = ${item.k}.`,
        "medium",
      );
    },
  );

  /* =====================================================
     18. TÍNH CHIỀU CAO ẢNH
  ===================================================== */

  const heightCases = [
    {
      h: 2,
      k: 2,
      imageHeight: 4,
    },
    {
      h: 4,
      k: 0.5,
      imageHeight: 2,
    },
    {
      h: 3,
      k: 3,
      imageHeight: 9,
    },
    {
      h: 6,
      k: 0.5,
      imageHeight: 3,
    },
    {
      h: 5,
      k: 2,
      imageHeight: 10,
    },
  ];

  heightCases.forEach(
    (item, index) => {
      addQuestion(
        `image-height-${index}`,
        "optics-lens-image-height",
        `Một vật cao ${item.h} cm. Ảnh có độ lớn độ phóng đại |k| = ${item.k}. ` +
          `Độ cao của ảnh bằng bao nhiêu?`,
        `${item.imageHeight} cm`,
        [
          `${item.imageHeight + 2} cm`,
          `${item.h + item.k} cm`,
          `${item.h / item.k} cm`,
        ],
        `|h'| = |k|h = ${item.k} × ${item.h} = ${item.imageHeight} cm.`,
        "medium",
      );
    },
  );

  /* =====================================================
     19. SUY LUẬN VỊ TRÍ VẬT
  ===================================================== */

  addQuestion(
    "position-small-real",
    "optics-lens-image-reasoning",
    "Thấu kính hội tụ tạo ảnh thật nhỏ hơn vật. Vật thường nằm ở vùng nào?",
    "Ngoài 2F",
    [
      "Giữa O và F",
      "Đúng tại F",
      "Luôn trong tiêu cự",
    ],
    "Ảnh thật nhỏ hơn vật xuất hiện khi vật nằm ngoài 2F.",
    "medium",
  );

  addQuestion(
    "position-equal-real",
    "optics-lens-image-reasoning",
    "Thấu kính hội tụ tạo ảnh thật bằng kích thước vật. Vật nằm ở đâu?",
    "Tại 2F",
    [
      "Tại F",
      "Giữa O và F",
      "Ở vô cực",
    ],
    "Vật tại 2F cho ảnh thật bằng vật tại 2F phía bên kia.",
    "medium",
  );

  addQuestion(
    "position-large-real",
    "optics-lens-image-reasoning",
    "Thấu kính hội tụ tạo ảnh thật lớn hơn vật. Vật thường nằm ở đâu?",
    "Giữa F và 2F",
    [
      "Ngoài 2F",
      "Giữa O và F",
      "Tại vô cực",
    ],
    "Khi f < d < 2f, ảnh thật lớn hơn vật.",
    "medium",
  );

  addQuestion(
    "position-large-virtual",
    "optics-lens-image-reasoning",
    "Thấu kính hội tụ tạo ảnh ảo cùng chiều và lớn hơn vật. Vật nằm ở đâu?",
    "Trong khoảng từ O đến F",
    [
      "Ngoài 2F",
      "Tại 2F",
      "Giữa F và 2F",
    ],
    "Ảnh ảo phóng đại của thấu kính hội tụ xuất hiện khi d < f.",
    "medium",
  );

  /* =====================================================
     20. ỨNG DỤNG THẤU KÍNH
  ===================================================== */

  addQuestion(
    "camera-lens",
    "optics-lens-application",
    "Hệ quang học của máy ảnh sử dụng thấu kính để tạo loại ảnh nào trên cảm biến?",
    "Ảnh thật",
    [
      "Chỉ ảnh ảo",
      "Không tạo ảnh",
      "Chỉ ảnh phản xạ",
    ],
    "Ánh sáng được hội tụ để tạo ảnh thật trên cảm biến của máy ảnh.",
    "easy",
  );

  addQuestion(
    "projector-image",
    "optics-lens-application",
    "Máy chiếu cần tạo loại ảnh nào trên màn chiếu?",
    "Ảnh thật",
    [
      "Ảnh ảo",
      "Ảnh không có ánh sáng",
      "Ảnh chỉ tồn tại trong gương",
    ],
    "Ảnh phải hứng được trên màn nên đó là ảnh thật.",
    "easy",
  );

  addQuestion(
    "projector-object-position",
    "optics-lens-application",
    "Để thấu kính hội tụ tạo ảnh thật lớn hơn vật dùng trong mô hình máy chiếu đơn giản, vật nên đặt ở đâu?",
    "Giữa F và 2F",
    [
      "Trong khoảng O đến F",
      "Ngoài 2F",
      "Đúng tại quang tâm",
    ],
    "Vật nằm giữa F và 2F tạo ảnh thật phóng đại ở ngoài 2F.",
    "medium",
  );

  /* =====================================================
     21. MẮT VÀ THẤU KÍNH
  ===================================================== */

  addQuestion(
    "eye-image",
    "optics-eye-lens",
    "Ảnh của vật được tạo trên võng mạc của mắt bình thường là loại ảnh nào?",
    "Ảnh thật",
    [
      "Ảnh ảo",
      "Không phải ảnh quang học",
      "Ảnh luôn nằm ngoài mắt",
    ],
    "Hệ quang học của mắt hội tụ ánh sáng tạo ảnh thật trên võng mạc.",
    "easy",
  );

  addQuestion(
    "myopia-lens",
    "optics-eye-lens",
    "Người bị cận thị thường sử dụng loại kính nào để hỗ trợ nhìn vật ở xa?",
    "Thấu kính phân kỳ",
    [
      "Thấu kính hội tụ",
      "Gương phẳng",
      "Lăng kính bắt buộc",
    ],
    "Kính phân kỳ giúp chùm tia tới phân kỳ thích hợp trước khi đi vào mắt cận.",
    "easy",
  );

  addQuestion(
    "hyperopia-lens",
    "optics-eye-lens",
    "Người bị viễn thị thường được hỗ trợ bằng loại kính nào?",
    "Thấu kính hội tụ",
    [
      "Thấu kính phân kỳ",
      "Gương phẳng",
      "Gương cầu lồi bắt buộc",
    ],
    "Kính hội tụ hỗ trợ tăng khả năng hội tụ của hệ quang học mắt.",
    "easy",
  );

  /* =====================================================
     22. ĐỘ TỤ
  ===================================================== */

  addQuestion(
    "lens-power-formula",
    "optics-lens-power",
    "Độ tụ D của thấu kính có tiêu cự f tính bằng mét được xác định bằng công thức nào?",
    "D = 1/f",
    [
      "D = f²",
      "D = f",
      "D = 1/f²",
    ],
    "Độ tụ của thấu kính được xác định bởi D = 1/f khi f tính bằng mét.",
    "easy",
  );

  addQuestion(
    "lens-power-unit",
    "optics-lens-power",
    "Đơn vị thường dùng của độ tụ thấu kính là gì?",
    "Điốp (D)",
    [
      "Newton (N)",
      "Pascal (Pa)",
      "Joule (J)",
    ],
    "Độ tụ được đo bằng điốp, ký hiệu D.",
    "easy",
  );

  addQuestion(
    "power-f05",
    "optics-lens-power-calculation",
    "Một thấu kính hội tụ có tiêu cự 0,5 m. Độ tụ của thấu kính bằng bao nhiêu?",
    "+2 D",
    [
      "+0,5 D",
      "+5 D",
      "-2 D",
    ],
    "D = 1/f = 1/0,5 = +2 D.",
    "medium",
  );

  addQuestion(
    "power-f025",
    "optics-lens-power-calculation",
    "Một thấu kính hội tụ có tiêu cự 0,25 m. Độ tụ bằng bao nhiêu?",
    "+4 D",
    [
      "+2 D",
      "-4 D",
      "+0,25 D",
    ],
    "D = 1/0,25 = +4 D.",
    "medium",
  );

  addQuestion(
    "diverging-power-sign",
    "optics-lens-power",
    "Theo quy ước dấu thông dụng, độ tụ của thấu kính phân kỳ có dấu gì?",
    "Âm",
    [
      "Dương",
      "Luôn bằng 0",
      "Không có dấu",
    ],
    "Thấu kính phân kỳ có tiêu cự âm nên D = 1/f cũng âm.",
    "medium",
  );

  addQuestion(
    "converging-power-sign",
    "optics-lens-power",
    "Theo quy ước dấu thông dụng, độ tụ của thấu kính hội tụ có dấu gì?",
    "Dương",
    [
      "Âm",
      "Luôn bằng 0",
      "Không xác định",
    ],
    "Thấu kính hội tụ có tiêu cự dương nên độ tụ dương.",
    "medium",
  );

  /* =====================================================
     23. TÍNH TIÊU CỰ TỪ ĐỘ TỤ
  ===================================================== */

  addQuestion(
    "power2-focal",
    "optics-lens-power-calculation",
    "Một thấu kính có độ tụ +2 D. Tiêu cự của thấu kính bằng bao nhiêu?",
    "0,5 m",
    [
      "2 m",
      "0,2 m",
      "5 m",
    ],
    "f = 1/D = 1/2 = 0,5 m.",
    "medium",
  );

  addQuestion(
    "power4-focal",
    "optics-lens-power-calculation",
    "Một thấu kính có độ tụ +4 D. Tiêu cự bằng bao nhiêu?",
    "0,25 m",
    [
      "4 m",
      "0,5 m",
      "2,5 m",
    ],
    "f = 1/4 = 0,25 m.",
    "medium",
  );

  addQuestion(
    "power5-focal",
    "optics-lens-power-calculation",
    "Một thấu kính hội tụ có độ tụ +5 D. Tiêu cự bằng bao nhiêu centimet?",
    "20 cm",
    [
      "5 cm",
      "50 cm",
      "200 cm",
    ],
    "f = 1/5 m = 0,2 m = 20 cm.",
    "medium",
  );

  addQuestion(
    "power10-focal",
    "optics-lens-power-calculation",
    "Một thấu kính hội tụ có độ tụ +10 D. Tiêu cự bằng bao nhiêu?",
    "10 cm",
    [
      "100 cm",
      "20 cm",
      "1 cm",
    ],
    "f = 1/10 m = 0,1 m = 10 cm.",
    "medium",
  );

  /* =====================================================
     24. SO SÁNH THẤU KÍNH
  ===================================================== */

  addQuestion(
    "power-compare",
    "optics-lens-comparison",
    "Hai thấu kính hội tụ có tiêu cự lần lượt là 10 cm và 20 cm. Thấu kính nào có độ tụ lớn hơn?",
    "Thấu kính có tiêu cự 10 cm",
    [
      "Thấu kính có tiêu cự 20 cm",
      "Hai thấu kính có độ tụ bằng nhau",
      "Không thể so sánh",
    ],
    "D = 1/f nên tiêu cự càng nhỏ thì độ tụ càng lớn.",
    "medium",
  );

  addQuestion(
    "focal-power-relation",
    "optics-lens-comparison",
    "Với hai thấu kính hội tụ, thấu kính có tiêu cự ngắn hơn sẽ có độ tụ như thế nào?",
    "Lớn hơn",
    [
      "Nhỏ hơn",
      "Luôn bằng 0",
      "Luôn bằng nhau",
    ],
    "Độ tụ tỉ lệ nghịch với tiêu cự: D = 1/f.",
    "easy",
  );

  /* =====================================================
     25. TỔNG HỢP
  ===================================================== */

  addQuestion(
    "summary-conv-real",
    "optics-lens-combined",
    "Muốn dùng thấu kính hội tụ tạo ảnh thật của một vật thật, khoảng cách vật d phải thỏa mãn điều kiện cơ bản nào?",
    "d > f",
    [
      "d < f",
      "d = 0",
      "d luôn phải nhỏ hơn f/2",
    ],
    "Với vật thật, thấu kính hội tụ tạo ảnh thật hữu hạn khi vật nằm ngoài tiêu điểm.",
    "medium",
  );

  addQuestion(
    "summary-conv-virtual",
    "optics-lens-combined",
    "Thấu kính hội tụ tạo ảnh ảo của vật thật khi nào?",
    "Khi vật nằm trong tiêu cự",
    [
      "Khi vật nằm ngoài 2F",
      "Khi vật tại 2F",
      "Khi vật ở rất xa",
    ],
    "Khi d < f, ảnh qua thấu kính hội tụ là ảnh ảo, cùng chiều và lớn hơn vật.",
    "medium",
  );

  addQuestion(
    "summary-diverging",
    "optics-lens-combined",
    "Với vật thật thông thường, thấu kính phân kỳ tạo ảnh có bộ đặc điểm nào?",
    "Ảo, cùng chiều, nhỏ hơn vật",
    [
      "Thật, ngược chiều, lớn hơn vật",
      "Thật, cùng chiều, bằng vật",
      "Ảo, ngược chiều, lớn hơn vật",
    ],
    "Đây là tính chất cơ bản của ảnh vật thật qua thấu kính phân kỳ.",
    "medium",
  );

  addQuestion(
    "summary-camera-projector",
    "optics-lens-combined",
    "Điểm chung quan trọng của ảnh tạo trên cảm biến máy ảnh và ảnh tạo trên màn máy chiếu là gì?",
    "Đều là ảnh thật",
    [
      "Đều bắt buộc là ảnh ảo",
      "Đều không thể hứng trên màn",
      "Đều luôn cùng chiều với vật",
    ],
    "Cả cảm biến và màn chiếu đều nhận ánh sáng thực sự hội tụ nên ảnh tương ứng là ảnh thật.",
    "medium",
  );

  addQuestion(
    "summary-k1",
    "optics-lens-combined",
    "Một thấu kính hội tụ tạo ảnh thật có |k| = 1. Vật đang ở vị trí đặc biệt nào?",
    "2F",
    [
      "F",
      "F/2",
      "Vô cực",
    ],
    "Khi vật đặt tại 2F, ảnh thật nằm tại 2F và có kích thước bằng vật.",
    "medium",
  );

  addQuestion(
    "summary-d2f",
    "optics-lens-combined",
    "Một vật đặt trước thấu kính hội tụ với d = 2f. Khoảng cách ảnh d' bằng bao nhiêu?",
    "2f",
    [
      "f",
      "4f",
      "f/2",
    ],
    "Thay d = 2f vào công thức thấu kính cho d' = 2f.",
    "medium",
  );

  addQuestion(
    "summary-d3f",
    "optics-lens-combined",
    "Một vật đặt trước thấu kính hội tụ với d = 3f. Khoảng cách ảnh d' bằng bao nhiêu?",
    "3f/2",
    [
      "3f",
      "2f",
      "f/2",
    ],
    "1/f = 1/(3f) + 1/d', suy ra 1/d' = 2/(3f), nên d' = 3f/2.",
    "hard",
  );

  addQuestion(
    "summary-d3f-k",
    "optics-lens-combined",
    "Vật đặt trước thấu kính hội tụ với d = 3f. Biết ảnh thật có d' = 3f/2. Độ lớn độ phóng đại bằng bao nhiêu?",
    "1/2",
    [
      "2",
      "3",
      "3/2",
    ],
    "|k| = d'/d = (3f/2)/(3f) = 1/2.",
    "hard",
  );

  addQuestion(
    "summary-d15f",
    "optics-lens-combined",
    "Vật đặt trước thấu kính hội tụ với d = 1,5f. Khoảng cách ảnh thật d' bằng bao nhiêu?",
    "3f",
    [
      "1,5f",
      "2f",
      "f/2",
    ],
    "1/f = 1/(1,5f) + 1/d'. Vì 1/(1,5f) = 2/(3f), suy ra 1/d' = 1/(3f), nên d' = 3f.",
    "hard",
  );

  addQuestion(
    "summary-d15f-k",
    "optics-lens-combined",
    "Vật đặt trước thấu kính hội tụ với d = 1,5f và tạo ảnh thật tại d' = 3f. Độ lớn độ phóng đại bằng bao nhiêu?",
    "2",
    [
      "1/2",
      "3",
      "1",
    ],
    "|k| = d'/d = 3f/(1,5f) = 2.",
    "hard",
  );

  return questions;
}

/* =========================================================
   QUANG HỌC - BLOCK 6
   MẮT - TẬT KHÚC XẠ - DỤNG CỤ QUANG
========================================================= */

function generateOpticsBlock6Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-optics-b6-${id}`,
        topic: "optics",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. CẤU TẠO QUANG HỌC CỦA MẮT
  ===================================================== */

  addQuestion(
    "eye-retina",
    "optics-eye-structure",
    "Bộ phận nào của mắt đóng vai trò là nơi nhận ảnh của vật?",
    "Võng mạc",
    [
      "Mống mắt",
      "Giác mạc",
      "Đồng tử",
    ],
    "Hệ quang học của mắt tạo ảnh thật trên võng mạc.",
    "easy",
  );

  addQuestion(
    "eye-lens",
    "optics-eye-structure",
    "Bộ phận nào trong mắt có khả năng thay đổi độ cong để giúp mắt điều tiết?",
    "Thể thủy tinh",
    [
      "Võng mạc",
      "Điểm vàng",
      "Dây thần kinh thị giác",
    ],
    "Thể thủy tinh có thể thay đổi độ cong, qua đó thay đổi tiêu cự của hệ quang học mắt.",
    "easy",
  );

  addQuestion(
    "eye-pupil",
    "optics-eye-structure",
    "Lỗ nhỏ ở giữa mống mắt cho ánh sáng đi vào mắt được gọi là gì?",
    "Đồng tử",
    [
      "Võng mạc",
      "Điểm vàng",
      "Thể thủy tinh",
    ],
    "Đồng tử là lỗ ở giữa mống mắt cho ánh sáng đi vào bên trong mắt.",
    "easy",
  );

  addQuestion(
    "eye-iris",
    "optics-eye-structure",
    "Bộ phận nào giúp điều chỉnh lượng ánh sáng đi vào mắt bằng cách thay đổi kích thước đồng tử?",
    "Mống mắt",
    [
      "Võng mạc",
      "Dây thần kinh thị giác",
      "Điểm vàng",
    ],
    "Mống mắt điều chỉnh kích thước đồng tử để kiểm soát lượng ánh sáng đi vào mắt.",
    "easy",
  );

  addQuestion(
    "eye-optical-system",
    "optics-eye-structure",
    "Về mặt quang học đơn giản, hệ quang học của mắt có tác dụng chủ yếu giống loại thấu kính nào?",
    "Thấu kính hội tụ",
    [
      "Thấu kính phân kỳ",
      "Gương phẳng",
      "Gương cầu lồi",
    ],
    "Hệ quang học của mắt hội tụ ánh sáng để tạo ảnh thật trên võng mạc.",
    "easy",
  );

  /* =====================================================
     2. ẢNH TRÊN VÕNG MẠC
  ===================================================== */

  addQuestion(
    "retina-image-real",
    "optics-eye-image",
    "Ảnh của vật được tạo trên võng mạc là ảnh gì?",
    "Ảnh thật",
    [
      "Ảnh ảo",
      "Không phải ảnh quang học",
      "Ảnh luôn ở vô cực",
    ],
    "Các tia sáng thực sự hội tụ trên võng mạc nên ảnh trên võng mạc là ảnh thật.",
    "easy",
  );

  addQuestion(
    "retina-image-orientation",
    "optics-eye-image",
    "Ảnh của vật trên võng mạc có chiều như thế nào so với vật?",
    "Ngược chiều",
    [
      "Cùng chiều",
      "Luôn nằm ngang",
      "Không có chiều xác định",
    ],
    "Hệ quang học của mắt tạo ảnh thật ngược chiều trên võng mạc.",
    "easy",
  );

  addQuestion(
    "retina-image-size",
    "optics-eye-image",
    "Đối với các vật thông thường ở trước mắt, ảnh tạo trên võng mạc thường có kích thước như thế nào so với vật?",
    "Nhỏ hơn vật",
    [
      "Luôn lớn hơn vật",
      "Luôn bằng vật",
      "Luôn lớn gấp đôi vật",
    ],
    "Ảnh thật tạo trên võng mạc thường nhỏ hơn vật.",
    "easy",
  );

  /* =====================================================
     3. SỰ ĐIỀU TIẾT
  ===================================================== */

  addQuestion(
    "accommodation-definition",
    "optics-eye-accommodation",
    "Sự điều tiết của mắt là quá trình nào?",
    "Thay đổi độ tụ của mắt để ảnh rõ trên võng mạc",
    [
      "Thay đổi kích thước của võng mạc",
      "Di chuyển võng mạc ra ngoài mắt",
      "Làm ánh sáng ngừng truyền",
    ],
    "Điều tiết giúp hệ quang học của mắt thay đổi độ tụ để ảnh luôn được tạo rõ trên võng mạc.",
    "medium",
  );

  addQuestion(
    "near-object-accommodation",
    "optics-eye-accommodation",
    "Khi mắt bình thường chuyển từ nhìn vật xa sang nhìn vật gần, thể thủy tinh thường thay đổi thế nào?",
    "Cong hơn",
    [
      "Dẹt hơn",
      "Biến mất",
      "Không thay đổi trong mọi trường hợp",
    ],
    "Nhìn vật gần cần tăng độ tụ nên thể thủy tinh trở nên cong hơn.",
    "medium",
  );

  addQuestion(
    "near-object-power",
    "optics-eye-accommodation",
    "Khi nhìn một vật gần hơn, độ tụ của mắt bình thường thường thay đổi thế nào?",
    "Tăng",
    [
      "Giảm",
      "Luôn bằng 0",
      "Không bao giờ thay đổi",
    ],
    "Để nhìn gần, mắt tăng độ tụ nhằm giữ ảnh trên võng mạc.",
    "medium",
  );

  addQuestion(
    "near-object-focal",
    "optics-eye-accommodation",
    "Khi mắt tăng độ tụ để nhìn vật gần, tiêu cự của hệ quang học mắt thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Luôn bằng vô cực",
      "Không liên quan đến độ tụ",
    ],
    "Vì D = 1/f nên độ tụ tăng thì tiêu cự giảm.",
    "medium",
  );

  addQuestion(
    "far-object-accommodation",
    "optics-eye-accommodation",
    "Khi mắt bình thường nhìn vật ở rất xa, thể thủy tinh có xu hướng như thế nào?",
    "Dẹt hơn",
    [
      "Cong tối đa",
      "Biến thành thấu kính phân kỳ",
      "Không cho ánh sáng truyền qua",
    ],
    "Khi nhìn xa, mắt cần độ tụ nhỏ hơn nên thể thủy tinh dẹt hơn.",
    "medium",
  );

  addQuestion(
    "far-object-power",
    "optics-eye-accommodation",
    "So với khi nhìn vật gần, khi nhìn vật rất xa mắt bình thường cần độ tụ như thế nào?",
    "Nhỏ hơn",
    [
      "Lớn hơn",
      "Luôn gấp đôi",
      "Luôn bằng 0",
    ],
    "Mắt cần tăng độ tụ khi nhìn gần và giảm độ tụ khi nhìn xa.",
    "medium",
  );

  /* =====================================================
     4. ĐIỂM CỰC VIỄN
  ===================================================== */

  addQuestion(
    "far-point-definition",
    "optics-eye-points",
    "Điểm xa nhất mà mắt có thể nhìn rõ khi không điều tiết được gọi là gì?",
    "Điểm cực viễn",
    [
      "Điểm cực cận",
      "Tiêu điểm",
      "Quang tâm",
    ],
    "Điểm cực viễn là điểm xa nhất mắt nhìn rõ khi mắt không điều tiết.",
    "easy",
  );

  addQuestion(
    "far-point-symbol",
    "optics-eye-points",
    "Điểm cực viễn thường được ký hiệu là gì?",
    "CV",
    [
      "CC",
      "O",
      "F",
    ],
    "Điểm cực viễn thường được ký hiệu CV.",
    "easy",
  );

  addQuestion(
    "normal-eye-far-point",
    "optics-eye-points",
    "Đối với mắt bình thường, điểm cực viễn được coi nằm ở đâu?",
    "Ở vô cực",
    [
      "Cách mắt 25 cm",
      "Ngay trên võng mạc",
      "Tại thể thủy tinh",
    ],
    "Mắt bình thường có thể nhìn rõ vật rất xa mà không cần điều tiết.",
    "easy",
  );

  /* =====================================================
     5. ĐIỂM CỰC CẬN
  ===================================================== */

  addQuestion(
    "near-point-definition",
    "optics-eye-points",
    "Điểm gần nhất mà mắt còn có thể nhìn rõ khi điều tiết tối đa được gọi là gì?",
    "Điểm cực cận",
    [
      "Điểm cực viễn",
      "Tiêu điểm ảnh",
      "Quang tâm",
    ],
    "Điểm cực cận là điểm gần nhất mắt có thể nhìn rõ.",
    "easy",
  );

  addQuestion(
    "near-point-symbol",
    "optics-eye-points",
    "Điểm cực cận thường được ký hiệu là gì?",
    "CC",
    [
      "CV",
      "F",
      "O",
    ],
    "Điểm cực cận thường được ký hiệu CC.",
    "easy",
  );

  addQuestion(
    "near-point-accommodation",
    "optics-eye-points",
    "Khi quan sát vật tại điểm cực cận, mắt phải điều tiết như thế nào?",
    "Điều tiết tối đa",
    [
      "Không điều tiết",
      "Giảm độ tụ xuống 0",
      "Không nhận ánh sáng",
    ],
    "Điểm cực cận tương ứng với trạng thái mắt điều tiết mạnh nhất.",
    "medium",
  );

  /* =====================================================
     6. KHOẢNG NHÌN RÕ
  ===================================================== */

  addQuestion(
    "clear-vision-range",
    "optics-eye-points",
    "Khoảng nhìn rõ của mắt nằm giữa hai điểm nào?",
    "Từ cực cận đến cực viễn",
    [
      "Từ quang tâm đến tiêu điểm",
      "Từ võng mạc đến đồng tử",
      "Từ mắt đến vô cực trong mọi trường hợp",
    ],
    "Mắt có thể nhìn rõ các vật nằm trong khoảng từ điểm cực cận đến điểm cực viễn.",
    "easy",
  );

  addQuestion(
    "normal-clear-range",
    "optics-eye-points",
    "Với mắt bình thường, khoảng nhìn rõ kéo dài từ điểm cực cận đến đâu?",
    "Vô cực",
    [
      "Tiêu điểm của mắt",
      "Võng mạc",
      "Đồng tử",
    ],
    "Điểm cực viễn của mắt bình thường được coi ở vô cực.",
    "easy",
  );

  /* =====================================================
     7. CẬN THỊ
  ===================================================== */

  addQuestion(
    "myopia-definition",
    "optics-myopia",
    "Người bị cận thị thường gặp khó khăn khi nhìn loại vật nào?",
    "Vật ở xa",
    [
      "Chỉ vật rất gần",
      "Chỉ vật màu đỏ",
      "Chỉ vật phát sáng",
    ],
    "Người cận thị nhìn gần rõ hơn nhưng khó nhìn rõ vật ở xa.",
    "easy",
  );

  addQuestion(
    "myopia-far-point",
    "optics-myopia",
    "Điểm cực viễn của mắt cận thị nằm ở đâu?",
    "Một khoảng hữu hạn trước mắt",
    [
      "Ở vô cực",
      "Sau võng mạc",
      "Ngay tại đồng tử",
    ],
    "Khác với mắt bình thường, mắt cận có điểm cực viễn ở một khoảng hữu hạn.",
    "medium",
  );

  addQuestion(
    "myopia-image-position",
    "optics-myopia",
    "Khi mắt cận thị không đeo kính nhìn vật ở rất xa, ảnh có xu hướng được tạo ở đâu so với võng mạc?",
    "Trước võng mạc",
    [
      "Sau võng mạc",
      "Đúng trên võng mạc trong mọi trường hợp",
      "Ngoài mắt",
    ],
    "Mắt cận có khả năng hội tụ quá mạnh hoặc nhãn cầu dài, làm ảnh của vật xa nằm trước võng mạc.",
    "medium",
  );

  addQuestion(
    "myopia-correction",
    "optics-myopia",
    "Kính dùng để sửa cận thị là loại nào?",
    "Thấu kính phân kỳ",
    [
      "Thấu kính hội tụ",
      "Gương phẳng",
      "Gương cầu lõm",
    ],
    "Kính phân kỳ làm giảm độ hội tụ của chùm sáng trước khi ánh sáng đi vào mắt.",
    "easy",
  );

  addQuestion(
    "myopia-lens-power",
    "optics-myopia",
    "Kính sửa cận thị có độ tụ mang dấu gì theo quy ước thông dụng?",
    "Âm",
    [
      "Dương",
      "Luôn bằng 0",
      "Không có đơn vị",
    ],
    "Thấu kính phân kỳ có tiêu cự âm nên độ tụ âm.",
    "medium",
  );

  addQuestion(
    "myopia-minus",
    "optics-myopia",
    "Một kính có ghi -2,0 D thường thuộc loại kính nào?",
    "Kính phân kỳ",
    [
      "Kính hội tụ",
      "Gương phẳng",
      "Lăng kính",
    ],
    "Độ tụ âm tương ứng với thấu kính phân kỳ.",
    "easy",
  );

  /* =====================================================
     8. TÍNH KÍNH CẬN
  ===================================================== */

  addQuestion(
    "myopia-cv50",
    "optics-myopia-calculation",
    "Một người cận thị có điểm cực viễn cách mắt 50 cm. Nếu kính đeo sát mắt để nhìn vật ở vô cực, độ tụ kính gần đúng bằng bao nhiêu?",
    "-2 D",
    [
      "+2 D",
      "-0,5 D",
      "+0,5 D",
    ],
    "Kính phải tạo ảnh ảo của vật ở vô cực tại cực viễn: f = -0,50 m nên D = 1/f = -2 D.",
    "hard",
  );

  addQuestion(
    "myopia-cv100",
    "optics-myopia-calculation",
    "Một người cận thị có điểm cực viễn cách mắt 1 m. Kính đeo sát mắt để nhìn xa cần có độ tụ gần đúng bằng bao nhiêu?",
    "-1 D",
    [
      "+1 D",
      "-2 D",
      "+2 D",
    ],
    "Với cực viễn 1 m, f ≈ -1 m nên D ≈ -1 D.",
    "hard",
  );

  addQuestion(
    "myopia-cv25",
    "optics-myopia-calculation",
    "Một mắt cận có điểm cực viễn cách mắt 25 cm. Kính đeo sát mắt để nhìn vật ở rất xa cần có độ tụ gần đúng bằng bao nhiêu?",
    "-4 D",
    [
      "+4 D",
      "-2 D",
      "+2 D",
    ],
    "f ≈ -0,25 m nên D = 1/(-0,25) = -4 D.",
    "hard",
  );

  /* =====================================================
     9. VIỄN THỊ
  ===================================================== */

  addQuestion(
    "hyperopia-definition",
    "optics-hyperopia",
    "Người bị viễn thị thường gặp khó khăn rõ nhất khi quan sát vật ở đâu?",
    "Ở gần",
    [
      "Chỉ ở vô cực",
      "Chỉ vật màu xanh",
      "Chỉ vật chuyển động",
    ],
    "Mắt viễn thường gặp khó khăn khi nhìn rõ vật ở gần.",
    "easy",
  );

  addQuestion(
    "hyperopia-image",
    "optics-hyperopia",
    "Khi mắt viễn thị không điều tiết đủ để nhìn vật gần, ảnh có xu hướng nằm ở đâu so với võng mạc?",
    "Sau võng mạc",
    [
      "Trước võng mạc",
      "Luôn đúng trên võng mạc",
      "Ngay tại đồng tử",
    ],
    "Khả năng hội tụ chưa đủ có thể khiến ảnh có xu hướng hình thành phía sau võng mạc.",
    "medium",
  );

  addQuestion(
    "hyperopia-correction",
    "optics-hyperopia",
    "Loại kính thường dùng để hỗ trợ mắt viễn thị là gì?",
    "Thấu kính hội tụ",
    [
      "Thấu kính phân kỳ",
      "Gương phẳng",
      "Gương cầu lồi",
    ],
    "Kính hội tụ tăng khả năng hội tụ của hệ quang học mắt.",
    "easy",
  );

  addQuestion(
    "hyperopia-power-sign",
    "optics-hyperopia",
    "Kính hội tụ dùng hỗ trợ viễn thị có độ tụ mang dấu gì?",
    "Dương",
    [
      "Âm",
      "Luôn bằng 0",
      "Không xác định",
    ],
    "Thấu kính hội tụ có tiêu cự dương nên độ tụ dương.",
    "easy",
  );

  /* =====================================================
     10. LÃO THỊ
  ===================================================== */

  addQuestion(
    "presbyopia-definition",
    "optics-presbyopia",
    "Lão thị chủ yếu liên quan đến sự suy giảm khả năng nào của mắt theo tuổi?",
    "Khả năng điều tiết",
    [
      "Khả năng truyền âm",
      "Khả năng phản xạ ánh sáng của gương",
      "Khả năng tạo điện tích",
    ],
    "Khi tuổi tăng, khả năng điều tiết của mắt thường giảm.",
    "easy",
  );

  addQuestion(
    "presbyopia-near-point",
    "optics-presbyopia",
    "Khi khả năng điều tiết giảm do tuổi tác, điểm cực cận thường thay đổi thế nào?",
    "Ra xa mắt hơn",
    [
      "Tiến sát mắt hơn",
      "Luôn nằm ở vô cực",
      "Không bao giờ thay đổi",
    ],
    "Khả năng nhìn gần giảm làm điểm cực cận dịch ra xa.",
    "medium",
  );

  addQuestion(
    "presbyopia-reading",
    "optics-presbyopia",
    "Kính đọc sách cho người lão thị thường có tác dụng quang học kiểu nào?",
    "Hội tụ",
    [
      "Phân kỳ",
      "Phản xạ toàn phần",
      "Triệt tiêu hoàn toàn ánh sáng",
    ],
    "Kính đọc thường sử dụng độ tụ dương để hỗ trợ mắt nhìn gần.",
    "easy",
  );

  /* =====================================================
     11. PHÂN BIỆT CẬN - VIỄN
  ===================================================== */

  addQuestion(
    "compare-myopia-hyperopia",
    "optics-eye-defect-comparison",
    "Cặp ghép nào đúng?",
    "Cận thị - kính phân kỳ; viễn thị - kính hội tụ",
    [
      "Cận thị - kính hội tụ; viễn thị - kính phân kỳ",
      "Cả hai đều dùng gương phẳng",
      "Cả hai luôn dùng kính phân kỳ",
    ],
    "Cận thị được sửa bằng kính phân kỳ, còn viễn thị thường được hỗ trợ bằng kính hội tụ.",
    "easy",
  );

  addQuestion(
    "compare-image-position",
    "optics-eye-defect-comparison",
    "Trong mô hình đơn giản, cận thị và viễn thị khác nhau thế nào về vị trí ảnh khi mắt chưa được sửa?",
    "Cận: trước võng mạc; viễn: có xu hướng sau võng mạc",
    [
      "Cận: sau võng mạc; viễn: trước võng mạc",
      "Cả hai luôn đúng trên võng mạc",
      "Cả hai đều không tạo ảnh",
    ],
    "Mắt cận hội tụ quá mạnh đối với vật xa, còn mắt viễn có khả năng hội tụ chưa đủ trong tình huống nhìn gần.",
    "medium",
  );

  /* =====================================================
     12. MÁY ẢNH
  ===================================================== */

  addQuestion(
    "camera-sensor",
    "optics-camera",
    "Trong máy ảnh kỹ thuật số, bộ phận nào tiếp nhận ảnh quang học?",
    "Cảm biến ảnh",
    [
      "Loa",
      "Micro",
      "Pin",
    ],
    "Cảm biến ảnh nhận ánh sáng và chuyển thông tin quang học thành tín hiệu điện.",
    "easy",
  );

  addQuestion(
    "camera-image-type",
    "optics-camera",
    "Ảnh quang học tạo trên cảm biến máy ảnh là loại ảnh nào?",
    "Ảnh thật",
    [
      "Ảnh ảo",
      "Không phải ảnh",
      "Luôn là ảnh cùng chiều",
    ],
    "Các tia sáng hội tụ thực sự trên cảm biến nên tạo ảnh thật.",
    "easy",
  );

  addQuestion(
    "camera-image-orientation",
    "optics-camera",
    "Trong mô hình máy ảnh đơn giản, ảnh quang học tạo trên cảm biến có chiều thế nào so với vật?",
    "Ngược chiều",
    [
      "Cùng chiều",
      "Luôn nằm ngang",
      "Không có chiều",
    ],
    "Thấu kính hội tụ của máy ảnh tạo ảnh thật ngược chiều trên cảm biến.",
    "easy",
  );

  addQuestion(
    "camera-focus",
    "optics-camera",
    "Để ảnh rõ nét trên cảm biến, máy ảnh phải làm gì?",
    "Điều chỉnh để ảnh nằm đúng trên mặt cảm biến",
    [
      "Làm ánh sáng không đi vào máy",
      "Đưa cảm biến ra ngoài máy",
      "Biến thấu kính thành gương",
    ],
    "Lấy nét là điều chỉnh hệ quang học để ảnh được tạo đúng tại mặt phẳng cảm biến.",
    "medium",
  );

  addQuestion(
    "camera-aperture",
    "optics-camera",
    "Khẩu độ của máy ảnh có tác dụng trực tiếp quan trọng nào?",
    "Điều chỉnh lượng ánh sáng đi vào máy",
    [
      "Tạo âm thanh",
      "Thay đổi khối lượng máy",
      "Tạo điện tích cho vật",
    ],
    "Khẩu độ kiểm soát kích thước lỗ cho ánh sáng đi qua hệ quang học.",
    "easy",
  );

  /* =====================================================
     13. SO SÁNH MẮT VÀ MÁY ẢNH
  ===================================================== */

  addQuestion(
    "eye-camera-retina",
    "optics-eye-camera",
    "Trong phép so sánh đơn giản giữa mắt và máy ảnh, võng mạc tương ứng gần nhất với bộ phận nào?",
    "Cảm biến ảnh",
    [
      "Ống kính",
      "Khẩu độ",
      "Vỏ máy",
    ],
    "Võng mạc và cảm biến đều là nơi nhận ảnh quang học.",
    "easy",
  );

  addQuestion(
    "eye-camera-pupil",
    "optics-eye-camera",
    "Trong phép so sánh mắt với máy ảnh, đồng tử và mống mắt có vai trò gần giống bộ phận nào?",
    "Khẩu độ",
    [
      "Cảm biến",
      "Màn hình",
      "Pin",
    ],
    "Mống mắt và đồng tử kiểm soát lượng ánh sáng đi vào tương tự hệ khẩu độ.",
    "medium",
  );

  addQuestion(
    "eye-camera-common",
    "optics-eye-camera",
    "Điểm chung giữa mắt và máy ảnh là gì?",
    "Đều tạo ảnh thật trên bộ phận nhận ảnh",
    [
      "Đều chỉ tạo ảnh ảo",
      "Đều sử dụng gương phẳng làm bộ phận chính",
      "Đều không cần ánh sáng",
    ],
    "Mắt tạo ảnh thật trên võng mạc, máy ảnh tạo ảnh thật trên cảm biến.",
    "easy",
  );

  /* =====================================================
     14. KÍNH LÚP
  ===================================================== */

  addQuestion(
    "magnifier-lens",
    "optics-magnifying-glass",
    "Kính lúp về cơ bản là loại thấu kính nào?",
    "Thấu kính hội tụ có tiêu cự ngắn",
    [
      "Thấu kính phân kỳ",
      "Gương phẳng",
      "Gương cầu lồi",
    ],
    "Kính lúp sử dụng thấu kính hội tụ có tiêu cự tương đối ngắn.",
    "easy",
  );

  addQuestion(
    "magnifier-object",
    "optics-magnifying-glass",
    "Khi sử dụng kính lúp để quan sát vật nhỏ, vật thường được đặt ở đâu?",
    "Trong tiêu cự của kính",
    [
      "Ngoài 2F",
      "Đúng tại 2F",
      "Ở vô cực",
    ],
    "Vật nằm trong tiêu cự sẽ tạo ảnh ảo cùng chiều và lớn hơn vật.",
    "easy",
  );

  addQuestion(
    "magnifier-image",
    "optics-magnifying-glass",
    "Ảnh quan sát qua kính lúp có đặc điểm cơ bản nào?",
    "Ảnh ảo, cùng chiều và lớn hơn vật",
    [
      "Ảnh thật, ngược chiều và nhỏ hơn vật",
      "Ảnh thật, cùng chiều",
      "Ảnh ảo và nhỏ hơn vật",
    ],
    "Kính lúp hoạt động bằng cách tạo ảnh ảo phóng đại.",
    "easy",
  );

  addQuestion(
    "magnifier-screen",
    "optics-magnifying-glass",
    "Ảnh quan sát trực tiếp qua kính lúp có thể hứng trực tiếp trên màn không?",
    "Không",
    [
      "Có",
      "Luôn hứng tại 2F",
      "Chỉ hứng được ở tiêu điểm",
    ],
    "Ảnh quan sát qua kính lúp là ảnh ảo nên không thể hứng trực tiếp trên màn.",
    "easy",
  );

  /* =====================================================
     15. BỘI GIÁC KÍNH LÚP
  ===================================================== */

  addQuestion(
    "magnifier-angular",
    "optics-magnifying-glass",
    "Tác dụng chính của kính lúp đối với việc quan sát vật nhỏ là gì?",
    "Làm tăng góc trông của vật",
    [
      "Làm vật thật lớn lên",
      "Làm võng mạc lớn lên",
      "Làm ánh sáng ngừng truyền",
    ],
    "Kính lúp giúp mắt nhìn vật dưới góc trông lớn hơn.",
    "medium",
  );

  addQuestion(
    "magnifier-short-f",
    "optics-magnifying-glass",
    "Nếu các điều kiện khác tương tự, kính lúp có tiêu cự ngắn hơn thường cho khả năng phóng đại góc như thế nào?",
    "Lớn hơn",
    [
      "Nhỏ hơn",
      "Luôn bằng 1",
      "Luôn bằng 0",
    ],
    "Tiêu cự kính lúp càng ngắn thì bội giác đặc trưng thường càng lớn.",
    "medium",
  );

  addQuestion(
    "magnifier-g-formula",
    "optics-magnifying-glass",
    "Với quy ước khoảng cực cận chuẩn Đ = 25 cm và ngắm chừng ở vô cực, bội giác của kính lúp có thể tính gần đúng bằng công thức nào?",
    "G = 25/f",
    [
      "G = f/25",
      "G = 25f",
      "G = f + 25",
    ],
    "Khi f tính bằng cm, bội giác kính lúp ngắm chừng ở vô cực có thể viết G = 25/f.",
    "medium",
  );

  /* =====================================================
     16. TÍNH BỘI GIÁC KÍNH LÚP
  ===================================================== */

  const magnifierCases = [
    {
      f: 5,
      g: 5,
    },
    {
      f: 10,
      g: 2.5,
    },
    {
      f: 2.5,
      g: 10,
    },
    {
      f: 12.5,
      g: 2,
    },
    {
      f: 6.25,
      g: 4,
    },
  ];

  magnifierCases.forEach(
    (item, index) => {
      addQuestion(
        `magnifier-calc-${index}`,
        "optics-magnifier-calculation",
        `Một kính lúp có tiêu cự ${item.f} cm. ` +
          `Lấy khoảng cực cận chuẩn 25 cm và ngắm chừng ở vô cực. ` +
          `Bội giác gần đúng bằng bao nhiêu?`,
        item.g,
        [
          item.g * 2,
          item.g + 1,
          item.g / 2,
        ],
        `G = 25/f = 25/${item.f} = ${item.g}.`,
        "medium",
      );
    },
  );

  /* =====================================================
     17. KÍNH HIỂN VI
  ===================================================== */

  addQuestion(
    "microscope-purpose",
    "optics-microscope",
    "Kính hiển vi quang học được dùng chủ yếu để quan sát đối tượng nào?",
    "Các vật rất nhỏ",
    [
      "Các thiên thể rất xa",
      "Chỉ vật có kích thước rất lớn",
      "Chỉ vật phát âm",
    ],
    "Kính hiển vi giúp quan sát các vật rất nhỏ mà mắt thường khó phân biệt chi tiết.",
    "easy",
  );

  addQuestion(
    "microscope-lenses",
    "optics-microscope",
    "Kính hiển vi quang học đơn giản thường có hai hệ thấu kính chính nào?",
    "Vật kính và thị kính",
    [
      "Gương phẳng và lăng kính",
      "Đồng tử và võng mạc",
      "Khẩu độ và cảm biến",
    ],
    "Hai bộ phận quang học quan trọng của kính hiển vi là vật kính và thị kính.",
    "easy",
  );

  addQuestion(
    "microscope-objective",
    "optics-microscope",
    "Trong kính hiển vi, thấu kính nằm gần vật cần quan sát được gọi là gì?",
    "Vật kính",
    [
      "Thị kính",
      "Võng mạc",
      "Kính sửa tật",
    ],
    "Vật kính nằm gần mẫu vật.",
    "easy",
  );

  addQuestion(
    "microscope-eyepiece",
    "optics-microscope",
    "Trong kính hiển vi, bộ phận quang học nằm gần mắt người quan sát được gọi là gì?",
    "Thị kính",
    [
      "Vật kính",
      "Võng mạc",
      "Cảm biến",
    ],
    "Thị kính là bộ phận mà người quan sát nhìn qua.",
    "easy",
  );

  addQuestion(
    "microscope-objective-image",
    "optics-microscope",
    "Trong kính hiển vi quang học, vật kính thường tạo ảnh trung gian có đặc điểm nào?",
    "Ảnh thật và phóng đại",
    [
      "Ảnh ảo và luôn nhỏ hơn vật",
      "Không tạo ảnh",
      "Ảnh luôn bằng vật",
    ],
    "Vật kính tạo ảnh thật phóng đại làm vật cho thị kính.",
    "medium",
  );

  addQuestion(
    "microscope-final-image",
    "optics-microscope",
    "Ảnh cuối cùng mà mắt quan sát qua kính hiển vi thông thường là loại ảnh nào?",
    "Ảnh ảo",
    [
      "Ảnh thật trên thị kính",
      "Không phải ảnh",
      "Ảnh luôn bằng vật",
    ],
    "Thị kính hoạt động gần giống kính lúp và tạo ảnh ảo cuối cùng cho mắt quan sát.",
    "medium",
  );

  /* =====================================================
     18. KÍNH THIÊN VĂN
  ===================================================== */

  addQuestion(
    "telescope-purpose",
    "optics-telescope",
    "Kính thiên văn quang học được dùng chủ yếu để quan sát gì?",
    "Các vật ở rất xa",
    [
      "Chỉ các vật cực nhỏ đặt sát kính",
      "Chỉ âm thanh",
      "Chỉ điện tích",
    ],
    "Kính thiên văn giúp quan sát các vật rất xa như Mặt Trăng, hành tinh và sao.",
    "easy",
  );

  addQuestion(
    "telescope-parts",
    "optics-telescope",
    "Kính thiên văn khúc xạ cơ bản gồm hai bộ phận quang học chính nào?",
    "Vật kính và thị kính",
    [
      "Võng mạc và đồng tử",
      "Cảm biến và pin",
      "Gương phẳng và nhiệt kế",
    ],
    "Kính thiên văn khúc xạ cơ bản gồm vật kính và thị kính.",
    "easy",
  );

  addQuestion(
    "telescope-objective",
    "optics-telescope",
    "Trong kính thiên văn khúc xạ, vật kính có nhiệm vụ chính nào?",
    "Thu ánh sáng từ vật xa và tạo ảnh trung gian",
    [
      "Phát âm thanh",
      "Tạo điện tích",
      "Ngăn hoàn toàn ánh sáng",
    ],
    "Vật kính thu ánh sáng từ thiên thể và tạo ảnh thật trung gian.",
    "medium",
  );

  addQuestion(
    "telescope-eyepiece",
    "optics-telescope",
    "Thị kính của kính thiên văn có vai trò chính nào?",
    "Phóng đại góc quan sát ảnh trung gian",
    [
      "Làm thiên thể lớn thật",
      "Phát ánh sáng về phía thiên thể",
      "Thay đổi khoảng cách tới thiên thể",
    ],
    "Thị kính giúp mắt quan sát ảnh trung gian dưới góc trông lớn hơn.",
    "medium",
  );

  /* =====================================================
     19. KÍNH THIÊN VĂN - BỘI GIÁC
  ===================================================== */

  addQuestion(
    "telescope-magnification",
    "optics-telescope",
    "Với kính thiên văn khúc xạ ngắm chừng ở vô cực, độ lớn bội giác góc gần đúng được tính bằng công thức nào?",
    "|G| = f_vật kính / f_thị kính",
    [
      "|G| = f_thị kính / f_vật kính",
      "|G| = f_vật kính + f_thị kính",
      "|G| = f_vật kính × f_thị kính",
    ],
    "Độ lớn bội giác của kính thiên văn khúc xạ ngắm chừng ở vô cực bằng tỉ số tiêu cự vật kính và thị kính.",
    "medium",
  );

  const telescopeCases = [
    {
      objective: 100,
      eyepiece: 5,
      g: 20,
    },
    {
      objective: 80,
      eyepiece: 4,
      g: 20,
    },
    {
      objective: 120,
      eyepiece: 6,
      g: 20,
    },
    {
      objective: 100,
      eyepiece: 10,
      g: 10,
    },
    {
      objective: 150,
      eyepiece: 5,
      g: 30,
    },
  ];

  telescopeCases.forEach(
    (item, index) => {
      addQuestion(
        `telescope-calc-${index}`,
        "optics-telescope-calculation",
        `Một kính thiên văn khúc xạ có vật kính tiêu cự ${item.objective} cm ` +
          `và thị kính tiêu cự ${item.eyepiece} cm. ` +
          `Khi ngắm chừng ở vô cực, độ lớn bội giác gần đúng bằng bao nhiêu?`,
        item.g,
        [
          item.g / 2,
          item.g + 10,
          item.g * 2,
        ],
        `|G| = f_vật kính/f_thị kính = ${item.objective}/${item.eyepiece} = ${item.g}.`,
        "medium",
      );
    },
  );

  /* =====================================================
     20. SO SÁNH DỤNG CỤ QUANG
  ===================================================== */

  addQuestion(
    "compare-magnifier-microscope",
    "optics-instrument-comparison",
    "Kính lúp và kính hiển vi có điểm chung quan trọng nào?",
    "Đều giúp quan sát vật nhỏ dưới góc trông lớn hơn",
    [
      "Đều chỉ dùng quan sát thiên thể",
      "Đều không sử dụng thấu kính",
      "Đều chỉ tạo ảnh thật cuối cùng",
    ],
    "Cả kính lúp và kính hiển vi đều hỗ trợ quan sát các vật nhỏ.",
    "easy",
  );

  addQuestion(
    "compare-microscope-telescope",
    "optics-instrument-comparison",
    "Điểm khác biệt cơ bản về đối tượng quan sát của kính hiển vi và kính thiên văn là gì?",
    "Kính hiển vi quan sát vật rất nhỏ, kính thiên văn quan sát vật rất xa",
    [
      "Hai loại chỉ quan sát cùng một loại vật",
      "Kính hiển vi chỉ quan sát vật xa",
      "Kính thiên văn chỉ quan sát vật rất nhỏ",
    ],
    "Kính hiển vi dành cho vật nhỏ, còn kính thiên văn dành cho vật ở rất xa.",
    "easy",
  );

  addQuestion(
    "instrument-eyepiece",
    "optics-instrument-comparison",
    "Trong cả kính hiển vi và kính thiên văn, bộ phận mà mắt người quan sát nhìn qua được gọi là gì?",
    "Thị kính",
    [
      "Vật kính",
      "Võng mạc",
      "Mống mắt",
    ],
    "Thị kính là hệ quang học nằm gần mắt người quan sát.",
    "easy",
  );

  /* =====================================================
     21. GÓC TRÔNG
  ===================================================== */

  addQuestion(
    "angular-size-distance",
    "optics-angular-size",
    "Cùng một vật, khi đưa vật ra xa mắt hơn thì góc trông của vật thường thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Luôn bằng 90°",
      "Không phụ thuộc khoảng cách",
    ],
    "Vật càng xa thì thường chiếm góc trông nhỏ hơn.",
    "easy",
  );

  addQuestion(
    "angular-size-near",
    "optics-angular-size",
    "Cùng một vật, khi đưa vật lại gần mắt hơn trong giới hạn nhìn rõ thì góc trông thường thay đổi thế nào?",
    "Tăng",
    [
      "Giảm",
      "Bằng 0",
      "Không thay đổi",
    ],
    "Vật gần hơn thường tạo góc trông lớn hơn.",
    "easy",
  );

  addQuestion(
    "instrument-angular-purpose",
    "optics-angular-size",
    "Một mục đích quan trọng của nhiều dụng cụ quang như kính lúp, kính hiển vi và kính thiên văn là gì?",
    "Tăng góc trông của đối tượng",
    [
      "Tăng kích thước thật của đối tượng",
      "Giảm tốc độ ánh sáng về 0",
      "Làm vật phát sáng bắt buộc",
    ],
    "Các dụng cụ quang giúp mắt quan sát chi tiết hơn bằng cách tăng góc trông biểu kiến.",
    "medium",
  );

  /* =====================================================
     22. TỔNG HỢP MẮT
  ===================================================== */

  addQuestion(
    "eye-summary-1",
    "optics-eye-combined",
    "Một người nhìn vật xa không rõ nhưng nhìn gần khá rõ. Tật khúc xạ phù hợp nhất là gì?",
    "Cận thị",
    [
      "Viễn thị",
      "Mắt bình thường chắc chắn",
      "Không liên quan đến mắt",
    ],
    "Khó nhìn xa là đặc trưng phổ biến của cận thị.",
    "easy",
  );

  addQuestion(
    "eye-summary-2",
    "optics-eye-combined",
    "Một người cần kính có độ tụ -3 D để nhìn xa rõ. Kính đó thuộc loại nào?",
    "Thấu kính phân kỳ",
    [
      "Thấu kính hội tụ",
      "Gương phẳng",
      "Lăng kính",
    ],
    "Độ tụ âm tương ứng với thấu kính phân kỳ.",
    "easy",
  );

  addQuestion(
    "eye-summary-3",
    "optics-eye-combined",
    "Một kính sửa tật mắt có độ tụ +2 D. Đây là loại thấu kính nào?",
    "Thấu kính hội tụ",
    [
      "Thấu kính phân kỳ",
      "Gương cầu",
      "Gương phẳng",
    ],
    "Độ tụ dương tương ứng với thấu kính hội tụ.",
    "easy",
  );

  addQuestion(
    "eye-summary-4",
    "optics-eye-combined",
    "Khi mắt nhìn vật gần và vẫn tạo ảnh rõ trên võng mạc, độ tụ của mắt phải thay đổi theo hướng nào so với nhìn xa?",
    "Tăng",
    [
      "Giảm",
      "Bằng 0",
      "Không thể thay đổi",
    ],
    "Mắt tăng độ tụ khi chuyển từ nhìn xa sang nhìn gần.",
    "medium",
  );

  addQuestion(
    "eye-summary-5",
    "optics-eye-combined",
    "Nếu độ tụ của hệ quang học mắt tăng thì tiêu cự của hệ đó thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Không đổi",
      "Tăng gấp đôi trong mọi trường hợp",
    ],
    "D = 1/f nên D tăng thì f giảm.",
    "medium",
  );

  /* =====================================================
     23. TỔNG HỢP DỤNG CỤ QUANG
  ===================================================== */

  addQuestion(
    "instrument-summary-1",
    "optics-instrument-combined",
    "Muốn quan sát trực tiếp chữ rất nhỏ trên một linh kiện điện tử bằng dụng cụ đơn giản nhất, nên dùng gì?",
    "Kính lúp",
    [
      "Kính thiên văn",
      "Gương phẳng bắt buộc",
      "Kính cận",
    ],
    "Kính lúp là dụng cụ đơn giản để phóng đại góc quan sát vật nhỏ.",
    "easy",
  );

  addQuestion(
    "instrument-summary-2",
    "optics-instrument-combined",
    "Muốn quan sát cấu trúc rất nhỏ của một mẫu sinh học, dụng cụ thích hợp hơn là gì?",
    "Kính hiển vi",
    [
      "Kính thiên văn",
      "Gương chiếu hậu",
      "Kính cận",
    ],
    "Kính hiển vi được thiết kế để quan sát các chi tiết rất nhỏ.",
    "easy",
  );

  addQuestion(
    "instrument-summary-3",
    "optics-instrument-combined",
    "Muốn quan sát chi tiết bề mặt Mặt Trăng từ Trái Đất, dụng cụ quang thích hợp là gì?",
    "Kính thiên văn",
    [
      "Kính lúp",
      "Kính hiển vi",
      "Kính cận",
    ],
    "Kính thiên văn được thiết kế để quan sát các vật ở rất xa.",
    "easy",
  );

  addQuestion(
    "instrument-summary-4",
    "optics-instrument-combined",
    "Một kính lúp có tiêu cự giảm từ 10 cm xuống 5 cm. Với cùng quy ước ngắm chừng ở vô cực, bội giác thay đổi thế nào?",
    "Tăng gấp 2 lần",
    [
      "Giảm một nửa",
      "Không đổi",
      "Tăng gấp 4 lần",
    ],
    "G = 25/f nên khi f giảm một nửa thì G tăng gấp đôi.",
    "medium",
  );

  addQuestion(
    "instrument-summary-5",
    "optics-instrument-combined",
    "Một kính thiên văn có vật kính tiêu cự không đổi. Nếu tiêu cự thị kính giảm một nửa thì độ lớn bội giác thay đổi thế nào?",
    "Tăng gấp 2 lần",
    [
      "Giảm một nửa",
      "Không đổi",
      "Tăng gấp 4 lần",
    ],
    "|G| = f_vật kính/f_thị kính nên khi tiêu cự thị kính giảm một nửa, bội giác tăng gấp đôi.",
    "hard",
  );

  /* =====================================================
     24. CÂU KHÓ TỔNG HỢP
  ===================================================== */

  addQuestion(
    "hard-myopia-power",
    "optics-eye-calculation",
    "Một người cận thị đeo kính sát mắt có độ tụ -2,5 D để nhìn rõ vật ở rất xa. Điểm cực viễn của mắt khi không đeo kính gần bằng bao nhiêu?",
    "40 cm",
    [
      "25 cm",
      "50 cm",
      "250 cm",
    ],
    "f = 1/D = 1/(-2,5) = -0,4 m. Độ lớn khoảng cực viễn xấp xỉ 0,4 m = 40 cm.",
    "hard",
  );

  addQuestion(
    "hard-myopia-power5",
    "optics-eye-calculation",
    "Một người cận thị cần kính -5 D đeo sát mắt để nhìn rõ vật ở vô cực. Điểm cực viễn của mắt gần bằng bao nhiêu?",
    "20 cm",
    [
      "5 cm",
      "50 cm",
      "100 cm",
    ],
    "f = 1/(-5) m = -0,2 m nên cực viễn của mắt xấp xỉ 20 cm.",
    "hard",
  );

  addQuestion(
    "hard-telescope-change",
    "optics-telescope-calculation",
    "Một kính thiên văn có vật kính tiêu cự 120 cm và thị kính tiêu cự 6 cm. Nếu thay thị kính bằng loại tiêu cự 3 cm thì độ lớn bội giác mới bằng bao nhiêu?",
    "40",
    [
      "20",
      "10",
      "60",
    ],
    "|G| = 120/3 = 40.",
    "hard",
  );

  addQuestion(
    "hard-magnifier-f",
    "optics-magnifier-calculation",
    "Một kính lúp có bội giác G = 5 khi ngắm chừng ở vô cực, lấy khoảng cực cận chuẩn 25 cm. Tiêu cự của kính bằng bao nhiêu?",
    "5 cm",
    [
      "10 cm",
      "2,5 cm",
      "25 cm",
    ],
    "G = 25/f nên f = 25/G = 25/5 = 5 cm.",
    "hard",
  );

  addQuestion(
    "hard-magnifier-g10",
    "optics-magnifier-calculation",
    "Một kính lúp có bội giác G = 10 khi ngắm chừng ở vô cực. Lấy khoảng cực cận chuẩn 25 cm. Tiêu cự kính bằng bao nhiêu?",
    "2,5 cm",
    [
      "10 cm",
      "5 cm",
      "25 cm",
    ],
    "f = 25/G = 25/10 = 2,5 cm.",
    "hard",
  );

  return questions;
}
  /* ================= ÂM HỌC ================= */

 /* =========================================================
   ÂM HỌC - BLOCK 0
   KIẾN THỨC NỀN HIỆN CÓ
========================================================= */

function generateSoundBlock0Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-sound-b1-${id}`,
        topic: "sound",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  return questions;
}
/* =========================================================
   ÂM HỌC - BLOCK 1
   NGUỒN ÂM - DAO ĐỘNG - TẦN SỐ - ĐỘ CAO
   BIÊN ĐỘ - ĐỘ TO - MÔI TRƯỜNG TRUYỀN ÂM
========================================================= */

function generateSoundBlock1Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-sound-b1-${id}`,
        topic: "sound",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. NGUỒN ÂM
  ===================================================== */

  addQuestion(
    "source-definition",
    "sound-source",
    "Nguồn âm là gì?",
    "Vật phát ra âm",
    [
      "Vật hấp thụ toàn bộ ánh sáng",
      "Vật luôn đứng yên",
      "Vật không thể dao động",
    ],
    "Vật phát ra âm được gọi là nguồn âm.",
    "easy",
  );

  addQuestion(
    "source-vibration",
    "sound-source",
    "Khi phát ra âm, các nguồn âm thường có đặc điểm nào?",
    "Dao động",
    [
      "Đứng yên tuyệt đối",
      "Luôn nóng lên",
      "Luôn phát sáng",
    ],
    "Các vật phát ra âm đều có dao động.",
    "easy",
  );

  addQuestion(
    "guitar-source",
    "sound-source",
    "Khi đàn guitar phát ra âm, bộ phận nào dao động để tạo âm ban đầu?",
    "Dây đàn",
    [
      "Chân đàn",
      "Khóa đàn đứng yên",
      "Màu sơn của đàn",
    ],
    "Khi gảy đàn, dây đàn dao động và tạo ra âm.",
    "easy",
  );

  addQuestion(
    "drum-source",
    "sound-source",
    "Khi đánh trống, bộ phận nào dao động và phát ra âm?",
    "Mặt trống",
    [
      "Chân người đánh trống",
      "Màu của trống",
      "Không khí ngoài phòng không dao động",
    ],
    "Khi bị gõ, mặt trống dao động và tạo ra âm.",
    "easy",
  );

  addQuestion(
    "speaker-source",
    "sound-source",
    "Khi loa đang phát nhạc, bộ phận nào dao động để tạo ra âm trong không khí?",
    "Màng loa",
    [
      "Vỏ nhựa đứng yên",
      "Dây nguồn",
      "Nút âm lượng",
    ],
    "Màng loa dao động làm không khí xung quanh dao động và truyền âm.",
    "easy",
  );

  addQuestion(
    "voice-source",
    "sound-source",
    "Khi con người nói, bộ phận nào đóng vai trò quan trọng trong việc tạo âm?",
    "Dây thanh quản",
    [
      "Móng tay",
      "Xương chân",
      "Tóc",
    ],
    "Luồng khí làm dây thanh quản dao động và tạo ra âm.",
    "easy",
  );

  addQuestion(
    "tuning-fork",
    "sound-source",
    "Khi âm thoa phát ra âm, hiện tượng nào đang xảy ra?",
    "Hai nhánh âm thoa dao động",
    [
      "Âm thoa đứng yên hoàn toàn",
      "Âm thoa phát sáng",
      "Âm thoa mất khối lượng",
    ],
    "Hai nhánh âm thoa dao động và làm môi trường xung quanh dao động.",
    "easy",
  );

  /* =====================================================
     2. DAO ĐỘNG
  ===================================================== */

  addQuestion(
    "vibration-definition",
    "sound-vibration",
    "Dao động là chuyển động như thế nào?",
    "Chuyển động qua lại quanh vị trí cân bằng",
    [
      "Chỉ chuyển động thẳng một chiều",
      "Luôn chuyển động tròn đều",
      "Luôn đứng yên",
    ],
    "Dao động là chuyển động qua lại quanh một vị trí cân bằng.",
    "easy",
  );

  addQuestion(
    "stop-vibration",
    "sound-vibration",
    "Nếu một nguồn âm ngừng dao động hoàn toàn thì điều gì xảy ra?",
    "Nguồn đó ngừng phát âm",
    [
      "Âm phát ra mạnh hơn",
      "Tần số tăng vô hạn",
      "Âm biến thành ánh sáng",
    ],
    "Nguồn âm cần dao động để phát ra âm.",
    "easy",
  );

  addQuestion(
    "ruler-vibration",
    "sound-vibration",
    "Kẹp một đầu thước nhựa vào bàn rồi bật đầu còn lại. Khi nghe thấy âm, thước đang làm gì?",
    "Dao động",
    [
      "Đứng yên",
      "Tan chảy",
      "Phát sáng",
    ],
    "Đầu thước dao động qua lại và làm không khí dao động tạo ra âm.",
    "easy",
  );

  /* =====================================================
     3. SÓNG ÂM
  ===================================================== */

  addQuestion(
    "sound-wave",
    "sound-wave",
    "Âm truyền từ nguồn đến tai dưới dạng gì?",
    "Sóng âm",
    [
      "Dòng điện bắt buộc",
      "Tia sáng",
      "Dòng chất lỏng",
    ],
    "Dao động của nguồn âm lan truyền trong môi trường dưới dạng sóng âm.",
    "easy",
  );

  addQuestion(
    "sound-mechanical-wave",
    "sound-wave",
    "Sóng âm được xếp vào loại sóng nào?",
    "Sóng cơ",
    [
      "Sóng điện từ",
      "Tia gamma",
      "Tia tử ngoại",
    ],
    "Sóng âm cần môi trường vật chất để truyền nên là sóng cơ.",
    "medium",
  );

  addQuestion(
    "sound-carries-energy",
    "sound-wave",
    "Sóng âm truyền đi có thể mang theo đại lượng nào?",
    "Năng lượng",
    [
      "Toàn bộ vật chất của nguồn âm",
      "Khối lượng của nguồn âm",
      "Màu sắc của nguồn âm",
    ],
    "Sóng âm truyền năng lượng qua môi trường mà không mang toàn bộ vật chất của nguồn đi theo.",
    "medium",
  );

  /* =====================================================
     4. MÔI TRƯỜNG TRUYỀN ÂM
  ===================================================== */

  addQuestion(
    "medium-solid",
    "sound-medium",
    "Âm có thể truyền qua chất rắn không?",
    "Có",
    [
      "Không",
      "Chỉ khi chất rắn phát sáng",
      "Chỉ ở nhiệt độ 0°C",
    ],
    "Âm có thể truyền qua chất rắn.",
    "easy",
  );

  addQuestion(
    "medium-liquid",
    "sound-medium",
    "Âm có thể truyền qua chất lỏng không?",
    "Có",
    [
      "Không",
      "Chỉ qua nước nóng",
      "Chỉ khi có ánh sáng",
    ],
    "Âm có thể truyền qua các chất lỏng như nước.",
    "easy",
  );

  addQuestion(
    "medium-gas",
    "sound-medium",
    "Âm có thể truyền qua chất khí không?",
    "Có",
    [
      "Không",
      "Chỉ qua khí oxygen",
      "Chỉ khi trời nóng",
    ],
    "Không khí và các chất khí khác có thể truyền âm.",
    "easy",
  );

  addQuestion(
    "medium-three",
    "sound-medium",
    "Âm có thể truyền qua những môi trường vật chất nào?",
    "Chất rắn, chất lỏng và chất khí",
    [
      "Chỉ chất khí",
      "Chỉ chất lỏng",
      "Chỉ chất rắn",
    ],
    "Âm có thể truyền qua chất rắn, chất lỏng và chất khí.",
    "easy",
  );

  /* =====================================================
     5. ÂM TRONG CHÂN KHÔNG
  ===================================================== */

  addQuestion(
    "vacuum",
    "sound-vacuum",
    "Âm có truyền được trong chân không lý tưởng không?",
    "Không",
    [
      "Có",
      "Có và nhanh bằng ánh sáng",
      "Có và nhanh vô hạn",
    ],
    "Âm là sóng cơ nên cần môi trường vật chất để truyền.",
    "easy",
  );

  addQuestion(
    "vacuum-reason",
    "sound-vacuum",
    "Vì sao âm không truyền được trong chân không lý tưởng?",
    "Không có môi trường vật chất để truyền dao động",
    [
      "Vì chân không có quá nhiều không khí",
      "Vì âm luôn biến thành ánh sáng",
      "Vì nhiệt độ luôn bằng 0 K",
    ],
    "Sóng âm cần các phần tử vật chất truyền dao động từ nơi này sang nơi khác.",
    "medium",
  );

  addQuestion(
    "space-sound",
    "sound-vacuum",
    "Hai phi hành gia ở ngoài không gian trong vùng gần chân không có thể nói chuyện trực tiếp với nhau qua không gian bằng âm thanh không?",
    "Không",
    [
      "Có như trong không khí",
      "Có nếu nói thật to",
      "Có nếu âm có tần số cao",
    ],
    "Trong chân không, âm thanh không thể truyền trực tiếp từ người này đến người kia.",
    "easy",
  );

  /* =====================================================
     6. TẦN SỐ
  ===================================================== */

  addQuestion(
    "frequency-definition",
    "sound-frequency",
    "Tần số dao động cho biết điều gì?",
    "Số dao động thực hiện trong một giây",
    [
      "Khoảng cách âm truyền trong một giờ",
      "Khối lượng của nguồn âm",
      "Nhiệt độ của nguồn âm",
    ],
    "Tần số là số dao động thực hiện được trong một đơn vị thời gian, thường xét trong một giây.",
    "easy",
  );

  addQuestion(
    "frequency-unit",
    "sound-frequency",
    "Đơn vị SI của tần số là gì?",
    "Hertz (Hz)",
    [
      "Newton (N)",
      "Pascal (Pa)",
      "Joule (J)",
    ],
    "Đơn vị của tần số là hertz, ký hiệu Hz.",
    "easy",
  );

  addQuestion(
    "hz-meaning",
    "sound-frequency",
    "Một vật dao động với tần số 20 Hz nghĩa là gì?",
    "Vật thực hiện 20 dao động trong 1 giây",
    [
      "Vật thực hiện 20 dao động trong 20 giây",
      "Vật đi được 20 m trong 1 giây",
      "Vật phát âm có cường độ 20 dB",
    ],
    "20 Hz nghĩa là có 20 dao động mỗi giây.",
    "easy",
  );

  addQuestion(
    "frequency-100",
    "sound-frequency",
    "Một nguồn âm thực hiện 100 dao động trong 1 giây. Tần số của nguồn là bao nhiêu?",
    "100 Hz",
    [
      "1 Hz",
      "10 Hz",
      "1000 Hz",
    ],
    "f = N/t = 100/1 = 100 Hz.",
    "easy",
  );

  addQuestion(
    "frequency-200-2",
    "sound-frequency-calculation",
    "Một vật thực hiện 200 dao động trong 2 giây. Tần số dao động bằng bao nhiêu?",
    "100 Hz",
    [
      "200 Hz",
      "400 Hz",
      "50 Hz",
    ],
    "f = N/t = 200/2 = 100 Hz.",
    "medium",
  );

  addQuestion(
    "frequency-600-3",
    "sound-frequency-calculation",
    "Một nguồn âm thực hiện 600 dao động trong 3 giây. Tần số của nguồn bằng bao nhiêu?",
    "200 Hz",
    [
      "600 Hz",
      "1800 Hz",
      "100 Hz",
    ],
    "f = N/t = 600/3 = 200 Hz.",
    "medium",
  );

  /* =====================================================
     7. CHU KỲ
  ===================================================== */

  addQuestion(
    "period-definition",
    "sound-period",
    "Chu kỳ dao động là gì?",
    "Thời gian để thực hiện một dao động",
    [
      "Số dao động trong một giây",
      "Khoảng cách âm truyền trong một giây",
      "Độ lớn của biên độ",
    ],
    "Chu kỳ T là thời gian để vật thực hiện một dao động toàn phần.",
    "easy",
  );

  addQuestion(
    "period-unit",
    "sound-period",
    "Đơn vị SI của chu kỳ là gì?",
    "Giây (s)",
    [
      "Hertz (Hz)",
      "Decibel (dB)",
      "Mét trên giây (m/s)",
    ],
    "Chu kỳ là một khoảng thời gian nên đơn vị SI là giây.",
    "easy",
  );

  addQuestion(
    "period-frequency-formula",
    "sound-period",
    "Quan hệ giữa chu kỳ T và tần số f là gì?",
    "T = 1/f",
    [
      "T = f",
      "T = f²",
      "T = f + 1",
    ],
    "Chu kỳ và tần số là hai đại lượng nghịch đảo: T = 1/f.",
    "easy",
  );

  addQuestion(
    "frequency-period-formula",
    "sound-period",
    "Từ công thức T = 1/f, công thức tính tần số là gì?",
    "f = 1/T",
    [
      "f = T",
      "f = T²",
      "f = T + 1",
    ],
    "Tần số bằng nghịch đảo của chu kỳ.",
    "easy",
  );

  addQuestion(
    "period-calc-10",
    "sound-period-calculation",
    "Một nguồn âm dao động với tần số 10 Hz. Chu kỳ dao động bằng bao nhiêu?",
    "0,1 s",
    [
      "10 s",
      "1 s",
      "0,01 s",
    ],
    "T = 1/f = 1/10 = 0,1 s.",
    "medium",
  );

  addQuestion(
    "period-calc-50",
    "sound-period-calculation",
    "Một nguồn âm có tần số 50 Hz. Chu kỳ của dao động bằng bao nhiêu?",
    "0,02 s",
    [
      "0,2 s",
      "2 s",
      "50 s",
    ],
    "T = 1/50 = 0,02 s.",
    "medium",
  );

  /* =====================================================
     8. ĐỘ CAO CỦA ÂM
  ===================================================== */

  addQuestion(
    "pitch-frequency",
    "sound-frequency-pitch",
    "Độ cao của âm phụ thuộc chủ yếu vào đại lượng nào?",
    "Tần số",
    [
      "Khối lượng nguồn âm",
      "Màu sắc nguồn âm",
      "Nhiệt độ cơ thể người nghe",
    ],
    "Tần số dao động quyết định chủ yếu độ cao của âm.",
    "easy",
  );

  addQuestion(
    "high-frequency",
    "sound-frequency-pitch",
    "Tần số càng lớn thì âm nghe được thường như thế nào?",
    "Càng cao",
    [
      "Càng thấp",
      "Càng chậm",
      "Càng tối",
    ],
    "Tần số lớn tương ứng với âm cao.",
    "easy",
  );

  addQuestion(
    "low-frequency",
    "sound-frequency-pitch",
    "Tần số càng nhỏ thì âm nghe được thường như thế nào?",
    "Càng thấp",
    [
      "Càng cao",
      "Càng sáng",
      "Càng nhanh",
    ],
    "Tần số nhỏ tương ứng với âm thấp.",
    "easy",
  );

  addQuestion(
    "compare-frequency",
    "sound-frequency-pitch",
    "Âm A có tần số 200 Hz, âm B có tần số 500 Hz. Âm nào cao hơn?",
    "Âm B",
    [
      "Âm A",
      "Hai âm luôn cao như nhau",
      "Không âm nào có độ cao",
    ],
    "500 Hz lớn hơn 200 Hz nên âm B có độ cao lớn hơn.",
    "easy",
  );

  addQuestion(
    "compare-frequency-2",
    "sound-frequency-pitch",
    "Hai nguồn âm lần lượt có tần số 100 Hz và 1000 Hz. Nguồn nào phát âm thấp hơn?",
    "Nguồn 100 Hz",
    [
      "Nguồn 1000 Hz",
      "Hai nguồn luôn giống nhau",
      "Không thể phát ra âm",
    ],
    "Tần số nhỏ hơn tương ứng với âm thấp hơn.",
    "easy",
  );

  /* =====================================================
     9. BIÊN ĐỘ DAO ĐỘNG
  ===================================================== */

  addQuestion(
    "amplitude-definition",
    "sound-amplitude",
    "Biên độ dao động cho biết điều gì?",
    "Độ lệch lớn nhất khỏi vị trí cân bằng",
    [
      "Số dao động trong một giây",
      "Thời gian thực hiện một dao động",
      "Tốc độ truyền âm",
    ],
    "Biên độ là độ lệch lớn nhất của vật dao động so với vị trí cân bằng.",
    "easy",
  );

  addQuestion(
    "amplitude-loudness",
    "sound-amplitude-loudness",
    "Thông thường, nguồn âm dao động với biên độ lớn hơn sẽ tạo ra âm như thế nào?",
    "To hơn",
    [
      "Cao hơn trong mọi trường hợp",
      "Thấp hơn trong mọi trường hợp",
      "Không thể nghe được",
    ],
    "Biên độ dao động lớn thường làm âm phát ra to hơn.",
    "easy",
  );

  addQuestion(
    "amplitude-small",
    "sound-amplitude-loudness",
    "Nếu biên độ dao động của nguồn âm giảm thì âm thường thay đổi thế nào?",
    "Nhỏ hơn",
    [
      "Cao hơn",
      "Tần số chắc chắn tăng",
      "Truyền nhanh hơn",
    ],
    "Biên độ dao động nhỏ hơn thường làm âm nghe nhỏ hơn.",
    "easy",
  );

  /* =====================================================
     10. PHÂN BIỆT ĐỘ CAO VÀ ĐỘ TO
  ===================================================== */

  addQuestion(
    "pitch-vs-loudness",
    "sound-properties",
    "Đại lượng nào quyết định chủ yếu độ cao của âm?",
    "Tần số",
    [
      "Biên độ",
      "Khối lượng",
      "Thể tích căn phòng",
    ],
    "Độ cao phụ thuộc chủ yếu vào tần số dao động.",
    "easy",
  );

  addQuestion(
    "loudness-vs-pitch",
    "sound-properties",
    "Đặc trưng nào của dao động nguồn âm liên quan trực tiếp nhất đến âm to hay nhỏ?",
    "Biên độ dao động",
    [
      "Tần số",
      "Chu kỳ của Trái Đất",
      "Màu sắc nguồn âm",
    ],
    "Biên độ dao động lớn thường tạo âm to hơn.",
    "easy",
  );

  addQuestion(
    "frequency-change-only",
    "sound-properties",
    "Nếu tần số của nguồn âm tăng nhưng biên độ giữ nguyên, đặc điểm nào thay đổi rõ nhất?",
    "Độ cao của âm",
    [
      "Khối lượng nguồn",
      "Tốc độ ánh sáng",
      "Màu của nguồn",
    ],
    "Tần số tăng làm âm cao hơn.",
    "medium",
  );

  addQuestion(
    "amplitude-change-only",
    "sound-properties",
    "Nếu biên độ dao động tăng nhưng tần số giữ nguyên, âm thường thay đổi rõ nhất về đặc điểm nào?",
    "Độ to",
    [
      "Độ cao",
      "Tần số",
      "Chu kỳ",
    ],
    "Biên độ tăng làm âm thường nghe to hơn, còn tần số không đổi nên độ cao không đổi.",
    "medium",
  );

  /* =====================================================
     11. GIỚI HẠN NGHE
  ===================================================== */

  addQuestion(
    "human-hearing",
    "sound-hearing-range",
    "Khoảng tần số mà người trẻ có thính giác bình thường thường có thể nghe được gần đúng là bao nhiêu?",
    "20 Hz đến 20 000 Hz",
    [
      "0 Hz đến 10 Hz",
      "20 000 Hz đến 100 000 Hz",
      "1 Hz đến 5 Hz",
    ],
    "Khoảng nghe điển hình của người thường được lấy gần đúng từ 20 Hz đến 20 kHz.",
    "medium",
  );

  addQuestion(
    "infrasound",
    "sound-hearing-range",
    "Âm có tần số nhỏ hơn khoảng 20 Hz được gọi là gì?",
    "Hạ âm",
    [
      "Siêu âm",
      "Ánh sáng",
      "Âm nghe được bắt buộc",
    ],
    "Hạ âm có tần số thấp hơn giới hạn nghe thông thường của con người.",
    "medium",
  );

  addQuestion(
    "ultrasound",
    "sound-hearing-range",
    "Âm có tần số lớn hơn khoảng 20 000 Hz được gọi là gì?",
    "Siêu âm",
    [
      "Hạ âm",
      "Âm trầm",
      "Ánh sáng tử ngoại",
    ],
    "Siêu âm có tần số lớn hơn giới hạn nghe thông thường của con người.",
    "medium",
  );

  addQuestion(
    "ultrasound-25khz",
    "sound-hearing-range",
    "Một sóng âm có tần số 25 kHz. Đối với người bình thường, sóng này thuộc loại nào?",
    "Siêu âm",
    [
      "Hạ âm",
      "Âm nghe được thông thường",
      "Sóng ánh sáng",
    ],
    "25 kHz = 25 000 Hz, lớn hơn 20 000 Hz nên thuộc vùng siêu âm.",
    "medium",
  );

  addQuestion(
    "infrasound-10hz",
    "sound-hearing-range",
    "Một sóng âm có tần số 10 Hz thuộc loại nào?",
    "Hạ âm",
    [
      "Siêu âm",
      "Âm nghe được thông thường",
      "Ánh sáng nhìn thấy",
    ],
    "10 Hz nhỏ hơn khoảng 20 Hz nên thuộc vùng hạ âm.",
    "easy",
  );

  /* =====================================================
     12. TỐC ĐỘ TRUYỀN ÂM
  ===================================================== */

  addQuestion(
    "speed-medium",
    "sound-speed",
    "Tốc độ truyền âm có phụ thuộc vào môi trường truyền không?",
    "Có",
    [
      "Không",
      "Luôn bằng tốc độ ánh sáng",
      "Luôn bằng 0",
    ],
    "Tốc độ truyền âm phụ thuộc vào tính chất của môi trường.",
    "easy",
  );

  addQuestion(
    "speed-air",
    "sound-speed",
    "Ở nhiệt độ phòng, tốc độ truyền âm trong không khí có giá trị gần đúng khoảng bao nhiêu?",
    "340 m/s",
    [
      "3 × 10⁸ m/s",
      "34 m/s",
      "3,4 m/s",
    ],
    "Ở điều kiện gần nhiệt độ phòng, tốc độ âm trong không khí khoảng 340 m/s.",
    "medium",
  );

  addQuestion(
    "speed-general",
    "sound-speed",
    "Trong điều kiện thông thường, âm thường truyền nhanh nhất trong môi trường nào sau đây?",
    "Chất rắn",
    [
      "Chất khí",
      "Chân không",
      "Không có sự khác biệt",
    ],
    "Nhìn chung, âm truyền nhanh trong chất rắn hơn chất lỏng và chất khí.",
    "medium",
  );

  addQuestion(
    "speed-order",
    "sound-speed",
    "Thứ tự tốc độ truyền âm thường gặp từ lớn đến nhỏ là gì?",
    "Chất rắn > chất lỏng > chất khí",
    [
      "Chất khí > chất lỏng > chất rắn",
      "Chất lỏng > chất khí > chất rắn",
      "Chân không > chất khí > chất rắn",
    ],
    "Trong nhiều môi trường thông thường, âm truyền nhanh nhất trong chất rắn, sau đó đến chất lỏng và chất khí.",
    "medium",
  );

  /* =====================================================
     13. CÔNG THỨC QUÃNG ĐƯỜNG
  ===================================================== */

  addQuestion(
    "distance-formula",
    "sound-speed-calculation",
    "Nếu âm truyền với tốc độ v trong thời gian t thì quãng đường s được tính bằng công thức nào?",
    "s = vt",
    [
      "s = v/t",
      "s = t/v",
      "s = v + t",
    ],
    "Công thức chuyển động đều là s = vt.",
    "easy",
  );

  addQuestion(
    "speed-formula",
    "sound-speed-calculation",
    "Từ công thức s = vt, tốc độ truyền âm được tính bằng công thức nào?",
    "v = s/t",
    [
      "v = st",
      "v = t/s",
      "v = s + t",
    ],
    "Chia hai vế cho t ta được v = s/t.",
    "easy",
  );

  addQuestion(
    "time-formula",
    "sound-speed-calculation",
    "Từ công thức s = vt, thời gian truyền âm được tính bằng công thức nào?",
    "t = s/v",
    [
      "t = sv",
      "t = v/s",
      "t = s + v",
    ],
    "Từ s = vt suy ra t = s/v.",
    "easy",
  );

  addQuestion(
    "distance-calc",
    "sound-speed-calculation",
    "Âm truyền trong không khí với tốc độ 340 m/s. Trong 2 giây, âm truyền được quãng đường bao nhiêu?",
    "680 m",
    [
      "170 m",
      "340 m",
      "1360 m",
    ],
    "s = vt = 340 × 2 = 680 m.",
    "medium",
  );

  addQuestion(
    "time-calc",
    "sound-speed-calculation",
    "Âm truyền với tốc độ 340 m/s. Để truyền quãng đường 680 m cần thời gian bao lâu?",
    "2 s",
    [
      "1 s",
      "4 s",
      "0,5 s",
    ],
    "t = s/v = 680/340 = 2 s.",
    "medium",
  );

  /* =====================================================
     14. CÂU TỔNG HỢP
  ===================================================== */

  addQuestion(
    "combined-1",
    "sound-combined",
    "Một nguồn âm tăng tần số dao động nhưng giữ gần như nguyên biên độ. Âm phát ra thay đổi thế nào?",
    "Cao hơn",
    [
      "Thấp hơn",
      "Chắc chắn nhỏ hơn",
      "Không còn là âm",
    ],
    "Tần số tăng làm độ cao của âm tăng.",
    "medium",
  );

  addQuestion(
    "combined-2",
    "sound-combined",
    "Một nguồn âm tăng biên độ dao động nhưng giữ nguyên tần số. Âm phát ra thường thay đổi thế nào?",
    "To hơn nhưng độ cao không đổi",
    [
      "Cao hơn nhưng độ to không đổi",
      "Thấp hơn và nhỏ hơn",
      "Tần số tăng gấp đôi",
    ],
    "Biên độ liên quan đến độ to, còn tần số quyết định độ cao.",
    "medium",
  );

  addQuestion(
    "combined-3",
    "sound-combined",
    "Nguồn A có tần số 500 Hz, nguồn B có tần số 250 Hz. Tần số của A gấp bao nhiêu lần B?",
    "2 lần",
    [
      "4 lần",
      "0,5 lần",
      "250 lần",
    ],
    "500/250 = 2.",
    "easy",
  );

  addQuestion(
    "combined-4",
    "sound-combined",
    "Một vật thực hiện 400 dao động trong 2 giây. Tần số và chu kỳ của nó lần lượt bằng bao nhiêu?",
    "200 Hz và 0,005 s",
    [
      "400 Hz và 0,0025 s",
      "200 Hz và 0,02 s",
      "800 Hz và 0,005 s",
    ],
    "f = 400/2 = 200 Hz; T = 1/200 = 0,005 s.",
    "hard",
  );

  addQuestion(
    "combined-5",
    "sound-combined",
    "Một âm có chu kỳ 0,01 s. Tần số của âm bằng bao nhiêu?",
    "100 Hz",
    [
      "10 Hz",
      "1 Hz",
      "1000 Hz",
    ],
    "f = 1/T = 1/0,01 = 100 Hz.",
    "medium",
  );

  addQuestion(
    "combined-6",
    "sound-combined",
    "Hai âm có cùng tần số nhưng biên độ của âm A lớn hơn âm B. Nhận xét nào phù hợp nhất?",
    "A và B cao như nhau nhưng A thường to hơn",
    [
      "A cao hơn B",
      "B cao hơn A",
      "A và B bắt buộc to như nhau",
    ],
    "Cùng tần số nên cùng độ cao; biên độ A lớn hơn nên A thường nghe to hơn.",
    "medium",
  );

  addQuestion(
    "combined-7",
    "sound-combined",
    "Hai âm có cùng biên độ nhưng âm A có tần số lớn hơn âm B. Nhận xét nào phù hợp nhất?",
    "Âm A cao hơn âm B",
    [
      "Âm A chắc chắn nhỏ hơn B",
      "Âm B cao hơn A",
      "Hai âm bắt buộc có cùng độ cao",
    ],
    "Tần số lớn hơn tương ứng với âm cao hơn.",
    "medium",
  );

  addQuestion(
    "combined-8",
    "sound-combined",
    "Một nguồn dao động 1000 lần trong 5 giây. Tần số và chu kỳ của nguồn lần lượt là bao nhiêu?",
    "200 Hz và 0,005 s",
    [
      "5000 Hz và 0,2 s",
      "200 Hz và 0,05 s",
      "1000 Hz và 0,001 s",
    ],
    "f = 1000/5 = 200 Hz và T = 1/200 = 0,005 s.",
    "hard",
  );

  return questions;
}

/* =========================================================
   ÂM HỌC - BLOCK 2
   PHẢN XẠ ÂM - TIẾNG VANG - SONAR
   VẬT PHẢN XẠ / HẤP THỤ ÂM
========================================================= */

function generateSoundBlock2Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-sound-b2-${id}`,
        topic: "sound",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. PHẢN XẠ ÂM CƠ BẢN
  ===================================================== */

  addQuestion(
    "reflection-definition",
    "sound-reflection",
    "Hiện tượng âm gặp vật cản rồi truyền trở lại môi trường cũ được gọi là gì?",
    "Phản xạ âm",
    [
      "Khúc xạ ánh sáng",
      "Nhiễm điện",
      "Đối lưu",
    ],
    "Khi sóng âm gặp mặt chắn và truyền trở lại môi trường cũ, ta có hiện tượng phản xạ âm.",
    "easy",
  );

  addQuestion(
    "reflection-obstacle",
    "sound-reflection",
    "Để xảy ra phản xạ âm, sóng âm phải gặp yếu tố nào?",
    "Một mặt chắn hoặc vật cản",
    [
      "Nguồn điện bắt buộc",
      "Tia sáng",
      "Nam châm",
    ],
    "Phản xạ âm xảy ra khi sóng âm gặp một mặt chắn hoặc vật cản.",
    "easy",
  );

  addQuestion(
    "reflection-energy",
    "sound-reflection",
    "Khi âm gặp một bề mặt, một phần năng lượng âm có thể xảy ra hiện tượng nào?",
    "Bị phản xạ trở lại",
    [
      "Biến hoàn toàn thành ánh sáng",
      "Mất ngay lập tức trong mọi trường hợp",
      "Biến thành dòng điện trong mọi trường hợp",
    ],
    "Một phần năng lượng của sóng âm có thể bị phản xạ khi gặp bề mặt.",
    "easy",
  );

  addQuestion(
    "reflection-direction",
    "sound-reflection",
    "Âm phản xạ là âm có đặc điểm nào?",
    "Truyền trở lại sau khi gặp mặt chắn",
    [
      "Chỉ truyền thẳng qua mọi vật",
      "Không bao giờ tới tai người",
      "Luôn biến thành siêu âm",
    ],
    "Âm phản xạ được tạo ra khi sóng âm gặp vật cản rồi truyền trở lại.",
    "easy",
  );

  /* =====================================================
     2. TIẾNG VANG
  ===================================================== */

  addQuestion(
    "echo-definition",
    "sound-echo",
    "Tiếng vang hình thành chủ yếu do hiện tượng nào?",
    "Phản xạ âm",
    [
      "Phản xạ ánh sáng",
      "Khúc xạ ánh sáng",
      "Nhiễm điện",
    ],
    "Tiếng vang là kết quả của âm phản xạ đến tai đủ muộn so với âm trực tiếp.",
    "easy",
  );

  addQuestion(
    "echo-hearing",
    "sound-echo",
    "Khi nào ta có thể nghe âm phản xạ thành tiếng vang tách biệt với âm trực tiếp?",
    "Khi âm phản xạ đến tai đủ muộn so với âm trực tiếp",
    [
      "Khi hai âm đến tai hoàn toàn cùng lúc",
      "Khi không có vật phản xạ âm",
      "Khi nguồn âm không dao động",
    ],
    "Muốn nghe thành tiếng vang riêng biệt, âm phản xạ phải đến tai sau âm trực tiếp một khoảng thời gian đủ lớn.",
    "medium",
  );

  addQuestion(
    "echo-large-room",
    "sound-echo",
    "Vì sao trong một căn phòng rất lớn và trống có thể dễ nghe thấy tiếng vang hơn phòng nhỏ có nhiều rèm?",
    "Âm phản xạ mạnh và có quãng đường truyền dài hơn",
    [
      "Âm không phản xạ trong phòng lớn",
      "Không khí trong phòng lớn không truyền âm",
      "Rèm làm tăng phản xạ âm hoàn toàn",
    ],
    "Không gian lớn tạo quãng đường phản xạ dài, còn các vật mềm như rèm thường hấp thụ âm.",
    "medium",
  );

  addQuestion(
    "echo-mountain",
    "sound-echo",
    "Khi hét lớn trước một vách núi rồi nghe lại tiếng của mình, âm nghe lại chủ yếu là gì?",
    "Âm phản xạ từ vách núi",
    [
      "Âm do vách núi tự phát ra",
      "Sóng ánh sáng từ vách núi",
      "Âm truyền từ dưới đất lên",
    ],
    "Sóng âm gặp vách núi bị phản xạ trở lại và có thể tạo thành tiếng vang.",
    "easy",
  );

  addQuestion(
    "echo-well",
    "sound-echo",
    "Khi hét xuống một giếng sâu rồi nghe âm vọng lại, nguyên nhân chủ yếu là gì?",
    "Âm bị phản xạ bởi các bề mặt trong giếng",
    [
      "Nước tự phát ra giọng nói",
      "Âm biến thành ánh sáng rồi quay lại",
      "Trọng lực tạo ra âm mới giống hệt",
    ],
    "Âm truyền xuống giếng, phản xạ rồi truyền trở lại tai.",
    "easy",
  );

  /* =====================================================
     3. VẬT PHẢN XẠ ÂM TỐT
  ===================================================== */

  addQuestion(
    "hard-surface",
    "sound-reflection-material",
    "Loại bề mặt nào thường phản xạ âm tốt hơn?",
    "Bề mặt cứng và nhẵn",
    [
      "Bề mặt mềm và xốp",
      "Bông dày",
      "Mút tiêu âm",
    ],
    "Các bề mặt cứng, nhẵn thường phản xạ âm tốt.",
    "easy",
  );

  addQuestion(
    "concrete-wall",
    "sound-reflection-material",
    "Bức tường bê tông phẳng thường có khả năng nào đối với âm?",
    "Phản xạ âm khá tốt",
    [
      "Hấp thụ hoàn toàn mọi âm",
      "Không tương tác với âm",
      "Biến âm thành ánh sáng",
    ],
    "Bê tông là vật liệu cứng nên thường phản xạ một phần đáng kể năng lượng âm.",
    "easy",
  );

  addQuestion(
    "metal-reflection",
    "sound-reflection-material",
    "Một tấm kim loại lớn và cứng thường có khả năng phản xạ âm như thế nào?",
    "Tốt",
    [
      "Rất kém trong mọi trường hợp",
      "Không thể phản xạ âm",
      "Chỉ phản xạ ánh sáng",
    ],
    "Các bề mặt kim loại cứng thường phản xạ âm tốt.",
    "easy",
  );

  addQuestion(
    "stone-wall",
    "sound-reflection-material",
    "Vách đá lớn thường có thể tạo tiếng vang vì đặc điểm nào?",
    "Có bề mặt cứng phản xạ âm",
    [
      "Không có khả năng phản xạ âm",
      "Luôn hấp thụ toàn bộ âm",
      "Tự tạo ra âm giống người nói",
    ],
    "Bề mặt đá cứng có khả năng phản xạ sóng âm.",
    "easy",
  );

  /* =====================================================
     4. VẬT HẤP THỤ ÂM
  ===================================================== */

  addQuestion(
    "soft-material",
    "sound-absorption",
    "Loại vật liệu nào thường hấp thụ âm tốt hơn?",
    "Vật liệu mềm và xốp",
    [
      "Kim loại cứng nhẵn",
      "Kính phẳng",
      "Đá cứng",
    ],
    "Vật liệu mềm và xốp thường hấp thụ năng lượng âm tốt hơn.",
    "easy",
  );

  addQuestion(
    "curtain",
    "sound-absorption",
    "Rèm vải dày trong phòng có tác dụng nào đối với âm?",
    "Giúp hấp thụ âm và giảm phản xạ",
    [
      "Làm phản xạ âm mạnh hơn tường bê tông",
      "Làm âm truyền trong chân không",
      "Làm tốc độ âm bằng tốc độ ánh sáng",
    ],
    "Rèm vải dày hấp thụ một phần năng lượng âm và giảm âm phản xạ.",
    "easy",
  );

  addQuestion(
    "carpet",
    "sound-absorption",
    "Trải thảm trong phòng có thể giúp giảm tiếng vang vì sao?",
    "Thảm hấp thụ một phần âm",
    [
      "Thảm làm âm truyền nhanh vô hạn",
      "Thảm tạo thêm nguồn âm",
      "Thảm phản xạ toàn bộ âm",
    ],
    "Thảm mềm và xốp giúp hấp thụ một phần năng lượng âm.",
    "easy",
  );

  addQuestion(
    "foam",
    "sound-absorption",
    "Mút tiêu âm được sử dụng trong phòng thu chủ yếu để làm gì?",
    "Giảm âm phản xạ",
    [
      "Tăng tiếng vang tối đa",
      "Tăng tốc độ ánh sáng",
      "Tạo thêm nguồn âm",
    ],
    "Mút tiêu âm hấp thụ một phần năng lượng âm, giúp giảm phản xạ không mong muốn.",
    "easy",
  );

  addQuestion(
    "studio",
    "sound-absorption",
    "Tại sao phòng thu âm thường sử dụng các vật liệu hấp thụ âm?",
    "Để giảm phản xạ âm không mong muốn",
    [
      "Để âm không cần môi trường truyền",
      "Để tăng tiếng vang tối đa",
      "Để biến âm thành điện ngay lập tức",
    ],
    "Kiểm soát phản xạ giúp bản ghi âm rõ hơn và giảm tiếng vọng không mong muốn.",
    "medium",
  );

  /* =====================================================
     5. SO SÁNH VẬT LIỆU
  ===================================================== */

  addQuestion(
    "compare-concrete-curtain",
    "sound-material-comparison",
    "So với rèm vải dày, tường bê tông thường có khả năng nào lớn hơn?",
    "Phản xạ âm",
    [
      "Hấp thụ âm hoàn toàn",
      "Ngăn mọi dao động",
      "Truyền âm trong chân không",
    ],
    "Bê tông cứng phản xạ âm tốt hơn rèm vải mềm.",
    "easy",
  );

  addQuestion(
    "compare-foam-metal",
    "sound-material-comparison",
    "Trong hai vật liệu mút xốp và tấm kim loại, vật nào thường hấp thụ âm tốt hơn?",
    "Mút xốp",
    [
      "Tấm kim loại",
      "Hai vật luôn giống hệt nhau",
      "Không vật nào tương tác với âm",
    ],
    "Mút xốp có cấu trúc giúp hấp thụ âm tốt hơn bề mặt kim loại cứng.",
    "easy",
  );

  addQuestion(
    "compare-glass-carpet",
    "sound-material-comparison",
    "Trong hai bề mặt kính phẳng và thảm dày, bề mặt nào thường phản xạ âm mạnh hơn?",
    "Kính phẳng",
    [
      "Thảm dày",
      "Hai bề mặt luôn giống nhau",
      "Không bề mặt nào phản xạ âm",
    ],
    "Kính cứng và nhẵn thường phản xạ âm tốt hơn thảm.",
    "medium",
  );

  /* =====================================================
     6. KHOẢNG CÁCH BẰNG TIẾNG VANG
     s = vt / 2
  ===================================================== */

  addQuestion(
    "echo-distance-formula",
    "sound-echo-calculation",
    "Một người phát âm về phía vách núi và đo thời gian từ lúc phát âm đến lúc nghe tiếng vang là t. Nếu tốc độ âm là v, khoảng cách từ người đến vách núi được tính bằng công thức nào?",
    "d = vt/2",
    [
      "d = vt",
      "d = v/t",
      "d = 2v/t",
    ],
    "Âm phải đi từ người đến vách rồi quay trở lại, nên tổng quãng đường là 2d = vt.",
    "medium",
  );

  addQuestion(
    "echo-why-half",
    "sound-echo-calculation",
    "Vì sao khi tính khoảng cách đến vật phản xạ bằng tiếng vang phải chia quãng đường âm truyền cho 2?",
    "Vì âm đi đến vật phản xạ rồi quay trở lại",
    [
      "Vì tốc độ âm giảm còn một nửa",
      "Vì tần số âm giảm một nửa",
      "Vì âm chỉ truyền nửa thời gian",
    ],
    "Quãng đường đo được từ thời gian là tổng quãng đường đi và về.",
    "medium",
  );

  /* =====================================================
     7. TÍNH KHOẢNG CÁCH
     v = 340 m/s
  ===================================================== */

  const echoTimes = [
    0.2,
    0.4,
    0.5,
    0.6,
    0.8,
    1,
    1.2,
    1.5,
    2,
    2.5,
    3,
    4,
  ];

  for (const time of echoTimes) {
    const speed = 340;
    const distance =
      (speed * time) / 2;

    addQuestion(
      `echo-distance-${time}`,
      "sound-echo-calculation",

      `Một người đứng trước vách núi phát ra một âm. ` +
        `Sau ${time} s người đó nghe thấy tiếng vang. ` +
        `Biết tốc độ truyền âm trong không khí là 340 m/s. ` +
        `Khoảng cách từ người đến vách núi là bao nhiêu?`,

      `${distance} m`,

      [
        `${speed * time} m`,
        `${distance * 2} m`,
        `${distance / 2} m`,
      ],

      `Âm đi đến vách núi rồi quay trở lại nên ` +
        `2d = vt. d = 340 × ${time}/2 = ${distance} m.`,

      time <= 1
        ? "medium"
        : "hard",
    );
  }

  /* =====================================================
     8. TÍNH THỜI GIAN TIẾNG VANG
     t = 2d/v
  ===================================================== */

  const echoDistances = [
    34,
    68,
    85,
    102,
    136,
    170,
    204,
    255,
    340,
    510,
  ];

  for (const distance of echoDistances) {
    const speed = 340;

    const time =
      (2 * distance) / speed;

    addQuestion(
      `echo-time-${distance}`,
      "sound-echo-time",

      `Một người đứng cách vách núi ${distance} m rồi phát ra một âm. ` +
        `Biết tốc độ âm trong không khí là 340 m/s. ` +
        `Sau bao lâu kể từ lúc phát âm, người đó nhận được âm phản xạ?`,

      `${time} s`,

      [
        `${distance / speed} s`,
        `${time * 2} s`,
        `${time / 2} s`,
      ],

      `Âm phải đi quãng đường 2d = ${2 * distance} m. ` +
        `t = 2d/v = ${2 * distance}/340 = ${time} s.`,

      "medium",
    );
  }

  /* =====================================================
     9. TÍNH TỐC ĐỘ ÂM TỪ TIẾNG VANG
     v = 2d/t
  ===================================================== */

  const speedCases = [
    [170, 1],
    [340, 2],
    [510, 3],
    [680, 4],
    [85, 0.5],
    [136, 0.8],
    [255, 1.5],
  ];

  for (const [distance, time] of speedCases) {
    const speed =
      (2 * distance) / time;

    addQuestion(
      `echo-speed-${distance}-${time}`,
      "sound-echo-speed",

      `Một người đứng cách vách phản xạ ${distance} m. ` +
        `Thời gian từ lúc phát âm đến khi nhận lại âm phản xạ là ` +
        `${time} s. Tốc độ truyền âm bằng bao nhiêu?`,

      `${speed} m/s`,

      [
        `${distance / time} m/s`,
        `${distance * time} m/s`,
        `${speed * 2} m/s`,
      ],

      `Tổng quãng đường âm truyền là 2d = ${2 * distance} m. ` +
        `v = 2d/t = ${2 * distance}/${time} = ${speed} m/s.`,

      "hard",
    );
  }

  /* =====================================================
     10. SONAR
  ===================================================== */

  addQuestion(
    "sonar-principle",
    "sound-sonar",
    "SONAR xác định khoảng cách đến vật thể chủ yếu dựa trên hiện tượng nào?",
    "Phản xạ âm",
    [
      "Phản xạ ánh sáng nhìn thấy",
      "Nhiễm điện",
      "Dẫn nhiệt",
    ],
    "SONAR phát sóng âm và phân tích tín hiệu phản xạ trở lại.",
    "easy",
  );

  addQuestion(
    "sonar-wave",
    "sound-sonar",
    "Hệ thống SONAR thường sử dụng loại sóng nào để dò tìm vật thể dưới nước?",
    "Sóng âm",
    [
      "Sóng ánh sáng nhìn thấy bắt buộc",
      "Dòng điện một chiều",
      "Sóng nhiệt",
    ],
    "SONAR sử dụng sự truyền và phản xạ của sóng âm trong nước.",
    "easy",
  );

  addQuestion(
    "sonar-measure",
    "sound-sonar",
    "Để xác định khoảng cách bằng SONAR, đại lượng thời gian quan trọng cần đo là gì?",
    "Thời gian từ lúc phát sóng đến lúc nhận sóng phản xạ",
    [
      "Thời gian tàu hoạt động từ khi sản xuất",
      "Thời gian Mặt Trời mọc",
      "Thời gian người điều khiển nhấn nút",
    ],
    "Từ thời gian đi-về của sóng và tốc độ âm trong nước có thể tính khoảng cách.",
    "medium",
  );

  addQuestion(
    "sonar-depth",
    "sound-sonar",
    "Một tàu dùng SONAR phát sóng âm thẳng xuống đáy biển rồi nhận tín hiệu phản xạ. Để tính độ sâu, tại sao phải chia tổng quãng đường âm truyền cho 2?",
    "Vì âm đi từ tàu xuống đáy rồi quay lại tàu",
    [
      "Vì tốc độ âm giảm một nửa",
      "Vì tần số giảm một nửa",
      "Vì nước chỉ truyền một nửa năng lượng",
    ],
    "Thời gian đo được bao gồm cả hành trình đi xuống và quay trở lại.",
    "medium",
  );

  /* =====================================================
     11. SONAR - TÍNH ĐỘ SÂU
     v nước = 1500 m/s
  ===================================================== */

  const sonarTimes = [
    0.2,
    0.4,
    0.6,
    0.8,
    1,
    1.2,
    1.5,
    2,
    2.4,
    3,
    4,
    5,
  ];

  for (const time of sonarTimes) {
    const speed = 1500;

    const depth =
      (speed * time) / 2;

    addQuestion(
      `sonar-depth-${time}`,
      "sound-sonar-calculation",

      `Một tàu phát sóng âm thẳng xuống đáy biển. ` +
        `Sau ${time} s nhận được tín hiệu phản xạ. ` +
        `Biết tốc độ âm trong nước là 1500 m/s. ` +
        `Độ sâu của biển tại vị trí đó là bao nhiêu?`,

      `${depth} m`,

      [
        `${speed * time} m`,
        `${depth / 2} m`,
        `${depth * 2} m`,
      ],

      `Sóng đi xuống đáy rồi quay lại nên ` +
        `2h = vt. h = 1500 × ${time}/2 = ${depth} m.`,

      time <= 1
        ? "medium"
        : "hard",
    );
  }

  /* =====================================================
     12. SONAR - TÍNH THỜI GIAN
  ===================================================== */

  const sonarDepths = [
    150,
    300,
    450,
    600,
    750,
    900,
    1200,
    1500,
    1800,
    2250,
    3000,
  ];

  for (const depth of sonarDepths) {
    const speed = 1500;

    const time =
      (2 * depth) / speed;

    addQuestion(
      `sonar-time-${depth}`,
      "sound-sonar-time",

      `Độ sâu của biển là ${depth} m. ` +
        `Một tàu phát sóng âm thẳng xuống đáy biển. ` +
        `Biết tốc độ âm trong nước là 1500 m/s. ` +
        `Sau bao lâu tàu nhận được tín hiệu phản xạ?`,

      `${time} s`,

      [
        `${depth / speed} s`,
        `${time * 2} s`,
        `${time / 2} s`,
      ],

      `Tổng quãng đường sóng đi và về là ` +
        `${2 * depth} m. ` +
        `t = 2h/v = ${2 * depth}/1500 = ${time} s.`,

      "medium",
    );
  }

  /* =====================================================
     13. DƠI - ĐỊNH VỊ BẰNG ÂM
  ===================================================== */

  addQuestion(
    "bat-echolocation",
    "sound-echolocation",
    "Dơi có thể định hướng và xác định con mồi trong bóng tối nhờ chủ yếu vào hiện tượng nào?",
    "Phát âm và nhận âm phản xạ",
    [
      "Chỉ sử dụng ánh sáng Mặt Trời",
      "Tạo ra dòng điện trong không khí",
      "Dùng phản xạ nhiệt duy nhất",
    ],
    "Dơi sử dụng định vị bằng tiếng vang: phát âm rồi phân tích âm phản xạ.",
    "easy",
  );

  addQuestion(
    "bat-ultrasound",
    "sound-echolocation",
    "Nhiều loài dơi sử dụng loại âm nào trong định vị bằng tiếng vang?",
    "Siêu âm",
    [
      "Chỉ hạ âm",
      "Sóng ánh sáng",
      "Sóng vô tuyến bắt buộc",
    ],
    "Nhiều loài dơi phát siêu âm và phân tích tín hiệu phản xạ để định vị.",
    "medium",
  );

  addQuestion(
    "bat-distance",
    "sound-echolocation",
    "Dơi có thể ước lượng khoảng cách đến vật cản dựa chủ yếu vào yếu tố nào?",
    "Thời gian âm phản xạ quay trở lại",
    [
      "Màu sắc vật cản",
      "Khối lượng của Trái Đất",
      "Nhiệt độ của Mặt Trời",
    ],
    "Thời gian đi-về của sóng âm liên quan trực tiếp đến khoảng cách.",
    "medium",
  );

  /* =====================================================
     14. CÁ HEO
  ===================================================== */

  addQuestion(
    "dolphin-echolocation",
    "sound-echolocation",
    "Một số loài cá heo có khả năng xác định vật thể trong nước bằng cách nào?",
    "Phát âm và phân tích âm phản xạ",
    [
      "Chỉ dựa vào ánh sáng Mặt Trời",
      "Tạo từ trường cực mạnh",
      "Ngừng mọi dao động",
    ],
    "Cá heo có thể sử dụng cơ chế định vị bằng tiếng vang.",
    "easy",
  );

  addQuestion(
    "dolphin-environment",
    "sound-echolocation",
    "Khả năng định vị bằng tiếng vang của cá heo đặc biệt hữu ích trong môi trường nào?",
    "Nước",
    [
      "Chân không",
      "Không gian không có vật chất",
      "Bề mặt Mặt Trăng không có môi trường truyền âm",
    ],
    "Âm truyền tốt trong nước nên định vị bằng âm rất hữu ích đối với cá heo.",
    "easy",
  );

  /* =====================================================
     15. ĐO KHOẢNG CÁCH THỰC TẾ
  ===================================================== */

  const practicalEchoCases = [
    {
      id: "cliff-1",
      object: "vách núi",
      time: 1,
    },
    {
      id: "building-1",
      object: "tòa nhà lớn",
      time: 0.5,
    },
    {
      id: "wall-1",
      object: "bức tường",
      time: 0.4,
    },
    {
      id: "cliff-2",
      object: "vách đá",
      time: 2,
    },
    {
      id: "tunnel-1",
      object: "cuối đường hầm",
      time: 1.5,
    },
  ];

  for (const item of practicalEchoCases) {
    const speed = 340;

    const distance =
      (speed * item.time) / 2;

    addQuestion(
      `practical-${item.id}`,
      "sound-echo-practical",

      `Một người phát ra âm hướng về ${item.object} và nhận ` +
        `được âm phản xạ sau ${item.time} s. ` +
        `Lấy tốc độ âm là 340 m/s. ` +
        `Khoảng cách đến ${item.object} bằng bao nhiêu?`,

      `${distance} m`,

      [
        `${distance * 2} m`,
        `${distance / 2} m`,
        `${340 / item.time} m`,
      ],

      `Khoảng cách d = vt/2 = ` +
        `340 × ${item.time}/2 = ${distance} m.`,

      "medium",
    );
  }

  /* =====================================================
     16. PHÒNG HỌC - HỘI TRƯỜNG
  ===================================================== */

  addQuestion(
    "hall-echo",
    "sound-room-acoustics",
    "Một hội trường có quá nhiều bề mặt cứng và trống có thể gặp vấn đề âm học nào?",
    "Âm phản xạ nhiều gây tiếng vang hoặc âm kéo dài",
    [
      "Âm không thể truyền trong không khí",
      "Tốc độ âm bằng 0",
      "Nguồn âm ngừng dao động",
    ],
    "Các bề mặt cứng phản xạ âm mạnh có thể làm âm kéo dài và giảm độ rõ.",
    "medium",
  );

  addQuestion(
    "hall-curtain",
    "sound-room-acoustics",
    "Treo rèm dày trong hội trường có thể giúp cải thiện âm thanh bằng cách nào?",
    "Giảm bớt âm phản xạ",
    [
      "Tăng toàn bộ âm phản xạ",
      "Làm âm truyền nhanh bằng ánh sáng",
      "Loại bỏ môi trường truyền âm",
    ],
    "Rèm dày hấp thụ một phần âm nên giúp kiểm soát phản xạ.",
    "easy",
  );

  addQuestion(
    "cinema-wall",
    "sound-room-acoustics",
    "Tường rạp chiếu phim thường sử dụng vật liệu xử lý âm nhằm mục đích nào?",
    "Kiểm soát phản xạ và giảm âm không mong muốn",
    [
      "Tăng tiếng vang tối đa",
      "Ngăn hoàn toàn loa dao động",
      "Tăng tốc độ âm lên vô hạn",
    ],
    "Vật liệu xử lý âm giúp kiểm soát phản xạ và tăng độ rõ của âm thanh.",
    "medium",
  );

  /* =====================================================
     17. CÂU SUY LUẬN
  ===================================================== */

  addQuestion(
    "reasoning-distance-double",
    "sound-echo-reasoning",
    "Nếu khoảng cách từ người đến vách phản xạ tăng gấp đôi, tốc độ âm không đổi, thời gian nhận tiếng vang thay đổi thế nào?",
    "Tăng gấp đôi",
    [
      "Giảm một nửa",
      "Không đổi",
      "Tăng gấp bốn",
    ],
    "t = 2d/v. Khi v không đổi, thời gian t tỉ lệ thuận với khoảng cách d.",
    "medium",
  );

  addQuestion(
    "reasoning-distance-triple",
    "sound-echo-reasoning",
    "Nếu khoảng cách đến vật phản xạ tăng gấp 3 lần và tốc độ âm không đổi, thời gian đi-về của âm thay đổi thế nào?",
    "Tăng gấp 3 lần",
    [
      "Giảm 3 lần",
      "Tăng gấp 9 lần",
      "Không đổi",
    ],
    "Theo t = 2d/v, khi v không đổi thì t tỉ lệ thuận với d.",
    "medium",
  );

  addQuestion(
    "reasoning-speed-double",
    "sound-echo-reasoning",
    "Giữ nguyên khoảng cách đến vật phản xạ. Nếu tốc độ truyền âm tăng gấp đôi thì thời gian đi-về thay đổi thế nào?",
    "Giảm còn một nửa",
    [
      "Tăng gấp đôi",
      "Không đổi",
      "Tăng gấp bốn",
    ],
    "t = 2d/v nên khi v tăng gấp đôi, t giảm còn một nửa.",
    "hard",
  );

  addQuestion(
    "reasoning-time",
    "sound-echo-reasoning",
    "Trong cùng môi trường, vật phản xạ nào cho tín hiệu phản xạ quay lại muộn hơn?",
    "Vật ở xa hơn",
    [
      "Vật ở gần hơn",
      "Mọi vật luôn cho cùng thời gian",
      "Khoảng cách không ảnh hưởng thời gian",
    ],
    "Khoảng cách càng lớn thì sóng âm phải đi quãng đường càng dài.",
    "easy",
  );

  /* =====================================================
     18. CÂU TỔNG HỢP KHÓ
  ===================================================== */

  addQuestion(
    "hard-echo-1",
    "sound-echo-combined",
    "Một người đứng giữa hai vách đá A và B. Sau khi phát âm, người đó nghe tiếng vang từ A sau 1 s và từ B sau 2 s. Lấy tốc độ âm 340 m/s. Khoảng cách giữa hai vách đá là bao nhiêu?",
    "510 m",
    [
      "340 m",
      "680 m",
      "1020 m",
    ],
    "Khoảng cách đến A: dA = 340 × 1/2 = 170 m. Khoảng cách đến B: dB = 340 × 2/2 = 340 m. Tổng khoảng cách giữa hai vách là 170 + 340 = 510 m.",
    "hard",
  );

  addQuestion(
    "hard-echo-2",
    "sound-echo-combined",
    "Một tàu phát SONAR xuống đáy biển. Sau 4 s nhận lại tín hiệu. Nếu tốc độ âm trong nước là 1500 m/s, tổng quãng đường sóng âm đã truyền là bao nhiêu?",
    "6000 m",
    [
      "3000 m",
      "1500 m",
      "12000 m",
    ],
    "Tổng quãng đường sóng đi và về là s = vt = 1500 × 4 = 6000 m.",
    "medium",
  );

  addQuestion(
    "hard-echo-3",
    "sound-echo-combined",
    "SONAR nhận tín hiệu phản xạ sau 2 s trong nước. Nếu tốc độ âm là 1500 m/s, vật phản xạ cách nguồn phát bao xa?",
    "1500 m",
    [
      "3000 m",
      "750 m",
      "6000 m",
    ],
    "Khoảng cách một chiều d = vt/2 = 1500 × 2/2 = 1500 m.",
    "medium",
  );

  addQuestion(
    "hard-echo-4",
    "sound-echo-combined",
    "Một âm phản xạ đi tổng quãng đường 680 m trong 2 s. Tốc độ truyền âm bằng bao nhiêu?",
    "340 m/s",
    [
      "170 m/s",
      "680 m/s",
      "1360 m/s",
    ],
    "v = s/t = 680/2 = 340 m/s.",
    "medium",
  );

  addQuestion(
    "hard-echo-5",
    "sound-echo-combined",
    "Một người cách vách núi 340 m. Âm truyền với tốc độ 340 m/s. Thời gian từ lúc phát âm đến lúc nhận tiếng vang là bao nhiêu?",
    "2 s",
    [
      "1 s",
      "0,5 s",
      "4 s",
    ],
    "Âm phải đi 340 m đến vách và 340 m quay lại, tổng 680 m. t = 680/340 = 2 s.",
    "medium",
  );

  return questions;
}

/* =========================================================
   ÂM HỌC - BLOCK 3
   ĐỘ TO - BIÊN ĐỘ - CƯỜNG ĐỘ ÂM - DECIBEL
   NGƯỠNG NGHE - TIẾNG ỒN - CHỐNG Ô NHIỄM TIẾNG ỒN
========================================================= */

function generateSoundBlock3Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-sound-b3-${id}`,
        topic: "sound",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. BIÊN ĐỘ DAO ĐỘNG VÀ ĐỘ TO
  ===================================================== */

  addQuestion(
    "amplitude-definition",
    "sound-amplitude",
    "Biên độ dao động cho biết điều gì về mức độ dao động của nguồn âm?",
    "Độ lệch lớn nhất khỏi vị trí cân bằng",
    [
      "Số dao động trong một giây",
      "Thời gian truyền âm",
      "Tốc độ ánh sáng",
    ],
    "Biên độ là độ lệch lớn nhất của vật dao động so với vị trí cân bằng.",
    "easy",
  );

  addQuestion(
    "amplitude-loudness",
    "sound-amplitude",
    "Thông thường, nguồn âm dao động với biên độ càng lớn thì âm nghe được như thế nào?",
    "Càng to",
    [
      "Càng cao",
      "Càng thấp",
      "Luôn không nghe thấy",
    ],
    "Biên độ dao động lớn thường tạo âm có cường độ lớn hơn và nghe to hơn.",
    "easy",
  );

  addQuestion(
    "amplitude-small",
    "sound-amplitude",
    "Nếu biên độ dao động của nguồn âm nhỏ đi thì âm thường thay đổi thế nào?",
    "Nhỏ hơn",
    [
      "Cao hơn chắc chắn",
      "Thấp hơn chắc chắn",
      "Truyền nhanh hơn",
    ],
    "Biên độ nhỏ hơn thường làm cường độ âm giảm nên âm nghe nhỏ hơn.",
    "easy",
  );

  addQuestion(
    "amplitude-frequency-difference",
    "sound-amplitude-frequency",
    "Đại lượng nào liên quan trực tiếp hơn đến độ to của âm?",
    "Biên độ dao động",
    [
      "Tần số ánh sáng",
      "Khối lượng riêng của chân không",
      "Điện trở",
    ],
    "Biên độ dao động của nguồn âm liên quan đến cường độ và độ to của âm.",
    "easy",
  );

  addQuestion(
    "frequency-pitch-difference",
    "sound-amplitude-frequency",
    "Đại lượng nào quyết định chủ yếu độ cao của âm?",
    "Tần số",
    [
      "Biên độ",
      "Khoảng cách đến tường",
      "Khối lượng của người nghe",
    ],
    "Độ cao của âm phụ thuộc chủ yếu vào tần số dao động.",
    "easy",
  );

  addQuestion(
    "amplitude-not-pitch",
    "sound-amplitude-frequency",
    "Tăng biên độ dao động của nguồn âm nhưng giữ nguyên tần số chủ yếu làm thay đổi đặc điểm nào?",
    "Độ to của âm",
    [
      "Độ cao của âm",
      "Tốc độ ánh sáng",
      "Tần số của âm",
    ],
    "Khi tần số giữ nguyên, tăng biên độ chủ yếu làm âm to hơn.",
    "medium",
  );

  addQuestion(
    "frequency-not-loudness",
    "sound-amplitude-frequency",
    "Tăng tần số của nguồn âm nhưng giữ điều kiện khác gần như không đổi chủ yếu làm âm thay đổi thế nào?",
    "Âm cao hơn",
    [
      "Âm chắc chắn to hơn",
      "Âm chắc chắn nhỏ hơn",
      "Âm ngừng truyền",
    ],
    "Tần số lớn hơn tương ứng với âm cao hơn.",
    "medium",
  );

  /* =====================================================
     2. CƯỜNG ĐỘ ÂM
  ===================================================== */

  addQuestion(
    "intensity-definition",
    "sound-intensity",
    "Cường độ âm tại một điểm đặc trưng cho điều gì?",
    "Năng lượng âm truyền qua một đơn vị diện tích trong một đơn vị thời gian",
    [
      "Số tia sáng phát ra",
      "Khối lượng của nguồn âm",
      "Nhiệt độ tuyệt đối của nguồn",
    ],
    "Cường độ âm biểu thị công suất âm truyền qua một đơn vị diện tích vuông góc với phương truyền.",
    "medium",
  );

  addQuestion(
    "intensity-symbol",
    "sound-intensity",
    "Ký hiệu thường dùng cho cường độ âm là gì?",
    "I",
    [
      "R",
      "U",
      "Q",
    ],
    "Cường độ âm thường được ký hiệu là I.",
    "easy",
  );

  addQuestion(
    "intensity-unit",
    "sound-intensity",
    "Đơn vị SI của cường độ âm là gì?",
    "W/m²",
    [
      "W",
      "J",
      "Hz",
    ],
    "Cường độ âm là công suất trên diện tích nên có đơn vị W/m².",
    "easy",
  );

  addQuestion(
    "intensity-power-area",
    "sound-intensity",
    "Cường độ âm có thể được hiểu gần đúng là đại lượng nào?",
    "Công suất âm trên một đơn vị diện tích",
    [
      "Tần số nhân thời gian",
      "Khối lượng chia thể tích",
      "Lực nhân quãng đường",
    ],
    "Cường độ âm I liên hệ với công suất âm phân bố trên diện tích.",
    "medium",
  );

  /* =====================================================
     3. NGUỒN ĐIỂM - I = P/(4πr²)
  ===================================================== */

  addQuestion(
    "point-source-formula",
    "sound-intensity-formula",
    "Với nguồn âm điểm phát đều theo mọi hướng trong không gian tự do, cường độ âm ở khoảng cách r được tính gần đúng bằng công thức nào?",
    "I = P/(4πr²)",
    [
      "I = 4πPr²",
      "I = P/(4πr)",
      "I = Pr²",
    ],
    "Công suất P phân bố trên mặt cầu diện tích 4πr² nên I = P/(4πr²).",
    "hard",
  );

  addQuestion(
    "intensity-distance",
    "sound-intensity-distance",
    "Với nguồn âm điểm phát đều theo mọi hướng, khi khoảng cách đến nguồn tăng thì cường độ âm thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Luôn không đổi",
      "Luôn bằng 0",
    ],
    "Cường độ âm của nguồn điểm tỉ lệ nghịch với bình phương khoảng cách.",
    "easy",
  );

  addQuestion(
    "intensity-distance-double",
    "sound-intensity-distance",
    "Với nguồn âm điểm lý tưởng, nếu khoảng cách đến nguồn tăng gấp 2 lần thì cường độ âm giảm còn bao nhiêu?",
    "1/4",
    [
      "1/2",
      "1/8",
      "Không đổi",
    ],
    "I tỉ lệ nghịch với r². Khi r tăng 2 lần, I giảm 2² = 4 lần.",
    "medium",
  );

  addQuestion(
    "intensity-distance-triple",
    "sound-intensity-distance",
    "Với nguồn âm điểm lý tưởng, nếu khoảng cách đến nguồn tăng gấp 3 lần thì cường độ âm còn bao nhiêu so với ban đầu?",
    "1/9",
    [
      "1/3",
      "1/6",
      "1/27",
    ],
    "I ∝ 1/r² nên r tăng 3 lần làm I giảm 9 lần.",
    "medium",
  );

  addQuestion(
    "intensity-distance-four",
    "sound-intensity-distance",
    "Khoảng cách đến nguồn âm điểm tăng gấp 4 lần. Cường độ âm còn bao nhiêu?",
    "1/16",
    [
      "1/4",
      "1/8",
      "1/32",
    ],
    "I ∝ 1/r² nên cường độ giảm 4² = 16 lần.",
    "medium",
  );

  /* =====================================================
     4. GENERATOR TỈ LỆ KHOẢNG CÁCH
  ===================================================== */

  const distanceRatios = [
    2,
    3,
    4,
    5,
    6,
    8,
    10,
  ];

  for (const ratio of distanceRatios) {
    const intensityFactor =
      ratio * ratio;

    addQuestion(
      `distance-ratio-${ratio}`,
      "sound-intensity-ratio",

      `Một nguồn âm điểm phát đều theo mọi hướng. ` +
        `Nếu khoảng cách từ người nghe đến nguồn tăng gấp ${ratio} lần, ` +
        `cường độ âm giảm bao nhiêu lần?`,

      `${intensityFactor} lần`,

      [
        `${ratio} lần`,
        `${ratio * 2} lần`,
        `${intensityFactor * 2} lần`,
      ],

      `I ∝ 1/r². Khoảng cách tăng ${ratio} lần nên ` +
        `cường độ giảm ${ratio}² = ${intensityFactor} lần.`,

      ratio <= 3
        ? "medium"
        : "hard",
    );
  }

  /* =====================================================
     5. KHOẢNG CÁCH GIẢM
  ===================================================== */

  const approachRatios = [
    2,
    3,
    4,
    5,
  ];

  for (const ratio of approachRatios) {
    const factor =
      ratio * ratio;

    addQuestion(
      `approach-ratio-${ratio}`,
      "sound-intensity-ratio",

      `Một người tiến lại gần nguồn âm điểm sao cho khoảng cách ` +
        `giảm còn 1/${ratio} so với ban đầu. ` +
        `Bỏ qua hấp thụ âm của môi trường. Cường độ âm tăng bao nhiêu lần?`,

      `${factor} lần`,

      [
        `${ratio} lần`,
        `${ratio * 2} lần`,
        `${factor * 2} lần`,
      ],

      `I ∝ 1/r². Khoảng cách giảm ${ratio} lần nên ` +
        `cường độ tăng ${ratio}² = ${factor} lần.`,

      "hard",
    );
  }

  /* =====================================================
     6. MỨC CƯỜNG ĐỘ ÂM - DECIBEL
  ===================================================== */

  addQuestion(
    "decibel-name",
    "sound-decibel",
    "Đơn vị thường dùng để biểu thị mức cường độ âm là gì?",
    "Decibel (dB)",
    [
      "Hertz (Hz)",
      "Newton (N)",
      "Joule (J)",
    ],
    "Mức cường độ âm thường được biểu thị bằng decibel, ký hiệu dB.",
    "easy",
  );

  addQuestion(
    "decibel-symbol",
    "sound-decibel",
    "Ký hiệu dB là viết tắt của đơn vị nào?",
    "Decibel",
    [
      "Newton",
      "Pascal",
      "Hertz",
    ],
    "dB là ký hiệu của decibel.",
    "easy",
  );

  addQuestion(
    "level-symbol",
    "sound-decibel",
    "Mức cường độ âm thường được ký hiệu bằng đại lượng nào?",
    "L",
    [
      "m",
      "V",
      "R",
    ],
    "Trong vật lý, mức cường độ âm thường được ký hiệu là L.",
    "medium",
  );

  addQuestion(
    "level-formula",
    "sound-decibel-formula",
    "Công thức mức cường độ âm theo decibel là công thức nào?",
    "L = 10log₁₀(I/I₀)",
    [
      "L = I/I₀",
      "L = 10I/I₀",
      "L = I × I₀",
    ],
    "Mức cường độ âm được tính bởi L = 10log₁₀(I/I₀), đơn vị dB.",
    "hard",
  );

  addQuestion(
    "reference-intensity",
    "sound-decibel",
    "Cường độ âm chuẩn I₀ thường được lấy bằng bao nhiêu?",
    "10⁻¹² W/m²",
    [
      "10⁻⁶ W/m²",
      "1 W/m²",
      "10¹² W/m²",
    ],
    "Trong các bài toán âm học phổ thông, I₀ = 10⁻¹² W/m².",
    "medium",
  );

  /* =====================================================
     7. TÍNH MỨC CƯỜNG ĐỘ ÂM
     L = 10 log10(I/I0)
     I0 = 10^-12 W/m²
  ===================================================== */

  const intensityLevels = [
    { exponent: -12, level: 0 },
    { exponent: -11, level: 10 },
    { exponent: -10, level: 20 },
    { exponent: -9, level: 30 },
    { exponent: -8, level: 40 },
    { exponent: -7, level: 50 },
    { exponent: -6, level: 60 },
    { exponent: -5, level: 70 },
    { exponent: -4, level: 80 },
    { exponent: -3, level: 90 },
    { exponent: -2, level: 100 },
    { exponent: -1, level: 110 },
    { exponent: 0, level: 120 },
  ];

  for (const item of intensityLevels) {
    const intensityText =
      item.exponent === 0
        ? "1"
        : `10^${item.exponent}`;

    addQuestion(
      `level-${item.level}`,
      "sound-decibel-calculation",

      `Một âm có cường độ I = ${intensityText} W/m². ` +
        `Biết I₀ = 10^-12 W/m². ` +
        `Mức cường độ âm bằng bao nhiêu?`,

      `${item.level} dB`,

      [
        `${item.level + 10} dB`,
        `${Math.max(0, item.level - 10)} dB`,
        `${item.level + 20} dB`,
      ],

      `L = 10log₁₀(I/I₀). Với I = 10^${item.exponent} W/m² ` +
        `và I₀ = 10^-12 W/m², ta được L = ${item.level} dB.`,

      item.level <= 40
        ? "medium"
        : "hard",
    );
  }

  /* =====================================================
     8. QUAN HỆ dB VÀ CƯỜNG ĐỘ
  ===================================================== */

  addQuestion(
    "db-plus10",
    "sound-decibel-ratio",
    "Nếu cường độ âm tăng gấp 10 lần thì mức cường độ âm tăng bao nhiêu?",
    "10 dB",
    [
      "1 dB",
      "20 dB",
      "100 dB",
    ],
    "ΔL = 10log₁₀(10) = 10 dB.",
    "medium",
  );

  addQuestion(
    "db-plus20",
    "sound-decibel-ratio",
    "Nếu cường độ âm tăng gấp 100 lần thì mức cường độ âm tăng bao nhiêu?",
    "20 dB",
    [
      "10 dB",
      "100 dB",
      "2 dB",
    ],
    "ΔL = 10log₁₀(100) = 20 dB.",
    "medium",
  );

  addQuestion(
    "db-plus30",
    "sound-decibel-ratio",
    "Nếu cường độ âm tăng gấp 1000 lần thì mức cường độ âm tăng bao nhiêu?",
    "30 dB",
    [
      "10 dB",
      "20 dB",
      "100 dB",
    ],
    "ΔL = 10log₁₀(1000) = 30 dB.",
    "medium",
  );

  addQuestion(
    "db-minus10",
    "sound-decibel-ratio",
    "Nếu cường độ âm giảm 10 lần thì mức cường độ âm thay đổi thế nào?",
    "Giảm 10 dB",
    [
      "Tăng 10 dB",
      "Giảm 1 dB",
      "Không đổi",
    ],
    "Khi I giảm 10 lần, ΔL = 10log₁₀(1/10) = -10 dB.",
    "medium",
  );

  /* =====================================================
     9. GENERATOR dB
  ===================================================== */

  const intensityMultipliers = [
    { ratio: 10, db: 10 },
    { ratio: 100, db: 20 },
    { ratio: 1000, db: 30 },
    { ratio: 10000, db: 40 },
    { ratio: 100000, db: 50 },
    { ratio: 1000000, db: 60 },
  ];

  for (const item of intensityMultipliers) {
    addQuestion(
      `db-ratio-${item.ratio}`,
      "sound-decibel-ratio",

      `Cường độ âm thứ hai lớn gấp ${item.ratio} lần ` +
        `cường độ âm thứ nhất. Mức cường độ âm thứ hai ` +
        `lớn hơn mức thứ nhất bao nhiêu?`,

      `${item.db} dB`,

      [
        `${item.db / 10} dB`,
        `${item.db + 10} dB`,
        `${item.db * 2} dB`,
      ],

      `ΔL = 10log₁₀(I₂/I₁) = ` +
        `10log₁₀(${item.ratio}) = ${item.db} dB.`,

      "hard",
    );
  }

  /* =====================================================
     10. NGƯỠNG NGHE
  ===================================================== */

  addQuestion(
    "hearing-threshold",
    "sound-hearing-threshold",
    "Ngưỡng nghe thường được hiểu là gì?",
    "Cường độ âm nhỏ nhất mà tai người bình thường có thể cảm nhận trong điều kiện thích hợp",
    [
      "Âm lớn nhất tai chịu được",
      "Tần số lớn nhất của ánh sáng",
      "Tốc độ nhỏ nhất của âm",
    ],
    "Ngưỡng nghe là mức âm rất nhỏ bắt đầu có thể gây cảm giác âm.",
    "easy",
  );

  addQuestion(
    "hearing-threshold-db",
    "sound-hearing-threshold",
    "Mức cường độ âm tại ngưỡng nghe chuẩn thường được lấy xấp xỉ bao nhiêu?",
    "0 dB",
    [
      "50 dB",
      "100 dB",
      "200 dB",
    ],
    "Theo quy ước với I₀ = 10⁻¹² W/m², ngưỡng nghe tương ứng khoảng 0 dB.",
    "easy",
  );

  addQuestion(
    "zero-db",
    "sound-hearing-threshold",
    "Âm có mức cường độ 0 dB có nhất thiết nghĩa là hoàn toàn không có âm không?",
    "Không",
    [
      "Có, luôn hoàn toàn không có âm",
      "Có, vì cường độ bằng vô hạn",
      "Có, vì âm không thể truyền",
    ],
    "0 dB là mức tham chiếu gần ngưỡng nghe, không có nghĩa cường độ âm bằng 0.",
    "medium",
  );

  /* =====================================================
     11. NGƯỠNG ĐAU
  ===================================================== */

  addQuestion(
    "pain-threshold",
    "sound-pain-threshold",
    "Âm quá lớn có thể gây cảm giác đau và nguy cơ tổn thương cơ quan nào?",
    "Tai",
    [
      "Chỉ móng tay",
      "Chỉ tóc",
      "Không cơ quan nào",
    ],
    "Âm quá mạnh có thể gây đau và làm tổn thương hệ thính giác.",
    "easy",
  );

  addQuestion(
    "pain-threshold-level",
    "sound-pain-threshold",
    "Ngưỡng đau của tai người thường được nhắc đến ở vùng mức âm xấp xỉ nào?",
    "Khoảng 120–130 dB",
    [
      "Khoảng 0–5 dB",
      "Khoảng 10–20 dB",
      "Khoảng 30–40 dB",
    ],
    "Mức âm khoảng 120–130 dB thường nằm gần vùng gây đau, tùy người và điều kiện.",
    "medium",
  );

  addQuestion(
    "loud-sound-risk",
    "sound-hearing-safety",
    "Tiếp xúc với âm thanh rất lớn trong thời gian dài có thể gây hậu quả nào?",
    "Tổn thương thính giác",
    [
      "Làm khả năng nghe tốt lên vô hạn",
      "Làm âm truyền trong chân không",
      "Làm tai không bao giờ mệt",
    ],
    "Âm thanh mạnh kéo dài có thể gây tổn thương hệ thính giác.",
    "easy",
  );

  /* =====================================================
     12. MỘT SỐ MỨC ÂM THAM KHẢO
     Dùng câu hỏi tương đối, tránh khẳng định tuyệt đối
  ===================================================== */

  addQuestion(
    "whisper-level",
    "sound-level-practical",
    "Tiếng thì thầm thường thuộc nhóm âm nào so với tiếng xe cộ đông đúc?",
    "Nhỏ hơn nhiều",
    [
      "Lớn hơn nhiều",
      "Luôn bằng nhau",
      "Không thể là âm thanh",
    ],
    "Tiếng thì thầm thường có mức âm thấp hơn đáng kể so với giao thông đông đúc.",
    "easy",
  );

  addQuestion(
    "conversation-level",
    "sound-level-practical",
    "Trong điều kiện thông thường, tiếng nói chuyện bình thường có mức âm như thế nào so với tiếng thì thầm?",
    "Thường lớn hơn",
    [
      "Luôn nhỏ hơn",
      "Luôn bằng 0 dB",
      "Không tạo ra sóng âm",
    ],
    "Nói chuyện bình thường thường tạo mức âm lớn hơn tiếng thì thầm.",
    "easy",
  );

  addQuestion(
    "traffic-level",
    "sound-level-practical",
    "So với cuộc trò chuyện bình thường, tiếng giao thông đông đúc thường có mức âm như thế nào?",
    "Thường lớn hơn",
    [
      "Luôn nhỏ hơn",
      "Luôn bằng 0",
      "Không phải âm thanh",
    ],
    "Giao thông đông đúc thường tạo tiếng ồn lớn hơn cuộc trò chuyện bình thường.",
    "easy",
  );

  /* =====================================================
     13. Ô NHIỄM TIẾNG ỒN
  ===================================================== */

  addQuestion(
    "noise-pollution-definition",
    "sound-noise-pollution",
    "Ô nhiễm tiếng ồn xảy ra khi nào?",
    "Tiếng ồn gây ảnh hưởng xấu đến sinh hoạt, sức khỏe hoặc môi trường sống",
    [
      "Khi mọi âm thanh đều biến mất",
      "Chỉ khi không có nguồn âm",
      "Chỉ khi âm có tần số bằng 0",
    ],
    "Tiếng ồn quá mức hoặc kéo dài có thể gây ảnh hưởng xấu đến con người và môi trường.",
    "easy",
  );

  addQuestion(
    "noise-traffic",
    "sound-noise-pollution",
    "Nguồn nào sau đây có thể gây ô nhiễm tiếng ồn ở đô thị?",
    "Giao thông đông đúc",
    [
      "Một quyển sách đặt yên",
      "Một chiếc gối không dao động",
      "Một bóng đèn đã tắt",
    ],
    "Xe cộ, còi xe và hoạt động giao thông là nguồn tiếng ồn phổ biến ở đô thị.",
    "easy",
  );

  addQuestion(
    "noise-construction",
    "sound-noise-pollution",
    "Hoạt động nào có thể tạo tiếng ồn lớn trong khu dân cư?",
    "Khoan và thi công công trình",
    [
      "Đọc sách im lặng",
      "Viết bằng bút chì nhẹ nhàng",
      "Đặt một chiếc khăn lên bàn",
    ],
    "Máy khoan và thiết bị xây dựng có thể tạo mức tiếng ồn lớn.",
    "easy",
  );

  addQuestion(
    "noise-factory",
    "sound-noise-pollution",
    "Trong nhà máy, thiết bị nào có thể là nguồn tiếng ồn đáng kể?",
    "Máy móc công nghiệp",
    [
      "Tờ giấy đứng yên",
      "Chiếc cốc không chuyển động",
      "Đèn tắt",
    ],
    "Máy móc công nghiệp khi hoạt động có thể tạo ra tiếng ồn mạnh.",
    "easy",
  );

  /* =====================================================
     14. TÁC HẠI TIẾNG ỒN
  ===================================================== */

  addQuestion(
    "noise-concentration",
    "sound-noise-effects",
    "Tiếng ồn lớn kéo dài có thể ảnh hưởng đến khả năng nào?",
    "Tập trung",
    [
      "Làm tập trung tốt lên trong mọi trường hợp",
      "Làm âm biến thành ánh sáng",
      "Làm mất trọng lực",
    ],
    "Tiếng ồn có thể gây mất tập trung và ảnh hưởng hiệu quả học tập, làm việc.",
    "easy",
  );

  addQuestion(
    "noise-sleep",
    "sound-noise-effects",
    "Tiếng ồn vào ban đêm có thể gây ảnh hưởng nào?",
    "Làm gián đoạn giấc ngủ",
    [
      "Luôn làm ngủ sâu hơn",
      "Làm âm ngừng truyền",
      "Không thể ảnh hưởng con người",
    ],
    "Tiếng ồn có thể làm khó ngủ hoặc gián đoạn giấc ngủ.",
    "easy",
  );

  addQuestion(
    "noise-hearing",
    "sound-noise-effects",
    "Tiếp xúc lâu với tiếng ồn mạnh có thể ảnh hưởng trực tiếp đến khả năng nào?",
    "Nghe",
    [
      "Phản xạ ánh sáng của gương",
      "Khối lượng Trái Đất",
      "Điện tích của electron",
    ],
    "Tiếng ồn mạnh kéo dài có nguy cơ gây suy giảm thính lực.",
    "easy",
  );

  /* =====================================================
     15. BIỆN PHÁP CHỐNG TIẾNG ỒN
  ===================================================== */

  addQuestion(
    "noise-source-reduction",
    "sound-noise-control",
    "Biện pháp nào giúp giảm tiếng ồn ngay tại nguồn?",
    "Giảm độ rung và tiếng phát ra của máy móc",
    [
      "Làm máy rung mạnh hơn",
      "Tháo toàn bộ bộ giảm âm",
      "Tăng công suất loa",
    ],
    "Giảm tiếng ồn tại nguồn là một trong những biện pháp hiệu quả nhất.",
    "easy",
  );

  addQuestion(
    "noise-barrier",
    "sound-noise-control",
    "Tường chắn tiếng ồn ven đường có tác dụng chủ yếu nào?",
    "Giảm âm truyền trực tiếp đến khu vực cần bảo vệ",
    [
      "Tăng âm đến khu dân cư",
      "Tạo thêm nguồn âm",
      "Làm tốc độ âm bằng 0",
    ],
    "Tường chắn giúp cản và làm suy giảm đường truyền của âm.",
    "easy",
  );

  addQuestion(
    "noise-window",
    "sound-noise-control",
    "Cửa kính cách âm được sử dụng chủ yếu nhằm mục đích nào?",
    "Giảm tiếng ồn truyền từ ngoài vào trong",
    [
      "Tăng tiếng ồn bên ngoài",
      "Tạo thêm tiếng vang",
      "Tăng tần số mọi âm",
    ],
    "Cửa có khả năng cách âm giúp giảm năng lượng âm truyền qua.",
    "easy",
  );

  addQuestion(
    "noise-ear-protection",
    "sound-noise-control",
    "Khi phải làm việc trong môi trường có tiếng ồn lớn, biện pháp bảo vệ cá nhân phù hợp là gì?",
    "Sử dụng thiết bị bảo vệ thính giác phù hợp",
    [
      "Đứng sát nguồn âm hơn",
      "Tăng âm lượng tai nghe",
      "Tháo mọi thiết bị bảo vệ",
    ],
    "Thiết bị bảo vệ thính giác có thể giúp giảm mức âm tới tai.",
    "easy",
  );

  addQuestion(
    "noise-distance",
    "sound-noise-control",
    "Nếu có thể, tăng khoảng cách đến nguồn tiếng ồn thường có tác dụng gì?",
    "Giảm cường độ âm nhận được",
    [
      "Tăng cường độ âm",
      "Không bao giờ ảnh hưởng",
      "Làm âm truyền nhanh hơn",
    ],
    "Thông thường cường độ âm giảm khi khoảng cách đến nguồn tăng.",
    "easy",
  );

  /* =====================================================
     16. BA NHÓM BIỆN PHÁP CHỐNG ỒN
  ===================================================== */

  addQuestion(
    "noise-three-methods",
    "sound-noise-control",
    "Các biện pháp chống ô nhiễm tiếng ồn có thể được thực hiện ở những vị trí nào?",
    "Tại nguồn, trên đường truyền và tại người nhận",
    [
      "Chỉ tại nguồn",
      "Chỉ tại người nghe",
      "Chỉ ngoài khí quyển",
    ],
    "Kiểm soát tiếng ồn thường gồm giảm tại nguồn, hạn chế trên đường truyền và bảo vệ người nhận.",
    "medium",
  );

  addQuestion(
    "noise-path",
    "sound-noise-control",
    "Xây tường chắn âm giữa đường cao tốc và khu dân cư thuộc nhóm biện pháp nào?",
    "Giảm tiếng ồn trên đường truyền",
    [
      "Tăng tiếng ồn tại nguồn",
      "Tăng độ nhạy tai",
      "Tạo thêm nguồn âm",
    ],
    "Tường chắn tác động vào đường truyền âm từ nguồn đến người nhận.",
    "medium",
  );

  addQuestion(
    "noise-receiver",
    "sound-noise-control",
    "Dùng thiết bị bảo vệ thính giác thuộc nhóm biện pháp nào?",
    "Bảo vệ tại người nhận",
    [
      "Tăng tiếng ồn tại nguồn",
      "Tăng phản xạ âm trong phòng",
      "Tăng công suất nguồn",
    ],
    "Thiết bị bảo vệ tai làm giảm lượng âm đến hệ thính giác.",
    "medium",
  );

  /* =====================================================
     17. CÂY XANH VÀ TIẾNG ỒN
  ===================================================== */

  addQuestion(
    "trees-noise",
    "sound-noise-control",
    "Dải cây xanh giữa đường giao thông và khu dân cư có thể góp phần làm gì?",
    "Giảm một phần tác động của tiếng ồn",
    [
      "Làm tiếng ồn tăng vô hạn",
      "Làm âm truyền được trong chân không",
      "Tạo thêm còi xe",
    ],
    "Cây xanh và địa hình có thể góp phần phân tán, hấp thụ và che chắn một phần âm.",
    "easy",
  );

  /* =====================================================
     18. CÂU TÌNH HUỐNG
  ===================================================== */

  addQuestion(
    "scenario-bedroom",
    "sound-noise-practical",
    "Một căn phòng gần đường lớn thường xuyên bị tiếng xe làm ảnh hưởng giấc ngủ. Biện pháp nào phù hợp nhất trong các lựa chọn sau?",
    "Cải thiện cửa và vật liệu cách âm của phòng",
    [
      "Mở rộng toàn bộ cửa sổ",
      "Đặt thêm loa lớn trong phòng",
      "Tăng tiếng còi ngoài đường",
    ],
    "Tăng khả năng cách âm của cửa và kết cấu phòng giúp giảm âm truyền vào.",
    "medium",
  );

  addQuestion(
    "scenario-machine",
    "sound-noise-practical",
    "Một máy công nghiệp rung mạnh và tạo nhiều tiếng ồn. Biện pháp ưu tiên hợp lý là gì?",
    "Giảm rung và xử lý tiếng ồn ngay tại máy",
    [
      "Làm máy rung mạnh hơn",
      "Tăng tốc máy chỉ để tạo thêm âm",
      "Đặt người lao động sát máy hơn",
    ],
    "Xử lý tiếng ồn tại nguồn thường mang lại hiệu quả cao.",
    "medium",
  );

  addQuestion(
    "scenario-school",
    "sound-noise-practical",
    "Một trường học nằm gần đường có nhiều xe tải. Giải pháp nào có thể giúp giảm tiếng ồn vào lớp học?",
    "Sử dụng cửa cách âm và bố trí vật cản âm phù hợp",
    [
      "Mở toàn bộ cửa khi xe chạy",
      "Lắp loa ngoài lớp phát lớn hơn",
      "Tăng số lượng còi xe",
    ],
    "Kết hợp cách âm và vật cản giúp hạn chế âm từ giao thông truyền vào.",
    "medium",
  );

  /* =====================================================
     19. CÂU PHÂN BIỆT ĐỘ TO - ĐỘ CAO
  ===================================================== */

  const pitchLoudnessQuestions = [
    {
      id: "pitch-loud-1",
      question:
        "Hai âm có cùng tần số nhưng biên độ khác nhau. Chúng khác nhau chủ yếu về đặc điểm nào?",
      answer:
        "Độ to",
      wrong: [
        "Độ cao",
        "Tốc độ ánh sáng",
        "Điện tích",
      ],
      explanation:
        "Cùng tần số nên độ cao tương tự; biên độ khác nhau làm độ to khác nhau.",
    },
    {
      id: "pitch-loud-2",
      question:
        "Hai âm có biên độ tương tự nhưng tần số khác nhau. Chúng khác nhau chủ yếu về đặc điểm nào?",
      answer:
        "Độ cao",
      wrong: [
        "Độ to bắt buộc",
        "Khối lượng",
        "Điện trở",
      ],
      explanation:
        "Tần số quyết định chủ yếu độ cao của âm.",
    },
    {
      id: "pitch-loud-3",
      question:
        "Một âm trở nên cao hơn nhưng không nhất thiết to hơn. Đại lượng nào đã tăng?",
      answer:
        "Tần số",
      wrong: [
        "Biên độ bắt buộc",
        "Khoảng cách bắt buộc",
        "Khối lượng nguồn bắt buộc",
      ],
      explanation:
        "Âm cao hơn tương ứng với tần số lớn hơn.",
    },
    {
      id: "pitch-loud-4",
      question:
        "Một người đánh trống mạnh hơn làm màng trống dao động mạnh hơn. Âm phát ra thường thay đổi thế nào?",
      answer:
        "To hơn",
      wrong: [
        "Chắc chắn cao hơn",
        "Chắc chắn có tần số bằng 0",
        "Không còn là âm",
      ],
      explanation:
        "Đánh mạnh thường tạo biên độ dao động lớn hơn nên âm nghe to hơn.",
    },
  ];

  for (const item of pitchLoudnessQuestions) {
    addQuestion(
      item.id,
      "sound-pitch-loudness",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
      "medium",
    );
  }

  /* =====================================================
     20. BÀI TOÁN TỈ LỆ CƯỜNG ĐỘ
  ===================================================== */

  const intensityDistanceCases = [
    { r1: 1, r2: 2, factor: 4 },
    { r1: 2, r2: 4, factor: 4 },
    { r1: 1, r2: 3, factor: 9 },
    { r1: 2, r2: 6, factor: 9 },
    { r1: 1, r2: 4, factor: 16 },
    { r1: 2, r2: 8, factor: 16 },
    { r1: 1, r2: 5, factor: 25 },
    { r1: 2, r2: 10, factor: 25 },
  ];

  for (const item of intensityDistanceCases) {
    addQuestion(
      `intensity-distance-${item.r1}-${item.r2}`,
      "sound-intensity-calculation",

      `Tại điểm A cách nguồn âm điểm ${item.r1} m có cường độ âm I₁. ` +
        `Điểm B cách nguồn ${item.r2} m. ` +
        `Bỏ qua hấp thụ âm. Cường độ âm tại A lớn hơn tại B bao nhiêu lần?`,

      `${item.factor} lần`,

      [
        `${item.r2 / item.r1} lần`,
        `${item.factor * 2} lần`,
        `${item.factor + 2} lần`,
      ],

      `I ∝ 1/r² nên I₁/I₂ = (r₂/r₁)² = ` +
        `(${item.r2}/${item.r1})² = ${item.factor}.`,

      "hard",
    );
  }

  /* =====================================================
     21. TÌM CƯỜNG ĐỘ SAU KHI ĐỔI KHOẢNG CÁCH
  ===================================================== */

  const intensityChangeCases = [
    {
      initial: 100,
      ratio: 2,
    },
    {
      initial: 200,
      ratio: 2,
    },
    {
      initial: 400,
      ratio: 2,
    },
    {
      initial: 900,
      ratio: 3,
    },
    {
      initial: 1800,
      ratio: 3,
    },
    {
      initial: 1600,
      ratio: 4,
    },
    {
      initial: 3200,
      ratio: 4,
    },
    {
      initial: 2500,
      ratio: 5,
    },
  ];

  for (const item of intensityChangeCases) {
    const finalIntensity =
      item.initial /
      (item.ratio * item.ratio);

    addQuestion(
      `intensity-change-${item.initial}-${item.ratio}`,
      "sound-intensity-calculation",

      `Tại khoảng cách r từ nguồn âm điểm, cường độ âm là ` +
        `${item.initial} đơn vị. Nếu khoảng cách tăng lên ` +
        `${item.ratio}r, cường độ âm mới bằng bao nhiêu đơn vị?`,

      finalIntensity,

      [
        item.initial / item.ratio,
        item.initial * item.ratio,
        item.initial,
      ],

      `I₂/I₁ = (r₁/r₂)² = 1/${item.ratio}². ` +
        `I₂ = ${item.initial}/${item.ratio * item.ratio} ` +
        `= ${finalIntensity}.`,

      "hard",
    );
  }

  /* =====================================================
     22. TÌM KHOẢNG CÁCH TỪ TỈ LỆ CƯỜNG ĐỘ
  ===================================================== */

  const inverseCases = [
    { intensityFactor: 4, distanceFactor: 2 },
    { intensityFactor: 9, distanceFactor: 3 },
    { intensityFactor: 16, distanceFactor: 4 },
    { intensityFactor: 25, distanceFactor: 5 },
    { intensityFactor: 36, distanceFactor: 6 },
    { intensityFactor: 64, distanceFactor: 8 },
    { intensityFactor: 100, distanceFactor: 10 },
  ];

  for (const item of inverseCases) {
    addQuestion(
      `inverse-distance-${item.intensityFactor}`,
      "sound-intensity-inverse",

      `Cường độ âm tại B chỉ bằng 1/${item.intensityFactor} ` +
        `cường độ âm tại A. Hai điểm nằm trên cùng phương truyền ` +
        `từ một nguồn âm điểm lý tưởng. ` +
        `Khoảng cách từ B đến nguồn lớn gấp bao nhiêu lần khoảng cách từ A?`,

      `${item.distanceFactor} lần`,

      [
        `${item.intensityFactor} lần`,
        `${item.distanceFactor * 2} lần`,
        `${Math.max(1, item.distanceFactor - 1)} lần`,
      ],

      `I ∝ 1/r² nên rB/rA = √${item.intensityFactor} ` +
        `= ${item.distanceFactor}.`,

      "hard",
    );
  }

  /* =====================================================
     23. TỔNG HỢP
  ===================================================== */

  addQuestion(
    "combined-1",
    "sound-combined",
    "Một nguồn âm dao động với tần số không đổi nhưng biên độ tăng. Nhận xét phù hợp nhất là gì?",
    "Âm thường to hơn nhưng độ cao không đổi",
    [
      "Âm cao hơn nhưng độ to không đổi",
      "Âm vừa thấp hơn vừa nhỏ hơn bắt buộc",
      "Âm không còn truyền được",
    ],
    "Biên độ liên quan chủ yếu đến độ to, còn tần số quyết định độ cao.",
    "medium",
  );

  addQuestion(
    "combined-2",
    "sound-combined",
    "Một nguồn âm tăng tần số nhưng giữ biên độ gần như không đổi. Nhận xét phù hợp nhất là gì?",
    "Âm cao hơn",
    [
      "Âm chắc chắn to hơn",
      "Âm chắc chắn nhỏ hơn",
      "Âm không còn là sóng cơ",
    ],
    "Tần số tăng làm độ cao của âm tăng.",
    "medium",
  );

  addQuestion(
    "combined-3",
    "sound-combined",
    "Một người lùi xa nguồn âm điểm từ khoảng cách r đến 2r. Bỏ qua hấp thụ của môi trường. Cường độ âm tại vị trí mới bằng bao nhiêu so với ban đầu?",
    "1/4",
    [
      "1/2",
      "2 lần",
      "4 lần",
    ],
    "Do I ∝ 1/r² nên tại 2r, cường độ chỉ còn 1/4.",
    "medium",
  );

  addQuestion(
    "combined-4",
    "sound-combined",
    "Mức cường độ âm tăng thêm 20 dB tương ứng với cường độ âm tăng bao nhiêu lần?",
    "100 lần",
    [
      "2 lần",
      "20 lần",
      "1000 lần",
    ],
    "20 = 10log₁₀(I₂/I₁), suy ra I₂/I₁ = 100.",
    "hard",
  );

  addQuestion(
    "combined-5",
    "sound-combined",
    "Mức cường độ âm tăng thêm 30 dB tương ứng với cường độ âm tăng bao nhiêu lần?",
    "1000 lần",
    [
      "30 lần",
      "100 lần",
      "300 lần",
    ],
    "30 = 10log₁₀(I₂/I₁), suy ra I₂/I₁ = 1000.",
    "hard",
  );

  addQuestion(
    "combined-6",
    "sound-combined",
    "Hai âm có mức cường độ lần lượt là 40 dB và 70 dB. Cường độ âm thứ hai lớn hơn âm thứ nhất bao nhiêu lần?",
    "1000 lần",
    [
      "30 lần",
      "300 lần",
      "100 lần",
    ],
    "Chênh lệch là 30 dB nên I₂/I₁ = 10^(30/10) = 1000.",
    "hard",
  );

  addQuestion(
    "combined-7",
    "sound-combined",
    "Hai âm có mức cường độ lần lượt là 50 dB và 80 dB. Tỉ số cường độ I₂/I₁ bằng bao nhiêu?",
    "1000",
    [
      "30",
      "100",
      "300",
    ],
    "ΔL = 30 dB nên I₂/I₁ = 10³ = 1000.",
    "hard",
  );

  addQuestion(
    "combined-8",
    "sound-combined",
    "Một âm có cường độ gấp 1 000 000 lần ngưỡng cường độ chuẩn I₀. Mức cường độ âm bằng bao nhiêu?",
    "60 dB",
    [
      "6 dB",
      "600 dB",
      "30 dB",
    ],
    "L = 10log₁₀(10⁶) = 60 dB.",
    "hard",
  );

  return questions;
}

/* =========================================================
   ÂM HỌC - BLOCK 4
   TẦN SỐ - CHU KỲ - SỐ DAO ĐỘNG
   ÂM CAO/THẤP - HẠ ÂM - SIÊU ÂM - DẢI NGHE
========================================================= */

function generateSoundBlock4Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-sound-b4-${id}`,
        topic: "sound",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. KHÁI NIỆM TẦN SỐ
  ===================================================== */

  addQuestion(
    "frequency-definition",
    "sound-frequency",
    "Tần số dao động cho biết đại lượng nào?",
    "Số dao động thực hiện trong một giây",
    [
      "Thời gian thực hiện một dao động",
      "Khoảng cách âm truyền trong một giây",
      "Biên độ lớn nhất của dao động",
    ],
    "Tần số cho biết số dao động mà vật thực hiện trong một giây.",
    "easy",
  );

  addQuestion(
    "frequency-symbol",
    "sound-frequency",
    "Tần số thường được ký hiệu bằng chữ nào?",
    "f",
    [
      "T",
      "v",
      "A",
    ],
    "Tần số thường được ký hiệu là f.",
    "easy",
  );

  addQuestion(
    "frequency-unit",
    "sound-frequency",
    "Đơn vị SI của tần số là gì?",
    "Hertz (Hz)",
    [
      "Second (s)",
      "Meter (m)",
      "Pascal (Pa)",
    ],
    "Đơn vị của tần số là hertz, ký hiệu Hz.",
    "easy",
  );

  addQuestion(
    "hz-meaning",
    "sound-frequency",
    "Một vật dao động với tần số 1 Hz nghĩa là gì?",
    "Vật thực hiện 1 dao động trong mỗi giây",
    [
      "Vật thực hiện 10 dao động mỗi giây",
      "Một dao động kéo dài 10 giây",
      "Vật không dao động",
    ],
    "1 Hz tương ứng với một dao động trong một giây.",
    "easy",
  );

  addQuestion(
    "frequency-50hz",
    "sound-frequency",
    "Một nguồn âm có tần số 50 Hz. Trong 1 giây nguồn thực hiện bao nhiêu dao động?",
    50,
    [
      5,
      25,
      100,
    ],
    "Tần số 50 Hz nghĩa là nguồn thực hiện 50 dao động trong một giây.",
    "easy",
  );

  /* =====================================================
     2. TẦN SỐ VÀ ĐỘ CAO
  ===================================================== */

  addQuestion(
    "frequency-pitch",
    "sound-frequency-pitch",
    "Độ cao của âm phụ thuộc chủ yếu vào đại lượng nào?",
    "Tần số",
    [
      "Biên độ",
      "Cường độ ánh sáng",
      "Khối lượng của người nghe",
    ],
    "Tần số càng lớn thì âm thường càng cao.",
    "easy",
  );

  addQuestion(
    "frequency-high",
    "sound-frequency-pitch",
    "Nguồn âm dao động càng nhanh thì âm phát ra thường như thế nào?",
    "Càng cao",
    [
      "Càng thấp",
      "Càng nhỏ bắt buộc",
      "Không truyền được",
    ],
    "Dao động nhanh tương ứng với tần số lớn nên âm cao hơn.",
    "easy",
  );

  addQuestion(
    "frequency-low",
    "sound-frequency-pitch",
    "Nguồn âm có tần số nhỏ hơn thường phát ra âm như thế nào?",
    "Thấp hơn",
    [
      "Cao hơn",
      "To hơn trong mọi trường hợp",
      "Không phải âm thanh",
    ],
    "Tần số nhỏ tương ứng với âm có độ cao thấp hơn.",
    "easy",
  );

  addQuestion(
    "compare-frequency-1",
    "sound-frequency-pitch",
    "Hai âm có tần số lần lượt là 200 Hz và 800 Hz. Âm nào cao hơn?",
    "Âm 800 Hz",
    [
      "Âm 200 Hz",
      "Hai âm cao như nhau",
      "Không âm nào truyền được",
    ],
    "800 Hz lớn hơn 200 Hz nên âm 800 Hz có độ cao lớn hơn.",
    "easy",
  );

  addQuestion(
    "compare-frequency-2",
    "sound-frequency-pitch",
    "Âm A có tần số 1000 Hz, âm B có tần số 500 Hz. Nhận xét nào đúng?",
    "Âm A cao hơn âm B",
    [
      "Âm A thấp hơn âm B",
      "Hai âm có độ cao bằng nhau",
      "Âm B chắc chắn to hơn",
    ],
    "Tần số của A lớn hơn nên A có độ cao lớn hơn.",
    "easy",
  );

  /* =====================================================
     3. CHU KỲ
  ===================================================== */

  addQuestion(
    "period-definition",
    "sound-period",
    "Chu kỳ dao động là gì?",
    "Thời gian để thực hiện một dao động toàn phần",
    [
      "Số dao động trong một giây",
      "Khoảng cách âm truyền trong một giây",
      "Biên độ lớn nhất",
    ],
    "Chu kỳ là thời gian vật thực hiện một dao động toàn phần.",
    "easy",
  );

  addQuestion(
    "period-symbol",
    "sound-period",
    "Chu kỳ dao động thường được ký hiệu bằng chữ nào?",
    "T",
    [
      "f",
      "v",
      "I",
    ],
    "Chu kỳ thường được ký hiệu là T.",
    "easy",
  );

  addQuestion(
    "period-unit",
    "sound-period",
    "Đơn vị SI của chu kỳ là gì?",
    "Giây (s)",
    [
      "Hertz (Hz)",
      "Newton (N)",
      "Watt (W)",
    ],
    "Chu kỳ là một khoảng thời gian nên đơn vị SI là giây.",
    "easy",
  );

  addQuestion(
    "frequency-period-formula",
    "sound-frequency-period",
    "Công thức liên hệ giữa tần số f và chu kỳ T là gì?",
    "f = 1/T",
    [
      "f = T",
      "f = T²",
      "f = 1/T²",
    ],
    "Tần số và chu kỳ là hai đại lượng nghịch đảo: f = 1/T.",
    "easy",
  );

  addQuestion(
    "period-frequency-formula",
    "sound-frequency-period",
    "Từ công thức f = 1/T, công thức tính chu kỳ là gì?",
    "T = 1/f",
    [
      "T = f",
      "T = f²",
      "T = 1/f²",
    ],
    "Chu kỳ bằng nghịch đảo của tần số.",
    "easy",
  );

  /* =====================================================
     4. GENERATOR TÍNH CHU KỲ TỪ TẦN SỐ
  ===================================================== */

  const frequencyToPeriod = [
    { f: 1, T: 1 },
    { f: 2, T: 0.5 },
    { f: 4, T: 0.25 },
    { f: 5, T: 0.2 },
    { f: 10, T: 0.1 },
    { f: 20, T: 0.05 },
    { f: 25, T: 0.04 },
    { f: 50, T: 0.02 },
    { f: 100, T: 0.01 },
    { f: 200, T: 0.005 },
    { f: 500, T: 0.002 },
    { f: 1000, T: 0.001 },
  ];

  for (const item of frequencyToPeriod) {
    addQuestion(
      `period-from-frequency-${item.f}`,
      "sound-period-calculation",

      `Một nguồn âm dao động với tần số ${item.f} Hz. ` +
        `Chu kỳ dao động bằng bao nhiêu?`,

      `${item.T} s`,

      [
        `${item.f} s`,
        `${item.T * 2} s`,
        `${item.T * 10} s`,
      ],

      `T = 1/f = 1/${item.f} = ${item.T} s.`,

      item.f <= 20
        ? "medium"
        : "hard",
    );
  }

  /* =====================================================
     5. GENERATOR TÍNH TẦN SỐ TỪ CHU KỲ
  ===================================================== */

  const periodToFrequency = [
    { T: 1, f: 1 },
    { T: 0.5, f: 2 },
    { T: 0.25, f: 4 },
    { T: 0.2, f: 5 },
    { T: 0.1, f: 10 },
    { T: 0.05, f: 20 },
    { T: 0.02, f: 50 },
    { T: 0.01, f: 100 },
    { T: 0.005, f: 200 },
    { T: 0.002, f: 500 },
    { T: 0.001, f: 1000 },
  ];

  for (const item of periodToFrequency) {
    addQuestion(
      `frequency-from-period-${item.f}`,
      "sound-frequency-calculation",

      `Một vật dao động có chu kỳ T = ${item.T} s. ` +
        `Tần số dao động bằng bao nhiêu?`,

      `${item.f} Hz`,

      [
        `${item.T} Hz`,
        `${item.f * 2} Hz`,
        `${Math.max(1, item.f / 2)} Hz`,
      ],

      `f = 1/T = 1/${item.T} = ${item.f} Hz.`,

      item.f <= 20
        ? "medium"
        : "hard",
    );
  }

  /* =====================================================
     6. SỐ DAO ĐỘNG
     f = N/t
  ===================================================== */

  addQuestion(
    "oscillation-count-formula",
    "sound-oscillation-count",
    "Nếu một vật thực hiện N dao động trong thời gian t thì tần số được tính bằng công thức nào?",
    "f = N/t",
    [
      "f = Nt",
      "f = t/N",
      "f = N + t",
    ],
    "Tần số bằng số dao động thực hiện được chia cho thời gian.",
    "easy",
  );

  addQuestion(
    "find-count-formula",
    "sound-oscillation-count",
    "Từ công thức f = N/t, số dao động N được tính bằng công thức nào?",
    "N = ft",
    [
      "N = f/t",
      "N = t/f",
      "N = f + t",
    ],
    "Nhân hai vế với t ta được N = ft.",
    "easy",
  );

  addQuestion(
    "find-time-formula",
    "sound-oscillation-count",
    "Từ công thức f = N/t, thời gian t được tính bằng công thức nào?",
    "t = N/f",
    [
      "t = Nf",
      "t = f/N",
      "t = N + f",
    ],
    "Từ f = N/t suy ra t = N/f.",
    "easy",
  );

  /* =====================================================
     7. GENERATOR TÍNH TẦN SỐ TỪ SỐ DAO ĐỘNG
  ===================================================== */

  const oscillationCases = [
    { N: 20, t: 2, f: 10 },
    { N: 40, t: 2, f: 20 },
    { N: 50, t: 5, f: 10 },
    { N: 100, t: 5, f: 20 },
    { N: 120, t: 4, f: 30 },
    { N: 200, t: 4, f: 50 },
    { N: 300, t: 3, f: 100 },
    { N: 500, t: 5, f: 100 },
    { N: 600, t: 3, f: 200 },
    { N: 1000, t: 2, f: 500 },
  ];

  for (const item of oscillationCases) {
    addQuestion(
      `frequency-count-${item.N}-${item.t}`,
      "sound-frequency-calculation",

      `Một nguồn âm thực hiện ${item.N} dao động trong ${item.t} giây. ` +
        `Tần số của nguồn bằng bao nhiêu?`,

      `${item.f} Hz`,

      [
        `${item.N * item.t} Hz`,
        `${item.f * 2} Hz`,
        `${Math.max(1, item.f / 2)} Hz`,
      ],

      `f = N/t = ${item.N}/${item.t} = ${item.f} Hz.`,

      "medium",
    );
  }

  /* =====================================================
     8. GENERATOR TÌM SỐ DAO ĐỘNG
  ===================================================== */

  const countCases = [
    { f: 10, t: 2, N: 20 },
    { f: 20, t: 3, N: 60 },
    { f: 25, t: 4, N: 100 },
    { f: 50, t: 2, N: 100 },
    { f: 100, t: 3, N: 300 },
    { f: 200, t: 5, N: 1000 },
    { f: 500, t: 2, N: 1000 },
    { f: 1000, t: 3, N: 3000 },
  ];

  for (const item of countCases) {
    addQuestion(
      `count-${item.f}-${item.t}`,
      "sound-oscillation-calculation",

      `Một vật dao động với tần số ${item.f} Hz trong ${item.t} giây. ` +
        `Vật thực hiện bao nhiêu dao động?`,

      item.N,

      [
        item.f,
        item.f + item.t,
        item.N * 2,
      ],

      `N = ft = ${item.f} × ${item.t} = ${item.N} dao động.`,

      "medium",
    );
  }

  /* =====================================================
     9. TẦN SỐ VÀ CHU KỲ TỈ LỆ NGHỊCH
  ===================================================== */

  addQuestion(
    "period-double",
    "sound-frequency-period-ratio",
    "Nếu chu kỳ dao động tăng gấp 2 lần thì tần số thay đổi thế nào?",
    "Giảm còn một nửa",
    [
      "Tăng gấp đôi",
      "Tăng gấp bốn",
      "Không đổi",
    ],
    "Do f = 1/T nên chu kỳ tăng 2 lần làm tần số giảm 2 lần.",
    "medium",
  );

  addQuestion(
    "period-half",
    "sound-frequency-period-ratio",
    "Nếu chu kỳ giảm còn một nửa thì tần số thay đổi thế nào?",
    "Tăng gấp 2 lần",
    [
      "Giảm một nửa",
      "Không đổi",
      "Giảm 4 lần",
    ],
    "Tần số tỉ lệ nghịch với chu kỳ.",
    "medium",
  );

  addQuestion(
    "frequency-double-period",
    "sound-frequency-period-ratio",
    "Nếu tần số tăng gấp đôi thì chu kỳ thay đổi thế nào?",
    "Giảm còn một nửa",
    [
      "Tăng gấp đôi",
      "Không đổi",
      "Tăng gấp bốn",
    ],
    "T = 1/f nên tần số tăng 2 lần làm chu kỳ giảm còn một nửa.",
    "medium",
  );

  addQuestion(
    "frequency-triple-period",
    "sound-frequency-period-ratio",
    "Nếu tần số tăng gấp 3 lần thì chu kỳ thay đổi thế nào?",
    "Giảm còn 1/3",
    [
      "Tăng gấp 3",
      "Giảm còn 1/9",
      "Không đổi",
    ],
    "T và f tỉ lệ nghịch nên f tăng 3 lần thì T giảm còn 1/3.",
    "medium",
  );

  /* =====================================================
     10. GENERATOR TỈ LỆ f - T
  ===================================================== */

  const frequencyRatios = [2, 3, 4, 5, 10];

  for (const ratio of frequencyRatios) {
    addQuestion(
      `frequency-ratio-${ratio}`,
      "sound-frequency-period-ratio",

      `Tần số của một dao động tăng gấp ${ratio} lần. ` +
        `Chu kỳ mới bằng bao nhiêu so với chu kỳ ban đầu?`,

      `1/${ratio}`,

      [
        `${ratio} lần`,
        `1/${ratio * ratio}`,
        `${ratio * ratio} lần`,
      ],

      `T = 1/f nên khi f tăng ${ratio} lần, ` +
        `T giảm còn 1/${ratio}.`,

      "medium",
    );
  }

  /* =====================================================
     11. DẢI TẦN SỐ NGHE ĐƯỢC
  ===================================================== */

  addQuestion(
    "human-hearing-range",
    "sound-hearing-range",
    "Dải tần số thường được lấy gần đúng cho tai người trẻ khỏe có khả năng nghe là khoảng nào?",
    "20 Hz đến 20 000 Hz",
    [
      "0 Hz đến 10 Hz",
      "20 000 Hz đến 100 000 Hz",
      "1 Hz đến 5 Hz",
    ],
    "Dải nghe thường được lấy gần đúng từ 20 Hz đến 20 kHz.",
    "easy",
  );

  addQuestion(
    "hearing-upper",
    "sound-hearing-range",
    "Giới hạn trên gần đúng của dải tần số tai người thường nghe được là bao nhiêu?",
    "20 000 Hz",
    [
      "20 Hz",
      "200 Hz",
      "200 000 Hz",
    ],
    "Giới hạn trên thường được lấy xấp xỉ 20 kHz.",
    "easy",
  );

  addQuestion(
    "hearing-lower",
    "sound-hearing-range",
    "Giới hạn dưới gần đúng của dải tần số tai người thường nghe được là bao nhiêu?",
    "20 Hz",
    [
      "0.02 Hz",
      "200 Hz",
      "2000 Hz",
    ],
    "Giới hạn dưới thường được lấy xấp xỉ 20 Hz.",
    "easy",
  );

  /* =====================================================
     12. HẠ ÂM
  ===================================================== */

  addQuestion(
    "infrasound-definition",
    "sound-infrasound",
    "Hạ âm là âm có tần số như thế nào?",
    "Nhỏ hơn khoảng 20 Hz",
    [
      "Lớn hơn 20 000 Hz",
      "Chỉ đúng bằng 1000 Hz",
      "Luôn bằng 20 000 Hz",
    ],
    "Hạ âm thường được định nghĩa là âm có tần số dưới khoảng 20 Hz.",
    "easy",
  );

  addQuestion(
    "infrasound-example-frequency",
    "sound-infrasound",
    "Âm có tần số 10 Hz thuộc loại nào?",
    "Hạ âm",
    [
      "Siêu âm",
      "Âm nghe được điển hình",
      "Ánh sáng nhìn thấy",
    ],
    "10 Hz nhỏ hơn 20 Hz nên thuộc vùng hạ âm.",
    "easy",
  );

  addQuestion(
    "infrasound-5hz",
    "sound-infrasound",
    "Một dao động âm có tần số 5 Hz được xếp vào vùng nào?",
    "Hạ âm",
    [
      "Siêu âm",
      "Âm nghe được thông thường",
      "Tia tử ngoại",
    ],
    "5 Hz nằm dưới giới hạn nghe gần đúng 20 Hz.",
    "easy",
  );

  /* =====================================================
     13. SIÊU ÂM
  ===================================================== */

  addQuestion(
    "ultrasound-definition",
    "sound-ultrasound",
    "Siêu âm là âm có tần số như thế nào?",
    "Lớn hơn khoảng 20 000 Hz",
    [
      "Nhỏ hơn 20 Hz",
      "Chỉ từ 20 đến 100 Hz",
      "Luôn bằng 0 Hz",
    ],
    "Siêu âm có tần số lớn hơn giới hạn nghe trên của tai người, thường lấy khoảng 20 kHz.",
    "easy",
  );

  addQuestion(
    "ultrasound-40khz",
    "sound-ultrasound",
    "Một sóng âm có tần số 40 kHz thuộc loại nào?",
    "Siêu âm",
    [
      "Hạ âm",
      "Âm nghe được điển hình",
      "Sóng ánh sáng",
    ],
    "40 kHz = 40 000 Hz, lớn hơn 20 000 Hz nên là siêu âm.",
    "easy",
  );

  addQuestion(
    "ultrasound-100khz",
    "sound-ultrasound",
    "Âm có tần số 100 000 Hz được xếp vào vùng nào?",
    "Siêu âm",
    [
      "Hạ âm",
      "Âm nghe được thông thường",
      "Không phải sóng cơ",
    ],
    "100 000 Hz lớn hơn 20 000 Hz nên thuộc vùng siêu âm.",
    "easy",
  );

  /* =====================================================
     14. PHÂN LOẠI THEO TẦN SỐ
  ===================================================== */

  const classifyFrequency = [
    { f: 5, type: "Hạ âm" },
    { f: 10, type: "Hạ âm" },
    { f: 15, type: "Hạ âm" },

    { f: 100, type: "Âm nghe được" },
    { f: 500, type: "Âm nghe được" },
    { f: 1000, type: "Âm nghe được" },
    { f: 5000, type: "Âm nghe được" },
    { f: 10000, type: "Âm nghe được" },

    { f: 25000, type: "Siêu âm" },
    { f: 40000, type: "Siêu âm" },
    { f: 50000, type: "Siêu âm" },
    { f: 100000, type: "Siêu âm" },
  ];

  for (const item of classifyFrequency) {
    const wrong =
      item.type === "Hạ âm"
        ? [
            "Siêu âm",
            "Âm nghe được",
            "Sóng điện từ",
          ]
        : item.type === "Siêu âm"
        ? [
            "Hạ âm",
            "Âm nghe được",
            "Sóng điện từ",
          ]
        : [
            "Hạ âm",
            "Siêu âm",
            "Không phải sóng âm",
          ];

    addQuestion(
      `classify-${item.f}`,
      "sound-frequency-classification",

      `Một sóng âm có tần số ${item.f} Hz. ` +
        `Theo giới hạn nghe gần đúng của con người, sóng này thuộc loại nào?`,

      item.type,

      wrong,

      item.type === "Hạ âm"
        ? `${item.f} Hz nhỏ hơn 20 Hz nên thuộc vùng hạ âm.`
        : item.type === "Siêu âm"
        ? `${item.f} Hz lớn hơn 20 000 Hz nên thuộc vùng siêu âm.`
        : `${item.f} Hz nằm trong khoảng gần đúng 20 Hz đến 20 000 Hz nên thuộc vùng âm nghe được.`,

      "easy",
    );
  }

  /* =====================================================
     15. kHz - Hz
  ===================================================== */

  addQuestion(
    "khz-conversion",
    "sound-frequency-unit",
    "1 kHz bằng bao nhiêu Hz?",
    "1000 Hz",
    [
      "100 Hz",
      "10 Hz",
      "10 000 Hz",
    ],
    "Tiền tố kilo tương ứng với 1000 nên 1 kHz = 1000 Hz.",
    "easy",
  );

  addQuestion(
    "20khz",
    "sound-frequency-unit",
    "20 kHz bằng bao nhiêu Hz?",
    "20 000 Hz",
    [
      "200 Hz",
      "2000 Hz",
      "200 000 Hz",
    ],
    "20 kHz = 20 × 1000 = 20 000 Hz.",
    "easy",
  );

  addQuestion(
    "40khz",
    "sound-frequency-unit",
    "40 kHz bằng bao nhiêu Hz?",
    "40 000 Hz",
    [
      "400 Hz",
      "4000 Hz",
      "400 000 Hz",
    ],
    "40 kHz = 40 × 1000 = 40 000 Hz.",
    "easy",
  );

  /* =====================================================
     16. GENERATOR ĐỔI kHz -> Hz
  ===================================================== */

  const khzValues = [
    2,
    5,
    10,
    15,
    20,
    25,
    30,
    40,
    50,
    100,
  ];

  for (const khz of khzValues) {
    const hz = khz * 1000;

    addQuestion(
      `khz-to-hz-${khz}`,
      "sound-frequency-unit",

      `${khz} kHz bằng bao nhiêu Hz?`,

      `${hz} Hz`,

      [
        `${khz * 100} Hz`,
        `${khz * 10} Hz`,
        `${khz * 10000} Hz`,
      ],

      `1 kHz = 1000 Hz nên ${khz} kHz = ${hz} Hz.`,

      "easy",
    );
  }

  /* =====================================================
     17. SIÊU ÂM TRONG TỰ NHIÊN
  ===================================================== */

  addQuestion(
    "bat-ultrasound",
    "sound-ultrasound-application",
    "Dơi có thể sử dụng âm có tần số rất cao và tiếng vang để hỗ trợ việc gì?",
    "Định hướng và xác định vật cản hoặc con mồi",
    [
      "Tạo ánh sáng nhìn thấy",
      "Làm mất trọng lực",
      "Tạo dòng điện một chiều",
    ],
    "Dơi sử dụng định vị bằng tiếng vang để hỗ trợ định hướng và săn mồi.",
    "easy",
  );

  addQuestion(
    "dolphin-sound",
    "sound-ultrasound-application",
    "Một số loài cá heo sử dụng tiếng vang của âm để hỗ trợ việc gì?",
    "Định vị vật thể trong môi trường nước",
    [
      "Biến nước thành chân không",
      "Tạo ánh sáng Mặt Trời",
      "Ngăn hoàn toàn sóng âm",
    ],
    "Cá heo có khả năng sử dụng định vị bằng tiếng vang trong nước.",
    "easy",
  );

  /* =====================================================
     18. ỨNG DỤNG SIÊU ÂM
  ===================================================== */

  addQuestion(
    "ultrasound-medical",
    "sound-ultrasound-application",
    "Siêu âm được ứng dụng phổ biến trong lĩnh vực nào?",
    "Chẩn đoán hình ảnh y khoa",
    [
      "Chỉ đo điện trở dây dẫn",
      "Chỉ tạo ánh sáng laser",
      "Chỉ đo điện tích electron",
    ],
    "Sóng siêu âm được sử dụng rộng rãi trong chẩn đoán hình ảnh.",
    "easy",
  );

  addQuestion(
    "ultrasound-imaging",
    "sound-ultrasound-application",
    "Trong siêu âm chẩn đoán, thông tin về cấu trúc bên trong cơ thể được thu nhận chủ yếu nhờ hiện tượng nào?",
    "Sóng âm phản xạ từ các cấu trúc khác nhau",
    [
      "Ánh sáng nhìn thấy phản xạ qua da",
      "Dòng điện chạy trực tiếp qua không khí",
      "Trọng lực biến mất",
    ],
    "Máy thu nhận các tín hiệu siêu âm phản hồi để tạo thông tin hình ảnh.",
    "medium",
  );

  addQuestion(
    "ultrasound-cleaning",
    "sound-ultrasound-application",
    "Một ứng dụng kỹ thuật của siêu âm là gì?",
    "Làm sạch một số vật và chi tiết nhỏ",
    [
      "Làm ánh sáng ngừng truyền",
      "Tạo chân không tuyệt đối",
      "Làm mọi kim loại mất khối lượng",
    ],
    "Bể làm sạch siêu âm được dùng cho nhiều loại chi tiết và dụng cụ.",
    "medium",
  );

  addQuestion(
    "ultrasound-testing",
    "sound-ultrasound-application",
    "Siêu âm có thể được sử dụng trong công nghiệp để làm gì?",
    "Phát hiện một số khuyết tật bên trong vật liệu",
    [
      "Làm vật liệu mất trọng lượng",
      "Tạo điện tích vô hạn",
      "Biến kim loại thành ánh sáng",
    ],
    "Kiểm tra siêu âm có thể phát hiện các bất thường bên trong vật liệu.",
    "medium",
  );

  /* =====================================================
     19. SONAR
  ===================================================== */

  addQuestion(
    "sonar-principle",
    "sound-sonar",
    "SONAR xác định khoảng cách đến vật dưới nước chủ yếu dựa trên nguyên lý nào?",
    "Phát âm và đo tín hiệu phản xạ trở lại",
    [
      "Đo ánh sáng nhìn thấy từ Mặt Trời",
      "Đo điện trở của không khí",
      "Đo khối lượng của nước",
    ],
    "SONAR phát sóng âm và phân tích tín hiệu phản xạ.",
    "medium",
  );

  addQuestion(
    "sonar-distance",
    "sound-sonar",
    "Một xung âm truyền từ tàu đến đáy biển rồi phản xạ trở lại. Nếu thời gian đo được là t và tốc độ âm trong nước là v thì độ sâu h được tính thế nào?",
    "h = vt/2",
    [
      "h = vt",
      "h = 2vt",
      "h = v/t",
    ],
    "Âm đi quãng đường xuống và lên tổng cộng 2h nên 2h = vt.",
    "medium",
  );

  addQuestion(
    "sonar-divide-two",
    "sound-sonar",
    "Vì sao khi dùng thời gian tiếng vang để tính khoảng cách đến vật phản xạ thường phải chia quãng đường vt cho 2?",
    "Vì âm truyền cả lượt đi và lượt về",
    [
      "Vì tốc độ âm bị giảm đúng một nửa",
      "Vì tần số bị tăng gấp đôi",
      "Vì âm chỉ truyền được nửa giây",
    ],
    "Thời gian đo bao gồm cả hành trình từ nguồn đến vật và từ vật trở lại.",
    "easy",
  );

  /* =====================================================
     20. GENERATOR SONAR
  ===================================================== */

  const sonarCases = [
    { v: 1500, t: 2, d: 1500 },
    { v: 1500, t: 4, d: 3000 },
    { v: 1500, t: 6, d: 4500 },
    { v: 1500, t: 8, d: 6000 },
    { v: 1500, t: 10, d: 7500 },
    { v: 1400, t: 2, d: 1400 },
    { v: 1400, t: 4, d: 2800 },
    { v: 1600, t: 2, d: 1600 },
  ];

  for (const item of sonarCases) {
    addQuestion(
      `sonar-${item.v}-${item.t}`,
      "sound-sonar-calculation",

      `Một tàu phát xung âm xuống đáy biển. Sau ${item.t} s nhận được ` +
        `tín hiệu phản xạ. Biết tốc độ âm trong nước là ${item.v} m/s. ` +
        `Độ sâu của đáy biển bằng bao nhiêu?`,

      `${item.d} m`,

      [
        `${item.v * item.t} m`,
        `${item.d * 2} m`,
        `${item.d / 2} m`,
      ],

      `Âm đi xuống rồi quay lại nên h = vt/2 = ` +
        `${item.v} × ${item.t}/2 = ${item.d} m.`,

      "hard",
    );
  }

  /* =====================================================
     21. TẦN SỐ KHÔNG QUYẾT ĐỊNH ĐỘ TO
  ===================================================== */

  addQuestion(
    "frequency-vs-amplitude",
    "sound-frequency-amplitude",
    "Hai nguồn âm có cùng tần số nhưng biên độ dao động khác nhau. Đặc điểm nào chắc chắn không thể kết luận chỉ từ tần số?",
    "Độ to của hai âm",
    [
      "Quan hệ về độ cao",
      "Tần số của chúng bằng nhau",
      "Chu kỳ của chúng bằng nhau",
    ],
    "Tần số quyết định chủ yếu độ cao; độ to còn phụ thuộc cường độ và biên độ.",
    "medium",
  );

  addQuestion(
    "same-frequency-period",
    "sound-frequency-period",
    "Hai nguồn âm có cùng tần số. Chu kỳ dao động của chúng có quan hệ thế nào?",
    "Bằng nhau",
    [
      "Một chu kỳ luôn gấp đôi",
      "Luôn khác nhau",
      "Một chu kỳ luôn bằng 0",
    ],
    "Do T = 1/f nên cùng tần số thì có cùng chu kỳ.",
    "easy",
  );

  /* =====================================================
     22. BÀI TOÁN KẾT HỢP N - t - f - T
  ===================================================== */

  const combinedOscillations = [
    {
      N: 100,
      t: 2,
      f: 50,
      T: 0.02,
    },
    {
      N: 200,
      t: 4,
      f: 50,
      T: 0.02,
    },
    {
      N: 500,
      t: 5,
      f: 100,
      T: 0.01,
    },
    {
      N: 1000,
      t: 5,
      f: 200,
      T: 0.005,
    },
    {
      N: 2000,
      t: 4,
      f: 500,
      T: 0.002,
    },
  ];

  for (const item of combinedOscillations) {
    addQuestion(
      `combined-${item.N}-${item.t}`,
      "sound-frequency-period-calculation",

      `Một nguồn âm thực hiện ${item.N} dao động trong ${item.t} s. ` +
        `Chu kỳ của dao động bằng bao nhiêu?`,

      `${item.T} s`,

      [
        `${item.f} s`,
        `${item.T * 2} s`,
        `${item.T * 10} s`,
      ],

      `f = N/t = ${item.N}/${item.t} = ${item.f} Hz. ` +
        `Sau đó T = 1/f = ${item.T} s.`,

      "hard",
    );
  }

  /* =====================================================
     23. TÌNH HUỐNG NHẠC CỤ
  ===================================================== */

  addQuestion(
    "guitar-frequency",
    "sound-frequency-practical",
    "Hai dây đàn phát ra âm có tần số lần lượt là 200 Hz và 400 Hz. Dây nào phát âm cao hơn?",
    "Dây phát âm 400 Hz",
    [
      "Dây phát âm 200 Hz",
      "Hai dây luôn cao như nhau",
      "Không dây nào tạo được âm",
    ],
    "Tần số lớn hơn tương ứng với âm cao hơn.",
    "easy",
  );

  addQuestion(
    "voice-frequency",
    "sound-frequency-practical",
    "Khi một người phát âm với tần số cơ bản tăng lên, cảm giác về âm thường thay đổi thế nào?",
    "Âm cao hơn",
    [
      "Âm thấp hơn",
      "Âm chắc chắn nhỏ hơn",
      "Âm ngừng truyền",
    ],
    "Tần số tăng làm độ cao cảm nhận của âm tăng.",
    "easy",
  );

  addQuestion(
    "string-fast-vibration",
    "sound-frequency-practical",
    "Một dây đàn dao động nhanh hơn trước. Nếu xét độ cao của âm, âm mới thường như thế nào?",
    "Cao hơn",
    [
      "Thấp hơn",
      "Không thể là âm",
      "Luôn nhỏ hơn",
    ],
    "Dao động nhanh hơn nghĩa là tần số lớn hơn nên âm cao hơn.",
    "easy",
  );

  /* =====================================================
     24. CÂU TỔNG HỢP
  ===================================================== */

  addQuestion(
    "summary-1",
    "sound-frequency-summary",
    "Một âm có tần số 10 Hz. Theo giới hạn nghe gần đúng của con người, âm này thuộc loại nào?",
    "Hạ âm",
    [
      "Siêu âm",
      "Âm nghe được thông thường",
      "Ánh sáng",
    ],
    "10 Hz nhỏ hơn 20 Hz nên thuộc vùng hạ âm.",
    "easy",
  );

  addQuestion(
    "summary-2",
    "sound-frequency-summary",
    "Một âm có tần số 1000 Hz. Theo giới hạn nghe gần đúng của con người, âm này thuộc loại nào?",
    "Âm nghe được",
    [
      "Hạ âm",
      "Siêu âm",
      "Tia tử ngoại",
    ],
    "1000 Hz nằm trong khoảng gần đúng từ 20 Hz đến 20 000 Hz.",
    "easy",
  );

  addQuestion(
    "summary-3",
    "sound-frequency-summary",
    "Một âm có tần số 50 kHz. Âm này thuộc loại nào?",
    "Siêu âm",
    [
      "Hạ âm",
      "Âm nghe được thông thường",
      "Sóng ánh sáng",
    ],
    "50 kHz = 50 000 Hz, lớn hơn 20 000 Hz.",
    "easy",
  );

  addQuestion(
    "summary-4",
    "sound-frequency-summary",
    "Một vật thực hiện 600 dao động trong 3 giây. Tần số và chu kỳ của vật lần lượt bằng bao nhiêu?",
    "200 Hz và 0.005 s",
    [
      "600 Hz và 3 s",
      "200 Hz và 5 s",
      "1800 Hz và 0.005 s",
    ],
    "f = 600/3 = 200 Hz và T = 1/200 = 0.005 s.",
    "hard",
  );

  addQuestion(
    "summary-5",
    "sound-frequency-summary",
    "Một nguồn có chu kỳ 0.001 s. Tần số của nguồn là bao nhiêu và thuộc vùng nào theo giới hạn nghe của người?",
    "1000 Hz, âm nghe được",
    [
      "100 Hz, hạ âm",
      "10 000 Hz, siêu âm",
      "1 Hz, hạ âm",
    ],
    "f = 1/0.001 = 1000 Hz, nằm trong dải nghe gần đúng của người.",
    "hard",
  );

  addQuestion(
    "summary-6",
    "sound-frequency-summary",
    "Một nguồn âm tăng tần số từ 500 Hz lên 1000 Hz. Chu kỳ thay đổi thế nào?",
    "Giảm còn một nửa",
    [
      "Tăng gấp đôi",
      "Tăng gấp bốn",
      "Không đổi",
    ],
    "Tần số tăng gấp đôi nên chu kỳ giảm còn một nửa.",
    "medium",
  );

  addQuestion(
    "summary-7",
    "sound-frequency-summary",
    "Nguồn A có tần số 250 Hz, nguồn B có tần số 1000 Hz. Tần số B lớn gấp mấy lần A?",
    "4 lần",
    [
      "2 lần",
      "3 lần",
      "5 lần",
    ],
    "1000/250 = 4.",
    "easy",
  );

  addQuestion(
    "summary-8",
    "sound-frequency-summary",
    "Tần số của nguồn B lớn gấp 4 lần nguồn A. Chu kỳ của B bằng bao nhiêu so với A?",
    "1/4 chu kỳ của A",
    [
      "4 lần chu kỳ của A",
      "2 lần chu kỳ của A",
      "Bằng chu kỳ của A",
    ],
    "Do T = 1/f nên tần số tăng 4 lần thì chu kỳ giảm còn 1/4.",
    "medium",
  );

  /* =====================================================
     25. CÂU HARD KẾT HỢP
  ===================================================== */

  addQuestion(
    "hard-1",
    "sound-frequency-hard",
    "Một vật thực hiện 2400 dao động trong 2 phút. Tần số của vật bằng bao nhiêu?",
    "20 Hz",
    [
      "1200 Hz",
      "40 Hz",
      "10 Hz",
    ],
    "2 phút = 120 s. f = 2400/120 = 20 Hz.",
    "hard",
  );

  addQuestion(
    "hard-2",
    "sound-frequency-hard",
    "Một vật thực hiện 1200 dao động trong 1 phút. Chu kỳ dao động bằng bao nhiêu?",
    "0.05 s",
    [
      "20 s",
      "0.5 s",
      "0.02 s",
    ],
    "1 phút = 60 s. f = 1200/60 = 20 Hz. T = 1/20 = 0.05 s.",
    "hard",
  );

  addQuestion(
    "hard-3",
    "sound-frequency-hard",
    "Một nguồn âm thực hiện 3000 dao động trong 0.1 s. Tần số của nguồn thuộc vùng nào?",
    "30 000 Hz, siêu âm",
    [
      "3000 Hz, âm nghe được",
      "300 Hz, âm nghe được",
      "30 Hz, hạ âm",
    ],
    "f = 3000/0.1 = 30 000 Hz, lớn hơn 20 000 Hz nên thuộc vùng siêu âm.",
    "hard",
  );

  addQuestion(
    "hard-4",
    "sound-frequency-hard",
    "Một nguồn có chu kỳ 0.000025 s. Tần số của nguồn bằng bao nhiêu?",
    "40 000 Hz",
    [
      "4000 Hz",
      "400 Hz",
      "25 000 Hz",
    ],
    "f = 1/T = 1/0.000025 = 40 000 Hz.",
    "hard",
  );

  addQuestion(
    "hard-5",
    "sound-frequency-hard",
    "Một nguồn âm có tần số 40 000 Hz. Chu kỳ của nguồn bằng bao nhiêu?",
    "0.000025 s",
    [
      "0.0025 s",
      "0.00025 s",
      "0.025 s",
    ],
    "T = 1/40000 = 0.000025 s.",
    "hard",
  );

  return questions;
}

/* =========================================================
   ÂM HỌC - BLOCK 5
   SÓNG ÂM - VẬN TỐC - BƯỚC SÓNG
   MÔI TRƯỜNG TRUYỀN ÂM - TIẾNG VANG
========================================================= */

function generateSoundBlock5Questions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-sound-b5-${id}`,
        topic: "sound",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. KHÁI NIỆM SÓNG ÂM
  ===================================================== */

  addQuestion(
    "wave-definition",
    "sound-wave-concept",
    "Sóng âm là loại sóng nào?",
    "Sóng cơ",
    [
      "Sóng điện từ",
      "Sóng ánh sáng",
      "Sóng vô tuyến",
    ],
    "Sóng âm là sóng cơ, cần môi trường vật chất để truyền.",
    "easy",
  );

  addQuestion(
    "wave-source",
    "sound-wave-concept",
    "Sóng âm được tạo ra khi nguồn âm làm gì?",
    "Dao động",
    [
      "Đứng yên tuyệt đối",
      "Chỉ tăng nhiệt độ",
      "Chỉ nhiễm điện",
    ],
    "Nguồn âm dao động làm môi trường xung quanh dao động và truyền sóng âm.",
    "easy",
  );

  addQuestion(
    "wave-energy",
    "sound-wave-concept",
    "Khi sóng âm truyền đi, nó có thể mang theo đại lượng nào?",
    "Năng lượng",
    [
      "Toàn bộ vật chất của nguồn",
      "Khối lượng của người nghe",
      "Điện tích vô hạn",
    ],
    "Sóng âm truyền năng lượng qua môi trường.",
    "easy",
  );

  addQuestion(
    "wave-particles",
    "sound-wave-concept",
    "Khi âm truyền trong không khí, các phân tử không khí chủ yếu làm gì?",
    "Dao động quanh vị trí cân bằng",
    [
      "Bay từ nguồn âm đến tai",
      "Đứng yên hoàn toàn",
      "Biến thành ánh sáng",
    ],
    "Các phần tử môi trường dao động quanh vị trí cân bằng và truyền dao động cho nhau.",
    "medium",
  );

  addQuestion(
    "wave-matter",
    "sound-wave-concept",
    "Sóng âm truyền từ nguồn đến người nghe có làm toàn bộ không khí chuyển từ nguồn đến tai không?",
    "Không",
    [
      "Có, toàn bộ không khí di chuyển đến tai",
      "Có, nhưng chỉ với âm cao",
      "Có, nhưng chỉ trong chất rắn",
    ],
    "Sóng truyền dao động và năng lượng; các phần tử môi trường chỉ dao động quanh vị trí cân bằng.",
    "medium",
  );

  /* =====================================================
     2. MÔI TRƯỜNG TRUYỀN ÂM
  ===================================================== */

  addQuestion(
    "medium-solid",
    "sound-medium",
    "Âm thanh có thể truyền qua chất rắn không?",
    "Có",
    [
      "Không",
      "Chỉ khi chất rắn phát sáng",
      "Chỉ ở nhiệt độ 0°C",
    ],
    "Âm là sóng cơ và có thể truyền trong chất rắn.",
    "easy",
  );

  addQuestion(
    "medium-liquid",
    "sound-medium",
    "Âm thanh có thể truyền qua chất lỏng không?",
    "Có",
    [
      "Không",
      "Chỉ truyền qua dầu",
      "Chỉ truyền qua nước biển",
    ],
    "Âm có thể truyền trong chất lỏng.",
    "easy",
  );

  addQuestion(
    "medium-gas",
    "sound-medium",
    "Âm thanh có thể truyền qua chất khí không?",
    "Có",
    [
      "Không",
      "Chỉ khi áp suất bằng 0",
      "Chỉ với siêu âm",
    ],
    "Không khí là môi trường chất khí có thể truyền âm.",
    "easy",
  );

  addQuestion(
    "medium-vacuum",
    "sound-medium",
    "Sóng âm có truyền được trong chân không lý tưởng không?",
    "Không",
    [
      "Có",
      "Có và nhanh bằng ánh sáng",
      "Chỉ âm cao truyền được",
    ],
    "Âm là sóng cơ nên cần môi trường vật chất để truyền.",
    "easy",
  );

  addQuestion(
    "medium-space",
    "sound-medium",
    "Vì sao hai phi hành gia ở ngoài không gian không thể nghe trực tiếp tiếng nói của nhau qua khoảng chân không nếu không dùng thiết bị liên lạc?",
    "Âm không truyền được qua chân không",
    [
      "Âm truyền quá nhanh",
      "Âm biến thành ánh sáng",
      "Tai người không hoạt động ngoài Trái Đất",
    ],
    "Không có môi trường vật chất thích hợp giữa họ để truyền sóng âm trực tiếp.",
    "easy",
  );

  /* =====================================================
     3. SO SÁNH VẬN TỐC TRUYỀN ÂM
  ===================================================== */

  addQuestion(
    "speed-general",
    "sound-speed-medium",
    "Nhìn chung, âm truyền nhanh nhất trong môi trường nào trong ba trạng thái rắn, lỏng, khí?",
    "Chất rắn",
    [
      "Chất khí",
      "Chân không",
      "Mọi môi trường luôn như nhau",
    ],
    "Trong nhiều vật liệu thông thường, tốc độ âm trong chất rắn lớn hơn trong chất lỏng và chất khí.",
    "easy",
  );

  addQuestion(
    "speed-slowest",
    "sound-speed-medium",
    "Trong ba môi trường rắn, lỏng và khí, âm thường truyền chậm nhất trong môi trường nào?",
    "Chất khí",
    [
      "Chất rắn",
      "Chất lỏng",
      "Cả ba luôn bằng nhau",
    ],
    "Trong các môi trường thông thường, âm thường truyền chậm nhất trong chất khí.",
    "easy",
  );

  addQuestion(
    "speed-order",
    "sound-speed-medium",
    "Thứ tự tốc độ truyền âm thường gặp từ lớn đến nhỏ là gì?",
    "Chất rắn → chất lỏng → chất khí",
    [
      "Chất khí → chất lỏng → chất rắn",
      "Chất lỏng → chất khí → chất rắn",
      "Ba môi trường luôn bằng nhau",
    ],
    "Thông thường âm truyền nhanh nhất trong chất rắn, sau đó đến chất lỏng và chất khí.",
    "easy",
  );

  addQuestion(
    "speed-air-water",
    "sound-speed-medium",
    "So với trong không khí, âm thường truyền trong nước như thế nào?",
    "Nhanh hơn",
    [
      "Chậm hơn",
      "Không truyền được",
      "Luôn có cùng tốc độ",
    ],
    "Tốc độ âm trong nước lớn hơn tốc độ âm trong không khí.",
    "easy",
  );

  addQuestion(
    "speed-steel-air",
    "sound-speed-medium",
    "So với không khí, âm thường truyền trong thép như thế nào?",
    "Nhanh hơn",
    [
      "Chậm hơn",
      "Không truyền được",
      "Luôn bằng nhau",
    ],
    "Trong thép, tốc độ truyền âm thường lớn hơn nhiều so với trong không khí.",
    "easy",
  );

  /* =====================================================
     4. VẬN TỐC TRUYỀN ÂM
     v = s / t
  ===================================================== */

  addQuestion(
    "speed-formula",
    "sound-speed-formula",
    "Công thức tính tốc độ truyền âm khi biết quãng đường s và thời gian t là gì?",
    "v = s/t",
    [
      "v = st",
      "v = t/s",
      "v = s + t",
    ],
    "Tốc độ bằng quãng đường chia cho thời gian.",
    "easy",
  );

  addQuestion(
    "distance-formula",
    "sound-speed-formula",
    "Từ công thức v = s/t, quãng đường âm truyền được tính bằng công thức nào?",
    "s = vt",
    [
      "s = v/t",
      "s = t/v",
      "s = v + t",
    ],
    "Từ v = s/t suy ra s = vt.",
    "easy",
  );

  addQuestion(
    "time-formula",
    "sound-speed-formula",
    "Từ công thức v = s/t, thời gian truyền âm được tính bằng công thức nào?",
    "t = s/v",
    [
      "t = sv",
      "t = v/s",
      "t = s + v",
    ],
    "Từ v = s/t suy ra t = s/v.",
    "easy",
  );

  /* =====================================================
     5. GENERATOR QUÃNG ĐƯỜNG ÂM TRUYỀN
     s = vt
  ===================================================== */

  const distanceCases = [
    { v: 340, t: 1 },
    { v: 340, t: 2 },
    { v: 340, t: 3 },
    { v: 340, t: 4 },
    { v: 340, t: 5 },
    { v: 330, t: 2 },
    { v: 330, t: 3 },
    { v: 350, t: 2 },
    { v: 350, t: 4 },
    { v: 1500, t: 1 },
    { v: 1500, t: 2 },
    { v: 1500, t: 3 },
  ];

  for (const item of distanceCases) {
    const distance = item.v * item.t;

    addQuestion(
      `distance-${item.v}-${item.t}`,
      "sound-distance-calculation",

      `Âm truyền với tốc độ ${item.v} m/s trong ${item.t} s. ` +
        `Quãng đường âm truyền được là bao nhiêu?`,

      `${distance} m`,

      [
        `${item.v / item.t} m`,
        `${distance * 2} m`,
        `${Math.max(1, distance / 2)} m`,
      ],

      `s = vt = ${item.v} × ${item.t} = ${distance} m.`,

      "easy",
    );
  }

  /* =====================================================
     6. GENERATOR TÍNH THỜI GIAN
     t = s/v
  ===================================================== */

  const timeCases = [
    { v: 340, s: 340 },
    { v: 340, s: 680 },
    { v: 340, s: 1020 },
    { v: 340, s: 1360 },
    { v: 340, s: 1700 },

    { v: 330, s: 660 },
    { v: 330, s: 990 },

    { v: 350, s: 700 },
    { v: 350, s: 1050 },

    { v: 1500, s: 1500 },
    { v: 1500, s: 3000 },
    { v: 1500, s: 4500 },
  ];

  for (const item of timeCases) {
    const time = item.s / item.v;

    addQuestion(
      `time-${item.v}-${item.s}`,
      "sound-time-calculation",

      `Âm truyền quãng đường ${item.s} m với tốc độ ` +
        `${item.v} m/s. Thời gian truyền âm bằng bao nhiêu?`,

      `${time} s`,

      [
        `${item.s * item.v} s`,
        `${time * 2} s`,
        `${Math.max(0.1, time / 2)} s`,
      ],

      `t = s/v = ${item.s}/${item.v} = ${time} s.`,

      "easy",
    );
  }

  /* =====================================================
     7. GENERATOR TÍNH VẬN TỐC
     v = s/t
  ===================================================== */

  const speedCases = [
    { s: 340, t: 1 },
    { s: 680, t: 2 },
    { s: 1020, t: 3 },
    { s: 1360, t: 4 },

    { s: 660, t: 2 },
    { s: 990, t: 3 },

    { s: 700, t: 2 },
    { s: 1050, t: 3 },

    { s: 1500, t: 1 },
    { s: 3000, t: 2 },
    { s: 4500, t: 3 },
  ];

  for (const item of speedCases) {
    const speed = item.s / item.t;

    addQuestion(
      `speed-${item.s}-${item.t}`,
      "sound-speed-calculation",

      `Một sóng âm truyền được ${item.s} m trong ${item.t} s. ` +
        `Tốc độ truyền âm bằng bao nhiêu?`,

      `${speed} m/s`,

      [
        `${item.s * item.t} m/s`,
        `${speed * 2} m/s`,
        `${Math.max(1, speed / 2)} m/s`,
      ],

      `v = s/t = ${item.s}/${item.t} = ${speed} m/s.`,

      "easy",
    );
  }

  /* =====================================================
     8. BƯỚC SÓNG
  ===================================================== */

  addQuestion(
    "wavelength-definition",
    "sound-wavelength",
    "Bước sóng thường được ký hiệu bằng ký hiệu nào?",
    "λ",
    [
      "ρ",
      "μ",
      "Δ",
    ],
    "Bước sóng thường được ký hiệu bằng chữ cái Hy Lạp lambda, λ.",
    "easy",
  );

  addQuestion(
    "wavelength-unit",
    "sound-wavelength",
    "Đơn vị SI của bước sóng là gì?",
    "Mét (m)",
    [
      "Hertz (Hz)",
      "Giây (s)",
      "Pascal (Pa)",
    ],
    "Bước sóng là một độ dài nên đơn vị SI là mét.",
    "easy",
  );

  addQuestion(
    "wavelength-formula",
    "sound-wavelength-formula",
    "Công thức liên hệ giữa tốc độ truyền sóng v, tần số f và bước sóng λ là gì?",
    "v = λf",
    [
      "v = λ/f",
      "v = f/λ",
      "v = λ + f",
    ],
    "Tốc độ truyền sóng bằng tích của bước sóng và tần số: v = λf.",
    "easy",
  );

  addQuestion(
    "wavelength-find",
    "sound-wavelength-formula",
    "Từ công thức v = λf, công thức tính bước sóng λ là gì?",
    "λ = v/f",
    [
      "λ = vf",
      "λ = f/v",
      "λ = v + f",
    ],
    "Từ v = λf suy ra λ = v/f.",
    "easy",
  );

  addQuestion(
    "frequency-wave-formula",
    "sound-wavelength-formula",
    "Từ công thức v = λf, công thức tính tần số là gì?",
    "f = v/λ",
    [
      "f = vλ",
      "f = λ/v",
      "f = v + λ",
    ],
    "Từ v = λf suy ra f = v/λ.",
    "easy",
  );

  /* =====================================================
     9. GENERATOR TÍNH BƯỚC SÓNG
     λ = v/f
  ===================================================== */

  const wavelengthCases = [
    { v: 340, f: 100 },
    { v: 340, f: 170 },
    { v: 340, f: 200 },
    { v: 340, f: 340 },
    { v: 340, f: 500 },
    { v: 340, f: 680 },
    { v: 340, f: 1000 },

    { v: 330, f: 100 },
    { v: 330, f: 300 },
    { v: 330, f: 600 },

    { v: 1500, f: 500 },
    { v: 1500, f: 1000 },
    { v: 1500, f: 1500 },
    { v: 1500, f: 3000 },
  ];

  for (const item of wavelengthCases) {
    const wavelength =
      item.v / item.f;

    const value =
      Number(wavelength.toFixed(4));

    addQuestion(
      `wavelength-${item.v}-${item.f}`,
      "sound-wavelength-calculation",

      `Một sóng âm truyền với tốc độ ${item.v} m/s và có ` +
        `tần số ${item.f} Hz. Bước sóng bằng bao nhiêu?`,

      `${value} m`,

      [
        `${Number((value * 2).toFixed(4))} m`,
        `${Number((value / 2).toFixed(4))} m`,
        `${item.v * item.f} m`,
      ],

      `λ = v/f = ${item.v}/${item.f} = ${value} m.`,

      item.f <= 500
        ? "medium"
        : "hard",
    );
  }

  /* =====================================================
     10. GENERATOR TÍNH TẦN SỐ TỪ λ
     f = v/λ
  ===================================================== */

  const frequencyWaveCases = [
    { v: 340, lambda: 3.4 },
    { v: 340, lambda: 2 },
    { v: 340, lambda: 1.7 },
    { v: 340, lambda: 1 },
    { v: 340, lambda: 0.68 },
    { v: 340, lambda: 0.34 },

    { v: 330, lambda: 3.3 },
    { v: 330, lambda: 1.1 },

    { v: 1500, lambda: 3 },
    { v: 1500, lambda: 1.5 },
    { v: 1500, lambda: 0.5 },
  ];

  for (const item of frequencyWaveCases) {
    const frequency =
      item.v / item.lambda;

    const value =
      Number(frequency.toFixed(2));

    addQuestion(
      `frequency-wave-${item.v}-${item.lambda}`,
      "sound-frequency-wave-calculation",

      `Một sóng âm có bước sóng ${item.lambda} m và truyền với ` +
        `tốc độ ${item.v} m/s. Tần số của sóng bằng bao nhiêu?`,

      `${value} Hz`,

      [
        `${Number((value * 2).toFixed(2))} Hz`,
        `${Number((value / 2).toFixed(2))} Hz`,
        `${Number((item.v * item.lambda).toFixed(2))} Hz`,
      ],

      `f = v/λ = ${item.v}/${item.lambda} = ${value} Hz.`,

      "medium",
    );
  }

  /* =====================================================
     11. GENERATOR TÍNH VẬN TỐC TỪ λ VÀ f
     v = λf
  ===================================================== */

  const waveSpeedCases = [
    { lambda: 1, f: 340 },
    { lambda: 2, f: 170 },
    { lambda: 0.5, f: 680 },
    { lambda: 0.25, f: 1360 },
    { lambda: 0.1, f: 3400 },

    { lambda: 3, f: 500 },
    { lambda: 1.5, f: 1000 },
    { lambda: 0.5, f: 3000 },
  ];

  for (const item of waveSpeedCases) {
    const speed =
      item.lambda * item.f;

    addQuestion(
      `wave-speed-${item.lambda}-${item.f}`,
      "sound-wave-speed-calculation",

      `Một sóng âm có bước sóng ${item.lambda} m và tần số ` +
        `${item.f} Hz. Tốc độ truyền sóng bằng bao nhiêu?`,

      `${speed} m/s`,

      [
        `${item.f / item.lambda} m/s`,
        `${speed * 2} m/s`,
        `${speed / 2} m/s`,
      ],

      `v = λf = ${item.lambda} × ${item.f} = ${speed} m/s.`,

      "medium",
    );
  }

  /* =====================================================
     12. QUAN HỆ f VÀ λ KHI v KHÔNG ĐỔI
  ===================================================== */

  addQuestion(
    "frequency-wavelength-relation",
    "sound-wavelength-ratio",
    "Trong cùng một môi trường, nếu tốc độ truyền âm coi như không đổi thì bước sóng và tần số có quan hệ thế nào?",
    "Tỉ lệ nghịch",
    [
      "Tỉ lệ thuận",
      "Luôn bằng nhau",
      "Không có quan hệ",
    ],
    "λ = v/f nên khi v không đổi, bước sóng tỉ lệ nghịch với tần số.",
    "medium",
  );

  addQuestion(
    "frequency-double-wavelength",
    "sound-wavelength-ratio",
    "Trong cùng môi trường, nếu tần số tăng gấp đôi thì bước sóng thay đổi thế nào?",
    "Giảm còn một nửa",
    [
      "Tăng gấp đôi",
      "Không đổi",
      "Tăng gấp bốn",
    ],
    "λ = v/f nên khi v không đổi, f tăng 2 lần thì λ giảm còn một nửa.",
    "medium",
  );

  addQuestion(
    "frequency-triple-wavelength",
    "sound-wavelength-ratio",
    "Trong cùng môi trường, nếu tần số tăng gấp 3 lần thì bước sóng thay đổi thế nào?",
    "Giảm còn 1/3",
    [
      "Tăng gấp 3",
      "Không đổi",
      "Giảm còn 1/9",
    ],
    "Bước sóng tỉ lệ nghịch với tần số khi tốc độ truyền không đổi.",
    "medium",
  );

  addQuestion(
    "wavelength-double-frequency",
    "sound-wavelength-ratio",
    "Trong cùng môi trường, nếu bước sóng tăng gấp đôi thì tần số thay đổi thế nào?",
    "Giảm còn một nửa",
    [
      "Tăng gấp đôi",
      "Không đổi",
      "Tăng gấp bốn",
    ],
    "Do f = v/λ nên λ tăng 2 lần thì f giảm còn một nửa.",
    "medium",
  );

  /* =====================================================
     13. GENERATOR TỈ LỆ BƯỚC SÓNG
  ===================================================== */

  const waveRatios = [
    2,
    3,
    4,
    5,
    10,
  ];

  for (const ratio of waveRatios) {
    addQuestion(
      `frequency-increase-${ratio}`,
      "sound-wavelength-ratio",

      `Trong cùng một môi trường, tần số của sóng âm tăng gấp ` +
        `${ratio} lần. Bước sóng mới bằng bao nhiêu so với ban đầu?`,

      `1/${ratio}`,

      [
        `${ratio} lần`,
        `${ratio * ratio} lần`,
        `1/${ratio * ratio}`,
      ],

      `λ = v/f. Khi v không đổi và f tăng ${ratio} lần, ` +
        `λ giảm còn 1/${ratio}.`,

      "medium",
    );
  }

  /* =====================================================
     14. ÂM TRUYỀN SANG MÔI TRƯỜNG KHÁC
  ===================================================== */

  addQuestion(
    "medium-change-frequency",
    "sound-medium-change",
    "Khi một sóng âm truyền từ không khí sang nước, đại lượng nào của sóng do nguồn quyết định và không đổi khi qua mặt phân cách?",
    "Tần số",
    [
      "Tốc độ truyền",
      "Bước sóng",
      "Cả tốc độ và bước sóng luôn không đổi",
    ],
    "Tần số của sóng được xác định bởi nguồn và không đổi khi truyền sang môi trường khác.",
    "hard",
  );

  addQuestion(
    "medium-change-speed",
    "sound-medium-change",
    "Khi âm truyền từ môi trường này sang môi trường khác, tốc độ truyền âm có thể thay đổi không?",
    "Có",
    [
      "Không bao giờ",
      "Chỉ khi tần số bằng 0",
      "Chỉ với hạ âm",
    ],
    "Tốc độ truyền âm phụ thuộc vào tính chất của môi trường.",
    "medium",
  );

  addQuestion(
    "medium-change-wavelength",
    "sound-medium-change",
    "Khi âm truyền sang môi trường khác, tần số không đổi nhưng tốc độ thay đổi. Đại lượng nào cũng thay đổi theo?",
    "Bước sóng",
    [
      "Tần số",
      "Số dao động của nguồn mỗi giây",
      "Đơn vị hertz",
    ],
    "Do λ = v/f, khi f không đổi mà v thay đổi thì λ thay đổi.",
    "hard",
  );

  /* =====================================================
     15. BÀI TOÁN ĐỔI MÔI TRƯỜNG
  ===================================================== */

  const mediumChangeCases = [
    {
      f: 1000,
      v1: 340,
      v2: 1500,
    },
    {
      f: 500,
      v1: 340,
      v2: 1500,
    },
    {
      f: 200,
      v1: 340,
      v2: 1500,
    },
    {
      f: 100,
      v1: 340,
      v2: 1500,
    },
  ];

  for (const item of mediumChangeCases) {
    const lambda1 =
      Number(
        (item.v1 / item.f).toFixed(3),
      );

    const lambda2 =
      Number(
        (item.v2 / item.f).toFixed(3),
      );

    addQuestion(
      `medium-change-${item.f}`,
      "sound-medium-change-calculation",

      `Một âm có tần số ${item.f} Hz. Tốc độ âm trong môi trường A ` +
        `là ${item.v1} m/s và trong môi trường B là ${item.v2} m/s. ` +
        `Bước sóng trong môi trường B bằng bao nhiêu?`,

      `${lambda2} m`,

      [
        `${lambda1} m`,
        `${Number((lambda2 * 2).toFixed(3))} m`,
        `${Number((lambda2 / 2).toFixed(3))} m`,
      ],

      `Tần số không đổi khi sang môi trường khác. ` +
        `λB = vB/f = ${item.v2}/${item.f} = ${lambda2} m.`,

      "hard",
    );
  }

  /* =====================================================
     16. PHẢN XẠ ÂM
  ===================================================== */

  addQuestion(
    "reflection-definition",
    "sound-reflection",
    "Hiện tượng âm gặp một mặt chắn rồi quay trở lại môi trường cũ gọi là gì?",
    "Phản xạ âm",
    [
      "Khúc xạ ánh sáng",
      "Nhiễm điện",
      "Đối lưu",
    ],
    "Khi sóng âm gặp vật cản và quay trở lại, ta có hiện tượng phản xạ âm.",
    "easy",
  );

  addQuestion(
    "reflection-hard-surface",
    "sound-reflection",
    "Bề mặt nào thường phản xạ âm tốt hơn?",
    "Bề mặt cứng và nhẵn",
    [
      "Vật liệu mềm và xốp",
      "Bông dày",
      "Mút tiêu âm",
    ],
    "Các bề mặt cứng và tương đối nhẵn thường phản xạ âm tốt.",
    "easy",
  );

  addQuestion(
    "absorb-soft",
    "sound-absorption",
    "Vật liệu mềm, xốp thường có tác dụng gì đối với âm?",
    "Hấp thụ âm tốt hơn",
    [
      "Phản xạ toàn bộ âm",
      "Làm âm truyền trong chân không",
      "Làm tốc độ âm vô hạn",
    ],
    "Vật liệu mềm và xốp thường được dùng để hấp thụ âm và giảm phản xạ.",
    "easy",
  );

  addQuestion(
    "curtain",
    "sound-absorption",
    "Rèm vải dày trong phòng có thể giúp giảm tiếng vang chủ yếu vì lý do nào?",
    "Hấp thụ một phần âm",
    [
      "Làm âm truyền nhanh hơn",
      "Tăng phản xạ âm hoàn toàn",
      "Làm tần số mọi âm bằng 0",
    ],
    "Vật liệu mềm như rèm có thể hấp thụ một phần năng lượng âm.",
    "easy",
  );

  addQuestion(
    "studio-foam",
    "sound-absorption",
    "Các tấm vật liệu tiêu âm trong phòng thu được dùng chủ yếu để làm gì?",
    "Giảm phản xạ âm không mong muốn",
    [
      "Tăng mọi tiếng vang",
      "Làm âm truyền trong chân không",
      "Tăng tần số nguồn âm",
    ],
    "Vật liệu tiêu âm giúp hấp thụ âm và kiểm soát phản xạ trong phòng.",
    "easy",
  );

  /* =====================================================
     17. TIẾNG VANG
  ===================================================== */

  addQuestion(
    "echo-cause",
    "sound-echo",
    "Tiếng vang hình thành chủ yếu do hiện tượng nào?",
    "Phản xạ âm",
    [
      "Khúc xạ ánh sáng",
      "Nhiễm điện",
      "Bay hơi",
    ],
    "Tiếng vang là âm phản xạ được nghe tách biệt với âm trực tiếp.",
    "easy",
  );

  addQuestion(
    "echo-path",
    "sound-echo",
    "Khi nghe tiếng vang từ một vách núi, âm đã thực hiện hành trình nào?",
    "Từ nguồn đến vách núi rồi phản xạ trở lại",
    [
      "Chỉ từ nguồn đến vách núi",
      "Chỉ từ vách núi đến nguồn",
      "Không truyền qua không khí",
    ],
    "Âm phải đi tới vật phản xạ rồi quay trở lại người nghe.",
    "easy",
  );

  addQuestion(
    "echo-distance-formula",
    "sound-echo-formula",
    "Nếu tiếng vang quay lại sau thời gian t, tốc độ âm là v thì khoảng cách d từ người đến mặt phản xạ được tính thế nào?",
    "d = vt/2",
    [
      "d = vt",
      "d = 2vt",
      "d = v/t",
    ],
    "Âm đi từ người đến vật cản rồi quay lại nên tổng quãng đường là 2d = vt.",
    "medium",
  );

  addQuestion(
    "echo-divide-two",
    "sound-echo-formula",
    "Vì sao khi tính khoảng cách đến vách núi bằng tiếng vang phải chia quãng đường âm truyền cho 2?",
    "Vì âm đi đến vách rồi quay trở lại",
    [
      "Vì tốc độ âm giảm một nửa",
      "Vì tần số âm tăng gấp đôi",
      "Vì bước sóng giảm một nửa",
    ],
    "Thời gian đo được bao gồm cả lượt đi và lượt về.",
    "easy",
  );

  /* =====================================================
     18. GENERATOR KHOẢNG CÁCH TIẾNG VANG
     d = vt / 2
  ===================================================== */

  const echoCases = [
    { v: 340, t: 0.2 },
    { v: 340, t: 0.4 },
    { v: 340, t: 0.5 },
    { v: 340, t: 0.6 },
    { v: 340, t: 0.8 },
    { v: 340, t: 1 },
    { v: 340, t: 1.2 },
    { v: 340, t: 1.5 },
    { v: 340, t: 2 },

    { v: 330, t: 0.2 },
    { v: 330, t: 0.4 },
    { v: 330, t: 1 },

    { v: 350, t: 0.4 },
    { v: 350, t: 1 },
    { v: 350, t: 2 },
  ];

  for (const item of echoCases) {
    const distance =
      Number(
        (
          (item.v * item.t) /
          2
        ).toFixed(2),
      );

    addQuestion(
      `echo-distance-${item.v}-${item.t}`,
      "sound-echo-calculation",

      `Một người đứng trước vách núi phát ra âm và nghe tiếng vang ` +
        `sau ${item.t} s. Tốc độ âm trong không khí là ${item.v} m/s. ` +
        `Khoảng cách từ người đến vách núi là bao nhiêu?`,

      `${distance} m`,

      [
        `${Number((item.v * item.t).toFixed(2))} m`,
        `${Number((distance * 2).toFixed(2))} m`,
        `${Number((distance / 2).toFixed(2))} m`,
      ],

      `Âm đi và về nên d = vt/2 = ` +
        `${item.v} × ${item.t}/2 = ${distance} m.`,

      "medium",
    );
  }

  /* =====================================================
     19. TÌM THỜI GIAN TIẾNG VANG
     t = 2d/v
  ===================================================== */

  const echoTimeCases = [
    { d: 34, v: 340 },
    { d: 68, v: 340 },
    { d: 85, v: 340 },
    { d: 102, v: 340 },
    { d: 136, v: 340 },
    { d: 170, v: 340 },
    { d: 340, v: 340 },

    { d: 33, v: 330 },
    { d: 66, v: 330 },

    { d: 35, v: 350 },
    { d: 70, v: 350 },
  ];

  for (const item of echoTimeCases) {
    const time =
      Number(
        (
          (2 * item.d) /
          item.v
        ).toFixed(3),
      );

    addQuestion(
      `echo-time-${item.d}-${item.v}`,
      "sound-echo-time-calculation",

      `Một người đứng cách vách núi ${item.d} m. ` +
        `Tốc độ âm là ${item.v} m/s. Sau bao lâu kể từ lúc phát âm ` +
        `thì âm phản xạ trở lại người đó?`,

      `${time} s`,

      [
        `${Number((item.d / item.v).toFixed(3))} s`,
        `${Number((time * 2).toFixed(3))} s`,
        `${Number((time / 2).toFixed(3))} s`,
      ],

      `Âm phải đi quãng đường 2d = ${2 * item.d} m. ` +
        `t = 2d/v = ${2 * item.d}/${item.v} = ${time} s.`,

      "medium",
    );
  }

  /* =====================================================
     20. ĐO ĐỘ SÂU BẰNG ÂM
  ===================================================== */

  addQuestion(
    "depth-echo",
    "sound-depth-echo",
    "Một tàu có thể đo độ sâu đáy biển bằng cách nào?",
    "Phát sóng âm xuống đáy và đo thời gian âm phản xạ trở lại",
    [
      "Chỉ đo nhiệt độ không khí",
      "Chiếu ánh sáng lên bầu trời",
      "Đo khối lượng của tàu",
    ],
    "Độ sâu có thể xác định từ tốc độ âm trong nước và thời gian tín hiệu đi-về.",
    "easy",
  );

  addQuestion(
    "depth-formula",
    "sound-depth-formula",
    "Nếu tốc độ âm trong nước là v và thời gian từ lúc phát đến lúc nhận âm phản xạ từ đáy biển là t, độ sâu h được tính bằng công thức nào?",
    "h = vt/2",
    [
      "h = vt",
      "h = 2vt",
      "h = v/t",
    ],
    "Âm truyền từ tàu xuống đáy rồi quay lại nên tổng quãng đường là 2h.",
    "medium",
  );

  /* =====================================================
     21. GENERATOR ĐỘ SÂU BIỂN
  ===================================================== */

  const depthCases = [
    { v: 1500, t: 0.2 },
    { v: 1500, t: 0.4 },
    { v: 1500, t: 0.6 },
    { v: 1500, t: 0.8 },
    { v: 1500, t: 1 },
    { v: 1500, t: 1.2 },
    { v: 1500, t: 1.5 },
    { v: 1500, t: 2 },
    { v: 1500, t: 3 },
    { v: 1500, t: 4 },
  ];

  for (const item of depthCases) {
    const depth =
      (item.v * item.t) / 2;

    addQuestion(
      `depth-${item.v}-${item.t}`,
      "sound-depth-calculation",

      `Một tàu phát tín hiệu âm xuống đáy biển và nhận tín hiệu ` +
        `phản xạ sau ${item.t} s. Tốc độ âm trong nước là ` +
        `${item.v} m/s. Độ sâu của biển tại vị trí đó là bao nhiêu?`,

      `${depth} m`,

      [
        `${item.v * item.t} m`,
        `${depth * 2} m`,
        `${depth / 2} m`,
      ],

      `h = vt/2 = ${item.v} × ${item.t}/2 = ${depth} m.`,

      "medium",
    );
  }

  /* =====================================================
     22. SẤM VÀ CHỚP
  ===================================================== */

  addQuestion(
    "light-sound-storm",
    "sound-light-comparison",
    "Khi có sét ở xa, vì sao ta thường nhìn thấy chớp trước khi nghe tiếng sấm?",
    "Ánh sáng truyền nhanh hơn âm rất nhiều",
    [
      "Âm không truyền trong không khí",
      "Sấm được tạo ra sau chớp nhiều phút",
      "Tai luôn phản ứng chậm hơn mắt nhiều giây",
    ],
    "Tốc độ ánh sáng lớn hơn rất nhiều so với tốc độ âm trong không khí.",
    "easy",
  );

  addQuestion(
    "thunder-distance-principle",
    "sound-thunder-distance",
    "Có thể ước tính khoảng cách đến nơi xảy ra sét từ khoảng thời gian giữa chớp và tiếng sấm chủ yếu vì lý do nào?",
    "Thời gian truyền ánh sáng có thể coi rất nhỏ so với thời gian truyền âm",
    [
      "Âm và ánh sáng có cùng tốc độ",
      "Âm truyền nhanh hơn ánh sáng",
      "Ánh sáng không truyền qua không khí",
    ],
    "Ở khoảng cách thông thường, thời gian ánh sáng truyền đến người quan sát rất nhỏ so với thời gian âm truyền.",
    "medium",
  );

  /* =====================================================
     23. GENERATOR KHOẢNG CÁCH SÉT
     s ≈ vt
  ===================================================== */

  const thunderCases = [
    { t: 1, v: 340 },
    { t: 2, v: 340 },
    { t: 3, v: 340 },
    { t: 4, v: 340 },
    { t: 5, v: 340 },
    { t: 6, v: 340 },
    { t: 8, v: 340 },
    { t: 10, v: 340 },
  ];

  for (const item of thunderCases) {
    const distance =
      item.v * item.t;

    addQuestion(
      `thunder-${item.t}`,
      "sound-thunder-calculation",

      `Một người nhìn thấy chớp và sau ${item.t} s mới nghe tiếng sấm. ` +
        `Bỏ qua thời gian truyền ánh sáng và lấy tốc độ âm ` +
        `${item.v} m/s. Nơi xảy ra sét cách người đó khoảng bao nhiêu?`,

      `${distance} m`,

      [
        `${distance / 2} m`,
        `${distance * 2} m`,
        `${item.v / item.t} m`,
      ],

      `s ≈ vt = ${item.v} × ${item.t} = ${distance} m.`,

      "medium",
    );
  }

  /* =====================================================
     24. BÀI TOÁN HARD: BƯỚC SÓNG + CHU KỲ
  ===================================================== */

  const periodWaveCases = [
    {
      v: 340,
      T: 0.01,
    },
    {
      v: 340,
      T: 0.005,
    },
    {
      v: 340,
      T: 0.002,
    },
    {
      v: 1500,
      T: 0.001,
    },
    {
      v: 1500,
      T: 0.002,
    },
  ];

  for (const item of periodWaveCases) {
    const wavelength =
      item.v * item.T;

    addQuestion(
      `period-wave-${item.v}-${item.T}`,
      "sound-wavelength-period",

      `Một sóng âm có chu kỳ ${item.T} s và truyền với tốc độ ` +
        `${item.v} m/s. Bước sóng bằng bao nhiêu?`,

      `${wavelength} m`,

      [
        `${item.v / item.T} m`,
        `${wavelength * 2} m`,
        `${wavelength / 2} m`,
      ],

      `Do λ = v/f và f = 1/T nên λ = vT. ` +
        `λ = ${item.v} × ${item.T} = ${wavelength} m.`,

      "hard",
    );
  }

  /* =====================================================
     25. BÀI TOÁN HARD: N DAO ĐỘNG -> f -> λ
  ===================================================== */

  const countWaveCases = [
    {
      N: 100,
      t: 1,
      v: 340,
    },
    {
      N: 200,
      t: 1,
      v: 340,
    },
    {
      N: 500,
      t: 2,
      v: 340,
    },
    {
      N: 1000,
      t: 2,
      v: 340,
    },
    {
      N: 1000,
      t: 1,
      v: 1500,
    },
  ];

  for (const item of countWaveCases) {
    const frequency =
      item.N / item.t;

    const wavelength =
      Number(
        (
          item.v /
          frequency
        ).toFixed(4),
      );

    addQuestion(
      `count-wave-${item.N}-${item.t}-${item.v}`,
      "sound-multi-step",

      `Một nguồn thực hiện ${item.N} dao động trong ${item.t} s. ` +
        `Sóng âm truyền với tốc độ ${item.v} m/s. ` +
        `Bước sóng của âm bằng bao nhiêu?`,

      `${wavelength} m`,

      [
        `${Number((wavelength * 2).toFixed(4))} m`,
        `${Number((wavelength / 2).toFixed(4))} m`,
        `${frequency} m`,
      ],

      `f = N/t = ${item.N}/${item.t} = ${frequency} Hz. ` +
        `λ = v/f = ${item.v}/${frequency} = ${wavelength} m.`,

      "hard",
    );
  }

  /* =====================================================
     26. CÂU TỔNG HỢP
  ===================================================== */

  addQuestion(
    "summary-1",
    "sound-summary",
    "Một âm có tần số 500 Hz truyền trong không khí với tốc độ 340 m/s. Bước sóng bằng bao nhiêu?",
    "0.68 m",
    [
      "1.47 m",
      "170000 m",
      "0.34 m",
    ],
    "λ = v/f = 340/500 = 0.68 m.",
    "medium",
  );

  addQuestion(
    "summary-2",
    "sound-summary",
    "Một âm có bước sóng 0.5 m và tần số 680 Hz. Tốc độ truyền âm bằng bao nhiêu?",
    "340 m/s",
    [
      "1360 m/s",
      "680 m/s",
      "170 m/s",
    ],
    "v = λf = 0.5 × 680 = 340 m/s.",
    "medium",
  );

  addQuestion(
    "summary-3",
    "sound-summary",
    "Một sóng âm truyền với tốc độ 340 m/s và có bước sóng 0.17 m. Tần số bằng bao nhiêu?",
    "2000 Hz",
    [
      "1000 Hz",
      "340 Hz",
      "4000 Hz",
    ],
    "f = v/λ = 340/0.17 = 2000 Hz.",
    "medium",
  );

  addQuestion(
    "summary-4",
    "sound-summary",
    "Một người nghe tiếng vang sau 1.5 s. Nếu tốc độ âm là 340 m/s thì vật phản xạ cách người đó bao xa?",
    "255 m",
    [
      "510 m",
      "170 m",
      "1020 m",
    ],
    "d = vt/2 = 340 × 1.5 / 2 = 255 m.",
    "medium",
  );

  addQuestion(
    "summary-5",
    "sound-summary",
    "Âm truyền từ không khí vào nước. Tần số không đổi nhưng tốc độ truyền tăng. Bước sóng thay đổi thế nào?",
    "Tăng",
    [
      "Giảm",
      "Không đổi",
      "Bằng 0",
    ],
    "λ = v/f. Khi f không đổi mà v tăng thì λ tăng.",
    "hard",
  );

  addQuestion(
    "summary-6",
    "sound-summary",
    "Một sóng âm có tần số 1000 Hz và bước sóng 1.5 m trong nước. Tốc độ truyền âm bằng bao nhiêu?",
    "1500 m/s",
    [
      "666.7 m/s",
      "1000 m/s",
      "2500 m/s",
    ],
    "v = λf = 1.5 × 1000 = 1500 m/s.",
    "medium",
  );

  addQuestion(
    "summary-7",
    "sound-summary",
    "Một tín hiệu âm truyền trong nước với tốc độ 1500 m/s, phản xạ từ đáy và quay lại sau 4 s. Độ sâu là bao nhiêu?",
    "3000 m",
    [
      "6000 m",
      "1500 m",
      "12000 m",
    ],
    "h = vt/2 = 1500 × 4 / 2 = 3000 m.",
    "medium",
  );

  addQuestion(
    "summary-8",
    "sound-summary",
    "Trong cùng môi trường, âm A có tần số gấp đôi âm B. So sánh bước sóng của A với B.",
    "Bước sóng A bằng một nửa bước sóng B",
    [
      "Bước sóng A gấp đôi B",
      "Hai bước sóng bằng nhau",
      "Bước sóng A gấp bốn B",
    ],
    "Trong cùng môi trường λ = v/f nên tần số tăng gấp đôi làm bước sóng giảm một nửa.",
    "medium",
  );

  /* =====================================================
     27. CÂU HARD TỔNG HỢP
  ===================================================== */

  addQuestion(
    "hard-1",
    "sound-hard",
    "Một nguồn thực hiện 680 dao động trong 2 s. Âm truyền trong không khí với tốc độ 340 m/s. Bước sóng bằng bao nhiêu?",
    "1 m",
    [
      "0.5 m",
      "2 m",
      "340 m",
    ],
    "f = 680/2 = 340 Hz. λ = 340/340 = 1 m.",
    "hard",
  );

  addQuestion(
    "hard-2",
    "sound-hard",
    "Một nguồn âm có chu kỳ 0.002 s. Âm truyền với tốc độ 340 m/s. Bước sóng bằng bao nhiêu?",
    "0.68 m",
    [
      "1.36 m",
      "170 m",
      "0.34 m",
    ],
    "f = 1/0.002 = 500 Hz. λ = 340/500 = 0.68 m.",
    "hard",
  );

  addQuestion(
    "hard-3",
    "sound-hard",
    "Một âm có bước sóng 0.34 m trong không khí, tốc độ truyền là 340 m/s. Chu kỳ của âm bằng bao nhiêu?",
    "0.001 s",
    [
      "0.01 s",
      "0.1 s",
      "1000 s",
    ],
    "f = 340/0.34 = 1000 Hz. T = 1/1000 = 0.001 s.",
    "hard",
  );

  addQuestion(
    "hard-4",
    "sound-hard",
    "Một người cách vách núi 170 m. Tốc độ âm là 340 m/s. Thời gian từ khi phát âm đến khi nghe âm phản xạ là bao nhiêu?",
    "1 s",
    [
      "0.5 s",
      "2 s",
      "4 s",
    ],
    "Tổng quãng đường âm đi là 2 × 170 = 340 m. t = 340/340 = 1 s.",
    "hard",
  );

  addQuestion(
    "hard-5",
    "sound-hard",
    "Một tín hiệu siêu âm 50 kHz truyền trong môi trường với tốc độ 1500 m/s. Bước sóng bằng bao nhiêu?",
    "0.03 m",
    [
      "30 m",
      "0.3 m",
      "0.003 m",
    ],
    "50 kHz = 50000 Hz. λ = 1500/50000 = 0.03 m.",
    "hard",
  );

  addQuestion(
    "hard-6",
    "sound-hard",
    "Một tín hiệu âm có bước sóng 3 m trong nước, tốc độ truyền là 1500 m/s. Trong 4 giây nguồn thực hiện bao nhiêu dao động?",
    "2000 dao động",
    [
      "500 dao động",
      "6000 dao động",
      "4500 dao động",
    ],
    "f = v/λ = 1500/3 = 500 Hz. N = ft = 500 × 4 = 2000 dao động.",
    "hard",
  );

  return questions;
}
  /* ================= ÁP SUẤT ================= */
/* =========================================================
   ÁP SUẤT - BLOCK 1
   LÝ THUYẾT CƠ BẢN + ỨNG DỤNG
   Cùng cấu trúc generator với BLOCK 2, 3, 4
========================================================= */

function generatePressureTheoryQuestions() {
  const questions: QuizQuestion[] = [];

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        id: `physics-pressure-b1-${id}`,
        topic: "pressure",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. KHÁI NIỆM ÁP SUẤT - ÁP LỰC
  ===================================================== */

  addQuestion(
    "definition",
    "pressure-definition",
    "Áp suất của lực ép vuông góc lên một bề mặt được tính bằng công thức nào?",
    "p = F/S",
    [
      "p = FS",
      "p = S/F²",
      "p = F + S",
    ],
    "Áp suất bằng áp lực chia cho diện tích mặt bị ép: p = F/S.",
    "easy",
  );

  addQuestion(
    "force-definition",
    "pressure-force",
    "Áp lực là lực ép có phương như thế nào so với mặt bị ép?",
    "Vuông góc với mặt bị ép",
    [
      "Song song với mặt bị ép",
      "Luôn hướng lên trên",
      "Luôn nằm ngang",
    ],
    "Áp lực là lực ép có phương vuông góc với mặt bị ép.",
    "easy",
  );

  addQuestion(
    "force-unit",
    "pressure-force",
    "Đơn vị của áp lực trong hệ SI là gì?",
    "Newton (N)",
    [
      "Pascal (Pa)",
      "Joule (J)",
      "Watt (W)",
    ],
    "Áp lực là một lực nên có đơn vị SI là newton (N).",
    "easy",
  );

  addQuestion(
    "symbol-f",
    "pressure-definition",
    "Trong công thức p = F/S, F biểu thị đại lượng nào?",
    "Áp lực",
    [
      "Diện tích mặt bị ép",
      "Áp suất",
      "Khối lượng",
    ],
    "Trong công thức p = F/S, F là độ lớn của áp lực.",
    "easy",
  );

  addQuestion(
    "symbol-s",
    "pressure-definition",
    "Trong công thức p = F/S, S biểu thị đại lượng nào?",
    "Diện tích mặt bị ép",
    [
      "Áp lực",
      "Áp suất",
      "Khối lượng vật",
    ],
    "S là diện tích của mặt chịu tác dụng của áp lực.",
    "easy",
  );

  addQuestion(
    "symbol-p",
    "pressure-definition",
    "Trong công thức p = F/S, p biểu thị đại lượng nào?",
    "Áp suất",
    [
      "Áp lực",
      "Công suất",
      "Khối lượng riêng",
    ],
    "Ký hiệu p biểu thị áp suất.",
    "easy",
  );

  /* =====================================================
     2. ĐƠN VỊ ÁP SUẤT
  ===================================================== */

  addQuestion(
    "unit-pa",
    "pressure-unit",
    "Đơn vị SI của áp suất là gì?",
    "Pascal (Pa)",
    [
      "Newton (N)",
      "Joule (J)",
      "Watt (W)",
    ],
    "Đơn vị SI của áp suất là pascal, ký hiệu Pa.",
    "easy",
  );

  addQuestion(
    "pa-nm2",
    "pressure-unit",
    "1 Pa tương đương với đơn vị nào?",
    "1 N/m²",
    [
      "1 N·m",
      "1 N/m",
      "1 J/m²",
    ],
    "Theo định nghĩa, 1 Pa = 1 N/m².",
    "easy",
  );

  addQuestion(
    "kpa",
    "pressure-unit",
    "1 kPa bằng bao nhiêu Pa?",
    "1000 Pa",
    [
      "100 Pa",
      "10 Pa",
      "10000 Pa",
    ],
    "Tiền tố kilo (k) tương ứng với 1000 nên 1 kPa = 1000 Pa.",
    "easy",
  );

  addQuestion(
    "mpa",
    "pressure-unit",
    "1 MPa bằng bao nhiêu Pa?",
    "1 000 000 Pa",
    [
      "1000 Pa",
      "100 000 Pa",
      "10 000 000 Pa",
    ],
    "Tiền tố mega (M) tương ứng với 10⁶ nên 1 MPa = 1 000 000 Pa.",
    "easy",
  );

  /* =====================================================
     3. BIẾN ĐỔI CÔNG THỨC
  ===================================================== */

  addQuestion(
    "find-force-formula",
    "pressure-formula",
    "Từ công thức p = F/S, công thức tính áp lực F là gì?",
    "F = pS",
    [
      "F = p/S",
      "F = S/p",
      "F = p + S",
    ],
    "Từ p = F/S, nhân hai vế với S ta được F = pS.",
    "easy",
  );

  addQuestion(
    "find-area-formula",
    "pressure-formula",
    "Từ công thức p = F/S, công thức tính diện tích mặt bị ép S là gì?",
    "S = F/p",
    [
      "S = Fp",
      "S = p/F",
      "S = F + p",
    ],
    "Từ p = F/S suy ra S = F/p.",
    "easy",
  );

  /* =====================================================
     4. QUAN HỆ GIỮA F - S - p
  ===================================================== */

  addQuestion(
    "area",
    "pressure-area-effect",
    "Giữ nguyên lực ép nhưng giảm diện tích tiếp xúc thì áp suất thay đổi thế nào?",
    "Tăng",
    [
      "Giảm",
      "Không đổi",
      "Luôn bằng 0",
    ],
    "Theo p = F/S, khi F không đổi và S giảm thì p tăng.",
    "easy",
  );

  addQuestion(
    "force-increase",
    "pressure-area-effect",
    "Giữ nguyên diện tích mặt bị ép, nếu áp lực tăng thì áp suất thay đổi thế nào?",
    "Tăng",
    [
      "Giảm",
      "Không đổi",
      "Bằng 0",
    ],
    "Theo p = F/S, khi S không đổi thì áp suất tỉ lệ thuận với áp lực.",
    "easy",
  );

  addQuestion(
    "force-decrease",
    "pressure-area-effect",
    "Giữ nguyên diện tích mặt bị ép, nếu áp lực giảm thì áp suất thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Không đổi",
      "Tăng gấp đôi",
    ],
    "Khi diện tích không đổi, áp lực giảm làm áp suất giảm.",
    "easy",
  );

  addQuestion(
    "area-increase",
    "pressure-area-effect",
    "Giữ nguyên áp lực, nếu diện tích tiếp xúc tăng thì áp suất thay đổi thế nào?",
    "Giảm",
    [
      "Tăng",
      "Không đổi",
      "Luôn bằng 0",
    ],
    "Theo p = F/S, khi F không đổi và S tăng thì p giảm.",
    "easy",
  );

  /* =====================================================
     5. TỈ LỆ ÁP SUẤT
  ===================================================== */

  addQuestion(
    "area-half",
    "pressure-ratio",
    "Giữ nguyên áp lực. Nếu diện tích mặt bị ép giảm còn một nửa thì áp suất thay đổi thế nào?",
    "Tăng gấp 2 lần",
    [
      "Giảm 2 lần",
      "Tăng gấp 4 lần",
      "Không đổi",
    ],
    "p = F/S nên khi S giảm còn một nửa thì p tăng gấp đôi.",
    "medium",
  );

  addQuestion(
    "area-double",
    "pressure-ratio",
    "Giữ nguyên áp lực. Nếu diện tích mặt bị ép tăng gấp đôi thì áp suất thay đổi thế nào?",
    "Giảm còn một nửa",
    [
      "Tăng gấp đôi",
      "Không đổi",
      "Tăng gấp 4 lần",
    ],
    "Khi S tăng gấp đôi và F không đổi, p giảm còn một nửa.",
    "medium",
  );

  addQuestion(
    "force-double",
    "pressure-ratio",
    "Giữ nguyên diện tích. Nếu áp lực tăng gấp đôi thì áp suất thay đổi thế nào?",
    "Tăng gấp đôi",
    [
      "Giảm một nửa",
      "Không đổi",
      "Tăng gấp bốn",
    ],
    "Khi S không đổi, p tỉ lệ thuận với F.",
    "medium",
  );

  addQuestion(
    "force-triple",
    "pressure-ratio",
    "Giữ nguyên diện tích mặt bị ép. Nếu áp lực tăng gấp 3 lần thì áp suất thay đổi thế nào?",
    "Tăng gấp 3 lần",
    [
      "Tăng gấp 9 lần",
      "Giảm 3 lần",
      "Không đổi",
    ],
    "Theo p = F/S, F tăng 3 lần khi S không đổi thì p tăng 3 lần.",
    "medium",
  );

  addQuestion(
    "both-double",
    "pressure-ratio",
    "Nếu áp lực và diện tích mặt bị ép cùng tăng gấp đôi thì áp suất thay đổi thế nào?",
    "Không đổi",
    [
      "Tăng gấp đôi",
      "Giảm một nửa",
      "Tăng gấp bốn",
    ],
    "p' = 2F/(2S) = F/S nên áp suất không đổi.",
    "medium",
  );

  addQuestion(
    "force4-area2",
    "pressure-ratio",
    "Áp lực tăng gấp 4 lần đồng thời diện tích mặt bị ép tăng gấp 2 lần. Áp suất thay đổi thế nào?",
    "Tăng gấp 2 lần",
    [
      "Tăng gấp 8 lần",
      "Giảm 2 lần",
      "Không đổi",
    ],
    "p' = 4F/(2S) = 2F/S nên áp suất tăng gấp đôi.",
    "hard",
  );

  /* =====================================================
     6. ỨNG DỤNG THỰC TẾ
  ===================================================== */

  const applications = [
    {
      id: "knife",
      q: "Vì sao lưỡi dao thường được mài sắc?",
      a: "Để giảm diện tích tiếp xúc và tăng áp suất",
      w: [
        "Để tăng diện tích tiếp xúc",
        "Để giảm áp lực xuống bằng 0",
        "Để tăng khối lượng của dao",
      ],
      e: "Lưỡi dao sắc có diện tích tiếp xúc nhỏ nên cùng một lực sẽ tạo áp suất lớn hơn.",
    },

    {
      id: "needle",
      q: "Vì sao đầu kim khâu được làm rất nhọn?",
      a: "Để tạo áp suất lớn trên diện tích rất nhỏ",
      w: [
        "Để làm áp suất bằng 0",
        "Để tăng diện tích tiếp xúc",
        "Để giảm chiều dài của kim",
      ],
      e: "Đầu kim nhọn làm diện tích tiếp xúc nhỏ nên áp suất tăng.",
    },

    {
      id: "nail",
      q: "Vì sao đầu đinh đóng vào gỗ thường được làm nhọn?",
      a: "Để tăng áp suất lên gỗ",
      w: [
        "Để giảm áp suất lên gỗ",
        "Để tăng diện tích tiếp xúc",
        "Để giảm khối lượng của gỗ",
      ],
      e: "Đầu đinh nhọn có diện tích tiếp xúc nhỏ nên tạo áp suất lớn.",
    },

    {
      id: "tank-track",
      q: "Vì sao xe tăng thường sử dụng bánh xích rộng?",
      a: "Để giảm áp suất tác dụng lên mặt đất",
      w: [
        "Để tăng áp suất lên mặt đất",
        "Để giảm diện tích tiếp xúc",
        "Để tăng trọng lượng xe",
      ],
      e: "Bánh xích làm tăng diện tích tiếp xúc nên giảm áp suất lên nền đất.",
    },

    {
      id: "tractor",
      q: "Máy kéo hoạt động trên nền đất mềm thường dùng bánh lớn hoặc bánh xích rộng nhằm mục đích gì?",
      a: "Giảm áp suất lên nền đất",
      w: [
        "Tăng áp suất lên nền đất",
        "Tăng trọng lượng máy",
        "Giảm lực kéo xuống bằng 0",
      ],
      e: "Diện tích tiếp xúc lớn hơn làm áp suất tác dụng lên đất nhỏ hơn.",
    },

    {
      id: "snow-shoes",
      q: "Vì sao người đi trên tuyết thường dùng ván trượt hoặc giày có diện tích lớn?",
      a: "Để giảm áp suất lên tuyết",
      w: [
        "Để tăng áp suất lên tuyết",
        "Để tăng trọng lượng cơ thể",
        "Để giảm diện tích tiếp xúc",
      ],
      e: "Diện tích tiếp xúc lớn làm áp suất lên tuyết giảm nên người ít bị lún.",
    },

    {
      id: "high-heels",
      q: "Vì sao gót giày cao gót nhỏ có thể tạo áp suất lên sàn lớn?",
      a: "Vì diện tích tiếp xúc rất nhỏ",
      w: [
        "Vì diện tích tiếp xúc rất lớn",
        "Vì trọng lượng người bằng 0",
        "Vì sàn không chịu áp lực",
      ],
      e: "Với áp lực gần như không đổi, diện tích tiếp xúc càng nhỏ thì áp suất càng lớn.",
    },

    {
      id: "backpack",
      q: "Vì sao quai ba lô rộng thường đỡ đau vai hơn quai hẹp khi mang cùng một khối lượng?",
      a: "Quai rộng làm giảm áp suất lên vai",
      w: [
        "Quai rộng làm tăng áp suất lên vai",
        "Quai rộng làm tăng trọng lượng ba lô",
        "Quai rộng loại bỏ hoàn toàn áp lực",
      ],
      e: "Quai rộng tăng diện tích tiếp xúc nên làm giảm áp suất lên vai.",
    },

    {
      id: "building-foundation",
      q: "Vì sao móng của các công trình lớn thường được xây rộng?",
      a: "Để giảm áp suất của công trình lên nền đất",
      w: [
        "Để tăng áp suất lên nền đất",
        "Để giảm diện tích chịu lực",
        "Để làm trọng lượng công trình tăng mạnh",
      ],
      e: "Móng rộng làm tăng diện tích chịu lực và giảm áp suất lên nền.",
    },

    {
      id: "one-foot",
      q: "Một người đang đứng bằng hai chân chuyển sang đứng bằng một chân. Nếu trọng lượng không đổi thì áp suất lên sàn thay đổi thế nào?",
      a: "Tăng",
      w: [
        "Giảm",
        "Không đổi",
        "Bằng 0",
      ],
      e: "Diện tích tiếp xúc giảm trong khi áp lực gần như không đổi nên áp suất tăng.",
    },
  ];

  for (const item of applications) {
    addQuestion(
      `application-${item.id}`,
      "pressure-application",
      item.q,
      item.a,
      item.w,
      item.e,
      "medium",
    );
  }

  /* =====================================================
     7. ÁP SUẤT CHẤT LỎNG - LÝ THUYẾT CƠ BẢN
  ===================================================== */

  addQuestion(
    "liquid-depth",
    "pressure-liquid-depth",
    "Trong cùng một chất lỏng đứng yên, áp suất chất lỏng thay đổi thế nào khi độ sâu tăng?",
    "Tăng",
    [
      "Giảm",
      "Luôn bằng 0",
      "Không phụ thuộc độ sâu",
    ],
    "Áp suất thủy tĩnh p = ρgh tăng theo độ sâu.",
    "easy",
  );

  addQuestion(
    "liquid-formula",
    "pressure-liquid",
    "Công thức p = ρgh dùng để tính đại lượng nào?",
    "Áp suất chất lỏng ở độ sâu h",
    [
      "Công suất của chất lỏng",
      "Nhiệt lượng của chất lỏng",
      "Điện trở của chất lỏng",
    ],
    "Áp suất thủy tĩnh phụ thuộc khối lượng riêng ρ, gia tốc trọng trường g và độ sâu h.",
    "medium",
  );

  addQuestion(
    "liquid-density",
    "pressure-liquid",
    "Ở cùng độ sâu và cùng gia tốc trọng trường, chất lỏng có khối lượng riêng lớn hơn sẽ tạo áp suất như thế nào?",
    "Lớn hơn",
    [
      "Nhỏ hơn",
      "Luôn bằng 0",
      "Luôn bằng nhau",
    ],
    "Theo p = ρgh, khi h và g không đổi thì p tỉ lệ thuận với khối lượng riêng ρ.",
    "medium",
  );

  addQuestion(
    "liquid-same-depth",
    "pressure-liquid",
    "Trong cùng một chất lỏng đứng yên, các điểm ở cùng độ sâu có áp suất như thế nào?",
    "Bằng nhau",
    [
      "Luôn khác nhau",
      "Điểm bên trái luôn lớn hơn",
      "Điểm bên phải luôn lớn hơn",
    ],
    "Trong cùng chất lỏng đứng yên, các điểm cùng độ sâu có cùng áp suất thủy tĩnh.",
    "medium",
  );

  addQuestion(
    "liquid-container-shape",
    "pressure-liquid",
    "Ở cùng độ sâu trong cùng một chất lỏng, áp suất có phụ thuộc trực tiếp vào hình dạng bình chứa không?",
    "Không",
    [
      "Có, luôn tỉ lệ với chiều rộng bình",
      "Có, luôn tỉ lệ với thể tích bình",
      "Chỉ phụ thuộc màu của bình",
    ],
    "Áp suất thủy tĩnh p = ρgh không phụ thuộc trực tiếp vào hình dạng bình.",
    "hard",
  );

  addQuestion(
    "liquid-bottom",
    "pressure-liquid",
    "Trong một bình nước đứng yên, điểm nào thường có áp suất do nước lớn nhất?",
    "Điểm ở sâu nhất",
    [
      "Điểm sát mặt nước nhất",
      "Mọi điểm luôn có áp suất bằng 0",
      "Điểm cao nhất",
    ],
    "Áp suất chất lỏng tăng theo độ sâu.",
    "easy",
  );

  /* =====================================================
     8. PASCAL - THỦY LỰC CƠ BẢN
  ===================================================== */

  addQuestion(
    "pascal",
    "pressure-pascal-law",
    "Máy ép thủy lực hoạt động dựa chủ yếu trên nguyên lý nào?",
    "Định luật Pascal",
    [
      "Định luật phản xạ ánh sáng",
      "Định luật Hooke",
      "Hiện tượng cộng hưởng âm",
    ],
    "Máy ép thủy lực hoạt động dựa trên sự truyền áp suất trong chất lỏng kín.",
    "medium",
  );

  addQuestion(
    "pascal-transmission",
    "pressure-pascal-law",
    "Theo định luật Pascal, độ tăng áp suất tác dụng lên chất lỏng chứa kín được truyền như thế nào?",
    "Nguyên vẹn theo mọi hướng",
    [
      "Chỉ truyền xuống dưới",
      "Chỉ truyền lên trên",
      "Không truyền trong chất lỏng",
    ],
    "Theo định luật Pascal, độ tăng áp suất tác dụng lên chất lỏng kín được truyền nguyên vẹn đến mọi điểm của chất lỏng và thành bình.",
    "medium",
  );

  addQuestion(
    "hydraulic-lift",
    "pressure-pascal-law",
    "Thiết bị nào là ứng dụng điển hình của định luật Pascal?",
    "Kích thủy lực",
    [
      "Gương phẳng",
      "Con lắc đơn",
      "Nhiệt kế thủy ngân",
    ],
    "Kích thủy lực sử dụng sự truyền áp suất trong chất lỏng kín.",
    "medium",
  );

  addQuestion(
    "hydraulic-brake",
    "pressure-pascal-law",
    "Hệ thống phanh thủy lực trên phương tiện hoạt động dựa chủ yếu vào nguyên lý nào?",
    "Định luật Pascal",
    [
      "Định luật phản xạ",
      "Định luật Hooke",
      "Hiện tượng giao thoa ánh sáng",
    ],
    "Phanh thủy lực truyền độ tăng áp suất qua chất lỏng theo định luật Pascal.",
    "medium",
  );

  /* =====================================================
     9. ARCHIMEDES CƠ BẢN
  ===================================================== */

  addQuestion(
    "archimedes",
    "pressure-archimedes",
    "Lực đẩy Archimedes tác dụng lên vật nhúng trong chất lỏng có hướng chủ yếu nào?",
    "Từ dưới lên",
    [
      "Từ trên xuống",
      "Luôn nằm ngang",
      "Cùng hướng chuyển động của vật",
    ],
    "Do áp suất chất lỏng tăng theo độ sâu nên hợp lực do áp suất tác dụng lên vật có hướng từ dưới lên.",
    "easy",
  );

  addQuestion(
    "archimedes-cause",
    "pressure-archimedes",
    "Lực đẩy Archimedes xuất hiện chủ yếu do nguyên nhân nào?",
    "Áp suất chất lỏng ở phía dưới vật lớn hơn phía trên",
    [
      "Áp suất phía trên luôn lớn hơn phía dưới",
      "Vật không chịu áp suất chất lỏng",
      "Chất lỏng không có trọng lượng",
    ],
    "Phần dưới của vật nằm sâu hơn nên chịu áp suất lớn hơn, tạo hợp lực hướng lên.",
    "hard",
  );

  addQuestion(
    "archimedes-volume",
    "pressure-archimedes",
    "Lực đẩy Archimedes bằng trọng lượng của phần nào?",
    "Phần chất lỏng bị vật chiếm chỗ",
    [
      "Toàn bộ bình chứa",
      "Không khí bên ngoài bình",
      "Bản thân vật trong mọi trường hợp",
    ],
    "Theo nguyên lý Archimedes, lực đẩy bằng trọng lượng lượng chất lỏng bị vật chiếm chỗ.",
    "medium",
  );

  addQuestion(
    "archimedes-formula",
    "pressure-archimedes",
    "Công thức F_A = ρgV mô tả đại lượng nào?",
    "Lực đẩy Archimedes",
    [
      "Công suất điện",
      "Nhiệt lượng",
      "Điện trở",
    ],
    "F_A = ρgV là công thức tính lực đẩy Archimedes, với V là thể tích chất lỏng bị vật chiếm chỗ.",
    "medium",
  );

  addQuestion(
    "floating",
    "pressure-archimedes",
    "Một vật nổi cân bằng trên mặt chất lỏng. So sánh lực đẩy Archimedes với trọng lượng của vật.",
    "Hai lực có độ lớn bằng nhau",
    [
      "Lực đẩy luôn bằng 0",
      "Trọng lượng luôn lớn gấp đôi",
      "Lực đẩy luôn nhỏ hơn trọng lượng",
    ],
    "Khi vật nổi cân bằng, hợp lực bằng 0 nên F_A = P.",
    "hard",
  );

  return questions;
}
/* =========================================================
   ÁP SUẤT - BLOCK 2
   GENERATOR p = F / S
   Sinh câu hỏi tính áp suất, áp lực, diện tích và tỉ lệ
========================================================= */

function generatePressureQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  function addPressureQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel?: "easy" | "medium" | "hard",
  ) {
    questions.push(
      createQuestion({
        id,
        topic: "pressure",
        questionType,
        difficulty:
          difficultyLevel ??
          difficulty(index++),
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. TÍNH ÁP SUẤT
     p = F / S
  ===================================================== */

  const pressureForceValues = [
    100,
    200,
    300,
    400,
    500,
    600,
    800,
    1000,
    1200,
    1500,
  ];

  const pressureAreaValues = [
    0.01,
    0.02,
    0.04,
    0.05,
    0.1,
  ];

  for (const force of pressureForceValues) {
    for (const area of pressureAreaValues) {
      const pressure = force / area;

      addPressureQuestion(
        `physics-pressure-calc-${force}-${area}`,
        "pressure-calculation",
        `Một lực ép ${force} N tác dụng vuông góc lên diện tích ` +
          `${area} m². Áp suất tác dụng lên bề mặt bằng bao nhiêu?`,
        `${pressure} Pa`,
        [
          `${force * area} Pa`,
          `${pressure * 2} Pa`,
          `${pressure / 2} Pa`,
        ],
        `Áp dụng p = F/S = ${force}/${area} = ${pressure} Pa.`,
        "easy",
      );
    }
  }

  /* =====================================================
     2. TÍNH ÁP LỰC
     F = pS
  ===================================================== */

  const pressureValuesForForce = [
    1000,
    2000,
    4000,
    5000,
    8000,
    10000,
    12000,
    15000,
    20000,
    25000,
  ];

  const areaValuesForForce = [
    0.01,
    0.02,
    0.04,
    0.05,
    0.1,
  ];

  for (const pressure of pressureValuesForForce) {
    for (const area of areaValuesForForce) {
      const force = pressure * area;

      addPressureQuestion(
        `physics-pressure-force-${pressure}-${area}`,
        "pressure-find-force",
        `Một bề mặt chịu áp suất ${pressure} Pa trên diện tích ` +
          `${area} m². Áp lực tác dụng lên bề mặt bằng bao nhiêu?`,
        `${force} N`,
        [
          `${pressure / area} N`,
          `${force * 2} N`,
          `${force / 2} N`,
        ],
        `Từ p = F/S suy ra F = pS = ` +
          `${pressure} × ${area} = ${force} N.`,
        "easy",
      );
    }
  }

  /* =====================================================
     3. TÍNH DIỆN TÍCH
     S = F / p
  ===================================================== */

  const areaQuestionData = [
    [100, 10000],
    [200, 10000],
    [300, 10000],
    [400, 10000],
    [500, 10000],

    [100, 5000],
    [200, 5000],
    [300, 5000],
    [400, 5000],
    [500, 5000],

    [200, 2000],
    [400, 2000],
    [600, 2000],
    [800, 2000],
    [1000, 2000],

    [500, 25000],
    [1000, 25000],
    [1500, 25000],
    [2000, 25000],
    [2500, 25000],
  ];

  for (const [force, pressure] of areaQuestionData) {
    const area = force / pressure;

    addPressureQuestion(
      `physics-pressure-area-${force}-${pressure}`,
      "pressure-find-area",
      `Một vật tạo áp lực ${force} N và gây áp suất ` +
        `${pressure} Pa. Diện tích mặt bị ép bằng bao nhiêu?`,
      `${area} m²`,
      [
        `${area * 2} m²`,
        `${area / 2} m²`,
        `${pressure / force} m²`,
      ],
      `Từ p = F/S suy ra S = F/p = ` +
        `${force}/${pressure} = ${area} m².`,
      "medium",
    );
  }

  /* =====================================================
     4. DIỆN TÍCH cm² -> m²
  ===================================================== */

  const cm2Data = [
    [100, 100],
    [200, 100],
    [300, 100],

    [200, 200],
    [400, 200],
    [600, 200],

    [250, 250],
    [500, 250],
    [750, 250],

    [400, 400],
    [800, 400],
    [1200, 400],

    [500, 500],
    [1000, 500],
    [1500, 500],
  ];

  for (const [force, areaCm2] of cm2Data) {
    const areaM2 = areaCm2 / 10000;
    const pressure = force / areaM2;

    addPressureQuestion(
      `physics-pressure-cm2-${force}-${areaCm2}`,
      "pressure-unit-conversion",
      `Một vật tác dụng áp lực ${force} N lên diện tích ` +
        `${areaCm2} cm². Áp suất của vật lên mặt đỡ là bao nhiêu?`,
      `${pressure} Pa`,
      [
        `${force / areaCm2} Pa`,
        `${pressure / 10} Pa`,
        `${pressure * 10} Pa`,
      ],
      `${areaCm2} cm² = ${areaM2} m². ` +
        `p = F/S = ${force}/${areaM2} = ${pressure} Pa.`,
      "medium",
    );
  }

  /* =====================================================
     5. HÌNH CHỮ NHẬT
     Tự tính diện tích rồi tính áp suất
  ===================================================== */

  const rectangleData = [
    [200, 20, 10],
    [300, 30, 10],
    [400, 20, 20],
    [500, 25, 20],
    [600, 30, 20],
    [800, 40, 20],
    [900, 30, 30],
    [1000, 50, 20],
    [1200, 40, 30],
    [1500, 50, 30],
  ];

  for (const [force, lengthCm, widthCm] of rectangleData) {
    const areaCm2 =
      lengthCm * widthCm;

    const areaM2 =
      areaCm2 / 10000;

    const pressure =
      force / areaM2;

    addPressureQuestion(
      `physics-pressure-rectangle-${force}-${lengthCm}-${widthCm}`,
      "pressure-multi-step",
      `Một vật có mặt tiếp xúc hình chữ nhật kích thước ` +
        `${lengthCm} cm × ${widthCm} cm, tác dụng áp lực ` +
        `${force} N lên sàn. Áp suất của vật lên sàn là bao nhiêu?`,
      `${pressure} Pa`,
      [
        `${pressure * 2} Pa`,
        `${pressure / 2} Pa`,
        `${force / areaCm2} Pa`,
      ],
      `Diện tích = ${lengthCm} × ${widthCm} = ${areaCm2} cm² ` +
        `= ${areaM2} m². ` +
        `p = ${force}/${areaM2} = ${pressure} Pa.`,
      "medium",
    );
  }

  /* =====================================================
     6. KHỐI LƯỢNG -> TRỌNG LƯỢNG -> ÁP SUẤT
     Lấy g = 10 N/kg
  ===================================================== */

  const massPressureData = [
    [10, 0.02],
    [20, 0.02],
    [30, 0.02],
    [40, 0.02],
    [50, 0.02],

    [20, 0.04],
    [40, 0.04],
    [60, 0.04],
    [80, 0.04],
    [100, 0.04],

    [25, 0.05],
    [50, 0.05],
    [75, 0.05],
    [100, 0.05],
    [125, 0.05],
  ];

  for (const [mass, area] of massPressureData) {
    const force =
      mass * 10;

    const pressure =
      force / area;

    addPressureQuestion(
      `physics-pressure-mass-${mass}-${area}`,
      "pressure-mass-calculation",
      `Một vật khối lượng ${mass} kg đặt trên mặt sàn với diện tích ` +
        `tiếp xúc ${area} m². Lấy g = 10 N/kg. ` +
        `Áp suất của vật lên sàn bằng bao nhiêu?`,
      `${pressure} Pa`,
      [
        `${mass / area} Pa`,
        `${pressure * 2} Pa`,
        `${pressure / 2} Pa`,
      ],
      `Áp lực F = mg = ${mass} × 10 = ${force} N. ` +
        `p = F/S = ${force}/${area} = ${pressure} Pa.`,
      "medium",
    );
  }

  /* =====================================================
     7. NGƯỜI ĐỨNG BẰNG HAI CHÂN
  ===================================================== */

  const humanPressureData = [
    [40, 150],
    [45, 150],
    [50, 200],
    [55, 200],
    [60, 200],
    [65, 250],
    [70, 250],
    [75, 250],
    [80, 300],
    [90, 300],
  ];

  for (const [mass, oneFootAreaCm2] of humanPressureData) {
    const force =
      mass * 10;

    const totalAreaCm2 =
      oneFootAreaCm2 * 2;

    const totalAreaM2 =
      totalAreaCm2 / 10000;

    const pressure =
      force / totalAreaM2;

    addPressureQuestion(
      `physics-pressure-human-two-feet-${mass}-${oneFootAreaCm2}`,
      "pressure-human",
      `Một người khối lượng ${mass} kg đứng bằng hai chân. ` +
        `Diện tích tiếp xúc của mỗi bàn chân là ${oneFootAreaCm2} cm². ` +
        `Lấy g = 10 N/kg. Áp suất người đó tác dụng lên sàn là bao nhiêu?`,
      `${pressure} Pa`,
      [
        `${pressure * 2} Pa`,
        `${pressure / 2} Pa`,
        `${force / oneFootAreaCm2} Pa`,
      ],
      `Trọng lượng = ${mass} × 10 = ${force} N. ` +
        `Tổng diện tích hai chân = ${totalAreaCm2} cm² = ` +
        `${totalAreaM2} m². ` +
        `p = ${force}/${totalAreaM2} = ${pressure} Pa.`,
      "medium",
    );
  }

  /* =====================================================
     8. ĐỨNG MỘT CHÂN
  ===================================================== */

  for (const [mass, oneFootAreaCm2] of humanPressureData) {
    const force =
      mass * 10;

    const areaM2 =
      oneFootAreaCm2 / 10000;

    const pressure =
      force / areaM2;

    addPressureQuestion(
      `physics-pressure-human-one-foot-${mass}-${oneFootAreaCm2}`,
      "pressure-human",
      `Một người khối lượng ${mass} kg đứng bằng một chân. ` +
        `Diện tích tiếp xúc của bàn chân là ${oneFootAreaCm2} cm². ` +
        `Lấy g = 10 N/kg. Áp suất tác dụng lên sàn là bao nhiêu?`,
      `${pressure} Pa`,
      [
        `${pressure / 2} Pa`,
        `${pressure * 2} Pa`,
        `${force / oneFootAreaCm2} Pa`,
      ],
      `${oneFootAreaCm2} cm² = ${areaM2} m². ` +
        `F = mg = ${mass} × 10 = ${force} N. ` +
        `p = ${force}/${areaM2} = ${pressure} Pa.`,
      "medium",
    );
  }

  /* =====================================================
     9. SO SÁNH ĐỨNG 1 CHÂN / 2 CHÂN
  ===================================================== */

  const comparisonMasses = [
    40,
    50,
    60,
    70,
    80,
    90,
    100,
  ];

  for (const mass of comparisonMasses) {
    addPressureQuestion(
      `physics-pressure-human-ratio-${mass}`,
      "pressure-ratio",
      `Một người khối lượng ${mass} kg đang đứng đều trên hai chân. ` +
        `Sau đó người này co một chân lên và chỉ đứng bằng một chân. ` +
        `Giả sử diện tích hai bàn chân bằng nhau. Áp suất lên sàn thay đổi thế nào?`,
      "Tăng gấp 2 lần",
      [
        "Giảm còn một nửa",
        "Không đổi",
        "Tăng gấp 4 lần",
      ],
      `Áp lực không đổi nhưng diện tích tiếp xúc giảm còn một nửa, ` +
        `nên theo p = F/S, áp suất tăng gấp 2 lần.`,
      "medium",
    );
  }

  /* =====================================================
     10. THAY ĐỔI ÁP LỰC
  ===================================================== */

  const forceRatios = [
    2,
    3,
    4,
    5,
  ];

  for (const ratio of forceRatios) {
    addPressureQuestion(
      `physics-pressure-force-ratio-${ratio}`,
      "pressure-ratio",
      `Diện tích mặt bị ép không đổi. Nếu áp lực tăng gấp ` +
        `${ratio} lần thì áp suất thay đổi thế nào?`,
      `Tăng gấp ${ratio} lần`,
      [
        `Giảm ${ratio} lần`,
        "Không đổi",
        `Tăng gấp ${ratio * ratio} lần`,
      ],
      `Theo p = F/S, khi S không đổi thì p tỉ lệ thuận với F. ` +
        `F tăng ${ratio} lần nên p tăng ${ratio} lần.`,
      "easy",
    );
  }

  /* =====================================================
     11. THAY ĐỔI DIỆN TÍCH
  ===================================================== */

  const areaRatios = [
    2,
    3,
    4,
    5,
  ];

  for (const ratio of areaRatios) {
    addPressureQuestion(
      `physics-pressure-area-ratio-${ratio}`,
      "pressure-ratio",
      `Áp lực không đổi. Nếu diện tích mặt bị ép tăng gấp ` +
        `${ratio} lần thì áp suất thay đổi thế nào?`,
      `Giảm còn 1/${ratio}`,
      [
        `Tăng gấp ${ratio} lần`,
        "Không đổi",
        `Tăng gấp ${ratio * ratio} lần`,
      ],
      `p = F/S. Khi F không đổi và S tăng ${ratio} lần, ` +
        `áp suất giảm còn 1/${ratio}.`,
      "medium",
    );
  }

  /* =====================================================
     12. DIỆN TÍCH GIẢM
  ===================================================== */

  for (const ratio of areaRatios) {
    addPressureQuestion(
      `physics-pressure-area-decrease-ratio-${ratio}`,
      "pressure-ratio",
      `Áp lực không đổi. Nếu diện tích mặt bị ép giảm còn ` +
        `1/${ratio} ban đầu thì áp suất thay đổi thế nào?`,
      `Tăng gấp ${ratio} lần`,
      [
        `Giảm còn 1/${ratio}`,
        "Không đổi",
        `Tăng gấp ${ratio * ratio} lần`,
      ],
      `Do p = F/S, diện tích giảm còn 1/${ratio} thì ` +
        `áp suất tăng ${ratio} lần.`,
      "medium",
    );
  }

  /* =====================================================
     13. CẢ F VÀ S CÙNG THAY ĐỔI
  ===================================================== */

  const ratioCases = [
    {
      f: 2,
      s: 2,
      result: "Không đổi",
      factor: 1,
    },
    {
      f: 4,
      s: 2,
      result: "Tăng gấp 2 lần",
      factor: 2,
    },
    {
      f: 6,
      s: 2,
      result: "Tăng gấp 3 lần",
      factor: 3,
    },
    {
      f: 3,
      s: 3,
      result: "Không đổi",
      factor: 1,
    },
    {
      f: 2,
      s: 4,
      result: "Giảm còn một nửa",
      factor: 0.5,
    },
    {
      f: 3,
      s: 6,
      result: "Giảm còn một nửa",
      factor: 0.5,
    },
  ];

  ratioCases.forEach(
    (item, ratioIndex) => {
      addPressureQuestion(
        `physics-pressure-combined-ratio-${ratioIndex}`,
        "pressure-ratio-hard",
        `Áp lực tăng gấp ${item.f} lần, đồng thời diện tích ` +
          `mặt bị ép tăng gấp ${item.s} lần. ` +
          `Áp suất thay đổi thế nào?`,
        item.result,
        [
          `Tăng gấp ${item.f * item.s} lần`,
          `Giảm còn 1/${item.f * item.s}`,
          item.factor === 1
            ? "Tăng gấp 2 lần"
            : "Không đổi",
        ],
        `p'/p = (F'/F)/(S'/S) = ${item.f}/${item.s} = ` +
          `${item.factor}.`,
        "hard",
      );
    },
  );

  return questions;
}

/* =========================================================
   ÁP SUẤT - BLOCK 3
   ÁP SUẤT CHẤT LỎNG: p = ρgh
========================================================= */

function generateLiquidPressureAdvancedQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  function addQuestion(
  id: string,
  questionType: string,
  question: string,
  correctAnswer: string | number,
  distractors: Array<string | number>,
  explanation: string,
  difficultyLevel:
    | "easy"
    | "medium"
    | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        /*
        * Prefix riêng cho BLOCK 3.
        *
        * Ví dụ:
        * physics-liquid-water-1
        *
        * sẽ trở thành:
        * physics-pressure-b3-physics-liquid-water-1
        *
        * => không thể đụng ID với các generator cũ.
        */
        id: `physics-pressure-b3-${id}`,

        topic: "pressure",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );

    index++;
  }

  /* =====================================================
     1. ÁP SUẤT TRONG NƯỚC
     ρ = 1000 kg/m³
     g = 10 N/kg
  ===================================================== */

  const waterDepths = [
    0.5,
    1,
    1.5,
    2,
    2.5,
    3,
    4,
    5,
    6,
    8,
    10,
    12,
  ];

  for (const depth of waterDepths) {
    const rho = 1000;
    const g = 10;

    const pressure =
      rho * g * depth;

    addQuestion(
      `physics-liquid-water-${depth}`,
      "liquid-pressure-calculation",

      `Một điểm nằm ở độ sâu ${depth} m trong nước. ` +
        `Biết khối lượng riêng của nước là 1000 kg/m³, ` +
        `lấy g = 10 N/kg. Áp suất do nước gây ra tại điểm đó là bao nhiêu?`,

      `${pressure} Pa`,

      [
        `${rho * depth} Pa`,
        `${g * depth} Pa`,
        `${pressure * 2} Pa`,
      ],

      `Áp suất chất lỏng p = ρgh = ` +
        `1000 × 10 × ${depth} = ${pressure} Pa.`,

      "easy",
    );
  }

  /* =====================================================
     2. ĐỘ SÂU DẠNG cm
     Phải đổi cm -> m
  ===================================================== */

  const depthCmValues = [
    20,
    30,
    40,
    50,
    60,
    80,
    100,
    120,
    150,
    200,
    250,
    300,
  ];

  for (const depthCm of depthCmValues) {
    const depthM =
      depthCm / 100;

    const pressure =
      1000 * 10 * depthM;

    addQuestion(
      `physics-liquid-water-cm-${depthCm}`,
      "liquid-pressure-unit-conversion",

      `Một điểm nằm cách mặt nước ${depthCm} cm. ` +
        `Biết ρ = 1000 kg/m³ và g = 10 N/kg. ` +
        `Áp suất do nước gây ra tại điểm đó bằng bao nhiêu?`,

      `${pressure} Pa`,

      [
        `${1000 * 10 * depthCm} Pa`,
        `${pressure / 10} Pa`,
        `${pressure * 10} Pa`,
      ],

      `${depthCm} cm = ${depthM} m. ` +
        `p = ρgh = 1000 × 10 × ${depthM} = ${pressure} Pa.`,

      "medium",
    );
  }

  /* =====================================================
     3. CÁC CHẤT LỎNG KHÁC NHAU
  ===================================================== */

  const liquids = [
    {
      key: "water",
      name: "nước",
      density: 1000,
    },
    {
      key: "oil",
      name: "dầu",
      density: 800,
    },
    {
      key: "alcohol",
      name: "rượu",
      density: 790,
    },
    {
      key: "seawater",
      name: "nước biển",
      density: 1030,
    },
    {
      key: "mercury",
      name: "thủy ngân",
      density: 13600,
    },
  ];

  const liquidDepths = [
    1,
    2,
    3,
    4,
    5,
  ];

  for (const liquid of liquids) {
    for (const depth of liquidDepths) {
      const pressure =
        liquid.density *
        10 *
        depth;

        addQuestion(
          `physics-liquid-density-calc-${liquid.key}-${depth}`,
          "liquid-pressure-density",

        `Một điểm nằm ở độ sâu ${depth} m trong ${liquid.name}. ` +
          `Khối lượng riêng của ${liquid.name} là ` +
          `${liquid.density} kg/m³. Lấy g = 10 N/kg. ` +
          `Áp suất do chất lỏng gây ra bằng bao nhiêu?`,

        `${pressure} Pa`,

        [
          `${liquid.density * depth} Pa`,
          `${pressure / 10} Pa`,
          `${pressure * 2} Pa`,
        ],

        `p = ρgh = ${liquid.density} × 10 × ${depth} ` +
          `= ${pressure} Pa.`,

        depth <= 2
          ? "easy"
          : "medium",
      );
    }
  }

  /* =====================================================
     4. TÌM ĐỘ SÂU
     h = p / (ρg)
  ===================================================== */

  const findDepthValues = [
    5000,
    10000,
    15000,
    20000,
    25000,
    30000,
    40000,
    50000,
    60000,
    80000,
    100000,
  ];

  for (const pressure of findDepthValues) {
    const depth =
      pressure / (1000 * 10);

    addQuestion(
      `physics-liquid-find-depth-${pressure}`,
      "liquid-pressure-find-depth",

      `Trong nước, áp suất do chất lỏng gây ra tại một điểm là ` +
        `${pressure} Pa. Biết ρ = 1000 kg/m³ và g = 10 N/kg. ` +
        `Điểm đó nằm ở độ sâu bao nhiêu?`,

      `${depth} m`,

      [
        `${depth * 2} m`,
        `${depth / 2} m`,
        `${pressure / 1000} m`,
      ],

      `Từ p = ρgh suy ra h = p/(ρg) = ` +
        `${pressure}/(1000 × 10) = ${depth} m.`,

      "medium",
    );
  }

  /* =====================================================
     5. TÌM KHỐI LƯỢNG RIÊNG
     ρ = p / (gh)
  ===================================================== */

  const densityCases = [
    [800, 2],
    [900, 2],
    [1000, 2],
    [1200, 2],
    [800, 3],
    [900, 3],
    [1000, 3],
    [1200, 3],
    [800, 5],
    [900, 5],
    [1000, 5],
    [1200, 5],
  ];

  for (const [density, depth] of densityCases) {
    const pressure =
      density * 10 * depth;

    addQuestion(
      `physics-liquid-find-density-${density}-${depth}`,
      "liquid-pressure-find-density",

      `Một chất lỏng gây áp suất ${pressure} Pa tại độ sâu ` +
        `${depth} m. Lấy g = 10 N/kg. ` +
        `Khối lượng riêng của chất lỏng là bao nhiêu?`,

      `${density} kg/m³`,

      [
        `${density * 10} kg/m³`,
        `${density / 2} kg/m³`,
        `${density * 2} kg/m³`,
      ],

      `ρ = p/(gh) = ${pressure}/(10 × ${depth}) ` +
        `= ${density} kg/m³.`,

      "medium",
    );
  }

  /* =====================================================
     6. SO SÁNH ĐỘ SÂU
  ===================================================== */

  const depthRatios = [
    2,
    3,
    4,
    5,
  ];

  for (const ratio of depthRatios) {
    addQuestion(
      `physics-liquid-depth-ratio-${ratio}`,
      "liquid-pressure-ratio",

      `Trong cùng một chất lỏng, nếu độ sâu tăng gấp ` +
        `${ratio} lần thì áp suất do chất lỏng gây ra thay đổi thế nào?`,

      `Tăng gấp ${ratio} lần`,

      [
        `Giảm ${ratio} lần`,
        "Không đổi",
        `Tăng gấp ${ratio * ratio} lần`,
      ],

      `Vì p = ρgh nên khi ρ và g không đổi, ` +
        `áp suất tỉ lệ thuận với độ sâu h.`,

      "easy",
    );
  }

  /* =====================================================
     7. SO SÁNH KHỐI LƯỢNG RIÊNG
  ===================================================== */

  const densityRatios = [
    2,
    3,
    4,
  ];

  for (const ratio of densityRatios) {
    addQuestion(
      `physics-liquid-density-ratio-${ratio}`,
      "liquid-pressure-ratio",

      `Hai chất lỏng có cùng độ sâu. Nếu khối lượng riêng của ` +
        `chất lỏng thứ hai lớn gấp ${ratio} lần chất lỏng thứ nhất, ` +
        `áp suất do chất lỏng thứ hai gây ra bằng bao nhiêu lần?`,

      `Gấp ${ratio} lần`,

      [
        `Bằng 1/${ratio}`,
        "Bằng nhau",
        `Gấp ${ratio * ratio} lần`,
      ],

      `p = ρgh. Khi h và g như nhau, áp suất tỉ lệ thuận ` +
        `với khối lượng riêng ρ.`,

      "medium",
    );
  }

  /* =====================================================
     8. HAI ĐIỂM TRONG CÙNG CHẤT LỎNG
  ===================================================== */

  const pointPairs = [
    [1, 2],
    [1, 3],
    [1, 4],
    [2, 3],
    [2, 4],
    [2, 5],
    [3, 4],
    [3, 5],
    [4, 5],
  ];

  for (const [h1, h2] of pointPairs) {
    const p1 =
      1000 * 10 * h1;

    const p2 =
      1000 * 10 * h2;

    addQuestion(
      `physics-liquid-two-points-${h1}-${h2}`,
      "liquid-pressure-comparison",

      `Hai điểm A và B nằm trong nước ở độ sâu lần lượt ` +
        `${h1} m và ${h2} m. ` +
        `Áp suất do nước gây ra tại điểm nào lớn hơn?`,

      "Điểm B",

      [
        "Điểm A",
        "Hai điểm bằng nhau",
        "Không thể xác định",
      ],

      `B nằm sâu hơn A. Vì áp suất chất lỏng tăng theo độ sâu ` +
        `(pA = ${p1} Pa, pB = ${p2} Pa), nên áp suất tại B lớn hơn.`,

      "easy",
    );
  }

  /* =====================================================
     9. ĐỘ CHÊNH LỆCH ÁP SUẤT
     Δp = ρgΔh
  ===================================================== */

  const deltaDepthValues = [
    0.5,
    1,
    1.5,
    2,
    2.5,
    3,
    4,
    5,
  ];

  for (const deltaH of deltaDepthValues) {
    const deltaP =
      1000 * 10 * deltaH;

    addQuestion(
      `physics-liquid-pressure-difference-${deltaH}`,
      "liquid-pressure-difference",

      `Hai điểm trong nước có độ chênh lệch độ sâu là ` +
        `${deltaH} m. Lấy ρ = 1000 kg/m³ và g = 10 N/kg. ` +
        `Độ chênh lệch áp suất giữa hai điểm là bao nhiêu?`,

      `${deltaP} Pa`,

      [
        `${deltaP / 2} Pa`,
        `${deltaP * 2} Pa`,
        `${1000 * deltaH} Pa`,
      ],

      `Δp = ρgΔh = 1000 × 10 × ${deltaH} ` +
        `= ${deltaP} Pa.`,

      "medium",
    );
  }

  /* =====================================================
     10. ĐÁY BỂ NƯỚC
  ===================================================== */

  const tankDepths = [
    0.5,
    1,
    1.5,
    2,
    2.5,
    3,
    3.5,
    4,
    5,
    6,
  ];

  for (const depth of tankDepths) {
    const pressure =
      1000 * 10 * depth;

    addQuestion(
      `physics-liquid-tank-bottom-${depth}`,
      "liquid-pressure-tank",

      `Một bể chứa nước có độ sâu ${depth} m. ` +
        `Bỏ qua áp suất khí quyển. Biết ρ = 1000 kg/m³, ` +
        `g = 10 N/kg. Áp suất của nước tại đáy bể là bao nhiêu?`,

      `${pressure} Pa`,

      [
        `${pressure / 2} Pa`,
        `${pressure * 2} Pa`,
        `${1000 * depth} Pa`,
      ],

      `p = ρgh = 1000 × 10 × ${depth} = ${pressure} Pa.`,

      "easy",
    );
  }

  /* =====================================================
     11. ÁP SUẤT TOÀN PHẦN
     p_total = p_atm + ρgh
  ===================================================== */

  const atmosphericPressure =
    100000;

  const totalPressureDepths = [
    1,
    2,
    3,
    4,
    5,
    6,
    8,
    10,
  ];

  for (const depth of totalPressureDepths) {
    const liquidPressure =
      1000 * 10 * depth;

    const totalPressure =
      atmosphericPressure +
      liquidPressure;

    addQuestion(
      `physics-liquid-total-pressure-${depth}`,
      "liquid-total-pressure",

      `Một điểm nằm ở độ sâu ${depth} m dưới mặt nước. ` +
        `Áp suất khí quyển là 100000 Pa, ` +
        `ρ nước = 1000 kg/m³ và g = 10 N/kg. ` +
        `Áp suất toàn phần tại điểm đó là bao nhiêu?`,

      `${totalPressure} Pa`,

      [
        `${liquidPressure} Pa`,
        `${atmosphericPressure - liquidPressure} Pa`,
        `${totalPressure + liquidPressure} Pa`,
      ],

      `Áp suất do nước: p = ρgh = ${liquidPressure} Pa. ` +
        `Áp suất toàn phần = 100000 + ${liquidPressure} ` +
        `= ${totalPressure} Pa.`,

      "hard",
    );
  }

  /* =====================================================
     12. THỢ LẶN
  ===================================================== */

  const diverDepths = [
    2,
    4,
    5,
    6,
    8,
    10,
    12,
    15,
    20,
  ];

  for (const depth of diverDepths) {
    const liquidPressure =
      1000 * 10 * depth;

    addQuestion(
      `physics-liquid-diver-${depth}`,
      "liquid-pressure-practical",

      `Một thợ lặn ở độ sâu ${depth} m dưới mặt nước. ` +
        `Bỏ qua áp suất khí quyển. Lấy ρ = 1000 kg/m³ ` +
        `và g = 10 N/kg. Áp suất do nước tác dụng tại độ sâu đó là bao nhiêu?`,

      `${liquidPressure} Pa`,

      [
        `${liquidPressure / 2} Pa`,
        `${liquidPressure * 2} Pa`,
        `${1000 * depth} Pa`,
      ],

      `p = ρgh = 1000 × 10 × ${depth} ` +
        `= ${liquidPressure} Pa.`,

      "medium",
    );
  }

  /* =====================================================
     13. LỖ THỦNG TRÊN BÌNH
  ===================================================== */

  const holeQuestions = [
    {
      id: "hole-lowest",
      question:
        "Một bình chứa nước có ba lỗ nhỏ ở các độ cao khác nhau. Lỗ nào có nước phun ra mạnh nhất?",
      answer:
        "Lỗ thấp nhất",
      wrong: [
        "Lỗ cao nhất",
        "Cả ba luôn giống nhau",
        "Không lỗ nào",
      ],
      explanation:
        "Lỗ càng thấp thì độ sâu dưới mặt nước càng lớn, nên áp suất nước càng lớn.",
    },

    {
      id: "hole-pressure",
      question:
        "Tại sao nước từ lỗ ở gần đáy bình thường phun xa hơn lỗ ở gần mặt nước?",
      answer:
        "Áp suất chất lỏng ở gần đáy lớn hơn",
      wrong: [
        "Nước gần đáy có khối lượng riêng lớn gấp đôi",
        "Trọng lực không tác dụng ở phía trên",
        "Nước ở đáy không có trọng lượng",
      ],
      explanation:
        "Áp suất chất lỏng tăng theo độ sâu nên nước tại lỗ thấp hơn chịu áp suất lớn hơn.",
    },

    {
      id: "dam-bottom",
      question:
        "Vì sao đập nước thường được xây dày hơn ở phía dưới?",
      answer:
        "Áp suất nước tăng theo độ sâu",
      wrong: [
        "Áp suất nước giảm theo độ sâu",
        "Nước ở đáy không tạo áp suất",
        "Không liên quan đến áp suất",
      ],
      explanation:
        "Phần dưới của đập chịu áp suất nước lớn hơn do nằm ở độ sâu lớn hơn.",
    },

    {
      id: "same-depth",
      question:
        "Trong cùng một chất lỏng đứng yên, các điểm ở cùng độ sâu có áp suất như thế nào?",
      answer:
        "Bằng nhau",
      wrong: [
        "Luôn khác nhau",
        "Điểm bên trái lớn hơn",
        "Điểm bên phải lớn hơn",
      ],
      explanation:
        "Với cùng chất lỏng và cùng độ sâu, p = ρgh cho cùng giá trị áp suất.",
    },

    {
      id: "container-shape",
      question:
        "Áp suất chất lỏng tại một điểm có phụ thuộc trực tiếp vào hình dạng của bình chứa không?",
      answer:
        "Không",
      wrong: [
        "Có, luôn tỉ lệ với chiều rộng bình",
        "Có, bình tròn luôn có áp suất lớn hơn",
        "Chỉ phụ thuộc màu của bình",
      ],
      explanation:
        "Áp suất thủy tĩnh phụ thuộc vào khối lượng riêng, gia tốc trọng trường và độ sâu, không phụ thuộc trực tiếp vào hình dạng bình.",
    },
  ];

  for (const item of holeQuestions) {
    addQuestion(
      `physics-liquid-practical-${item.id}`,
      "liquid-pressure-theory",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
      "easy",
    );
  }

  /* =====================================================
     14. SO SÁNH NƯỚC VÀ DẦU
  ===================================================== */

  const compareDepths = [
    1,
    2,
    3,
    4,
    5,
  ];

  for (const depth of compareDepths) {
    const waterPressure =
      1000 * 10 * depth;

    const oilPressure =
      800 * 10 * depth;

    addQuestion(
      `physics-liquid-water-oil-${depth}`,
      "liquid-pressure-comparison",

      `Hai điểm cùng ở độ sâu ${depth} m, một điểm trong nước ` +
        `(ρ = 1000 kg/m³), một điểm trong dầu ` +
        `(ρ = 800 kg/m³). Áp suất do chất lỏng tại điểm nào lớn hơn?`,

      "Điểm trong nước",

      [
        "Điểm trong dầu",
        "Hai điểm bằng nhau",
        "Không thể xác định",
      ],

      `Ở cùng độ sâu, chất lỏng có khối lượng riêng lớn hơn tạo ` +
        `áp suất lớn hơn. Nước: ${waterPressure} Pa; ` +
        `dầu: ${oilPressure} Pa.`,

      "medium",
    );
  }

  /* =====================================================
     15. CÙNG ÁP SUẤT - TÌM ĐỘ SÂU DẦU
  ===================================================== */

  const equivalentDepths = [
    1,
    2,
    3,
    4,
    5,
    6,
    8,
  ];

  for (const waterDepth of equivalentDepths) {
    const waterDensity = 1000;
    const oilDensity = 800;

    const oilDepth =
      (waterDensity * waterDepth) /
      oilDensity;

    addQuestion(
      `physics-liquid-equivalent-depth-${waterDepth}`,
      "liquid-pressure-equivalent",

      `Áp suất do cột nước cao ${waterDepth} m ` +
        `(ρ nước = 1000 kg/m³) bằng áp suất của cột dầu ` +
        `(ρ dầu = 800 kg/m³) cao bao nhiêu?`,

      `${oilDepth} m`,

      [
        `${waterDepth} m`,
        `${waterDepth * 0.8} m`,
        `${waterDepth * 2} m`,
      ],

      `Hai áp suất bằng nhau nên ` +
        `ρ_nước × h_nước = ρ_dầu × h_dầu. ` +
        `h_dầu = 1000 × ${waterDepth}/800 = ${oilDepth} m.`,

      "hard",
    );
  }

  return questions;
}

/* =========================================================
   ÁP SUẤT - BLOCK 4
   ĐỊNH LUẬT PASCAL - MÁY ÉP / KÍCH THỦY LỰC

   Công thức:
   F1 / S1 = F2 / S2
   F2 = F1 × S2 / S1
========================================================= */

function generateHydraulicPressureQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
    difficultyLevel:
      | "easy"
      | "medium"
      | "hard" = "medium",
  ) {
    questions.push(
      createQuestion({
        // Prefix riêng BLOCK 4 để tránh trùng ID
        id: `physics-pressure-b4-${id}`,
        topic: "pressure",
        questionType,
        difficulty: difficultyLevel,
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );

    index++;
  }

  /* =====================================================
     1. TÍNH LỰC PISTON LỚN
     F2 = F1 × S2 / S1
  ===================================================== */

  const force1Values = [
    50,
    100,
    150,
    200,
    250,
    300,
  ];

  const areaRatios = [
    2,
    3,
    4,
    5,
    6,
    8,
    10,
  ];

  for (const force1 of force1Values) {
    for (const ratio of areaRatios) {
      const force2 =
        force1 * ratio;

      addQuestion(
        `hydraulic-force2-${force1}-${ratio}`,
        "hydraulic-force",

        `Một máy ép thủy lực có diện tích piston lớn gấp ` +
          `${ratio} lần diện tích piston nhỏ. ` +
          `Tác dụng lực ${force1} N lên piston nhỏ. ` +
          `Bỏ qua hao phí. Lực tác dụng lên piston lớn là bao nhiêu?`,

        `${force2} N`,

        [
          `${force1 / ratio} N`,
          `${force2 * 2} N`,
          `${force1 + ratio} N`,
        ],

        `Theo định luật Pascal: F1/S1 = F2/S2. ` +
          `Vì S2/S1 = ${ratio} nên ` +
          `F2 = ${force1} × ${ratio} = ${force2} N.`,

        "easy",
      );
    }
  }

  /* =====================================================
     2. TÍNH LỰC VỚI S1 VÀ S2 CỤ THỂ
  ===================================================== */

  const hydraulicData = [
    [50, 5, 20],
    [100, 5, 20],
    [150, 5, 20],

    [50, 10, 50],
    [100, 10, 50],
    [200, 10, 50],

    [100, 20, 100],
    [200, 20, 100],
    [300, 20, 100],

    [100, 25, 100],
    [200, 25, 100],
    [300, 25, 100],

    [100, 20, 200],
    [200, 20, 200],
    [300, 20, 200],
  ];

  for (
    const [
      force1,
      area1,
      area2,
    ] of hydraulicData
  ) {
    const force2 =
      (force1 * area2) /
      area1;

    addQuestion(
      `hydraulic-areas-${force1}-${area1}-${area2}`,
      "hydraulic-force-calculation",

      `Piston nhỏ của một máy thủy lực có diện tích ` +
        `${area1} cm², piston lớn có diện tích ${area2} cm². ` +
        `Tác dụng lực ${force1} N lên piston nhỏ. ` +
        `Bỏ qua hao phí. Lực do piston lớn tạo ra là bao nhiêu?`,

      `${force2} N`,

      [
        `${force1} N`,
        `${force1 * area1 / area2} N`,
        `${force2 * 2} N`,
      ],

      `F1/S1 = F2/S2 nên ` +
        `F2 = F1 × S2/S1 = ` +
        `${force1} × ${area2}/${area1} = ${force2} N.`,

      "medium",
    );
  }

  /* =====================================================
     3. TÌM LỰC CẦN TÁC DỤNG LÊN PISTON NHỎ
     F1 = F2 × S1 / S2
  ===================================================== */

  const targetForceValues = [
    1000,
    2000,
    3000,
    4000,
    5000,
    6000,
  ];

  const mechanicalRatios = [
    2,
    4,
    5,
    10,
  ];

  for (
    const force2 of targetForceValues
  ) {
    for (
      const ratio of mechanicalRatios
    ) {
      const force1 =
        force2 / ratio;

      addQuestion(
        `hydraulic-find-input-${force2}-${ratio}`,
        "hydraulic-input-force",

        `Một kích thủy lực có diện tích piston lớn gấp ` +
          `${ratio} lần piston nhỏ. Muốn piston lớn tạo lực ` +
          `${force2} N thì cần tác dụng lực bao nhiêu lên piston nhỏ?`,

        `${force1} N`,

        [
          `${force2 * ratio} N`,
          `${force2} N`,
          `${force1 * 2} N`,
        ],

        `F2/F1 = S2/S1 = ${ratio}. ` +
          `Do đó F1 = ${force2}/${ratio} = ${force1} N.`,

        "medium",
      );
    }
  }

  /* =====================================================
     4. TÌM TỈ SỐ DIỆN TÍCH
  ===================================================== */

  const ratioForceData = [
    [100, 200],
    [100, 300],
    [100, 400],
    [100, 500],
    [100, 1000],

    [200, 400],
    [200, 600],
    [200, 800],
    [200, 1000],
    [200, 2000],

    [300, 600],
    [300, 900],
    [300, 1200],
    [300, 1500],
    [300, 3000],
  ];

  for (
    const [
      force1,
      force2,
    ] of ratioForceData
  ) {
    const ratio =
      force2 / force1;

    addQuestion(
      `hydraulic-area-ratio-${force1}-${force2}`,
      "hydraulic-area-ratio",

      `Một máy thủy lực tạo lực ${force2} N ở piston lớn ` +
        `khi tác dụng lực ${force1} N lên piston nhỏ. ` +
        `Bỏ qua hao phí. Diện tích piston lớn gấp bao nhiêu lần ` +
        `diện tích piston nhỏ?`,

      `${ratio} lần`,

      [
        `${ratio * 2} lần`,
        `${Math.max(
          1,
          ratio / 2,
        )} lần`,
        `${force1 + force2} lần`,
      ],

      `Theo F2/F1 = S2/S1. ` +
        `S2/S1 = ${force2}/${force1} = ${ratio}.`,

      "medium",
    );
  }

  /* =====================================================
     5. TÌM DIỆN TÍCH PISTON LỚN
  ===================================================== */

  const area2Data = [
    [100, 10, 200],
    [100, 10, 300],
    [100, 10, 500],
    [100, 20, 200],
    [100, 20, 400],
    [100, 20, 500],

    [200, 10, 400],
    [200, 10, 1000],
    [200, 20, 800],
    [200, 20, 1000],

    [300, 20, 900],
    [300, 20, 1500],
  ];

  for (
    const [
      force1,
      area1,
      force2,
    ] of area2Data
  ) {
    const area2 =
      (force2 * area1) /
      force1;

    addQuestion(
      `hydraulic-find-area2-${force1}-${area1}-${force2}`,
      "hydraulic-find-area",

      `Piston nhỏ có diện tích ${area1} cm². ` +
        `Khi tác dụng lực ${force1} N lên piston nhỏ, ` +
        `piston lớn tạo lực ${force2} N. ` +
        `Diện tích piston lớn bằng bao nhiêu?`,

      `${area2} cm²`,

      [
        `${area2 * 2} cm²`,
        `${area2 / 2} cm²`,
        `${area1} cm²`,
      ],

      `F1/S1 = F2/S2 nên ` +
        `S2 = F2 × S1/F1 = ` +
        `${force2} × ${area1}/${force1} = ${area2} cm².`,

      "medium",
    );
  }

  /* =====================================================
     6. TÌM DIỆN TÍCH PISTON NHỎ
  ===================================================== */

  const area1Data = [
    [100, 500, 50],
    [100, 1000, 100],
    [200, 1000, 100],
    [200, 2000, 200],
    [300, 1500, 100],
    [300, 3000, 200],
    [400, 2000, 100],
    [400, 4000, 200],
  ];

  for (
    const [
      force1,
      force2,
      area2,
    ] of area1Data
  ) {
    const area1 =
      (force1 * area2) /
      force2;

    addQuestion(
      `hydraulic-find-area1-${force1}-${force2}-${area2}`,
      "hydraulic-find-area",

      `Một máy thủy lực có piston lớn diện tích ${area2} cm². ` +
        `Tác dụng lực ${force1} N lên piston nhỏ thì piston lớn ` +
        `tạo lực ${force2} N. Diện tích piston nhỏ là bao nhiêu?`,

      `${area1} cm²`,

      [
        `${area1 * 2} cm²`,
        `${area1 / 2} cm²`,
        `${area2} cm²`,
      ],

      `F1/S1 = F2/S2 nên ` +
        `S1 = F1 × S2/F2 = ` +
        `${force1} × ${area2}/${force2} = ${area1} cm².`,

      "hard",
    );
  }

  /* =====================================================
     7. ÁP SUẤT TRUYỀN TRONG CHẤT LỎNG
  ===================================================== */

  const pascalPressureValues = [
    1000,
    2000,
    5000,
    10000,
    20000,
    50000,
    100000,
  ];

  for (
    const pressure of pascalPressureValues
  ) {
    addQuestion(
      `pascal-transmission-${pressure}`,
      "pascal-pressure-transmission",

      `Một áp suất ${pressure} Pa được tác dụng lên chất lỏng ` +
        `chứa kín. Theo định luật Pascal, nếu bỏ qua chênh lệch độ cao, ` +
        `độ tăng áp suất truyền đến một điểm khác trong chất lỏng là bao nhiêu?`,

      `${pressure} Pa`,

      [
        `${pressure / 2} Pa`,
        `${pressure * 2} Pa`,
        "0 Pa",
      ],

      `Theo định luật Pascal, độ tăng áp suất tác dụng lên chất lỏng ` +
        `kín được truyền nguyên vẹn đến các điểm trong chất lỏng.`,

      "easy",
    );
  }

  /* =====================================================
     8. ÁP SUẤT TẠI PISTON NHỎ
     p = F / S
  ===================================================== */

  const smallPistonData = [
    [50, 5],
    [100, 5],
    [150, 5],
    [200, 5],

    [100, 10],
    [200, 10],
    [300, 10],
    [400, 10],

    [200, 20],
    [400, 20],
    [600, 20],
    [800, 20],
  ];

  for (
    const [
      force,
      areaCm2,
    ] of smallPistonData
  ) {
    const areaM2 =
      areaCm2 / 10000;

    const pressure =
      force / areaM2;

    addQuestion(
      `hydraulic-small-pressure-${force}-${areaCm2}`,
      "hydraulic-pressure-calculation",

      `Tác dụng lực ${force} N lên piston có diện tích ` +
        `${areaCm2} cm². Áp suất truyền vào chất lỏng là bao nhiêu?`,

      `${pressure} Pa`,

      [
        `${force / areaCm2} Pa`,
        `${pressure / 10} Pa`,
        `${pressure * 10} Pa`,
      ],

      `${areaCm2} cm² = ${areaM2} m². ` +
        `p = F/S = ${force}/${areaM2} = ${pressure} Pa.`,

      "medium",
    );
  }

  /* =====================================================
     9. NÂNG Ô TÔ BẰNG KÍCH THỦY LỰC
     P = mg
  ===================================================== */

  const carMasses = [
    500,
    800,
    1000,
    1200,
    1500,
    2000,
  ];

  const liftRatios = [
    5,
    10,
    20,
  ];

  for (const mass of carMasses) {
    for (const ratio of liftRatios) {
      const weight =
        mass * 10;

      const inputForce =
        weight / ratio;

      addQuestion(
        `hydraulic-car-${mass}-${ratio}`,
        "hydraulic-practical",

        `Một ô tô khối lượng ${mass} kg được nâng bằng kích thủy lực. ` +
          `Diện tích piston nâng xe lớn gấp ${ratio} lần piston nhỏ. ` +
          `Lấy g = 10 N/kg và bỏ qua hao phí. ` +
          `Lực tối thiểu cần tác dụng lên piston nhỏ là bao nhiêu?`,

        `${inputForce} N`,

        [
          `${weight} N`,
          `${inputForce * 2} N`,
          `${mass / ratio} N`,
        ],

        `Trọng lượng ô tô P = mg = ${mass} × 10 = ${weight} N. ` +
          `Do F2/F1 = ${ratio}, nên ` +
          `F1 = ${weight}/${ratio} = ${inputForce} N.`,

        "hard",
      );
    }
  }

  /* =====================================================
     10. CÂU HỎI LÝ THUYẾT PASCAL
  ===================================================== */

  const theory = [
    {
      id: "pascal-law",
      q:
        "Định luật Pascal mô tả sự truyền của đại lượng nào trong chất lỏng chứa kín?",
      a:
        "Độ tăng áp suất",
      w: [
        "Khối lượng riêng",
        "Nhiệt độ",
        "Khối lượng chất lỏng",
      ],
      e:
        "Định luật Pascal cho biết độ tăng áp suất tác dụng lên chất lỏng kín được truyền nguyên vẹn.",
    },

    {
      id: "hydraulic-main-principle",
      q:
        "Máy ép thủy lực hoạt động chủ yếu dựa trên định luật nào?",
      a:
        "Định luật Pascal",
      w: [
        "Định luật Ohm",
        "Định luật phản xạ ánh sáng",
        "Định luật Hooke",
      ],
      e:
        "Máy thủy lực sử dụng sự truyền áp suất trong chất lỏng kín theo định luật Pascal.",
    },

    {
      id: "hydraulic-large-force",
      q:
        "Vì sao piston lớn của máy thủy lực có thể tạo lực lớn hơn piston nhỏ?",
      a:
        "Vì cùng áp suất nhưng piston lớn có diện tích lớn hơn",
      w: [
        "Vì piston lớn luôn có áp suất bằng 0",
        "Vì chất lỏng mất toàn bộ áp suất",
        "Vì trọng lực không tác dụng lên piston lớn",
      ],
      e:
        "Do F = pS, cùng áp suất p thì piston có diện tích S lớn hơn tạo lực lớn hơn.",
    },

    {
      id: "hydraulic-brake",
      q:
        "Phanh thủy lực trên ô tô là ứng dụng của nguyên lý nào?",
      a:
        "Sự truyền áp suất trong chất lỏng kín",
      w: [
        "Khúc xạ ánh sáng",
        "Cộng hưởng âm",
        "Cảm ứng điện từ",
      ],
      e:
        "Lực từ bàn đạp tạo áp suất trong dầu phanh và truyền đến cơ cấu phanh.",
    },

    {
      id: "hydraulic-fluid",
      q:
        "Trong hệ thống thủy lực, chất lỏng có vai trò quan trọng nào?",
      a:
        "Truyền áp suất",
      w: [
        "Ngăn hoàn toàn mọi lực",
        "Làm áp suất luôn bằng 0",
        "Tạo ra điện tích",
      ],
      e:
        "Chất lỏng trong hệ thủy lực được sử dụng để truyền áp suất giữa các piston.",
    },

    {
      id: "hydraulic-equal-area",
      q:
        "Hai piston của hệ thủy lực có diện tích bằng nhau. Bỏ qua hao phí và chênh lệch độ cao, lực truyền từ piston thứ nhất sang piston thứ hai có độ lớn thế nào?",
      a:
        "Bằng lực tác dụng lên piston thứ nhất",
      w: [
        "Luôn gấp đôi",
        "Luôn bằng một nửa",
        "Luôn bằng 0",
      ],
      e:
        "Vì S1 = S2 và F1/S1 = F2/S2 nên F1 = F2.",
    },
  ];

  for (const item of theory) {
    addQuestion(
      `theory-${item.id}`,
      "hydraulic-theory",
      item.q,
      item.a,
      item.w,
      item.e,
      "easy",
    );
  }

  return questions;
}

/* =========================================================
   ÁP SUẤT - BLOCK 5
   LỰC ĐẨY ARCHIMEDES NÂNG CAO
   FA = ρgV
========================================================= */

function generateArchimedesAdvancedQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;
  function addQuestion(
  id: string,
  questionType: string,
  question: string,
  correctAnswer: string | number,
  distractors: Array<string | number>,
  explanation: string,
  difficultyLevel:
    | "easy"
    | "medium"
    | "hard" = "medium",
) {
  const uniqueId = index++;

  questions.push(
    createQuestion({
      id: `physics-pressure-b5-${uniqueId}-${id}`,
      topic: "pressure",
      questionType,
      difficulty: difficultyLevel,
      question,
      correctAnswer,
      distractors,
      explanation,
    }),
  );
}

  /* =====================================================
     1. TÍNH LỰC ĐẨY ARCHIMEDES TRONG NƯỚC
     FA = ρgV
     ρ nước = 1000 kg/m³
     g = 10 N/kg
  ===================================================== */

  const waterVolumes = [
    0.001,
    0.002,
    0.003,
    0.004,
    0.005,
    0.006,
    0.008,
    0.01,
    0.015,
    0.02,
    0.025,
    0.03,
    0.04,
    0.05,
  ];

  for (const volume of waterVolumes) {
    const rho = 1000;
    const g = 10;
    const force = rho * g * volume;

    addQuestion(
      `water-force-${volume}`,
      "archimedes-force-calculation",

      `Một vật chìm hoàn toàn trong nước và chiếm chỗ thể tích ` +
        `${volume} m³. Biết khối lượng riêng của nước là ` +
        `1000 kg/m³, lấy g = 10 N/kg. ` +
        `Lực đẩy Archimedes tác dụng lên vật bằng bao nhiêu?`,

      `${force} N`,

      [
        `${rho * volume} N`,
        `${force * 2} N`,
        `${force / 2} N`,
      ],

      `FA = ρgV = 1000 × 10 × ${volume} = ${force} N.`,

      "easy",
    );
  }

  /* =====================================================
     2. THỂ TÍCH dm³
     1 dm³ = 0.001 m³
  ===================================================== */

  const dm3Volumes = [
    1,
    2,
    3,
    4,
    5,
    6,
    8,
    10,
    12,
    15,
    20,
    25,
  ];

  for (const volumeDm3 of dm3Volumes) {
    const volumeM3 = volumeDm3 / 1000;
    const force = 1000 * 10 * volumeM3;

    addQuestion(
      `water-dm3-${volumeDm3}`,
      "archimedes-unit-conversion",

      `Một vật chìm hoàn toàn trong nước có thể tích ` +
        `${volumeDm3} dm³. Biết ρ nước = 1000 kg/m³, ` +
        `g = 10 N/kg. Lực đẩy Archimedes bằng bao nhiêu?`,

      `${force} N`,

      [
        `${force * 10} N`,
        `${force / 10} N`,
        `${1000 * volumeDm3} N`,
      ],

      `${volumeDm3} dm³ = ${volumeM3} m³. ` +
        `FA = ρgV = 1000 × 10 × ${volumeM3} = ${force} N.`,

      "medium",
    );
  }

  /* =====================================================
     3. THỂ TÍCH cm³
     1 cm³ = 10^-6 m³
  ===================================================== */

  const cm3Volumes = [
    100,
    200,
    300,
    400,
    500,
    600,
    800,
    1000,
    1200,
    1500,
    2000,
  ];

  for (const volumeCm3 of cm3Volumes) {
    const volumeM3 = volumeCm3 / 1_000_000;
    const force = 1000 * 10 * volumeM3;

    addQuestion(
      `water-cm3-${volumeCm3}`,
      "archimedes-unit-conversion",

      `Một vật chìm hoàn toàn trong nước có thể tích ` +
        `${volumeCm3} cm³. Lấy ρ nước = 1000 kg/m³ và ` +
        `g = 10 N/kg. Lực đẩy Archimedes bằng bao nhiêu?`,

      `${force} N`,

      [
        `${force * 10} N`,
        `${force * 100} N`,
        `${force / 10} N`,
      ],

      `${volumeCm3} cm³ = ${volumeM3} m³. ` +
        `FA = 1000 × 10 × ${volumeM3} = ${force} N.`,

      "medium",
    );
  }

  /* =====================================================
     4. CÁC CHẤT LỎNG KHÁC NHAU
  ===================================================== */

  const liquids = [
    {
      key: "water",
      name: "nước",
      density: 1000,
    },
    {
      key: "oil",
      name: "dầu",
      density: 800,
    },
    {
      key: "alcohol",
      name: "rượu",
      density: 790,
    },
    {
      key: "seawater",
      name: "nước biển",
      density: 1030,
    },
    {
      key: "mercury",
      name: "thủy ngân",
      density: 13600,
    },
  ];

  const liquidVolumes = [
    0.001,
    0.002,
    0.005,
    0.01,
    0.02,
  ];

  for (const liquid of liquids) {
    for (const volume of liquidVolumes) {
      const force =
        liquid.density * 10 * volume;

      addQuestion(
        `${liquid.key}-force-${volume}`,
        "archimedes-liquid-density",

        `Một vật chìm hoàn toàn trong ${liquid.name}, ` +
          `chiếm chỗ thể tích ${volume} m³. ` +
          `Khối lượng riêng của ${liquid.name} là ` +
          `${liquid.density} kg/m³. Lấy g = 10 N/kg. ` +
          `Lực đẩy Archimedes bằng bao nhiêu?`,

        `${force} N`,

        [
          `${liquid.density * volume} N`,
          `${force * 2} N`,
          `${force / 2} N`,
        ],

        `FA = ρgV = ${liquid.density} × 10 × ` +
          `${volume} = ${force} N.`,

        "medium",
      );
    }
  }

  /* =====================================================
     5. TÌM THỂ TÍCH CHẤT LỎNG BỊ CHIẾM CHỖ
     V = FA / (ρg)
  ===================================================== */

  const forceValues = [
    10,
    20,
    30,
    40,
    50,
    60,
    80,
    100,
    120,
    150,
    200,
  ];

  for (const force of forceValues) {
    const volume =
      force / (1000 * 10);

    addQuestion(
      `find-volume-${force}`,
      "archimedes-find-volume",

      `Một vật chìm trong nước chịu lực đẩy Archimedes ` +
        `${force} N. Biết ρ nước = 1000 kg/m³ và ` +
        `g = 10 N/kg. Thể tích nước bị vật chiếm chỗ là bao nhiêu?`,

      `${volume} m³`,

      [
        `${volume * 2} m³`,
        `${volume / 2} m³`,
        `${force / 1000} m³`,
      ],

      `Từ FA = ρgV suy ra V = FA/(ρg) = ` +
        `${force}/(1000 × 10) = ${volume} m³.`,

      "medium",
    );
  }

  /* =====================================================
     6. TÌM KHỐI LƯỢNG RIÊNG CHẤT LỎNG
     ρ = FA / (gV)
  ===================================================== */

  const densityCases = [
    [800, 0.001],
    [900, 0.001],
    [1000, 0.001],
    [1200, 0.001],

    [800, 0.002],
    [900, 0.002],
    [1000, 0.002],
    [1200, 0.002],

    [800, 0.005],
    [900, 0.005],
    [1000, 0.005],
    [1200, 0.005],
  ];

  for (const [density, volume] of densityCases) {
    const force =
      density * 10 * volume;

    addQuestion(
      `find-density-${density}-${volume}`,
      "archimedes-find-density",

      `Một vật chiếm chỗ ${volume} m³ chất lỏng và chịu ` +
        `lực đẩy Archimedes ${force} N. ` +
        `Lấy g = 10 N/kg. Khối lượng riêng của chất lỏng là bao nhiêu?`,

      `${density} kg/m³`,

      [
        `${density * 2} kg/m³`,
        `${density / 2} kg/m³`,
        `${density * 10} kg/m³`,
      ],

      `ρ = FA/(gV) = ${force}/(10 × ${volume}) ` +
        `= ${density} kg/m³.`,

      "medium",
    );
  }

  /* =====================================================
     7. SO SÁNH THỂ TÍCH CHÌM
  ===================================================== */

  const volumeRatios = [
    2,
    3,
    4,
    5,
  ];

  for (const ratio of volumeRatios) {
    addQuestion(
      `volume-ratio-${ratio}`,
      "archimedes-ratio",

      `Hai vật được nhúng trong cùng một chất lỏng. ` +
        `Thể tích chất lỏng bị vật B chiếm chỗ lớn gấp ` +
        `${ratio} lần vật A. Lực đẩy Archimedes tác dụng ` +
        `lên B bằng bao nhiêu lần lực đẩy lên A?`,

      `Gấp ${ratio} lần`,

      [
        `Bằng 1/${ratio}`,
        "Bằng nhau",
        `Gấp ${ratio * ratio} lần`,
      ],

      `FA = ρgV. Trong cùng chất lỏng và cùng g, ` +
        `lực đẩy Archimedes tỉ lệ thuận với thể tích ` +
        `chất lỏng bị chiếm chỗ.`,

      "easy",
    );
  }

  /* =====================================================
     8. SO SÁNH KHỐI LƯỢNG RIÊNG CHẤT LỎNG
  ===================================================== */

  const densityRatios = [
    2,
    3,
    4,
  ];

  for (const ratio of densityRatios) {
    addQuestion(
      `density-ratio-${ratio}`,
      "archimedes-ratio",

      `Cùng một vật chìm hoàn toàn trong hai chất lỏng. ` +
        `Khối lượng riêng của chất lỏng B lớn gấp ${ratio} lần ` +
        `chất lỏng A. Lực đẩy Archimedes trong chất lỏng B ` +
        `bằng bao nhiêu lần trong chất lỏng A?`,

      `Gấp ${ratio} lần`,

      [
        `Bằng 1/${ratio}`,
        "Bằng nhau",
        `Gấp ${ratio * ratio} lần`,
      ],

      `FA = ρgV. Với cùng V và g, lực đẩy Archimedes ` +
        `tỉ lệ thuận với khối lượng riêng của chất lỏng.`,

      "medium",
    );
  }

  /* =====================================================
     9. NƯỚC VÀ DẦU
  ===================================================== */

  const compareVolumes = [
    0.001,
    0.002,
    0.005,
    0.01,
    0.02,
  ];

  for (const volume of compareVolumes) {
    const waterForce =
      1000 * 10 * volume;

    const oilForce =
      800 * 10 * volume;

    addQuestion(
      `compare-water-oil-${volume}`,
      "archimedes-comparison",

      `Cùng một vật có thể tích ${volume} m³ chìm hoàn toàn ` +
        `lần lượt trong nước (ρ = 1000 kg/m³) và dầu ` +
        `(ρ = 800 kg/m³). Trong chất lỏng nào vật chịu ` +
        `lực đẩy Archimedes lớn hơn?`,

      "Trong nước",

      [
        "Trong dầu",
        "Hai lực luôn bằng nhau",
        "Cả hai lực bằng 0",
      ],

      `Trong nước: FA = ${waterForce} N. ` +
        `Trong dầu: FA = ${oilForce} N. ` +
        `Do nước có khối lượng riêng lớn hơn nên lực đẩy lớn hơn.`,

      "medium",
    );
  }

  /* =====================================================
     10. VẬT NỔI CÂN BẰNG
     FA = P = mg
  ===================================================== */

  const floatingMasses = [
    1,
    2,
    3,
    4,
    5,
    6,
    8,
    10,
    12,
    15,
    20,
  ];

  for (const mass of floatingMasses) {
    const weight =
      mass * 10;

    addQuestion(
      `floating-force-${mass}`,
      "archimedes-floating",

      `Một vật khối lượng ${mass} kg đang nổi cân bằng ` +
        `trên mặt nước. Lấy g = 10 N/kg. ` +
        `Lực đẩy Archimedes tác dụng lên vật bằng bao nhiêu?`,

      `${weight} N`,

      [
        `${weight / 2} N`,
        `${weight * 2} N`,
        `${mass} N`,
      ],

      `Vật nổi cân bằng nên FA = P = mg = ` +
        `${mass} × 10 = ${weight} N.`,

      "easy",
    );
  }

  /* =====================================================
     11. VẬT NỔI - TÌM THỂ TÍCH NƯỚC BỊ CHIẾM CHỖ
  ===================================================== */

  for (const mass of floatingMasses) {
    const force =
      mass * 10;

    const displacedVolume =
      force / (1000 * 10);

    addQuestion(
      `floating-volume-${mass}`,
      "archimedes-floating-volume",

      `Một vật khối lượng ${mass} kg nổi cân bằng trên nước. ` +
        `Biết ρ nước = 1000 kg/m³, g = 10 N/kg. ` +
        `Thể tích phần nước bị vật chiếm chỗ bằng bao nhiêu?`,

      `${displacedVolume} m³`,

      [
        `${displacedVolume * 2} m³`,
        `${displacedVolume / 2} m³`,
        `${mass / 1000} m³`,
      ],

      `Vật nổi: FA = P = ${force} N. ` +
        `V = FA/(ρg) = ${force}/(1000 × 10) ` +
        `= ${displacedVolume} m³.`,

      "medium",
    );
  }

  /* =====================================================
     12. TRỌNG LƯỢNG BIỂU KIẾN
     P' = P - FA
  ===================================================== */

  const apparentWeightCases = [
    [100, 20],
    [100, 30],
    [100, 40],
    [150, 30],
    [150, 50],
    [200, 40],
    [200, 50],
    [200, 80],
    [300, 50],
    [300, 100],
  ];

  for (const [weight, buoyantForce] of apparentWeightCases) {
    const apparentWeight =
      weight - buoyantForce;

    addQuestion(
      `apparent-weight-${weight}-${buoyantForce}`,
      "archimedes-apparent-weight",

      `Một vật có trọng lượng ${weight} N. Khi nhúng vật ` +
        `trong chất lỏng, vật chịu lực đẩy Archimedes ` +
        `${buoyantForce} N. Trọng lượng biểu kiến của vật ` +
        `bằng bao nhiêu?`,

      `${apparentWeight} N`,

      [
        `${weight + buoyantForce} N`,
        `${buoyantForce} N`,
        `${weight} N`,
      ],

      `Trọng lượng biểu kiến P' = P - FA = ` +
        `${weight} - ${buoyantForce} = ${apparentWeight} N.`,

      "medium",
    );
  }

  /* =====================================================
     13. LỰC KẾ KHI NHÚNG VẬT
  ===================================================== */

  const springScaleCases = [
    [50, 10],
    [60, 20],
    [80, 20],
    [100, 20],
    [100, 40],
    [120, 30],
    [150, 50],
    [200, 50],
  ];

  for (const [weight, force] of springScaleCases) {
    const reading =
      weight - force;

    addQuestion(
      `spring-scale-${weight}-${force}`,
      "archimedes-spring-scale",

      `Một vật có trọng lượng ${weight} N được treo vào lực kế. ` +
        `Khi nhúng chìm vật trong chất lỏng, lực đẩy Archimedes ` +
        `tác dụng lên vật là ${force} N. ` +
        `Số chỉ của lực kế khi đó là bao nhiêu?`,

      `${reading} N`,

      [
        `${weight + force} N`,
        `${weight} N`,
        `${force} N`,
      ],

      `Số chỉ lực kế bằng trọng lượng biểu kiến: ` +
        `${weight} - ${force} = ${reading} N.`,

      "medium",
    );
  }

  /* =====================================================
     14. TỪ SỐ CHỈ LỰC KẾ TÌM FA
  ===================================================== */

  const findBuoyantCases = [
    [50, 40],
    [60, 45],
    [80, 60],
    [100, 70],
    [100, 80],
    [120, 90],
    [150, 100],
    [200, 150],
  ];

  for (const [weight, reading] of findBuoyantCases) {
    const force =
      weight - reading;

    addQuestion(
      `find-force-from-scale-${weight}-${reading}`,
      "archimedes-find-force",

      `Một vật có trọng lượng ngoài không khí ${weight} N. ` +
        `Khi nhúng chìm trong chất lỏng, lực kế chỉ ${reading} N. ` +
        `Lực đẩy Archimedes tác dụng lên vật bằng bao nhiêu?`,

      `${force} N`,

      [
        `${weight + reading} N`,
        `${reading} N`,
        `${weight} N`,
      ],

      `FA = P - P' = ${weight} - ${reading} ` +
        `= ${force} N.`,

      "medium",
    );
  }

  /* =====================================================
     15. ĐIỀU KIỆN NỔI - CHÌM - LƠ LỬNG
  ===================================================== */

  const theoryCases = [
    {
      id: "floating-condition",
      question:
        "Khi thả một vật trong chất lỏng, nếu khối lượng riêng trung bình của vật nhỏ hơn khối lượng riêng của chất lỏng thì vật có xu hướng thế nào?",
      answer:
        "Nổi lên",
      wrong: [
        "Chìm xuống đáy",
        "Luôn đứng yên ở mọi vị trí",
        "Không chịu lực đẩy Archimedes",
      ],
      explanation:
        "Nếu khối lượng riêng trung bình của vật nhỏ hơn chất lỏng, vật có xu hướng nổi lên.",
    },

    {
      id: "sinking-condition",
      question:
        "Nếu khối lượng riêng trung bình của một vật lớn hơn khối lượng riêng của chất lỏng thì vật có xu hướng thế nào?",
      answer:
        "Chìm xuống",
      wrong: [
        "Nổi lên",
        "Luôn lơ lửng",
        "Không chịu trọng lực",
      ],
      explanation:
        "Vật có khối lượng riêng trung bình lớn hơn chất lỏng có xu hướng chìm.",
    },

    {
      id: "neutral-condition",
      question:
        "Một vật có khối lượng riêng trung bình bằng khối lượng riêng của chất lỏng. Khi vật chìm hoàn toàn và cân bằng, vật có thể ở trạng thái nào?",
      answer:
        "Lơ lửng trong chất lỏng",
      wrong: [
        "Bắt buộc nổi hoàn toàn khỏi mặt nước",
        "Bắt buộc chìm nhanh xuống đáy",
        "Không chịu lực đẩy",
      ],
      explanation:
        "Khi khối lượng riêng của vật bằng chất lỏng, trọng lượng và lực đẩy có thể cân bằng khi vật chìm hoàn toàn.",
    },

    {
      id: "floating-equilibrium",
      question:
        "Một vật đang nổi cân bằng trên mặt chất lỏng. Quan hệ nào đúng?",
      answer:
        "FA = P",
      wrong: [
        "FA > P",
        "FA < P",
        "FA = 0",
      ],
      explanation:
        "Khi vật nổi cân bằng, tổng lực bằng 0 nên lực đẩy Archimedes bằng trọng lượng vật.",
    },

    {
      id: "submerged-volume",
      question:
        "Đối với một vật nổi cân bằng, nếu trọng lượng của vật tăng nhưng chất lỏng không đổi thì thể tích phần vật chìm thường thay đổi thế nào?",
      answer:
        "Tăng",
      wrong: [
        "Giảm",
        "Luôn bằng 0",
        "Không bao giờ thay đổi",
      ],
      explanation:
        "Vật nặng hơn cần lực đẩy lớn hơn. Với cùng chất lỏng, cần chiếm chỗ nhiều chất lỏng hơn nên thể tích chìm tăng.",
    },

    {
      id: "ship-floats",
      question:
        "Một con tàu bằng thép có thể nổi trên nước chủ yếu vì sao?",
      answer:
        "Khối lượng riêng trung bình của toàn con tàu nhỏ hơn khối lượng riêng của nước",
      wrong: [
        "Thép không chịu trọng lực",
        "Nước không tạo áp suất lên tàu",
        "Khối lượng riêng của thép luôn nhỏ hơn nước",
      ],
      explanation:
        "Thân tàu chứa nhiều không khí làm khối lượng riêng trung bình của toàn tàu đủ nhỏ để tàu nổi.",
    },

    {
      id: "life-jacket",
      question:
        "Áo phao giúp người dễ nổi trên nước chủ yếu bằng cách nào?",
      answer:
        "Tăng thể tích chiếm chỗ mà chỉ làm tăng khối lượng rất ít",
      wrong: [
        "Làm trọng lực biến mất",
        "Làm nước mất khối lượng riêng",
        "Loại bỏ hoàn toàn áp suất nước",
      ],
      explanation:
        "Áo phao làm tăng thể tích của hệ người và áo với mức tăng khối lượng nhỏ, giúp khối lượng riêng trung bình giảm.",
    },

    {
      id: "submarine",
      question:
        "Tàu ngầm có thể điều chỉnh khả năng nổi hoặc chìm chủ yếu bằng cách nào?",
      answer:
        "Thay đổi lượng nước trong các két dằn",
      wrong: [
        "Thay đổi gia tốc trọng trường",
        "Làm nước biển mất áp suất",
        "Thay đổi định luật Archimedes",
      ],
      explanation:
        "Tàu ngầm điều chỉnh lượng nước trong két dằn để thay đổi khối lượng và khối lượng riêng trung bình.",
    },

    {
      id: "hydrometer",
      question:
        "Dụng cụ hoạt động dựa trên sự nổi để đo khối lượng riêng của chất lỏng được gọi là gì?",
      answer:
        "Tỷ trọng kế",
      wrong: [
        "Ampe kế",
        "Vôn kế",
        "Nhiệt kế",
      ],
      explanation:
        "Tỷ trọng kế nổi ở các mức khác nhau tùy theo khối lượng riêng của chất lỏng.",
    },
  ];

  for (const item of theoryCases) {
    addQuestion(
      `theory-${item.id}`,
      "archimedes-theory",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
      "medium",
    );
  }

  /* =====================================================
     16. PHẦN THỂ TÍCH CHÌM CỦA VẬT NỔI
     V_chìm / V_vật = ρ_vật / ρ_lỏng
  ===================================================== */

  const floatingDensityCases = [
    [200, 1000],
    [250, 1000],
    [400, 1000],
    [500, 1000],
    [600, 1000],
    [750, 1000],
    [800, 1000],
    [900, 1000],
  ];

  for (const [objectDensity, liquidDensity] of floatingDensityCases) {
    const fraction =
      objectDensity / liquidDensity;

    const percent =
      fraction * 100;

    addQuestion(
      `submerged-percent-${objectDensity}-${liquidDensity}`,
      "archimedes-submerged-fraction",

      `Một vật có khối lượng riêng ${objectDensity} kg/m³ ` +
        `nổi cân bằng trong nước có khối lượng riêng ` +
        `${liquidDensity} kg/m³. Khoảng bao nhiêu phần trăm ` +
        `thể tích của vật chìm trong nước?`,

      `${percent}%`,

      [
        `${100 - percent}%`,
        `${percent / 2}%`,
        "100%",
      ],

      `Khi vật nổi: V_chìm/V_vật = ρ_vật/ρ_nước = ` +
        `${objectDensity}/${liquidDensity} = ${fraction}. ` +
        `Vì vậy phần chìm chiếm ${percent}% thể tích vật.`,

      "hard",
    );
  }

  return questions;
}
/* =========================================================
   GENERATE THEORY
========================================================= */

function generateTheoryQuestions() {
  return theoryQuestions.map(
    (item, index) =>
      createQuestion({
        id: `physics-theory-${item.key}`,
        topic: item.topic,
        questionType: item.type,
        difficulty: item.difficulty,
        question: item.question,
        correctAnswer: item.answer,
        distractors: item.wrong,
        explanation: item.explanation,
        fact: item.fact,
      }),
  );
}

/* =========================================================
   CƠ HỌC - TÍNH LỰC F = ma
========================================================= */

function generateForceQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (let mass = 2; mass <= 30; mass += 2) {
    for (
      let acceleration = 1;
      acceleration <= 10;
      acceleration++
    ) {
      const force =
        mass * acceleration;

      result.push(
        createQuestion({
          id:
            `physics-force-find-f-` +
            `${mass}-${acceleration}`,
          topic: "mechanics",
          questionType:
            "mechanics-force-find-force",
          difficulty:
            difficulty(index++),
          question:
            `Một vật ${mass} kg có gia tốc ` +
            `${acceleration} m/s². ` +
            `Hợp lực tác dụng lên vật bằng bao nhiêu?`,
          correctAnswer:
            `${force} N`,
          distractors: [
            `${force + mass} N`,
            `${Math.abs(
              force - mass,
            )} N`,
            `${mass + acceleration} N`,
          ],
          explanation:
            `F = ma = ${mass} × ${acceleration} = ${force} N.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   CƠ HỌC - TÌM KHỐI LƯỢNG
========================================================= */

function generateMassQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (let mass = 2; mass <= 30; mass += 2) {
    for (
      let acceleration = 2;
      acceleration <= 10;
      acceleration += 2
    ) {
      const force =
        mass * acceleration;

      result.push(
        createQuestion({
          id:
            `physics-force-find-mass-` +
            `${force}-${acceleration}`,
          topic: "mechanics",
          questionType:
            "mechanics-force-find-mass",
          difficulty:
            difficulty(index++),
          question:
            `Một vật chịu hợp lực ${force} N ` +
            `và có gia tốc ${acceleration} m/s². ` +
            `Khối lượng vật bằng bao nhiêu?`,
          correctAnswer:
            `${mass} kg`,
          distractors: [
            `${mass + 2} kg`,
            `${Math.max(
              1,
              mass - 2,
            )} kg`,
            `${mass * 2} kg`,
          ],
          explanation:
            `m = F/a = ${force}/${acceleration} = ${mass} kg.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   CƠ HỌC - TÌM GIA TỐC
========================================================= */

function generateAccelerationQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (let mass = 2; mass <= 30; mass += 2) {
    for (
      let acceleration = 1;
      acceleration <= 10;
      acceleration++
    ) {
      const force =
        mass * acceleration;

      result.push(
        createQuestion({
          id:
            `physics-force-find-a-` +
            `${mass}-${force}`,
          topic: "mechanics",
          questionType:
            "mechanics-force-find-acceleration",
          difficulty:
            difficulty(index++),
          question:
            `Hợp lực ${force} N tác dụng lên vật ` +
            `${mass} kg. Gia tốc của vật bằng bao nhiêu?`,
          correctAnswer:
            `${acceleration} m/s²`,
          distractors: [
            `${acceleration + 1} m/s²`,
            `${acceleration + 2} m/s²`,
            `${Math.max(
              0,
              acceleration - 1,
            )} m/s²`,
          ],
          explanation:
            `a = F/m = ${force}/${mass} = ${acceleration} m/s².`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   TRỌNG LƯỢNG
========================================================= */

function generateWeightQuestions() {
  const result: QuizQuestion[] = [];

  for (let mass = 1; mass <= 50; mass++) {
    const weight =
      mass * 10;

    result.push(
      createQuestion({
        id:
          `physics-weight-${mass}`,
        topic: "mechanics",
        questionType:
          "mechanics-weight-calculate",
        difficulty:
          mass % 3 === 0
            ? "medium"
            : "easy",
        question:
          `Lấy g ≈ 10 m/s². ` +
          `Một vật có khối lượng ${mass} kg ` +
          `có trọng lượng gần bằng bao nhiêu?`,
        correctAnswer:
          `${weight} N`,
        distractors: [
          `${mass} N`,
          `${weight + 10} N`,
          `${Math.max(
            1,
            weight - 10,
          )} N`,
        ],
        explanation:
          `P = mg = ${mass} × 10 = ${weight} N.`,
      }),
    );
  }

  return result;
}

/* =========================================================
   KHỐI LƯỢNG RIÊNG
========================================================= */

function generateDensityQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let density = 500;
    density <= 9000;
    density += 500
  ) {
    for (
      let volume = 1;
      volume <= 5;
      volume++
    ) {
      const mass =
        density * volume;

      result.push(
        createQuestion({
          id:
            `physics-density-find-density-` +
            `${density}-${volume}`,
          topic: "mechanics",
          questionType:
            "mechanics-density-find-density",
          difficulty:
            difficulty(index++),
          question:
            `Một vật có khối lượng ${mass} kg ` +
            `và thể tích ${volume} m³. ` +
            `Khối lượng riêng bằng bao nhiêu?`,
          correctAnswer:
            `${density} kg/m³`,
          distractors: [
            `${density + 500} kg/m³`,
            `${Math.max(
              100,
              density - 500,
            )} kg/m³`,
            `${density * 2} kg/m³`,
          ],
          explanation:
            `ρ = m/V = ${mass}/${volume} = ${density} kg/m³.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   CHUYỂN ĐỘNG - TÌM QUÃNG ĐƯỜNG
========================================================= */

function generateDistanceQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let speed = 5;
    speed <= 50;
    speed += 5
  ) {
    for (
      let time = 2;
      time <= 20;
      time += 2
    ) {
      const distance =
        speed * time;

      result.push(
        createQuestion({
          id:
            `physics-motion-distance-` +
            `${speed}-${time}`,
          topic: "motion",
          questionType:
            "motion-find-distance",
          difficulty:
            difficulty(index++),
          question:
            `Một vật chuyển động đều với tốc độ ` +
            `${speed} m/s trong ${time} s. ` +
            `Quãng đường đi được bằng bao nhiêu?`,
          correctAnswer:
            `${distance} m`,
          distractors: [
            `${distance + speed} m`,
            `${Math.max(
              1,
              distance - speed,
            )} m`,
            `${speed + time} m`,
          ],
          explanation:
            `s = vt = ${speed} × ${time} = ${distance} m.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   CHUYỂN ĐỘNG - TÌM TỐC ĐỘ
========================================================= */

function generateSpeedQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let speed = 5;
    speed <= 50;
    speed += 5
  ) {
    for (
      let time = 2;
      time <= 20;
      time += 2
    ) {
      const distance =
        speed * time;

      result.push(
        createQuestion({
          id:
            `physics-motion-speed-` +
            `${distance}-${time}`,
          topic: "motion",
          questionType:
            "motion-find-speed",
          difficulty:
            difficulty(index++),
          question:
            `Một vật đi được ${distance} m ` +
            `trong ${time} s. Tốc độ trung bình bằng bao nhiêu?`,
          correctAnswer:
            `${speed} m/s`,
          distractors: [
            `${speed + 5} m/s`,
            `${Math.max(
              1,
              speed - 5,
            )} m/s`,
            `${speed * 2} m/s`,
          ],
          explanation:
            `v = s/t = ${distance}/${time} = ${speed} m/s.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   CHUYỂN ĐỘNG - TÌM THỜI GIAN
========================================================= */

function generateTravelTimeQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let speed = 5;
    speed <= 50;
    speed += 5
  ) {
    for (
      let time = 2;
      time <= 20;
      time += 2
    ) {
      const distance =
        speed * time;

      result.push(
        createQuestion({
          id:
            `physics-motion-time-` +
            `${distance}-${speed}`,
          topic: "motion",
          questionType:
            "motion-find-time",
          difficulty:
            difficulty(index++),
          question:
            `Một vật chuyển động đều với tốc độ ` +
            `${speed} m/s. Để đi ${distance} m ` +
            `vật cần bao nhiêu thời gian?`,
          correctAnswer:
            `${time} s`,
          distractors: [
            `${time + 2} s`,
            `${Math.max(
              1,
              time - 1,
            )} s`,
            `${time * 2} s`,
          ],
          explanation:
            `t = s/v = ${distance}/${speed} = ${time} s.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   ĐỔI km/h -> m/s
========================================================= */

function generateSpeedConversionQuestions() {
  const result: QuizQuestion[] = [];

  const speeds = [
    18,
    36,
    54,
    72,
    90,
    108,
    126,
    144,
  ];

  for (const kmh of speeds) {
    const ms =
      kmh / 3.6;

    result.push(
      createQuestion({
        id:
          `physics-speed-convert-${kmh}`,
        topic: "motion",
        questionType:
          "motion-speed-unit-conversion",
        difficulty: "medium",
        question:
          `${kmh} km/h tương đương bao nhiêu m/s?`,
        correctAnswer:
          `${ms} m/s`,
        distractors: [
          `${ms + 5} m/s`,
          `${ms * 2} m/s`,
          `${Math.max(
            1,
            ms - 5,
          )} m/s`,
        ],
        explanation:
          `${kmh} ÷ 3,6 = ${ms} m/s.`,
      }),
    );
  }

  return result;
}

/* =========================================================
   GIA TỐC
========================================================= */

function generateMotionAccelerationQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let initial = 0;
    initial <= 20;
    initial += 5
  ) {
    for (
      let acceleration = 1;
      acceleration <= 8;
      acceleration++
    ) {
      for (
        let time = 2;
        time <= 10;
        time += 2
      ) {
        const final =
          initial +
          acceleration * time;

        result.push(
          createQuestion({
            id:
              `physics-motion-acceleration-` +
              `${initial}-${final}-${time}`,
            topic: "motion",
            questionType:
              "motion-find-acceleration",
            difficulty:
              difficulty(index++),
            question:
              `Vận tốc của vật tăng từ ${initial} m/s ` +
              `lên ${final} m/s trong ${time} s. ` +
              `Gia tốc trung bình bằng bao nhiêu?`,
            correctAnswer:
              `${acceleration} m/s²`,
            distractors: [
              `${acceleration + 1} m/s²`,
              `${acceleration + 2} m/s²`,
              `${Math.max(
                0,
                acceleration - 1,
              )} m/s²`,
            ],
            explanation:
              `a = (v − v₀)/t = ` +
              `(${final} − ${initial})/${time} ` +
              `= ${acceleration} m/s².`,
          }),
        );
      }
    }
  }

  return result;
}

/* =========================================================
   CÔNG CƠ HỌC
========================================================= */

function generateWorkQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let force = 10;
    force <= 100;
    force += 10
  ) {
    for (
      let distance = 2;
      distance <= 20;
      distance += 2
    ) {
      const work =
        force * distance;

      result.push(
        createQuestion({
          id:
            `physics-work-${force}-${distance}`,
          topic: "energy",
          questionType:
            "energy-work-calculate",
          difficulty:
            difficulty(index++),
          question:
            `Một lực ${force} N cùng hướng chuyển động ` +
            `làm vật dịch chuyển ${distance} m. ` +
            `Công của lực bằng bao nhiêu?`,
          correctAnswer:
            `${work} J`,
          distractors: [
            `${work + force} J`,
            `${Math.max(
              1,
              work - force,
            )} J`,
            `${force + distance} J`,
          ],
          explanation:
            `A = Fs = ${force} × ${distance} = ${work} J.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   CÔNG SUẤT
========================================================= */

function generatePowerQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let power = 50;
    power <= 500;
    power += 50
  ) {
    for (
      let time = 2;
      time <= 20;
      time += 2
    ) {
      const work =
        power * time;

      result.push(
        createQuestion({
          id:
            `physics-power-${power}-${time}`,
          topic: "energy",
          questionType:
            "energy-power-calculate",
          difficulty:
            difficulty(index++),
          question:
            `Một máy thực hiện công ${work} J ` +
            `trong ${time} s. Công suất của máy bằng bao nhiêu?`,
          correctAnswer:
            `${power} W`,
          distractors: [
            `${power + 50} W`,
            `${Math.max(
              1,
              power - 50,
            )} W`,
            `${power * 2} W`,
          ],
          explanation:
            `P = A/t = ${work}/${time} = ${power} W.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   ĐỘNG NĂNG
========================================================= */

function generateKineticEnergyQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let mass = 2;
    mass <= 20;
    mass += 2
  ) {
    for (
      let speed = 2;
      speed <= 10;
      speed += 2
    ) {
      const energy =
        0.5 *
        mass *
        speed *
        speed;

      result.push(
        createQuestion({
          id:
            `physics-kinetic-${mass}-${speed}`,
          topic: "energy",
          questionType:
            "energy-kinetic-calculate",
          difficulty:
            difficulty(index++),
          question:
            `Một vật ${mass} kg chuyển động với tốc độ ` +
            `${speed} m/s. Động năng bằng bao nhiêu?`,
          correctAnswer:
            `${energy} J`,
          distractors: [
            `${energy + mass} J`,
            `${energy + speed} J`,
            `${mass * speed} J`,
          ],
          explanation:
            `Wđ = 1/2 mv² = 1/2 × ${mass} × ${speed}² = ${energy} J.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   THẾ NĂNG
========================================================= */

function generatePotentialEnergyQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let mass = 1;
    mass <= 10;
    mass++
  ) {
    for (
      let height = 2;
      height <= 20;
      height += 2
    ) {
      const energy =
        mass * 10 * height;

      result.push(
        createQuestion({
          id:
            `physics-potential-${mass}-${height}`,
          topic: "energy",
          questionType:
            "energy-potential-calculate",
          difficulty:
            difficulty(index++),
          question:
            `Lấy g = 10 m/s². Một vật ${mass} kg ` +
            `ở độ cao ${height} m so với mốc thế năng. ` +
            `Thế năng trọng trường bằng bao nhiêu?`,
          correctAnswer:
            `${energy} J`,
          distractors: [
            `${mass * height} J`,
            `${energy + 10} J`,
            `${Math.max(
              1,
              energy - 10,
            )} J`,
          ],
          explanation:
            `Wt = mgh = ${mass} × 10 × ${height} = ${energy} J.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   ĐỊNH LUẬT OHM - TÌM U
========================================================= */

function generateOhmVoltageQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let current = 1;
    current <= 10;
    current++
  ) {
    for (
      let resistance = 5;
      resistance <= 50;
      resistance += 5
    ) {
      const voltage =
        current * resistance;

      result.push(
        createQuestion({
          id:
            `physics-ohm-u-${current}-${resistance}`,
          topic: "electricity",
          questionType:
            "electricity-ohm-find-voltage",
          difficulty:
            difficulty(index++),
          question:
            `Dòng điện ${current} A chạy qua điện trở ` +
            `${resistance} Ω. Hiệu điện thế bằng bao nhiêu?`,
          correctAnswer:
            `${voltage} V`,
          distractors: [
            `${voltage + resistance} V`,
            `${Math.max(
              1,
              voltage - current,
            )} V`,
            `${current + resistance} V`,
          ],
          explanation:
            `U = IR = ${current} × ${resistance} = ${voltage} V.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   ĐỊNH LUẬT OHM - TÌM I
========================================================= */

function generateOhmCurrentQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let current = 1;
    current <= 10;
    current++
  ) {
    for (
      let resistance = 5;
      resistance <= 50;
      resistance += 5
    ) {
      const voltage =
        current * resistance;

      result.push(
        createQuestion({
          id:
            `physics-ohm-i-${voltage}-${resistance}`,
          topic: "electricity",
          questionType:
            "electricity-ohm-find-current",
          difficulty:
            difficulty(index++),
          question:
            `Điện trở ${resistance} Ω được đặt vào ` +
            `hiệu điện thế ${voltage} V. ` +
            `Cường độ dòng điện bằng bao nhiêu?`,
          correctAnswer:
            `${current} A`,
          distractors: [
            `${current + 1} A`,
            `${current + 2} A`,
            `${Math.max(
              0,
              current - 1,
            )} A`,
          ],
          explanation:
            `I = U/R = ${voltage}/${resistance} = ${current} A.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   ĐỊNH LUẬT OHM - TÌM R
========================================================= */

function generateOhmResistanceQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let current = 1;
    current <= 10;
    current++
  ) {
    for (
      let resistance = 5;
      resistance <= 50;
      resistance += 5
    ) {
      const voltage =
        current * resistance;

      result.push(
        createQuestion({
          id:
            `physics-ohm-r-${voltage}-${current}`,
          topic: "electricity",
          questionType:
            "electricity-ohm-find-resistance",
          difficulty:
            difficulty(index++),
          question:
            `Một thiết bị có hiệu điện thế ${voltage} V ` +
            `và dòng điện ${current} A chạy qua. ` +
            `Điện trở của thiết bị bằng bao nhiêu?`,
          correctAnswer:
            `${resistance} Ω`,
          distractors: [
            `${resistance + 5} Ω`,
            `${Math.max(
              1,
              resistance - 5,
            )} Ω`,
            `${resistance * 2} Ω`,
          ],
          explanation:
            `R = U/I = ${voltage}/${current} = ${resistance} Ω.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   ĐIỆN TRỞ NỐI TIẾP
========================================================= */

function generateSeriesResistanceQuestions() {
  const result: QuizQuestion[] = [];

  for (
    let r1 = 5;
    r1 <= 50;
    r1 += 5
  ) {
    for (
      let r2 = 10;
      r2 <= 60;
      r2 += 10
    ) {
      const total =
        r1 + r2;

      result.push(
        createQuestion({
          id:
            `physics-series-r-${r1}-${r2}`,
          topic: "electricity",
          questionType:
            "electricity-series-resistance",
          difficulty: "medium",
          question:
            `Hai điện trở ${r1} Ω và ${r2} Ω ` +
            `mắc nối tiếp. Điện trở tương đương bằng bao nhiêu?`,
          correctAnswer:
            `${total} Ω`,
          distractors: [
            `${Math.abs(
              r2 - r1,
            )} Ω`,
            `${r1 * r2} Ω`,
            `${total + 5} Ω`,
          ],
          explanation:
            `R = R₁ + R₂ = ${r1} + ${r2} = ${total} Ω.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   ĐIỆN TRỞ SONG SONG
========================================================= */

function generateParallelResistanceQuestions() {
  const result: QuizQuestion[] = [];

  for (
    let resistance = 10;
    resistance <= 100;
    resistance += 10
  ) {
    const equivalent =
      resistance / 2;

    result.push(
      createQuestion({
        id:
          `physics-parallel-equal-${resistance}`,
        topic: "electricity",
        questionType:
          "electricity-parallel-equal-resistance",
        difficulty: "medium",
        question:
          `Hai điện trở giống nhau, mỗi điện trở ` +
          `${resistance} Ω, mắc song song. ` +
          `Điện trở tương đương bằng bao nhiêu?`,
        correctAnswer:
          `${equivalent} Ω`,
        distractors: [
          `${resistance} Ω`,
          `${resistance * 2} Ω`,
          `${equivalent + 10} Ω`,
        ],
        explanation:
          `Hai điện trở bằng nhau mắc song song ` +
          `có R tương đương = R/2 = ${equivalent} Ω.`,
      }),
    );
  }

  return result;
}

/* =========================================================
   CÔNG SUẤT ĐIỆN
========================================================= */

function generateElectricPowerQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let voltage = 12;
    voltage <= 240;
    voltage += 12
  ) {
    for (
      let current = 1;
      current <= 5;
      current++
    ) {
      const power =
        voltage * current;

      result.push(
        createQuestion({
          id:
            `physics-electric-power-${voltage}-${current}`,
          topic: "electricity",
          questionType:
            "electricity-power-ui",
          difficulty:
            difficulty(index++),
          question:
            `Thiết bị hoạt động ở ${voltage} V ` +
            `với dòng điện ${current} A. ` +
            `Công suất điện bằng bao nhiêu?`,
          correctAnswer:
            `${power} W`,
          distractors: [
            `${power + voltage} W`,
            `${Math.max(
              1,
              power - voltage,
            )} W`,
            `${voltage + current} W`,
          ],
          explanation:
            `P = UI = ${voltage} × ${current} = ${power} W.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   NHIỆT LƯỢNG
========================================================= */

function generateHeatQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let mass = 1;
    mass <= 5;
    mass++
  ) {
    for (
      let deltaT = 5;
      deltaT <= 50;
      deltaT += 5
    ) {
      const heat =
        mass *
        4200 *
        deltaT;

      result.push(
        createQuestion({
          id:
            `physics-heat-water-${mass}-${deltaT}`,
          topic: "heat",
          questionType:
            "heat-specific-heat-water",
          difficulty:
            difficulty(index++),
          question:
            `Cần cung cấp bao nhiêu nhiệt lượng để ` +
            `${mass} kg nước tăng thêm ${deltaT}°C? ` +
            `Cho c = 4200 J/(kg·°C).`,
          correctAnswer:
            `${heat} J`,
          distractors: [
            `${heat + 4200} J`,
            `${Math.max(
              1,
              heat - 4200,
            )} J`,
            `${mass * deltaT} J`,
          ],
          explanation:
            `Q = mcΔt = ${mass} × 4200 × ${deltaT} = ${heat} J.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   GƯƠNG PHẲNG
========================================================= */

function generateMirrorQuestions() {
  const result: QuizQuestion[] = [];

  for (
    let distance = 5;
    distance <= 100;
    distance += 5
  ) {
    result.push(
      createQuestion({
        id:
          `physics-mirror-object-image-${distance}`,
        topic: "optics",
        questionType:
          "optics-plane-mirror-object-image-distance",
        difficulty: "easy",
        question:
          `Một vật đặt cách gương phẳng ${distance} cm. ` +
          `Khoảng cách từ vật đến ảnh bằng bao nhiêu?`,
        correctAnswer:
          `${distance * 2} cm`,
        distractors: [
          `${distance} cm`,
          `${distance * 3} cm`,
          `${distance + 5} cm`,
        ],
        explanation:
          `Ảnh cách gương ${distance} cm nên ` +
          `vật và ảnh cách nhau ${distance * 2} cm.`,
      }),
    );
  }

  return result;
}

/* =========================================================
   PHẢN XẠ ÁNH SÁNG
========================================================= */

function generateReflectionQuestions() {
  const result: QuizQuestion[] = [];

  for (
    let angle = 5;
    angle <= 80;
    angle += 5
  ) {
    result.push(
      createQuestion({
        id:
          `physics-reflection-${angle}`,
        topic: "optics",
        questionType:
          "optics-reflection-angle",
        difficulty: "medium",
        question:
          `Một tia sáng tới gương phẳng với góc tới ` +
          `${angle}°. Góc phản xạ bằng bao nhiêu?`,
        correctAnswer:
          `${angle}°`,
        distractors: [
          `${90 - angle}°`,
          `${Math.min(
            90,
            angle + 10,
          )}°`,
          `${Math.max(
            0,
            angle - 5,
          )}°`,
        ],
        explanation:
          `Theo định luật phản xạ, góc phản xạ bằng góc tới: ${angle}°.`,
      }),
    );
  }

  return result;
}

/* =========================================================
   ÂM HỌC - SỐ DAO ĐỘNG
========================================================= */

function generateSoundOscillationQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let frequency = 50;
    frequency <= 500;
    frequency += 50
  ) {
    for (
      let time = 2;
      time <= 10;
      time += 2
    ) {
      const count =
        frequency * time;

      result.push(
        createQuestion({
          id:
            `physics-sound-count-${frequency}-${time}`,
          topic: "sound",
          questionType:
            "sound-frequency-oscillation-count",
          difficulty:
            difficulty(index++),
          question:
            `Nguồn âm có tần số ${frequency} Hz ` +
            `dao động trong ${time} s. ` +
            `Nó thực hiện bao nhiêu dao động?`,
          correctAnswer:
            `${count} dao động`,
          distractors: [
            `${count + frequency} dao động`,
            `${Math.max(
              1,
              count - frequency,
            )} dao động`,
            `${frequency + time} dao động`,
          ],
          explanation:
            `N = ft = ${frequency} × ${time} = ${count} dao động.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   ÂM HỌC - TÌM TẦN SỐ
========================================================= */

function generateFrequencyQuestions() {
  const result: QuizQuestion[] = [];

  for (
    let frequency = 50;
    frequency <= 1000;
    frequency += 50
  ) {
    const time = 2;
    const oscillations =
      frequency * time;

    result.push(
      createQuestion({
        id:
          `physics-frequency-${frequency}`,
        topic: "sound",
        questionType:
          "sound-find-frequency",
        difficulty: "medium",
        question:
          `Một nguồn thực hiện ${oscillations} dao động ` +
          `trong ${time} s. Tần số của nguồn bằng bao nhiêu?`,
        correctAnswer:
          `${frequency} Hz`,
        distractors: [
          `${frequency + 50} Hz`,
          `${Math.max(
            1,
            frequency - 50,
          )} Hz`,
          `${frequency * 2} Hz`,
        ],
        explanation:
          `f = N/t = ${oscillations}/${time} = ${frequency} Hz.`,
      }),
    );
  }

  return result;
}

/* =========================================================
   ÁP SUẤT CHẤT RẮN
========================================================= */

function generateSolidPressureQuestions() {
  const result: QuizQuestion[] = [];
  let index = 0;

  for (
    let pressure = 100;
    pressure <= 1000;
    pressure += 100
  ) {
    for (
      let area = 1;
      area <= 10;
      area++
    ) {
      const force =
        pressure * area;

      result.push(
        createQuestion({
          id:
            `physics-pressure-solid-${pressure}-${area}`,
          topic: "pressure",
          questionType:
            "pressure-solid-calculate",
          difficulty:
            difficulty(index++),
          question:
            `Một lực ép ${force} N tác dụng vuông góc ` +
            `lên diện tích ${area} m². ` +
            `Áp suất bằng bao nhiêu?`,
          correctAnswer:
            `${pressure} Pa`,
          distractors: [
            `${pressure + 100} Pa`,
            `${Math.max(
              1,
              pressure - 100,
            )} Pa`,
            `${force + area} Pa`,
          ],
          explanation:
            `p = F/S = ${force}/${area} = ${pressure} Pa.`,
        }),
      );
    }
  }

  return result;
}

/* =========================================================
   ÁP SUẤT CHẤT LỎNG
========================================================= */

function generateLiquidPressureQuestions() {
  const result: QuizQuestion[] = [];

  for (
    let depth = 1;
    depth <= 20;
    depth++
  ) {
    const pressure =
      1000 * 10 * depth;

    result.push(
      createQuestion({
        id:
          `physics-liquid-pressure-${depth}`,
        topic: "pressure",
        questionType:
          "pressure-liquid-calculate",
        difficulty: "medium",
        question:
          `Một điểm nằm ở độ sâu ${depth} m trong nước. ` +
          `Lấy ρ = 1000 kg/m³ và g = 10 m/s². ` +
          `Áp suất do cột nước gây ra bằng bao nhiêu?`,
        correctAnswer:
          `${pressure} Pa`,
        distractors: [
          `${pressure + 10000} Pa`,
          `${Math.max(
            0,
            pressure - 10000,
          )} Pa`,
          `${1000 * depth} Pa`,
        ],
        explanation:
          `p = ρgh = 1000 × 10 × ${depth} = ${pressure} Pa.`,
      }),
    );
  }

  return result;
}

/* =========================================================
   LỰC ĐẨY ARCHIMEDES
========================================================= */

function generateArchimedesQuestions() {
  const result: QuizQuestion[] = [];

  for (
    let volume = 1;
    volume <= 10;
    volume++
  ) {
    const force =
      1000 *
      10 *
      volume;

    result.push(
      createQuestion({
        id:
          `physics-archimedes-${volume}`,
        topic: "pressure",
        questionType:
          "pressure-archimedes-calculate",
        difficulty: "hard",
        question:
          `Một vật chiếm chỗ ${volume} m³ nước. ` +
          `Lấy ρ nước = 1000 kg/m³, g = 10 m/s². ` +
          `Lực đẩy Archimedes bằng bao nhiêu?`,
        correctAnswer:
          `${force} N`,
        distractors: [
          `${force + 10000} N`,
          `${Math.max(
            1,
            force - 10000,
          )} N`,
          `${1000 * volume} N`,
        ],
        explanation:
          `FA = ρgV = 1000 × 10 × ${volume} = ${force} N.`,
      }),
    );
  }

  return result;
}

/* =========================================================
   TÌNH HUỐNG THỰC TẾ
========================================================= */

const practicalQuestions: DraftQuestion[] = [
  {
    id: "physics-practical-seatbelt",
    topic: "mechanics",
    questionType:
      "mechanics-real-life-seatbelt",
    difficulty: "medium",
    question:
      "Khi ô tô phanh gấp, cơ thể hành khách có xu hướng lao về phía trước. Nguyên nhân chính là gì?",
    correctAnswer: "Quán tính",
    distractors: [
      "Khúc xạ ánh sáng",
      "Lực đẩy Archimedes",
      "Đối lưu nhiệt",
    ],
    explanation:
      "Cơ thể có xu hướng duy trì vận tốc cũ do quán tính.",
  },

  {
    id: "physics-practical-carpet",
    topic: "mechanics",
    questionType:
      "mechanics-real-life-carpet",
    difficulty: "medium",
    question:
      "Khi đập mạnh một tấm thảm, bụi dễ tách khỏi thảm chủ yếu do hiện tượng nào?",
    correctAnswer: "Quán tính",
    distractors: [
      "Khúc xạ",
      "Cảm ứng điện từ",
      "Đối lưu",
    ],
    explanation:
      "Thảm chuyển động đột ngột nhưng bụi có xu hướng duy trì trạng thái cũ.",
  },

  {
    id: "physics-practical-knife",
    topic: "pressure",
    questionType:
      "pressure-real-life-knife",
    difficulty: "easy",
    question:
      "Tại sao dao sắc cắt thực phẩm dễ hơn dao cùn khi tác dụng cùng lực?",
    correctAnswer:
      "Lưỡi sắc có diện tích tiếp xúc nhỏ nên tạo áp suất lớn hơn",
    distractors: [
      "Dao sắc có trọng lực bằng 0",
      "Dao sắc luôn có khối lượng lớn hơn",
      "Dao sắc làm mất ma sát hoàn toàn",
    ],
    explanation:
      "p = F/S; với cùng F, diện tích nhỏ hơn tạo áp suất lớn hơn.",
  },

  {
    id: "physics-practical-snowshoe",
    topic: "pressure",
    questionType:
      "pressure-real-life-snowshoe",
    difficulty: "easy",
    question:
      "Giày đi tuyết có bản rộng giúp người ít bị lún vì sao?",
    correctAnswer:
      "Tăng diện tích tiếp xúc nên giảm áp suất",
    distractors: [
      "Làm mất trọng lượng người",
      "Tăng gia tốc trọng trường",
      "Làm tuyết nóng lên tức thời",
    ],
    explanation:
      "Diện tích tiếp xúc lớn làm áp suất lên tuyết giảm.",
  },

  {
    id: "physics-practical-thermos",
    topic: "heat",
    questionType:
      "heat-real-life-thermos",
    difficulty: "medium",
    question:
      "Bình giữ nhiệt được thiết kế nhằm mục đích vật lý chính nào?",
    correctAnswer:
      "Hạn chế trao đổi nhiệt với môi trường",
    distractors: [
      "Tăng trọng lực",
      "Tạo điện tích",
      "Tăng áp suất vô hạn",
    ],
    explanation:
      "Bình giữ nhiệt giảm dẫn nhiệt, đối lưu và bức xạ nhiệt.",
  },

  {
    id: "physics-practical-metal-spoon",
    topic: "heat",
    questionType:
      "heat-real-life-metal-spoon",
    difficulty: "easy",
    question:
      "Thìa kim loại để trong cốc nước nóng nhanh nóng hơn cán thìa gỗ chủ yếu vì sao?",
    correctAnswer:
      "Kim loại dẫn nhiệt tốt hơn gỗ",
    distractors: [
      "Kim loại không có khối lượng",
      "Gỗ tạo ra khí lạnh",
      "Kim loại không chịu trọng lực",
    ],
    explanation:
      "Kim loại thường có khả năng dẫn nhiệt tốt hơn gỗ.",
  },

  {
    id: "physics-practical-lightning",
    topic: "sound",
    questionType:
      "sound-real-life-thunder",
    difficulty: "medium",
    question:
      "Ta thường nhìn thấy tia chớp trước khi nghe tiếng sấm vì sao?",
    correctAnswer:
      "Ánh sáng truyền nhanh hơn âm thanh rất nhiều",
    distractors: [
      "Âm thanh không truyền trong không khí",
      "Ánh sáng luôn được tạo ra trước sấm nhiều phút",
      "Tai không nghe được âm thanh từ xa",
    ],
    explanation:
      "Tốc độ ánh sáng lớn hơn tốc độ âm trong không khí rất nhiều.",
  },

  {
    id: "physics-practical-echo",
    topic: "sound",
    questionType:
      "sound-real-life-echo",
    difficulty: "easy",
    question:
      "Khi hét trước một vách núi xa và nghe tiếng lặp lại, hiện tượng đó là kết quả của gì?",
    correctAnswer: "Phản xạ âm",
    distractors: [
      "Tán sắc ánh sáng",
      "Dẫn nhiệt",
      "Nhiễm điện",
    ],
    explanation:
      "Sóng âm phản xạ từ vách núi trở lại người nghe.",
  },

  {
    id: "physics-practical-bird-wire",
    topic: "electricity",
    questionType:
      "electricity-real-life-bird-wire",
    difficulty: "hard",
    question:
      "Một con chim đậu bằng hai chân trên cùng một dây điện thường không bị điện giật mạnh chủ yếu vì sao?",
    correctAnswer:
      "Hiệu điện thế giữa hai chân thường rất nhỏ",
    distractors: [
      "Chim hoàn toàn không dẫn điện",
      "Dây điện không có dòng điện",
      "Trọng lực bảo vệ chim",
    ],
    explanation:
      "Hai chân ở các điểm gần nhau trên cùng dây nên chênh lệch điện thế thường nhỏ.",
  },

  {
    id: "physics-practical-fuse",
    topic: "electricity",
    questionType:
      "electricity-real-life-fuse",
    difficulty: "easy",
    question:
      "Khi dòng điện trong mạch vượt quá mức an toàn, cầu chì được thiết kế để làm gì?",
    correctAnswer:
      "Nóng chảy và ngắt mạch",
    distractors: [
      "Tăng điện áp",
      "Tăng dòng điện",
      "Biến điện thành ánh sáng hoàn toàn",
    ],
    explanation:
      "Cầu chì bảo vệ mạch bằng cách ngắt dòng khi dòng điện quá lớn.",
  },

  {
    id: "physics-practical-mirror-ambulance",
    topic: "optics",
    questionType:
      "optics-real-life-ambulance-mirror",
    difficulty: "medium",
    question:
      "Chữ AMBULANCE ở đầu một số xe cứu thương được viết ngược để làm gì?",
    correctAnswer:
      "Để tài xế phía trước đọc đúng qua gương chiếu hậu",
    distractors: [
      "Để tăng tốc độ ánh sáng",
      "Để xe nhẹ hơn",
      "Để giảm lực ma sát",
    ],
    explanation:
      "Gương phẳng tạo sự đảo trái-phải theo cách quan sát thông thường.",
  },

  {
    id: "physics-practical-pool",
    topic: "optics",
    questionType:
      "optics-real-life-pool-depth",
    difficulty: "medium",
    question:
      "Nhìn từ trên xuống, đáy hồ nước trong thường có vẻ nông hơn độ sâu thật chủ yếu do hiện tượng nào?",
    correctAnswer:
      "Khúc xạ ánh sáng",
    distractors: [
      "Phản xạ âm",
      "Đối lưu",
      "Nhiễm điện",
    ],
    explanation:
      "Ánh sáng đổi hướng khi đi từ nước sang không khí.",
  },
];

function generatePracticalQuestions() {
  return practicalQuestions.map(
    question =>
      createQuestion(question),
  );
}


/* =========================================================
   NGÂN HÀNG LÝ THUYẾT VẬT LÝ MỞ RỘNG

   Mục tiêu:
   - Tăng độ đa dạng câu hỏi
   - Không chỉ thay số
   - Bao gồm:
     + Khái niệm
     + Định luật
     + Nhà khoa học
     + Lịch sử vật lý
     + Đơn vị
     + Hiện tượng thực tế
     + Ứng dụng
     + Suy luận
     + Nhận biết công thức
========================================================= */

type PhysicsTheoryDraft = {
  id: string;
  topic: string;
  questionType: string;
  difficulty: QuestionDifficulty;
  question: string;
  correctAnswer: string;
  distractors: [string, string, string];
  explanation: string;
  fact?: string;
};

const physicsTheoryBank: PhysicsTheoryDraft[] = [

  /* =======================================================
     CƠ HỌC - NEWTON
  ======================================================= */

  {
    id: "physics-theory-newton-1-law",
    topic: "mechanics",
    questionType: "law-statement",
    difficulty: "easy",
    question:
      "Định luật I Newton còn được gọi là định luật gì?",
    correctAnswer:
      "Định luật quán tính",
    distractors: [
      "Định luật bảo toàn năng lượng",
      "Định luật vạn vật hấp dẫn",
      "Định luật phản xạ ánh sáng",
    ],
    explanation:
      "Định luật I Newton mô tả tính quán tính của vật.",
  },

  {
    id: "physics-theory-newton-1-condition",
    topic: "mechanics",
    questionType: "law-consequence",
    difficulty: "medium",
    question:
      "Theo định luật I Newton, nếu hợp lực tác dụng lên một vật bằng 0 thì vật sẽ như thế nào?",
    correctAnswer:
      "Đứng yên hoặc chuyển động thẳng đều",
    distractors: [
      "Luôn dừng lại",
      "Luôn chuyển động nhanh dần",
      "Luôn chuyển động tròn",
    ],
    explanation:
      "Khi hợp lực bằng 0, trạng thái chuyển động của vật không thay đổi.",
  },

  {
    id: "physics-theory-newton-2-formula",
    topic: "mechanics",
    questionType: "formula-identification",
    difficulty: "easy",
    question:
      "Trong trường hợp khối lượng không đổi, công thức nào thường dùng để biểu diễn định luật II Newton?",
    correctAnswer:
      "F = ma",
    distractors: [
      "F = m/a",
      "F = a/m",
      "F = mv",
    ],
    explanation:
      "Định luật II Newton trong trường hợp khối lượng không đổi được viết dưới dạng F = ma.",
  },

  {
    id: "physics-theory-newton-2-meaning",
    topic: "mechanics",
    questionType: "law-statement",
    difficulty: "medium",
    question:
      "Nếu cùng một vật chịu hợp lực lớn hơn thì gia tốc của vật thay đổi như thế nào?",
    correctAnswer:
      "Gia tốc tăng",
    distractors: [
      "Gia tốc giảm",
      "Gia tốc luôn bằng 0",
      "Khối lượng tự động tăng",
    ],
    explanation:
      "Với khối lượng không đổi, a = F/m nên hợp lực tăng thì độ lớn gia tốc tăng.",
  },

  {
    id: "physics-theory-newton-mass-effect",
    topic: "mechanics",
    questionType: "concept-reasoning",
    difficulty: "medium",
    question:
      "Hai vật chịu cùng một hợp lực. Vật nào có gia tốc nhỏ hơn?",
    correctAnswer:
      "Vật có khối lượng lớn hơn",
    distractors: [
      "Vật có khối lượng nhỏ hơn",
      "Hai vật luôn có gia tốc bằng nhau",
      "Không vật nào có gia tốc",
    ],
    explanation:
      "Theo a = F/m, với cùng hợp lực thì vật có khối lượng lớn hơn có gia tốc nhỏ hơn.",
  },

  {
    id: "physics-theory-newton-3",
    topic: "mechanics",
    questionType: "law-statement",
    difficulty: "easy",
    question:
      "Định luật III Newton nói về mối quan hệ nào?",
    correctAnswer:
      "Lực và phản lực",
    distractors: [
      "Khối lượng và thể tích",
      "Nhiệt độ và áp suất",
      "Điện áp và điện trở",
    ],
    explanation:
      "Định luật III Newton mô tả cặp lực tương tác giữa hai vật.",
  },

  {
    id: "physics-theory-newton-3-objects",
    topic: "mechanics",
    questionType: "misconception",
    difficulty: "hard",
    question:
      "Lực và phản lực trong định luật III Newton tác dụng như thế nào?",
    correctAnswer:
      "Tác dụng lên hai vật khác nhau",
    distractors: [
      "Tác dụng lên cùng một vật",
      "Chỉ xuất hiện khi vật chuyển động",
      "Luôn triệt tiêu chuyển động của nhau",
    ],
    explanation:
      "Lực và phản lực có cùng độ lớn, ngược chiều nhưng tác dụng lên hai vật khác nhau.",
  },

  {
    id: "physics-history-newton-person",
    topic: "mechanics",
    questionType: "scientist",
    difficulty: "easy",
    question:
      "Nhà khoa học nào gắn liền với ba định luật chuyển động cổ điển?",
    correctAnswer:
      "Isaac Newton",
    distractors: [
      "Michael Faraday",
      "Georg Ohm",
      "Blaise Pascal",
    ],
    explanation:
      "Ba định luật chuyển động cổ điển được gọi là các định luật Newton.",
  },

  {
    id: "physics-history-newton-principia",
    topic: "mechanics",
    questionType: "history-work",
    difficulty: "hard",
    question:
      "Newton trình bày các định luật chuyển động trong tác phẩm nổi tiếng nào?",
    correctAnswer:
      "Principia Mathematica",
    distractors: [
      "On the Origin of Species",
      "Dialogue Concerning the Two Chief World Systems",
      "De revolutionibus orbium coelestium",
    ],
    explanation:
      "Newton trình bày cơ học của mình trong Philosophiae Naturalis Principia Mathematica.",
  },

  {
    id: "physics-history-newton-1687",
    topic: "mechanics",
    questionType: "history-year",
    difficulty: "hard",
    question:
      "Principia Mathematica của Isaac Newton được xuất bản lần đầu vào năm nào?",
    correctAnswer:
      "1687",
    distractors: [
      "1543",
      "1609",
      "1785",
    ],
    explanation:
      "Ấn bản đầu tiên của Principia được xuất bản năm 1687.",
  },

  /* =======================================================
     GALILEO - QUÁN TÍNH - RƠI TỰ DO
  ======================================================= */

  {
    id: "physics-history-galileo",
    topic: "mechanics",
    questionType: "scientist",
    difficulty: "medium",
    question:
      "Nhà khoa học nào có đóng góp quan trọng vào nghiên cứu chuyển động và rơi tự do trước Newton?",
    correctAnswer:
      "Galileo Galilei",
    distractors: [
      "James Watt",
      "André-Marie Ampère",
      "Heinrich Hertz",
    ],
    explanation:
      "Galileo có những nghiên cứu nền tảng về chuyển động, quán tính và rơi tự do.",
  },

  {
    id: "physics-theory-free-fall-vacuum",
    topic: "motion",
    questionType: "phenomenon",
    difficulty: "medium",
    question:
      "Trong chân không, nếu thả đồng thời một viên bi sắt và một vật nhẹ từ cùng độ cao thì điều gì xảy ra nếu bỏ qua các ảnh hưởng khác?",
    correctAnswer:
      "Chúng rơi với cùng gia tốc",
    distractors: [
      "Vật nặng luôn có gia tốc lớn hơn",
      "Vật nhẹ luôn có gia tốc lớn hơn",
      "Vật nhẹ đứng yên",
    ],
    explanation:
      "Trong chân không gần bề mặt Trái Đất, các vật rơi với cùng gia tốc trọng trường nếu bỏ qua các hiệu ứng khác.",
  },

  {
    id: "physics-theory-inertia-bus",
    topic: "mechanics",
    questionType: "real-life-phenomenon",
    difficulty: "easy",
    question:
      "Khi xe buýt đang chạy bất ngờ phanh mạnh, hành khách có xu hướng chúi về phía trước chủ yếu do hiện tượng nào?",
    correctAnswer:
      "Quán tính",
    distractors: [
      "Khúc xạ",
      "Cảm ứng điện từ",
      "Đối lưu",
    ],
    explanation:
      "Cơ thể có xu hướng duy trì trạng thái chuyển động trước đó do quán tính.",
  },

  {
    id: "physics-theory-seatbelt",
    topic: "mechanics",
    questionType: "application",
    difficulty: "medium",
    question:
      "Dây an toàn trên ô tô đặc biệt quan trọng khi xe phanh gấp vì nguyên nhân vật lý nào?",
    correctAnswer:
      "Cơ thể hành khách có quán tính",
    distractors: [
      "Trọng lượng hành khách biến mất",
      "Khối lượng xe trở về 0",
      "Không khí trong xe mất áp suất",
    ],
    explanation:
      "Khi xe giảm tốc đột ngột, cơ thể hành khách có xu hướng tiếp tục chuyển động về phía trước.",
  },

  /* =======================================================
     LỰC HẤP DẪN
  ======================================================= */

  {
    id: "physics-theory-gravity",
    topic: "mechanics",
    questionType: "concept",
    difficulty: "easy",
    question:
      "Lực hấp dẫn giữa hai vật có khối lượng là loại lực nào?",
    correctAnswer:
      "Lực hút",
    distractors: [
      "Luôn là lực đẩy",
      "Chỉ là lực ma sát",
      "Chỉ là lực đàn hồi",
    ],
    explanation:
      "Trong cơ học Newton, lực hấp dẫn giữa hai khối lượng là lực hút.",
  },

  {
    id: "physics-theory-gravity-distance",
    topic: "mechanics",
    questionType: "relationship",
    difficulty: "hard",
    question:
      "Theo định luật vạn vật hấp dẫn Newton, khi khoảng cách giữa hai vật tăng thì lực hấp dẫn giữa chúng nhìn chung thay đổi thế nào?",
    correctAnswer:
      "Giảm",
    distractors: [
      "Tăng",
      "Không bao giờ thay đổi",
      "Lập tức bằng vô hạn",
    ],
    explanation:
      "Lực hấp dẫn tỉ lệ nghịch với bình phương khoảng cách giữa hai khối lượng điểm.",
  },

  {
    id: "physics-theory-weight-mass",
    topic: "mechanics",
    questionType: "concept-comparison",
    difficulty: "medium",
    question:
      "Điểm khác nhau cơ bản giữa khối lượng và trọng lượng là gì?",
    correctAnswer:
      "Khối lượng đặc trưng lượng vật chất/quán tính, còn trọng lượng liên quan đến lực hấp dẫn tác dụng lên vật",
    distractors: [
      "Khối lượng và trọng lượng hoàn toàn giống nhau",
      "Khối lượng được đo bằng newton",
      "Trọng lượng luôn không đổi ở mọi thiên thể",
    ],
    explanation:
      "Khối lượng thường đo bằng kg, trong khi trọng lượng là lực và có đơn vị newton.",
  },

  /* =======================================================
     ARCHIMEDES - CHẤT LƯU
  ======================================================= */

  {
    id: "physics-history-archimedes",
    topic: "pressure",
    questionType: "scientist",
    difficulty: "easy",
    question:
      "Nguyên lý về lực đẩy của chất lưu được đặt theo tên nhà khoa học nào?",
    correctAnswer:
      "Archimedes",
    distractors: [
      "Isaac Newton",
      "Alessandro Volta",
      "Georg Ohm",
    ],
    explanation:
      "Nguyên lý Archimedes mô tả lực nổi tác dụng lên vật trong chất lưu.",
  },

  {
    id: "physics-theory-archimedes-direction",
    topic: "pressure",
    questionType: "force-direction",
    difficulty: "easy",
    question:
      "Lực đẩy Archimedes tác dụng lên vật ngập trong chất lỏng có phương chiều như thế nào?",
    correctAnswer:
      "Thẳng đứng hướng lên",
    distractors: [
      "Thẳng đứng hướng xuống",
      "Luôn nằm ngang",
      "Luôn cùng chiều chuyển động",
    ],
    explanation:
      "Hợp lực do áp suất chất lỏng tạo ra đối với vật ngập có chiều hướng lên.",
  },

  {
    id: "physics-theory-archimedes-magnitude",
    topic: "pressure",
    questionType: "law-statement",
    difficulty: "medium",
    question:
      "Theo nguyên lý Archimedes, độ lớn lực đẩy lên vật bằng đại lượng nào?",
    correctAnswer:
      "Trọng lượng phần chất lưu bị vật chiếm chỗ",
    distractors: [
      "Trọng lượng của toàn bộ đại dương",
      "Khối lượng của vật nhân với vận tốc",
      "Diện tích đáy của vật",
    ],
    explanation:
      "Lực nổi bằng trọng lượng của lượng chất lưu bị vật chiếm chỗ.",
  },

  {
    id: "physics-theory-ship-floating",
    topic: "pressure",
    questionType: "real-life-phenomenon",
    difficulty: "medium",
    question:
      "Một con tàu bằng thép có thể nổi trên nước chủ yếu vì sao?",
    correctAnswer:
      "Cấu trúc rỗng làm khối lượng riêng trung bình của tàu đủ nhỏ để đạt trạng thái nổi",
    distractors: [
      "Thép không chịu tác dụng của trọng lực",
      "Nước không tác dụng lực lên thép",
      "Động cơ tàu liên tục đẩy tàu lên trên",
    ],
    explanation:
      "Hình dạng và phần rỗng của tàu làm giảm khối lượng riêng trung bình, cho phép lực nổi cân bằng trọng lượng.",
  },

  {
    id: "physics-theory-salt-water-floating",
    topic: "pressure",
    questionType: "application",
    difficulty: "medium",
    question:
      "Một người thường dễ nổi hơn trong nước biển mặn so với nước ngọt chủ yếu vì sao?",
    correctAnswer:
      "Nước mặn có khối lượng riêng lớn hơn",
    distractors: [
      "Nước mặn không có trọng lực",
      "Nước ngọt không tạo lực đẩy",
      "Khối lượng người giảm khi xuống biển",
    ],
    explanation:
      "Với cùng thể tích chất lỏng bị chiếm chỗ, chất lỏng có khối lượng riêng lớn hơn tạo lực đẩy lớn hơn.",
  },

  {
    id: "physics-theory-submarine",
    topic: "pressure",
    questionType: "technology-application",
    difficulty: "medium",
    question:
      "Tàu ngầm điều chỉnh khả năng chìm và nổi chủ yếu bằng cách thay đổi yếu tố nào?",
    correctAnswer:
      "Lượng nước và không khí trong các két dằn",
    distractors: [
      "Màu sơn bên ngoài",
      "Tần số âm thanh của động cơ",
      "Nhiệt độ của thủy thủ",
    ],
    explanation:
      "Két dằn giúp thay đổi khối lượng và khối lượng riêng trung bình của tàu ngầm.",
  },

  /* =======================================================
     PASCAL - ÁP SUẤT
  ======================================================= */

  {
    id: "physics-history-pascal",
    topic: "pressure",
    questionType: "scientist",
    difficulty: "easy",
    question:
      "Đơn vị pascal (Pa) được đặt theo tên nhà khoa học nào?",
    correctAnswer:
      "Blaise Pascal",
    distractors: [
      "James Joule",
      "James Watt",
      "Heinrich Hertz",
    ],
    explanation:
      "Đơn vị SI của áp suất là pascal, ký hiệu Pa.",
  },

  {
    id: "physics-theory-pressure-formula",
    topic: "pressure",
    questionType: "formula-identification",
    difficulty: "easy",
    question:
      "Công thức cơ bản tính áp suất do lực vuông góc tác dụng lên một bề mặt là gì?",
    correctAnswer:
      "p = F/S",
    distractors: [
      "p = F × S",
      "p = S/F",
      "p = m × v",
    ],
    explanation:
      "Áp suất bằng độ lớn áp lực chia cho diện tích chịu lực.",
  },

  {
    id: "physics-theory-knife",
    topic: "pressure",
    questionType: "real-life-phenomenon",
    difficulty: "easy",
    question:
      "Tại sao dao sắc thường cắt vật dễ hơn dao cùn khi tác dụng cùng một lực?",
    correctAnswer:
      "Lưỡi sắc có diện tích tiếp xúc nhỏ hơn nên tạo áp suất lớn hơn",
    distractors: [
      "Dao sắc có trọng lực bằng 0",
      "Dao sắc làm vật mất khối lượng",
      "Dao sắc luôn có nhiệt độ cao hơn",
    ],
    explanation:
      "Với cùng lực, diện tích tiếp xúc càng nhỏ thì áp suất càng lớn.",
  },

  {
    id: "physics-theory-snowshoe",
    topic: "pressure",
    questionType: "real-life-phenomenon",
    difficulty: "easy",
    question:
      "Giày đi tuyết thường có bản rộng nhằm mục đích vật lý nào?",
    correctAnswer:
      "Tăng diện tích tiếp xúc để giảm áp suất lên tuyết",
    distractors: [
      "Tăng trọng lượng người",
      "Làm tuyết nóng lên",
      "Tăng gia tốc trọng trường",
    ],
    explanation:
      "Diện tích tiếp xúc lớn hơn giúp giảm áp suất lên mặt tuyết.",
  },

  {
    id: "physics-theory-hydraulic",
    topic: "pressure",
    questionType: "technology-application",
    difficulty: "medium",
    question:
      "Máy ép thủy lực hoạt động dựa chủ yếu trên nguyên lý nào?",
    correctAnswer:
      "Nguyên lý Pascal",
    distractors: [
      "Định luật phản xạ",
      "Hiệu ứng Doppler",
      "Định luật Hooke",
    ],
    explanation:
      "Nguyên lý Pascal là nền tảng của nhiều hệ thống thủy lực.",
  },

  /* =======================================================
     CÔNG - NĂNG LƯỢNG - CÔNG SUẤT
  ======================================================= */

  {
    id: "physics-theory-work-unit",
    topic: "energy",
    questionType: "unit",
    difficulty: "easy",
    question:
      "Đơn vị SI của công và năng lượng là gì?",
    correctAnswer:
      "Joule",
    distractors: [
      "Watt",
      "Pascal",
      "Ampere",
    ],
    explanation:
      "Công và năng lượng được đo bằng joule, ký hiệu J.",
  },

  {
    id: "physics-history-joule",
    topic: "energy",
    questionType: "scientist",
    difficulty: "medium",
    question:
      "Đơn vị joule được đặt theo tên nhà vật lý nào?",
    correctAnswer:
      "James Prescott Joule",
    distractors: [
      "James Watt",
      "Georg Ohm",
      "Charles-Augustin de Coulomb",
    ],
    explanation:
      "Đơn vị năng lượng joule được đặt theo tên James Prescott Joule.",
  },

  {
    id: "physics-theory-power-unit",
    topic: "energy",
    questionType: "unit",
    difficulty: "easy",
    question:
      "Đơn vị SI của công suất là gì?",
    correctAnswer:
      "Watt",
    distractors: [
      "Joule",
      "Newton",
      "Tesla",
    ],
    explanation:
      "Công suất được đo bằng watt, ký hiệu W.",
  },

  {
    id: "physics-history-watt",
    topic: "energy",
    questionType: "scientist",
    difficulty: "easy",
    question:
      "Đơn vị watt được đặt theo tên ai?",
    correctAnswer:
      "James Watt",
    distractors: [
      "Isaac Newton",
      "Michael Faraday",
      "Blaise Pascal",
    ],
    explanation:
      "Đơn vị công suất watt được đặt theo tên kỹ sư James Watt.",
  },

  {
    id: "physics-theory-energy-conservation",
    topic: "energy",
    questionType: "law-statement",
    difficulty: "medium",
    question:
      "Định luật bảo toàn năng lượng phát biểu ý chính nào?",
    correctAnswer:
      "Năng lượng không tự sinh ra hoặc tự mất đi mà có thể chuyển hóa hoặc truyền từ hệ này sang hệ khác",
    distractors: [
      "Năng lượng luôn tăng theo thời gian",
      "Năng lượng chỉ tồn tại dưới dạng động năng",
      "Mọi vật đứng yên đều không có năng lượng",
    ],
    explanation:
      "Trong một hệ cô lập, tổng năng lượng được bảo toàn.",
  },

  {
    id: "physics-theory-kinetic-energy",
    topic: "energy",
    questionType: "concept",
    difficulty: "easy",
    question:
      "Động năng là năng lượng gắn với yếu tố nào của vật?",
    correctAnswer:
      "Chuyển động",
    distractors: [
      "Màu sắc",
      "Tên gọi",
      "Thành phần hóa học duy nhất",
    ],
    explanation:
      "Một vật có động năng do trạng thái chuyển động của nó.",
  },

  {
    id: "physics-theory-gravitational-potential",
    topic: "energy",
    questionType: "concept",
    difficulty: "easy",
    question:
      "Thế năng trọng trường gần mặt đất của vật phụ thuộc vào yếu tố nào?",
    correctAnswer:
      "Khối lượng, gia tốc trọng trường và độ cao mốc",
    distractors: [
      "Chỉ màu sắc của vật",
      "Chỉ nhiệt độ không khí",
      "Chỉ diện tích bề mặt",
    ],
    explanation:
      "Gần mặt đất, thế năng trọng trường thường được biểu diễn bằng mgh với mốc thế năng đã chọn.",
  },

  {
    id: "physics-theory-roller-coaster",
    topic: "energy",
    questionType: "real-life-phenomenon",
    difficulty: "medium",
    question:
      "Khi tàu lượn lao từ vị trí cao xuống thấp và bỏ qua ma sát, sự chuyển hóa năng lượng chủ yếu là gì?",
    correctAnswer:
      "Thế năng chuyển thành động năng",
    distractors: [
      "Động năng chuyển hoàn toàn thành khối lượng",
      "Năng lượng biến mất",
      "Điện năng chuyển thành năng lượng hạt nhân",
    ],
    explanation:
      "Khi độ cao giảm, thế năng trọng trường giảm và động năng tăng.",
  },

  /* =======================================================
     ĐIỆN HỌC - OHM
  ======================================================= */

  {
    id: "physics-history-ohm",
    topic: "electricity",
    questionType: "scientist",
    difficulty: "easy",
    question:
      "Định luật Ohm được đặt theo tên nhà vật lý nào?",
    correctAnswer:
      "Georg Simon Ohm",
    distractors: [
      "Isaac Newton",
      "James Watt",
      "Galileo Galilei",
    ],
    explanation:
      "Georg Simon Ohm nghiên cứu mối quan hệ giữa hiệu điện thế, dòng điện và điện trở.",
  },

  {
    id: "physics-theory-ohm-law",
    topic: "electricity",
    questionType: "formula-identification",
    difficulty: "easy",
    question:
      "Đối với một điện trở ohmic trong điều kiện thích hợp, công thức nào biểu diễn định luật Ohm?",
    correctAnswer:
      "U = IR",
    distractors: [
      "U = I/R",
      "U = R/I",
      "U = I + R",
    ],
    explanation:
      "Định luật Ohm thường được viết U = IR.",
  },

  {
    id: "physics-theory-current-unit",
    topic: "electricity",
    questionType: "unit",
    difficulty: "easy",
    question:
      "Đơn vị SI của cường độ dòng điện là gì?",
    correctAnswer:
      "Ampere",
    distractors: [
      "Volt",
      "Ohm",
      "Watt",
    ],
    explanation:
      "Cường độ dòng điện có đơn vị ampere, ký hiệu A.",
  },

  {
    id: "physics-history-ampere",
    topic: "electricity",
    questionType: "scientist",
    difficulty: "medium",
    question:
      "Đơn vị ampere được đặt theo tên nhà khoa học nào?",
    correctAnswer:
      "André-Marie Ampère",
    distractors: [
      "Alessandro Volta",
      "James Joule",
      "Heinrich Hertz",
    ],
    explanation:
      "Ampere được đặt theo tên nhà vật lý André-Marie Ampère.",
  },

  {
    id: "physics-theory-voltage-unit",
    topic: "electricity",
    questionType: "unit",
    difficulty: "easy",
    question:
      "Đơn vị SI của hiệu điện thế là gì?",
    correctAnswer:
      "Volt",
    distractors: [
      "Ampere",
      "Ohm",
      "Pascal",
    ],
    explanation:
      "Hiệu điện thế được đo bằng volt, ký hiệu V.",
  },

  {
    id: "physics-history-volta",
    topic: "electricity",
    questionType: "scientist",
    difficulty: "medium",
    question:
      "Đơn vị volt được đặt theo tên nhà khoa học nào?",
    correctAnswer:
      "Alessandro Volta",
    distractors: [
      "Georg Ohm",
      "Isaac Newton",
      "Blaise Pascal",
    ],
    explanation:
      "Volt được đặt theo tên Alessandro Volta.",
  },

  {
    id: "physics-theory-resistance-unit",
    topic: "electricity",
    questionType: "unit",
    difficulty: "easy",
    question:
      "Đơn vị của điện trở là gì?",
    correctAnswer:
      "Ohm",
    distractors: [
      "Volt",
      "Ampere",
      "Joule",
    ],
    explanation:
      "Điện trở có đơn vị ohm, ký hiệu Ω.",
  },

  {
    id: "physics-theory-conductor",
    topic: "electricity",
    questionType: "material-property",
    difficulty: "easy",
    question:
      "Vật liệu nào sau đây thường dẫn điện tốt?",
    correctAnswer:
      "Đồng",
    distractors: [
      "Cao su",
      "Thủy tinh khô",
      "Nhựa",
    ],
    explanation:
      "Đồng là kim loại có khả năng dẫn điện tốt và được sử dụng rộng rãi trong dây điện.",
  },

  {
    id: "physics-theory-insulator",
    topic: "electricity",
    questionType: "material-property",
    difficulty: "easy",
    question:
      "Vật liệu nào thường được dùng làm lớp cách điện bên ngoài dây dẫn?",
    correctAnswer:
      "Nhựa",
    distractors: [
      "Đồng",
      "Nhôm",
      "Bạc",
    ],
    explanation:
      "Nhiều loại nhựa có điện trở suất cao và được sử dụng làm vật liệu cách điện.",
  },

  /* =======================================================
     FARADAY - ĐIỆN TỪ
  ======================================================= */

  {
    id: "physics-history-faraday",
    topic: "electricity",
    questionType: "scientist",
    difficulty: "medium",
    question:
      "Nhà khoa học nào nổi tiếng với các nghiên cứu về cảm ứng điện từ?",
    correctAnswer:
      "Michael Faraday",
    distractors: [
      "Isaac Newton",
      "Blaise Pascal",
      "James Watt",
    ],
    explanation:
      "Michael Faraday có những đóng góp nền tảng cho điện từ học, đặc biệt là cảm ứng điện từ.",
  },

  {
    id: "physics-theory-generator",
    topic: "electricity",
    questionType: "technology-application",
    difficulty: "medium",
    question:
      "Máy phát điện hoạt động dựa chủ yếu trên hiện tượng vật lý nào?",
    correctAnswer:
      "Cảm ứng điện từ",
    distractors: [
      "Khúc xạ ánh sáng",
      "Nở vì nhiệt",
      "Lực đẩy Archimedes",
    ],
    explanation:
      "Máy phát điện tạo suất điện động nhờ hiện tượng cảm ứng điện từ.",
  },

  {
    id: "physics-theory-motor",
    topic: "electricity",
    questionType: "technology-application",
    difficulty: "medium",
    question:
      "Động cơ điện có chức năng chuyển đổi năng lượng chủ yếu theo hướng nào?",
    correctAnswer:
      "Điện năng thành cơ năng",
    distractors: [
      "Cơ năng thành điện năng duy nhất",
      "Nhiệt năng thành khối lượng",
      "Quang năng thành năng lượng hạt nhân",
    ],
    explanation:
      "Động cơ điện sử dụng tương tác điện từ để tạo chuyển động cơ học.",
  },

  /* =======================================================
     NHIỆT HỌC
  ======================================================= */

  {
    id: "physics-theory-temperature",
    topic: "heat",
    questionType: "concept",
    difficulty: "easy",
    question:
      "Nhiệt độ là đại lượng dùng để mô tả chủ yếu điều gì?",
    correctAnswer:
      "Mức độ nóng lạnh và trạng thái nhiệt của vật",
    distractors: [
      "Khối lượng của vật",
      "Điện tích của vật",
      "Độ cao của vật",
    ],
    explanation:
      "Nhiệt độ đặc trưng cho trạng thái nhiệt của một hệ.",
  },

  {
    id: "physics-theory-heat-transfer",
    topic: "heat",
    questionType: "concept",
    difficulty: "easy",
    question:
      "Nhiệt tự truyền giữa hai vật tiếp xúc theo chiều nào nếu không có tác động khác?",
    correctAnswer:
      "Từ vật có nhiệt độ cao hơn sang vật có nhiệt độ thấp hơn",
    distractors: [
      "Từ lạnh sang nóng một cách tự phát",
      "Luôn từ vật nhẹ sang vật nặng",
      "Luôn từ vật nhỏ sang vật lớn",
    ],
    explanation:
      "Trao đổi nhiệt tự phát diễn ra từ nơi có nhiệt độ cao hơn sang nơi có nhiệt độ thấp hơn.",
  },

  {
    id: "physics-theory-conduction",
    topic: "heat",
    questionType: "heat-transfer-mode",
    difficulty: "easy",
    question:
      "Hình thức truyền nhiệt đặc trưng trong một thanh kim loại được nung nóng ở một đầu là gì?",
    correctAnswer:
      "Dẫn nhiệt",
    distractors: [
      "Khúc xạ",
      "Cảm ứng điện từ",
      "Phản xạ toàn phần",
    ],
    explanation:
      "Năng lượng nhiệt truyền dọc thanh kim loại chủ yếu bằng dẫn nhiệt.",
  },

  {
    id: "physics-theory-convection",
    topic: "heat",
    questionType: "heat-transfer-mode",
    difficulty: "medium",
    question:
      "Đối lưu xảy ra chủ yếu trong môi trường nào?",
    correctAnswer:
      "Chất lỏng và chất khí",
    distractors: [
      "Chỉ trong chân không",
      "Chỉ trong kim loại rắn",
      "Chỉ trong thủy tinh",
    ],
    explanation:
      "Đối lưu gắn với chuyển động khối của chất lưu.",
  },

  {
    id: "physics-theory-radiation",
    topic: "heat",
    questionType: "heat-transfer-mode",
    difficulty: "medium",
    question:
      "Năng lượng từ Mặt Trời truyền qua khoảng không tới Trái Đất chủ yếu bằng cách nào?",
    correctAnswer:
      "Bức xạ điện từ",
    distractors: [
      "Dẫn nhiệt qua không khí giữa Mặt Trời và Trái Đất",
      "Đối lưu trong chân không",
      "Dòng điện trực tiếp",
    ],
    explanation:
      "Bức xạ điện từ có thể truyền qua chân không.",
  },

  {
    id: "physics-theory-expansion",
    topic: "heat",
    questionType: "real-life-phenomenon",
    difficulty: "medium",
    question:
      "Tại sao cầu thép hoặc đường ray thường cần khe co giãn?",
    correctAnswer:
      "Vật liệu thay đổi kích thước khi nhiệt độ thay đổi",
    distractors: [
      "Kim loại mất trọng lượng vào mùa hè",
      "Trọng lực biến mất khi nóng",
      "Kim loại chuyển thành chất khí mỗi ngày",
    ],
    explanation:
      "Sự nở vì nhiệt có thể gây ứng suất lớn nếu kết cấu không có khoảng cho phép giãn nở.",
  },

  /* =======================================================
     QUANG HỌC
  ======================================================= */

  {
    id: "physics-theory-light-speed-medium",
    topic: "optics",
    questionType: "concept",
    difficulty: "medium",
    question:
      "Ánh sáng truyền nhanh nhất trong môi trường nào trong các lựa chọn thông thường?",
    correctAnswer:
      "Chân không",
    distractors: [
      "Nước",
      "Thủy tinh",
      "Kim cương",
    ],
    explanation:
      "Tốc độ ánh sáng trong chân không là tốc độ cực đại của ánh sáng.",
  },

  {
    id: "physics-theory-reflection",
    topic: "optics",
    questionType: "law-statement",
    difficulty: "easy",
    question:
      "Theo định luật phản xạ ánh sáng, góc phản xạ có quan hệ thế nào với góc tới?",
    correctAnswer:
      "Bằng góc tới",
    distractors: [
      "Luôn gấp đôi góc tới",
      "Luôn bằng 0°",
      "Không liên quan đến góc tới",
    ],
    explanation:
      "Góc phản xạ bằng góc tới khi các góc được đo so với pháp tuyến.",
  },

  {
    id: "physics-theory-plane-mirror",
    topic: "optics",
    questionType: "image-property",
    difficulty: "easy",
    question:
      "Ảnh của vật tạo bởi gương phẳng có tính chất nào?",
    correctAnswer:
      "Ảnh ảo, cùng chiều và có kích thước bằng vật",
    distractors: [
      "Luôn là ảnh thật",
      "Luôn nhỏ hơn vật",
      "Luôn lộn ngược theo phương thẳng đứng",
    ],
    explanation:
      "Gương phẳng tạo ảnh ảo đối xứng với vật qua mặt gương.",
  },

  {
    id: "physics-theory-refraction",
    topic: "optics",
    questionType: "phenomenon",
    difficulty: "medium",
    question:
      "Hiện tượng tia sáng đổi hướng khi truyền xiên qua mặt phân cách giữa hai môi trường trong suốt được gọi là gì?",
    correctAnswer:
      "Khúc xạ ánh sáng",
    distractors: [
      "Cảm ứng điện từ",
      "Đối lưu",
      "Quán tính",
    ],
    explanation:
      "Sự thay đổi tốc độ truyền ánh sáng giữa hai môi trường có thể làm tia sáng đổi hướng.",
  },

  {
    id: "physics-theory-pencil-water",
    topic: "optics",
    questionType: "real-life-phenomenon",
    difficulty: "easy",
    question:
      "Một chiếc đũa cắm nghiêng trong cốc nước trông như bị gãy tại mặt nước chủ yếu do hiện tượng nào?",
    correctAnswer:
      "Khúc xạ ánh sáng",
    distractors: [
      "Cộng hưởng âm",
      "Quán tính",
      "Cảm ứng điện từ",
    ],
    explanation:
      "Ánh sáng đổi hướng khi đi từ nước sang không khí khiến vị trí ảnh quan sát bị thay đổi.",
  },

  {
    id: "physics-theory-rainbow",
    topic: "optics",
    questionType: "natural-phenomenon",
    difficulty: "medium",
    question:
      "Cầu vồng hình thành chủ yếu do ánh sáng Mặt Trời trải qua những hiện tượng nào trong các giọt nước?",
    correctAnswer:
      "Khúc xạ, phản xạ bên trong và tán sắc",
    distractors: [
      "Chỉ dẫn nhiệt",
      "Chỉ cảm ứng điện từ",
      "Chỉ đối lưu",
    ],
    explanation:
      "Ánh sáng bị khúc xạ và tán sắc khi vào giọt nước, phản xạ bên trong rồi khúc xạ khi đi ra.",
  },

  {
    id: "physics-theory-prism",
    topic: "optics",
    questionType: "experiment",
    difficulty: "medium",
    question:
      "Lăng kính có thể tách ánh sáng trắng thành nhiều màu chủ yếu do hiện tượng nào?",
    correctAnswer:
      "Tán sắc ánh sáng",
    distractors: [
      "Đối lưu",
      "Cảm ứng điện từ",
      "Lực nổi",
    ],
    explanation:
      "Chiết suất phụ thuộc bước sóng khiến các thành phần màu bị lệch khác nhau.",
  },

  /* =======================================================
     ÂM HỌC
  ======================================================= */

  {
    id: "physics-theory-sound-source",
    topic: "sound",
    questionType: "concept",
    difficulty: "easy",
    question:
      "Nguồn âm phát ra âm thanh khi nó đang làm gì?",
    correctAnswer:
      "Dao động",
    distractors: [
      "Luôn đứng yên tuyệt đối",
      "Mất hoàn toàn khối lượng",
      "Phát ra ánh sáng",
    ],
    explanation:
      "Âm thanh được tạo ra bởi các dao động cơ học của nguồn âm.",
  },

  {
    id: "physics-theory-sound-vacuum",
    topic: "sound",
    questionType: "concept",
    difficulty: "easy",
    question:
      "Âm thanh có truyền được trong chân không lý tưởng không?",
    correctAnswer:
      "Không",
    distractors: [
      "Có, nhanh hơn ánh sáng",
      "Có, nhưng chỉ vào ban đêm",
      "Có, nếu âm đủ lớn",
    ],
    explanation:
      "Sóng âm cơ học cần môi trường vật chất để truyền.",
  },

  {
    id: "physics-theory-pitch",
    topic: "sound",
    questionType: "wave-property",
    difficulty: "easy",
    question:
      "Độ cao của âm liên hệ chủ yếu với đại lượng nào?",
    correctAnswer:
      "Tần số",
    distractors: [
      "Khối lượng người nghe",
      "Áp suất khí quyển duy nhất",
      "Màu của nguồn âm",
    ],
    explanation:
      "Tần số lớn hơn thường được cảm nhận là âm cao hơn.",
  },

  {
    id: "physics-theory-loudness",
    topic: "sound",
    questionType: "wave-property",
    difficulty: "medium",
    question:
      "Trong mô hình sóng đơn giản, âm nghe lớn hơn thường liên quan đến yếu tố nào tăng?",
    correctAnswer:
      "Biên độ dao động",
    distractors: [
      "Khối lượng Trái Đất",
      "Điện trở dây dẫn",
      "Chiết suất của kính",
    ],
    explanation:
      "Biên độ dao động lớn hơn thường tương ứng với cường độ âm lớn hơn.",
  },

  {
    id: "physics-theory-echo",
    topic: "sound",
    questionType: "phenomenon",
    difficulty: "easy",
    question:
      "Tiếng vang là kết quả chủ yếu của hiện tượng nào?",
    correctAnswer:
      "Phản xạ âm",
    distractors: [
      "Khúc xạ ánh sáng",
      "Cảm ứng điện từ",
      "Nở vì nhiệt",
    ],
    explanation:
      "Sóng âm phản xạ từ bề mặt ở xa có thể quay lại tai sau âm trực tiếp.",
  },

  {
    id: "physics-theory-sonar",
    topic: "sound",
    questionType: "technology-application",
    difficulty: "medium",
    question:
      "SONAR xác định khoảng cách đến vật dưới nước chủ yếu dựa vào loại sóng nào?",
    correctAnswer:
      "Sóng âm",
    distractors: [
      "Sóng ánh sáng nhìn thấy duy nhất",
      "Dòng điện một chiều",
      "Dòng đối lưu",
    ],
    explanation:
      "SONAR phát sóng âm và phân tích tín hiệu phản xạ trở lại.",
  },

  {
    id: "physics-theory-ultrasound",
    topic: "sound",
    questionType: "application",
    difficulty: "medium",
    question:
      "Siêu âm là âm có tần số như thế nào so với giới hạn nghe thông thường của con người?",
    correctAnswer:
      "Cao hơn giới hạn nghe",
    distractors: [
      "Luôn bằng 0 Hz",
      "Thấp hơn mọi âm nghe được",
      "Không có tần số",
    ],
    explanation:
      "Siêu âm có tần số cao hơn vùng nghe thông thường của con người.",
  },

  /* =======================================================
     SÓNG - HERTZ
  ======================================================= */

  {
    id: "physics-theory-frequency-unit",
    topic: "sound",
    questionType: "unit",
    difficulty: "easy",
    question:
      "Đơn vị SI của tần số là gì?",
    correctAnswer:
      "Hertz",
    distractors: [
      "Newton",
      "Joule",
      "Pascal",
    ],
    explanation:
      "Tần số được đo bằng hertz, ký hiệu Hz.",
  },

  {
    id: "physics-history-hertz",
    topic: "sound",
    questionType: "scientist",
    difficulty: "medium",
    question:
      "Đơn vị hertz được đặt theo tên nhà vật lý nào?",
    correctAnswer:
      "Heinrich Hertz",
    distractors: [
      "James Watt",
      "Georg Ohm",
      "Blaise Pascal",
    ],
    explanation:
      "Đơn vị hertz được đặt theo tên Heinrich Rudolf Hertz.",
  },

  /* =======================================================
     CHUYỂN ĐỘNG
  ======================================================= */

  {
    id: "physics-theory-speed",
    topic: "motion",
    questionType: "definition",
    difficulty: "easy",
    question:
      "Tốc độ trung bình được xác định bằng đại lượng nào chia cho thời gian?",
    correctAnswer:
      "Quãng đường đi được",
    distractors: [
      "Khối lượng",
      "Nhiệt lượng",
      "Điện trở",
    ],
    explanation:
      "Tốc độ trung bình theo quãng đường bằng tổng quãng đường chia tổng thời gian.",
  },

  {
    id: "physics-theory-velocity-vector",
    topic: "motion",
    questionType: "concept",
    difficulty: "medium",
    question:
      "Vận tốc là đại lượng thuộc loại nào?",
    correctAnswer:
      "Đại lượng vectơ",
    distractors: [
      "Đại lượng không có đơn vị và không có hướng",
      "Một loại năng lượng",
      "Một loại lực",
    ],
    explanation:
      "Vận tốc có cả độ lớn và hướng.",
  },

  {
    id: "physics-theory-acceleration",
    topic: "motion",
    questionType: "definition",
    difficulty: "medium",
    question:
      "Gia tốc mô tả điều gì?",
    correctAnswer:
      "Mức độ thay đổi vận tốc theo thời gian",
    distractors: [
      "Khối lượng trên một đơn vị thể tích",
      "Năng lượng trên một đơn vị thời gian",
      "Lực trên một đơn vị diện tích",
    ],
    explanation:
      "Gia tốc là tốc độ thay đổi của vectơ vận tốc theo thời gian.",
  },

  {
    id: "physics-theory-uniform-motion",
    topic: "motion",
    questionType: "definition",
    difficulty: "easy",
    question:
      "Trong chuyển động thẳng đều, vận tốc của vật có đặc điểm nào?",
    correctAnswer:
      "Không đổi",
    distractors: [
      "Luôn tăng",
      "Luôn giảm",
      "Luôn bằng gia tốc",
    ],
    explanation:
      "Chuyển động thẳng đều có vectơ vận tốc không đổi.",
  },

  /* =======================================================
     ĐƠN VỊ VẬT LÝ
  ======================================================= */

  {
    id: "physics-unit-force",
    topic: "mechanics",
    questionType: "unit-identification",
    difficulty: "easy",
    question:
      "Đơn vị SI của lực là gì?",
    correctAnswer:
      "Newton",
    distractors: [
      "Joule",
      "Watt",
      "Pascal",
    ],
    explanation:
      "Lực được đo bằng newton, ký hiệu N.",
  },

  {
    id: "physics-unit-pressure",
    topic: "pressure",
    questionType: "unit-identification",
    difficulty: "easy",
    question:
      "Đơn vị SI của áp suất là gì?",
    correctAnswer:
      "Pascal",
    distractors: [
      "Newton",
      "Volt",
      "Hertz",
    ],
    explanation:
      "Áp suất được đo bằng pascal, ký hiệu Pa.",
  },

  {
    id: "physics-unit-energy",
    topic: "energy",
    questionType: "unit-identification",
    difficulty: "easy",
    question:
      "Đơn vị SI nào dùng cho năng lượng?",
    correctAnswer:
      "Joule",
    distractors: [
      "Watt",
      "Ohm",
      "Ampere",
    ],
    explanation:
      "Đơn vị SI của năng lượng là joule.",
  },

  {
    id: "physics-unit-power",
    topic: "energy",
    questionType: "unit-identification",
    difficulty: "easy",
    question:
      "Đại lượng nào được đo bằng watt?",
    correctAnswer:
      "Công suất",
    distractors: [
      "Lực",
      "Áp suất",
      "Điện trở",
    ],
    explanation:
      "Watt là đơn vị SI của công suất.",
  },

  {
    id: "physics-unit-hertz",
    topic: "sound",
    questionType: "unit-identification",
    difficulty: "easy",
    question:
      "Đại lượng nào được đo bằng hertz?",
    correctAnswer:
      "Tần số",
    distractors: [
      "Năng lượng",
      "Lực",
      "Áp suất",
    ],
    explanation:
      "Hertz biểu thị số chu kỳ hoặc dao động trong một giây.",
  },

  /* =======================================================
     CÂU HỎI TỔNG HỢP / NHẬN BIẾT HIỆN TƯỢNG
  ======================================================= */

  {
    id: "physics-application-parachute",
    topic: "mechanics",
    questionType: "real-life-explanation",
    difficulty: "medium",
    question:
      "Dù của người nhảy dù được thiết kế có diện tích lớn chủ yếu nhằm mục đích gì?",
    correctAnswer:
      "Tăng lực cản của không khí",
    distractors: [
      "Loại bỏ hoàn toàn trọng lực",
      "Làm khối lượng người bằng 0",
      "Tăng gia tốc rơi tự do",
    ],
    explanation:
      "Diện tích dù lớn giúp tăng lực cản không khí và làm giảm tốc độ rơi.",
  },

  {
    id: "physics-application-bike-brake",
    topic: "mechanics",
    questionType: "real-life-explanation",
    difficulty: "easy",
    question:
      "Phanh xe đạp làm xe chậm lại chủ yếu nhờ loại lực nào?",
    correctAnswer:
      "Lực ma sát",
    distractors: [
      "Lực đẩy Archimedes",
      "Lực điện",
      "Lực hướng tâm từ Mặt Trời",
    ],
    explanation:
      "Hệ thống phanh tạo ma sát giúp giảm chuyển động của bánh xe.",
  },

  {
    id: "physics-application-oil",
    topic: "mechanics",
    questionType: "real-life-explanation",
    difficulty: "easy",
    question:
      "Dầu bôi trơn được sử dụng giữa các bộ phận máy chuyển động chủ yếu để làm gì?",
    correctAnswer:
      "Giảm ma sát và mài mòn",
    distractors: [
      "Tăng trọng lực",
      "Tăng điện tích hạt nhân",
      "Làm khối lượng máy tăng liên tục",
    ],
    explanation:
      "Chất bôi trơn tạo lớp ngăn cách giúp giảm ma sát trực tiếp giữa các bề mặt.",
  },

  {
    id: "physics-application-ball-bearing",
    topic: "mechanics",
    questionType: "technology-application",
    difficulty: "medium",
    question:
      "Ổ bi giúp các bộ phận quay dễ dàng hơn chủ yếu bằng cách nào?",
    correctAnswer:
      "Giảm ma sát trượt bằng chuyển động lăn",
    distractors: [
      "Tăng khối lượng bộ phận",
      "Loại bỏ trọng lực",
      "Tăng nhiệt độ vô hạn",
    ],
    explanation:
      "Ma sát lăn thường nhỏ hơn ma sát trượt trong nhiều điều kiện.",
  },

  {
    id: "physics-application-thermos",
    topic: "heat",
    questionType: "technology-application",
    difficulty: "medium",
    question:
      "Bình giữ nhiệt được thiết kế nhằm hạn chế điều gì?",
    correctAnswer:
      "Sự truyền nhiệt giữa bên trong và môi trường",
    distractors: [
      "Lực hấp dẫn",
      "Điện tích của nước",
      "Khối lượng phân tử",
    ],
    explanation:
      "Bình giữ nhiệt hạn chế dẫn nhiệt, đối lưu và bức xạ ở các mức độ khác nhau.",
  },

  {
    id: "physics-application-black-surface",
    topic: "heat",
    questionType: "material-property",
    difficulty: "medium",
    question:
      "Trong nhiều điều kiện, bề mặt tối và mờ thường có khả năng hấp thụ bức xạ nhiệt như thế nào so với bề mặt sáng bóng?",
    correctAnswer:
      "Tốt hơn",
    distractors: [
      "Luôn kém hơn",
      "Hoàn toàn không hấp thụ",
      "Không bao giờ phát bức xạ",
    ],
    explanation:
      "Bề mặt tối, mờ thường hấp thụ và phát bức xạ nhiệt hiệu quả hơn bề mặt sáng bóng.",
  },

  {
    id: "physics-application-lightning-rod",
    topic: "electricity",
    questionType: "technology-application",
    difficulty: "medium",
    question:
      "Cột thu lôi trên công trình có mục đích chính nào?",
    correctAnswer:
      "Tạo đường dẫn có kiểm soát cho dòng điện sét xuống đất",
    distractors: [
      "Ngăn mọi đám mây hình thành",
      "Làm sét biến thành ánh sáng Mặt Trời",
      "Làm công trình mất khối lượng",
    ],
    explanation:
      "Hệ thống chống sét được thiết kế để dẫn dòng điện sét theo đường an toàn xuống đất.",
  },

  {
    id: "physics-application-fuse",
    topic: "electricity",
    questionType: "safety-application",
    difficulty: "medium",
    question:
      "Cầu chì trong mạch điện có chức năng chính gì?",
    correctAnswer:
      "Ngắt mạch khi dòng điện vượt mức an toàn",
    distractors: [
      "Tăng điện áp vô hạn",
      "Tạo năng lượng miễn phí",
      "Biến dòng điện thành trọng lực",
    ],
    explanation:
      "Cầu chì nóng chảy khi dòng điện quá lớn, giúp bảo vệ mạch.",
  },

  {
    id: "physics-application-bird-wire",
    topic: "electricity",
    questionType: "concept-reasoning",
    difficulty: "hard",
    question:
      "Một con chim đậu trên một dây điện duy nhất thường không bị điện giật mạnh nếu hai chân gần như cùng điện thế chủ yếu vì sao?",
    correctAnswer:
      "Hiệu điện thế giữa hai chân rất nhỏ nên dòng qua cơ thể nhỏ",
    distractors: [
      "Chim hoàn toàn không dẫn điện",
      "Dây điện không có electron",
      "Trọng lực triệt tiêu điện trường",
    ],
    explanation:
      "Dòng điện qua cơ thể phụ thuộc vào hiệu điện thế giữa các điểm tiếp xúc và điện trở của cơ thể.",
  },
];

/* =========================================================
   GENERATOR LÝ THUYẾT
========================================================= */

function generatePhysicsTheoryQuestions() {
  return physicsTheoryBank.map(
    (item): QuizQuestion =>
      createQuestion({
        id: item.id,
        topic: item.topic,

        /*
         * Nếu QuizQuestion của mày đã có
         * questionType thì giữ dòng này.
         *
         * Nếu TypeScript báo:
         * questionType does not exist...
         *
         * thì thêm questionType vào types.ts.
         */
        questionType:
          item.questionType,

        difficulty:
          item.difficulty,

        question:
          item.question,

        correctAnswer:
          item.correctAnswer,

        distractors:
          item.distractors,

        explanation:
          item.explanation,

        fact:
          item.fact,
      }),
  );
}

/* =========================================================
   EXPORT
========================================================= */
export const physicsQuestions: QuizQuestion[] = [
  /*
   * NGÂN HÀNG LÝ THUYẾT
   *
   * Chỉ sử dụng generatePhysicsTheoryQuestions().
   * Không gọi generateTheoryQuestions() ở đây nữa
   * vì hai bộ lý thuyết có thể chứa các câu trùng nhau.
   */
  ...generatePhysicsTheoryQuestions(),

  // =====================================================
  // CƠ HỌC
  // =====================================================
  ...generateForceQuestions(),
  ...generateMassQuestions(),
  ...generateAccelerationQuestions(),
  ...generateWeightQuestions(),
  ...generateDensityQuestions(),

  // =====================================================
  // CHUYỂN ĐỘNG
  // =====================================================
  ...generateDistanceQuestions(),
  ...generateSpeedQuestions(),
  ...generateTravelTimeQuestions(),
  ...generateSpeedConversionQuestions(),
  ...generateMotionAccelerationQuestions(),

  // =====================================================
  // NĂNG LƯỢNG
  // =====================================================
  ...generateWorkQuestions(),
  ...generatePowerQuestions(),
  ...generateKineticEnergyQuestions(),
  ...generatePotentialEnergyQuestions(),

  // =====================================================
  // ĐIỆN HỌC
  // =====================================================
  ...generateOhmVoltageQuestions(),
  ...generateOhmCurrentQuestions(),
  ...generateOhmResistanceQuestions(),
  ...generateSeriesResistanceQuestions(),
  ...generateParallelResistanceQuestions(),
  ...generateElectricPowerQuestions(),

  // =====================================================
  // NHIỆT HỌC
  // =====================================================
  ...generateHeatQuestions(),
  ...generateHeatBlock1Questions(),
  ...generateHeatBlock2Questions(),
  ...generateHeatBlock3Questions(),
  ...generateHeatBlock4Questions(),
  ...generateHeatBlock5Questions(),

  // =====================================================
  // QUANG HỌC
  // =====================================================
  ...generateMirrorQuestions(),
  ...generateReflectionQuestions(),
  ...generateOpticsBlock2Questions(),
  ...generateOpticsBlock3Questions(),
  ...generateOpticsBlock4Questions(),
  ...generateOpticsBlock5Questions(),
  ...generateOpticsBlock6Questions(),

  // =====================================================
  // ÂM HỌC
  // =====================================================
  ...generateSoundOscillationQuestions(),
  ...generateFrequencyQuestions(),
  ...generateSoundBlock0Questions(),
  ...generateSoundBlock1Questions(),
  ...generateSoundBlock2Questions(),
  ...generateSoundBlock3Questions(),
  ...generateSoundBlock4Questions(),
  ...generateSoundBlock5Questions(),

  // =====================================================
  // ÁP SUẤT
  // =====================================================
  ...generatePressureTheoryQuestions(),
  ...generatePressureQuestions(),
  ...generateLiquidPressureAdvancedQuestions(),
  ...generateHydraulicPressureQuestions(),
  ...generateArchimedesAdvancedQuestions(),

  // =====================================================
  // VẬT LÝ ĐỜI SỐNG
  // =====================================================
  ...generatePracticalQuestions(),
];

/* =========================================================
   VALIDATION
========================================================= */

function validatePhysicsQuestions(
  questions: QuizQuestion[],
) {
  const ids = new Set<string>();

  for (const question of questions) {
    if (ids.has(question.id)) {
      throw new Error(
        `Physics ID trùng: ${question.id}`,
      );
    }

    ids.add(question.id);

    if (
      question.category !==
      "physics"
    ) {
      throw new Error(
        `Sai category: ${question.id}`,
      );
    }

    if (
      question.answers.length !== 4
    ) {
      throw new Error(
        `Không đủ 4 đáp án: ${question.id}`,
      );
    }

    if (
      new Set(
        question.answers,
      ).size !== 4
    ) {
      throw new Error(
        `Đáp án trùng: ${question.id}`,
      );
    }

    if (
      !question.answers.includes(
        question.correctAnswer,
      )
    ) {
      throw new Error(
        `Không tìm thấy đáp án đúng: ${question.id}`,
      );
    }

    if (
      !question.questionType
    ) {
      throw new Error(
        `Thiếu questionType: ${question.id}`,
      );
    }
  }
}

validatePhysicsQuestions(
  physicsQuestions,
);