"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categories } from "@/data/questions";
import {
  loadPlayerProfile,
  type PlayerProfile,
} from "@/data/playerProfile";

const topicNames: Record<string, string> = {
  // Địa lý
  "vietnam-geography": "Địa lý Việt Nam",
  "countries-capitals": "Quốc gia - Thủ đô",
  "continents-regions": "Châu lục - Khu vực",
  "population-area": "Dân số - Diện tích",
  "mountains-rivers": "Sông - Núi - Hồ",
  "oceans-seas-islands": "Biển - Đại dương",
  "climate-nature": "Khí hậu - Thiên nhiên",
  "economic-geography": "Địa lý kinh tế",
  "world-geography": "Địa lý thế giới",
  "map-directions": "Bản đồ - Phương hướng",

  // Lịch sử
  vietnam: "Lịch sử Việt Nam",
  world: "Lịch sử thế giới",

  // Toán học
  arithmetic: "Số học",
  fractions: "Phân số",
  percent: "Phần trăm",
  algebra: "Đại số",
  geometry: "Hình học",
  logic: "Tư duy Logic",
  practical: "Toán thực tế",
  powers: "Lũy thừa và căn",

  // Hóa học
  "atomic-periodic-table":
    "Nguyên tử - Bảng tuần hoàn",
  "elements-compounds":
    "Nguyên tố - Hợp chất",
  "formula-valency":
    "Hóa trị - Công thức hóa học",
  "reactions-equations":
    "Phản ứng hóa học",
  "mole-calculations":
    "Mol - Tính toán",
  "acids-bases-salts":
    "Axit - Bazơ - Muối",
  "metals-nonmetals":
    "Kim loại - Phi kim",
  "everyday-chemistry":
    "Hóa học đời sống",

  // Vật lý
  mechanics: "Cơ học",
  motion: "Chuyển động",
  "work-energy": "Công và năng lượng",
  electricity: "Điện học",
  heat: "Nhiệt học",
  optics: "Quang học",
  sound: "Âm học",
  pressure: "Áp suất",

  // Sinh học
  cell: "Tế bào",
  human: "Cơ thể người",
  plants: "Thực vật",
  animals: "Động vật",
  genetics: "Di truyền học",
  ecology: "Sinh thái và tiến hóa",

  // Khoa học
  vehicles: "Phương tiện",
  aerospace: "Hàng không và vũ trụ",
  energy: "Nhiên liệu và năng lượng",
  space: "Không gian",
  invention: "Phát minh",
  inventions: "Phát minh",

  // Tiếng Anh
  vocabulary: "Từ vựng",
  grammar: "Ngữ pháp",
};

function getTopicName(topic: string) {
  return topicNames[topic] ?? topic;
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("vi-VN").format(value);
}

