import type {
  QuizQuestion,
  QuestionDifficulty,
} from "./types";

import {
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

/**
 * ============================================================
 * TẠO 4 ĐÁP ÁN
 * ============================================================
 */

function createOptions(
  correct: ScienceItem,
  pool: ScienceItem[]
): ScienceItem[] {
  const candidates = pool.filter(
    item =>
      item.id !== correct.id
  );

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

  let pool =
    getScienceItemsByTopic(
      topic,
      maxLevel
    );

  if (pool.length < 4) {
    pool =
      getScienceItemsByLevel(
        maxLevel
      );
  }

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
      pool
    );

  return {
    id,
    category: "grade1",
    topic: "science",
    difficulty,

    question:
      "Đâu là đáp án đúng?",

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
      `${correct.name} là đáp án đúng.`,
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
      `${correct.name} thuộc nhóm ${getTopicName(topic)}.`,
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
      bodyItems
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
      `${correct.name} là một bộ phận trên cơ thể người.`,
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
      pool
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
      `${correct.name} là một việc có lợi cho sức khỏe.`,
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