/**
 * ============================================================
 * KHOA HỌC LỚP 1 - DATA
 * ============================================================
 *
 * Kho dữ liệu nền dùng để sinh câu hỏi động.
 *
 * Không cần viết hàng nghìn câu JSON.
 * Từ kho dữ liệu này có thể sinh ra rất nhiều biến thể.
 * ============================================================
 */

export type ScienceTopic =
  | "livingThings"
  | "humanBody"
  | "health"
  | "plants"
  | "animals"
  | "nature"
  | "materials"
  | "environment"
  | "safety";

export type ScienceLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type ScienceItem = {
  id: string;
  name: string;
  topic: ScienceTopic;
  level: ScienceLevel;

  /**
   * Dùng sau này khi có ảnh minh họa.
   * Ví dụ:
   * /images/science/cat.png
   */
  image?: string;

  /**
   * Từ khóa/phân loại để tạo câu hỏi.
   */
  tags: string[];
};

export const scienceItems: ScienceItem[] = [
  // ============================================================
  // ĐỘNG VẬT
  // ============================================================

  {
    id: "animal-cat",
    name: "con mèo",
    topic: "animals",
    level: 1,
    tags: ["animal", "pet", "fourLegs"],
  },
  {
    id: "animal-dog",
    name: "con chó",
    topic: "animals",
    level: 1,
    tags: ["animal", "pet", "fourLegs"],
  },
  {
    id: "animal-chicken",
    name: "con gà",
    topic: "animals",
    level: 1,
    tags: ["animal", "bird", "farm"],
  },
  {
    id: "animal-duck",
    name: "con vịt",
    topic: "animals",
    level: 1,
    tags: ["animal", "bird", "water"],
  },
  {
    id: "animal-fish",
    name: "con cá",
    topic: "animals",
    level: 1,
    tags: ["animal", "water"],
  },
  {
    id: "animal-bird",
    name: "con chim",
    topic: "animals",
    level: 1,
    tags: ["animal", "bird"],
  },
  {
    id: "animal-cow",
    name: "con bò",
    topic: "animals",
    level: 1,
    tags: ["animal", "farm", "fourLegs"],
  },
  {
    id: "animal-pig",
    name: "con lợn",
    topic: "animals",
    level: 1,
    tags: ["animal", "farm", "fourLegs"],
  },
  {
    id: "animal-butterfly",
    name: "con bướm",
    topic: "animals",
    level: 2,
    tags: ["animal", "insect", "flying"],
  },
  {
    id: "animal-bee",
    name: "con ong",
    topic: "animals",
    level: 2,
    tags: ["animal", "insect", "flying"],
  },
  {
    id: "animal-ant",
    name: "con kiến",
    topic: "animals",
    level: 2,
    tags: ["animal", "insect"],
  },
  {
    id: "animal-rabbit",
    name: "con thỏ",
    topic: "animals",
    level: 2,
    tags: ["animal", "fourLegs"],
  },

  // ============================================================
  // CÂY CỐI
  // ============================================================

  {
    id: "plant-rice",
    name: "cây lúa",
    topic: "plants",
    level: 1,
    tags: ["plant", "food", "farm"],
  },
  {
    id: "plant-banana",
    name: "cây chuối",
    topic: "plants",
    level: 1,
    tags: ["plant", "fruit"],
  },
  {
    id: "plant-orange",
    name: "cây cam",
    topic: "plants",
    level: 1,
    tags: ["plant", "fruit"],
  },
  {
    id: "plant-flower",
    name: "cây hoa",
    topic: "plants",
    level: 1,
    tags: ["plant", "flower"],
  },
  {
    id: "plant-tree",
    name: "cây xanh",
    topic: "plants",
    level: 1,
    tags: ["plant", "tree"],
  },
  {
    id: "plant-grass",
    name: "cỏ",
    topic: "plants",
    level: 1,
    tags: ["plant", "nature"],
  },

  // ============================================================
  // CƠ THỂ
  // ============================================================

  {
    id: "body-eye",
    name: "mắt",
    topic: "humanBody",
    level: 1,
    tags: ["body", "sense", "sight"],
  },
  {
    id: "body-ear",
    name: "tai",
    topic: "humanBody",
    level: 1,
    tags: ["body", "sense", "hearing"],
  },
  {
    id: "body-nose",
    name: "mũi",
    topic: "humanBody",
    level: 1,
    tags: ["body", "sense", "smell"],
  },
  {
    id: "body-mouth",
    name: "miệng",
    topic: "humanBody",
    level: 1,
    tags: ["body", "eating", "speaking"],
  },
  {
    id: "body-hand",
    name: "bàn tay",
    topic: "humanBody",
    level: 1,
    tags: ["body", "movement"],
  },
  {
    id: "body-foot",
    name: "bàn chân",
    topic: "humanBody",
    level: 1,
    tags: ["body", "movement"],
  },
  {
    id: "body-tooth",
    name: "răng",
    topic: "humanBody",
    level: 2,
    tags: ["body", "eating", "health"],
  },
  {
    id: "body-hair",
    name: "tóc",
    topic: "humanBody",
    level: 1,
    tags: ["body"],
  },

  // ============================================================
  // SỨC KHỎE
  // ============================================================

  {
    id: "health-wash-hands",
    name: "rửa tay",
    topic: "health",
    level: 1,
    tags: ["health", "hygiene"],
  },
  {
    id: "health-brush-teeth",
    name: "đánh răng",
    topic: "health",
    level: 1,
    tags: ["health", "hygiene", "teeth"],
  },
  {
    id: "health-clean-food",
    name: "ăn thức ăn sạch",
    topic: "health",
    level: 1,
    tags: ["health", "food"],
  },
  {
    id: "health-water",
    name: "uống nước sạch",
    topic: "health",
    level: 1,
    tags: ["health", "water"],
  },
  {
    id: "health-sleep",
    name: "ngủ đủ giấc",
    topic: "health",
    level: 2,
    tags: ["health", "sleep"],
  },
  {
    id: "health-exercise",
    name: "tập thể dục",
    topic: "health",
    level: 2,
    tags: ["health", "exercise"],
  },

  // ============================================================
  // THIÊN NHIÊN
  // ============================================================

  {
    id: "nature-sun",
    name: "Mặt Trời",
    topic: "nature",
    level: 1,
    tags: ["nature", "sky", "light"],
  },
  {
    id: "nature-cloud",
    name: "đám mây",
    topic: "nature",
    level: 1,
    tags: ["nature", "sky"],
  },
  {
    id: "nature-rain",
    name: "mưa",
    topic: "nature",
    level: 1,
    tags: ["nature", "weather", "water"],
  },
  {
    id: "nature-wind",
    name: "gió",
    topic: "nature",
    level: 2,
    tags: ["nature", "weather"],
  },
  {
    id: "nature-water",
    name: "nước",
    topic: "nature",
    level: 1,
    tags: ["nature", "water"],
  },
  {
    id: "nature-soil",
    name: "đất",
    topic: "nature",
    level: 2,
    tags: ["nature", "soil"],
  },

  // ============================================================
  // ĐỒ VẬT / CHẤT LIỆU
  // ============================================================

  {
    id: "material-wood",
    name: "gỗ",
    topic: "materials",
    level: 2,
    tags: ["material", "hard"],
  },
  {
    id: "material-metal",
    name: "kim loại",
    topic: "materials",
    level: 3,
    tags: ["material", "hard"],
  },
  {
    id: "material-plastic",
    name: "nhựa",
    topic: "materials",
    level: 2,
    tags: ["material"],
  },
  {
    id: "material-glass",
    name: "thủy tinh",
    topic: "materials",
    level: 3,
    tags: ["material", "transparent"],
  },
  {
    id: "material-paper",
    name: "giấy",
    topic: "materials",
    level: 1,
    tags: ["material", "school"],
  },
  {
    id: "material-cloth",
    name: "vải",
    topic: "materials",
    level: 2,
    tags: ["material", "clothing"],
  },

  // ============================================================
  // MÔI TRƯỜNG
  // ============================================================

  {
    id: "environment-tree",
    name: "trồng cây",
    topic: "environment",
    level: 1,
    tags: ["environment", "protect"],
  },
  {
    id: "environment-trash",
    name: "bỏ rác đúng nơi",
    topic: "environment",
    level: 1,
    tags: ["environment", "clean"],
  },
  {
    id: "environment-clean",
    name: "giữ môi trường sạch",
    topic: "environment",
    level: 1,
    tags: ["environment", "clean"],
  },
  {
    id: "environment-water",
    name: "tiết kiệm nước",
    topic: "environment",
    level: 2,
    tags: ["environment", "water"],
  },

  // ============================================================
  // AN TOÀN
  // ============================================================

  {
    id: "safety-road",
    name: "đi đúng phần đường",
    topic: "safety",
    level: 2,
    tags: ["safety", "road"],
  },
  {
    id: "safety-helmet",
    name: "đội mũ bảo hiểm",
    topic: "safety",
    level: 1,
    tags: ["safety", "road"],
  },
  {
    id: "safety-electric",
    name: "không nghịch ổ điện",
    topic: "safety",
    level: 2,
    tags: ["safety", "electricity"],
  },
  {
    id: "safety-fire",
    name: "không chơi với lửa",
    topic: "safety",
    level: 2,
    tags: ["safety", "fire"],
  },
];

/**
 * ============================================================
 * LẤY DỮ LIỆU THEO LEVEL
 * ============================================================
 */

export function getScienceItemsByLevel(
  level: number
): ScienceItem[] {
  const safeLevel = Math.max(1, Math.min(7, level));

  const result = scienceItems.filter(
    item => item.level <= safeLevel
  );

  return result.length >= 4
    ? result
    : scienceItems.slice(0, 4);
}

/**
 * ============================================================
 * LẤY THEO CHỦ ĐỀ
 * ============================================================
 */

export function getScienceItemsByTopic(
  topic: ScienceTopic,
  level: number
): ScienceItem[] {
  return getScienceItemsByLevel(level).filter(
    item => item.topic === topic
  );
}