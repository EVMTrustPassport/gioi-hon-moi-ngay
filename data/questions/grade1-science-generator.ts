import type {
  QuizQuestion,
  QuestionDifficulty,
} from "./types";

import {
  scienceItems,
  getScienceItemsByLevel,
  getScienceItemsByTopic,
  type ScienceItem,
  type ScienceTopic,
} from "./grade1-science-data";

/**
 * ============================================================
 * KHOA HỌC LỚP 1 - QUESTION GENERATOR
 * ============================================================
 *
 * Các dạng:
 *
 * 1. Nhận biết
 * 2. Chọn theo chủ đề
 * 3. Đúng / sai dạng 4 đáp án
 * 4. Công dụng / chức năng
 *
 * Có thể sinh rất nhiều câu hỏi từ kho dữ liệu.
 * ============================================================
 */

export type ScienceSkill =
  | "livingThings"
  | "humanBody"
  | "health"
  | "plants"
  | "animals"
  | "nature"
  | "materials"
  | "environment"
  | "safety";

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

function shuffle<T>(
  array: T[]
): T[] {
  const result = [...array];

  for (
    let i = result.length - 1;
    i > 0;
    i--
  ) {
    const j = randomInt(0, i);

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

function difficultyLevel(
  difficulty: QuestionDifficulty
): number {
  switch (difficulty) {
    case "easy":
      return 1;

    case "medium":
      return 3;

    case "hard":
      return 5;

    default:
      return 1;
  }
}

function explainScienceItemReason(
  item: ScienceItem
): string {
  const reasons: Record<string, string> = {
    "animal-bird":
      "chim là con vật vì có cánh, có mỏ, có chân và tự di chuyển được.",
    "animal-duck":
      "vịt là con vật vì có cánh, có chân, biết đi và biết bơi.",
    "animal-cat":
      "mèo là con vật vì có bốn chân, biết ăn, biết đi và tự di chuyển.",
    "animal-dog":
      "chó là con vật vì có bốn chân, biết chạy và tự di chuyển.",
    "body-mouth":
      "miệng là bộ phận cơ thể giúp chúng ta ăn, uống và nói.",
    "body-hair":
      "tóc là một phần mọc trên đầu của cơ thể người.",
    "material-paper":
      "giấy là chất liệu dùng để viết, vẽ và làm sách vở.",
    "health-clean-food":
      "ăn thức ăn sạch giúp cơ thể tránh vi khuẩn, tránh đau bụng và khỏe mạnh hơn.",
  };

  return (
    reasons[item.id] ??
    `${item.name} phù hợp với yêu cầu của câu hỏi.`
  );
}

function explainWrongScienceItem(
  item: ScienceItem,
  correct: ScienceItem
): string {
  if (item.topic !== correct.topic) {
    return `${item.name} chưa đúng vì thuộc nhóm ${getTopicName(item.topic)}, không phải nhóm ${getTopicName(correct.topic)}.`;
  }

  return `${item.name} chưa đúng vì câu hỏi đang chọn đúng theo hình/đáp án được sinh ra, còn đáp án đúng là ${correct.name}.`;
}

function createScienceExplanation(
  correct: ScienceItem,
  options: ScienceItem[]
): string {
  const wrongExplanations = options
    .filter(item => item.id !== correct.id)
    .map(item => explainWrongScienceItem(item, correct));

  return [
    `Đáp án đúng là ${correct.name} vì ${explainScienceItemReason(correct)}`,
    ...wrongExplanations,
  ].join(" ");
}

function explainScienceItem(item: ScienceItem): string {
  const reasons: Record<string, string> = {
    "animal-cat": "mèo là con vật nuôi, có bốn chân, biết ăn, biết đi và tự di chuyển.",
    "animal-dog": "chó là con vật nuôi, có bốn chân, biết chạy và tự di chuyển.",
    "animal-chicken": "gà là con vật, có cánh, có chân, biết đi và thường sống ở sân vườn hoặc nông trại.",
    "animal-duck": "vịt là con vật, có cánh, biết đi, biết bơi và sống gần nước.",
    "animal-fish": "cá là con vật sống dưới nước, biết bơi và tự kiếm ăn.",
    "animal-bird": "chim là con vật, có cánh, có mỏ, có chân và có thể bay hoặc nhảy.",
    "animal-cow": "bò là con vật, có bốn chân, biết ăn cỏ và tự di chuyển.",
    "animal-pig": "lợn là con vật, có bốn chân, biết ăn và tự di chuyển.",
    "animal-butterfly": "bướm là con vật nhỏ, có cánh đẹp và biết bay.",
    "animal-bee": "ong là con vật nhỏ, có cánh, biết bay và thường hút mật hoa.",
    "animal-ant": "kiến là con vật nhỏ, biết bò và thường đi kiếm thức ăn.",
    "animal-rabbit": "thỏ là con vật, có bốn chân, tai dài và biết nhảy.",

    "plant-rice": "cây lúa là cây trồng, mọc từ đất và cho hạt gạo làm thức ăn.",
    "plant-banana": "cây chuối là cây có thân, lá to và cho quả chuối.",
    "plant-orange": "cây cam là cây có thân, lá và cho quả cam.",
    "plant-flower": "cây hoa là cây có thân, lá và nở hoa.",
    "plant-tree": "cây xanh là cây có thân, lá, cần đất, nước và ánh sáng để lớn lên.",
    "plant-grass": "cỏ là cây nhỏ, mọc trên mặt đất và có màu xanh.",

    "body-eye": "mắt là bộ phận cơ thể giúp chúng ta nhìn thấy mọi vật.",
    "body-ear": "tai là bộ phận cơ thể giúp chúng ta nghe âm thanh.",
    "body-nose": "mũi là bộ phận cơ thể giúp chúng ta thở và ngửi mùi.",
    "body-mouth": "miệng là bộ phận cơ thể giúp chúng ta ăn, uống và nói.",
    "body-hand": "bàn tay là bộ phận cơ thể giúp chúng ta cầm, nắm và làm nhiều việc.",
    "body-foot": "bàn chân là bộ phận cơ thể giúp chúng ta đứng, đi và chạy.",
    "body-tooth": "răng là bộ phận cơ thể giúp chúng ta cắn và nhai thức ăn.",
    "body-hair": "tóc mọc trên đầu và là một phần của cơ thể người.",

    "health-wash-hands": "rửa tay giúp làm sạch bụi bẩn và vi khuẩn, nhất là trước khi ăn.",
    "health-brush-teeth": "đánh răng giúp răng sạch, miệng thơm và hạn chế sâu răng.",
    "health-clean-food": "ăn thức ăn sạch giúp cơ thể tránh vi khuẩn, tránh đau bụng và khỏe mạnh hơn.",
    "health-water": "uống nước sạch giúp cơ thể có đủ nước và tránh bệnh từ nước bẩn.",
    "health-sleep": "ngủ đủ giấc giúp cơ thể nghỉ ngơi, khỏe hơn và học tốt hơn.",
    "health-exercise": "tập thể dục giúp cơ thể khỏe mạnh, nhanh nhẹn và dẻo dai.",

    "nature-sun": "Mặt Trời ở trên bầu trời, đem lại ánh sáng và hơi ấm.",
    "nature-cloud": "đám mây xuất hiện trên bầu trời và liên quan đến thời tiết.",
    "nature-rain": "mưa là hiện tượng tự nhiên, nước rơi từ mây xuống đất.",
    "nature-wind": "gió là không khí chuyển động, ta có thể cảm thấy khi gió thổi.",
    "nature-water": "nước có trong tự nhiên và rất cần cho người, cây cối, con vật.",
    "nature-soil": "đất có trong tự nhiên, là nơi nhiều cây mọc lên.",

    "material-wood": "gỗ là chất liệu cứng, thường dùng làm bàn, ghế, cửa.",
    "material-metal": "kim loại là chất liệu cứng, bền, thường dùng làm đồ vật chắc chắn.",
    "material-plastic": "nhựa là chất liệu thường dùng để làm nhiều đồ vật hằng ngày.",
    "material-glass": "thủy tinh là chất liệu trong suốt, thường dùng làm cốc hoặc cửa kính.",
    "material-paper": "giấy là chất liệu dùng để viết, vẽ và làm sách vở.",
    "material-cloth": "vải là chất liệu mềm, thường dùng để may quần áo.",

    "environment-tree": "trồng cây giúp có thêm bóng mát, không khí sạch và môi trường xanh hơn.",
    "environment-trash": "bỏ rác đúng nơi giúp nhà cửa, lớp học và đường phố sạch sẽ.",
    "environment-clean": "giữ môi trường sạch giúp nơi sống gọn gàng và ít mầm bệnh hơn.",
    "environment-water": "tiết kiệm nước giúp không lãng phí nguồn nước cần cho cuộc sống.",

    "safety-road": "đi đúng phần đường giúp tránh va chạm và an toàn khi đi đường.",
    "safety-helmet": "đội mũ bảo hiểm giúp bảo vệ đầu khi ngồi trên xe máy hoặc xe đạp điện.",
    "safety-electric": "không nghịch ổ điện giúp tránh bị điện giật.",
    "safety-fire": "không chơi với lửa giúp tránh bị bỏng và tránh cháy nổ.",
  };

  return `${item.name} là đáp án đúng vì ${
    reasons[item.id] ?? "đáp án này phù hợp nhất với nội dung câu hỏi."
  }`;
}
/**
 * ============================================================
 * TẠO 4 ĐÁP ÁN
 * ============================================================
 */

function createOptions(
  correct: ScienceItem,
  pool: ScienceItem[],
  onlyWrongFromDifferentTopic = true
): ScienceItem[] {
  let candidates = pool.filter(
    item =>
      item.id !== correct.id &&
      (
        !onlyWrongFromDifferentTopic ||
        item.topic !== correct.topic
      )
  );

  if (candidates.length < 3) {
    candidates = scienceItems.filter(
      item =>
        item.id !== correct.id &&
        (
          !onlyWrongFromDifferentTopic ||
          item.topic !== correct.topic
        )
    );
  }

  return shuffle([
    correct,
    ...shuffle(candidates).slice(0, 3),
  ]);
}

/**
 * ============================================================
 * NHẬN BIẾT
 * ============================================================
 */

export function generateRecognitionQuestion(
  id: string,
  skill: ScienceSkill,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const maxLevel =
    level ??
    difficultyLevel(difficulty);

  const topic =
    skill as ScienceTopic;

const correctPool =
  getScienceItemsByTopic(
    topic,
    maxLevel
  );

const optionPool =
  correctPool.length >= 4
    ? correctPool
    : getScienceItemsByLevel(
        maxLevel
      );

if (correctPool.length < 1) {
  return generateRecognitionQuestion(
    id,
    "animals",
    difficulty,
    maxLevel
  );
}

const correct =
  correctPool[
    randomInt(
      0,
      correctPool.length - 1
    )
  ];

const options =
  createOptions(
    correct,
    optionPool,
    true
  );

  return {
    id,
    category: "grade1",
    topic: "science",
    difficulty,

    question:
      `Đâu là ${getTopicName(topic)}?`,

    answers:
      options.map(
        item => item.name
      ),

    correctAnswer:
      correct.name,

    questionType:
      "scienceRecognition",

    image:
      correct.image,

    explanation:
     explainScienceItem(correct),
  };
}

/**
 * ============================================================
 * CHỌN ĐÚNG CHỦ ĐỀ
 * ============================================================
 */

export function generateTopicQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const maxLevel =
    level ??
    difficultyLevel(difficulty);

  const topics: ScienceTopic[] = [
    "animals",
    "plants",
    "humanBody",
    "health",
    "nature",
    "materials",
    "environment",
    "safety",
  ];

  const topic =
    topics[
      randomInt(
        0,
        topics.length - 1
      )
    ];

  const topicItems =
    getScienceItemsByTopic(
      topic,
      maxLevel
    );

  const allItems =
    getScienceItemsByLevel(
      maxLevel
    );

  if (topicItems.length < 1) {
    return generateRecognitionQuestion(
      id,
      topic,
      difficulty,
      maxLevel
    );
  }

  const correct =
    topicItems[
      randomInt(
        0,
        topicItems.length - 1
      )
    ];

  const wrongItems =
    allItems.filter(
      item =>
        item.topic !== topic
    );

  const options =
    shuffle([
      correct,
      ...shuffle(wrongItems).slice(
        0,
        3
      ),
    ]);

  return {
    id,
    category: "grade1",
    topic: "science",
    difficulty,

    question:
      `Đâu là ${getTopicName(topic)}?`,

    answers:
      options.map(
        item => item.name
      ),

    correctAnswer:
      correct.name,

    questionType:
      "scienceTopic",

    image:
      correct.image,

    explanation:
      `${correct.name} thuộc nhóm ${getTopicName(topic)} vì 
      ${explainScienceItem(correct).replace(`${correct.name} là đáp án đúng vì `, "")}`,
  };
}

/**
 * ============================================================
 * CÂU HỎI CƠ THỂ
 * ============================================================
 */

export function generateHumanBodyQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const bodyItems =
    getScienceItemsByTopic(
      "humanBody",
      level ??
        difficultyLevel(
          difficulty
        )
    );

  const correct =
    bodyItems[
      randomInt(
        0,
        bodyItems.length - 1
      )
    ];

const options =
  createOptions(
    correct,
    getScienceItemsByLevel(
      level ??
        difficultyLevel(
          difficulty
        )
    ),
    true
  );

  return {
    id,
    category: "grade1",
    topic: "science",
    difficulty,

    question:
      "Đâu là một bộ phận trên cơ thể người?",

    answers:
      options.map(
        item => item.name
      ),

    correctAnswer:
      correct.name,

    questionType:
      "humanBody",

    image:
      correct.image,

    explanation:
     explainScienceItem(correct),
  };
}

