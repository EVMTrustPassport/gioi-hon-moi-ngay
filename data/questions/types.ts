export type QuestionDifficulty =
  | "easy"
  | "medium"
  | "hard";

export type QuestionCategory =
  | "geography"
  | "history"
  | "math"
  | "chemistry"
  | "physics"
  | "biology"
  | "science"
  | "english";

export type QuizQuestion = {
  id: string;
  category: QuestionCategory;
  topic: string;
  difficulty: QuestionDifficulty;

  question: string;
  answers: string[];
  correctAnswer: string;

    questionType?: string;

  explanation?: string;
  fact?: string;
  image?: string;
};