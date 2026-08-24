import type {
  QuizQuestion,
  QuestionDifficulty,
} from "./types";

import {
  vietnameseWords,
  getVietnameseWordsByLevel,
  type VietnameseWord,
  type VietnameseTopic,
} from "./grade1-vietnamese-data";

/**
 * ============================================================
 * TIẾNG VIỆT LỚP 1 - QUESTION GENERATOR
 * ============================================================
 *
 * Các dạng:
 *
 * 1. Hình -> chọn từ
 * 2. Từ -> chọn hình
 * 3. Chọn từ theo chủ đề
 * 4. Nhận biết từ
 *
 * Không cần viết hàng nghìn câu JSON.
 * ============================================================
 */

export type VietnameseSkill =
  | "imageToWord"
  | "wordToImage"
  | "topicWord"
  | "wordRecognition";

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

/**
 * ============================================================
 * LẤY 4 TỪ KHÁC NHAU
 * ============================================================
 */

function createOptions(
  correct: VietnameseWord,
  pool: VietnameseWord[]
): VietnameseWord[] {
  const candidates =
    pool.filter(
      word =>
        word.word !==
        correct.word
    );

  const shuffled =
    shuffle(candidates);

  return shuffle([
    correct,
    ...shuffled.slice(0, 3),
  ]);
}

/**
 * ============================================================
 * DIFFICULTY -> LEVEL
 * ============================================================
 */

function difficultyLevel(
  difficulty: QuestionDifficulty
): number {
  switch (difficulty) {
    case "easy":
      return 1;

    case "medium":
      return 2;

    case "hard":
      return 3;

    default:
      return 1;
  }
}

/**
 * ============================================================
 * HÌNH -> TỪ
 * ============================================================
 *
 * Ví dụ:
 *
 * 🐱
 *
 * MÈO
 * GÀ
 * CÁ
 * BÒ
 * ============================================================
 */

export function generateImageToWordQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const maxLevel =
    level ??
    difficultyLevel(difficulty);

  const pool =
    getVietnameseWordsByLevel(
      maxLevel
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
    topic: "vietnamese",
    difficulty,

    question:
      `${correct.emoji}\n\nChọn từ đúng`,

    answers:
      options.map(
        item => item.word
      ),

    correctAnswer:
      correct.word,

    questionType:
      "imageToWord",

    explanation:
      `${correct.emoji} là ${correct.word}.`,
  };
}

/**
 * ============================================================
 * TỪ -> HÌNH
 * ============================================================
 *
 * Ví dụ:
 *
 * MÈO
 *
 * 🐱  🐶
 * 🐔  🐟
 * ============================================================
 *
 * Vì QuizQuestion hiện tại chỉ có answers:string[],
 * ta dùng emoji làm đáp án.
 * ============================================================
 */

export function generateWordToImageQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const maxLevel =
    level ??
    difficultyLevel(difficulty);

  const pool =
    getVietnameseWordsByLevel(
      maxLevel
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
    topic: "vietnamese",
    difficulty,

    question:
      `Từ "${correct.word}" là hình nào?`,

    answers:
      options.map(
        item => item.emoji
      ),

    correctAnswer:
      correct.emoji,

    questionType:
      "wordToImage",

    explanation:
      `${correct.word} là ${correct.emoji}.`,
  };
}

/**
 * ============================================================
 * CHỌN TỪ THEO CHỦ ĐỀ
 * ============================================================
 *
 * Ví dụ:
 *
 * 🐱 🐶 🐟
 *
 * Chọn con vật.
 *
 * ============================================================
 */