export default function Home() {
  const [profile, setProfile] =
    useState<PlayerProfile | null>(null);

  useEffect(() => {
    setProfile(loadPlayerProfile());
  }, []);

  const gamesPlayed =
    profile?.gamesPlayed ?? 0;

  const totalScore =
    profile?.totalScore ?? 0;

  const questionsAnswered =
    profile?.questionsAnswered ?? 0;

  const correctAnswers =
    profile?.correctAnswers ?? 0;

  const wrongAnswers =
    profile?.wrongAnswers ?? 0;

  const accuracy =
    questionsAnswered > 0
      ? Math.round(
          (correctAnswers /
            questionsAnswered) *
            100
        )
      : 0;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="text-5xl">
              🧠
            </div>

            <div>
              <h1 className="text-2xl font-black sm:text-3xl">
                GIỎI HƠN MỖI NGÀY
              </h1>

              <p className="mt-1 text-sm text-slate-400">
                Chơi vui • Học nhanh • Biết
                thêm mỗi ngày
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-3">
            <div className="text-xs text-slate-500">
              Bài đã hoàn thành
            </div>

            <div className="text-xl font-black text-blue-400">
              {formatNumber(gamesPlayed)} bài
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-5 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-3xl border border-blue-900/50 bg-gradient-to-br from-blue-950 via-slate-900 to-slate-900 p-7 sm:p-10">
            <div className="inline-flex rounded-full bg-blue-500/10 px-4 py-2 text-sm font-bold text-blue-300">
              🧠 Giỏi hơn chính bạn của ngày
              hôm qua
            </div>

            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">
              Mỗi ngày biết thêm{" "}
              <span className="text-blue-400">
                một điều mới.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-slate-300">
              Luyện kiến thức từ Địa lý,
              Lịch sử, Toán học đến Khoa học
              và Tiếng Anh.
            </p>

            <Link
              href="/daily"
              className="mt-7 inline-flex rounded-2xl bg-white px-7 py-4 font-black text-slate-950 transition hover:scale-[1.03]"
            >
              🎯 THỬ THÁCH HÔM NAY →
            </Link>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6">
            <div className="text-sm text-slate-400">
              Tổng thành tích
            </div>

            <div className="mt-2 text-4xl font-black text-yellow-400">
              {formatNumber(totalScore)}
            </div>

            <div className="text-sm text-slate-500">
              tổng điểm
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-slate-800 p-4">
                <div className="text-2xl">
                  🎮
                </div>

                <div className="mt-2 text-2xl font-black">
                  {formatNumber(gamesPlayed)}
                </div>

                <div className="text-xs text-slate-400">
                  Bài đã làm
                </div>
              </div>

              <div className="rounded-2xl bg-slate-800 p-4">
                <div className="text-2xl">
                  🎯
                </div>

                <div className="mt-2 text-2xl font-black">
                  {accuracy}%
                </div>

                <div className="text-xs text-slate-400">
                  Độ chính xác
                </div>
              </div>

              <div className="rounded-2xl bg-slate-800 p-4">
                <div className="text-2xl">
                  ✅
                </div>

                <div className="mt-2 text-2xl font-black text-green-400">
                  {formatNumber(
                    correctAnswers
                  )}
                </div>

                <div className="text-xs text-slate-400">
                  Câu đúng
                </div>
              </div>

              <div className="rounded-2xl bg-slate-800 p-4">
                <div className="text-2xl">
                  ❌
                </div>

                <div className="mt-2 text-2xl font-black text-red-400">
                  {formatNumber(wrongAnswers)}
                </div>

                <div className="text-xs text-slate-400">
                  Câu sai
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-blue-500/10 p-4 text-center">
              <div className="text-sm text-blue-300">
                Tổng số câu đã trả lời
              </div>

              <div className="mt-1 text-2xl font-black text-blue-400">
                {formatNumber(
                  questionsAnswered
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-10">
          <div>
            <h2 className="text-3xl font-black">
              📚 Thư viện kiến thức
            </h2>

            <p className="mt-2 text-slate-400">
              Chọn một môn để luyện tập và
              theo dõi tiến trình của bạn.
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const categoryStats =
                profile?.categories[
                  category.id
                ];

              const categoryGames =
                categoryStats?.gamesPlayed ??
                0;

              const categoryScore =
                categoryStats?.totalScore ??
                0;

              const topicEntries =
                Object.entries(
                  categoryStats?.topics ?? {}
                )
                  .sort(
                    (first, second) =>
                      second[1].gamesPlayed -
                      first[1].gamesPlayed
                  )
                  .slice(0, 3);

              return (
                <article
                  key={category.id}
                  className="flex flex-col rounded-3xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-blue-500"
                >
                  <Link
                    href={`/subjects/${category.id}`}
                    className="group flex flex-1 flex-col"
                  >
                    <div className="text-6xl">
                      {category.icon}
                    </div>

                    <h3 className="mt-5 text-2xl font-black">
                      {category.name}
                    </h3>

                    <p className="mt-2 min-h-12 text-sm text-slate-400">
                      {category.description}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <div className="rounded-xl bg-slate-800 p-3">
                        <div className="text-lg font-black">
                          {formatNumber(
                            categoryGames
                          )}
                        </div>

                        <div className="text-xs text-slate-500">
                          Bài đã làm
                        </div>
                      </div>

                      <div className="rounded-xl bg-slate-800 p-3">
                        <div className="text-lg font-black text-yellow-400">
                          {formatNumber(
                            categoryScore
                          )}
                        </div>

                        <div className="text-xs text-slate-500">
                          Tổng điểm
                        </div>
                      </div>
                    </div>

                    {topicEntries.length >
                      0 && (
                      <div className="mt-4 space-y-2">
                        {topicEntries.map(
                          ([
                            topicId,
                            topicStats,
                          ]) => (
                            <div
                              key={topicId}
                              className="flex items-center justify-between rounded-xl bg-slate-950/70 px-3 py-2 text-xs"
                            >
                              <span className="truncate text-slate-400">
                                {getTopicName(
                                  topicId
                                )}
                              </span>

                              <strong className="ml-2 shrink-0 text-white">
                                {
                                  topicStats.gamesPlayed
                                }{" "}
                                bài
                              </strong>
                            </div>
                          )
                        )}
                      </div>
                    )}

                    <div className="mt-5 font-bold text-blue-400 transition group-hover:translate-x-1">
                      Khám phá →
                    </div>
                  </Link>

                  
                </article>
              );
            })}
          </div>
        </section>

        <footer className="mt-14 border-t border-slate-900 py-8 text-center text-sm text-slate-600">
          🧠 Giỏi Hơn Mỗi Ngày
        </footer>
      </div>
    </main>
  );
}