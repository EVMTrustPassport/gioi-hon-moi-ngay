"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  categories,
  questionBank,
  QuestionCategory,
  QuestionDifficulty,
  QuizQuestion,
} from "@/data/questions";
import {
  recordGameResult,
} from "@/data/playerProfile";
const TOTAL_QUESTIONS = 15;
const QUESTION_TIME = 15;
const ANSWER_REVIEW_TIME = 3500;

type Difficulty =
  | QuestionDifficulty
  | "all";

function shuffle<T>(items: T[]) {
  const result = [...items];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(
      Math.random() * (i + 1),
    );

    [result[i], result[j]] = [
      result[j],
      result[i],
    ];
  }

  return result;
}

function selectDiverseQuestions(
  questions: QuizQuestion[],
  amount: number,
) {
  const shuffled = shuffle(questions);

  const byType = new Map<
    string,
    QuizQuestion[]
  >();

  for (const question of shuffled) {
    const type =
      question.questionType ??
      "general";

    if (!byType.has(type)) {
      byType.set(type, []);
    }

    byType.get(type)!.push(question);
  }

  const typeNames = shuffle(
    [...byType.keys()],
  );

  const selected: QuizQuestion[] = [];
  const selectedIds = new Set<string>();

  /*
   * Vòng 1:
   * mỗi questionType lấy tối đa 1 câu.
   */
  for (const type of typeNames) {
    const pool = byType.get(type);

    if (!pool?.length) {
      continue;
    }

    const question = pool[0];

    selected.push(question);
    selectedIds.add(question.id);

    if (selected.length >= amount) {
      return selected;
    }
  }

  /*
   * Nếu chưa đủ 15 vì topic có ít type,
   * lấy thêm nhưng vẫn random.
   */
  const remaining = shuffle(
    questions.filter(
      question =>
        !selectedIds.has(question.id),
    ),
  );

  for (const question of remaining) {
    selected.push(question);

    if (selected.length >= amount) {
      break;
    }
  }

  return selected;
}

