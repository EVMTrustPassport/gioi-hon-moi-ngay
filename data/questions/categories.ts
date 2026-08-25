import { QuestionCategory } from "./types";

export type CategoryInfo = {
  id: QuestionCategory;
  name: string;
  icon: string;
  description: string;
  topics: string[];
};

export const categories: CategoryInfo[] = [

  /* =====================================================
     lớp 1
  ===================================================== */

{
  id: "grade1",
  name: "Lớp 1",
  icon: "🌱",
  description:
    "Kiến thức đơn giản cho học sinh lớp 1: toán, tiếng Việt, tự nhiên, đời sống và quốc kỳ.",
  topics: [
    "math",
    "vietnamese",
    "flag",
    "science",
    "life",
  ],
},
  /* =====================================================
     lớp 5
  ===================================================== */
{
  id: "grade5",
  name: "Lớp 5",
  icon: "🎒",
  description:
    "Ôn tập kiến thức cơ bản lớp 5: toán, tiếng Việt, khoa học, lịch sử và địa lý.",
  topics: [
    "Toán lớp 5",
    "Tiếng Việt",
    "Khoa học",
    "Lịch sử",
    "Địa lý",
  ],
},


  /* =====================================================
     ĐỊA LÝ
  ===================================================== */
  {
    id: "geography",
    name: "Địa lý",
    icon: "🌍",
    description:
      "Khám phá các quốc gia, thủ đô, dân số, địa hình và thế giới.",
    topics: [
      "Quốc kỳ",
      "Thủ đô",
      "Diện tích",
      "Dân số",
      "Châu lục",
      "Sông & Núi",
    ],
  },

  /* =====================================================
     LỊCH SỬ
  ===================================================== */
  {
    id: "history",
    name: "Lịch sử",
    icon: "📜",
    description:
      "Lịch sử Việt Nam và những dấu mốc lớn trong lịch sử thế giới.",
    topics: [
      "Việt Nam",
      "Thế giới",
    ],
  },

  /* =====================================================
     TOÁN HỌC
  ===================================================== */
  {
    id: "math",
    name: "Toán học",
    icon: "➗",
    description:
      "Tính toán, đại số, hình học, phần trăm và tư duy logic.",
    topics: [
      "Cộng trừ",
      "Nhân chia",
      "Phân số",
      "Phần trăm",
      "Hình học",
      "Logic",
    ],
  },

  /* =====================================================
     HÓA HỌC
  ===================================================== */
  {
    id: "chemistry",
    name: "Hóa học",
    icon: "🧪",
    description:
      "Nguyên tố, chất, phản ứng hóa học và những kiến thức hóa học cơ bản.",
    topics: [
      "Nguyên tố",
      "Bảng tuần hoàn",
      "Phân tử",
      "Phản ứng",
    ],
  },

  /* =====================================================
     VẬT LÝ
  ===================================================== */
  {
    id: "physics",
    name: "Vật lý",
    icon: "⚛️",
    description:
      "Chuyển động, lực, điện, ánh sáng, âm thanh và năng lượng.",
    topics: [
      "Chuyển động",
      "Lực",
      "Điện",
      "Ánh sáng",
      "Âm thanh",
      "Năng lượng",
    ],
  },

  /* =====================================================
     SINH HỌC
  ===================================================== */
  {
    id: "biology",
    name: "Sinh học",
    icon: "🧬",
    description:
      "Khám phá tế bào, con người, động vật, thực vật, di truyền và sinh thái.",
    topics: [
      "Tế bào",
      "Cơ thể người",
      "Động vật",
      "Thực vật",
      "Di truyền học",
      "Sinh thái & Tiến hóa",
    ],
  },

  /* =====================================================
     KHOA HỌC
  ===================================================== */
  {
    id: "science",
    name: "Khoa học",
    icon: "🔭",
    description:
      "Phương tiện, công nghệ hàng không vũ trụ, năng lượng, không gian và những phát minh lớn.",
    topics: [
      "Phương tiện",
      "Hàng không & Vũ trụ",
      "Nhiên liệu & Năng lượng",
      "Không gian",
      "Phát minh",
    ],
  },

  /* =====================================================
     TIẾNG ANH
  ===================================================== */
  {
    id: "english",
    name: "Tiếng Anh",
    icon: "🇬🇧",
    description:
      "Từ vựng, ngữ pháp và luyện phản xạ tiếng Anh.",
    topics: [
      "Từ vựng",
      "Ngữ pháp",
      "Đồng nghĩa",
      "Trái nghĩa",
    ],
  },
];