/**
 * ============================================================
 * CÂU HỎI SỨC KHỎE
 * ============================================================
 */

export function generateHealthQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const pool =
    getScienceItemsByTopic(
      "health",
      level ??
        difficultyLevel(
          difficulty
        )
    );

  const correct =
    pool[
      randomInt(
        0,
        pool.length - 1
      )
    ];

    const options =
    createOptions(
        correct,
        getScienceItemsByLevel(
        level ??
            difficultyLevel(
            difficulty
            )
        ),
        true
    );

  return {
    id,
    category: "grade1",
    topic: "science",
    difficulty,

    question:
      "Việc nào giúp chúng ta khỏe mạnh?",

    answers:
      options.map(
        item => item.name
      ),

    correctAnswer:
      correct.name,

    questionType:
      "health",

    image:
      correct.image,

    explanation:
     explainScienceItem(correct),
  };
}

/**
 * ============================================================
 * TÊN CHỦ ĐỀ
 * ============================================================
 */

function getTopicName(
  topic: ScienceTopic
): string {
  switch (topic) {
    case "animals":
      return "con vật";

    case "plants":
      return "cây cối";

    case "humanBody":
      return "bộ phận cơ thể";

    case "health":
      return "việc làm tốt cho sức khỏe";

    case "nature":
      return "sự vật trong tự nhiên";

    case "materials":
      return "chất liệu";

    case "environment":
      return "việc bảo vệ môi trường";

    case "safety":
      return "việc làm an toàn";

    case "livingThings":
      return "sự sống";

    default:
      return "khoa học";
  }
}

