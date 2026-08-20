"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  questionBank,
  type QuizQuestion,
} from "@/data/questions";

const TOTAL_QUESTIONS = 10;
const QUESTION_TIME = 10;

type Difficulty = "easy" | "medium" | "hard";

type Question = QuizQuestion;

type PlayerStats = {
  xp: number;
  bestScore: number;
  dailyStreak: number;
  lastPlayedDate: string | null;
  totalGames: number;
  totalCorrect: number;
};

const DEFAULT_STATS: PlayerStats = {
  xp: 0,
  bestScore: 0,
  dailyStreak: 0,
  lastPlayedDate: null,
  totalGames: 0,
  totalCorrect: 0,
};

function shuffle<T>(array: T[]) {
  return [...array].sort(() => Math.random() - 0.5);
}

function createQuestion(difficulty: Difficulty): Question {
  const pool = questionBank.filter(
    (question) =>
      question.category === "geography" &&
      question.topic === "countries-capitals" &&
      question.questionType === "country-from-flag" &&
      question.difficulty === difficulty &&
      question.image
  );

  const correct =
    pool[Math.floor(Math.random() * pool.length)];

  return {
    ...correct,
    answers: shuffle(correct.answers),
  };
}

function getTodayString() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getYesterdayString() {
  const date = new Date();

  date.setDate(date.getDate() - 1);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getLevel(xp: number) {
  return Math.floor(xp / 1000) + 1;
}

export default function FlagGamePage() {
  const [difficulty, setDifficulty] =
    useState<Difficulty | null>(null);

  const [questionNumber, setQuestionNumber] =
    useState(1);

  const [question, setQuestion] =
    useState<Question | null>(null);

  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const [bestStreak, setBestStreak] =
    useState(0);

  const [correctCount, setCorrectCount] =
    useState(0);

  const [timeLeft, setTimeLeft] =
    useState(QUESTION_TIME);

  const [selectedAnswer, setSelectedAnswer] =
    useState<string | null>(null);

  const [gameFinished, setGameFinished] =
    useState(false);

  const [earnedXp, setEarnedXp] = useState(0);

  const [playerLevel, setPlayerLevel] =
    useState(1);

  const statsSaved = useRef(false);

  const progress = useMemo(() => {
    return (timeLeft / QUESTION_TIME) * 100;
  }, [timeLeft]);

  function startGame(level: Difficulty) {
    statsSaved.current = false;

    setDifficulty(level);

    setQuestionNumber(1);

    setQuestion(
      createQuestion(level)
    );

    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);

    setTimeLeft(QUESTION_TIME);

    setSelectedAnswer(null);

    setGameFinished(false);

    setEarnedXp(0);
  }

  function nextQuestion() {
    if (!difficulty) return;

    if (questionNumber >= TOTAL_QUESTIONS) {
      setGameFinished(true);
      return;
    }

    setQuestionNumber(
      (prev) => prev + 1
    );

    setQuestion(
      createQuestion(difficulty)
    );

    setSelectedAnswer(null);

    setTimeLeft(QUESTION_TIME);
  }

  function handleAnswer(answerName: string) {
    if (
      !question ||
      selectedAnswer ||
      gameFinished
    ) {
      return;
    }

    setSelectedAnswer(answerName);

    const isCorrect =
      answerName === question.correctAnswer;

    if (isCorrect) {
      const newStreak = streak + 1;

      const comboBonus =
        streak * 20;

      const speedBonus =
        timeLeft * 5;

      setScore(
        (prev) =>
          prev +
          100 +
          comboBonus +
          speedBonus
      );

      setCorrectCount(
        (prev) => prev + 1
      );

      setStreak(newStreak);

      if (newStreak > bestStreak) {
        setBestStreak(newStreak);
      }
    } else {
      setStreak(0);
    }

    setTimeout(() => {
      nextQuestion();
    }, 1000);
  }

  useEffect(() => {
    if (!difficulty || !question) return;

    if (
      gameFinished ||
      selectedAnswer
    ) {
      return;
    }

    if (timeLeft <= 0) {
      setSelectedAnswer(
        "__timeout__"
      );

      setStreak(0);

      const timeout = setTimeout(
        () => {
          nextQuestion();
        },
        1000
      );

      return () =>
        clearTimeout(timeout);
    }

    const timer = setTimeout(() => {
      setTimeLeft(
        (prev) => prev - 1
      );
    }, 1000);

    return () =>
      clearTimeout(timer);
  }, [
    timeLeft,
    gameFinished,
    selectedAnswer,
    difficulty,
    question,
  ]);

  /*
  ===================================
  LƯU XP / LEVEL / BEST SCORE / STREAK
  ===================================
  */

  useEffect(() => {
    if (!gameFinished) return;

    if (statsSaved.current) return;

    statsSaved.current = true;

    try {
      const saved =
        localStorage.getItem(
          "ghmn_player_stats"
        );

      let stats: PlayerStats =
        DEFAULT_STATS;

      if (saved) {
        stats = {
          ...DEFAULT_STATS,
          ...JSON.parse(saved),
        };
      }

      /*
        XP:
        +50 XP cho mỗi câu đúng
        +10 XP cho mỗi best streak
        + bonus theo độ khó
      */

      let difficultyBonus = 0;

      if (difficulty === "medium") {
        difficultyBonus = 100;
      }

      if (difficulty === "hard") {
        difficultyBonus = 200;
      }

      const xpGained =
        correctCount * 50 +
        bestStreak * 10 +
        difficultyBonus;

      const today =
        getTodayString();

      const yesterday =
        getYesterdayString();

      let newDailyStreak =
        stats.dailyStreak;

      /*
        Chơi lần đầu
      */

      if (!stats.lastPlayedDate) {
        newDailyStreak = 1;
      }

      /*
        Hôm nay đã chơi rồi
        => không tăng streak nữa
      */

      else if (
        stats.lastPlayedDate === today
      ) {
        newDailyStreak =
          stats.dailyStreak;
      }

      /*
        Hôm qua có chơi
        => +1 streak
      */

      else if (
        stats.lastPlayedDate ===
        yesterday
      ) {
        newDailyStreak =
          stats.dailyStreak + 1;
      }

      /*
        Bỏ lỡ ít nhất 1 ngày
        => reset về 1
      */

      else {
        newDailyStreak = 1;
      }

      const newXp =
        stats.xp + xpGained;

      const newStats: PlayerStats = {
        xp: newXp,

        bestScore: Math.max(
          stats.bestScore,
          score
        ),

        dailyStreak:
          newDailyStreak,

        lastPlayedDate: today,

        totalGames:
          stats.totalGames + 1,

        totalCorrect:
          stats.totalCorrect +
          correctCount,
      };

      localStorage.setItem(
        "ghmn_player_stats",
        JSON.stringify(newStats)
      );

      setEarnedXp(xpGained);

      setPlayerLevel(
        getLevel(newXp)
      );
    } catch (error) {
      console.error(
        "Không thể lưu tiến trình:",
        error
      );
    }
  }, [
    gameFinished,
    score,
    correctCount,
    bestStreak,
    difficulty,
  ]);

  function restartGame() {
    if (!difficulty) return;

    startGame(difficulty);
  }

  function changeDifficulty() {
    statsSaved.current = false;

    setDifficulty(null);
    setQuestion(null);

    setQuestionNumber(1);

    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);

    setTimeLeft(
      QUESTION_TIME
    );

    setSelectedAnswer(null);

    setGameFinished(false);

    setEarnedXp(0);
  }

  /*
  ===================================
  CHỌN ĐỘ KHÓ
  ===================================
  */

  if (!difficulty || !question) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
        <div className="w-full max-w-xl rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
          <div className="text-6xl">
            🌍
          </div>

          <h1 className="mt-5 text-3xl font-black sm:text-4xl">
            THỬ TÀI QUỐC KỲ
          </h1>

          <p className="mt-3 text-slate-400">
            Bạn nhận ra được bao nhiêu
            quốc kỳ?
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Chọn độ khó để bắt đầu
          </p>

          <div className="mt-8 grid gap-4">
            <button
              onClick={() =>
                startGame("easy")
              }
              className="rounded-2xl bg-green-600 p-5 text-lg font-black transition hover:scale-[1.02] hover:bg-green-500"
            >
              🟢 DỄ

              <div className="mt-1 text-sm font-normal text-green-100">
                Các quốc gia quen thuộc
              </div>
            </button>

            <button
              onClick={() =>
                startGame("medium")
              }
              className="rounded-2xl bg-yellow-600 p-5 text-lg font-black transition hover:scale-[1.02] hover:bg-yellow-500"
            >
              🟡 TRUNG BÌNH

              <div className="mt-1 text-sm font-normal text-yellow-100">
                Cần biết nhiều hơn một
                chút
              </div>
            </button>

            <button
              onClick={() =>
                startGame("hard")
              }
              className="rounded-2xl bg-red-600 p-5 text-lg font-black transition hover:scale-[1.02] hover:bg-red-500"
            >
              🔴 KHÓ

              <div className="mt-1 text-sm font-normal text-red-100">
                Dành cho cao thủ địa lý
              </div>
            </button>
          </div>

          <div className="mt-8 text-sm text-slate-500">
            10 câu • 10 giây mỗi câu •
            Combo 🔥 • Nhận XP ⭐
          </div>

          <Link
            href="/"
            className="mt-6 inline-block text-sm text-slate-500 transition hover:text-white"
          >
            ← 🏠 Về trang chủ
          </Link>
        </div>
      </main>
    );
  }

  /*
  ===================================
  KẾT QUẢ
  ===================================
  */

  if (gameFinished) {
    const accuracy = Math.round(
      (correctCount /
        TOTAL_QUESTIONS) *
        100
    );

    let rank =
      "📚 Cố gắng thêm nhé!";

    if (accuracy === 100) {
      rank = "🧠 Siêu giỏi!";
    } else if (accuracy >= 80) {
      rank = "🔥 Rất giỏi!";
    } else if (accuracy >= 60) {
      rank = "👍 Khá tốt!";
    } else if (accuracy >= 40) {
      rank =
        "💪 Tiếp tục luyện tập!";
    }

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
        <div className="w-full max-w-xl rounded-3xl border border-slate-800 bg-slate-900 p-6 text-center sm:p-8">
          <div className="text-6xl">
            🎉
          </div>

          <h1 className="mt-5 text-3xl font-black sm:text-4xl">
            HOÀN THÀNH!
          </h1>

          <div className="mt-7 text-6xl font-black text-yellow-400 sm:text-7xl">
            {score}
          </div>

          <p className="mt-1 text-slate-400">
            điểm
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                {correctCount}/
                {TOTAL_QUESTIONS}
              </div>

              <div className="mt-1 text-xs text-slate-400">
                Câu đúng
              </div>
            </div>

            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                {accuracy}%
              </div>

              <div className="mt-1 text-xs text-slate-400">
                Chính xác
              </div>
            </div>

            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                {bestStreak}
              </div>

              <div className="mt-1 text-xs text-slate-400">
                Best streak
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-blue-950 p-5 text-xl font-bold">
            {rank}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-purple-950/60 p-4">
              <div className="text-sm text-purple-300">
                XP nhận được
              </div>

              <div className="mt-1 text-2xl font-black">
                +{earnedXp} XP
              </div>
            </div>

            <div className="rounded-2xl bg-blue-950/60 p-4">
              <div className="text-sm text-blue-300">
                Cấp hiện tại
              </div>

              <div className="mt-1 text-2xl font-black">
                Level {playerLevel}
              </div>
            </div>
          </div>

          <div className="mt-7 grid gap-3">
            <button
              onClick={restartGame}
              className="w-full rounded-2xl bg-white px-6 py-4 text-lg font-black text-slate-950 transition hover:scale-[1.02]"
            >
              🔄 CHƠI LẠI
            </button>

            <button
              onClick={changeDifficulty}
              className="w-full rounded-2xl bg-slate-800 px-6 py-4 font-bold transition hover:bg-slate-700"
            >
              🎯 ĐỔI ĐỘ KHÓ
            </button>

            <Link
              href="/"
              className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-6 py-4 font-bold text-slate-300 transition hover:border-slate-500 hover:text-white"
            >
              🏠 VỀ TRANG CHỦ
            </Link>
          </div>
        </div>
      </main>
    );
  }

  /*
  ===================================
  GAME
  ===================================
  */

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
        <div className="flex items-center justify-between text-sm text-slate-400 sm:text-base">
          <span>
            Câu {questionNumber} /{" "}
            {TOTAL_QUESTIONS}
          </span>

          <span>
            ⭐ {score} điểm
          </span>
        </div>

        <div className="mt-6 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className={`h-full transition-all duration-1000 ${
              timeLeft <= 3
                ? "bg-red-500"
                : timeLeft <= 6
                  ? "bg-yellow-500"
                  : "bg-blue-500"
            }`}
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <div className="mt-10 text-center">
          <div className="text-8xl sm:text-9xl">
            {question.image ? (
            <img
              src={question.image}
              alt="Quốc kỳ cần nhận diện"
              className="mx-auto h-24 w-36 rounded-xl border border-slate-700 object-cover shadow-lg"
            />
          ) : (
            "🏳️"
          )}
          </div>

          <h1 className="mt-8 text-2xl font-black sm:text-3xl">
            Đây là quốc kỳ của nước
            nào?
          </h1>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {question.answers.map((answer) => {
            const isCorrect =
              answer === question.correctAnswer;

            const isSelected =
              selectedAnswer === answer;

              let buttonStyle =
                "bg-slate-800 hover:bg-slate-700";

              if (selectedAnswer) {
                if (isCorrect) {
                  buttonStyle =
                    "bg-green-600";
                } else if (
                  isSelected
                ) {
                  buttonStyle =
                    "bg-red-600";
                } else {
                  buttonStyle =
                    "bg-slate-800 opacity-40";
                }
              }

              return (
                <button
                  key={answer}
                  onClick={() =>
                    handleAnswer(answer)
                  }
                  disabled={
                    !!selectedAnswer
                  }
                  className={`rounded-2xl p-5 text-lg font-bold transition ${buttonStyle}`}
                >
                  {answer}
                </button>
              );
            }
          )}
        </div>

        {selectedAnswer && (
          <div className="mt-6 text-center text-lg font-bold">
            {selectedAnswer ===
            "__timeout__" ? (
              <span className="text-yellow-400">
                ⏰ Hết giờ! Đáp án:{" "}
                {
                  question.correctAnswer
                }
              </span>
            ) : selectedAnswer ===
              question.correctAnswer ? (
              <span className="text-green-400">
                ✅ Chính xác!
              </span>
            ) : (
              <span className="text-red-400">
                ❌ Sai rồi! Đáp án:{" "}
                {
                  question.correctAnswer
                }
              </span>
            )}
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <span>
            🔥 Chuỗi đúng:{" "}
            <strong>{streak}</strong>
          </span>

          <span
            className={
              timeLeft <= 3
                ? "font-black text-red-400"
                : "font-bold"
            }
          >
            ⏱ {timeLeft} giây
          </span>
        </div>

        <div className="mt-7 flex items-center justify-center gap-6 text-sm">
          <button
            onClick={changeDifficulty}
            className="text-slate-500 transition hover:text-white"
          >
            ← Đổi độ khó
          </button>

          <Link
            href="/"
            className="text-slate-500 transition hover:text-white"
          >
            🏠 Trang chủ
          </Link>
        </div>
      </div>
    </main>
  );
}