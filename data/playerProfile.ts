export type TopicStats = {
  gamesPlayed: number;
  questionsAnswered: number;
  correctAnswers: number;
  totalScore: number;
};

export type CategoryStats = {
  gamesPlayed: number;
  questionsAnswered: number;
  correctAnswers: number;
  totalScore: number;

  topics: Record<string, TopicStats>;
};

export type PlayerProfile = {
  totalScore: number;

  gamesPlayed: number;
  questionsAnswered: number;
  correctAnswers: number;
  wrongAnswers: number;

  categories: Record<string, CategoryStats>;
};

const STORAGE_KEY = "quiz_player_profile";

const createDefaultProfile = (): PlayerProfile => ({
  totalScore: 0,

  gamesPlayed: 0,
  questionsAnswered: 0,
  correctAnswers: 0,
  wrongAnswers: 0,

  categories: {},
});

export function loadPlayerProfile(): PlayerProfile {
  if (typeof window === "undefined") {
    return createDefaultProfile();
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) {
      return createDefaultProfile();
    }

    const parsed = JSON.parse(saved) as Partial<PlayerProfile>;

    return {
      totalScore: parsed.totalScore ?? 0,
      gamesPlayed: parsed.gamesPlayed ?? 0,
      questionsAnswered: parsed.questionsAnswered ?? 0,
      correctAnswers: parsed.correctAnswers ?? 0,
      wrongAnswers: parsed.wrongAnswers ?? 0,
      categories: parsed.categories ?? {},
    };
  } catch {
    return createDefaultProfile();
  }
}

export function savePlayerProfile(profile: PlayerProfile) {
  if (typeof window === "undefined") return;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(profile)
  );
}
export type GameResult = {
  category: string;
  topic?: string;

  score: number;
  totalQuestions: number;
  correctAnswers: number;
};

export function recordGameResult(result: GameResult) {
  const profile = loadPlayerProfile();

  // =========================
  // TỔNG TOÀN BỘ TÀI KHOẢN
  // =========================

  profile.gamesPlayed += 1;

  profile.totalScore += result.score;

  profile.questionsAnswered += result.totalQuestions;

  profile.correctAnswers += result.correctAnswers;

  profile.wrongAnswers +=
    result.totalQuestions - result.correctAnswers;

  // =========================
  // THEO MÔN HỌC
  // =========================

  if (!profile.categories[result.category]) {
    profile.categories[result.category] = {
      gamesPlayed: 0,
      questionsAnswered: 0,
      correctAnswers: 0,
      totalScore: 0,
      topics: {},
    };
  }

  const category =
    profile.categories[result.category];

  category.gamesPlayed += 1;

  category.questionsAnswered +=
    result.totalQuestions;

  category.correctAnswers +=
    result.correctAnswers;

  category.totalScore +=
    result.score;

  // =========================
  // THEO TOPIC
  // =========================

  if (result.topic) {
    if (!category.topics[result.topic]) {
      category.topics[result.topic] = {
        gamesPlayed: 0,
        questionsAnswered: 0,
        correctAnswers: 0,
        totalScore: 0,
      };
    }

    const topic =
      category.topics[result.topic];

    topic.gamesPlayed += 1;

    topic.questionsAnswered +=
      result.totalQuestions;

    topic.correctAnswers +=
      result.correctAnswers;

    topic.totalScore +=
      result.score;
  }

  savePlayerProfile(profile);

  return profile;
}