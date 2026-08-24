"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  categories,
  questionBank,
  QuestionCategory,
} from "@/data/questions";

export default function SubjectPage() {
    const params = useParams<{
    category: string;
    }>();

    const categoryId =
    (params?.category ?? "") as QuestionCategory;

  const category = categories.find(
    (item) => item.id === categoryId
  );

  if (!category) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-white">
        <div className="text-center">
          <div className="text-6xl">🤔</div>

          <h1 className="mt-4 text-3xl font-black">
            Không tìm thấy môn học
          </h1>

          <Link
            href="/"
            className="mt-6 inline-block rounded-2xl bg-white px-6 py-3 font-black text-slate-950"
          >
            🏠 Về trang chủ
          </Link>
        </div>
      </main>
    );
  }

  const categoryQuestions = questionBank.filter(
    (question) =>
      question.category === categoryId
  );

  const topics =
    categoryId === "grade1"
      ? category.topics
      : Array.from(
          new Set(
            categoryQuestions.map(
              (question) => question.topic
            )
          )
        );
console.log("CATEGORY:", categoryId);
console.log("TOPICS:", topics);
function getTopicName(topic: string) {
  const names: Record<string, string> = {

    math: "Toán",
    vietnamese: "Tiếng Việt",
    nature: "Tự nhiên",
    life: "Đời sống",
    science: "Khoa học",
    history: "Lịch sử",
    geography: "Địa lý",
    flag: "Địa lý Quốc kỳ",

    // =========================
    // TOÁN HỌC
    // =========================
    arithmetic: "Số học",
    fractions: "Phân số",
    percent: "Phần trăm",
    algebra: "Đại số",
    geometry: "Hình học",
    logic: "Tư duy Logic",
    practical: "Toán thực tế",
    powers: "Lũy thừa và căn",

    // =========================
    // VẬT LÝ
    // =========================
    mechanics: "Cơ học",
    motion: "Chuyển động",
    "work-energy": "Công và năng lượng",
    electricity: "Điện học",
    heat: "Nhiệt học",
    optics: "Quang học",
    sound: "Âm học",
    pressure: "Áp suất",

    // =========================
    // HÓA HỌC
    // =========================
    "atomic-periodic-table": "Nguyên tử - Bảng tuần hoàn",
    "elements-compounds": "Nguyên tố - Hợp chất",
    "formula-valency": "Hóa trị - Công thức hóa học",
    "reactions-equations": "Phản ứng hóa học - Phương trình",
    "mole-calculations": "Mol - Tính toán",
    "acids-bases-salts": "Axit - Bazơ - Muối",
    "metals-nonmetals": "Kim loại - Phi kim",
    "everyday-chemistry": "Hóa học đời sống",

    // =========================
    // ĐỊA LÝ
    // =========================
    "vietnam-geography": "Địa lý Việt Nam",
    "countries-capitals": "Quốc gia - Thủ đô",
    "continents-regions": "Châu lục - Khu vực",
    "population-area": "Dân số - Diện tích",
    "mountains-rivers": "Sông - Núi - Hồ - Sa mạc",
    "oceans-seas-islands": "Biển - Đại dương - Hải đảo",
    "climate-nature": "Khí hậu - Thiên nhiên",
    "economic-geography": "Địa lý kinh tế",
    "world-geography": "Địa lý thế giới",
    "map-directions": "Bản đồ - Phương hướng - Múi giờ",

    // =========================
    // LỊCH SỬ
    // =========================
    vietnam: "Lịch sử Việt Nam",
    world: "Lịch sử thế giới",

    // =========================
    // SINH HỌC
    // =========================
    cell: "Tế bào",
    human: "Cơ thể người",
    plants: "Thực vật",
    animals: "Động vật",
    genetics: "Di truyền học",
    ecology: "Sinh thái & Tiến hóa",

    // =========================
    // KHOA HỌC
    // =========================
    
    "vehicles": "Phương tiện",
    "aerospace": "Hàng không & Vũ trụ",
    "energy": "Nhiên liệu & Năng lượng",
    "space": "Không gian",
    "invention": "Phát minh",

    // =========================
    // TIẾNG ANH
    // =========================
    vocabulary: "Từ vựng",
    grammar: "Ngữ pháp",
  };

  return names[topic] ?? topic;
}

