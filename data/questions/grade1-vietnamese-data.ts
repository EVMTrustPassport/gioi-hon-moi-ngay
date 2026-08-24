/**
 * ============================================================
 * TIẾNG VIỆT LỚP 1 - KHO TỪ VỰNG
 * ============================================================
 *
 * Bé đã biết bảng chữ cái.
 * Mục tiêu chính:
 *
 * - Mở rộng vốn từ
 * - Nhận biết từ qua hình ảnh/emoji
 * - Ghi nhớ mặt chữ
 * - Từ ngắn -> từ dài
 * - Từ theo chủ đề
 *
 * Không tạo hàng nghìn câu hỏi thủ công.
 * Generator sẽ tự kết hợp kho từ này để sinh câu hỏi.
 * ============================================================
 */

export type VietnameseWord = {
  word: string;
  emoji: string;
  topic: VietnameseTopic;
  level: number;
};

export type VietnameseTopic =
  | "family"
  | "animals"
  | "food"
  | "fruit"
  | "objects"
  | "body"
  | "colors"
  | "nature"
  | "actions"
  | "school";

/**
 * ============================================================
 * GIA ĐÌNH
 * ============================================================
 */

const family: VietnameseWord[] = [
  { word: "MẸ", emoji: "👩", topic: "family", level: 1 },
  { word: "BỐ", emoji: "👨", topic: "family", level: 1 },
  { word: "BÀ", emoji: "👵", topic: "family", level: 1 },
  { word: "ÔNG", emoji: "👴", topic: "family", level: 1 },
  { word: "ANH", emoji: "👦", topic: "family", level: 1 },
  { word: "CHỊ", emoji: "👧", topic: "family", level: 1 },
  { word: "EM", emoji: "🧒", topic: "family", level: 1 },
  { word: "CÔ", emoji: "👩", topic: "family", level: 2 },
  { word: "CHÚ", emoji: "👨", topic: "family", level: 2 },
  { word: "DÌ", emoji: "👩", topic: "family", level: 2 },
];

/**
 * ============================================================
 * ĐỘNG VẬT
 * ============================================================
 */

const animals: VietnameseWord[] = [
  { word: "CÁ", emoji: "🐟", topic: "animals", level: 1 },
  { word: "GÀ", emoji: "🐔", topic: "animals", level: 1 },
  { word: "BÒ", emoji: "🐄", topic: "animals", level: 1 },
  { word: "CHÓ", emoji: "🐶", topic: "animals", level: 1 },
  { word: "MÈO", emoji: "🐱", topic: "animals", level: 1 },
  { word: "THỎ", emoji: "🐰", topic: "animals", level: 1 },
  { word: "VOI", emoji: "🐘", topic: "animals", level: 2 },
  { word: "HỔ", emoji: "🐯", topic: "animals", level: 2 },
  { word: "GẤU", emoji: "🐻", topic: "animals", level: 2 },
  { word: "KHỈ", emoji: "🐵", topic: "animals", level: 2 },
  { word: "NGỰA", emoji: "🐴", topic: "animals", level: 2 },
  { word: "DÊ", emoji: "🐐", topic: "animals", level: 2 },
  { word: "HEO", emoji: "🐷", topic: "animals", level: 1 },
  { word: "VỊT", emoji: "🦆", topic: "animals", level: 1 },
  { word: "ONG", emoji: "🐝", topic: "animals", level: 2 },
  { word: "BƯỚM", emoji: "🦋", topic: "animals", level: 3 },
];

/**
 * ============================================================
 * TRÁI CÂY
 * ============================================================
 */

const fruit: VietnameseWord[] = [
  { word: "CAM", emoji: "🍊", topic: "fruit", level: 1 },
  { word: "LÊ", emoji: "🍐", topic: "fruit", level: 1 },
  { word: "ỔI", emoji: "🍐", topic: "fruit", level: 1 },
  { word: "DỪA", emoji: "🥥", topic: "fruit", level: 2 },
  { word: "XOÀI", emoji: "🥭", topic: "fruit", level: 2 },
  { word: "CHUỐI", emoji: "🍌", topic: "fruit", level: 2 },
  { word: "TÁO", emoji: "🍎", topic: "fruit", level: 1 },
  { word: "NHO", emoji: "🍇", topic: "fruit", level: 1 },
  { word: "DƯA", emoji: "🍉", topic: "fruit", level: 2 },
  { word: "MÍT", emoji: "🍈", topic: "fruit", level: 2 },
];

/**
 * ============================================================
 * ĐỒ ĂN
 * ============================================================
 */

const food: VietnameseWord[] = [
  { word: "CƠM", emoji: "🍚", topic: "food", level: 1 },
  { word: "BÁNH", emoji: "🍰", topic: "food", level: 2 },
  { word: "KẸO", emoji: "🍬", topic: "food", level: 1 },
  { word: "SỮA", emoji: "🥛", topic: "food", level: 1 },
  { word: "TRỨNG", emoji: "🥚", topic: "food", level: 2 },
  { word: "CÁ", emoji: "🐟", topic: "food", level: 1 },
  { word: "THỊT", emoji: "🥩", topic: "food", level: 2 },
  { word: "CHÁO", emoji: "🥣", topic: "food", level: 2 },
];

/**
 * ============================================================
 * ĐỒ VẬT
 * ============================================================
 */

