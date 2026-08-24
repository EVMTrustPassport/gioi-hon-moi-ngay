import type { QuizQuestion } from "./types";

import {
  createDefaultVietnameseProfile,
  generateAdaptiveVietnameseQuestion,
  loadVietnameseProfile,
  recordVietnameseAnswer,
  saveVietnameseProfile,
  type VietnameseLearningProfile,
} from "./grade1-vietnamese-adaptive";

import type {
  VietnameseSkill,
} from "./grade1-vietnamese-generator";

export type VietnameseSessionQuestion = {
  question: QuizQuestion;
  skill: VietnameseSkill;
};

export type VietnameseSession = {
  profile: VietnameseLearningProfile;
  question: VietnameseSessionQuestion;
  questionNumber: number;
};

/**
 * ============================================================
 * BẮT ĐẦU / TIẾP TỤC PHIÊN TIẾNG VIỆT
 * ============================================================
 */
export function createVietnameseSession(
  questionNumber: number = 1
): VietnameseSession {
  const profile = loadVietnameseProfile();

  const generated =
    generateAdaptiveVietnameseQuestion(
      profile,
      questionNumber
    );

  return {
    profile,
    question: generated,
    questionNumber,
  };
}

/**
 * ============================================================
 * TẠO PROFILE MỚI
 * ============================================================
 */
export function createNewVietnameseSession(
  questionNumber: number = 1
): VietnameseSession {
  const profile =
    createDefaultVietnameseProfile();

  saveVietnameseProfile(profile);

  const generated =
    generateAdaptiveVietnameseQuestion(
      profile,
      questionNumber
    );

  return {
    profile,
    question: generated,
    questionNumber,
  };
}

/**
 * ============================================================
 * TRẢ LỜI CÂU HỎI
 * ============================================================
 */
export function answerVietnameseQuestion(
  session: VietnameseSession,
  isCorrect: boolean
): VietnameseSession {
  const nextProfile =
    recordVietnameseAnswer(
      session.profile,
      session.question.skill,
      isCorrect
    );

  saveVietnameseProfile(nextProfile);

  const nextQuestionNumber =
    session.questionNumber + 1;

  const generated =
    generateAdaptiveVietnameseQuestion(
      nextProfile,
      nextQuestionNumber
    );

  return {
    profile: nextProfile,

    question: generated,

    questionNumber:
      nextQuestionNumber,
  };
}