export default function QuizPage() {
    const params = useParams<{
    category: string;
    topic: string;
    }>();

    const categoryId =
    (params?.category ?? "") as QuestionCategory;

    const topic = params?.topic ?? "";

  const category = categories.find(
    (item) =>
      item.id === categoryId
  );

  const [
    difficulty,
    setDifficulty,
  ] = useState<Difficulty | null>(
    null
  );

  const [
    questions,
    setQuestions,
  ] = useState<QuizQuestion[]>([]);

  const [
    questionIndex,
    setQuestionIndex,
  ] = useState(0);

  const [score, setScore] =
    useState(0);

  const [
    correctCount,
    setCorrectCount,
  ] = useState(0);

  const [streak, setStreak] =
    useState(0);

  const [
    bestStreak,
    setBestStreak,
  ] = useState(0);

  const [
    timeLeft,
    setTimeLeft,
  ] = useState(
    QUESTION_TIME
  );

  const [
    selectedAnswer,
    setSelectedAnswer,
  ] = useState<
    string | null
  >(null);

  const [
    gameFinished,
    setGameFinished,
  ] = useState(false);

    const feedbackRef =
    useRef<HTMLDivElement | null>(
        null
    );
    const resultSavedRef = useRef(false);

  const currentQuestion =
    questions[questionIndex];

  const availableQuestions =
    useMemo(() => {
      let result =
        questionBank.filter(
          (question) =>
            question.category ===
            categoryId
        );

      if (topic !== "all") {
        result =
          result.filter(
            (question) =>
              question.topic ===
              topic
          );
      }

      return result;
    }, [categoryId, topic]);

 function startGame(
  level: Difficulty
) {
    resultSavedRef.current = false;
  let pool =
    availableQuestions;

  /*
   * Lọc theo độ khó.
   */
  if (level !== "all") {
    const filtered =
      availableQuestions.filter(
        (question) =>
          question.difficulty ===
          level
      );

    if (filtered.length > 0) {
      pool = filtered;
    }
  }

  /*
   * QUAN TRỌNG:
   * Không dùng:
   *
   * shuffle(pool).slice(0, 15)
   *
   * nữa.
   *
   * Phải lấy câu hỏi theo
   * questionType để tránh 15 câu
   * cùng một dạng.
   */
    const selected =
    selectDiverseQuestions(
        pool,
        Math.min(
        TOTAL_QUESTIONS,
        pool.length
        )
    );

  setDifficulty(level);

  setQuestions(selected);

  setQuestionIndex(0);

  setScore(0);

  setCorrectCount(0);

  setStreak(0);

  setBestStreak(0);

  setTimeLeft(
    QUESTION_TIME
  );

  setSelectedAnswer(null);

  setGameFinished(false);
}

  function nextQuestion() {
    if (
      questionIndex >=
      questions.length - 1
    ) {
      setGameFinished(true);
      return;
    }

    setQuestionIndex(
      (prev) => prev + 1
    );

    setSelectedAnswer(null);

    setTimeLeft(
      QUESTION_TIME
    );
  }

  function handleAnswer(
    answer: string
  ) {
    if (
      !currentQuestion ||
      selectedAnswer
    ) {
      return;
    }

    setSelectedAnswer(
      answer
    );

    const isCorrect =
      answer ===
      currentQuestion.correctAnswer;

    if (isCorrect) {
      const newStreak =
        streak + 1;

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
    ANSWER_REVIEW_TIME
    );
  }

  useEffect(() => {
    if (
      !difficulty ||
      !currentQuestion ||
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

        const timeout =
        setTimeout(
            nextQuestion,
            ANSWER_REVIEW_TIME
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
    difficulty,
    currentQuestion,
    gameFinished,
    selectedAnswer,
    timeLeft,
  ]);
    useEffect(() => {
    if (!gameFinished) return;
    if (resultSavedRef.current) return;
    if (questions.length === 0) return;

    resultSavedRef.current = true;

    recordGameResult({
        category: categoryId,

        // Một lượt "Tổng hợp" không thuộc riêng topic nào.
        topic:
        topic === "all"
            ? undefined
            : topic,

        score,
        totalQuestions: questions.length,
        correctAnswers: correctCount,
    });
    }, [
    gameFinished,
    categoryId,
    topic,
    score,
    questions.length,
    correctCount,
    ]);
    useEffect(() => {
  if (!selectedAnswer) return;

  const frame =
    requestAnimationFrame(() => {
      feedbackRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });

  return () => {
    cancelAnimationFrame(frame);
  };
}, [selectedAnswer]);

  if (!category) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        Không tìm thấy môn học.
      </main>
    );
  }

  if (!difficulty) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
        <div className="w-full max-w-xl rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
          <div className="text-6xl">
            {category.icon}
          </div>

          <h1 className="mt-5 text-3xl font-black">
            {category.name}
          </h1>

          <p className="mt-2 text-slate-400">
            Có{" "}
            {
              availableQuestions.length
            }{" "}
            câu hỏi trong chủ đề này.
          </p>

          {availableQuestions.length ===
          0 ? (
            <div className="mt-8">
              <p className="text-red-400">
                Chưa có câu hỏi cho chủ đề
                này.
              </p>

              <Link
                href={`/subjects/${categoryId}`}
                className="mt-5 inline-block rounded-2xl bg-white px-6 py-3 font-black text-slate-950"
              >
                ← Quay lại
              </Link>
            </div>
          ) : (
            <>
              <h2 className="mt-8 font-black">
                Chọn độ khó
              </h2>

              <div className="mt-4 grid gap-3">
                <button
                  onClick={() =>
                    startGame(
                      "easy"
                    )
                  }
                  className="rounded-2xl bg-green-600 p-4 font-black"
                >
                  🟢 DỄ
                </button>

                <button
                  onClick={() =>
                    startGame(
                      "medium"
                    )
                  }
                  className="rounded-2xl bg-yellow-600 p-4 font-black"
                >
                  🟡 TRUNG BÌNH
                </button>

                <button
                  onClick={() =>
                    startGame(
                      "hard"
                    )
                  }
                  className="rounded-2xl bg-red-600 p-4 font-black"
                >
                  🔴 KHÓ
                </button>

                <button
                  onClick={() =>
                    startGame(
                      "all"
                    )
                  }
                  className="rounded-2xl bg-blue-600 p-4 font-black"
                >
                  🧠 TẤT CẢ
                </button>
              </div>

              <Link
                href={`/subjects/${categoryId}`}
                className="mt-6 inline-block text-sm text-slate-500 hover:text-white"
              >
                ← Quay lại môn học
              </Link>
            </>
          )}
        </div>
      </main>
    );
  }

  if (
    questions.length === 0
  ) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
        <div className="text-center">
          <h1 className="text-2xl font-black">
            Chưa đủ câu hỏi
          </h1>

          <button
            onClick={() =>
              setDifficulty(null)
            }
            className="mt-5 rounded-2xl bg-white px-6 py-3 font-black text-slate-950"
          >
            Chọn lại
          </button>
        </div>
      </main>
    );
  }

  if (gameFinished) {
    const accuracy =
      Math.round(
        (correctCount /
          questions.length) *
          100
      );

    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-8 text-white">
        <div className="w-full max-w-xl rounded-3xl border border-slate-800 bg-slate-900 p-8 text-center">
          <div className="text-6xl">
            🎉
          </div>

          <h1 className="mt-5 text-3xl font-black">
            HOÀN THÀNH!
          </h1>

          <div className="mt-6 text-6xl font-black text-yellow-400">
            {score}
          </div>

          <p className="text-slate-400">
            điểm
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-slate-800 p-4">
              <div className="text-2xl font-black">
                {correctCount}/
                {questions.length}
              </div>

              <div className="text-xs text-slate-400">
                Đúng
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

          <div className="mt-7 grid gap-3">
            <button
              onClick={() =>
                setDifficulty(null)
              }
              className="rounded-2xl bg-white px-6 py-4 font-black text-slate-950"
            >
              🔄 CHƠI LẠI
            </button>

            <Link
              href={`/subjects/${categoryId}`}
              className="rounded-2xl bg-slate-800 px-6 py-4 font-black"
            >
              📚 VỀ MÔN HỌC
            </Link>

            <Link
              href="/"
              className="rounded-2xl border border-slate-700 px-6 py-4 font-black"
            >
              🏠 TRANG CHỦ
            </Link>
          </div>
        </div>
      </main>
    );
  }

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


        <div className="flex justify-between text-sm text-slate-400">
          <span>
            {category.icon}{" "}
            {category.name} • Câu{" "}
            {questionIndex + 1}/
            {questions.length}
          </span>

          <span>
            ⭐ {score}
          </span>
        </div>

        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-800">
          <div
            className={`h-full transition-all duration-1000 ${
              timeLeft <= 3
                ? "bg-red-500"
                : timeLeft <= 7
                  ? "bg-yellow-500"
                  : "bg-blue-500"
            }`}
            style={{
              width: `${
                (timeLeft /
                  QUESTION_TIME) *
                100
              }%`,
            }}
          />
        </div>

        <div className="mt-10 text-center">
            {currentQuestion.image && (
            <div className="mb-7 flex justify-center">
                <img
                src={currentQuestion.image}
                alt="Quốc kỳ cần nhận diện"
                className="max-h-48 max-w-full rounded-xl border border-slate-700 object-contain shadow-lg"
                />
            </div>
            )}

            <h1 className="whitespace-pre-line text-xl font-black leading-relaxed sm:text-2xl">
            {currentQuestion.question}
            </h1>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {currentQuestion.answers.map(
            (answer) => {
              const isCorrect =
                answer ===
                currentQuestion.correctAnswer;

              const isSelected =
                selectedAnswer ===
                answer;

              let style =
                "bg-slate-800 hover:bg-slate-700";

              if (
                selectedAnswer
              ) {
                if (isCorrect) {
                  style =
                    "bg-green-600";
                } else if (
                  isSelected
                ) {
                  style =
                    "bg-red-600";
                } else {
                  style =
                    "bg-slate-800 opacity-40";
                }
              }

              return (
                <button
                  key={answer}
                  disabled={
                    !!selectedAnswer
                  }
                  onClick={() =>
                    handleAnswer(
                      answer
                    )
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
            <div
                ref={feedbackRef}
                className="mt-6 scroll-mt-6 rounded-2xl bg-slate-950/60 p-5"
            >
            <div className="text-center text-lg font-black">
              {selectedAnswer ===
              "__timeout__" ? (
                <span className="text-yellow-400">
                  ⏰ Hết giờ!
                </span>
              ) : selectedAnswer ===
                currentQuestion.correctAnswer ? (
                <span className="text-green-400">
                  ✅ Chính xác!
                </span>
              ) : (
                <span className="text-red-400">
                  ❌ Chưa đúng!
                </span>
              )}
            </div>

            <div className="mt-3 text-center">
              Đáp án:{" "}
              <strong>
                {
                  currentQuestion.correctAnswer
                }
              </strong>
            </div>

{currentQuestion.explanation && (
  <div className="mt-4 rounded-xl border border-yellow-900/40 bg-yellow-950/20 p-4">
    <div className="font-black text-yellow-300">
      {currentQuestion.questionType ===
      "country-from-flag"
        ? "💡 Ý nghĩa quốc kỳ"
        : "💡 Giải thích"}
    </div>

    <p className="mt-2 text-sm leading-relaxed text-slate-300">
      {currentQuestion.explanation}
    </p>
  </div>
)}

            {currentQuestion.fact && (
              <p className="mt-2 text-sm leading-relaxed text-blue-300">
                📚 Bạn có biết?{" "}
                {
                  currentQuestion.fact
                }
              </p>
            )}
          </div>
        )}

        <div className="mt-7 flex justify-between">
          <span>
            🔥 Combo:{" "}
            {streak}
          </span>

          <span
            className={
              timeLeft <= 3
                ? "font-black text-red-400"
                : ""
            }
          >
            ⏱ {timeLeft}s
          </span>
        </div>
      </div>
    </main>
  );
}