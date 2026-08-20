"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { QuizQuestion } from "@/data/questions";
import geographyQuestions from "@/data/questions/geography/countries-capitals.json";
import arithmeticQuestions from "@/data/questions/math/arithmetic.json";
import {
  recordGameResult,
} from "@/data/playerProfile";

const TOTAL_QUESTIONS = 20;
const QUESTION_TIME = 15;


type PlayerStats = {
  xp: number;
  bestScore: number;
  dailyStreak: number;
  lastPlayedDate: string | null;
  totalGames: number;
  totalCorrect: number;

  lastDailyDate?: string | null;
  dailyBestScore?: number;
  dailyCompleted?: number;
};

const DEFAULT_STATS: PlayerStats = {
  xp: 0,
  bestScore: 0,
  dailyStreak: 0,
  lastPlayedDate: null,
  totalGames: 0,
  totalCorrect: 0,

  lastDailyDate: null,
  dailyBestScore: 0,
  dailyCompleted: 0,
};

function getDateString(date = new Date()) {
  const year = date.getFullYear();

  const month = String(
    date.getMonth() + 1
  ).padStart(2, "0");

  const day = String(
    date.getDate()
  ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getYesterdayString() {
  const date = new Date();

  date.setDate(
    date.getDate() - 1
  );

  return getDateString(date);
}

/*
  Tạo số random cố định theo ngày.

  Nhờ vậy:
  - Hôm nay ai chơi cũng nhận cùng bộ câu hỏi.
  - F5 không đổi bộ câu hỏi.
  - Sang ngày mai sẽ có bộ mới.
*/
function createSeed(text: string) {
  let hash = 0;

  for (
    let i = 0;
    i < text.length;
    i++
  ) {
    hash =
      (hash << 5) -
      hash +
      text.charCodeAt(i);

    hash |= 0;
  }

  return Math.abs(hash);
}

function seededRandom(
  seed: number
) {
  const x =
    Math.sin(seed) * 10000;

  return x - Math.floor(x);
}

function seededShuffle<T>(
  array: T[],
  seed: number
) {
  const result = [...array];

  for (
    let i = result.length - 1;
    i > 0;
    i--
  ) {
    const random =
      seededRandom(seed + i * 999);

    const j =
      Math.floor(
        random * (i + 1)
      );

    [result[i], result[j]] = [
      result[j],
      result[i],
    ];
  }

  return result;
}
function shuffleAnswers(
  question: QuizQuestion,
  seed: number
): QuizQuestion {
  return {
    ...question,
    answers: seededShuffle(
      question.answers,
      seed
    ),
  };
}
function createDailyQuestions() {
  const today = getDateString();
  const baseSeed = createSeed(today);

  const geographyPool = (
    geographyQuestions as QuizQuestion[]
  ).filter(
    (question) =>
      question.difficulty === "easy" &&
      (
        question.questionType === "country-from-flag" ||
        question.questionType === "country-from-capital"
      )
  );

const mathPool = (
  arithmeticQuestions as QuizQuestion[]
).filter(
  (question) => {
    const text =
      `${question.question} ${question.correctAnswer}`;

    const hasMultiplyOrDivide =
      text.includes("×") ||
      text.includes("*") ||
      text.includes("x") ||
      text.includes("X") ||
      text.includes("÷") ||
      text.includes("/");

    return (
      question.difficulty === "easy" &&
      !hasMultiplyOrDivide
    );
  }
);

  const selectedQuestions = [
    ...seededShuffle(
      geographyPool,
      baseSeed
    ).slice(0, 10),

    ...seededShuffle(
      mathPool,
      baseSeed + 1000
    ).slice(0, 10),
  ];

  return seededShuffle(
    selectedQuestions,
    baseSeed + 2000
  ).map((question, index) =>
    shuffleAnswers(
      question,
      baseSeed + index * 5678
    )
  );
}

function getLevel(xp: number) {
  return (
    Math.floor(xp / 1000) + 1
  );
}

export default function DailyPage() {
  const dailyQuestions =
    useMemo(
      () =>
        createDailyQuestions(),
      []
    );

  const [questionNumber, setQuestionNumber] =
    useState(0);

const question = dailyQuestions[questionNumber];

  const [score, setScore] =
    useState(0);

  const [correctCount, setCorrectCount] =
    useState(0);

  const [streak, setStreak] =
    useState(0);

  const [bestStreak, setBestStreak] =
    useState(0);

  const [timeLeft, setTimeLeft] =
    useState(QUESTION_TIME);

  const [
    selectedAnswer,
    setSelectedAnswer,
  ] = useState<
    string | null
  >(null);

  const [
    gameStarted,
    setGameStarted,
  ] = useState(false);

  const [
    gameFinished,
    setGameFinished,
  ] = useState(false);

  const [
    alreadyCompleted,
    setAlreadyCompleted,
  ] = useState(false);

  const [
    earnedXp,
    setEarnedXp,
  ] = useState(0);

  const [
    playerLevel,
    setPlayerLevel,
  ] = useState(1);

  const [
    dailyStreak,
    setDailyStreak,
  ] = useState(0);

  const savedRef =
    useRef(false);

  /*
  ==================================
  KIỂM TRA HÔM NAY ĐÃ CHƠI CHƯA
  ==================================
  */

  useEffect(() => {
    try {
      const saved =
        localStorage.getItem(
          "ghmn_player_stats"
        );

      if (!saved) return;

      const stats: PlayerStats =
        {
          ...DEFAULT_STATS,
          ...JSON.parse(saved),
        };

      setDailyStreak(
        stats.dailyStreak
      );

      setPlayerLevel(
        getLevel(stats.xp)
      );

      if (
        stats.lastDailyDate ===
        getDateString()
      ) {
        setAlreadyCompleted(
          true
        );
      }
    } catch (error) {
      console.error(
        "Không thể đọc Daily Challenge:",
        error
      );
    }
  }, []);

  const progress =
    (timeLeft /
      QUESTION_TIME) *
    100;

  function startChallenge() {
    setQuestionNumber(0);

    setScore(0);
    setCorrectCount(0);

    setStreak(0);
    setBestStreak(0);

    setTimeLeft(
      QUESTION_TIME
    );

    setSelectedAnswer(null);

    setGameStarted(true);
    setGameFinished(false);

    setEarnedXp(0);

    savedRef.current =
      false;
  }

  function nextQuestion() {
    if (
      questionNumber >=
      TOTAL_QUESTIONS - 1
    ) {
      setGameFinished(true);
      return;
    }

    setQuestionNumber(
      (prev) => prev + 1
    );

    setSelectedAnswer(null);

    setTimeLeft(
      QUESTION_TIME
    );
  }

  function handleAnswer(
    answerName: string
  ) {
    if (
      selectedAnswer ||
      gameFinished
    ) {
      return;
    }

    setSelectedAnswer(
      answerName
    );

const isCorrect =
  answerName === question.correctAnswer;

    if (isCorrect) {
      const newStreak =
        streak + 1;

      /*
        Daily Challenge cho điểm:
        100 điểm cơ bản
        + bonus tốc độ
        + bonus combo
      */

      const speedBonus =
        timeLeft * 5;

      const comboBonus =
        streak * 20;

      setScore(
        (prev) =>
          prev +
          100 +
          speedBonus +
          comboBonus
      );

      setCorrectCount(
        (prev) => prev + 1
      );

      setStreak(
        newStreak
      );

      setBestStreak(
        (prev) =>
          Math.max(
            prev,
            newStreak
          )
      );
    } else {
      setStreak(0);
    }

    setTimeout(
      nextQuestion,
      5000
    );
  }

  /*
  ==================================
  TIMER
  ==================================
  */

  useEffect(() => {
    if (!gameStarted) return;

    if (gameFinished) return;

    if (selectedAnswer) return;

    if (timeLeft <= 0) {
      setSelectedAnswer(
        "__timeout__"
      );

      setStreak(0);

      const timeout =
        setTimeout(
          nextQuestion,
          5000
        );

      return () =>
        clearTimeout(
          timeout
        );
    }

    const timer =
      setTimeout(() => {
        setTimeLeft(
          (prev) =>
            prev - 1
        );
      }, 1000);

    return () =>
      clearTimeout(timer);
  }, [
    timeLeft,
    gameStarted,
    gameFinished,
    selectedAnswer,
    questionNumber,
  ]);

  /*
  ==================================
  LƯU DAILY CHALLENGE
  ==================================
  */

  useEffect(() => {
    if (!gameFinished) return;

    if (savedRef.current)
      return;

    savedRef.current = true;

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

      const today =
        getDateString();

      const yesterday =
        getYesterdayString();

      /*
        XP Daily Challenge:

        +60 XP / câu đúng
        +10 XP / best streak
        +100 XP hoàn thành Daily
      */

      const xpGained =
        correctCount * 60 +
        bestStreak * 10 +
        100;

      let newDailyStreak =
        stats.dailyStreak;

      /*
        Chỉ tăng Daily Streak
        nếu chưa hoàn thành hôm nay.
      */

      if (
        stats.lastDailyDate !==
        today
      ) {
        if (
          stats.lastDailyDate ===
          yesterday
        ) {
          newDailyStreak =
            stats.dailyStreak + 1;
        } else {
          newDailyStreak = 1;
        }
      }

      const newXp =
        stats.xp +
        xpGained;

      const newStats: PlayerStats =
        {
          ...stats,

          xp: newXp,

          bestScore:
            Math.max(
              stats.bestScore,
              score
            ),

          dailyStreak:
            newDailyStreak,

          totalGames:
            stats.totalGames + 1,

          totalCorrect:
            stats.totalCorrect +
            correctCount,

          lastDailyDate:
            today,

          dailyBestScore:
            Math.max(
              stats.dailyBestScore ??
                0,
              score
            ),

          dailyCompleted:
            (stats.dailyCompleted ??
              0) + 1,
        };

      localStorage.setItem(
        "ghmn_player_stats",
        JSON.stringify(
          newStats
        )
      );
      recordGameResult({
        category: "geography",
        topic: undefined,
        score,
        totalQuestions: dailyQuestions.length,
        correctAnswers: correctCount,
      });
      setEarnedXp(
        xpGained
      );

      setPlayerLevel(
        getLevel(newXp)
      );

      setDailyStreak(
        newDailyStreak
      );

      setAlreadyCompleted(
        true
      );
    } catch (error) {
      console.error(
        "Không thể lưu Daily Challenge:",
        error
      );
    }
  }, [
    gameFinished,
    correctCount,
    bestStreak,
    score,
  ]);

  /*
  ==================================
  MÀN GIỚI THIỆU
  ==================================
  */

  if (!gameStarted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
        <div className="w-full max-w-xl rounded-3xl border border-slate-800 bg-slate-900 p-7 text-center sm:p-9">
          <div className="text-7xl">
            🎯
          </div>

          <div className="mt-5 inline-flex rounded-full bg-orange-500/10 px-4 py-2 text-sm font-bold text-orange-400">
            🔥 DAILY CHALLENGE
          </div>

          <h1 className="mt-5 text-3xl font-black sm:text-4xl">
            THỬ THÁCH HÔM NAY
          </h1>

          <p className="mt-3 text-slate-400">
            Một bộ câu hỏi mới
            mỗi ngày.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                20
              </div>

              <div className="text-xs text-slate-400">
                Câu hỏi
              </div>
            </div>

            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                15s
              </div>

              <div className="text-xs text-slate-400">
                Mỗi câu
              </div>
            </div>

            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                🔥 {dailyStreak}
              </div>

              <div className="text-xs text-slate-400">
                Streak
              </div>
            </div>
          </div>

          {alreadyCompleted ? (
            <div className="mt-7 rounded-2xl border border-green-800 bg-green-950/40 p-5">
              <div className="text-xl font-black text-green-400">
                ✅ Đã hoàn thành hôm nay!
              </div>

              <p className="mt-2 text-sm text-green-200/70">
                Bạn vẫn có thể
                chơi lại để luyện
                tập, nhưng Daily
                Streak chỉ được
                tính một lần mỗi
                ngày.
              </p>
            </div>
          ) : (
            <div className="mt-7 rounded-2xl border border-blue-900 bg-blue-950/30 p-4 text-sm text-blue-300">
              ⭐ Hoàn thành hôm
              nay để giữ Daily
              Streak.
            </div>
          )}

          <button
            onClick={
              startChallenge
            }
            className="mt-7 w-full rounded-2xl bg-white px-6 py-4 text-lg font-black text-slate-950 transition hover:scale-[1.02]"
          >
            {alreadyCompleted
              ? "🔄 CHƠI LẠI"
              : "🚀 BẮT ĐẦU THỬ THÁCH"}
          </button>

          <Link
            href="/"
            className="mt-5 inline-block text-sm text-slate-500 transition hover:text-white"
          >
            ← 🏠 Về trang chủ
          </Link>
        </div>
      </main>
    );
  }

  /*
  ==================================
  RESULT
  ==================================
  */

  if (gameFinished) {
    const accuracy =
      Math.round(
        (correctCount /
          TOTAL_QUESTIONS) *
          100
      );

    let rank =
      "📚 Hôm nay học thêm một chút!";

    if (accuracy === 100)
      rank =
        "🧠 Hoàn hảo!";

    else if (
      accuracy >= 80
    )
      rank =
        "🔥 Xuất sắc!";

    else if (
      accuracy >= 60
    )
      rank =
        "👏 Rất tốt!";

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
        <div className="w-full max-w-xl rounded-3xl border border-slate-800 bg-slate-900 p-7 text-center">
          <div className="text-6xl">
            🏆
          </div>

          <h1 className="mt-4 text-3xl font-black">
            HOÀN THÀNH HÔM NAY!
          </h1>

          <div className="mt-7 text-6xl font-black text-yellow-400">
            {score}
          </div>

          <div className="text-slate-400">
            điểm
          </div>

          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                {correctCount}/10
              </div>

              <div className="text-xs text-slate-400">
                Câu đúng
              </div>
            </div>

            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                {accuracy}%
              </div>

              <div className="text-xs text-slate-400">
                Chính xác
              </div>
            </div>

            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                {bestStreak}
              </div>

              <div className="text-xs text-slate-400">
                Combo
              </div>
            </div>
          </div>

          <div className="mt-5 rounded-2xl bg-blue-950 p-5 text-xl font-black">
            {rank}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-purple-950/50 p-4">
              <div className="text-sm text-purple-300">
                XP nhận được
              </div>

              <div className="mt-1 text-2xl font-black">
                +{earnedXp} XP
              </div>
            </div>

            <div className="rounded-2xl bg-orange-950/50 p-4">
              <div className="text-sm text-orange-300">
                Daily Streak
              </div>

              <div className="mt-1 text-2xl font-black">
                🔥 {dailyStreak}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-2xl bg-slate-800 p-4">
            ⭐ Level{" "}
            <strong>
              {playerLevel}
            </strong>
          </div>

          <div className="mt-7 grid gap-3">
            <Link
              href="/"
              className="rounded-2xl bg-white px-6 py-4 font-black text-slate-950"
            >
              🏠 VỀ TRANG CHỦ
            </Link>

            <button
              onClick={() => {
                setGameStarted(false);
                setGameFinished(false);
              }}
              className="rounded-2xl bg-slate-800 px-6 py-4 font-bold"
            >
              🎯 XEM DAILY CHALLENGE
            </button>
          </div>
        </div>
      </main>
    );
  }

  /*
  ==================================
  GAME
  ==================================
  */

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
      <div className="w-full max-w-2xl rounded-3xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
        <div className="mb-5">
        <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-400 transition hover:text-white"
        >
            ← 🏠 Về trang chủ
        </Link>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>
            🎯 Daily • Câu{" "}
            {questionNumber + 1}/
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

        {question.image && (
          <div className="mt-7 flex justify-center">
            <img
              src={question.image}
              alt="Hình minh họa câu hỏi"
              className="max-h-30 max-w-full rounded-xl border border-slate-700 object-contain shadow-lg"
            />
          </div>
        )}

        <h1 className="mt-7 text-xl font-black leading-snug sm:text-xl">
          {question.question}
        </h1>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {question.answers.map(
            (answer) => {
              const isCorrect =
                answer === question.correctAnswer;

              const isSelected =
                selectedAnswer === answer;

              let style =
                "bg-slate-800 hover:bg-slate-700";

              if (
                selectedAnswer
              ) {
                if (isCorrect)
                  style =
                    "bg-green-600";
                else if (
                  isSelected
                )
                  style =
                    "bg-red-600";
                else
                  style =
                    "bg-slate-800 opacity-40";
              }

              return (
                <button
                  key={answer}
                  disabled={
                    !!selectedAnswer
                  }
                  onClick={() =>
                    handleAnswer(answer)
                  }
                  className={`rounded-2xl p-5 text-lg font-bold transition ${style}`}
                >
                  {answer}
                </button>
              );
            }
          )}
        </div>

        {selectedAnswer && (
  <div className="mt-6 rounded-2xl bg-slate-950/70 p-5 text-center">
    {selectedAnswer === "__timeout__" ? (
      <div className="text-lg font-black text-yellow-400">
        ⏰ Hết giờ!
      </div>
    ) : selectedAnswer === question.correctAnswer ? (
      <div className="text-lg font-black text-green-400">
        ✅ Chính xác!
      </div>
    ) : (
      <div className="text-lg font-black text-red-400">
        ❌ Chưa chính xác!
      </div>
    )}

    <div className="mt-3 text-base text-white">
      Đáp án đúng:{" "}
      <strong>
        {question.correctAnswer}
      </strong>
    </div>

    {question.explanation && (
  <div className="mt-4 rounded-xl border border-yellow-900/40 bg-yellow-950/20 p-4 text-left">
    <div className="font-black text-yellow-300">
      💡 Giải thích
    </div>

    <p className="mt-2 text-sm font-normal leading-relaxed text-slate-300">
      {question.explanation}
    </p>
  </div>
)}
  </div>
)}

        <div className="mt-8 flex justify-between">
          <span>
            🔥 Combo:{" "}
            <strong>
              {streak}
            </strong>
          </span>

          <span
            className={
              timeLeft <= 3
                ? "font-black text-red-400"
                : "font-bold"
            }
          >
            ⏱ {timeLeft}s
          </span>
        </div>
      </div>
    </main>
  );
}