function getTopicIcon(topic: string) {
  const icons: Record<string, string> = {

    math: "➕",
    vietnamese: "🔤",
    nature: "🌿",
    life: "🏠",
    science: "🔬",
    history: "📜",
    geography: "🌍",
    flag: "🏳️",

    // Địa lý
    "vietnam-geography": "🇻🇳",
    "countries-capitals": "🏙️",
    "continents-regions": "🌍",
    "population-area": "📊",
    "mountains-rivers": "🏔️",
    "oceans-seas-islands": "🌊",
    "climate-nature": "🌦️",
    "economic-geography": "🏭",
    "world-geography": "🌎",
    "map-directions": "🧭",

    // Lịch sử
    vietnam: "🇻🇳",
    world: "🌍",

    // Toán
    arithmetic: "➕",
    fractions: "➗",
    percent: "％",
    algebra: "𝑥",
    geometry: "📐",
    logic: "🧩",
    practical: "🧮",
    powers: "²",

    // Hóa học
    "atomic-periodic-table": "⚛️",
    "elements-compounds": "🧪",
    "formula-valency": "⚗️",
    "reactions-equations": "🔬",
    "mole-calculations": "🧮",
    "acids-bases-salts": "🧪",
    "metals-nonmetals": "🔩",
    "everyday-chemistry": "🏠",

    // Vật lý
    mechanics: "⚙️",
    motion: "🏃",
    "work-energy": "⚡",
    electricity: "🔌",
    heat: "🌡️",
    optics: "🔦",
    sound: "🔊",
    pressure: "🎈",

    // Sinh học
    human: "🧍",
    plants: "🌱",
    animals: "🐾",
    cell: "🧫",
    genetics: "🧬",
    ecology: "🌍",

    // Khoa học
    "vehicles": "🚗",
    "aerospace": "🚀",
    "energy": "⚡",
    "space": "🌌",
    "inventions": "💡",

    // Tiếng Anh
    vocabulary: "🔤",
    grammar: "📝",
  };

  return icons[topic] ?? "📚";
}

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-sm text-slate-400 transition hover:text-white"
          >
            ← Trang chủ
          </Link>

          <div className="text-sm text-slate-500">
            🧠 Giỏi Hơn Mỗi Ngày
          </div>
        </div>

        <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-7 sm:p-10">
          <div className="text-7xl">
            {category.icon}
          </div>

          <h1 className="mt-5 text-4xl font-black sm:text-5xl">
            {category.name}
          </h1>

          <p className="mt-3 max-w-2xl text-lg text-slate-400">
            {category.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
              📚 {categoryQuestions.length} câu hỏi
            </span>

            <span className="rounded-full bg-slate-800 px-4 py-2 text-sm">
              🎯 {topics.length} chủ đề
            </span>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-black">
            Chọn chủ đề
          </h2>

          {topics.length === 0 ? (
            <div className="mt-5 rounded-3xl border border-dashed border-slate-800 bg-slate-900/50 p-10 text-center">
              <div className="text-5xl">
                🚧
              </div>

              <h3 className="mt-4 text-xl font-black">
                Chưa có câu hỏi
              </h3>

              <p className="mt-2 text-slate-400">
                Bộ câu hỏi môn này đang được
                bổ sung.
              </p>
            </div>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <Link
                href={`/quiz/${categoryId}/all`}
                className="group rounded-3xl border border-blue-900 bg-blue-950/40 p-6 transition hover:-translate-y-1 hover:border-blue-500"
              >
                <div className="text-5xl">
                  🧠
                </div>

                <h3 className="mt-5 text-xl font-black">
                  Tổng hợp {category.name}
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Câu hỏi ngẫu nhiên từ tất cả
                  chủ đề.
                </p>

                <div className="mt-5 font-bold text-blue-400">
                  Bắt đầu →
                </div>
              </Link>

              {topics.map((topic) => {
                const count =
                  categoryQuestions.filter(
                    (question) =>
                      question.topic === topic
                  ).length;

                return (
                  <Link
                    key={topic}
                    href={`/quiz/${categoryId}/${topic}`}
                    className="group rounded-3xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-blue-500"
                  >
                    <div className="text-5xl">
                      {getTopicIcon(topic)}
                    </div>

                    <h3 className="mt-5 text-xl font-black">
                      {getTopicName(topic)}
                    </h3>

                    <p className="mt-2 text-sm text-slate-400">
                      {categoryId === "grade1" && topic === "math"
                        ? "Câu hỏi được sinh tự động theo năng lực"
                        : `${count} câu hỏi hiện có`}
                    </p>

                    <div className="mt-5 font-bold text-blue-400">
                      Luyện tập →
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}