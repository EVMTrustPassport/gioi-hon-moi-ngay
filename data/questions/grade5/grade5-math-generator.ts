import type {
  QuestionDifficulty,
  QuizQuestion,
} from "../types";

import {
  grade5MathSkills,
  getGrade5MathSkillName,
  type Grade5MathSkill,
} from "./grade5-math-data";

export type Grade5MathGeneratorOptions = {
  skill?: Grade5MathSkill;
  difficulty?: QuestionDifficulty;
};

function randomInt(
  min: number,
  max: number
): number {
  return Math.floor(
    Math.random() * (max - min + 1)
  ) + min;
}

function shuffle<T>(items: T[]): T[] {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(0, i);

    [result[i], result[j]] = [
      result[j],
      result[i],
    ];
  }

  return result;
}

function createOptions(
  correct: number
): string[] {
  const wrong = new Set<number>();

  while (wrong.size < 3) {
    const offset = randomInt(-12, 12);

    if (offset !== 0) {
      wrong.add(correct + offset);
    }
  }

  return shuffle([
    correct,
    ...Array.from(wrong),
  ]).map(String);
}

function getRange(
  difficulty: QuestionDifficulty
): number {
  if (difficulty === "easy") return 100;
  if (difficulty === "medium") return 1000;
  return 10000;
}

export function generateGrade5MathQuestion(
  id: string,
  options: Grade5MathGeneratorOptions = {}
): QuizQuestion {
  const difficulty =
    options.difficulty ?? "easy";

  const skill =
    options.skill ??
    grade5MathSkills[
      randomInt(0, grade5MathSkills.length - 1)
    ];

  const max = getRange(difficulty);

  let question = "";
  let correct = 0;
  let explanation = "";

  if (skill === "addition") {
    const a = randomInt(10, max);
    const b = randomInt(10, max);

    correct = a + b;
    question = `${a} + ${b} = ?`;
    explanation =
      `Đáp án đúng là ${correct} vì ${a} cộng ${b} bằng ${correct}.`;
  } else if (skill === "subtraction") {
    const a = randomInt(20, max);
    const b = randomInt(1, a);

    correct = a - b;
    question = `${a} - ${b} = ?`;
    explanation =
      `Đáp án đúng là ${correct} vì lấy ${a} trừ ${b} còn ${correct}.`;
  } else if (skill === "multiplication") {
    const a = randomInt(2, difficulty === "easy" ? 12 : 99);
    const b = randomInt(2, difficulty === "easy" ? 12 : 99);

    correct = a * b;
    question = `${a} × ${b} = ?`;
    explanation =
      `Đáp án đúng là ${correct} vì ${a} × ${b} nghĩa là lấy ${a} lặp lại ${b} lần.`;
  } else if (skill === "division") {
    const b = randomInt(2, 12);
    correct = randomInt(2, 20);
    const a = b * correct;

    question = `${a} : ${b} = ?`;
    explanation =
      `Đáp án đúng là ${correct} vì ${b} × ${correct} = ${a}.`;
  } else {
    const a = randomInt(10, max);
    const b = randomInt(10, max);

    correct = a + b;
    question = `${a} + ${b} = ?`;
    explanation =
      `Đáp án đúng là ${correct}. Câu này thuộc phần ${getGrade5MathSkillName(skill)}.`;
  }

  return {
    id,
    category: "grade5",
    topic: "math",
    difficulty,
    question,
    answers: createOptions(correct),
    correctAnswer: String(correct),
    questionType: `grade5-${skill}`,
    explanation,
  };
}

export function generateGrade5MathQuestions(
  count: number,
  difficulty: QuestionDifficulty = "easy"
): QuizQuestion[] {
  return Array.from(
    { length: count },
    (_, index) =>
      generateGrade5MathQuestion(
        `grade5-math-${Date.now()}-${index}`,
        { difficulty }
      )
  );
}

export const grade5MathQuestions: QuizQuestion[] =
  generateGrade5MathQuestions(30, "easy");