const objects: VietnameseWord[] = [
  { word: "BÀN", emoji: "🪑", topic: "objects", level: 1 },
  { word: "GHẾ", emoji: "🪑", topic: "objects", level: 1 },
  { word: "BÚT", emoji: "🖊️", topic: "objects", level: 1 },
  { word: "SÁCH", emoji: "📕", topic: "objects", level: 1 },
  { word: "VỞ", emoji: "📓", topic: "objects", level: 1 },
  { word: "CẶP", emoji: "🎒", topic: "objects", level: 1 },
  { word: "THƯỚC", emoji: "📏", topic: "objects", level: 2 },
  { word: "TẨY", emoji: "🧽", topic: "objects", level: 1 },
  { word: "BÓNG", emoji: "⚽", topic: "objects", level: 1 },
  { word: "XE", emoji: "🚗", topic: "objects", level: 1 },
  { word: "Ô", emoji: "☂️", topic: "objects", level: 1 },
];

/**
 * ============================================================
 * CƠ THỂ
 * ============================================================
 */

const body: VietnameseWord[] = [
  { word: "MẮT", emoji: "👁️", topic: "body", level: 1 },
  { word: "TAI", emoji: "👂", topic: "body", level: 1 },
  { word: "MŨI", emoji: "👃", topic: "body", level: 1 },
  { word: "MIỆNG", emoji: "👄", topic: "body", level: 2 },
  { word: "TAY", emoji: "✋", topic: "body", level: 1 },
  { word: "CHÂN", emoji: "🦶", topic: "body", level: 1 },
  { word: "ĐẦU", emoji: "🙂", topic: "body", level: 1 },
  { word: "TÓC", emoji: "💇", topic: "body", level: 1 },
];

/**
 * ============================================================
 * MÀU SẮC
 * ============================================================
 */

const colors: VietnameseWord[] = [
  { word: "ĐỎ", emoji: "🔴", topic: "colors", level: 1 },
  { word: "XANH", emoji: "🔵", topic: "colors", level: 1 },
  { word: "VÀNG", emoji: "🟡", topic: "colors", level: 1 },
  { word: "TÍM", emoji: "🟣", topic: "colors", level: 1 },
  { word: "ĐEN", emoji: "⚫", topic: "colors", level: 1 },
  { word: "TRẮNG", emoji: "⚪", topic: "colors", level: 1 },
  { word: "NÂU", emoji: "🟤", topic: "colors", level: 2 },
];

/**
 * ============================================================
 * THIÊN NHIÊN
 * ============================================================
 */

const nature: VietnameseWord[] = [
  { word: "CÂY", emoji: "🌳", topic: "nature", level: 1 },
  { word: "HOA", emoji: "🌸", topic: "nature", level: 1 },
  { word: "LÁ", emoji: "🍃", topic: "nature", level: 1 },
  { word: "MƯA", emoji: "🌧️", topic: "nature", level: 1 },
  { word: "NẮNG", emoji: "☀️", topic: "nature", level: 1 },
  { word: "TRỜI", emoji: "🌤️", topic: "nature", level: 2 },
  { word: "TRĂNG", emoji: "🌙", topic: "nature", level: 2 },
  { word: "SAO", emoji: "⭐", topic: "nature", level: 1 },
];

/**
 * ============================================================
 * HÀNH ĐỘNG
 * ============================================================
 */

const actions: VietnameseWord[] = [
  { word: "ĂN", emoji: "🍽️", topic: "actions", level: 1 },
  { word: "UỐNG", emoji: "🥤", topic: "actions", level: 1 },
  { word: "ĐI", emoji: "🚶", topic: "actions", level: 1 },
  { word: "CHẠY", emoji: "🏃", topic: "actions", level: 1 },
  { word: "NGỦ", emoji: "😴", topic: "actions", level: 1 },
  { word: "ĐỨNG", emoji: "🧍", topic: "actions", level: 2 },
  { word: "NGỒI", emoji: "🪑", topic: "actions", level: 2 },
  { word: "ĐỌC", emoji: "📖", topic: "actions", level: 1 },
  { word: "VIẾT", emoji: "✍️", topic: "actions", level: 2 },
];

/**
 * ============================================================
 * TRƯỜNG HỌC
 * ============================================================
 */

const school: VietnameseWord[] = [
  { word: "LỚP", emoji: "🏫", topic: "school", level: 1 },
  { word: "CÔ", emoji: "👩‍🏫", topic: "school", level: 1 },
  { word: "BẢNG", emoji: "🧑‍🏫", topic: "school", level: 2 },
  { word: "BÚT", emoji: "✏️", topic: "school", level: 1 },
  { word: "SÁCH", emoji: "📚", topic: "school", level: 1 },
  { word: "VỞ", emoji: "📓", topic: "school", level: 1 },
  { word: "BÀI", emoji: "📝", topic: "school", level: 1 },
];

/**
 * ============================================================
 * TẤT CẢ TỪ
 * ============================================================
 */

export const vietnameseWords: VietnameseWord[] = [
  ...family,
  ...animals,
  ...fruit,
  ...food,
  ...objects,
  ...body,
  ...colors,
  ...nature,
  ...actions,
  ...school,
];

/**
 * ============================================================
 * LẤY TỪ THEO LEVEL
 * ============================================================
 */

export function getVietnameseWordsByLevel(
  level: number
): VietnameseWord[] {
  return vietnameseWords.filter(
    word => word.level <= level
  );
}

/**
 * ============================================================
 * LẤY TỪ THEO CHỦ ĐỀ
 * ============================================================
 */

export function getVietnameseWordsByTopic(
  topic: VietnameseTopic
): VietnameseWord[] {
  return vietnameseWords.filter(
    word => word.topic === topic
  );
}