export function generateTopicWordQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const maxLevel =
    level ??
    difficultyLevel(difficulty);

  const pool =
    getVietnameseWordsByLevel(
      maxLevel
    );

  const topics: VietnameseTopic[] = [
    "animals",
    "fruit",
    "food",
    "objects",
    "body",
    "colors",
    "nature",
    "actions",
    "family",
    "school",
  ];

  const topic =
    topics[
      randomInt(
        0,
        topics.length - 1
      )
    ];

  const topicWords =
    pool.filter(
      word =>
        word.topic === topic
    );

  /**
   * Nếu chủ đề chưa có đủ 4 từ
   * thì lấy chủ đề khác.
   */
  if (topicWords.length < 4) {
    return generateImageToWordQuestion(
      id,
      difficulty,
      maxLevel
    );
  }

  const correct =
    topicWords[
      randomInt(
        0,
        topicWords.length - 1
      )
    ];

  /**
   * Lấy thêm từ ngoài chủ đề
   * để tạo đáp án nhiễu.
   */
  const otherWords =
    pool.filter(
      word =>
        word.topic !== topic &&
        word.word !== correct.word
    );

  const options =
    shuffle([
      correct,
      ...shuffle(otherWords).slice(0, 3),
    ]);

  return {
    id,
    category: "grade1",
    topic: "vietnamese",
    difficulty,

    question:
      `Chọn từ thuộc nhóm "${getTopicName(topic)}"`,

    answers:
      options.map(
        item => item.word
      ),

    correctAnswer:
      correct.word,

    questionType:
      "topicWord",

    explanation:
      `${correct.word} thuộc nhóm ${getTopicName(topic)}.`,
  };
}

/**
 * ============================================================
 * TÊN CHỦ ĐỀ
 * ============================================================
 */

function getTopicName(
  topic: VietnameseTopic
): string {
  switch (topic) {
    case "animals":
      return "con vật";

    case "fruit":
      return "trái cây";

    case "food":
      return "đồ ăn";

    case "objects":
      return "đồ vật";

    case "body":
      return "bộ phận cơ thể";

    case "colors":
      return "màu sắc";

    case "nature":
      return "thiên nhiên";

    case "actions":
      return "hoạt động";

    case "family":
      return "gia đình";

    case "school":
      return "trường học";

    default:
      return "từ";
  }
}

/**
 * ============================================================
 * NHẬN BIẾT TỪ
 * ============================================================
 *
 * Cho một từ và 4 từ gần độ dài.
 * Bé chọn đúng từ theo hình.
 * ============================================================
 */

export function generateWordRecognitionQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const maxLevel =
    level ??
    difficultyLevel(difficulty);

  const pool =
    getVietnameseWordsByLevel(
      maxLevel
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
    topic: "vietnamese",
    difficulty,

    question:
      `${correct.emoji}\n\nChọn đúng từ`,

    answers:
      options.map(
        item => item.word
      ),

    correctAnswer:
      correct.word,

    questionType:
      "wordRecognition",

    explanation:
      `${correct.emoji} là ${correct.word}.`,
  };
}

/**
 * ============================================================
 * GENERATE THEO SKILL
 * ============================================================
 */

export function generateVietnameseQuestion(
  id: string,
  skill: VietnameseSkill,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  switch (skill) {
    case "imageToWord":
      return generateImageToWordQuestion(
        id,
        difficulty,
        level
      );

    case "wordToImage":
      return generateWordToImageQuestion(
        id,
        difficulty,
        level
      );

    case "topicWord":
      return generateTopicWordQuestion(
        id,
        difficulty,
        level
      );

    case "wordRecognition":
      return generateWordRecognitionQuestion(
        id,
        difficulty,
        level
      );

    default:
      return generateImageToWordQuestion(
        id,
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

export function generateRandomVietnameseQuestion(
  id: string,
  difficulty: QuestionDifficulty = "easy",
  level?: number
): QuizQuestion {
  const skills: VietnameseSkill[] = [
    "imageToWord",
    "wordToImage",
    "topicWord",
    "wordRecognition",
  ];

  const skill =
    skills[
      randomInt(
        0,
        skills.length - 1
      )
    ];

  return generateVietnameseQuestion(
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

export function generateVietnameseQuestions(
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
      generateRandomVietnameseQuestion(
        `grade1-vietnamese-${Date.now()}-${i}`,
        difficulty,
        level
      )
    );
  }

  return questions;
}