/**
 * ============================================================
 * GENERATE THEO SKILL
 * ============================================================
 */

export function generateScienceQuestion(
  id: string,
  skill: ScienceSkill,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  switch (skill) {
    case "humanBody":
      return generateHumanBodyQuestion(
        id,
        difficulty,
        level
      );

    case "health":
      return generateHealthQuestion(
        id,
        difficulty,
        level
      );

    case "animals":
    case "plants":
    case "nature":
    case "materials":
    case "environment":
    case "safety":
    case "livingThings":
      return generateRecognitionQuestion(
        id,
        skill,
        difficulty,
        level
      );

    default:
      return generateRecognitionQuestion(
        id,
        "animals",
        difficulty,
        level
      );
  }
}

/**
 * ============================================================
 * RANDOM QUESTION
 * ============================================================
 */

export function generateRandomScienceQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const skills: ScienceSkill[] = [
    "animals",
    "plants",
    "humanBody",
    "health",
    "nature",
    "materials",
    "environment",
    "safety",
  ];

  const skill =
    skills[
      randomInt(
        0,
        skills.length - 1
      )
    ];

  return generateScienceQuestion(
    id,
    skill,
    difficulty,
    level
  );
}

/**
 * ============================================================
 * GENERATE BATCH
 * ============================================================
 */

export function generateScienceQuestions(
  count: number,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion[] {
  const questions: QuizQuestion[] = [];

  for (
    let i = 0;
    i < count;
    i++
  ) {
    questions.push(
      generateRandomScienceQuestion(
        `grade1-science-${Date.now()}-${i}`,
        difficulty,
        level
      )
    );
  }

  return questions;
}