import type {
  QuestionDifficulty,
  QuizQuestion,
} from "./types";
import {
  countries as flagCountries,
} from "../countries";
type DraftQuestion = Omit<
  QuizQuestion,
  "id" | "category" | "answers" | "correctAnswer"
> & {
  id: string;
  correctAnswer: string | number;
  distractors: Array<string | number>;
};

function hash(value: string) {
  let result = 2166136261;

  for (const character of value) {
    result ^= character.charCodeAt(0);
    result = Math.imul(result, 16777619);
  }

  return result >>> 0;
}

function difficulty(
  index: number,
): QuestionDifficulty {
  if (index % 5 === 0) return "hard";
  if (index % 2 === 0) return "medium";
  return "easy";
}

function createQuestion(
  draft: DraftQuestion,
): QuizQuestion {
  const correctAnswer = String(
    draft.correctAnswer,
  );

  const uniqueAnswers = [
    ...new Set([
      correctAnswer,
      ...draft.distractors.map(String),
    ]),
  ];

  /*
   * =====================================================
   * 1. ĐÁP ÁN DẠNG SỐ THUẦN
   * =====================================================
   */

  if (uniqueAnswers.length < 4) {
    const numericCorrect =
      Number(correctAnswer);

    if (Number.isFinite(numericCorrect)) {
      const candidates = [
        numericCorrect + 1,
        numericCorrect - 1,
        numericCorrect + 2,
        numericCorrect - 2,
        numericCorrect + 5,
        numericCorrect - 5,
        numericCorrect + 10,
        numericCorrect - 10,
        numericCorrect * 2,
        numericCorrect * 0.5,
      ];

      for (const value of candidates) {
        const candidate = String(value);

        if (
          candidate !== correctAnswer &&
          !uniqueAnswers.includes(candidate)
        ) {
          uniqueAnswers.push(candidate);
        }

        if (uniqueAnswers.length >= 4) {
          break;
        }
      }
    }
  }

  /*
   * =====================================================
   * 2. ĐÁP ÁN DẠNG SỐ + ĐƠN VỊ
   *
   * Ví dụ:
   * 10 km
   * 25 km²
   * 8 giờ
   * 50 %
   * =====================================================
   */

  if (uniqueAnswers.length < 4) {
    const match = correctAnswer.match(
      /^(-?\d+(?:\.\d+)?)\s*(.*)$/,
    );

    if (match) {
      const numericValue = Number(
        match[1],
      );

      const unit = match[2].trim();

      const values = [
        numericValue * 2,
        numericValue * 0.5,
        numericValue * 1.5,
        numericValue * 3,
        numericValue + 1,
        numericValue - 1,
        numericValue + 5,
        numericValue - 5,
        numericValue + 10,
        numericValue - 10,
      ];

      for (const value of values) {
        const rounded = Number(
          value.toFixed(2),
        );

        const candidate =
          unit.length > 0
            ? `${rounded} ${unit}`
            : String(rounded);

        if (
          candidate !== correctAnswer &&
          !uniqueAnswers.includes(candidate)
        ) {
          uniqueAnswers.push(candidate);
        }

        if (uniqueAnswers.length >= 4) {
          break;
        }
      }
    }
  }

  /*
   * =====================================================
   * 3. FALLBACK CHO CÂU HỎI ĐỊA LÝ
   *
   * Không để cả ứng dụng crash chỉ vì generator
   * thiếu 1 đáp án nhiễu.
   *
   * Đây chỉ là lớp bảo vệ cuối cùng.
   * =====================================================
   */

  if (uniqueAnswers.length < 4) {
    const geographyFallbacks = [
      "Châu Á",
      "Châu Âu",
      "Châu Phi",
      "Bắc Mỹ",
      "Nam Mỹ",
      "Châu Đại Dương",

      "Thái Bình Dương",
      "Đại Tây Dương",
      "Ấn Độ Dương",
      "Bắc Băng Dương",
      "Nam Đại Dương",

      "Bán cầu Bắc",
      "Bán cầu Nam",
      "Bán cầu Đông",
      "Bán cầu Tây",

      "Đông",
      "Tây",
      "Nam",
      "Bắc",

      "Đông Bắc",
      "Đông Nam",
      "Tây Bắc",
      "Tây Nam",

      "Đồng bằng",
      "Cao nguyên",
      "Dãy núi",
      "Sa mạc",

      "Sông",
      "Hồ",
      "Biển",
      "Đảo",

      "Khí hậu nhiệt đới",
      "Khí hậu ôn đới",
      "Khí hậu hàn đới",
      "Khí hậu hoang mạc",
    ];

    /*
     * Dùng hash ID để mỗi câu bắt đầu
     * ở vị trí khác nhau.
     */
    const start =
      hash(draft.id) %
      geographyFallbacks.length;

    for (
      let offset = 0;
      offset < geographyFallbacks.length;
      offset++
    ) {
      const candidate =
        geographyFallbacks[
          (start + offset) %
            geographyFallbacks.length
        ];

      if (
        candidate !== correctAnswer &&
        !uniqueAnswers.includes(candidate)
      ) {
        uniqueAnswers.push(candidate);
      }

      if (uniqueAnswers.length >= 4) {
        break;
      }
    }
  }

  /*
   * =====================================================
   * 4. CHỈ THROW NẾU THẬT SỰ KHÔNG THỂ TẠO
   * =====================================================
   */

  if (uniqueAnswers.length < 4) {
    throw new Error(
      `Không tạo đủ 4 đáp án cho câu ${draft.id}. ` +
        `Đáp án hiện có: ${uniqueAnswers.join(
          " | ",
        )}`,
    );
  }

  /*
   * Chỉ lấy đúng 4 đáp án.
   */

  const selected =
    uniqueAnswers.slice(0, 4);

  /*
   * =====================================================
   * 5. ĐẢO ĐÁP ÁN CỐ ĐỊNH THEO ID
   * =====================================================
   *
   * Cùng một câu luôn giữ thứ tự ổn định
   * giữa các lần render.
   */

  const offset =
    hash(draft.id) %
    selected.length;

  const answers = [
    ...selected.slice(offset),
    ...selected.slice(0, offset),
  ];

  /*
   * =====================================================
   * 6. TRẢ VỀ QUESTION
   * =====================================================
   */

  return {
    id: draft.id,
    category: "geography",
    topic: draft.topic,
    questionType: draft.questionType,
    difficulty: draft.difficulty,
    question: draft.question,
    answers,
    correctAnswer,
    explanation: draft.explanation,
    fact: draft.fact,
    image: draft.image,
  };
}

/* =========================================================
   QUỐC GIA
========================================================= */

type Country = {
  code: string;
  name: string;
  capital: string;
  continent: string;
  region: string;
  area: number;
};

const countries: Country[] = [
  {
    code: "VN",
    name: "Việt Nam",
    capital: "Hà Nội",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 331212,
  },
  {
    code: "TH",
    name: "Thái Lan",
    capital: "Bangkok",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 513120,
  },
  {
    code: "LA",
    name: "Lào",
    capital: "Viêng Chăn",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 236800,
  },
  {
    code: "KH",
    name: "Campuchia",
    capital: "Phnom Penh",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 181035,
  },
  {
    code: "MY",
    name: "Malaysia",
    capital: "Kuala Lumpur",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 330803,
  },
  {
    code: "SG",
    name: "Singapore",
    capital: "Singapore",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 735,
  },
  {
    code: "ID",
    name: "Indonesia",
    capital: "Jakarta",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 1904569,
  },
  {
    code: "PH",
    name: "Philippines",
    capital: "Manila",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 300000,
  },
  {
    code: "BN",
    name: "Brunei",
    capital: "Bandar Seri Begawan",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 5765,
  },
  {
    code: "TL",
    name: "Đông Timor",
    capital: "Dili",
    continent: "Châu Á",
    region: "Đông Nam Á",
    area: 14874,
  },
  {
    code: "CN",
    name: "Trung Quốc",
    capital: "Bắc Kinh",
    continent: "Châu Á",
    region: "Đông Á",
    area: 9596961,
  },
  {
    code: "JP",
    name: "Nhật Bản",
    capital: "Tokyo",
    continent: "Châu Á",
    region: "Đông Á",
    area: 377975,
  },
  {
    code: "KR",
    name: "Hàn Quốc",
    capital: "Seoul",
    continent: "Châu Á",
    region: "Đông Á",
    area: 100210,
  },
  {
    code: "MN",
    name: "Mông Cổ",
    capital: "Ulaanbaatar",
    continent: "Châu Á",
    region: "Đông Á",
    area: 1564116,
  },
  {
    code: "IN",
    name: "Ấn Độ",
    capital: "New Delhi",
    continent: "Châu Á",
    region: "Nam Á",
    area: 3287263,
  },
  {
    code: "PK",
    name: "Pakistan",
    capital: "Islamabad",
    continent: "Châu Á",
    region: "Nam Á",
    area: 881913,
  },
  {
    code: "BD",
    name: "Bangladesh",
    capital: "Dhaka",
    continent: "Châu Á",
    region: "Nam Á",
    area: 148460,
  },
  {
    code: "NP",
    name: "Nepal",
    capital: "Kathmandu",
    continent: "Châu Á",
    region: "Nam Á",
    area: 147516,
  },
  {
    code: "SA",
    name: "Ả Rập Xê Út",
    capital: "Riyadh",
    continent: "Châu Á",
    region: "Tây Á",
    area: 2149690,
  },
  {
    code: "AE",
    name: "Các Tiểu vương quốc Ả Rập Thống nhất",
    capital: "Abu Dhabi",
    continent: "Châu Á",
    region: "Tây Á",
    area: 83600,
  },
  {
    code: "TR",
    name: "Thổ Nhĩ Kỳ",
    capital: "Ankara",
    continent: "Châu Á",
    region: "Tây Á",
    area: 783562,
  },

  {
    code: "FR",
    name: "Pháp",
    capital: "Paris",
    continent: "Châu Âu",
    region: "Tây Âu",
    area: 551695,
  },
  {
    code: "DE",
    name: "Đức",
    capital: "Berlin",
    continent: "Châu Âu",
    region: "Trung Âu",
    area: 357588,
  },
  {
    code: "IT",
    name: "Ý",
    capital: "Roma",
    continent: "Châu Âu",
    region: "Nam Âu",
    area: 301340,
  },
  {
    code: "ES",
    name: "Tây Ban Nha",
    capital: "Madrid",
    continent: "Châu Âu",
    region: "Nam Âu",
    area: 505990,
  },
  {
    code: "PT",
    name: "Bồ Đào Nha",
    capital: "Lisbon",
    continent: "Châu Âu",
    region: "Nam Âu",
    area: 92212,
  },
  {
    code: "GB",
    name: "Vương quốc Anh",
    capital: "London",
    continent: "Châu Âu",
    region: "Bắc Âu",
    area: 243610,
  },
  {
    code: "IE",
    name: "Ireland",
    capital: "Dublin",
    continent: "Châu Âu",
    region: "Bắc Âu",
    area: 70273,
  },
  {
    code: "NO",
    name: "Na Uy",
    capital: "Oslo",
    continent: "Châu Âu",
    region: "Bắc Âu",
    area: 385207,
  },
  {
    code: "SE",
    name: "Thụy Điển",
    capital: "Stockholm",
    continent: "Châu Âu",
    region: "Bắc Âu",
    area: 450295,
  },
  {
    code: "FI",
    name: "Phần Lan",
    capital: "Helsinki",
    continent: "Châu Âu",
    region: "Bắc Âu",
    area: 338455,
  },
  {
    code: "DK",
    name: "Đan Mạch",
    capital: "Copenhagen",
    continent: "Châu Âu",
    region: "Bắc Âu",
    area: 42933,
  },
  {
    code: "PL",
    name: "Ba Lan",
    capital: "Warszawa",
    continent: "Châu Âu",
    region: "Trung Âu",
    area: 312696,
  },
  {
    code: "AT",
    name: "Áo",
    capital: "Viên",
    continent: "Châu Âu",
    region: "Trung Âu",
    area: 83879,
  },
  {
    code: "CH",
    name: "Thụy Sĩ",
    capital: "Bern",
    continent: "Châu Âu",
    region: "Trung Âu",
    area: 41285,
  },
  {
    code: "GR",
    name: "Hy Lạp",
    capital: "Athens",
    continent: "Châu Âu",
    region: "Nam Âu",
    area: 131957,
  },

  {
    code: "US",
    name: "Hoa Kỳ",
    capital: "Washington, D.C.",
    continent: "Bắc Mỹ",
    region: "Bắc Mỹ",
    area: 9833520,
  },
  {
    code: "CA",
    name: "Canada",
    capital: "Ottawa",
    continent: "Bắc Mỹ",
    region: "Bắc Mỹ",
    area: 9984670,
  },
  {
    code: "MX",
    name: "Mexico",
    capital: "Thành phố Mexico",
    continent: "Bắc Mỹ",
    region: "Bắc Mỹ",
    area: 1964375,
  },
  {
    code: "CU",
    name: "Cuba",
    capital: "Havana",
    continent: "Bắc Mỹ",
    region: "Caribe",
    area: 109884,
  },

  {
    code: "BR",
    name: "Brazil",
    capital: "Brasília",
    continent: "Nam Mỹ",
    region: "Nam Mỹ",
    area: 8515767,
  },
  {
    code: "AR",
    name: "Argentina",
    capital: "Buenos Aires",
    continent: "Nam Mỹ",
    region: "Nam Mỹ",
    area: 2780400,
  },
  {
    code: "CL",
    name: "Chile",
    capital: "Santiago",
    continent: "Nam Mỹ",
    region: "Nam Mỹ",
    area: 756102,
  },
  {
    code: "PE",
    name: "Peru",
    capital: "Lima",
    continent: "Nam Mỹ",
    region: "Nam Mỹ",
    area: 1285216,
  },
  {
    code: "CO",
    name: "Colombia",
    capital: "Bogotá",
    continent: "Nam Mỹ",
    region: "Nam Mỹ",
    area: 1141748,
  },

  {
    code: "EG",
    name: "Ai Cập",
    capital: "Cairo",
    continent: "Châu Phi",
    region: "Bắc Phi",
    area: 1002450,
  },
  {
    code: "ZA",
    name: "Nam Phi",
    capital: "Pretoria",
    continent: "Châu Phi",
    region: "Nam Phi",
    area: 1221037,
  },
  {
    code: "NG",
    name: "Nigeria",
    capital: "Abuja",
    continent: "Châu Phi",
    region: "Tây Phi",
    area: 923768,
  },
  {
    code: "KE",
    name: "Kenya",
    capital: "Nairobi",
    continent: "Châu Phi",
    region: "Đông Phi",
    area: 580367,
  },
  {
    code: "ET",
    name: "Ethiopia",
    capital: "Addis Ababa",
    continent: "Châu Phi",
    region: "Đông Phi",
    area: 1104300,
  },
  {
    code: "MA",
    name: "Maroc",
    capital: "Rabat",
    continent: "Châu Phi",
    region: "Bắc Phi",
    area: 446550,
  },

  {
    code: "AU",
    name: "Úc",
    capital: "Canberra",
    continent: "Châu Đại Dương",
    region: "Châu Đại Dương",
    area: 7692024,
  },
  {
    code: "NZ",
    name: "New Zealand",
    capital: "Wellington",
    continent: "Châu Đại Dương",
    region: "Châu Đại Dương",
    area: 268021,
  },
];

function countryDistractors(
  country: Country,
  field: "name" | "capital",
) {
  const pool = countries.filter(
    item => item.code !== country.code,
  );

  const start =
    hash(country.code + field) %
    pool.length;

  const result: string[] = [];

  for (
    let offset = 0;
    result.length < 3;
    offset++
  ) {
    const item =
      pool[
        (start + offset) %
          pool.length
      ];

    const value = item[field];

    if (!result.includes(value)) {
      result.push(value);
    }
  }

  return result;
}

function getCountryFlag(
  countryCode: string,
) {
  const normalizedCode =
    countryCode
      .trim()
      .toUpperCase();

  if (
    !/^[A-Z]{2}$/.test(
      normalizedCode,
    )
  ) {
    return "🏳️";
  }

  return [...normalizedCode]
    .map((character) =>
      String.fromCodePoint(
        127397 +
          character.charCodeAt(0),
      )
    )
    .join("");
}
/* =========================================================
   QUỐC GIA - THỦ ĐÔ
========================================================= */

function generateCountryCapitalQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (const country of countries) {

    const flagInformation =
      flagCountries.find(
        (item) =>
          item.code
            .trim()
            .toUpperCase() ===
          country.code
            .trim()
            .toUpperCase()
      );
    /*
     * =========================================
     * DẠNG 1:
     * HỎI THỦ ĐÔ TỪ TÊN QUỐC GIA
     * =========================================
     */

    questions.push(
      createQuestion({
        id:
          `geo-capital-of-` +
          `${country.code}`,

        topic:
          "countries-capitals",

        questionType:
          "capital-from-country",

        difficulty:
          difficulty(index++),

        question:
          `Thủ đô của ${country.name} ` +
          `là thành phố nào?`,

        correctAnswer:
          country.capital,

        distractors:
          countryDistractors(
            country,
            "capital",
          ),

        explanation:
          `${country.capital} là thủ đô ` +
          `của ${country.name}.`,
      }),
    );

    /*
     * =========================================
     * DẠNG 2:
     * HỎI QUỐC GIA TỪ THỦ ĐÔ
     * =========================================
     */

    questions.push(
      createQuestion({
        id:
          `geo-country-from-capital-` +
          `${country.code}`,

        topic:
          "countries-capitals",

        questionType:
          "country-from-capital",

        difficulty:
          difficulty(index++),

        question:
          `${country.capital} là thủ đô ` +
          `của quốc gia nào?`,

        correctAnswer:
          country.name,

        distractors:
          countryDistractors(
            country,
            "name",
          ),

        explanation:
          `${country.capital} là thủ đô ` +
          `của ${country.name}.`,
      }),
    );

    /*
 * =========================================
 * DẠNG 3:
 * NHÌN HÌNH QUỐC KỲ ĐOÁN QUỐC GIA
 * =========================================
 */

    questions.push(
      createQuestion({
        id:
          `geo-country-from-flag-` +
          `${country.code}`,

        topic:
          "countries-capitals",

        questionType:
          "country-from-flag",

        difficulty:
          difficulty(index++),

        question:
          "Đây là quốc kỳ của quốc gia nào?",

        image:
          `https://flagcdn.com/w320/` +
          `${country.code.toLowerCase()}.png`,

        correctAnswer:
          country.name,

        distractors:
          countryDistractors(
            country,
            "name",
          ),

        explanation:
          flagCountries.find(
            (item) =>
              item.code === country.code
          )?.flagMeaning ??
          `Đây là quốc kỳ của ${country.name}.`,
        }),
      );
    }

  return questions;
}

function generateCountryKnowledgeQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  const capitals = countries.map(
    country => country.capital,
  );

  for (const country of countries) {
    const sameContinent = countries.filter(
      item =>
        item.code !== country.code &&
        item.continent === country.continent,
    );

    const otherContinents = countries.filter(
      item =>
        item.continent !== country.continent,
    );

    if (sameContinent.length > 0) {
      const correct =
        sameContinent[
          hash(country.code + "same-continent") %
            sameContinent.length
        ];

      questions.push(
        createQuestion({
          id:
            `geo-country-same-continent-` +
            `${country.code}`,
          topic: "countries-capitals",
          difficulty: difficulty(index++),
          question:
            `Quốc gia nào sau đây nằm cùng châu lục với ${country.name}?`,
          correctAnswer: correct.name,
          distractors: otherContinents
            .sort(
              (a, b) =>
                hash(country.code + a.code) -
                hash(country.code + b.code),
            )
            .slice(0, 3)
            .map(item => item.name),
          explanation:
            `${country.name} và ${correct.name} đều thuộc ${country.continent}.`,
        }),
      );
    }

    const sameRegion = countries.filter(
      item =>
        item.code !== country.code &&
        item.region === country.region,
    );

    const otherRegions = countries.filter(
      item =>
        item.region !== country.region,
    );

    if (sameRegion.length > 0) {
      const correct =
        sameRegion[
          hash(country.code + "same-region") %
            sameRegion.length
        ];

      questions.push(
        createQuestion({
          id:
            `geo-country-same-region-` +
            `${country.code}`,
          topic: "countries-capitals",
          difficulty: difficulty(index++),
          question:
            `Quốc gia nào sau đây cùng khu vực địa lý với ${country.name}?`,
          correctAnswer: correct.name,
          distractors: otherRegions
            .sort(
              (a, b) =>
                hash(
                  country.code +
                    "region" +
                    a.code,
                ) -
                hash(
                  country.code +
                    "region" +
                    b.code,
                ),
            )
            .slice(0, 3)
            .map(item => item.name),
          explanation:
            `${country.name} và ${correct.name} đều thuộc khu vực ${country.region}.`,
        }),
      );
    }

    const wrongCountries = countries
      .filter(item => item.code !== country.code)
      .sort(
        (a, b) =>
          hash(country.code + "pair" + a.code) -
          hash(country.code + "pair" + b.code),
      )
      .slice(0, 3);

    questions.push(
      createQuestion({
        id:
          `geo-country-capital-pair-` +
          `${country.code}`,
        topic: "countries-capitals",
        difficulty: difficulty(index++),
        question:
          `Cặp quốc gia - thủ đô nào sau đây là đúng?`,
        correctAnswer:
          `${country.name} - ${country.capital}`,
        distractors: wrongCountries.map(
          (item, position) => {
            const wrongCapital =
              capitals[
                (
                  countries.indexOf(item) +
                  position +
                  1
                ) %
                  capitals.length
              ];

            return `${item.name} - ${wrongCapital}`;
          },
        ),
        explanation:
          `${country.capital} là thủ đô của ${country.name}.`,
      }),
    );
  }

  return questions;
}
/* =========================================================
   CHÂU LỤC - KHU VỰC
========================================================= */

const continents = [
  "Châu Á",
  "Châu Âu",
  "Châu Phi",
  "Bắc Mỹ",
  "Nam Mỹ",
  "Châu Đại Dương",
  "Châu Nam Cực",
];

function generateContinentQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (const country of countries) {
    questions.push(
      createQuestion({
        id:
          `geo-continent-country-` +
          `${country.code}`,
        topic: "continents-regions",
        difficulty: difficulty(index++),
        question:
          `${country.name} thuộc châu lục nào?`,
        correctAnswer:
          country.continent,
        distractors: continents
          .filter(
            item =>
              item !== country.continent,
          )
          .sort(
            (a, b) =>
              hash(country.code + a) -
              hash(country.code + b),
          )
          .slice(0, 3),
        explanation:
          `${country.name} thuộc ${country.continent}.`,
      }),
    );

    const regions = [
      ...new Set(
        countries.map(
          item => item.region,
        ),
      ),
    ];

    questions.push(
      createQuestion({
        id:
          `geo-region-country-` +
          `${country.code}`,
        topic: "continents-regions",
        difficulty: difficulty(index++),
        question:
          `${country.name} thường được xếp vào khu vực địa lý nào?`,
        correctAnswer: country.region,
        distractors: regions
          .filter(
            item =>
              item !== country.region,
          )
          .sort(
            (a, b) =>
              hash(
                country.code +
                  "region" +
                  a,
              ) -
              hash(
                country.code +
                  "region" +
                  b,
              ),
          )
          .slice(0, 3),
        explanation:
          `${country.name} nằm trong khu vực ${country.region}.`,
      }),
    );
  }

  return questions;
}
function generateContinentRelationQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (const country of countries) {
    const sameContinent = countries.filter(
      item =>
        item.code !== country.code &&
        item.continent === country.continent,
    );

    const differentContinent =
      countries.filter(
        item =>
          item.continent !== country.continent,
      );

    if (sameContinent.length > 0) {
      const correct =
        sameContinent[
          hash(country.code + "continent-relation") %
            sameContinent.length
        ];

      questions.push(
        createQuestion({
          id:
            `geo-continent-relation-` +
            `${country.code}`,
          topic: "continents-regions",
          difficulty: difficulty(index++),
          question:
            `Nước nào sau đây cùng thuộc ${country.continent} với ${country.name}?`,
          correctAnswer: correct.name,
          distractors: differentContinent
            .sort(
              (a, b) =>
                hash(country.code + a.name) -
                hash(country.code + b.name),
            )
            .slice(0, 3)
            .map(item => item.name),
          explanation:
            `${country.name} và ${correct.name} cùng thuộc ${country.continent}.`,
        }),
      );
    }

    const sameRegion = countries.filter(
      item =>
        item.code !== country.code &&
        item.region === country.region,
    );

    const differentRegion = countries.filter(
      item =>
        item.region !== country.region,
    );

    if (sameRegion.length > 0) {
      const correct =
        sameRegion[
          hash(country.code + "region-relation") %
            sameRegion.length
        ];

      questions.push(
        createQuestion({
          id:
            `geo-region-relation-${country.code}`,
          topic: "continents-regions",
          difficulty: difficulty(index++),
          question:
            `Quốc gia nào nằm cùng khu vực ${country.region} với ${country.name}?`,
          correctAnswer: correct.name,
          distractors: differentRegion
            .sort(
              (a, b) =>
                hash(
                  country.code +
                    "different-region" +
                    a.code,
                ) -
                hash(
                  country.code +
                    "different-region" +
                    b.code,
                ),
            )
            .slice(0, 3)
            .map(item => item.name),
          explanation:
            `${correct.name} và ${country.name} đều nằm trong khu vực ${country.region}.`,
        }),
      );
    }
  }

  return questions;
}
/* =========================================================
   DIỆN TÍCH - SO SÁNH QUỐC GIA
========================================================= */

function generateAreaQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (
    let first = 0;
    first < countries.length;
    first++
  ) {
    for (
      let second = first + 1;
      second < countries.length;
      second++
    ) {
      const a = countries[first];
      const b = countries[second];

      if (a.area === b.area) {
        continue;
      }

      const larger =
        a.area > b.area ? a : b;

      const smaller =
        a.area < b.area ? a : b;

      questions.push(
        createQuestion({
          id:
            `geo-area-larger-` +
            `${a.code}-${b.code}`,
          topic: "population-area",
          difficulty:
            difficulty(index++),
          question:
            `Giữa ${a.name} và ${b.name}, ` +
            `quốc gia nào có diện tích lớn hơn?`,
          correctAnswer: larger.name,
          distractors: [
            smaller.name,
            "Hai nước có diện tích bằng nhau",
            "Không thể xác định",
          ],
          explanation:
            `${larger.name} có diện tích khoảng ` +
            `${larger.area.toLocaleString("vi-VN")} km², ` +
            `lớn hơn ${smaller.name} với khoảng ` +
            `${smaller.area.toLocaleString("vi-VN")} km².`,
        }),
      );

      questions.push(
        createQuestion({
          id:
            `geo-area-smaller-` +
            `${a.code}-${b.code}`,
          topic: "population-area",
          difficulty:
            difficulty(index++),
          question:
            `Giữa ${a.name} và ${b.name}, ` +
            `quốc gia nào có diện tích nhỏ hơn?`,
          correctAnswer: smaller.name,
          distractors: [
            larger.name,
            "Hai nước có diện tích bằng nhau",
            "Không thể xác định",
          ],
          explanation:
            `${smaller.name} có diện tích khoảng ` +
            `${smaller.area.toLocaleString("vi-VN")} km², ` +
            `nhỏ hơn ${larger.name}.`,
        }),
      );
    }
  }

  return questions;
}

/* =========================================================
   BẢN ĐỒ - PHƯƠNG HƯỚNG
========================================================= */

type DirectionQuestion = {
  key: string;
  question: string;
  answer: string;
  wrong: string[];
  explanation: string;
};

const directionFacts:
  DirectionQuestion[] = [
    {
      key: "north-opposite",
      question:
        "Hướng đối diện với hướng Bắc là hướng nào?",
      answer: "Nam",
      wrong: [
        "Đông",
        "Tây",
        "Đông Bắc",
      ],
      explanation:
        "Bắc và Nam là hai hướng đối diện nhau.",
    },
    {
      key: "east-opposite",
      question:
        "Hướng đối diện với hướng Đông là hướng nào?",
      answer: "Tây",
      wrong: [
        "Bắc",
        "Nam",
        "Đông Nam",
      ],
      explanation:
        "Đông và Tây là hai hướng đối diện nhau.",
    },
    {
      key: "between-north-east",
      question:
        "Hướng nằm giữa Bắc và Đông là hướng nào?",
      answer: "Đông Bắc",
      wrong: [
        "Đông Nam",
        "Tây Bắc",
        "Tây Nam",
      ],
      explanation:
        "Hướng nằm giữa Bắc và Đông là Đông Bắc.",
    },
    {
      key: "between-south-east",
      question:
        "Hướng nằm giữa Nam và Đông là hướng nào?",
      answer: "Đông Nam",
      wrong: [
        "Đông Bắc",
        "Tây Nam",
        "Tây Bắc",
      ],
      explanation:
        "Hướng nằm giữa Nam và Đông là Đông Nam.",
    },
    {
      key: "between-north-west",
      question:
        "Hướng nằm giữa Bắc và Tây là hướng nào?",
      answer: "Tây Bắc",
      wrong: [
        "Đông Bắc",
        "Tây Nam",
        "Đông Nam",
      ],
      explanation:
        "Hướng nằm giữa Bắc và Tây là Tây Bắc.",
    },
    {
      key: "between-south-west",
      question:
        "Hướng nằm giữa Nam và Tây là hướng nào?",
      answer: "Tây Nam",
      wrong: [
        "Tây Bắc",
        "Đông Nam",
        "Đông Bắc",
      ],
      explanation:
        "Hướng nằm giữa Nam và Tây là Tây Nam.",
    },
  ];

function generateMapDirectionQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
  ) {
    questions.push(
      createQuestion({
        id,
        topic: "map-directions",
        questionType,
        difficulty: difficulty(index++),
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. HƯỚNG ĐỐI DIỆN
  ===================================================== */

  const oppositeDirections = [
    ["Bắc", "Nam"],
    ["Nam", "Bắc"],
    ["Đông", "Tây"],
    ["Tây", "Đông"],
    ["Đông Bắc", "Tây Nam"],
    ["Tây Nam", "Đông Bắc"],
    ["Đông Nam", "Tây Bắc"],
    ["Tây Bắc", "Đông Nam"],
  ];

  oppositeDirections.forEach(
    ([from, to], i) => {
      addQuestion(
        `geo-direction-opposite-${i}`,
        "direction-opposite",
        `Hướng đối diện với hướng ${from} là hướng nào?`,
        to,
        [
          "Bắc",
          "Nam",
          "Đông",
          "Tây",
          "Đông Bắc",
          "Đông Nam",
          "Tây Bắc",
          "Tây Nam",
        ].filter(
          value =>
            value !== to &&
            value !== from,
        ).slice(0, 3),
        `${from} và ${to} là hai hướng đối diện nhau.`,
      );
    },
  );

  /* =====================================================
     2. HƯỚNG TRUNG GIAN
  ===================================================== */

  const intermediateDirections = [
    {
      a: "Bắc",
      b: "Đông",
      answer: "Đông Bắc",
    },
    {
      a: "Đông",
      b: "Nam",
      answer: "Đông Nam",
    },
    {
      a: "Nam",
      b: "Tây",
      answer: "Tây Nam",
    },
    {
      a: "Tây",
      b: "Bắc",
      answer: "Tây Bắc",
    },
  ];

  intermediateDirections.forEach(
    (item, i) => {
      addQuestion(
        `geo-direction-between-${i}`,
        "direction-intermediate",
        `Hướng nằm giữa ${item.a} và ${item.b} là hướng nào?`,
        item.answer,
        [
          "Đông Bắc",
          "Đông Nam",
          "Tây Bắc",
          "Tây Nam",
        ].filter(
          value =>
            value !== item.answer,
        ),
        `${item.answer} nằm giữa hướng ${item.a} và ${item.b}.`,
      );
    },
  );

  /* =====================================================
     3. TÌNH HUỐNG DI CHUYỂN
  ===================================================== */

  const movementSituations = [
    {
      direction: "Bắc",
      result: "phía Bắc",
    },
    {
      direction: "Nam",
      result: "phía Nam",
    },
    {
      direction: "Đông",
      result: "phía Đông",
    },
    {
      direction: "Tây",
      result: "phía Tây",
    },
  ];

  movementSituations.forEach(
    (item, i) => {
      addQuestion(
        `geo-direction-movement-${i}`,
        "direction-scenario",
        `Lan đứng tại điểm A rồi đi thẳng về hướng ${item.direction}. So với điểm A, Lan đang ở đâu?`,
        item.result,
        [
          "phía Bắc",
          "phía Nam",
          "phía Đông",
          "phía Tây",
        ].filter(
          value =>
            value !== item.result,
        ),
        `Di chuyển về hướng ${item.direction} khiến Lan nằm ở ${item.result} so với điểm xuất phát.`,
      );
    },
  );

  /* =====================================================
     4. XÁC ĐỊNH HƯỚNG TỪ VỊ TRÍ
  ===================================================== */

  const relativePositions = [
    {
      position: "phía trên",
      answer: "Bắc",
    },
    {
      position: "phía dưới",
      answer: "Nam",
    },
    {
      position: "bên phải",
      answer: "Đông",
    },
    {
      position: "bên trái",
      answer: "Tây",
    },
  ];

  relativePositions.forEach(
    (item, i) => {
      addQuestion(
        `geo-relative-position-${i}`,
        "relative-position",
        `Trên bản đồ quy ước Bắc ở phía trên. Điểm B nằm ${item.position} điểm A. B nằm về hướng nào so với A?`,
        item.answer,
        ["Bắc", "Nam", "Đông", "Tây"].filter(
          value =>
            value !== item.answer,
        ),
        `Theo quy ước bản đồ thông thường, ${item.position} tương ứng với hướng ${item.answer}.`,
      );
    },
  );

  /* =====================================================
     5. VĨ ĐỘ → BÁN CẦU
  ===================================================== */

  for (
    let latitude = 10;
    latitude <= 80;
    latitude += 10
  ) {
    addQuestion(
      `geo-latitude-north-${latitude}`,
      "latitude-hemisphere",
      `Một địa điểm nằm ở ${latitude}°B. Địa điểm đó thuộc bán cầu nào?`,
      "Bán cầu Bắc",
      [
        "Bán cầu Nam",
        "Bán cầu Đông",
        "Bán cầu Tây",
      ],
      `Ký hiệu °B là vĩ độ Bắc nên địa điểm thuộc bán cầu Bắc.`,
    );

    addQuestion(
      `geo-latitude-south-${latitude}`,
      "latitude-hemisphere",
      `Một địa điểm nằm ở ${latitude}°N. Địa điểm đó thuộc bán cầu nào?`,
      "Bán cầu Nam",
      [
        "Bán cầu Bắc",
        "Bán cầu Đông",
        "Bán cầu Tây",
      ],
      `Theo ký hiệu tiếng Việt trong bộ câu hỏi này, °N là vĩ độ Nam.`,
    );
  }

  /* =====================================================
     6. KINH ĐỘ → BÁN CẦU
  ===================================================== */

  for (
    let longitude = 20;
    longitude <= 160;
    longitude += 20
  ) {
    addQuestion(
      `geo-longitude-east-${longitude}`,
      "longitude-hemisphere",
      `Địa điểm có kinh độ ${longitude}°Đ nằm ở bán cầu nào xét theo kinh tuyến gốc?`,
      "Bán cầu Đông",
      [
        "Bán cầu Tây",
        "Bán cầu Bắc",
        "Bán cầu Nam",
      ],
      `Kinh độ Đông nằm về phía đông của kinh tuyến gốc.`,
    );

    addQuestion(
      `geo-longitude-west-${longitude}`,
      "longitude-hemisphere",
      `Địa điểm có kinh độ ${longitude}°T nằm ở bán cầu nào xét theo kinh tuyến gốc?`,
      "Bán cầu Tây",
      [
        "Bán cầu Đông",
        "Bán cầu Bắc",
        "Bán cầu Nam",
      ],
      `Kinh độ Tây nằm về phía tây của kinh tuyến gốc.`,
    );
  }

  /* =====================================================
     7. NHẬN BIẾT VĨ TUYẾN
  ===================================================== */

  const latitudeFacts = [
    {
      id: "equator",
      question:
        "Vĩ tuyến 0° có tên gọi là gì?",
      answer: "Xích đạo",
      wrong: [
        "Kinh tuyến gốc",
        "Chí tuyến Bắc",
        "Vòng Bắc Cực",
      ],
      explanation:
        "Xích đạo là vĩ tuyến 0°.",
    },
    {
      id: "tropic-north",
      question:
        "Chí tuyến Bắc nằm gần vĩ độ nào?",
      answer: "23,5°B",
      wrong: [
        "0°",
        "66,5°B",
        "90°B",
      ],
      explanation:
        "Chí tuyến Bắc nằm gần 23,5° vĩ Bắc.",
    },
    {
      id: "arctic-circle",
      question:
        "Vòng Bắc Cực nằm gần vĩ độ nào?",
      answer: "66,5°B",
      wrong: [
        "23,5°B",
        "0°",
        "45°B",
      ],
      explanation:
        "Vòng Bắc Cực nằm gần 66,5° vĩ Bắc.",
    },
  ];

  latitudeFacts.forEach(item => {
    addQuestion(
      `geo-latitude-fact-${item.id}`,
      "latitude-landmark",
      item.question,
      item.answer,
      item.wrong,
      item.explanation,
    );
  });

  /* =====================================================
     8. KINH TUYẾN GỐC
  ===================================================== */

  addQuestion(
    "geo-prime-meridian",
    "prime-meridian",
    "Kinh tuyến được quy ước là 0° được gọi là gì?",
    "Kinh tuyến gốc",
    [
      "Xích đạo",
      "Chí tuyến Bắc",
      "Vòng Nam Cực",
    ],
    "Kinh tuyến 0° được gọi là kinh tuyến gốc.",
  );

  addQuestion(
    "geo-prime-meridian-greenwich",
    "prime-meridian",
    "Kinh tuyến gốc được quy ước đi qua khu vực nào?",
    "Greenwich",
    [
      "Tokyo",
      "Hà Nội",
      "New York",
    ],
    "Kinh tuyến gốc đi qua Greenwich tại London.",
  );

  /* =====================================================
     9. ĐỌC TỌA ĐỘ
  ===================================================== */

  const coordinates = [
    {
      lat: "20°B",
      long: "105°Đ",
    },
    {
      lat: "35°B",
      long: "140°Đ",
    },
    {
      lat: "20°N",
      long: "45°T",
    },
    {
      lat: "30°N",
      long: "120°Đ",
    },
  ];

  coordinates.forEach(
    (coordinate, i) => {
      addQuestion(
        `geo-coordinate-reading-${i}`,
        "coordinate-reading",
        `Điểm A có tọa độ ${coordinate.lat}, ${coordinate.long}. Thành phần nào biểu thị vĩ độ?`,
        coordinate.lat,
        [
          coordinate.long,
          "0°",
          "180°",
        ],
        `Trong tọa độ địa lý, giá trị có ký hiệu Bắc hoặc Nam biểu thị vĩ độ.`,
      );
    },
  );

  /* =====================================================
     10. SO SÁNH VĨ ĐỘ
  ===================================================== */

  for (
    let value = 10;
    value <= 60;
    value += 10
  ) {
    addQuestion(
      `geo-latitude-compare-${value}`,
      "coordinate-comparison",
      `Điểm A ở ${value}°B, điểm B ở ${
        value + 20
      }°B. Điểm nào nằm xa xích đạo hơn?`,
      "Điểm B",
      [
        "Điểm A",
        "Hai điểm bằng nhau",
        "Không xác định được",
      ],
      `Vĩ độ càng lớn thì khoảng cách góc tới xích đạo càng lớn.`,
    );
  }

  /* =====================================================
     11. KÝ HIỆU BẢN ĐỒ
  ===================================================== */

  const symbols = [
    {
      object: "thành phố",
      answer: "Ký hiệu điểm",
    },
    {
      object: "sông",
      answer: "Ký hiệu đường",
    },
    {
      object: "đường giao thông",
      answer: "Ký hiệu đường",
    },
    {
      object: "vùng trồng lúa",
      answer: "Ký hiệu diện tích",
    },
  ];

  symbols.forEach(
    (item, i) => {
      addQuestion(
        `geo-map-symbol-${i}`,
        "map-symbol",
        `Trên bản đồ, đối tượng "${item.object}" thường phù hợp nhất với dạng ký hiệu nào?`,
        item.answer,
        [
          "Ký hiệu điểm",
          "Ký hiệu đường",
          "Ký hiệu diện tích",
          "Không cần ký hiệu",
        ].filter(
          value =>
            value !== item.answer,
        ),
        `Đối tượng ${item.object} thường được biểu diễn bằng ${item.answer.toLowerCase()}.`,
      );
    },
  );

  /* =====================================================
     12. CHÚ GIẢI BẢN ĐỒ
  ===================================================== */

  addQuestion(
    "geo-map-legend-purpose",
    "map-legend",
    "Muốn biết một ký hiệu trên bản đồ biểu thị đối tượng gì, cần xem phần nào?",
    "Chú giải",
    [
      "Tên bản đồ",
      "Khung bản đồ",
      "Tỉ lệ số duy nhất",
    ],
    "Chú giải giải thích ý nghĩa của các ký hiệu sử dụng trên bản đồ.",
  );

  addQuestion(
    "geo-map-legend-symbol",
    "map-legend",
    "Vai trò chính của bảng chú giải bản đồ là gì?",
    "Giải thích các ký hiệu",
    [
      "Tính dân số",
      "Xác định tuổi Trái Đất",
      "Thay đổi tỉ lệ bản đồ",
    ],
    "Bảng chú giải giúp người đọc hiểu các ký hiệu trên bản đồ.",
  );

  /* =====================================================
     13. ĐƯỜNG ĐỒNG MỨC
  ===================================================== */

  addQuestion(
    "geo-contour-definition",
    "contour-line",
    "Đường đồng mức trên bản đồ địa hình nối những điểm có đặc điểm gì?",
    "Cùng độ cao",
    [
      "Cùng nhiệt độ",
      "Cùng dân số",
      "Cùng lượng mưa",
    ],
    "Đường đồng mức nối các điểm có cùng độ cao so với mực nước biển.",
  );

  addQuestion(
    "geo-contour-close",
    "contour-line",
    "Các đường đồng mức nằm rất sát nhau thường cho biết địa hình như thế nào?",
    "Dốc",
    [
      "Bằng phẳng tuyệt đối",
      "Thấp hơn mực biển",
      "Không có độ cao",
    ],
    "Đường đồng mức càng gần nhau thì độ dốc địa hình thường càng lớn.",
  );

  /* =====================================================
     14. ĐỘ CAO ĐỊA HÌNH
  ===================================================== */

  for (
    let base = 100;
    base <= 500;
    base += 100
  ) {
    addQuestion(
      `geo-contour-height-${base}`,
      "contour-height",
      `Hai đường đồng mức liên tiếp có độ cao ${base} m và ${
        base + 50
      } m. Khoảng cao đều là bao nhiêu?`,
      "50 m",
      [
        "25 m",
        "100 m",
        "150 m",
      ],
      `${
        base + 50
      } − ${base} = 50 m.`,
    );
  }

  /* =====================================================
     15. TỈ LỆ BẢN ĐỒ → KHOẢNG CÁCH
  ===================================================== */

  const scales = [
    10000,
    25000,
    50000,
    100000,
    200000,
    500000,
  ];

  for (const scale of scales) {
    for (
      let cm = 2;
      cm <= 20;
      cm += 2
    ) {
      const km =
        (cm * scale) / 100000;

      addQuestion(
        `geo-scale-distance-${scale}-${cm}`,
        "map-scale-distance",
        `Trên bản đồ tỉ lệ 1:${scale.toLocaleString(
          "vi-VN",
        )}, hai địa điểm cách nhau ${cm} cm. Khoảng cách thực tế là bao nhiêu?`,
        `${Number(
          km.toFixed(2),
        )} km`,
        [
          `${Number(
            (km * 2).toFixed(2),
          )} km`,
          `${Number(
            (km / 2).toFixed(2),
          )} km`,
          `${Number(
            (km * 3).toFixed(2),
          )} km`,
        ],
        `Khoảng cách thực tế = ${cm} × ${scale.toLocaleString(
          "vi-VN",
        )} cm = ${Number(
          km.toFixed(2),
        )} km.`,
      );
    }
  }

  /* =====================================================
     16. KHOẢNG CÁCH → TỈ LỆ
  ===================================================== */

  const reverseScales = [
    50000,
    100000,
    200000,
    500000,
  ];

  reverseScales.forEach(
    (scale, i) => {
      const mapCm = i + 2;

      const realKm =
        (mapCm * scale) /
        100000;

      addQuestion(
        `geo-scale-reverse-${scale}`,
        "map-scale-reverse",
        `Hai địa điểm cách nhau ${realKm} km ngoài thực tế và ${mapCm} cm trên bản đồ. Bản đồ có tỉ lệ nào?`,
        `1:${scale.toLocaleString(
          "vi-VN",
        )}`,
        [
          `1:${(
            scale * 2
          ).toLocaleString(
            "vi-VN",
          )}`,
          `1:${(
            scale / 2
          ).toLocaleString(
            "vi-VN",
          )}`,
          `1:${(
            scale * 5
          ).toLocaleString(
            "vi-VN",
          )}`,
        ],
        `Đổi khoảng cách thực tế sang cm rồi chia cho khoảng cách trên bản đồ để tìm mẫu số tỉ lệ.`,
      );
    },
  );

  /* =====================================================
     17. TÍNH KHOẢNG CÁCH TRÊN BẢN ĐỒ
  ===================================================== */

  const mapDistanceCases = [
    {
      scale: 100000,
      realKm: 5,
    },
    {
      scale: 200000,
      realKm: 10,
    },
    {
      scale: 500000,
      realKm: 25,
    },
    {
      scale: 1000000,
      realKm: 50,
    },
  ];

  mapDistanceCases.forEach(
    (item, i) => {
      const mapCm =
        (item.realKm * 100000) /
        item.scale;

      addQuestion(
        `geo-map-distance-${i}`,
        "map-distance-from-real",
        `Bản đồ có tỉ lệ 1:${item.scale.toLocaleString(
          "vi-VN",
        )}. Khoảng cách thực tế là ${item.realKm} km. Trên bản đồ khoảng cách đó dài bao nhiêu?`,
        `${mapCm} cm`,
        [
          `${mapCm * 2} cm`,
          `${mapCm * 3} cm`,
          `${mapCm * 5} cm`,
        ],
        `Đổi ${item.realKm} km sang cm rồi chia cho ${item.scale.toLocaleString(
          "vi-VN",
        )}.`,
      );
    },
  );

  /* =====================================================
     18. SO SÁNH TỈ LỆ
  ===================================================== */

  addQuestion(
    "geo-scale-comparison-1",
    "map-scale-comparison",
    "Giữa bản đồ tỉ lệ 1:50.000 và 1:500.000, bản đồ nào thể hiện khu vực chi tiết hơn?",
    "1:50.000",
    [
      "1:500.000",
      "Hai bản đồ chi tiết như nhau",
      "Không thể so sánh",
    ],
    "Bản đồ có mẫu số tỉ lệ nhỏ hơn có tỉ lệ lớn hơn và thường thể hiện chi tiết hơn.",
  );

  addQuestion(
    "geo-scale-comparison-2",
    "map-scale-comparison",
    "Bản đồ A có tỉ lệ 1:25.000, bản đồ B có tỉ lệ 1:1.000.000. Bản đồ nào thường bao quát phạm vi lãnh thổ lớn hơn?",
    "Bản đồ B",
    [
      "Bản đồ A",
      "Hai bản đồ như nhau",
      "Không bản đồ nào",
    ],
    "Bản đồ tỉ lệ nhỏ thường bao quát phạm vi rộng hơn nhưng ít chi tiết hơn.",
  );

  /* =====================================================
     19. MÚI GIỜ
  ===================================================== */

  const timezoneCases = [
    {
      source: 7,
      target: 9,
      hour: 8,
    },
    {
      source: 0,
      target: 7,
      hour: 10,
    },
    {
      source: 7,
      target: 0,
      hour: 15,
    },
    {
      source: -5,
      target: 7,
      hour: 6,
    },
    {
      source: 9,
      target: 7,
      hour: 20,
    },
  ];

  timezoneCases.forEach(
    (item, i) => {
      const difference =
        item.target - item.source;

      const targetHour =
        ((item.hour +
          difference) %
          24 +
          24) %
        24;

      addQuestion(
        `geo-timezone-case-${i}`,
        "timezone",
        `Tại UTC${
          item.source >= 0
            ? "+"
            : ""
        }${item.source} đang là ${
          item.hour
        }:00. Cùng thời điểm đó, UTC${
          item.target >= 0
            ? "+"
            : ""
        }${item.target} là mấy giờ?`,
        `${targetHour}:00`,
        [
          `${
            (targetHour + 1) %
            24
          }:00`,
          `${
            (targetHour + 2) %
            24
          }:00`,
          `${
            (targetHour + 3) %
            24
          }:00`,
        ],
        `Chênh lệch múi giờ là ${difference} giờ nên kết quả là ${targetHour}:00.`,
      );
    },
  );

  /* =====================================================
     20. NGÀY - ĐÊM
  ===================================================== */

  addQuestion(
    "geo-earth-rotation-day-night",
    "earth-rotation",
    "Hiện tượng ngày và đêm luân phiên trên Trái Đất chủ yếu do nguyên nhân nào?",
    "Trái Đất tự quay quanh trục",
    [
      "Mặt Trăng quay quanh Trái Đất",
      "Trái Đất thay đổi kích thước",
      "Mặt Trời quay quanh Trái Đất mỗi ngày",
    ],
    "Trái Đất tự quay quanh trục khiến các khu vực lần lượt hướng về và khuất khỏi Mặt Trời.",
  );

  /* =====================================================
     21. ĐƯỜNG ĐỔI NGÀY
  ===================================================== */

  addQuestion(
    "geo-date-line-location",
    "international-date-line",
    "Đường đổi ngày quốc tế nằm gần kinh tuyến nào?",
    "180°",
    [
      "0°",
      "90°Đ",
      "23,5°B",
    ],
    "Đường đổi ngày quốc tế phần lớn nằm gần kinh tuyến 180°.",
  );

  addQuestion(
    "geo-date-line-purpose",
    "international-date-line",
    "Khi vượt qua đường đổi ngày quốc tế, yếu tố nào cần được điều chỉnh?",
    "Ngày trên lịch",
    [
      "Vĩ độ",
      "Độ cao địa hình",
      "Khoảng cách tới xích đạo",
    ],
    "Khi vượt đường đổi ngày quốc tế, ngày trên lịch phải được điều chỉnh.",
  );

  return questions;
}

/* =========================================================
   TỌA ĐỘ ĐỊA LÝ
========================================================= */

function generateCoordinateQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (
    let latitude = 5;
    latitude <= 85;
    latitude += 5
  ) {
    questions.push(
      createQuestion({
        id:
          `geo-coordinate-lat-north-` +
          `${latitude}`,
        topic: "map-directions",
        difficulty: difficulty(index++),
        question:
          `Một địa điểm có vĩ độ ${latitude}°B. ` +
          `Địa điểm đó nằm ở bán cầu nào?`,
        correctAnswer: "Bán cầu Bắc",
        distractors: [
          "Bán cầu Nam",
          "Bán cầu Đông",
          "Bán cầu Tây",
        ],
        explanation:
          `Ký hiệu B nghĩa là vĩ độ Bắc, ` +
          `nên địa điểm nằm ở bán cầu Bắc.`,
      }),
    );

    questions.push(
      createQuestion({
        id:
          `geo-coordinate-lat-south-` +
          `${latitude}`,
        topic: "map-directions",
        difficulty: difficulty(index++),
        question:
          `Một địa điểm có vĩ độ ${latitude}°N. ` +
          `Địa điểm đó nằm ở bán cầu nào?`,
        correctAnswer: "Bán cầu Nam",
        distractors: [
          "Bán cầu Bắc",
          "Bán cầu Đông",
          "Bán cầu Tây",
        ],
        explanation:
          `Trong ký hiệu tiếng Việt, N ở đây dùng cho Nam, ` +
          `nên địa điểm nằm ở bán cầu Nam.`,
      }),
    );
  }

  for (
    let longitude = 5;
    longitude <= 175;
    longitude += 5
  ) {
    questions.push(
      createQuestion({
        id:
          `geo-coordinate-long-east-` +
          `${longitude}`,
        topic: "map-directions",
        difficulty: difficulty(index++),
        question:
          `Một địa điểm nằm ở kinh độ ${longitude}°Đ. ` +
          `Địa điểm đó thuộc bán cầu nào xét theo kinh tuyến gốc?`,
        correctAnswer: "Bán cầu Đông",
        distractors: [
          "Bán cầu Tây",
          "Bán cầu Bắc",
          "Bán cầu Nam",
        ],
        explanation:
          `Kinh độ Đông nằm về phía đông kinh tuyến gốc, ` +
          `thuộc bán cầu Đông.`,
      }),
    );

    questions.push(
      createQuestion({
        id:
          `geo-coordinate-long-west-` +
          `${longitude}`,
        topic: "map-directions",
        difficulty: difficulty(index++),
        question:
          `Một địa điểm nằm ở kinh độ ${longitude}°T. ` +
          `Địa điểm đó thuộc bán cầu nào xét theo kinh tuyến gốc?`,
        correctAnswer: "Bán cầu Tây",
        distractors: [
          "Bán cầu Đông",
          "Bán cầu Bắc",
          "Bán cầu Nam",
        ],
        explanation:
          `Kinh độ Tây nằm về phía tây kinh tuyến gốc, ` +
          `thuộc bán cầu Tây.`,
      }),
    );
  }

  return questions;
}

/* =========================================================
   MÚI GIỜ
========================================================= */

function formatHour(hour: number) {
  const normalized =
    ((hour % 24) + 24) % 24;

  return `${normalized}:00`;
}

function generateTimezoneQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (
    let sourceOffset = -10;
    sourceOffset <= 12;
    sourceOffset++
  ) {
    for (
      let targetOffset = -10;
      targetOffset <= 12;
      targetOffset++
    ) {
      if (
        sourceOffset === targetOffset
      ) {
        continue;
      }

      for (
        let sourceHour = 0;
        sourceHour <= 23;
        sourceHour += 3
      ) {
        const difference =
          targetOffset -
          sourceOffset;

        const targetHour =
          sourceHour + difference;

        const answer =
          formatHour(targetHour);

        questions.push(
          createQuestion({
            id:
              `geo-timezone-` +
              `${sourceOffset}-` +
              `${targetOffset}-` +
              `${sourceHour}`,
            topic: "map-directions",
            difficulty:
              difficulty(index++),
            question:
              `Tại múi giờ UTC${
                sourceOffset >= 0
                  ? "+"
                  : ""
              }${sourceOffset} đang là ` +
              `${formatHour(
                sourceHour,
              )}. ` +
              `Cùng thời điểm đó, tại UTC${
                targetOffset >= 0
                  ? "+"
                  : ""
              }${targetOffset} là mấy giờ?`,
            correctAnswer: answer,
            distractors: [
              formatHour(
                targetHour + 1,
              ),
              formatHour(
                targetHour - 1,
              ),
              formatHour(
                targetHour + 2,
              ),
            ],
            explanation:
              `Chênh lệch múi giờ là ` +
              `${targetOffset} − (${sourceOffset}) = ` +
              `${difference} giờ. ` +
              `Do đó giờ tại nơi cần tìm là ${answer}.`,
          }),
        );
      }
    }
  }

  return questions;
}

/* =========================================================
   SÔNG - NÚI - HỒ - SA MẠC
========================================================= */

type PhysicalFeature = {
  key: string;
  name: string;
  type: "sông" | "núi" | "dãy núi" | "hồ" | "sa mạc";
  location: string;
  fact: string;
};

const physicalFeatures: PhysicalFeature[] = [
  {
    key: "everest",
    name: "Everest",
    type: "núi",
    location: "Dãy Himalaya",
    fact: "Everest là đỉnh núi cao nhất thế giới nếu tính theo độ cao so với mực nước biển.",
  },
  {
    key: "fansipan",
    name: "Fansipan",
    type: "núi",
    location: "Việt Nam",
    fact: "Fansipan là đỉnh núi cao nhất Việt Nam.",
  },
  {
    key: "fuji",
    name: "Phú Sĩ",
    type: "núi",
    location: "Nhật Bản",
    fact: "Phú Sĩ là ngọn núi lửa nổi tiếng của Nhật Bản.",
  },
  {
    key: "kilimanjaro",
    name: "Kilimanjaro",
    type: "núi",
    location: "Châu Phi",
    fact: "Kilimanjaro là ngọn núi nổi tiếng ở Tanzania, thuộc Đông Phi.",
  },

  {
    key: "himalaya",
    name: "Himalaya",
    type: "dãy núi",
    location: "Châu Á",
    fact: "Himalaya là hệ thống núi lớn của châu Á.",
  },
  {
    key: "andes",
    name: "Andes",
    type: "dãy núi",
    location: "Nam Mỹ",
    fact: "Andes kéo dài dọc phía tây Nam Mỹ.",
  },
  {
    key: "alps",
    name: "Alps",
    type: "dãy núi",
    location: "Châu Âu",
    fact: "Alps là dãy núi lớn và nổi tiếng của châu Âu.",
  },
  {
    key: "rocky",
    name: "Rocky",
    type: "dãy núi",
    location: "Bắc Mỹ",
    fact: "Dãy Rocky kéo dài qua phần phía tây Bắc Mỹ.",
  },
  {
    key: "atlas",
    name: "Atlas",
    type: "dãy núi",
    location: "Bắc Phi",
    fact: "Dãy Atlas nằm ở khu vực tây bắc châu Phi.",
  },

  {
    key: "nile",
    name: "Nile",
    type: "sông",
    location: "Châu Phi",
    fact: "Sông Nile chảy qua khu vực đông bắc châu Phi.",
  },
  {
    key: "amazon",
    name: "Amazon",
    type: "sông",
    location: "Nam Mỹ",
    fact: "Amazon là hệ thống sông lớn của Nam Mỹ.",
  },
  {
    key: "mekong",
    name: "Mê Công",
    type: "sông",
    location: "Đông Nam Á",
    fact: "Mê Công là một trong những con sông lớn của Đông Nam Á.",
  },
  {
    key: "yangtze",
    name: "Trường Giang",
    type: "sông",
    location: "Trung Quốc",
    fact: "Trường Giang là con sông dài nhất Trung Quốc.",
  },
  {
    key: "yellow",
    name: "Hoàng Hà",
    type: "sông",
    location: "Trung Quốc",
    fact: "Hoàng Hà là một trong những con sông lớn và có ý nghĩa lịch sử tại Trung Quốc.",
  },
  {
    key: "mississippi",
    name: "Mississippi",
    type: "sông",
    location: "Bắc Mỹ",
    fact: "Mississippi là một phần của hệ thống sông lớn ở Bắc Mỹ.",
  },
  {
    key: "danube",
    name: "Danube",
    type: "sông",
    location: "Châu Âu",
    fact: "Danube chảy qua nhiều quốc gia ở châu Âu.",
  },
  {
    key: "rhine",
    name: "Rhine",
    type: "sông",
    location: "Châu Âu",
    fact: "Rhine là tuyến sông quan trọng của Tây và Trung Âu.",
  },
  {
    key: "ganges",
    name: "Hằng",
    type: "sông",
    location: "Nam Á",
    fact: "Sông Hằng là con sông lớn và có ý nghĩa đặc biệt tại Nam Á.",
  },
  {
    key: "red-river",
    name: "Sông Hồng",
    type: "sông",
    location: "Việt Nam",
    fact: "Sông Hồng là hệ thống sông quan trọng của miền Bắc Việt Nam.",
  },

  {
    key: "baikal",
    name: "Baikal",
    type: "hồ",
    location: "Nga",
    fact: "Baikal là hồ nước ngọt rất sâu ở Siberia.",
  },
  {
    key: "victoria",
    name: "Victoria",
    type: "hồ",
    location: "Đông Phi",
    fact: "Victoria là một trong những hồ lớn nhất châu Phi.",
  },
  {
    key: "superior",
    name: "Superior",
    type: "hồ",
    location: "Bắc Mỹ",
    fact: "Superior là hồ lớn nhất trong hệ thống Ngũ Đại Hồ theo diện tích mặt nước.",
  },
  {
    key: "titicaca",
    name: "Titicaca",
    type: "hồ",
    location: "Nam Mỹ",
    fact: "Titicaca nằm trên cao nguyên Andes giữa Peru và Bolivia.",
  },
  {
    key: "tana",
    name: "Tana",
    type: "hồ",
    location: "Ethiopia",
    fact: "Hồ Tana là hồ lớn của Ethiopia và liên quan đến hệ thống sông Nile.",
  },

  {
    key: "sahara",
    name: "Sahara",
    type: "sa mạc",
    location: "Bắc Phi",
    fact: "Sahara là sa mạc nóng rộng lớn ở Bắc Phi.",
  },
  {
    key: "gobi",
    name: "Gobi",
    type: "sa mạc",
    location: "Đông Á",
    fact: "Gobi nằm chủ yếu tại Mông Cổ và miền bắc Trung Quốc.",
  },
  {
    key: "kalahari",
    name: "Kalahari",
    type: "sa mạc",
    location: "Châu Phi",
    fact: "Kalahari nằm ở khu vực phía nam châu Phi.",
  },
  {
    key: "atacama",
    name: "Atacama",
    type: "sa mạc",
    location: "Nam Mỹ",
    fact: "Atacama là một trong những khu vực khô hạn nổi tiếng của Nam Mỹ.",
  },
  {
    key: "arabian",
    name: "Arabia",
    type: "sa mạc",
    location: "Tây Á",
    fact: "Sa mạc Arabia chiếm diện tích lớn trên bán đảo Ả Rập.",
  },
  {
    key: "great-victoria",
    name: "Great Victoria",
    type: "sa mạc",
    location: "Australia",
    fact: "Great Victoria là một sa mạc lớn ở Australia.",
  },
];

function generatePhysicalQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  const featureTypes = [
    ...new Set(
      physicalFeatures.map(
        item => item.type,
      ),
    ),
  ];

  const locations = [
    ...new Set(
      physicalFeatures.map(
        item => item.location,
      ),
    ),
  ];

  /*
   * =====================================================
   * 1. NHẬN BIẾT LOẠI ĐỐI TƯỢNG
   * =====================================================
   */

  for (const feature of physicalFeatures) {
    const wrongTypes = featureTypes
      .filter(
        type =>
          type !== feature.type,
      )
      .sort(
        (a, b) =>
          hash(
            feature.key +
              "-type-" +
              a,
          ) -
          hash(
            feature.key +
              "-type-" +
              b,
          ),
      )
      .slice(0, 3);

    if (wrongTypes.length >= 3) {
      questions.push(
        createQuestion({
          id:
            `geo-physical-type-` +
            `${feature.key}`,

          topic:
            "mountains-rivers",

          difficulty:
            difficulty(index++),

          question:
            `${feature.name} thuộc dạng ` +
            `địa hình hoặc đối tượng ` +
            `tự nhiên nào?`,

          correctAnswer:
            feature.type,

          distractors:
            wrongTypes,

          explanation:
            `${feature.name} là ` +
            `${feature.type}. ` +
            `${feature.fact}`,
        }),
      );
    }
  }

  /*
   * =====================================================
   * 2. XÁC ĐỊNH VỊ TRÍ
   * =====================================================
   */

  for (const feature of physicalFeatures) {
    const wrongLocations = locations
      .filter(
        location =>
          location !==
          feature.location,
      )
      .sort(
        (a, b) =>
          hash(
            feature.key +
              "-location-" +
              a,
          ) -
          hash(
            feature.key +
              "-location-" +
              b,
          ),
      )
      .slice(0, 3);

    if (
      wrongLocations.length >= 3
    ) {
      questions.push(
        createQuestion({
          id:
            `geo-physical-location-` +
            `${feature.key}`,

          topic:
            "mountains-rivers",

          difficulty:
            difficulty(index++),

          question:
            `${feature.name} gắn với ` +
            `khu vực nào sau đây?`,

          correctAnswer:
            feature.location,

          distractors:
            wrongLocations,

          explanation:
            `${feature.name} gắn với ` +
            `${feature.location}. ` +
            `${feature.fact}`,
        }),
      );
    }
  }

  /*
   * =====================================================
   * 3. TỪ VỊ TRÍ TÌM ĐỐI TƯỢNG
   * =====================================================
   */

  for (const feature of physicalFeatures) {
    const wrongNames =
      physicalFeatures
        .filter(
          item =>
            item.key !==
            feature.key,
        )
        .sort(
          (a, b) =>
            hash(
              feature.key +
                "-name-" +
                a.key,
            ) -
            hash(
              feature.key +
                "-name-" +
                b.key,
            ),
        )
        .map(
          item => item.name,
        )
        .filter(
          (
            value,
            position,
            array,
          ) =>
            array.indexOf(value) ===
            position,
        )
        .slice(0, 3);

    if (wrongNames.length >= 3) {
      questions.push(
        createQuestion({
          id:
            `geo-physical-name-` +
            `${feature.key}`,

          topic:
            "mountains-rivers",

          difficulty:
            difficulty(index++),

          question:
            `Đối tượng tự nhiên nào ` +
            `gắn với khu vực ` +
            `${feature.location}?`,

          correctAnswer:
            feature.name,

          distractors:
            wrongNames,

          explanation:
            `${feature.name} gắn với ` +
            `${feature.location}. ` +
            `${feature.fact}`,
        }),
      );
    }
  }

  /*
   * =====================================================
   * 4. CÂU HỎI DỰA TRÊN LOẠI
   * =====================================================
   *
   * Ví dụ:
   * Đối tượng nào sau đây là sông?
   *
   * Đáp án sai bắt buộc phải
   * khác loại với đáp án đúng.
   */

  for (const feature of physicalFeatures) {
    const wrongNames =
      physicalFeatures
        .filter(
          item =>
            item.key !==
              feature.key &&
            item.type !==
              feature.type,
        )
        .sort(
          (a, b) =>
            hash(
              feature.key +
                "-classification-" +
                a.key,
            ) -
            hash(
              feature.key +
                "-classification-" +
                b.key,
            ),
        )
        .map(
          item => item.name,
        )
        .filter(
          (
            value,
            position,
            array,
          ) =>
            array.indexOf(value) ===
            position,
        )
        .slice(0, 3);

    if (wrongNames.length >= 3) {
      questions.push(
        createQuestion({
          id:
            `geo-physical-classify-` +
            `${feature.key}`,

          topic:
            "mountains-rivers",

          difficulty:
            difficulty(index++),

          question:
            `Đối tượng nào sau đây ` +
            `thuộc loại ${feature.type}?`,

          correctAnswer:
            feature.name,

          distractors:
            wrongNames,

          explanation:
            `${feature.name} là ` +
            `${feature.type}. ` +
            `${feature.fact}`,
        }),
      );
    }
  }

  /*
   * =====================================================
   * 5. SO SÁNH TỪNG CẶP
   * =====================================================
   *
   * Chỉ ghép hai đối tượng khác loại.
   * Sau đó lấy thêm 3 đáp án nhiễu
   * chắc chắn khác loại đáp án đúng.
   */

  for (
    let first = 0;
    first <
    physicalFeatures.length;
    first++
  ) {
    for (
      let second = first + 1;
      second <
      physicalFeatures.length;
      second++
    ) {
      const a =
        physicalFeatures[first];

      const b =
        physicalFeatures[second];

      if (
        a.type === b.type
      ) {
        continue;
      }

      const wrongNames =
        physicalFeatures
          .filter(
            item =>
              item.key !==
                a.key &&
              item.type !==
                a.type,
          )
          .sort(
            (x, y) =>
              hash(
                `${a.key}-` +
                  `${b.key}-` +
                  `${x.key}`,
              ) -
              hash(
                `${a.key}-` +
                  `${b.key}-` +
                  `${y.key}`,
              ),
          )
          .map(
            item => item.name,
          )
          .filter(
            (
              value,
              position,
              array,
            ) =>
              array.indexOf(
                value,
              ) === position,
          )
          .slice(0, 3);

      if (
        wrongNames.length < 3
      ) {
        continue;
      }

      questions.push(
        createQuestion({
          id:
            `geo-physical-pair-` +
            `${a.key}-` +
            `${b.key}`,

          topic:
            "mountains-rivers",

          difficulty:
            difficulty(index++),

          question:
            `Trong các đối tượng ` +
            `sau, đối tượng nào ` +
            `là ${a.type}?`,

          correctAnswer:
            a.name,

          distractors:
            wrongNames,

          explanation:
            `${a.name} là ` +
            `${a.type}. ` +
            `${a.fact}`,
        }),
      );
    }
  }

  /*
   * =====================================================
   * 6. CÂU HỎI BIẾN THỂ THEO ĐỐI TƯỢNG
   * =====================================================
   *
   * Tạo thêm dữ liệu để topic
   * không chỉ có vài chục câu.
   *
   * Câu hỏi thay đổi cách hỏi
   * nhưng vẫn dựa trên dữ liệu thật.
   */

  const questionTemplates = [
    (
      feature: PhysicalFeature,
    ) =>
      `${feature.name} được xếp ` +
      `vào nhóm đối tượng tự nhiên nào?`,

    (
      feature: PhysicalFeature,
    ) =>
      `Trong địa lý tự nhiên, ` +
      `${feature.name} là gì?`,

    (
      feature: PhysicalFeature,
    ) =>
      `Phân loại ${feature.name} ` +
      `theo dạng đối tượng địa lý.`,

    (
      feature: PhysicalFeature,
    ) =>
      `${feature.name} thuộc ` +
      `loại nào sau đây?`,

    (
      feature: PhysicalFeature,
    ) =>
      `Nếu phân loại theo dạng ` +
      `địa hình hoặc thủy văn, ` +
      `${feature.name} thuộc nhóm nào?`,
  ];

  for (const feature of physicalFeatures) {
    const wrongTypes =
      featureTypes
        .filter(
          type =>
            type !==
            feature.type,
        )
        .sort(
          (a, b) =>
            hash(
              feature.key +
                "-template-" +
                a,
            ) -
            hash(
              feature.key +
                "-template-" +
                b,
            ),
        )
        .slice(0, 3);

    if (wrongTypes.length < 3) {
      continue;
    }

    for (
      let variant = 0;
      variant <
      questionTemplates.length;
      variant++
    ) {
      questions.push(
        createQuestion({
          id:
            `geo-physical-variant-` +
            `${feature.key}-` +
            `${variant + 1}`,

          topic:
            "mountains-rivers",

          difficulty:
            difficulty(index++),

          question:
            questionTemplates[
              variant
            ](feature),

          correctAnswer:
            feature.type,

          distractors:
            wrongTypes,

          explanation:
            `${feature.name} là ` +
            `${feature.type}. ` +
            `${feature.fact}`,
        }),
      );
    }
  }

  return questions;
}

/* =========================================================
   BIỂN - ĐẠI DƯƠNG - ĐẢO
========================================================= */

type MarineFeature = {
  key: string;
  name: string;
  type:
    | "đại dương"
    | "biển"
    | "đảo"
    | "vịnh";
  location: string;
};

const marineFeatures: MarineFeature[] = [
  { key: "pacific", name: "Thái Bình Dương", type: "đại dương", location: "Giữa châu Á - châu Mỹ" },
  { key: "atlantic", name: "Đại Tây Dương", type: "đại dương", location: "Giữa châu Mỹ - châu Âu, châu Phi" },
  { key: "indian", name: "Ấn Độ Dương", type: "đại dương", location: "Giữa châu Phi - châu Á - Australia" },
  { key: "arctic", name: "Bắc Băng Dương", type: "đại dương", location: "Bắc Cực" },
  { key: "southern", name: "Nam Đại Dương", type: "đại dương", location: "Quanh châu Nam Cực" },

  { key: "south-china", name: "Biển Đông", type: "biển", location: "Đông Nam Á" },
  { key: "mediterranean", name: "Địa Trung Hải", type: "biển", location: "Giữa châu Âu - châu Phi" },
  { key: "red-sea", name: "Biển Đỏ", type: "biển", location: "Giữa châu Phi - bán đảo Ả Rập" },
  { key: "black-sea", name: "Biển Đen", type: "biển", location: "Đông Nam châu Âu" },
  { key: "caribbean", name: "Biển Caribe", type: "biển", location: "Caribe" },
  { key: "baltic", name: "Biển Baltic", type: "biển", location: "Bắc Âu" },
  { key: "arabian-sea", name: "Biển Ả Rập", type: "biển", location: "Bắc Ấn Độ Dương" },

  { key: "greenland", name: "Greenland", type: "đảo", location: "Bắc Cực" },
  { key: "madagascar", name: "Madagascar", type: "đảo", location: "Ngoài khơi Đông Phi" },
  { key: "borneo", name: "Borneo", type: "đảo", location: "Đông Nam Á" },
  { key: "new-guinea", name: "New Guinea", type: "đảo", location: "Châu Đại Dương" },
  { key: "sumatra", name: "Sumatra", type: "đảo", location: "Indonesia" },
  { key: "java", name: "Java", type: "đảo", location: "Indonesia" },
  { key: "honshu", name: "Honshu", type: "đảo", location: "Nhật Bản" },
  { key: "iceland", name: "Iceland", type: "đảo", location: "Bắc Đại Tây Dương" },
  { key: "sri-lanka", name: "Sri Lanka", type: "đảo", location: "Nam Á" },

  { key: "mexico-gulf", name: "Vịnh Mexico", type: "vịnh", location: "Bắc Mỹ" },
  { key: "bengal", name: "Vịnh Bengal", type: "vịnh", location: "Nam Á" },
  { key: "persian-gulf", name: "Vịnh Ba Tư", type: "vịnh", location: "Tây Á" },
  { key: "tonkin", name: "Vịnh Bắc Bộ", type: "vịnh", location: "Việt Nam - Trung Quốc" },
];

function generateOceanQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  const types = [
    "đại dương",
    "biển",
    "đảo",
    "vịnh",
  ];

  const locations = [
    ...new Set(
      marineFeatures.map(
        feature => feature.location,
      ),
    ),
  ];

  for (const feature of marineFeatures) {
    questions.push(
      createQuestion({
        id:
          `geo-marine-type-${feature.key}`,
        topic: "oceans-seas-islands",
        difficulty: difficulty(index++),
        question:
          `${feature.name} thuộc loại đối tượng địa lý nào?`,
        correctAnswer: feature.type,
        distractors: types.filter(
          type => type !== feature.type,
        ),
        explanation:
          `${feature.name} là ${feature.type}.`,
      }),
    );

    questions.push(
      createQuestion({
        id:
          `geo-marine-location-${feature.key}`,
        topic: "oceans-seas-islands",
        difficulty: difficulty(index++),
        question:
          `${feature.name} nằm hoặc gắn với khu vực nào?`,
        correctAnswer: feature.location,
        distractors: locations
          .filter(
            location =>
              location !== feature.location,
          )
          .sort(
            (a, b) =>
              hash(feature.key + a) -
              hash(feature.key + b),
          )
          .slice(0, 3),
        explanation:
          `${feature.name} gắn với khu vực ${feature.location}.`,
      }),
    );
  }

  for (
    let first = 0;
    first < marineFeatures.length;
    first++
  ) {
    for (
      let second = first + 1;
      second < marineFeatures.length;
      second++
    ) {
      const a = marineFeatures[first];
      const b = marineFeatures[second];

      if (a.type === b.type) {
        continue;
      }

      questions.push(
        createQuestion({
          id:
            `geo-marine-pair-` +
            `${a.key}-${b.key}`,
          topic: "oceans-seas-islands",
          difficulty: difficulty(index++),
          question:
            `Trong hai địa danh ${a.name} và ${b.name}, ` +
            `địa danh nào là ${a.type}?`,
          correctAnswer: a.name,
          distractors: [
            b.name,
            marineFeatures[
              (first + 4) %
                marineFeatures.length
            ].name,
            marineFeatures[
              (second + 7) %
                marineFeatures.length
            ].name,
          ].filter(
            (value, position, array) =>
              value !== a.name &&
              array.indexOf(value) === position,
          ),
          explanation:
            `${a.name} là ${a.type}, còn ${b.name} là ${b.type}.`,
        }),
      );
    }
  }

  return questions;
}

/* =========================================================
   KHÍ HẬU - THIÊN NHIÊN
========================================================= */

const climateFacts = [
  {
    key: "equator-temperature",
    question:
      "Khu vực gần xích đạo thường nhận được lượng bức xạ Mặt Trời như thế nào trong năm?",
    answer:
      "Tương đối lớn",
    wrong: [
      "Luôn bằng 0",
      "Rất nhỏ quanh năm",
      "Không nhận bức xạ",
    ],
    explanation:
      "Vùng gần xích đạo nhận góc chiếu Mặt Trời lớn trong phần lớn thời gian của năm.",
  },
  {
    key: "monsoon",
    question:
      "Đặc điểm quan trọng của gió mùa là gì?",
    answer:
      "Thay đổi hướng theo mùa",
    wrong: [
      "Chỉ thổi từ đông sang tây",
      "Không bao giờ đổi hướng",
      "Chỉ xuất hiện ở cực",
    ],
    explanation:
      "Gió mùa có sự thay đổi hướng gió nổi bật theo mùa.",
  },
  {
    key: "desert-rain",
    question:
      "Khí hậu sa mạc thường có đặc điểm nào?",
    answer:
      "Lượng mưa rất thấp",
    wrong: [
      "Mưa rất lớn quanh năm",
      "Luôn có tuyết dày",
      "Không có chênh lệch nhiệt độ",
    ],
    explanation:
      "Các vùng sa mạc có lượng mưa thấp và điều kiện khô hạn.",
  },
  {
    key: "altitude-temperature",
    question:
      "Trong tầng đối lưu, khi độ cao tăng, nhiệt độ không khí nhìn chung thay đổi thế nào?",
    answer:
      "Giảm",
    wrong: [
      "Luôn tăng",
      "Không bao giờ thay đổi",
      "Luôn bằng 0°C",
    ],
    explanation:
      "Trong tầng đối lưu, nhiệt độ nhìn chung giảm khi độ cao tăng.",
  },
  {
    key: "typhoon",
    question:
      "Bão nhiệt đới hình thành chủ yếu trên môi trường nào?",
    answer:
      "Vùng biển nhiệt đới ấm",
    wrong: [
      "Sa mạc lạnh",
      "Đỉnh núi cao",
      "Sông băng lục địa",
    ],
    explanation:
      "Bão nhiệt đới lấy năng lượng từ vùng nước biển ấm.",
  },
  {
    key: "rain-shadow",
    question:
      "Sườn khuất gió của một dãy núi thường có xu hướng như thế nào so với sườn đón gió?",
    answer:
      "Khô hơn",
    wrong: [
      "Luôn mưa nhiều hơn",
      "Luôn lạnh hơn 50°C",
      "Hoàn toàn giống nhau",
    ],
    explanation:
      "Không khí mất bớt hơi ẩm ở sườn đón gió, khiến sườn khuất gió thường khô hơn.",
  },
];

function generateClimateQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (const fact of climateFacts) {
    questions.push(
      createQuestion({
        id: `geo-climate-${fact.key}`,
        topic: "climate-nature",
        difficulty: difficulty(index++),
        question: fact.question,
        correctAnswer: fact.answer,
        distractors: fact.wrong,
        explanation: fact.explanation,
      }),
    );
  }

  /*
   * Nhiệt độ giảm trung bình khoảng
   * 0,6°C cho mỗi 100 m trong tầng đối lưu.
   */
  const baseTemperatures = [
    20,
    22,
    24,
    26,
    28,
    30,
    32,
  ];

  for (const baseTemp of baseTemperatures) {
    for (
      let height = 500;
      height <= 3000;
      height += 100
    ) {
      const decrease =
        (height / 100) * 0.6;

      const result = Number(
        (baseTemp - decrease).toFixed(1),
      );

      questions.push(
        createQuestion({
          id:
            `geo-climate-altitude-` +
            `${baseTemp}-${height}`,
          topic: "climate-nature",
          difficulty: difficulty(index++),
          question:
            `Ở chân núi nhiệt độ là ${baseTemp}°C. ` +
            `Giả sử trung bình cứ lên cao 100 m, ` +
            `nhiệt độ giảm 0,6°C. ` +
            `Ở độ cao ${height} m, nhiệt độ xấp xỉ bao nhiêu?`,
          correctAnswer: `${result}°C`,
          distractors: [
            `${Number(
              (result + 1.2).toFixed(1),
            )}°C`,
            `${Number(
              (result - 1.2).toFixed(1),
            )}°C`,
            `${Number(
              (result + 3).toFixed(1),
            )}°C`,
          ],
          explanation:
            `Mức giảm = ${height}/100 × 0,6 = ` +
            `${Number(decrease.toFixed(1))}°C. ` +
            `Nhiệt độ = ${baseTemp} − ` +
            `${Number(decrease.toFixed(1))} = ${result}°C.`,
        }),
      );
    }
  }

  /*
   * Biên độ nhiệt năm.
   */
  for (
    let minTemp = -10;
    minTemp <= 20;
    minTemp += 2
  ) {
    for (
      let maxTemp = 24;
      maxTemp <= 42;
      maxTemp += 2
    ) {
      if (maxTemp <= minTemp) {
        continue;
      }

      const amplitude =
        maxTemp - minTemp;

      questions.push(
        createQuestion({
          id:
            `geo-climate-amplitude-` +
            `${minTemp}-${maxTemp}`,
          topic: "climate-nature",
          difficulty: difficulty(index++),
          question:
            `Nhiệt độ tháng lạnh nhất là ${minTemp}°C ` +
            `và tháng nóng nhất là ${maxTemp}°C. ` +
            `Biên độ nhiệt năm bằng bao nhiêu?`,
          correctAnswer:
            `${amplitude}°C`,
          distractors: [
            `${amplitude + 2}°C`,
            `${Math.max(
              0,
              amplitude - 2,
            )}°C`,
            `${maxTemp + minTemp}°C`,
          ],
          explanation:
            `Biên độ nhiệt năm = nhiệt độ cao nhất − thấp nhất = ` +
            `${maxTemp} − (${minTemp}) = ${amplitude}°C.`,
        }),
      );
    }
  }

  /*
   * Tổng lượng mưa năm từ 4 quý.
   */
  for (
    let q1 = 100;
    q1 <= 400;
    q1 += 100
  ) {
    for (
      let q2 = 200;
      q2 <= 500;
      q2 += 100
    ) {
      for (
        let q3 = 300;
        q3 <= 600;
        q3 += 100
      ) {
        for (
          let q4 = 100;
          q4 <= 400;
          q4 += 100
        ) {
          const total =
            q1 + q2 + q3 + q4;

          questions.push(
            createQuestion({
              id:
                `geo-climate-rain-` +
                `${q1}-${q2}-${q3}-${q4}`,
              topic: "climate-nature",
              difficulty: difficulty(index++),
              question:
                `Lượng mưa bốn quý lần lượt là ` +
                `${q1}, ${q2}, ${q3} và ${q4} mm. ` +
                `Tổng lượng mưa năm bằng bao nhiêu?`,
              correctAnswer:
                `${total} mm`,
              distractors: [
                `${total + 100} mm`,
                `${total - 100} mm`,
                `${total + 200} mm`,
              ],
              explanation:
                `Tổng lượng mưa = ${q1} + ${q2} + ${q3} + ${q4} = ${total} mm.`,
            }),
          );
        }
      }
    }
  }

  return questions;
}

/* =========================================================
   ĐỊA LÝ VIỆT NAM
========================================================= */

const vietnamFacts = [
  {
    key: "capital",
    question:
      "Thủ đô của Việt Nam là thành phố nào?",
    answer: "Hà Nội",
    wrong: [
      "Huế",
      "Đà Nẵng",
      "Hải Phòng",
    ],
    explanation:
      "Hà Nội là thủ đô của nước Cộng hòa xã hội chủ nghĩa Việt Nam.",
  },
  {
    key: "sea",
    question:
      "Phía đông Việt Nam giáp vùng biển nào?",
    answer: "Biển Đông",
    wrong: [
      "Biển Đen",
      "Biển Đỏ",
      "Biển Baltic",
    ],
    explanation:
      "Phần lớn bờ biển Việt Nam hướng ra Biển Đông.",
  },
  {
    key: "north-border",
    question:
      "Quốc gia nào giáp Việt Nam ở phía bắc?",
    answer: "Trung Quốc",
    wrong: [
      "Thái Lan",
      "Malaysia",
      "Myanmar",
    ],
    explanation:
      "Phía bắc Việt Nam có đường biên giới đất liền với Trung Quốc.",
  },
  {
    key: "west-border-laos",
    question:
      "Quốc gia nào có đường biên giới đất liền dài với Việt Nam ở phía tây?",
    answer: "Lào",
    wrong: [
      "Philippines",
      "Singapore",
      "Brunei",
    ],
    explanation:
      "Việt Nam và Lào có đường biên giới đất liền chạy dọc phần phía tây Việt Nam.",
  },
  {
    key: "mekong-delta",
    question:
      "Đồng bằng sông Cửu Long nằm chủ yếu ở khu vực nào của Việt Nam?",
    answer: "Phía Nam",
    wrong: [
      "Phía Bắc",
      "Tây Bắc",
      "Đông Bắc",
    ],
    explanation:
      "Đồng bằng sông Cửu Long nằm ở cực nam của lãnh thổ Việt Nam.",
  },
  {
    key: "red-river-delta",
    question:
      "Đồng bằng sông Hồng nằm ở khu vực nào của Việt Nam?",
    answer: "Miền Bắc",
    wrong: [
      "Tây Nguyên",
      "Cực Nam",
      "Nam Trung Bộ",
    ],
    explanation:
      "Đồng bằng sông Hồng nằm ở miền Bắc Việt Nam.",
  },
  {
    key: "truong-son",
    question:
      "Dãy Trường Sơn kéo dài chủ yếu dọc khu vực nào của Việt Nam?",
    answer:
      "Phía tây lãnh thổ",
    wrong: [
      "Giữa Biển Đông",
      "Đồng bằng sông Hồng",
      "Ngoài khơi vịnh Bắc Bộ",
    ],
    explanation:
      "Hệ thống Trường Sơn kéo dài dọc phần phía tây của lãnh thổ Việt Nam.",
  },
  {
    key: "climate",
    question:
      "Khí hậu Việt Nam nhìn chung mang tính chất nào?",
    answer:
      "Nhiệt đới gió mùa",
    wrong: [
      "Hàn đới",
      "Hoang mạc lạnh",
      "Cận cực",
    ],
    explanation:
      "Việt Nam nằm trong vùng nhiệt đới và chịu ảnh hưởng mạnh của chế độ gió mùa.",
  },
  {
    key: "coast",
    question:
      "Việt Nam có đường bờ biển dài chủ yếu dọc phía nào của lãnh thổ?",
    answer: "Phía Đông",
    wrong: [
      "Phía Tây",
      "Phía Bắc duy nhất",
      "Không có bờ biển",
    ],
    explanation:
      "Đường bờ biển Việt Nam kéo dài chủ yếu dọc phía đông và đông nam lãnh thổ.",
  },
  {
    key: "central-highlands",
    question:
      "Tây Nguyên nổi tiếng với loại đất nào thuận lợi cho nhiều cây công nghiệp lâu năm?",
    answer: "Đất đỏ bazan",
    wrong: [
      "Đất băng vĩnh cửu",
      "Đất hoang mạc",
      "Đất podzol vùng cực",
    ],
    explanation:
      "Tây Nguyên có diện tích đáng kể đất đỏ bazan thuận lợi cho nhiều cây công nghiệp lâu năm.",
  },
];

function generateVietnamQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  function addQuestion(
    id: string,
    questionType: string,
    question: string,
    correctAnswer: string | number,
    distractors: Array<string | number>,
    explanation: string,
  ) {
    questions.push(
      createQuestion({
        id,
        topic: "vietnam-geography",
        questionType,
        difficulty: difficulty(index++),
        question,
        correctAnswer,
        distractors,
        explanation,
      }),
    );
  }

  /* =====================================================
     1. VỊ TRÍ ĐỊA LÝ
  ===================================================== */

  addQuestion(
    "geo-vn-location-region",
    "vn-location",
    "Việt Nam nằm ở khu vực nào của châu Á?",
    "Đông Nam Á",
    [
      "Đông Á",
      "Nam Á",
      "Trung Á",
    ],
    "Việt Nam nằm ở khu vực Đông Nam Á.",
  );

  addQuestion(
    "geo-vn-location-peninsula",
    "vn-location",
    "Phần đất liền Việt Nam nằm ở phía đông của bán đảo nào?",
    "Bán đảo Đông Dương",
    [
      "Bán đảo Triều Tiên",
      "Bán đảo Ả Rập",
      "Bán đảo Scandinavia",
    ],
    "Việt Nam nằm ở phía đông bán đảo Đông Dương.",
  );

  /* =====================================================
     2. BIÊN GIỚI
  ===================================================== */

  addQuestion(
    "geo-vn-border-north",
    "vn-border",
    "Quốc gia nào tiếp giáp Việt Nam ở phía Bắc?",
    "Trung Quốc",
    [
      "Thái Lan",
      "Myanmar",
      "Malaysia",
    ],
    "Phía Bắc Việt Nam tiếp giáp Trung Quốc.",
  );

  addQuestion(
    "geo-vn-border-west",
    "vn-border",
    "Hai quốc gia nào có biên giới đất liền với Việt Nam ở phía Tây?",
    "Lào và Campuchia",
    [
      "Thái Lan và Myanmar",
      "Trung Quốc và Thái Lan",
      "Malaysia và Campuchia",
    ],
    "Phía Tây Việt Nam tiếp giáp Lào và Campuchia.",
  );

  /* =====================================================
     3. BIỂN
  ===================================================== */

  addQuestion(
    "geo-vn-sea-east",
    "vn-sea",
    "Phần lớn bờ biển Việt Nam hướng ra vùng biển nào?",
    "Biển Đông",
    [
      "Biển Đỏ",
      "Biển Đen",
      "Địa Trung Hải",
    ],
    "Bờ biển Việt Nam chủ yếu hướng ra Biển Đông.",
  );

  addQuestion(
    "geo-vn-gulf-tonkin",
    "vn-sea",
    "Vịnh Bắc Bộ nằm ở khu vực nào của Việt Nam?",
    "Phía Đông Bắc",
    [
      "Tây Nguyên",
      "Tây Nam Bộ",
      "Phía Tây Bắc",
    ],
    "Vịnh Bắc Bộ nằm ở phía đông bắc Việt Nam.",
  );

  /* =====================================================
     4. HÌNH DẠNG LÃNH THỔ
  ===================================================== */

  addQuestion(
    "geo-vn-shape",
    "vn-territory",
    "Phần đất liền Việt Nam thường được mô tả có hình dạng giống chữ nào?",
    "Chữ S",
    [
      "Chữ O",
      "Chữ X",
      "Chữ T",
    ],
    "Lãnh thổ đất liền Việt Nam kéo dài theo chiều Bắc - Nam và thường được mô tả có dạng chữ S.",
  );

  addQuestion(
    "geo-vn-territory-direction",
    "vn-territory",
    "Lãnh thổ Việt Nam kéo dài chủ yếu theo hướng nào?",
    "Bắc - Nam",
    [
      "Đông - Tây",
      "Đông Bắc - Tây Nam duy nhất",
      "Theo đường xích đạo",
    ],
    "Lãnh thổ Việt Nam kéo dài rõ rệt theo chiều Bắc - Nam.",
  );

  /* =====================================================
     5. ĐỊA HÌNH
  ===================================================== */

  addQuestion(
    "geo-vn-terrain-main",
    "vn-terrain",
    "Dạng địa hình chiếm phần lớn diện tích đất liền Việt Nam là gì?",
    "Đồi núi",
    [
      "Đồng bằng",
      "Sa mạc",
      "Băng nguyên",
    ],
    "Đồi núi chiếm phần lớn diện tích lãnh thổ đất liền Việt Nam.",
  );

  addQuestion(
    "geo-vn-terrain-low-mountains",
    "vn-terrain",
    "Địa hình đồi núi Việt Nam chủ yếu thuộc loại nào?",
    "Đồi núi thấp",
    [
      "Núi rất cao",
      "Cao nguyên băng",
      "Hoang mạc đá",
    ],
    "Địa hình Việt Nam phần lớn là đồi núi thấp.",
  );

  /* =====================================================
     6. ĐỒNG BẰNG
  ===================================================== */

  addQuestion(
    "geo-vn-delta-red-river",
    "vn-delta",
    "Đồng bằng sông Hồng nằm chủ yếu ở khu vực nào?",
    "Miền Bắc",
    [
      "Tây Nguyên",
      "Nam Bộ",
      "Nam Trung Bộ",
    ],
    "Đồng bằng sông Hồng nằm ở miền Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-delta-mekong",
    "vn-delta",
    "Đồng bằng có diện tích lớn nhất Việt Nam là đồng bằng nào?",
    "Đồng bằng sông Cửu Long",
    [
      "Đồng bằng sông Hồng",
      "Đồng bằng Thanh Hóa",
      "Đồng bằng ven biển miền Trung",
    ],
    "Đồng bằng sông Cửu Long là đồng bằng lớn nhất Việt Nam.",
  );

  /* =====================================================
     7. SÔNG NGÒI
  ===================================================== */

  addQuestion(
    "geo-vn-river-red",
    "vn-rivers",
    "Con sông gắn liền với đồng bằng lớn ở miền Bắc Việt Nam là sông nào?",
    "Sông Hồng",
    [
      "Sông Tiền",
      "Sông Hậu",
      "Sông Đồng Nai",
    ],
    "Sông Hồng là hệ thống sông quan trọng tạo nên đồng bằng sông Hồng.",
  );

  addQuestion(
    "geo-vn-river-mekong",
    "vn-rivers",
    "Sông Mê Công khi vào Việt Nam tạo nên hệ thống sông quan trọng của vùng nào?",
    "Đồng bằng sông Cửu Long",
    [
      "Đồng bằng sông Hồng",
      "Đông Bắc",
      "Tây Bắc",
    ],
    "Hệ thống sông Mê Công có vai trò đặc biệt quan trọng đối với đồng bằng sông Cửu Long.",
  );

  /* =====================================================
     8. KHÍ HẬU
  ===================================================== */

  addQuestion(
    "geo-vn-climate-type",
    "vn-climate",
    "Khí hậu Việt Nam nhìn chung mang tính chất nào?",
    "Nhiệt đới ẩm gió mùa",
    [
      "Ôn đới hải dương",
      "Hàn đới",
      "Hoang mạc",
    ],
    "Khí hậu Việt Nam mang tính chất nhiệt đới ẩm gió mùa.",
  );

  addQuestion(
    "geo-vn-climate-monsoon",
    "vn-climate",
    "Yếu tố nào có ảnh hưởng rõ rệt đến sự phân mùa của khí hậu Việt Nam?",
    "Gió mùa",
    [
      "Băng hà",
      "Dòng dung nham",
      "Cát sa mạc",
    ],
    "Hoạt động của gió mùa có ảnh hưởng lớn đến khí hậu Việt Nam.",
  );

  /* =====================================================
     9. MIỀN BẮC - MIỀN NAM
  ===================================================== */

  addQuestion(
    "geo-vn-climate-north",
    "vn-regional-climate",
    "So với miền Nam, miền Bắc Việt Nam có đặc điểm nhiệt độ mùa đông nào nổi bật hơn?",
    "Mùa đông lạnh hơn",
    [
      "Mùa đông nóng hơn rất nhiều",
      "Không có thay đổi nhiệt độ",
      "Luôn dưới 0°C",
    ],
    "Miền Bắc chịu ảnh hưởng rõ hơn của gió mùa Đông Bắc nên có mùa đông lạnh hơn miền Nam.",
  );

  addQuestion(
    "geo-vn-climate-south",
    "vn-regional-climate",
    "Khí hậu miền Nam Việt Nam thường thể hiện rõ hai mùa nào?",
    "Mùa mưa và mùa khô",
    [
      "Mùa tuyết và mùa băng",
      "Bốn mùa lạnh như nhau",
      "Mùa đông và mùa tuyết",
    ],
    "Miền Nam có sự phân hóa khá rõ giữa mùa mưa và mùa khô.",
  );

  /* =====================================================
     10. DÃY NÚI
  ===================================================== */

  addQuestion(
    "geo-vn-truong-son",
    "vn-mountains",
    "Dãy Trường Sơn kéo dài chủ yếu ở phần nào của lãnh thổ Việt Nam?",
    "Phía Tây",
    [
      "Giữa Biển Đông",
      "Phía Đông ngoài khơi",
      "Đồng bằng sông Hồng",
    ],
    "Hệ thống Trường Sơn kéo dài dọc phần phía Tây của Việt Nam.",
  );

  addQuestion(
    "geo-vn-hoang-lien-son",
    "vn-mountains",
    "Dãy Hoàng Liên Sơn nằm ở vùng nào của Việt Nam?",
    "Tây Bắc",
    [
      "Đồng bằng sông Cửu Long",
      "Đông Nam Bộ",
      "Duyên hải Nam Trung Bộ",
    ],
    "Hoàng Liên Sơn là dãy núi lớn ở vùng Tây Bắc Việt Nam.",
  );

  /* =====================================================
     11. ĐỈNH NÚI
  ===================================================== */

  addQuestion(
    "geo-vn-fansipan",
    "vn-mountain-peak",
    "Đỉnh núi cao nhất Việt Nam là đỉnh nào?",
    "Fansipan",
    [
      "Bà Đen",
      "Langbiang",
      "Ngọc Linh",
    ],
    "Fansipan là đỉnh núi cao nhất Việt Nam.",
  );

  addQuestion(
    "geo-vn-fansipan-range",
    "vn-mountain-peak",
    "Đỉnh Fansipan thuộc dãy núi nào?",
    "Hoàng Liên Sơn",
    [
      "Trường Sơn Nam",
      "Tam Đảo",
      "Bạch Mã",
    ],
    "Fansipan thuộc dãy Hoàng Liên Sơn.",
  );

  /* =====================================================
     12. TÂY NGUYÊN
  ===================================================== */

  addQuestion(
    "geo-vn-highlands-soil",
    "vn-highlands",
    "Loại đất nổi tiếng ở Tây Nguyên, thích hợp với nhiều cây công nghiệp lâu năm là gì?",
    "Đất đỏ bazan",
    [
      "Đất băng giá",
      "Đất hoang mạc",
      "Đất phù sa biển sâu",
    ],
    "Tây Nguyên có nhiều đất đỏ bazan thuận lợi cho cây công nghiệp lâu năm.",
  );

  addQuestion(
    "geo-vn-highlands-coffee",
    "vn-highlands",
    "Loại cây công nghiệp nào được trồng rất phổ biến ở Tây Nguyên?",
    "Cà phê",
    [
      "Lúa mì ôn đới",
      "Củ cải đường vùng lạnh",
      "Rêu địa cực",
    ],
    "Tây Nguyên là vùng sản xuất cà phê quan trọng của Việt Nam.",
  );

  /* =====================================================
     13. NÔNG NGHIỆP
  ===================================================== */

  addQuestion(
    "geo-vn-agriculture-rice",
    "vn-agriculture",
    "Hai vùng sản xuất lúa quan trọng nhất của Việt Nam gắn với hai đồng bằng nào?",
    "Sông Hồng và sông Cửu Long",
    [
      "Tây Bắc và Tây Nguyên",
      "Đông Bắc và Tây Nguyên",
      "Trường Sơn và Hoàng Liên Sơn",
    ],
    "Đồng bằng sông Hồng và đồng bằng sông Cửu Long là hai vùng sản xuất lúa quan trọng.",
  );

  addQuestion(
    "geo-vn-agriculture-mekong",
    "vn-agriculture",
    "Vùng nào có vai trò đặc biệt lớn trong sản xuất lúa và thủy sản của Việt Nam?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Đồng bằng sông Cửu Long có thế mạnh lớn về lúa gạo và thủy sản.",
  );

  /* =====================================================
     14. KHOÁNG SẢN
  ===================================================== */

  addQuestion(
    "geo-vn-coal",
    "vn-minerals",
    "Quảng Ninh nổi tiếng với loại khoáng sản nào?",
    "Than đá",
    [
      "Dầu ô liu",
      "Kim cương",
      "Muối kali",
    ],
    "Quảng Ninh là vùng khai thác than quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-oil",
    "vn-minerals",
    "Dầu khí của Việt Nam được khai thác đáng kể ở khu vực nào?",
    "Thềm lục địa phía Nam",
    [
      "Đỉnh Fansipan",
      "Đồng bằng sông Hồng duy nhất",
      "Biên giới Việt - Lào",
    ],
    "Nhiều mỏ dầu khí của Việt Nam nằm trên thềm lục địa phía Nam.",
  );

  /* =====================================================
     15. DÂN CƯ
  ===================================================== */

  addQuestion(
    "geo-vn-population-density",
    "vn-population",
    "Dân cư Việt Nam thường tập trung đông hơn ở dạng địa hình nào?",
    "Đồng bằng và đô thị",
    [
      "Đỉnh núi rất cao",
      "Rừng núi hiểm trở",
      "Các đảo không người",
    ],
    "Các đồng bằng và khu vực đô thị có mật độ dân cư cao hơn nhiều vùng núi.",
  );

  addQuestion(
    "geo-vn-population-rural",
    "vn-population",
    "Điều kiện nào thường góp phần làm các đồng bằng Việt Nam tập trung đông dân?",
    "Thuận lợi cho sản xuất và giao thông",
    [
      "Có băng vĩnh cửu",
      "Thiếu hoàn toàn nguồn nước",
      "Địa hình cực kỳ hiểm trở",
    ],
    "Đồng bằng có nhiều điều kiện thuận lợi cho cư trú, sản xuất và giao thông.",
  );

  /* =====================================================
     16. ĐÔ THỊ
  ===================================================== */

  addQuestion(
    "geo-vn-capital",
    "vn-cities",
    "Thủ đô của Việt Nam là thành phố nào?",
    "Hà Nội",
    [
      "Đà Nẵng",
      "Hải Phòng",
      "Huế",
    ],
    "Hà Nội là thủ đô của Việt Nam.",
  );

  addQuestion(
    "geo-vn-largest-southern-city",
    "vn-cities",
    "Thành phố Hồ Chí Minh nằm ở khu vực nào của Việt Nam?",
    "Phía Nam",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Cực Bắc",
    ],
    "Thành phố Hồ Chí Minh nằm ở phía Nam Việt Nam.",
  );

  /* =====================================================
     17. GIAO THÔNG
  ===================================================== */

  addQuestion(
    "geo-vn-transport-north-south",
    "vn-transport",
    "Tuyến giao thông Bắc - Nam có vai trò chính nào?",
    "Kết nối các vùng dọc chiều dài đất nước",
    [
      "Chỉ kết nối các đảo",
      "Chỉ phục vụ Tây Nguyên",
      "Chỉ nối Việt Nam với châu Âu",
    ],
    "Các tuyến Bắc - Nam có vai trò quan trọng trong liên kết các vùng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-transport-seaport",
    "vn-transport",
    "Lợi thế đường bờ biển dài tạo điều kiện phát triển mạnh loại hình giao thông nào?",
    "Đường biển",
    [
      "Đường sắt ngầm xuyên cực",
      "Giao thông bằng xe trượt tuyết",
      "Đường bộ trên băng",
    ],
    "Bờ biển dài tạo điều kiện phát triển hệ thống cảng và vận tải biển.",
  );

  /* =====================================================
     18. DU LỊCH
  ===================================================== */

  addQuestion(
    "geo-vn-tourism-halong",
    "vn-tourism",
    "Vịnh Hạ Long thuộc tỉnh nào?",
    "Quảng Ninh",
    [
      "Lâm Đồng",
      "An Giang",
      "Đắk Lắk",
    ],
    "Vịnh Hạ Long nằm ở tỉnh Quảng Ninh.",
  );

  addQuestion(
    "geo-vn-tourism-phongnha",
    "vn-tourism",
    "Phong Nha - Kẻ Bàng nổi tiếng với dạng cảnh quan nào?",
    "Hang động và núi đá vôi",
    [
      "Sa mạc cát rộng lớn",
      "Sông băng",
      "Đồng rêu Bắc Cực",
    ],
    "Phong Nha - Kẻ Bàng nổi tiếng với hệ thống karst và hang động.",
  );

  /* =====================================================
     19. THIÊN TAI
  ===================================================== */

  addQuestion(
    "geo-vn-disaster-storm",
    "vn-natural-hazards",
    "Khu vực ven biển Việt Nam thường chịu ảnh hưởng của loại thiên tai khí tượng nào?",
    "Bão",
    [
      "Bão tuyết Bắc Cực",
      "Núi lửa phun hàng ngày",
      "Băng trôi",
    ],
    "Do nằm gần Biển Đông, nhiều khu vực Việt Nam chịu ảnh hưởng của bão và áp thấp nhiệt đới.",
  );

  addQuestion(
    "geo-vn-disaster-flood",
    "vn-natural-hazards",
    "Mưa lớn kéo dài ở vùng núi có thể làm tăng nguy cơ thiên tai nào?",
    "Lũ quét và sạt lở đất",
    [
      "Bão cát sa mạc",
      "Băng vĩnh cửu",
      "Sóng thần trên núi",
    ],
    "Mưa lớn trên địa hình dốc làm tăng nguy cơ lũ quét và sạt lở.",
  );

  /* =====================================================
     20. BIỂN ĐẢO
  ===================================================== */

  addQuestion(
    "geo-vn-islands-phuquoc",
    "vn-islands",
    "Đảo Phú Quốc nằm trong vùng biển phía nào của Việt Nam?",
    "Phía Tây Nam",
    [
      "Phía Tây Bắc",
      "Phía Bắc trên đất liền",
      "Giữa đồng bằng sông Hồng",
    ],
    "Phú Quốc nằm trong vịnh Thái Lan, ở phía Tây Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-islands-role",
    "vn-islands",
    "Biển và đảo có ý nghĩa kinh tế quan trọng nào đối với Việt Nam?",
    "Phát triển thủy sản, giao thông và du lịch",
    [
      "Chỉ dùng để trồng lúa",
      "Không có giá trị kinh tế",
      "Chỉ dùng cho đường sắt",
    ],
    "Biển tạo điều kiện phát triển nhiều ngành như thủy sản, vận tải biển và du lịch.",
  );


  /* =====================================================
     21. CÁC VÙNG ĐỊA LÝ VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-region-northeast",
    "vn-regions",
    "Vùng Đông Bắc Việt Nam nằm chủ yếu ở phía nào của sông Hồng?",
    "Phía đông",
    [
      "Phía tây",
      "Phía nam",
      "Phía tây nam",
    ],
    "Vùng Đông Bắc nằm chủ yếu ở phía đông thung lũng sông Hồng.",
  );

  addQuestion(
    "geo-vn-region-northwest",
    "vn-regions",
    "Vùng Tây Bắc nổi bật với đặc điểm địa hình nào?",
    "Núi cao và địa hình bị chia cắt mạnh",
    [
      "Đồng bằng rộng lớn",
      "Địa hình chủ yếu là đầm lầy",
      "Hoang mạc rộng lớn",
    ],
    "Tây Bắc là khu vực có địa hình núi cao và bị chia cắt mạnh.",
  );

  addQuestion(
    "geo-vn-region-red-river-delta",
    "vn-regions",
    "Trung tâm kinh tế và đô thị lớn nhất của Đồng bằng sông Hồng là thành phố nào?",
    "Hà Nội",
    [
      "Đà Lạt",
      "Cần Thơ",
      "Buôn Ma Thuột",
    ],
    "Hà Nội là trung tâm kinh tế, chính trị và đô thị lớn của Đồng bằng sông Hồng.",
  );

  addQuestion(
    "geo-vn-region-north-central",
    "vn-regions",
    "Bắc Trung Bộ có đặc điểm lãnh thổ nổi bật nào?",
    "Hẹp ngang và kéo dài theo hướng Bắc - Nam",
    [
      "Rất rộng theo hướng Đông - Tây",
      "Hoàn toàn là đồng bằng",
      "Không tiếp giáp biển",
    ],
    "Bắc Trung Bộ có lãnh thổ kéo dài và tương đối hẹp theo chiều Đông - Tây.",
  );

  addQuestion(
    "geo-vn-region-south-central-coast",
    "vn-regions",
    "Duyên hải Nam Trung Bộ có thế mạnh tự nhiên nổi bật để phát triển ngành nào?",
    "Kinh tế biển",
    [
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
      "Nông nghiệp ôn đới lạnh",
    ],
    "Duyên hải Nam Trung Bộ có bờ biển dài, nhiều vũng vịnh và điều kiện thuận lợi phát triển kinh tế biển.",
  );

  addQuestion(
    "geo-vn-region-central-highlands",
    "vn-regions",
    "Tây Nguyên có đặc điểm địa hình nổi bật nào?",
    "Nhiều cao nguyên bazan",
    [
      "Chủ yếu là đồng bằng phù sa",
      "Chủ yếu là đảo san hô",
      "Chủ yếu là vùng đất thấp ven biển",
    ],
    "Tây Nguyên nổi bật với các cao nguyên bazan xếp tầng.",
  );

  addQuestion(
    "geo-vn-region-southeast",
    "vn-regions",
    "Đông Nam Bộ có trung tâm kinh tế lớn nhất là thành phố nào?",
    "Thành phố Hồ Chí Minh",
    [
      "Hà Giang",
      "Huế",
      "Lào Cai",
    ],
    "Thành phố Hồ Chí Minh là trung tâm kinh tế lớn nhất của Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-region-mekong",
    "vn-regions",
    "Đồng bằng sông Cửu Long nằm ở phần nào của lãnh thổ Việt Nam?",
    "Phía Nam",
    [
      "Cực Bắc",
      "Tây Bắc",
      "Đông Bắc",
    ],
    "Đồng bằng sông Cửu Long nằm ở cực nam của Việt Nam.",
  );

  addQuestion(
    "geo-vn-region-mekong-center",
    "vn-regions",
    "Thành phố nào là một trung tâm lớn của Đồng bằng sông Cửu Long?",
    "Cần Thơ",
    [
      "Hạ Long",
      "Thái Nguyên",
      "Việt Trì",
    ],
    "Cần Thơ là một trong những trung tâm kinh tế, văn hóa và đô thị lớn nhất của Đồng bằng sông Cửu Long.",
  );

  addQuestion(
    "geo-vn-region-highlands-no-sea",
    "vn-regions",
    "Vùng nào sau đây của Việt Nam không giáp biển?",
    "Tây Nguyên",
    [
      "Bắc Trung Bộ",
      "Duyên hải Nam Trung Bộ",
      "Đồng bằng sông Cửu Long",
    ],
    "Tây Nguyên nằm trong nội địa và không tiếp giáp biển.",
  );

  /* =====================================================
     22. TỈNH - THÀNH PHỐ
  ===================================================== */

  addQuestion(
    "geo-vn-province-halong",
    "vn-provinces",
    "Thành phố Hạ Long thuộc tỉnh nào?",
    "Quảng Ninh",
    [
      "Hải Dương",
      "Thanh Hóa",
      "Lào Cai",
    ],
    "Hạ Long là thành phố thuộc tỉnh Quảng Ninh.",
  );

  addQuestion(
    "geo-vn-province-dalat",
    "vn-provinces",
    "Thành phố Đà Lạt thuộc tỉnh nào?",
    "Lâm Đồng",
    [
      "Đắk Lắk",
      "Khánh Hòa",
      "Gia Lai",
    ],
    "Đà Lạt là thành phố thuộc tỉnh Lâm Đồng.",
  );

  addQuestion(
    "geo-vn-province-buon-ma-thuot",
    "vn-provinces",
    "Thành phố Buôn Ma Thuột thuộc tỉnh nào?",
    "Đắk Lắk",
    [
      "Lâm Đồng",
      "Quảng Nam",
      "Bình Thuận",
    ],
    "Buôn Ma Thuột là thành phố thuộc tỉnh Đắk Lắk.",
  );

  addQuestion(
    "geo-vn-province-nha-trang",
    "vn-provinces",
    "Thành phố Nha Trang thuộc tỉnh nào?",
    "Khánh Hòa",
    [
      "Quảng Ngãi",
      "Bình Định",
      "Ninh Thuận",
    ],
    "Nha Trang là thành phố thuộc tỉnh Khánh Hòa.",
  );

  addQuestion(
    "geo-vn-province-vung-tau",
    "vn-provinces",
    "Thành phố Vũng Tàu nằm ở khu vực nào của Việt Nam?",
    "Đông Nam Bộ",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Vũng Tàu nằm ở khu vực Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-province-hue",
    "vn-provinces",
    "Thành phố Huế nằm ở khu vực nào của Việt Nam?",
    "Miền Trung",
    [
      "Tây Bắc",
      "Tây Nam Bộ",
      "Đông Bắc",
    ],
    "Huế nằm ở miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-province-ha-giang",
    "vn-provinces",
    "Hà Giang nằm ở khu vực nào của Việt Nam?",
    "Cực Bắc",
    [
      "Cực Nam",
      "Tây Nam Bộ",
      "Nam Trung Bộ",
    ],
    "Hà Giang nằm ở vùng cực Bắc của Việt Nam.",
  );

  addQuestion(
    "geo-vn-province-ca-mau",
    "vn-provinces",
    "Cà Mau nằm ở khu vực nào của Việt Nam?",
    "Cực Nam",
    [
      "Cực Bắc",
      "Tây Bắc",
      "Đông Bắc",
    ],
    "Cà Mau nằm ở vùng cực Nam của Việt Nam.",
  );

  addQuestion(
    "geo-vn-province-lao-cai",
    "vn-provinces",
    "Tỉnh Lào Cai thuộc vùng nào của Việt Nam?",
    "Tây Bắc",
    [
      "Đông Nam Bộ",
      "Tây Nam Bộ",
      "Nam Trung Bộ",
    ],
    "Lào Cai thuộc khu vực Tây Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-province-quang-ninh",
    "vn-provinces",
    "Quảng Ninh nằm ở vùng nào của Việt Nam?",
    "Đông Bắc",
    [
      "Tây Nguyên",
      "Đông Nam Bộ",
      "Tây Nam Bộ",
    ],
    "Quảng Ninh thuộc khu vực Đông Bắc Việt Nam.",
  );

  /* =====================================================
     23. SÔNG NGÒI VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-river-da",
    "vn-rivers-advanced",
    "Sông Đà là phụ lưu lớn của hệ thống sông nào?",
    "Sông Hồng",
    [
      "Sông Đồng Nai",
      "Sông Thu Bồn",
      "Sông Cả",
    ],
    "Sông Đà là một phụ lưu lớn và quan trọng của hệ thống sông Hồng.",
  );

  addQuestion(
    "geo-vn-river-lo",
    "vn-rivers-advanced",
    "Sông Lô thuộc hệ thống sông lớn nào ở miền Bắc?",
    "Hệ thống sông Hồng",
    [
      "Hệ thống sông Đồng Nai",
      "Hệ thống sông Mã",
      "Hệ thống sông Cửu Long",
    ],
    "Sông Lô là một bộ phận của hệ thống sông Hồng.",
  );

  addQuestion(
    "geo-vn-river-ma",
    "vn-rivers-advanced",
    "Sông Mã chảy qua khu vực nào của Việt Nam?",
    "Bắc Trung Bộ",
    [
      "Đông Nam Bộ",
      "Cực Nam",
      "Tây Nam Bộ",
    ],
    "Sông Mã chảy qua khu vực Tây Bắc và Bắc Trung Bộ, trong đó có Thanh Hóa.",
  );

  addQuestion(
    "geo-vn-river-ca",
    "vn-rivers-advanced",
    "Sông Cả còn được gọi phổ biến bằng tên nào?",
    "Sông Lam",
    [
      "Sông Tiền",
      "Sông Hậu",
      "Sông Bé",
    ],
    "Sông Cả thường được gọi là sông Lam ở khu vực Nghệ An.",
  );

  addQuestion(
    "geo-vn-river-thu-bon",
    "vn-rivers-advanced",
    "Sông Thu Bồn gắn liền với tỉnh nào ở miền Trung?",
    "Quảng Nam",
    [
      "Hà Giang",
      "Cà Mau",
      "Điện Biên",
    ],
    "Sông Thu Bồn là một hệ thống sông quan trọng của tỉnh Quảng Nam.",
  );

  addQuestion(
    "geo-vn-river-dong-nai",
    "vn-rivers-advanced",
    "Hệ thống sông Đồng Nai có vai trò đặc biệt quan trọng đối với khu vực nào?",
    "Đông Nam Bộ",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Đồng bằng sông Hồng",
    ],
    "Hệ thống sông Đồng Nai cung cấp nguồn nước quan trọng cho Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-river-tien",
    "vn-rivers-advanced",
    "Sông Tiền thuộc hệ thống sông nào?",
    "Sông Mê Công",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Thái Bình",
    ],
    "Sông Tiền là một nhánh lớn của hệ thống sông Mê Công tại Việt Nam.",
  );

  addQuestion(
    "geo-vn-river-hau",
    "vn-rivers-advanced",
    "Sông Hậu chảy qua vùng đồng bằng nào?",
    "Đồng bằng sông Cửu Long",
    [
      "Đồng bằng sông Hồng",
      "Tây Nguyên",
      "Đông Bắc",
    ],
    "Sông Hậu là một trong các nhánh lớn của sông Mê Công tại Đồng bằng sông Cửu Long.",
  );

  addQuestion(
    "geo-vn-river-season",
    "vn-rivers-advanced",
    "Chế độ nước của nhiều sông ở Việt Nam thay đổi rõ rệt chủ yếu theo yếu tố nào?",
    "Mùa mưa và mùa khô",
    [
      "Chu kỳ ngày và đêm",
      "Hoạt động núi lửa",
      "Băng tan vùng cực",
    ],
    "Lượng mưa theo mùa làm chế độ dòng chảy của nhiều sông Việt Nam thay đổi rõ rệt.",
  );

  addQuestion(
    "geo-vn-river-hydropower",
    "vn-rivers-advanced",
    "Các sông ở vùng núi Việt Nam có tiềm năng lớn để phát triển loại năng lượng nào?",
    "Thủy điện",
    [
      "Điện hạt nhân",
      "Điện thủy triều trên núi",
      "Năng lượng địa cực",
    ],
    "Địa hình dốc và nguồn nước khá dồi dào tạo tiềm năng thủy điện lớn cho nhiều sông miền núi.",
  );

  /* =====================================================
     24. NÚI - CAO NGUYÊN - ĐÈO
  ===================================================== */

  addQuestion(
    "geo-vn-mountain-fansipan-location",
    "vn-relief",
    "Đỉnh Fansipan nằm ở khu vực nào của Việt Nam?",
    "Tây Bắc",
    [
      "Đông Nam Bộ",
      "Tây Nam Bộ",
      "Đồng bằng sông Cửu Long",
    ],
    "Fansipan thuộc dãy Hoàng Liên Sơn ở vùng Tây Bắc.",
  );

  addQuestion(
    "geo-vn-mountain-ngoc-linh",
    "vn-relief",
    "Đỉnh Ngọc Linh thuộc khu vực núi nào?",
    "Trường Sơn Nam",
    [
      "Đồng bằng sông Hồng",
      "Đông Bắc",
      "Đồng bằng sông Cửu Long",
    ],
    "Ngọc Linh là khối núi cao thuộc khu vực Trường Sơn Nam.",
  );

  addQuestion(
    "geo-vn-plateau-da-lat",
    "vn-relief",
    "Cao nguyên Đà Lạt thuộc vùng nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Đông Bắc",
      "Tây Nam Bộ",
    ],
    "Cao nguyên Đà Lạt thuộc hệ thống các cao nguyên của Tây Nguyên.",
  );

  addQuestion(
    "geo-vn-plateau-pleiku",
    "vn-relief",
    "Cao nguyên Pleiku nằm chủ yếu ở tỉnh nào?",
    "Gia Lai",
    [
      "Quảng Ninh",
      "Nam Định",
      "Cà Mau",
    ],
    "Cao nguyên Pleiku nằm chủ yếu trên địa bàn tỉnh Gia Lai.",
  );

  addQuestion(
    "geo-vn-plateau-buon-ma-thuot",
    "vn-relief",
    "Cao nguyên Buôn Ma Thuột nổi tiếng với loại cây trồng nào?",
    "Cà phê",
    [
      "Lúa mì",
      "Ô liu",
      "Chà là",
    ],
    "Điều kiện đất bazan và khí hậu giúp khu vực Buôn Ma Thuột phát triển mạnh cây cà phê.",
  );

  addQuestion(
    "geo-vn-pass-hai-van",
    "vn-relief",
    "Đèo Hải Vân nằm giữa Huế và thành phố nào?",
    "Đà Nẵng",
    [
      "Hà Nội",
      "Cần Thơ",
      "Hải Phòng",
    ],
    "Đèo Hải Vân nằm trên tuyến giao thông giữa Huế và Đà Nẵng.",
  );

  addQuestion(
    "geo-vn-pass-ma-pi-leng",
    "vn-relief",
    "Đèo Mã Pí Lèng nổi tiếng thuộc tỉnh nào?",
    "Hà Giang",
    [
      "Bến Tre",
      "Đồng Tháp",
      "Bạc Liêu",
    ],
    "Mã Pí Lèng là một đèo nổi tiếng tại Hà Giang.",
  );

  addQuestion(
    "geo-vn-karst",
    "vn-relief",
    "Địa hình karst ở Việt Nam phát triển mạnh trên loại đá nào?",
    "Đá vôi",
    [
      "Than đá",
      "Đá muối",
      "Đá thiên thạch",
    ],
    "Địa hình karst hình thành phổ biến do quá trình hòa tan đá vôi.",
  );

  addQuestion(
    "geo-vn-terrain-slope",
    "vn-relief",
    "Địa hình Việt Nam nhìn chung thấp dần theo hướng nào?",
    "Tây Bắc xuống Đông Nam",
    [
      "Đông Nam lên Tây Bắc",
      "Nam lên Bắc hoàn toàn",
      "Từ biển lên núi",
    ],
    "Địa hình Việt Nam nhìn chung có xu hướng thấp dần từ Tây Bắc xuống Đông Nam.",
  );

  addQuestion(
    "geo-vn-mountain-direction",
    "vn-relief",
    "Hướng núi nổi bật của vùng Tây Bắc Việt Nam là hướng nào?",
    "Tây Bắc - Đông Nam",
    [
      "Đông - Tây hoàn toàn",
      "Bắc - Nam hoàn toàn",
      "Theo đường xích đạo",
    ],
    "Các dãy núi lớn ở Tây Bắc có hướng chủ yếu là Tây Bắc - Đông Nam.",
  );

  /* =====================================================
     25. BIỂN - ĐẢO - VỊNH
  ===================================================== */

  addQuestion(
    "geo-vn-sea-coast-length",
    "vn-sea-islands",
    "Đường bờ biển Việt Nam kéo dài từ khu vực Móng Cái đến khu vực nào?",
    "Hà Tiên",
    [
      "Điện Biên",
      "Lào Cai",
      "Kon Tum",
    ],
    "Đường bờ biển Việt Nam thường được mô tả kéo dài từ Móng Cái ở phía Bắc đến Hà Tiên ở phía Tây Nam.",
  );

  addQuestion(
    "geo-vn-island-phu-quoc-province",
    "vn-sea-islands",
    "Đảo Phú Quốc hiện thuộc tỉnh, thành phố nào?",
    "An Giang",
    [
      "Cà Mau",
      "Bạc Liêu",
      "Sóc Trăng",
    ],
    "Phú Quốc thuộc tỉnh An Giang.",
  );

  addQuestion(
    "geo-vn-island-cat-ba",
    "vn-sea-islands",
    "Quần đảo Cát Bà nằm ở khu vực thành phố nào?",
    "Hải Phòng",
    [
      "Đà Lạt",
      "Cần Thơ",
      "Buôn Ma Thuột",
    ],
    "Quần đảo Cát Bà thuộc thành phố Hải Phòng.",
  );

  addQuestion(
    "geo-vn-island-con-dao",
    "vn-sea-islands",
    "Côn Đảo nằm ở vùng biển nào của Việt Nam?",
    "Phía Nam",
    [
      "Vùng núi Tây Bắc",
      "Vùng núi Đông Bắc",
      "Giữa Tây Nguyên",
    ],
    "Côn Đảo là quần đảo nằm ngoài khơi phía Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-bay-cam-ranh",
    "vn-sea-islands",
    "Vịnh Cam Ranh nằm ở khu vực nào?",
    "Nam Trung Bộ",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Vịnh Cam Ranh nằm ở khu vực Nam Trung Bộ.",
  );

  addQuestion(
    "geo-vn-bay-halong-landscape",
    "vn-sea-islands",
    "Đặc điểm cảnh quan nổi bật của Vịnh Hạ Long là gì?",
    "Nhiều đảo đá vôi",
    [
      "Nhiều sông băng",
      "Hoang mạc cát",
      "Núi lửa đang hoạt động",
    ],
    "Vịnh Hạ Long nổi tiếng với hàng nghìn đảo và đảo đá vôi.",
  );

  addQuestion(
    "geo-vn-sea-economic-zone",
    "vn-sea-islands",
    "Vùng biển Việt Nam có vai trò quan trọng đối với hoạt động kinh tế nào?",
    "Đánh bắt và nuôi trồng thủy sản",
    [
      "Chăn nuôi tuần lộc",
      "Khai thác băng",
      "Trồng lúa trên biển",
    ],
    "Biển Việt Nam cung cấp điều kiện thuận lợi cho khai thác và nuôi trồng thủy sản.",
  );

  addQuestion(
    "geo-vn-sea-port",
    "vn-sea-islands",
    "Nhiều vũng, vịnh ven biển Việt Nam tạo điều kiện thuận lợi nhất cho việc xây dựng gì?",
    "Cảng biển",
    [
      "Sân bay trên núi",
      "Đường sắt trên băng",
      "Trang trại sa mạc",
    ],
    "Các vũng và vịnh kín gió có thể tạo điều kiện thuận lợi cho xây dựng cảng biển.",
  );

  addQuestion(
    "geo-vn-sea-tourism",
    "vn-sea-islands",
    "Đường bờ biển dài giúp Việt Nam có thế mạnh phát triển loại hình du lịch nào?",
    "Du lịch biển đảo",
    [
      "Du lịch sông băng",
      "Du lịch Bắc Cực",
      "Du lịch hoang mạc lạnh",
    ],
    "Bãi biển, đảo và cảnh quan ven biển tạo điều kiện phát triển du lịch biển đảo.",
  );

  addQuestion(
    "geo-vn-sea-climate",
    "vn-sea-islands",
    "Biển Đông có ảnh hưởng như thế nào đến thiên nhiên Việt Nam?",
    "Tăng tính ẩm của khí hậu",
    [
      "Làm khí hậu hoàn toàn khô hạn",
      "Tạo băng vĩnh cửu",
      "Làm mất hoàn toàn lượng mưa",
    ],
    "Biển Đông cung cấp lượng ẩm lớn và có ảnh hưởng quan trọng đến khí hậu Việt Nam.",
  );

    /* =====================================================
     26. TỈNH - THÀNH PHỐ VÀ ĐỊA DANH
  ===================================================== */

  addQuestion(
    "geo-vn-city-hanoi-river",
    "vn-cities-advanced",
    "Hà Nội nằm chủ yếu bên hệ thống sông lớn nào?",
    "Sông Hồng",
    [
      "Sông Tiền",
      "Sông Hậu",
      "Sông Đồng Nai",
    ],
    "Hà Nội nằm trong khu vực Đồng bằng sông Hồng và gắn liền với sông Hồng.",
  );

  addQuestion(
    "geo-vn-city-haiphong",
    "vn-cities-advanced",
    "Hải Phòng nổi bật với vai trò kinh tế nào?",
    "Thành phố cảng",
    [
      "Trung tâm khai thác băng",
      "Thành phố giữa Tây Nguyên",
      "Trung tâm hoang mạc",
    ],
    "Hải Phòng là một thành phố cảng quan trọng ở miền Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-city-danang",
    "vn-cities-advanced",
    "Đà Nẵng nằm ở khu vực nào của Việt Nam?",
    "Miền Trung",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nam Bộ",
    ],
    "Đà Nẵng là thành phố lớn ở miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-city-cantho",
    "vn-cities-advanced",
    "Cần Thơ nằm bên dòng sông lớn nào?",
    "Sông Hậu",
    [
      "Sông Đà",
      "Sông Lô",
      "Sông Mã",
    ],
    "Cần Thơ nằm bên sông Hậu, một nhánh lớn của hệ thống sông Mê Công.",
  );

  addQuestion(
    "geo-vn-city-dalat-highland",
    "vn-cities-advanced",
    "Đà Lạt nằm trên cao nguyên nào?",
    "Cao nguyên Lâm Viên",
    [
      "Cao nguyên Mộc Châu",
      "Cao nguyên đá Đồng Văn",
      "Cao nguyên Sơn La",
    ],
    "Đà Lạt nằm trên cao nguyên Lâm Viên thuộc tỉnh Lâm Đồng.",
  );

  addQuestion(
    "geo-vn-place-sapa",
    "vn-cities-advanced",
    "Sa Pa thuộc tỉnh nào?",
    "Lào Cai",
    [
      "Cao Bằng",
      "Hà Nam",
      "Bình Phước",
    ],
    "Sa Pa là một địa danh du lịch nổi tiếng thuộc tỉnh Lào Cai.",
  );

  addQuestion(
    "geo-vn-place-mocchau",
    "vn-cities-advanced",
    "Cao nguyên Mộc Châu nằm ở tỉnh nào?",
    "Sơn La",
    [
      "Cà Mau",
      "Bến Tre",
      "Quảng Ngãi",
    ],
    "Cao nguyên Mộc Châu nằm trên địa bàn tỉnh Sơn La.",
  );

  addQuestion(
    "geo-vn-place-dongvan",
    "vn-cities-advanced",
    "Cao nguyên đá Đồng Văn thuộc tỉnh nào?",
    "Hà Giang",
    [
      "Thanh Hóa",
      "Quảng Trị",
      "Đồng Nai",
    ],
    "Cao nguyên đá Đồng Văn nằm ở tỉnh Hà Giang.",
  );

  addQuestion(
    "geo-vn-place-ban-gioc",
    "vn-cities-advanced",
    "Thác Bản Giốc nằm ở tỉnh nào?",
    "Cao Bằng",
    [
      "Ninh Bình",
      "Bình Định",
      "Đồng Tháp",
    ],
    "Thác Bản Giốc nằm ở tỉnh Cao Bằng, gần biên giới Việt Nam - Trung Quốc.",
  );

  addQuestion(
    "geo-vn-place-tam-coc",
    "vn-cities-advanced",
    "Khu vực Tam Cốc - Bích Động thuộc tỉnh nào?",
    "Ninh Bình",
    [
      "Lào Cai",
      "Đắk Lắk",
      "Bình Dương",
    ],
    "Tam Cốc - Bích Động là địa danh nổi tiếng của tỉnh Ninh Bình.",
  );

  /* =====================================================
     27. SÔNG - HỒ - THÁC NƯỚC
  ===================================================== */

  addQuestion(
    "geo-vn-water-ba-be",
    "vn-water",
    "Hồ Ba Bể nằm ở tỉnh nào?",
    "Thái Nguyên",
    [
      "An Giang",
      "Đồng Nai",
      "Quảng Trị",
    ],
    "Hồ Ba Bể nằm trên địa bàn tỉnh Thái Nguyên.",
  );

  addQuestion(
    "geo-vn-water-west-lake",
    "vn-water",
    "Hồ Tây nằm ở thành phố nào?",
    "Hà Nội",
    [
      "Đà Nẵng",
      "Cần Thơ",
      "Huế",
    ],
    "Hồ Tây là hồ lớn nằm ở Hà Nội.",
  );

  addQuestion(
    "geo-vn-water-hoan-kiem",
    "vn-water",
    "Hồ Hoàn Kiếm nằm ở trung tâm thành phố nào?",
    "Hà Nội",
    [
      "Hải Phòng",
      "Đà Lạt",
      "Nha Trang",
    ],
    "Hồ Hoàn Kiếm là địa danh nổi tiếng ở trung tâm Hà Nội.",
  );

  addQuestion(
    "geo-vn-water-trian",
    "vn-water",
    "Hồ Trị An được hình thành chủ yếu do công trình thủy điện trên sông nào?",
    "Sông Đồng Nai",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Hương",
    ],
    "Hồ Trị An là hồ chứa của công trình thủy điện Trị An trên sông Đồng Nai.",
  );

  addQuestion(
    "geo-vn-water-thacba",
    "vn-water",
    "Hồ Thác Bà được hình thành trên hệ thống sông nào?",
    "Sông Chảy",
    [
      "Sông Tiền",
      "Sông Hậu",
      "Sông Vàm Cỏ",
    ],
    "Hồ Thác Bà là hồ chứa thủy điện được hình thành trên sông Chảy.",
  );

  addQuestion(
    "geo-vn-river-huong",
    "vn-water",
    "Sông Hương gắn liền với thành phố nào?",
    "Huế",
    [
      "Hà Giang",
      "Buôn Ma Thuột",
      "Cần Thơ",
    ],
    "Sông Hương là một biểu tượng địa lý và cảnh quan nổi tiếng của Huế.",
  );

  addQuestion(
    "geo-vn-river-han",
    "vn-water",
    "Sông Hàn chảy qua trung tâm thành phố nào?",
    "Đà Nẵng",
    [
      "Hà Nội",
      "Đà Lạt",
      "Cần Thơ",
    ],
    "Sông Hàn chảy qua khu vực trung tâm thành phố Đà Nẵng.",
  );

  addQuestion(
    "geo-vn-river-saigon",
    "vn-water",
    "Sông Sài Gòn chảy qua đô thị lớn nào?",
    "Thành phố Hồ Chí Minh",
    [
      "Hà Giang",
      "Lào Cai",
      "Điện Biên",
    ],
    "Sông Sài Gòn chảy qua Thành phố Hồ Chí Minh.",
  );

  addQuestion(
    "geo-vn-river-benhai",
    "vn-water",
    "Sông Bến Hải nằm ở khu vực nào của Việt Nam?",
    "Miền Trung",
    [
      "Tây Bắc",
      "Đông Nam Bộ",
      "Tây Nam Bộ",
    ],
    "Sông Bến Hải nằm ở khu vực miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-water-mekong-channels",
    "vn-water",
    "Hai nhánh sông lớn của hệ thống Mê Công ở Việt Nam thường được biết đến là gì?",
    "Sông Tiền và sông Hậu",
    [
      "Sông Đà và sông Lô",
      "Sông Mã và sông Cả",
      "Sông Hương và sông Hàn",
    ],
    "Sông Tiền và sông Hậu là hai nhánh lớn của hệ thống Mê Công ở Việt Nam.",
  );

  /* =====================================================
     28. KHÍ HẬU VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-climate-tropical",
    "vn-climate-advanced",
    "Tính chất nhiệt đới của khí hậu Việt Nam chủ yếu liên quan đến yếu tố nào?",
    "Vị trí trong vùng nội chí tuyến",
    [
      "Nằm gần Bắc Cực",
      "Nằm hoàn toàn trong vùng ôn đới",
      "Nằm trên lục địa Nam Cực",
    ],
    "Việt Nam nằm trong vùng nội chí tuyến nên nhận được lượng bức xạ Mặt Trời tương đối lớn.",
  );

  addQuestion(
    "geo-vn-climate-humidity",
    "vn-climate-advanced",
    "Yếu tố nào góp phần làm khí hậu Việt Nam có độ ẩm tương đối cao?",
    "Ảnh hưởng của biển và lượng mưa lớn",
    [
      "Băng vĩnh cửu",
      "Hoang mạc rộng lớn",
      "Không có biển",
    ],
    "Ảnh hưởng của Biển Đông kết hợp với lượng mưa đáng kể góp phần tạo tính ẩm cho khí hậu.",
  );

  addQuestion(
    "geo-vn-climate-northeast-monsoon",
    "vn-climate-advanced",
    "Gió mùa Đông Bắc ảnh hưởng rõ rệt nhất đến khu vực nào?",
    "Miền Bắc",
    [
      "Cực Nam quanh năm",
      "Các đảo giữa Thái Bình Dương",
      "Nam Cực",
    ],
    "Gió mùa Đông Bắc có ảnh hưởng rõ rệt đến thời tiết và khí hậu miền Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-climate-north-winter",
    "vn-climate-advanced",
    "Miền Bắc Việt Nam thường có mùa đông lạnh hơn miền Nam chủ yếu do yếu tố nào?",
    "Ảnh hưởng của gió mùa Đông Bắc",
    [
      "Ảnh hưởng của dòng biển lạnh Nam Cực",
      "Nằm gần Nam Cực",
      "Có băng vĩnh cửu",
    ],
    "Gió mùa Đông Bắc đưa các khối khí lạnh xuống miền Bắc trong mùa đông.",
  );

  addQuestion(
    "geo-vn-climate-south-seasons",
    "vn-climate-advanced",
    "Ở miền Nam Việt Nam, hai mùa khí hậu thường phân biệt rõ nhất là gì?",
    "Mùa mưa và mùa khô",
    [
      "Mùa tuyết và mùa băng",
      "Mùa cực quang và mùa tối",
      "Mùa xuân lạnh và mùa đông băng giá",
    ],
    "Khí hậu miền Nam thể hiện rõ sự luân phiên giữa mùa mưa và mùa khô.",
  );

  addQuestion(
    "geo-vn-climate-central-storm",
    "vn-climate-advanced",
    "Khu vực miền Trung thường chịu ảnh hưởng đáng kể của bão từ vùng biển nào?",
    "Biển Đông",
    [
      "Biển Baltic",
      "Biển Đen",
      "Biển Caspi",
    ],
    "Nhiều cơn bão hoạt động trên Biển Đông có thể ảnh hưởng đến miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-climate-mountain-altitude",
    "vn-climate-advanced",
    "Khi độ cao địa hình tăng, nhiệt độ không khí nhìn chung thay đổi như thế nào?",
    "Giảm xuống",
    [
      "Luôn tăng mạnh",
      "Không bao giờ thay đổi",
      "Luôn bằng 0°C",
    ],
    "Nhiệt độ không khí nhìn chung giảm theo độ cao.",
  );

  addQuestion(
    "geo-vn-climate-sapa",
    "vn-climate-advanced",
    "Vì sao Sa Pa thường mát hơn nhiều khu vực đồng bằng miền Bắc?",
    "Do nằm ở độ cao lớn",
    [
      "Do nằm sát xích đạo hơn",
      "Do nằm giữa sa mạc",
      "Do không nhận ánh sáng Mặt Trời",
    ],
    "Sa Pa nằm ở vùng núi cao nên có nhiệt độ thấp hơn nhiều khu vực đồng bằng.",
  );

  addQuestion(
    "geo-vn-climate-dalat",
    "vn-climate-advanced",
    "Đà Lạt có khí hậu tương đối mát mẻ chủ yếu do yếu tố nào?",
    "Độ cao địa hình",
    [
      "Nằm ở vùng cực",
      "Có băng vĩnh cửu",
      "Không nhận được ánh sáng Mặt Trời",
    ],
    "Đà Lạt nằm trên cao nguyên có độ cao lớn nên khí hậu tương đối mát mẻ.",
  );

  addQuestion(
    "geo-vn-climate-diversity",
    "vn-climate-advanced",
    "Khí hậu Việt Nam phân hóa đa dạng theo Bắc - Nam và theo độ cao chủ yếu do đâu?",
    "Lãnh thổ kéo dài và địa hình đa dạng",
    [
      "Lãnh thổ rất nhỏ và bằng phẳng",
      "Không có núi",
      "Không chịu ảnh hưởng của biển",
    ],
    "Lãnh thổ kéo dài theo Bắc - Nam cùng địa hình đa dạng làm khí hậu Việt Nam phân hóa rõ rệt.",
  );

  /* =====================================================
     29. ĐỒNG BẰNG - ĐẤT - NÔNG NGHIỆP
  ===================================================== */

  addQuestion(
    "geo-vn-delta-red-origin",
    "vn-delta-advanced",
    "Đồng bằng sông Hồng được bồi đắp chủ yếu bởi phù sa của hệ thống sông nào?",
    "Sông Hồng và sông Thái Bình",
    [
      "Sông Tiền và sông Hậu",
      "Sông Đồng Nai và sông Bé",
      "Sông Hương và sông Thu Bồn",
    ],
    "Đồng bằng sông Hồng được hình thành và bồi đắp chủ yếu bởi hệ thống sông Hồng và sông Thái Bình.",
  );

  addQuestion(
    "geo-vn-delta-mekong-origin",
    "vn-delta-advanced",
    "Đồng bằng sông Cửu Long được hình thành chủ yếu từ phù sa của hệ thống sông nào?",
    "Sông Mê Công",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Cả",
    ],
    "Phù sa của hệ thống sông Mê Công đóng vai trò quan trọng trong quá trình hình thành Đồng bằng sông Cửu Long.",
  );

  addQuestion(
    "geo-vn-delta-central",
    "vn-delta-advanced",
    "Các đồng bằng ven biển miền Trung thường có đặc điểm nào?",
    "Nhỏ và hẹp ngang",
    [
      "Rộng lớn liên tục như Đồng bằng sông Cửu Long",
      "Hoàn toàn là cao nguyên",
      "Phủ băng quanh năm",
    ],
    "Do các dãy núi tiến gần ra biển, nhiều đồng bằng ven biển miền Trung có diện tích nhỏ và hẹp.",
  );

  addQuestion(
    "geo-vn-soil-alluvial",
    "vn-delta-advanced",
    "Loại đất phổ biến và có giá trị nông nghiệp ở các đồng bằng châu thổ là gì?",
    "Đất phù sa",
    [
      "Đất băng",
      "Đất hoang mạc",
      "Đất vùng cực",
    ],
    "Đất phù sa được các hệ thống sông bồi đắp và có giá trị lớn đối với sản xuất nông nghiệp.",
  );

  addQuestion(
    "geo-vn-soil-basalt",
    "vn-delta-advanced",
    "Đất bazan ở Việt Nam tập trung đáng kể ở vùng nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Vịnh Bắc Bộ",
      "Ngoài khơi Biển Đông",
    ],
    "Tây Nguyên có diện tích đất bazan lớn, thuận lợi cho cây công nghiệp lâu năm.",
  );

  addQuestion(
    "geo-vn-crop-coffee",
    "vn-agriculture-advanced",
    "Vùng chuyên canh cà phê lớn của Việt Nam là vùng nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Đông Bắc",
      "Ven biển Bắc Bộ",
    ],
    "Tây Nguyên có điều kiện đất và khí hậu thuận lợi cho phát triển cà phê.",
  );

  addQuestion(
    "geo-vn-crop-tea",
    "vn-agriculture-advanced",
    "Cây chè được trồng nhiều ở các vùng trung du và miền núi nhờ điều kiện nào?",
    "Khí hậu và đất đai phù hợp",
    [
      "Băng tuyết quanh năm",
      "Không có mưa",
      "Đất bị ngập mặn hoàn toàn",
    ],
    "Nhiều vùng trung du và miền núi có điều kiện khí hậu và đất đai thích hợp cho cây chè.",
  );

  addQuestion(
    "geo-vn-crop-rubber",
    "vn-agriculture-advanced",
    "Đông Nam Bộ có điều kiện thuận lợi để phát triển mạnh cây công nghiệp nào?",
    "Cao su",
    [
      "Lúa mì vùng lạnh",
      "Củ cải đường ôn đới",
      "Rêu vùng cực",
    ],
    "Đông Nam Bộ là vùng trồng cao su quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-mekong-fruit",
    "vn-agriculture-advanced",
    "Đồng bằng sông Cửu Long có thế mạnh nổi bật về nhóm cây trồng nào?",
    "Cây ăn quả nhiệt đới",
    [
      "Cây lá kim vùng lạnh",
      "Cây ôn đới vùng cực",
      "Rêu và địa y",
    ],
    "Khí hậu nóng ẩm và mạng lưới sông ngòi tạo điều kiện cho nhiều loại cây ăn quả nhiệt đới.",
  );

  addQuestion(
    "geo-vn-mekong-aquaculture",
    "vn-agriculture-advanced",
    "Điều kiện sông ngòi và vùng nước rộng lớn của Đồng bằng sông Cửu Long thuận lợi cho ngành nào?",
    "Nuôi trồng thủy sản",
    [
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
      "Khai thác than lộ thiên trên núi cao",
    ],
    "Mạng lưới sông ngòi, kênh rạch và vùng nước rộng tạo điều kiện phát triển nuôi trồng thủy sản.",
  );

  /* =====================================================
     30. TÀI NGUYÊN - KINH TẾ - GIAO THÔNG
  ===================================================== */

  addQuestion(
    "geo-vn-resource-coal-quangninh",
    "vn-resources",
    "Vùng than lớn và nổi tiếng của Việt Nam tập trung ở đâu?",
    "Quảng Ninh",
    [
      "Cà Mau",
      "Bến Tre",
      "Đồng Tháp",
    ],
    "Quảng Ninh là vùng khai thác than quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-resource-bauxite",
    "vn-resources",
    "Tài nguyên bôxit của Việt Nam tập trung đáng kể ở vùng nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Vịnh Bắc Bộ",
      "Đồng bằng ven biển Bắc Bộ",
    ],
    "Tây Nguyên có nguồn tài nguyên bôxit đáng kể.",
  );

  addQuestion(
    "geo-vn-resource-oil",
    "vn-resources",
    "Dầu khí của Việt Nam được khai thác chủ yếu ở khu vực nào?",
    "Thềm lục địa",
    [
      "Đỉnh núi cao",
      "Các cao nguyên đá vôi",
      "Đồng bằng giữa núi",
    ],
    "Nhiều mỏ dầu khí của Việt Nam nằm ở khu vực thềm lục địa.",
  );

  addQuestion(
    "geo-vn-energy-hoa-binh",
    "vn-resources",
    "Nhà máy thủy điện Hòa Bình được xây dựng trên sông nào?",
    "Sông Đà",
    [
      "Sông Tiền",
      "Sông Hương",
      "Sông Hậu",
    ],
    "Thủy điện Hòa Bình được xây dựng trên sông Đà.",
  );

  addQuestion(
    "geo-vn-energy-sonla",
    "vn-resources",
    "Nhà máy thủy điện Sơn La được xây dựng trên dòng sông nào?",
    "Sông Đà",
    [
      "Sông Hàn",
      "Sông Hương",
      "Sông Sài Gòn",
    ],
    "Nhà máy thủy điện Sơn La được xây dựng trên sông Đà.",
  );

  addQuestion(
    "geo-vn-transport-highway1",
    "vn-transport-advanced",
    "Quốc lộ 1 có vai trò nổi bật nào đối với giao thông Việt Nam?",
    "Kết nối nhiều tỉnh thành theo trục Bắc - Nam",
    [
      "Chỉ kết nối các đảo",
      "Chỉ hoạt động ở Tây Nguyên",
      "Chỉ nối các tỉnh biên giới phía Bắc",
    ],
    "Quốc lộ 1 là một trục giao thông đường bộ quan trọng chạy dọc đất nước.",
  );

  addQuestion(
    "geo-vn-transport-railway",
    "vn-transport-advanced",
    "Tuyến đường sắt Bắc - Nam nối hai đô thị lớn nào?",
    "Hà Nội và Thành phố Hồ Chí Minh",
    [
      "Sa Pa và Đà Lạt",
      "Hà Giang và Cà Mau",
      "Móng Cái và Phú Quốc",
    ],
    "Tuyến đường sắt Bắc - Nam kết nối Hà Nội với Thành phố Hồ Chí Minh.",
  );

  addQuestion(
    "geo-vn-transport-port-haiphong",
    "vn-transport-advanced",
    "Cảng Hải Phòng phục vụ trực tiếp và quan trọng cho khu vực nào?",
    "Miền Bắc",
    [
      "Tây Nam Bộ",
      "Tây Nguyên duy nhất",
      "Cực Nam",
    ],
    "Hải Phòng là một đầu mối cảng biển quan trọng của miền Bắc.",
  );

  addQuestion(
    "geo-vn-transport-mekong-waterway",
    "vn-transport-advanced",
    "Vùng nào có điều kiện đặc biệt thuận lợi để phát triển giao thông đường thủy nội địa?",
    "Đồng bằng sông Cửu Long",
    [
      "Vùng núi cao Tây Bắc",
      "Cao nguyên đá Đồng Văn",
      "Dãy Hoàng Liên Sơn",
    ],
    "Mạng lưới sông ngòi và kênh rạch dày đặc tạo điều kiện thuận lợi cho giao thông đường thủy ở Đồng bằng sông Cửu Long.",
  );

  addQuestion(
    "geo-vn-economic-southeast",
    "vn-economic-regions",
    "Đông Nam Bộ có thế mạnh nổi bật về hoạt động kinh tế nào?",
    "Công nghiệp và dịch vụ",
    [
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
      "Nông nghiệp vùng cực",
    ],
    "Đông Nam Bộ là một trong những vùng có hoạt động công nghiệp và dịch vụ phát triển mạnh của Việt Nam.",
  );

    /* =====================================================
     31. VÙNG TRUNG DU VÀ MIỀN NÚI BẮC BỘ
  ===================================================== */

  addQuestion(
    "geo-vn-north-mountain-01",
    "vn-regions",
    "Vùng Trung du và miền núi Bắc Bộ có thế mạnh lớn về loại tài nguyên nào?",
    "Khoáng sản",
    [
      "Dầu khí ngoài khơi duy nhất",
      "San hô nhiệt đới",
      "Muối biển",
    ],
    "Trung du và miền núi Bắc Bộ có nguồn tài nguyên khoáng sản khá phong phú.",
  );

  addQuestion(
    "geo-vn-north-mountain-02",
    "vn-regions",
    "Địa hình vùng Tây Bắc Việt Nam có đặc điểm nổi bật nào?",
    "Núi cao và địa hình hiểm trở",
    [
      "Chủ yếu là đồng bằng thấp",
      "Chủ yếu là đầm lầy ven biển",
      "Hoàn toàn bằng phẳng",
    ],
    "Tây Bắc là khu vực có địa hình núi cao và bị chia cắt mạnh.",
  );

  addQuestion(
    "geo-vn-north-mountain-03",
    "vn-regions",
    "Dãy Hoàng Liên Sơn thuộc khu vực nào?",
    "Tây Bắc",
    [
      "Đông Nam Bộ",
      "Tây Nam Bộ",
      "Đồng bằng sông Cửu Long",
    ],
    "Dãy Hoàng Liên Sơn nằm ở vùng Tây Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-north-mountain-04",
    "vn-regions",
    "Đỉnh Fansipan có độ cao xấp xỉ bao nhiêu mét?",
    "3.143 m",
    [
      "1.143 m",
      "2.143 m",
      "4.143 m",
    ],
    "Fansipan cao khoảng 3.143 m và là đỉnh núi cao nhất Việt Nam.",
  );

  addQuestion(
    "geo-vn-north-mountain-05",
    "vn-regions",
    "Địa hình vùng Đông Bắc nổi bật với nhiều dãy núi có dạng nào?",
    "Cánh cung",
    [
      "Vòng tròn đồng tâm",
      "Đường thẳng Bắc - Nam duy nhất",
      "Hoàn toàn không có núi",
    ],
    "Địa hình Đông Bắc nổi bật với các cánh cung núi.",
  );

  addQuestion(
    "geo-vn-north-mountain-06",
    "vn-regions",
    "Sông Đà có tiềm năng lớn để phát triển ngành năng lượng nào?",
    "Thủy điện",
    [
      "Điện thủy triều",
      "Điện địa nhiệt duy nhất",
      "Điện từ than bùn",
    ],
    "Sông Đà có lưu lượng nước lớn và địa hình dốc, tạo tiềm năng thủy điện lớn.",
  );

  /* =====================================================
     32. ĐỒNG BẰNG SÔNG HỒNG
  ===================================================== */

  addQuestion(
    "geo-vn-red-delta-01",
    "vn-red-river-delta",
    "Đồng bằng sông Hồng được bồi đắp chủ yếu bởi hai hệ thống sông nào?",
    "Sông Hồng và sông Thái Bình",
    [
      "Sông Tiền và sông Hậu",
      "Sông Đồng Nai và sông Bé",
      "Sông Mã và sông Cả",
    ],
    "Đồng bằng sông Hồng được bồi đắp chủ yếu bởi hệ thống sông Hồng và sông Thái Bình.",
  );

  addQuestion(
    "geo-vn-red-delta-02",
    "vn-red-river-delta",
    "Đồng bằng sông Hồng có mật độ dân số nhìn chung như thế nào?",
    "Cao",
    [
      "Rất thấp",
      "Hầu như không có dân",
      "Thấp nhất cả nước",
    ],
    "Đồng bằng sông Hồng là một trong những khu vực tập trung dân cư đông của Việt Nam.",
  );

  addQuestion(
    "geo-vn-red-delta-03",
    "vn-red-river-delta",
    "Thành phố nào là trung tâm kinh tế lớn của Đồng bằng sông Hồng?",
    "Hà Nội",
    [
      "Đà Lạt",
      "Buôn Ma Thuột",
      "Cần Thơ",
    ],
    "Hà Nội là trung tâm kinh tế, chính trị và dịch vụ lớn của khu vực Đồng bằng sông Hồng.",
  );

  addQuestion(
    "geo-vn-red-delta-04",
    "vn-red-river-delta",
    "Hệ thống đê ở Đồng bằng sông Hồng được xây dựng chủ yếu nhằm mục đích nào?",
    "Phòng chống lũ",
    [
      "Ngăn tuyết lở",
      "Ngăn núi lửa",
      "Ngăn bão cát",
    ],
    "Hệ thống đê có vai trò quan trọng trong việc phòng chống lũ trên các hệ thống sông.",
  );

  addQuestion(
    "geo-vn-red-delta-05",
    "vn-red-river-delta",
    "Loại cây lương thực truyền thống quan trọng nhất ở Đồng bằng sông Hồng là gì?",
    "Lúa",
    [
      "Lúa mì",
      "Ô liu",
      "Chà là",
    ],
    "Lúa là cây lương thực quan trọng của Đồng bằng sông Hồng.",
  );

  addQuestion(
    "geo-vn-red-delta-06",
    "vn-red-river-delta",
    "Cảng biển lớn ở khu vực phía Bắc là cảng nào?",
    "Hải Phòng",
    [
      "Cần Thơ",
      "Đà Lạt",
      "Pleiku",
    ],
    "Hải Phòng là một trong những cảng biển quan trọng nhất ở miền Bắc Việt Nam.",
  );

  /* =====================================================
     33. BẮC TRUNG BỘ VÀ DUYÊN HẢI MIỀN TRUNG
  ===================================================== */

  addQuestion(
    "geo-vn-central-01",
    "vn-central",
    "Đặc điểm phổ biến của đồng bằng ven biển miền Trung là gì?",
    "Hẹp và bị chia cắt",
    [
      "Rất rộng và liên tục",
      "Hoàn toàn là cao nguyên",
      "Phủ băng quanh năm",
    ],
    "Nhiều đồng bằng ven biển miền Trung hẹp do các dãy núi tiến gần ra biển.",
  );

  addQuestion(
    "geo-vn-central-02",
    "vn-central",
    "Dãy núi nào tạo nên ranh giới tự nhiên quan trọng giữa Bắc Trung Bộ và Duyên hải Nam Trung Bộ?",
    "Bạch Mã",
    [
      "Hoàng Liên Sơn",
      "Tam Đảo",
      "Đông Triều",
    ],
    "Dãy Bạch Mã là một ranh giới tự nhiên quan trọng giữa các khu vực phía bắc và phía nam miền Trung.",
  );

  addQuestion(
    "geo-vn-central-03",
    "vn-central",
    "Đèo Hải Vân nằm giữa khu vực Huế và thành phố nào?",
    "Đà Nẵng",
    [
      "Hà Nội",
      "Cần Thơ",
      "Hải Phòng",
    ],
    "Đèo Hải Vân nằm trên tuyến giao thông giữa khu vực Huế và Đà Nẵng.",
  );

  addQuestion(
    "geo-vn-central-04",
    "vn-central",
    "Miền Trung Việt Nam thường chịu ảnh hưởng mạnh của thiên tai nào vào mùa mưa bão?",
    "Bão và lũ",
    [
      "Bão tuyết",
      "Băng trôi",
      "Bão cát vùng cực",
    ],
    "Miền Trung thường chịu ảnh hưởng của bão, mưa lớn và lũ trong mùa mưa bão.",
  );

  addQuestion(
    "geo-vn-central-05",
    "vn-central",
    "Địa hình miền Trung có nhiều dãy núi chạy gần ra đâu?",
    "Biển",
    [
      "Sa mạc",
      "Bắc Cực",
      "Đồng bằng sông Cửu Long",
    ],
    "Nhiều nhánh núi ở miền Trung chạy gần hoặc đâm ngang ra sát biển.",
  );

  addQuestion(
    "geo-vn-central-06",
    "vn-central",
    "Thành phố Đà Nẵng nằm ven vùng biển nào?",
    "Biển Đông",
    [
      "Biển Đen",
      "Biển Đỏ",
      "Biển Baltic",
    ],
    "Đà Nẵng là thành phố ven biển miền Trung, hướng ra Biển Đông.",
  );

  /* =====================================================
     34. TÂY NGUYÊN
  ===================================================== */

  addQuestion(
    "geo-vn-highland-01",
    "vn-central-highlands",
    "Địa hình đặc trưng của Tây Nguyên là gì?",
    "Các cao nguyên",
    [
      "Đồng bằng châu thổ rộng lớn",
      "Băng nguyên",
      "Quần đảo san hô",
    ],
    "Tây Nguyên nổi bật với hệ thống các cao nguyên.",
  );

  addQuestion(
    "geo-vn-highland-02",
    "vn-central-highlands",
    "Loại đất có giá trị lớn đối với nông nghiệp Tây Nguyên là gì?",
    "Đất đỏ bazan",
    [
      "Đất băng",
      "Đất hoang mạc",
      "Đất vùng cực",
    ],
    "Đất đỏ bazan ở Tây Nguyên rất thuận lợi cho nhiều loại cây công nghiệp lâu năm.",
  );

  addQuestion(
    "geo-vn-highland-03",
    "vn-central-highlands",
    "Cây công nghiệp nổi tiếng nhất của Tây Nguyên là cây nào?",
    "Cà phê",
    [
      "Chà là",
      "Lúa mì",
      "Ô liu",
    ],
    "Tây Nguyên là vùng sản xuất cà phê lớn của Việt Nam.",
  );

  addQuestion(
    "geo-vn-highland-04",
    "vn-central-highlands",
    "Buôn Ma Thuột nổi tiếng gắn với sản phẩm nông nghiệp nào?",
    "Cà phê",
    [
      "Táo ôn đới",
      "Lúa mì",
      "Ô liu",
    ],
    "Buôn Ma Thuột và Đắk Lắk nổi tiếng với sản xuất cà phê.",
  );

  addQuestion(
    "geo-vn-highland-05",
    "vn-central-highlands",
    "Ngoài cà phê, loại cây công nghiệp lâu năm nào cũng được trồng ở Tây Nguyên?",
    "Cao su",
    [
      "Rêu",
      "Lúa mì vùng cực",
      "Chà là sa mạc",
    ],
    "Cao su là một trong những cây công nghiệp lâu năm được trồng tại Tây Nguyên.",
  );

  addQuestion(
    "geo-vn-highland-06",
    "vn-central-highlands",
    "Tây Nguyên có tiềm năng thủy điện đáng kể chủ yếu nhờ yếu tố nào?",
    "Địa hình cao và hệ thống sông",
    [
      "Băng hà rộng lớn",
      "Thủy triều giữa núi",
      "Sa mạc rộng",
    ],
    "Địa hình cao nguyên cùng hệ thống sông tạo ra tiềm năng thủy điện đáng kể.",
  );

  /* =====================================================
     35. ĐÔNG NAM BỘ
  ===================================================== */

  addQuestion(
    "geo-vn-southeast-01",
    "vn-southeast",
    "Trung tâm kinh tế lớn nhất của vùng Đông Nam Bộ là thành phố nào?",
    "Thành phố Hồ Chí Minh",
    [
      "Sa Pa",
      "Hà Giang",
      "Cao Bằng",
    ],
    "Thành phố Hồ Chí Minh là trung tâm kinh tế lớn của Đông Nam Bộ và cả nước.",
  );

  addQuestion(
    "geo-vn-southeast-02",
    "vn-southeast",
    "Đông Nam Bộ nổi bật với ngành kinh tế nào?",
    "Công nghiệp",
    [
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
      "Đánh bắt cá vùng cực",
    ],
    "Đông Nam Bộ là một trong những vùng công nghiệp phát triển mạnh của Việt Nam.",
  );

  addQuestion(
    "geo-vn-southeast-03",
    "vn-southeast",
    "Cây công nghiệp lâu năm quan trọng của Đông Nam Bộ là cây nào?",
    "Cao su",
    [
      "Lúa mì",
      "Chà là",
      "Rêu",
    ],
    "Đông Nam Bộ là một vùng trồng cao su quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-southeast-04",
    "vn-southeast",
    "Hệ thống sông lớn có vai trò quan trọng ở Đông Nam Bộ là hệ thống sông nào?",
    "Sông Đồng Nai",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Cả",
    ],
    "Hệ thống sông Đồng Nai có vai trò lớn đối với sản xuất và đời sống ở Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-southeast-05",
    "vn-southeast",
    "Hồ Dầu Tiếng nằm chủ yếu trong lưu vực của sông nào?",
    "Sông Sài Gòn",
    [
      "Sông Đà",
      "Sông Hồng",
      "Sông Hương",
    ],
    "Hồ Dầu Tiếng là hồ chứa lớn trên thượng nguồn hệ thống sông Sài Gòn.",
  );

  addQuestion(
    "geo-vn-southeast-06",
    "vn-southeast",
    "Đông Nam Bộ có lợi thế phát triển dịch vụ nhờ yếu tố nào?",
    "Đô thị hóa và hoạt động kinh tế mạnh",
    [
      "Dân cư hoàn toàn thưa thớt",
      "Không có giao thông",
      "Không có đô thị lớn",
    ],
    "Mức độ đô thị hóa cao và nền kinh tế phát triển tạo điều kiện cho dịch vụ phát triển.",
  );

  /* =====================================================
     36. ĐỒNG BẰNG SÔNG CỬU LONG
  ===================================================== */

  addQuestion(
    "geo-vn-mekong-01",
    "vn-mekong-delta",
    "Đồng bằng sông Cửu Long nằm ở phần nào của Việt Nam?",
    "Cực Nam",
    [
      "Cực Bắc",
      "Tây Bắc",
      "Đông Bắc",
    ],
    "Đồng bằng sông Cửu Long nằm ở phần cực Nam của Việt Nam.",
  );

  addQuestion(
    "geo-vn-mekong-02",
    "vn-mekong-delta",
    "Hai nhánh sông chính của hệ thống Mê Công tại Việt Nam là gì?",
    "Sông Tiền và sông Hậu",
    [
      "Sông Đà và sông Lô",
      "Sông Mã và sông Cả",
      "Sông Hương và sông Hàn",
    ],
    "Sông Tiền và sông Hậu là hai nhánh sông lớn của hệ thống Mê Công ở Việt Nam.",
  );

  addQuestion(
    "geo-vn-mekong-03",
    "vn-mekong-delta",
    "Đồng bằng sông Cửu Long có mạng lưới nào đặc biệt dày đặc?",
    "Sông ngòi và kênh rạch",
    [
      "Đường băng",
      "Sông băng",
      "Núi lửa",
    ],
    "Đồng bằng sông Cửu Long có hệ thống sông ngòi và kênh rạch rất phát triển.",
  );

  addQuestion(
    "geo-vn-mekong-04",
    "vn-mekong-delta",
    "Ngành sản xuất nào có vai trò đặc biệt quan trọng ở Đồng bằng sông Cửu Long?",
    "Sản xuất lúa",
    [
      "Khai thác băng",
      "Trồng lúa mì vùng lạnh",
      "Chăn nuôi tuần lộc",
    ],
    "Đồng bằng sông Cửu Long là vùng sản xuất lúa quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-mekong-05",
    "vn-mekong-delta",
    "Ngành nào phát triển mạnh nhờ hệ thống sông và vùng nước rộng ở Đồng bằng sông Cửu Long?",
    "Nuôi trồng thủy sản",
    [
      "Khai thác than núi",
      "Chăn nuôi tuần lộc",
      "Khai thác băng",
    ],
    "Điều kiện sông ngòi và vùng nước rộng thuận lợi cho nuôi trồng thủy sản.",
  );

  addQuestion(
    "geo-vn-mekong-06",
    "vn-mekong-delta",
    "Một thách thức tự nhiên đáng chú ý đối với Đồng bằng sông Cửu Long là gì?",
    "Xâm nhập mặn",
    [
      "Băng hà mở rộng",
      "Bão tuyết quanh năm",
      "Núi lửa hoạt động liên tục",
    ],
    "Xâm nhập mặn là một trong những thách thức đối với sản xuất và nguồn nước ở Đồng bằng sông Cửu Long.",
  );

  /* =====================================================
     37. BIỂN VÀ ĐẢO VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-island-01",
    "vn-sea-islands",
    "Đảo Phú Quốc nằm trong vùng biển nào?",
    "Vịnh Thái Lan",
    [
      "Vịnh Bắc Bộ",
      "Biển Đỏ",
      "Biển Đen",
    ],
    "Phú Quốc nằm trong vịnh Thái Lan ở phía Tây Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-island-02",
    "vn-sea-islands",
    "Đảo Cát Bà nằm gần thành phố nào?",
    "Hải Phòng",
    [
      "Đà Lạt",
      "Pleiku",
      "Buôn Ma Thuột",
    ],
    "Cát Bà thuộc khu vực thành phố Hải Phòng.",
  );

  addQuestion(
    "geo-vn-island-03",
    "vn-sea-islands",
    "Côn Đảo nằm ngoài khơi khu vực nào của Việt Nam?",
    "Phía Nam",
    [
      "Tây Bắc",
      "Đông Bắc trên đất liền",
      "Hoàng Liên Sơn",
    ],
    "Côn Đảo là quần đảo nằm ngoài khơi phía Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-island-04",
    "vn-sea-islands",
    "Đảo Lý Sơn thuộc khu vực ven biển miền nào?",
    "Miền Trung",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Lý Sơn là đảo nằm ngoài khơi miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-island-05",
    "vn-sea-islands",
    "Vịnh Hạ Long nằm trong vùng biển nào?",
    "Vịnh Bắc Bộ",
    [
      "Vịnh Thái Lan",
      "Biển Đỏ",
      "Địa Trung Hải",
    ],
    "Vịnh Hạ Long nằm ở khu vực Vịnh Bắc Bộ.",
  );

  addQuestion(
    "geo-vn-island-06",
    "vn-sea-islands",
    "Lợi thế quan trọng của đường bờ biển dài đối với kinh tế Việt Nam là gì?",
    "Phát triển kinh tế biển",
    [
      "Phát triển nông nghiệp vùng cực",
      "Khai thác băng hà",
      "Chăn nuôi tuần lộc",
    ],
    "Bờ biển dài tạo điều kiện phát triển thủy sản, cảng biển, vận tải và du lịch.",
  );

  /* =====================================================
     38. RỪNG VÀ SINH VẬT
  ===================================================== */

  addQuestion(
    "geo-vn-forest-01",
    "vn-environment",
    "Rừng đầu nguồn có vai trò quan trọng nào?",
    "Bảo vệ đất và điều hòa nguồn nước",
    [
      "Làm tăng xói mòn",
      "Ngăn hoàn toàn mưa",
      "Tạo ra sa mạc",
    ],
    "Rừng đầu nguồn góp phần giữ đất, giữ nước và hạn chế xói mòn.",
  );

  addQuestion(
    "geo-vn-forest-02",
    "vn-environment",
    "Rừng ngập mặn thường phát triển ở khu vực nào?",
    "Ven biển và cửa sông",
    [
      "Đỉnh núi cao",
      "Sa mạc",
      "Vùng băng tuyết",
    ],
    "Rừng ngập mặn thường phát triển ở vùng ven biển, cửa sông và khu vực chịu ảnh hưởng thủy triều.",
  );

  addQuestion(
    "geo-vn-forest-03",
    "vn-environment",
    "Rừng ngập mặn Cà Mau có vai trò quan trọng trong việc hạn chế hiện tượng nào?",
    "Xói lở bờ biển",
    [
      "Tuyết lở",
      "Băng tan",
      "Núi lửa",
    ],
    "Rừng ngập mặn góp phần bảo vệ bờ biển và hạn chế tác động của sóng.",
  );

  addQuestion(
    "geo-vn-forest-04",
    "vn-environment",
    "Việc phá rừng ở vùng núi có thể làm tăng nguy cơ nào?",
    "Xói mòn và sạt lở đất",
    [
      "Băng hà",
      "Bão tuyết",
      "Cực quang",
    ],
    "Mất lớp phủ thực vật làm tăng dòng chảy bề mặt, xói mòn và nguy cơ sạt lở.",
  );

  addQuestion(
    "geo-vn-forest-05",
    "vn-environment",
    "Vườn quốc gia có chức năng quan trọng nào?",
    "Bảo tồn thiên nhiên và đa dạng sinh học",
    [
      "Chỉ xây nhà máy",
      "Chỉ khai thác khoáng sản",
      "Chỉ xây đô thị",
    ],
    "Vườn quốc gia có vai trò bảo vệ hệ sinh thái, cảnh quan và đa dạng sinh học.",
  );

  addQuestion(
    "geo-vn-forest-06",
    "vn-environment",
    "Vườn quốc gia Cúc Phương nổi tiếng với hệ sinh thái nào?",
    "Rừng nhiệt đới",
    [
      "Hoang mạc",
      "Đài nguyên",
      "Băng nguyên",
    ],
    "Cúc Phương nổi tiếng với hệ sinh thái rừng nhiệt đới và đa dạng sinh học cao.",
  );

  /* =====================================================
     39. THIÊN TAI VÀ MÔI TRƯỜNG
  ===================================================== */

  addQuestion(
    "geo-vn-hazard-01",
    "vn-hazards",
    "Bão ảnh hưởng đến Việt Nam chủ yếu hình thành hoặc hoạt động trên vùng biển nào?",
    "Biển Đông",
    [
      "Biển Baltic",
      "Biển Đen",
      "Biển Caspi",
    ],
    "Nhiều cơn bão ảnh hưởng đến Việt Nam hoạt động trên Biển Đông.",
  );

  addQuestion(
    "geo-vn-hazard-02",
    "vn-hazards",
    "Lũ quét thường có nguy cơ cao hơn ở khu vực nào?",
    "Vùng núi",
    [
      "Giữa đại dương",
      "Đồng bằng hoàn toàn bằng phẳng",
      "Sa mạc khô hạn",
    ],
    "Địa hình dốc và mưa lớn làm nhiều khu vực miền núi có nguy cơ xảy ra lũ quét.",
  );

  addQuestion(
    "geo-vn-hazard-03",
    "vn-hazards",
    "Sạt lở đất ở miền núi thường dễ xảy ra sau hiện tượng nào?",
    "Mưa lớn kéo dài",
    [
      "Trời quang kéo dài",
      "Không có mưa nhiều năm",
      "Nhiệt độ không đổi",
    ],
    "Mưa lớn làm đất bão hòa nước và có thể làm tăng nguy cơ sạt lở trên địa hình dốc.",
  );

  addQuestion(
    "geo-vn-hazard-04",
    "vn-hazards",
    "Hạn hán kéo dài ảnh hưởng trực tiếp đến nguồn tài nguyên nào?",
    "Nguồn nước",
    [
      "Ánh sáng Mặt Trời",
      "Trọng lực",
      "Từ trường Trái Đất",
    ],
    "Hạn hán làm suy giảm nguồn nước phục vụ sinh hoạt và sản xuất.",
  );

  addQuestion(
    "geo-vn-hazard-05",
    "vn-hazards",
    "Xâm nhập mặn có thể gây khó khăn trực tiếp cho hoạt động nào?",
    "Sản xuất nông nghiệp",
    [
      "Quan sát thiên văn",
      "Khai thác băng",
      "Du hành vũ trụ",
    ],
    "Nước mặn xâm nhập có thể ảnh hưởng đến nguồn nước ngọt và đất sản xuất nông nghiệp.",
  );

  addQuestion(
    "geo-vn-hazard-06",
    "vn-hazards",
    "Biện pháp nào giúp giảm xói mòn đất ở vùng đồi núi?",
    "Bảo vệ và trồng rừng",
    [
      "Phá toàn bộ thảm thực vật",
      "Đốt rừng thường xuyên",
      "Loại bỏ cây trên sườn dốc",
    ],
    "Thảm thực vật giúp giữ đất, giảm dòng chảy bề mặt và hạn chế xói mòn.",
  );

  /* =====================================================
     40. CÂU HỎI TỔNG HỢP - NÂNG CAO
  ===================================================== */

  addQuestion(
    "geo-vn-advanced-01",
    "vn-advanced",
    "Vì sao mạng lưới sông ngòi Việt Nam nhìn chung khá dày đặc?",
    "Khí hậu có lượng mưa tương đối lớn",
    [
      "Việt Nam là hoang mạc",
      "Không có mưa",
      "Lãnh thổ phủ băng",
    ],
    "Khí hậu nhiệt đới ẩm với lượng mưa đáng kể góp phần hình thành mạng lưới sông ngòi dày đặc.",
  );

  addQuestion(
    "geo-vn-advanced-02",
    "vn-advanced",
    "Địa hình đồi núi kết hợp lượng mưa lớn tạo cho Việt Nam tiềm năng đáng kể về nguồn năng lượng nào?",
    "Thủy điện",
    [
      "Năng lượng băng",
      "Năng lượng cực quang",
      "Năng lượng tuyết",
    ],
    "Địa hình dốc và nguồn nước sông phong phú tạo tiềm năng phát triển thủy điện.",
  );

  addQuestion(
    "geo-vn-advanced-03",
    "vn-advanced",
    "Vì sao các sông ở miền Trung thường ngắn và dốc?",
    "Núi nằm gần biển",
    [
      "Miền Trung hoàn toàn bằng phẳng",
      "Không có lượng mưa",
      "Các sông đều bắt nguồn từ biển",
    ],
    "Lãnh thổ miền Trung hẹp ngang và nhiều dãy núi nằm gần biển nên nhiều sông có chiều dài ngắn và độ dốc lớn.",
  );

  addQuestion(
    "geo-vn-advanced-04",
    "vn-advanced",
    "Đặc điểm sông ngắn và dốc ở miền Trung làm nước lũ thường có xu hướng nào?",
    "Lên nhanh",
    [
      "Không bao giờ thay đổi",
      "Luôn đóng băng",
      "Chảy ngược lên núi",
    ],
    "Lưu vực nhỏ và độ dốc lớn có thể khiến nước tập trung nhanh khi xảy ra mưa lớn.",
  );

  addQuestion(
    "geo-vn-advanced-05",
    "vn-advanced",
    "Vì sao Đồng bằng sông Cửu Long thuận lợi cho giao thông đường thủy?",
    "Có mạng lưới sông ngòi và kênh rạch dày đặc",
    [
      "Có nhiều núi cao",
      "Có nhiều sông băng",
      "Không có sông",
    ],
    "Mạng lưới sông ngòi và kênh rạch dày đặc tạo điều kiện thuận lợi cho vận tải đường thủy.",
  );

  addQuestion(
    "geo-vn-advanced-06",
    "vn-advanced",
    "Vì sao Tây Nguyên thuận lợi phát triển nhiều cây công nghiệp lâu năm?",
    "Có đất bazan và điều kiện khí hậu phù hợp",
    [
      "Có băng vĩnh cửu",
      "Có khí hậu cực",
      "Không có đất sản xuất",
    ],
    "Đất bazan cùng điều kiện khí hậu nhiệt đới cao nguyên tạo thuận lợi cho nhiều cây công nghiệp lâu năm.",
  );

    /* =====================================================
     41. TỈNH THÀNH VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-province-041-01",
    "vn-provinces",
    "Thành phố Hải Phòng nằm ở khu vực nào của Việt Nam?",
    "Miền Bắc",
    [
      "Tây Nguyên",
      "Đông Nam Bộ",
      "Tây Nam Bộ",
    ],
    "Hải Phòng là thành phố trực thuộc trung ương nằm ở miền Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-province-041-02",
    "vn-provinces",
    "Tỉnh Quảng Ninh nằm ở khu vực nào của Việt Nam?",
    "Đông Bắc",
    [
      "Tây Nguyên",
      "Đông Nam Bộ",
      "Tây Nam Bộ",
    ],
    "Quảng Ninh nằm ở vùng Đông Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-province-041-03",
    "vn-provinces",
    "Thành phố Đà Nẵng nằm ở khu vực nào của Việt Nam?",
    "Miền Trung",
    [
      "Tây Bắc",
      "Tây Nam Bộ",
      "Đông Bắc",
    ],
    "Đà Nẵng là thành phố ven biển thuộc miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-province-041-04",
    "vn-provinces",
    "Tỉnh Lào Cai thuộc khu vực nào của Việt Nam?",
    "Tây Bắc",
    [
      "Đông Nam Bộ",
      "Tây Nam Bộ",
      "Nam Trung Bộ",
    ],
    "Lào Cai là tỉnh miền núi thuộc khu vực Tây Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-province-041-05",
    "vn-provinces",
    "Tỉnh Hà Giang nằm ở khu vực nào của Việt Nam?",
    "Phía Bắc",
    [
      "Cực Nam",
      "Tây Nguyên",
      "Đông Nam Bộ",
    ],
    "Hà Giang là tỉnh miền núi nằm ở phía Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-province-041-06",
    "vn-provinces",
    "Tỉnh Cà Mau nằm ở khu vực nào của Việt Nam?",
    "Cực Nam",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Bắc Trung Bộ",
    ],
    "Cà Mau nằm ở phần cực Nam của lãnh thổ Việt Nam.",
  );

  /* =====================================================
     42. SÔNG NGÒI VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-river-042-01",
    "vn-rivers",
    "Sông Hồng chảy qua thành phố lớn nào?",
    "Hà Nội",
    [
      "Đà Lạt",
      "Buôn Ma Thuột",
      "Vũng Tàu",
    ],
    "Sông Hồng chảy qua khu vực Hà Nội trước khi tiếp tục về phía biển.",
  );

  addQuestion(
    "geo-vn-river-042-02",
    "vn-rivers",
    "Sông Hương gắn liền với thành phố nào?",
    "Huế",
    [
      "Hải Phòng",
      "Cần Thơ",
      "Đà Lạt",
    ],
    "Sông Hương là dòng sông nổi tiếng chảy qua khu vực thành phố Huế.",
  );

  addQuestion(
    "geo-vn-river-042-03",
    "vn-rivers",
    "Sông Hàn chảy qua thành phố nào?",
    "Đà Nẵng",
    [
      "Hà Nội",
      "Đà Lạt",
      "Cần Thơ",
    ],
    "Sông Hàn là một trong những biểu tượng địa lý của thành phố Đà Nẵng.",
  );

  addQuestion(
    "geo-vn-river-042-04",
    "vn-rivers",
    "Sông Sài Gòn chảy qua đô thị lớn nào?",
    "Thành phố Hồ Chí Minh",
    [
      "Hà Giang",
      "Lào Cai",
      "Điện Biên",
    ],
    "Sông Sài Gòn chảy qua Thành phố Hồ Chí Minh.",
  );

  addQuestion(
    "geo-vn-river-042-05",
    "vn-rivers",
    "Sông Đà là phụ lưu quan trọng của hệ thống sông nào?",
    "Sông Hồng",
    [
      "Sông Đồng Nai",
      "Sông Thu Bồn",
      "Sông Hương",
    ],
    "Sông Đà là một phụ lưu lớn của hệ thống sông Hồng.",
  );

  addQuestion(
    "geo-vn-river-042-06",
    "vn-rivers",
    "Sông Tiền và sông Hậu thuộc hệ thống sông nào?",
    "Sông Mê Công",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Cả",
    ],
    "Sông Tiền và sông Hậu là hai nhánh lớn của hệ thống Mê Công tại Việt Nam.",
  );

  /* =====================================================
     43. HỒ VÀ HỒ CHỨA
  ===================================================== */

  addQuestion(
    "geo-vn-lake-043-01",
    "vn-lakes",
    "Hồ Ba Bể nằm ở khu vực nào của Việt Nam?",
    "Miền núi phía Bắc",
    [
      "Đông Nam Bộ",
      "Tây Nam Bộ",
      "Ven biển cực Nam",
    ],
    "Hồ Ba Bể nằm ở khu vực miền núi phía Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-lake-043-02",
    "vn-lakes",
    "Hồ Ba Bể nổi tiếng là loại hồ nào?",
    "Hồ nước ngọt tự nhiên",
    [
      "Hồ dung nham",
      "Hồ nước mặn ngoài biển",
      "Hồ băng",
    ],
    "Ba Bể là một hồ nước ngọt tự nhiên nổi tiếng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-lake-043-03",
    "vn-lakes",
    "Hồ Tây nằm ở thành phố nào?",
    "Hà Nội",
    [
      "Đà Nẵng",
      "Cần Thơ",
      "Đà Lạt",
    ],
    "Hồ Tây là hồ lớn và nổi tiếng tại Hà Nội.",
  );

  addQuestion(
    "geo-vn-lake-043-04",
    "vn-lakes",
    "Hồ Xuân Hương gắn liền với thành phố nào?",
    "Đà Lạt",
    [
      "Hải Phòng",
      "Hà Giang",
      "Cà Mau",
    ],
    "Hồ Xuân Hương nằm ở trung tâm thành phố Đà Lạt.",
  );

  addQuestion(
    "geo-vn-lake-043-05",
    "vn-lakes",
    "Hồ Hòa Bình được hình thành gắn với công trình thủy điện trên sông nào?",
    "Sông Đà",
    [
      "Sông Hương",
      "Sông Hàn",
      "Sông Tiền",
    ],
    "Hồ Hòa Bình là hồ chứa của công trình thủy điện Hòa Bình trên sông Đà.",
  );

  addQuestion(
    "geo-vn-lake-043-06",
    "vn-lakes",
    "Các hồ chứa thủy điện ở vùng núi thường có chức năng quan trọng nào?",
    "Phát điện và điều tiết nước",
    [
      "Tạo sa mạc",
      "Tạo sông băng",
      "Ngăn ánh sáng Mặt Trời",
    ],
    "Hồ chứa thủy điện có thể phục vụ phát điện và góp phần điều tiết dòng chảy.",
  );

  /* =====================================================
     44. NÚI VÀ ĐỈNH NÚI
  ===================================================== */

  addQuestion(
    "geo-vn-mountain-044-01",
    "vn-mountains",
    "Đỉnh Fansipan nằm ở vùng nào?",
    "Tây Bắc",
    [
      "Đông Nam Bộ",
      "Tây Nam Bộ",
      "Đồng bằng sông Cửu Long",
    ],
    "Fansipan nằm trong dãy Hoàng Liên Sơn ở vùng Tây Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-mountain-044-02",
    "vn-mountains",
    "Fansipan được biết đến với đặc điểm nào?",
    "Đỉnh núi cao nhất Việt Nam",
    [
      "Hồ lớn nhất Việt Nam",
      "Đảo lớn nhất Việt Nam",
      "Sông dài nhất Việt Nam",
    ],
    "Fansipan là đỉnh núi cao nhất Việt Nam.",
  );

  addQuestion(
    "geo-vn-mountain-044-03",
    "vn-mountains",
    "Núi Bà Đen nằm ở tỉnh nào?",
    "Tây Ninh",
    [
      "Hà Giang",
      "Cao Bằng",
      "Nam Định",
    ],
    "Núi Bà Đen là địa danh nổi tiếng của tỉnh Tây Ninh.",
  );

  addQuestion(
    "geo-vn-mountain-044-04",
    "vn-mountains",
    "Dãy Hoàng Liên Sơn có hướng chính nào?",
    "Tây Bắc - Đông Nam",
    [
      "Đông - Tây hoàn toàn",
      "Bắc - Nam hoàn toàn",
      "Theo đường xích đạo",
    ],
    "Hoàng Liên Sơn là một trong những dãy núi tiêu biểu có hướng Tây Bắc - Đông Nam.",
  );

  addQuestion(
    "geo-vn-mountain-044-05",
    "vn-mountains",
    "Hệ thống Trường Sơn kéo dài qua phần lớn khu vực nào?",
    "Miền Trung",
    [
      "Đồng bằng sông Hồng",
      "Vịnh Bắc Bộ",
      "Đồng bằng sông Cửu Long",
    ],
    "Hệ thống Trường Sơn kéo dài dọc phần phía Tây của nhiều khu vực miền Trung.",
  );

  addQuestion(
    "geo-vn-mountain-044-06",
    "vn-mountains",
    "Địa hình núi cao nhất Việt Nam tập trung nổi bật ở vùng nào?",
    "Tây Bắc",
    [
      "Đồng bằng sông Cửu Long",
      "Đông Nam Bộ",
      "Ven biển Cà Mau",
    ],
    "Tây Bắc có nhiều dãy núi cao, trong đó có Hoàng Liên Sơn và đỉnh Fansipan.",
  );

  /* =====================================================
     45. ĐÈO VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-pass-045-01",
    "vn-passes",
    "Đèo Hải Vân nằm trên tuyến giao thông giữa Huế và thành phố nào?",
    "Đà Nẵng",
    [
      "Cần Thơ",
      "Hải Phòng",
      "Đà Lạt",
    ],
    "Đèo Hải Vân nằm giữa khu vực Huế và Đà Nẵng.",
  );

  addQuestion(
    "geo-vn-pass-045-02",
    "vn-passes",
    "Đèo Hải Vân nằm trên dãy núi nào?",
    "Bạch Mã",
    [
      "Hoàng Liên Sơn",
      "Tam Đảo",
      "Đông Triều",
    ],
    "Đèo Hải Vân vượt qua nhánh núi thuộc hệ thống Bạch Mã.",
  );

  addQuestion(
    "geo-vn-pass-045-03",
    "vn-passes",
    "Đèo Ô Quy Hồ nằm ở khu vực nào?",
    "Tây Bắc",
    [
      "Tây Nam Bộ",
      "Đông Nam Bộ",
      "Đồng bằng sông Cửu Long",
    ],
    "Ô Quy Hồ là một đèo núi nổi tiếng ở vùng Tây Bắc.",
  );

  addQuestion(
    "geo-vn-pass-045-04",
    "vn-passes",
    "Các đèo miền núi thường hình thành trên loại địa hình nào?",
    "Núi",
    [
      "Đồng bằng thấp",
      "Ngoài khơi",
      "Đáy biển sâu",
    ],
    "Đèo là đoạn đường vượt qua khu vực núi hoặc giữa các dãy núi.",
  );

  addQuestion(
    "geo-vn-pass-045-05",
    "vn-passes",
    "Đèo Hải Vân có ý nghĩa địa lý nổi bật vì nằm gần ranh giới giữa hai khu vực nào?",
    "Bắc Trung Bộ và Duyên hải Nam Trung Bộ",
    [
      "Tây Bắc và Đông Bắc",
      "Đông Nam Bộ và Tây Nam Bộ",
      "Đồng bằng sông Hồng và Tây Bắc",
    ],
    "Khu vực Hải Vân - Bạch Mã nằm gần ranh giới tự nhiên quan trọng của miền Trung.",
  );

  addQuestion(
    "geo-vn-pass-045-06",
    "vn-passes",
    "Đường qua đèo thường có đặc điểm nào so với đường ở đồng bằng?",
    "Nhiều đoạn dốc và quanh co",
    [
      "Luôn hoàn toàn thẳng",
      "Không có độ dốc",
      "Luôn nằm dưới mực nước biển",
    ],
    "Địa hình núi khiến nhiều tuyến đường đèo có độ dốc và nhiều đoạn quanh co.",
  );

  /* =====================================================
     46. BỜ BIỂN VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-coast-046-01",
    "vn-coast",
    "Bờ biển Việt Nam kéo dài chủ yếu theo hướng nào?",
    "Bắc - Nam",
    [
      "Đông - Tây",
      "Theo vòng tròn",
      "Chỉ ở miền Bắc",
    ],
    "Do lãnh thổ kéo dài theo chiều Bắc - Nam, đường bờ biển Việt Nam cũng kéo dài dọc theo đất nước.",
  );

  addQuestion(
    "geo-vn-coast-046-02",
    "vn-coast",
    "Đường bờ biển dài tạo thuận lợi trực tiếp cho ngành nào?",
    "Du lịch biển",
    [
      "Chăn nuôi tuần lộc",
      "Khai thác băng",
      "Trồng cây vùng cực",
    ],
    "Nhiều bãi biển và cảnh quan ven biển tạo điều kiện phát triển du lịch.",
  );

  addQuestion(
    "geo-vn-coast-046-03",
    "vn-coast",
    "Đường bờ biển dài tạo điều kiện phát triển hệ thống nào?",
    "Cảng biển",
    [
      "Cảng hàng không trên núi duy nhất",
      "Đường sắt trên băng",
      "Trạm nghiên cứu Bắc Cực",
    ],
    "Bờ biển dài và nhiều vũng vịnh tạo điều kiện xây dựng và phát triển cảng biển.",
  );

  addQuestion(
    "geo-vn-coast-046-04",
    "vn-coast",
    "Ngành kinh tế nào khai thác trực tiếp nguồn sinh vật biển?",
    "Thủy sản",
    [
      "Lâm nghiệp",
      "Khai thác than",
      "Trồng lúa mì",
    ],
    "Đánh bắt và nuôi trồng thủy sản khai thác nguồn lợi sinh vật từ biển và vùng ven biển.",
  );

  addQuestion(
    "geo-vn-coast-046-05",
    "vn-coast",
    "Nhiều bãi biển đẹp của Việt Nam tập trung dọc khu vực nào?",
    "Ven Biển Đông",
    [
      "Biên giới phía Tây duy nhất",
      "Hoàng Liên Sơn",
      "Giữa Tây Nguyên",
    ],
    "Phần lớn đường bờ biển Việt Nam hướng ra Biển Đông.",
  );

  addQuestion(
    "geo-vn-coast-046-06",
    "vn-coast",
    "Hoạt động làm muối thường thuận lợi ở khu vực nào?",
    "Ven biển có nhiều nắng",
    [
      "Đỉnh núi cao lạnh",
      "Rừng rậm ẩm quanh năm",
      "Đáy hồ nước ngọt",
    ],
    "Nắng nhiều và nước biển là những điều kiện quan trọng đối với nghề làm muối.",
  );

  /* =====================================================
     47. VỊNH VÀ BÃI BIỂN
  ===================================================== */

  addQuestion(
    "geo-vn-bay-047-01",
    "vn-bays",
    "Vịnh Hạ Long thuộc tỉnh nào?",
    "Quảng Ninh",
    [
      "Đắk Lắk",
      "Lâm Đồng",
      "Tây Ninh",
    ],
    "Vịnh Hạ Long nằm ở tỉnh Quảng Ninh.",
  );

  addQuestion(
    "geo-vn-bay-047-02",
    "vn-bays",
    "Vịnh Hạ Long nổi bật với cảnh quan nào?",
    "Các đảo đá vôi",
    [
      "Sông băng",
      "Núi lửa đang hoạt động",
      "Sa mạc cát",
    ],
    "Vịnh Hạ Long nổi tiếng với hàng nghìn đảo và đảo đá vôi.",
  );

  addQuestion(
    "geo-vn-bay-047-03",
    "vn-bays",
    "Vịnh Cam Ranh nằm ở khu vực nào của Việt Nam?",
    "Duyên hải Nam Trung Bộ",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Vịnh Cam Ranh nằm ở khu vực duyên hải Nam Trung Bộ.",
  );

  addQuestion(
    "geo-vn-bay-047-04",
    "vn-bays",
    "Bãi biển Mỹ Khê nổi tiếng gắn với thành phố nào?",
    "Đà Nẵng",
    [
      "Hà Giang",
      "Lào Cai",
      "Cao Bằng",
    ],
    "Mỹ Khê là một bãi biển nổi tiếng của thành phố Đà Nẵng.",
  );

  addQuestion(
    "geo-vn-bay-047-05",
    "vn-bays",
    "Bãi biển Nha Trang nằm ở tỉnh nào?",
    "Khánh Hòa",
    [
      "Điện Biên",
      "Lai Châu",
      "Hà Giang",
    ],
    "Nha Trang là thành phố ven biển thuộc tỉnh Khánh Hòa.",
  );

  addQuestion(
    "geo-vn-bay-047-06",
    "vn-bays",
    "Các vịnh kín gió thường tạo điều kiện thuận lợi cho hoạt động nào?",
    "Xây dựng cảng và neo đậu tàu thuyền",
    [
      "Trồng cây vùng cực",
      "Khai thác sông băng",
      "Chăn nuôi tuần lộc",
    ],
    "Vùng vịnh tương đối kín gió có thể tạo điều kiện thuận lợi cho tàu thuyền neo đậu.",
  );

  /* =====================================================
     48. KHÍ HẬU VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-climate-048-01",
    "vn-climate",
    "Việt Nam nằm chủ yếu trong đới khí hậu nào?",
    "Nhiệt đới",
    [
      "Hàn đới",
      "Cực đới",
      "Đài nguyên",
    ],
    "Vị trí địa lý khiến Việt Nam nằm chủ yếu trong khu vực khí hậu nhiệt đới.",
  );

  addQuestion(
    "geo-vn-climate-048-02",
    "vn-climate",
    "Độ ẩm không khí ở Việt Nam nhìn chung có đặc điểm nào?",
    "Khá cao",
    [
      "Luôn bằng 0%",
      "Cực thấp quanh năm",
      "Không có hơi nước",
    ],
    "Khí hậu nhiệt đới ẩm và ảnh hưởng của biển khiến độ ẩm không khí nhìn chung khá cao.",
  );

  addQuestion(
    "geo-vn-climate-048-03",
    "vn-climate",
    "Gió mùa Đông Bắc ảnh hưởng rõ nhất đến khu vực nào?",
    "Miền Bắc",
    [
      "Cực Nam duy nhất",
      "Giữa Biển Đông duy nhất",
      "Xích đạo",
    ],
    "Gió mùa Đông Bắc ảnh hưởng rõ rệt đến khí hậu miền Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-climate-048-04",
    "vn-climate",
    "Mùa đông miền Bắc thường có đặc điểm nào so với miền Nam?",
    "Lạnh hơn",
    [
      "Nóng hơn nhiều",
      "Giống hoàn toàn",
      "Luôn có tuyết",
    ],
    "Miền Bắc chịu tác động rõ của gió mùa Đông Bắc nên mùa đông lạnh hơn miền Nam.",
  );

  addQuestion(
    "geo-vn-climate-048-05",
    "vn-climate",
    "Miền Nam Việt Nam thường có hai mùa chính nào?",
    "Mùa mưa và mùa khô",
    [
      "Mùa băng và mùa tuyết",
      "Mùa cực quang và mùa tối",
      "Mùa đông và mùa băng",
    ],
    "Khí hậu miền Nam phân hóa khá rõ thành mùa mưa và mùa khô.",
  );

  addQuestion(
    "geo-vn-climate-048-06",
    "vn-climate",
    "Biển Đông có tác động nào đến khí hậu Việt Nam?",
    "Tăng tính ẩm của khí hậu",
    [
      "Làm khí hậu hoàn toàn khô hạn",
      "Biến Việt Nam thành vùng cực",
      "Loại bỏ hoàn toàn lượng mưa",
    ],
    "Biển Đông cung cấp nguồn ẩm đáng kể cho các khối khí ảnh hưởng đến Việt Nam.",
  );

  /* =====================================================
     49. ĐẤT VÀ NÔNG NGHIỆP
  ===================================================== */

  addQuestion(
    "geo-vn-soil-049-01",
    "vn-soils",
    "Đất phù sa tập trung nhiều ở khu vực nào?",
    "Các đồng bằng",
    [
      "Đỉnh núi cao",
      "Ngoài khơi xa",
      "Vùng băng",
    ],
    "Các hệ thống sông bồi đắp lượng phù sa lớn cho nhiều vùng đồng bằng.",
  );

  addQuestion(
    "geo-vn-soil-049-02",
    "vn-soils",
    "Đất phù sa thuận lợi cho hoạt động nào?",
    "Trồng trọt",
    [
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
      "Khai thác dầu ngoài khơi",
    ],
    "Đất phù sa ở nhiều đồng bằng có độ phì thích hợp cho nhiều loại cây trồng.",
  );

  addQuestion(
    "geo-vn-soil-049-03",
    "vn-soils",
    "Đất đỏ bazan tập trung đáng kể ở khu vực nào?",
    "Tây Nguyên",
    [
      "Vịnh Bắc Bộ",
      "Ngoài khơi Hoàng Sa",
      "Đồng bằng sông Hồng duy nhất",
    ],
    "Tây Nguyên có diện tích đáng kể đất bazan.",
  );

  addQuestion(
    "geo-vn-soil-049-04",
    "vn-soils",
    "Đất bazan thích hợp với nhóm cây nào?",
    "Cây công nghiệp lâu năm",
    [
      "Rêu vùng cực",
      "Thực vật đài nguyên",
      "Cây sống trên băng",
    ],
    "Đất bazan thích hợp với nhiều cây công nghiệp lâu năm như cà phê và cao su.",
  );

  addQuestion(
    "geo-vn-soil-049-05",
    "vn-soils",
    "Cây cà phê được trồng tập trung nổi bật ở vùng nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Vịnh Bắc Bộ",
      "Các đảo ngoài khơi",
    ],
    "Tây Nguyên là vùng trồng cà phê nổi bật của Việt Nam.",
  );

  addQuestion(
    "geo-vn-soil-049-06",
    "vn-soils",
    "Cây cao su được trồng nhiều ở vùng nào của Việt Nam?",
    "Đông Nam Bộ",
    [
      "Tây Bắc duy nhất",
      "Vịnh Bắc Bộ",
      "Các đảo san hô",
    ],
    "Đông Nam Bộ có điều kiện đất và khí hậu thuận lợi cho cây cao su.",
  );

  /* =====================================================
     50. DÂN CƯ VÀ ĐÔ THỊ
  ===================================================== */

  addQuestion(
    "geo-vn-population-050-01",
    "vn-population",
    "Dân cư Việt Nam tập trung đông ở khu vực nào?",
    "Đồng bằng và đô thị",
    [
      "Các đỉnh núi cao",
      "Ngoài khơi xa",
      "Các khu vực không có nguồn nước",
    ],
    "Các đồng bằng và đô thị có điều kiện thuận lợi hơn cho cư trú và hoạt động kinh tế.",
  );

  addQuestion(
    "geo-vn-population-050-02",
    "vn-population",
    "Vùng núi cao thường có mật độ dân số như thế nào so với đồng bằng?",
    "Thấp hơn",
    [
      "Luôn cao hơn",
      "Hoàn toàn giống nhau",
      "Luôn đông nhất cả nước",
    ],
    "Địa hình hiểm trở và điều kiện giao thông khó khăn khiến nhiều vùng núi có mật độ dân số thấp hơn đồng bằng.",
  );

  addQuestion(
    "geo-vn-population-050-03",
    "vn-population",
    "Hà Nội nằm ở khu vực nào?",
    "Miền Bắc",
    [
      "Tây Nguyên",
      "Tây Nam Bộ",
      "Cực Nam",
    ],
    "Hà Nội nằm ở miền Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-population-050-04",
    "vn-population",
    "Thành phố Hồ Chí Minh nằm ở vùng nào?",
    "Đông Nam Bộ",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Bắc Trung Bộ",
    ],
    "Thành phố Hồ Chí Minh thuộc vùng Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-population-050-05",
    "vn-population",
    "Đà Nẵng là đô thị lớn nằm ở khu vực nào?",
    "Miền Trung",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nam Bộ",
    ],
    "Đà Nẵng là một đô thị lớn của miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-population-050-06",
    "vn-population",
    "Cần Thơ là đô thị lớn của vùng nào?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Cần Thơ là một trung tâm đô thị và kinh tế quan trọng của Đồng bằng sông Cửu Long.",
  );

    /* =====================================================
     51. VÙNG TÂY BẮC
  ===================================================== */

  addQuestion(
    "geo-vn-northwest-051-01",
    "vn-regions",
    "Vùng Tây Bắc Việt Nam nổi bật với dạng địa hình nào?",
    "Núi cao và địa hình chia cắt mạnh",
    [
      "Đồng bằng thấp rộng lớn",
      "Sa mạc cát",
      "Đồng bằng ven biển liên tục",
    ],
    "Tây Bắc là khu vực có địa hình núi cao và bị chia cắt mạnh.",
  );

  addQuestion(
    "geo-vn-northwest-051-02",
    "vn-regions",
    "Dãy núi nổi tiếng nằm ở vùng Tây Bắc là dãy nào?",
    "Hoàng Liên Sơn",
    [
      "Đông Triều",
      "Bạch Mã",
      "Tam Điệp",
    ],
    "Hoàng Liên Sơn là dãy núi lớn và cao nổi bật của vùng Tây Bắc.",
  );

  addQuestion(
    "geo-vn-northwest-051-03",
    "vn-regions",
    "Đỉnh Fansipan nằm trong khu vực địa lý nào?",
    "Tây Bắc",
    [
      "Đông Nam Bộ",
      "Đồng bằng sông Cửu Long",
      "Duyên hải Nam Trung Bộ",
    ],
    "Fansipan thuộc dãy Hoàng Liên Sơn ở vùng Tây Bắc.",
  );

  addQuestion(
    "geo-vn-northwest-051-04",
    "vn-regions",
    "Sông nào có tiềm năng thủy điện rất lớn ở vùng Tây Bắc?",
    "Sông Đà",
    [
      "Sông Hàn",
      "Sông Hương",
      "Sông Sài Gòn",
    ],
    "Sông Đà có lưu lượng nước lớn và địa hình dốc, tạo tiềm năng thủy điện lớn.",
  );

  addQuestion(
    "geo-vn-northwest-051-05",
    "vn-regions",
    "Cao nguyên Mộc Châu nổi tiếng với hoạt động nông nghiệp nào?",
    "Trồng chè và chăn nuôi bò sữa",
    [
      "Trồng cây ngập mặn",
      "Nuôi tôm nước mặn ngoài khơi",
      "Trồng cây vùng sa mạc",
    ],
    "Khí hậu và địa hình Mộc Châu thuận lợi cho trồng chè và chăn nuôi bò sữa.",
  );

  addQuestion(
    "geo-vn-northwest-051-06",
    "vn-regions",
    "Điện Biên Phủ nằm ở khu vực nào của Việt Nam?",
    "Tây Bắc",
    [
      "Đông Nam Bộ",
      "Tây Nam Bộ",
      "Duyên hải Nam Trung Bộ",
    ],
    "Điện Biên nằm ở khu vực Tây Bắc Việt Nam.",
  );

  /* =====================================================
     52. VÙNG ĐÔNG BẮC
  ===================================================== */

  addQuestion(
    "geo-vn-northeast-052-01",
    "vn-regions",
    "Vùng Đông Bắc Việt Nam có đường biên giới dài với quốc gia nào?",
    "Trung Quốc",
    [
      "Thái Lan",
      "Malaysia",
      "Singapore",
    ],
    "Nhiều tỉnh vùng Đông Bắc có đường biên giới đất liền với Trung Quốc.",
  );

  addQuestion(
    "geo-vn-northeast-052-02",
    "vn-regions",
    "Quảng Ninh thuộc khu vực địa lý nào?",
    "Đông Bắc",
    [
      "Tây Nguyên",
      "Đông Nam Bộ",
      "Tây Nam Bộ",
    ],
    "Quảng Ninh nằm ở khu vực Đông Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-northeast-052-03",
    "vn-regions",
    "Loại khoáng sản nổi tiếng của Quảng Ninh là gì?",
    "Than đá",
    [
      "Kim cương",
      "Uranium duy nhất",
      "Muối kali duy nhất",
    ],
    "Quảng Ninh là khu vực khai thác than đá quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-northeast-052-04",
    "vn-regions",
    "Thác Bản Giốc nằm ở tỉnh nào?",
    "Cao Bằng",
    [
      "Cà Mau",
      "Đồng Nai",
      "Bình Dương",
    ],
    "Thác Bản Giốc nằm ở tỉnh Cao Bằng.",
  );

  addQuestion(
    "geo-vn-northeast-052-05",
    "vn-regions",
    "Cao nguyên đá Đồng Văn nằm ở tỉnh nào?",
    "Hà Giang",
    [
      "Bến Tre",
      "Long An",
      "Tây Ninh",
    ],
    "Cao nguyên đá Đồng Văn nằm ở tỉnh Hà Giang.",
  );

  addQuestion(
    "geo-vn-northeast-052-06",
    "vn-regions",
    "Địa hình karst ở vùng Đông Bắc thường gắn với loại đá nào?",
    "Đá vôi",
    [
      "Băng",
      "Than bùn",
      "San hô ngoài khơi",
    ],
    "Nhiều khu vực Đông Bắc có địa hình karst phát triển trên nền đá vôi.",
  );

  /* =====================================================
     53. ĐỒNG BẰNG SÔNG HỒNG
  ===================================================== */

  addQuestion(
    "geo-vn-red-delta-053-01",
    "vn-regions",
    "Đồng bằng sông Hồng được bồi đắp chủ yếu bởi hệ thống sông nào?",
    "Sông Hồng và sông Thái Bình",
    [
      "Sông Tiền và sông Hậu",
      "Sông Đồng Nai và sông Bé",
      "Sông Hương và sông Thu Bồn",
    ],
    "Đồng bằng sông Hồng được hình thành và bồi đắp chủ yếu bởi hệ thống sông Hồng và sông Thái Bình.",
  );

  addQuestion(
    "geo-vn-red-delta-053-02",
    "vn-regions",
    "Trung tâm đô thị lớn nhất của Đồng bằng sông Hồng là thành phố nào?",
    "Hà Nội",
    [
      "Đà Lạt",
      "Buôn Ma Thuột",
      "Cà Mau",
    ],
    "Hà Nội là trung tâm đô thị, kinh tế và chính trị lớn của vùng Đồng bằng sông Hồng.",
  );

  addQuestion(
    "geo-vn-red-delta-053-03",
    "vn-regions",
    "Đồng bằng sông Hồng có thế mạnh truyền thống nổi bật về loại cây lương thực nào?",
    "Lúa",
    [
      "Cà phê",
      "Cao su",
      "Hồ tiêu duy nhất",
    ],
    "Điều kiện đất phù sa và nguồn nước thuận lợi cho sản xuất lúa ở Đồng bằng sông Hồng.",
  );

  addQuestion(
    "geo-vn-red-delta-053-04",
    "vn-regions",
    "Mật độ dân số của Đồng bằng sông Hồng nhìn chung có đặc điểm nào?",
    "Cao",
    [
      "Rất thấp",
      "Hầu như không có dân",
      "Thấp nhất ở mọi khu vực",
    ],
    "Đồng bằng sông Hồng là một trong những khu vực tập trung dân cư đông của Việt Nam.",
  );

  addQuestion(
    "geo-vn-red-delta-053-05",
    "vn-regions",
    "Hải Phòng có lợi thế nổi bật về loại hình giao thông nào?",
    "Đường biển",
    [
      "Đường băng trên tuyết",
      "Đường xuyên sa mạc",
      "Đường sông băng",
    ],
    "Vị trí ven biển giúp Hải Phòng phát triển hệ thống cảng và vận tải biển.",
  );

  addQuestion(
    "geo-vn-red-delta-053-06",
    "vn-regions",
    "Hệ thống đê sông phát triển mạnh ở Đồng bằng sông Hồng chủ yếu nhằm mục đích nào?",
    "Phòng chống lũ",
    [
      "Ngăn tuyết lở",
      "Ngăn núi lửa",
      "Chống bão cát sa mạc",
    ],
    "Hệ thống đê có vai trò quan trọng trong phòng chống lũ và bảo vệ khu vực dân cư, sản xuất.",
  );

  /* =====================================================
     54. BẮC TRUNG BỘ
  ===================================================== */

  addQuestion(
    "geo-vn-north-central-054-01",
    "vn-regions",
    "Bắc Trung Bộ có đặc điểm lãnh thổ nổi bật nào?",
    "Hẹp ngang và kéo dài",
    [
      "Có dạng hình tròn",
      "Hoàn toàn là đồng bằng",
      "Không giáp biển",
    ],
    "Nhiều khu vực Bắc Trung Bộ có lãnh thổ hẹp theo chiều Đông - Tây và kéo dài theo chiều Bắc - Nam.",
  );

  addQuestion(
    "geo-vn-north-central-054-02",
    "vn-regions",
    "Phía đông của Bắc Trung Bộ giáp vùng biển nào?",
    "Biển Đông",
    [
      "Biển Đen",
      "Biển Baltic",
      "Biển Caspi",
    ],
    "Bắc Trung Bộ có đường bờ biển hướng ra Biển Đông.",
  );

  addQuestion(
    "geo-vn-north-central-054-03",
    "vn-regions",
    "Phong Nha - Kẻ Bàng nổi tiếng với dạng địa hình nào?",
    "Karst đá vôi và hang động",
    [
      "Sông băng",
      "Sa mạc",
      "Đài nguyên",
    ],
    "Phong Nha - Kẻ Bàng nổi tiếng với địa hình karst và hệ thống hang động.",
  );

  addQuestion(
    "geo-vn-north-central-054-04",
    "vn-regions",
    "Sông Mã chảy qua tỉnh nào trước khi đổ ra biển?",
    "Thanh Hóa",
    [
      "Cà Mau",
      "Đồng Nai",
      "Bình Phước",
    ],
    "Sông Mã chảy qua Thanh Hóa và đổ ra biển tại khu vực này.",
  );

  addQuestion(
    "geo-vn-north-central-054-05",
    "vn-regions",
    "Gió phơn khô nóng có thể ảnh hưởng mạnh đến khu vực nào?",
    "Bắc Trung Bộ",
    [
      "Ngoài khơi xa duy nhất",
      "Đồng bằng sông Cửu Long duy nhất",
      "Vùng biển sâu",
    ],
    "Bắc Trung Bộ là một trong những khu vực chịu ảnh hưởng đáng kể của gió phơn khô nóng.",
  );

  addQuestion(
    "geo-vn-north-central-054-06",
    "vn-regions",
    "Bắc Trung Bộ thường chịu ảnh hưởng đáng kể của thiên tai nào vào mùa mưa bão?",
    "Bão và lũ",
    [
      "Bão tuyết",
      "Núi lửa phun hàng ngày",
      "Băng trôi",
    ],
    "Vị trí ven biển và điều kiện địa hình khiến Bắc Trung Bộ thường chịu ảnh hưởng của bão và lũ.",
  );

  /* =====================================================
     55. DUYÊN HẢI NAM TRUNG BỘ
  ===================================================== */

  addQuestion(
    "geo-vn-south-central-055-01",
    "vn-regions",
    "Duyên hải Nam Trung Bộ có lợi thế nổi bật nào để phát triển kinh tế biển?",
    "Có nhiều vũng, vịnh và bờ biển dài",
    [
      "Có nhiều sông băng",
      "Có khí hậu cực đới",
      "Không tiếp giáp biển",
    ],
    "Đường bờ biển cùng nhiều vũng, vịnh tạo điều kiện phát triển các ngành kinh tế biển.",
  );

  addQuestion(
    "geo-vn-south-central-055-02",
    "vn-regions",
    "Vịnh Cam Ranh thuộc tỉnh nào?",
    "Khánh Hòa",
    [
      "Hà Giang",
      "Lào Cai",
      "Điện Biên",
    ],
    "Vịnh Cam Ranh nằm ở tỉnh Khánh Hòa.",
  );

  addQuestion(
    "geo-vn-south-central-055-03",
    "vn-regions",
    "Thành phố Nha Trang thuộc tỉnh nào?",
    "Khánh Hòa",
    [
      "Đắk Nông",
      "Gia Lai",
      "Kon Tum",
    ],
    "Nha Trang là thành phố thuộc tỉnh Khánh Hòa.",
  );

  addQuestion(
    "geo-vn-south-central-055-04",
    "vn-regions",
    "Hoạt động kinh tế nào có nhiều điều kiện phát triển ở vùng biển Nam Trung Bộ?",
    "Đánh bắt và nuôi trồng thủy sản",
    [
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
      "Trồng cây đài nguyên",
    ],
    "Nguồn lợi biển và đường bờ biển tạo điều kiện cho đánh bắt và nuôi trồng thủy sản.",
  );

  addQuestion(
    "geo-vn-south-central-055-05",
    "vn-regions",
    "Ninh Thuận và Bình Thuận có điều kiện thuận lợi để phát triển nguồn năng lượng nào?",
    "Điện gió và điện mặt trời",
    [
      "Điện từ băng tan",
      "Điện thủy triều Bắc Cực duy nhất",
      "Năng lượng từ tuyết",
    ],
    "Nắng nhiều và điều kiện gió thuận lợi tạo tiềm năng phát triển điện gió và điện mặt trời.",
  );

  addQuestion(
    "geo-vn-south-central-055-06",
    "vn-regions",
    "Khí hậu một số khu vực Nam Trung Bộ có đặc điểm nào nổi bật?",
    "Khô hạn hơn nhiều khu vực khác",
    [
      "Luôn có tuyết",
      "Lạnh quanh năm",
      "Mưa liên tục quanh năm ở mọi nơi",
    ],
    "Một số khu vực Nam Trung Bộ, đặc biệt Ninh Thuận - Bình Thuận, có khí hậu tương đối khô hạn.",
  );

  /* =====================================================
     56. TÂY NGUYÊN
  ===================================================== */

  addQuestion(
    "geo-vn-central-highlands-056-01",
    "vn-regions",
    "Địa hình đặc trưng của Tây Nguyên là gì?",
    "Các cao nguyên",
    [
      "Đồng bằng châu thổ rộng lớn",
      "Sông băng",
      "Quần đảo san hô",
    ],
    "Tây Nguyên nổi bật với hệ thống các cao nguyên.",
  );

  addQuestion(
    "geo-vn-central-highlands-056-02",
    "vn-regions",
    "Loại đất có ý nghĩa đặc biệt đối với nông nghiệp Tây Nguyên là gì?",
    "Đất đỏ bazan",
    [
      "Đất băng",
      "Đất đài nguyên",
      "Đất đáy đại dương",
    ],
    "Đất đỏ bazan tạo điều kiện thuận lợi cho nhiều cây công nghiệp lâu năm.",
  );

  addQuestion(
    "geo-vn-central-highlands-056-03",
    "vn-regions",
    "Cây công nghiệp nổi bật nhất gắn với Tây Nguyên là cây nào?",
    "Cà phê",
    [
      "Lúa mì vùng lạnh",
      "Cây ô liu Địa Trung Hải",
      "Rêu Bắc Cực",
    ],
    "Tây Nguyên là vùng sản xuất cà phê quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-central-highlands-056-04",
    "vn-regions",
    "Tây Nguyên có thế mạnh phát triển thủy điện nhờ đặc điểm nào?",
    "Địa hình cao và nhiều hệ thống sông",
    [
      "Có nhiều sông băng",
      "Có thủy triều rất lớn trên cao nguyên",
      "Hoàn toàn không có sông",
    ],
    "Địa hình cao nguyên và hệ thống sông tạo tiềm năng đáng kể cho thủy điện.",
  );

  addQuestion(
    "geo-vn-central-highlands-056-05",
    "vn-regions",
    "Buôn Ma Thuột là đô thị nổi tiếng của tỉnh nào?",
    "Đắk Lắk",
    [
      "Cao Bằng",
      "Nam Định",
      "Thái Bình",
    ],
    "Buôn Ma Thuột là trung tâm đô thị lớn của tỉnh Đắk Lắk.",
  );

  addQuestion(
    "geo-vn-central-highlands-056-06",
    "vn-regions",
    "Tây Nguyên có giáp trực tiếp với Biển Đông không?",
    "Không",
    [
      "Có, toàn bộ phía đông đều là biển",
      "Có, nhưng chỉ vào mùa mưa",
      "Có, vì Tây Nguyên là một quần đảo",
    ],
    "Tây Nguyên là vùng nằm trong nội địa và không trực tiếp giáp biển.",
  );

  /* =====================================================
     57. ĐÔNG NAM BỘ
  ===================================================== */

  addQuestion(
    "geo-vn-southeast-057-01",
    "vn-regions",
    "Thành phố Hồ Chí Minh thuộc vùng nào?",
    "Đông Nam Bộ",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Thành phố Hồ Chí Minh thuộc vùng Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-southeast-057-02",
    "vn-regions",
    "Đông Nam Bộ nổi bật với mức độ phát triển của ngành nào?",
    "Công nghiệp và dịch vụ",
    [
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
      "Lâm nghiệp vùng cực",
    ],
    "Đông Nam Bộ là một trong những vùng có hoạt động công nghiệp và dịch vụ phát triển mạnh.",
  );

  addQuestion(
    "geo-vn-southeast-057-03",
    "vn-regions",
    "Cây công nghiệp lâu năm được trồng nhiều ở Đông Nam Bộ là cây nào?",
    "Cao su",
    [
      "Rêu",
      "Lúa mì vùng cực",
      "Thông lãnh nguyên",
    ],
    "Điều kiện đất và khí hậu của Đông Nam Bộ thuận lợi cho cây cao su.",
  );

  addQuestion(
    "geo-vn-southeast-057-04",
    "vn-regions",
    "Hệ thống sông quan trọng của Đông Nam Bộ là hệ thống nào?",
    "Sông Đồng Nai",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Cả",
    ],
    "Hệ thống sông Đồng Nai có vai trò quan trọng đối với Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-southeast-057-05",
    "vn-regions",
    "Tỉnh Tây Ninh giáp quốc gia nào?",
    "Campuchia",
    [
      "Trung Quốc",
      "Myanmar",
      "Malaysia",
    ],
    "Tây Ninh có đường biên giới đất liền với Campuchia.",
  );

  addQuestion(
    "geo-vn-southeast-057-06",
    "vn-regions",
    "Núi Bà Đen thuộc tỉnh nào?",
    "Tây Ninh",
    [
      "Cao Bằng",
      "Lào Cai",
      "Quảng Ninh",
    ],
    "Núi Bà Đen là địa danh nổi tiếng của tỉnh Tây Ninh.",
  );

  /* =====================================================
     58. ĐỒNG BẰNG SÔNG CỬU LONG
  ===================================================== */

  addQuestion(
    "geo-vn-mekong-058-01",
    "vn-regions",
    "Đồng bằng sông Cửu Long được bồi đắp chủ yếu bởi hệ thống sông nào?",
    "Sông Mê Công",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Cả",
    ],
    "Đồng bằng sông Cửu Long được hình thành và bồi đắp chủ yếu bởi hệ thống sông Mê Công.",
  );

  addQuestion(
    "geo-vn-mekong-058-02",
    "vn-regions",
    "Hai nhánh sông lớn của hệ thống Mê Công ở Việt Nam là gì?",
    "Sông Tiền và sông Hậu",
    [
      "Sông Hồng và sông Đà",
      "Sông Mã và sông Chu",
      "Sông Hương và sông Bồ",
    ],
    "Sông Tiền và sông Hậu là hai nhánh lớn của hệ thống Mê Công ở Việt Nam.",
  );

  addQuestion(
    "geo-vn-mekong-058-03",
    "vn-regions",
    "Đồng bằng sông Cửu Long có thế mạnh đặc biệt về sản xuất sản phẩm nào?",
    "Lúa gạo",
    [
      "Lúa mì vùng lạnh",
      "Ô liu",
      "Rêu vùng cực",
    ],
    "Đồng bằng sông Cửu Long là vùng sản xuất lúa gạo rất quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-mekong-058-04",
    "vn-regions",
    "Ngành nào phát triển mạnh nhờ hệ thống sông ngòi và vùng nước rộng lớn ở Đồng bằng sông Cửu Long?",
    "Nuôi trồng thủy sản",
    [
      "Khai thác than hầm lò",
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
    ],
    "Hệ thống sông ngòi và điều kiện mặt nước thuận lợi cho nuôi trồng thủy sản.",
  );

  addQuestion(
    "geo-vn-mekong-058-05",
    "vn-regions",
    "Thành phố lớn đóng vai trò trung tâm của Đồng bằng sông Cửu Long là thành phố nào?",
    "Cần Thơ",
    [
      "Lào Cai",
      "Hà Giang",
      "Cao Bằng",
    ],
    "Cần Thơ là một trung tâm kinh tế và đô thị quan trọng của Đồng bằng sông Cửu Long.",
  );

  addQuestion(
    "geo-vn-mekong-058-06",
    "vn-regions",
    "Thách thức tự nhiên đáng chú ý đối với Đồng bằng sông Cửu Long vào mùa khô là gì?",
    "Xâm nhập mặn",
    [
      "Bão tuyết",
      "Sông băng mở rộng",
      "Núi lửa hoạt động",
    ],
    "Vào mùa khô, xâm nhập mặn có thể ảnh hưởng đáng kể đến nhiều khu vực của Đồng bằng sông Cửu Long.",
  );

  /* =====================================================
     59. CAO NGUYÊN VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-plateau-059-01",
    "vn-plateaus",
    "Cao nguyên Mộc Châu nằm ở khu vực nào?",
    "Tây Bắc",
    [
      "Đông Nam Bộ",
      "Tây Nam Bộ",
      "Ven biển Nam Trung Bộ",
    ],
    "Cao nguyên Mộc Châu nằm ở vùng Tây Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-plateau-059-02",
    "vn-plateaus",
    "Mộc Châu nổi tiếng với sản phẩm nông nghiệp nào?",
    "Chè",
    [
      "Dừa nước duy nhất",
      "Cây đước",
      "Rong biển",
    ],
    "Điều kiện khí hậu và địa hình Mộc Châu thuận lợi cho phát triển cây chè.",
  );

  addQuestion(
    "geo-vn-plateau-059-03",
    "vn-plateaus",
    "Cao nguyên Lâm Viên thuộc khu vực nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Đông Bắc",
      "Đồng bằng sông Cửu Long",
    ],
    "Cao nguyên Lâm Viên thuộc khu vực Tây Nguyên.",
  );

  addQuestion(
    "geo-vn-plateau-059-04",
    "vn-plateaus",
    "Thành phố Đà Lạt nằm trên cao nguyên nào?",
    "Lâm Viên",
    [
      "Mộc Châu",
      "Đồng Văn",
      "Bắc Hà",
    ],
    "Đà Lạt nằm trên cao nguyên Lâm Viên.",
  );

  addQuestion(
    "geo-vn-plateau-059-05",
    "vn-plateaus",
    "Khí hậu Đà Lạt mát mẻ hơn nhiều vùng xung quanh chủ yếu do yếu tố nào?",
    "Độ cao địa hình",
    [
      "Nằm ở Bắc Cực",
      "Có sông băng bao quanh",
      "Nằm dưới mực nước biển",
    ],
    "Độ cao của cao nguyên Lâm Viên góp phần làm khí hậu Đà Lạt mát mẻ.",
  );

  addQuestion(
    "geo-vn-plateau-059-06",
    "vn-plateaus",
    "Cao nguyên đá Đồng Văn có đặc điểm địa chất nổi bật nào?",
    "Nhiều đá vôi",
    [
      "Phủ băng quanh năm",
      "Hoàn toàn là cát biển",
      "Chủ yếu là san hô sống",
    ],
    "Cao nguyên đá Đồng Văn nổi bật với địa hình và cảnh quan đá vôi.",
  );

  /* =====================================================
     60. SUY LUẬN ĐỊA LÝ VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-reasoning-060-01",
    "vn-reasoning",
    "Một khu vực có đất đỏ bazan rộng, khí hậu nhiệt đới và trồng nhiều cà phê. Khu vực đó nhiều khả năng thuộc vùng nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Vịnh Bắc Bộ",
      "Ven biển Hải Phòng",
    ],
    "Đất đỏ bazan và cây cà phê là những đặc điểm nổi bật gắn với Tây Nguyên.",
  );

  addQuestion(
    "geo-vn-reasoning-060-02",
    "vn-reasoning",
    "Một vùng có mạng lưới sông ngòi dày, địa hình thấp và sản xuất nhiều lúa gạo, thủy sản. Vùng đó nhiều khả năng là vùng nào?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Đồng bằng sông Cửu Long có địa hình thấp, nhiều sông ngòi và thế mạnh lớn về lúa gạo, thủy sản.",
  );

  addQuestion(
    "geo-vn-reasoning-060-03",
    "vn-reasoning",
    "Nếu muốn phát triển thủy điện quy mô lớn, khu vực nào thường thuận lợi hơn?",
    "Vùng núi có sông dốc và nhiều nước",
    [
      "Đồng bằng cực kỳ bằng phẳng",
      "Bãi cát ven biển không có sông",
      "Khu vực không có nguồn nước",
    ],
    "Thủy điện cần nguồn nước và chênh lệch độ cao để khai thác năng lượng dòng chảy.",
  );

  addQuestion(
    "geo-vn-reasoning-060-04",
    "vn-reasoning",
    "Một tỉnh có bờ biển dài và nhiều vũng vịnh thường có lợi thế trực tiếp để phát triển ngành nào?",
    "Kinh tế biển",
    [
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
      "Nông nghiệp vùng cực",
    ],
    "Bờ biển và các vũng vịnh tạo điều kiện phát triển cảng biển, thủy sản và du lịch.",
  );

  addQuestion(
    "geo-vn-reasoning-060-05",
    "vn-reasoning",
    "Nếu một khu vực miền núi có mưa rất lớn trong thời gian ngắn, nguy cơ thiên tai nào thường tăng cao?",
    "Lũ quét và sạt lở đất",
    [
      "Bão cát",
      "Băng trôi",
      "Hạn hán ngay lập tức",
    ],
    "Mưa lớn trên địa hình dốc có thể gây dòng chảy mạnh, làm tăng nguy cơ lũ quét và sạt lở.",
  );

  addQuestion(
    "geo-vn-reasoning-060-06",
    "vn-reasoning",
    "Một khu vực ven biển có nhiều nắng, gió mạnh và ổn định có tiềm năng phát triển tốt hai nguồn năng lượng nào?",
    "Điện gió và điện mặt trời",
    [
      "Điện than và điện dầu",
      "Điện từ băng và tuyết",
      "Điện từ cây trồng và đá vôi",
    ],
    "Nắng nhiều thuận lợi cho điện mặt trời, còn gió mạnh và ổn định thuận lợi cho điện gió.",
  );

    /* =====================================================
     61. TỈNH THÀNH VÀ ĐỊA DANH MIỀN BẮC
  ===================================================== */

  addQuestion(
    "geo-vn-provinces-061-01",
    "vn-provinces",
    "Thành phố Hạ Long thuộc tỉnh nào của Việt Nam?",
    "Quảng Ninh",
    [
      "Hải Dương",
      "Ninh Bình",
      "Thanh Hóa",
    ],
    "Thành phố Hạ Long thuộc tỉnh Quảng Ninh và nằm bên bờ vịnh Hạ Long.",
  );

  addQuestion(
    "geo-vn-provinces-061-02",
    "vn-provinces",
    "Thành phố Sa Pa nằm ở tỉnh nào?",
    "Lào Cai",
    [
      "Cao Bằng",
      "Bắc Kạn",
      "Tuyên Quang",
    ],
    "Sa Pa là địa danh du lịch miền núi nổi tiếng thuộc tỉnh Lào Cai.",
  );

  addQuestion(
    "geo-vn-provinces-061-03",
    "vn-provinces",
    "Thành phố Điện Biên Phủ thuộc tỉnh nào?",
    "Điện Biên",
    [
      "Lai Châu",
      "Sơn La",
      "Lào Cai",
    ],
    "Điện Biên Phủ là thành phố tỉnh lỵ của tỉnh Điện Biên.",
  );

  addQuestion(
    "geo-vn-provinces-061-04",
    "vn-provinces",
    "Hồ Ba Bể nằm ở tỉnh nào?",
    "Bắc Kạn",
    [
      "Hà Nam",
      "Nam Định",
      "Thái Bình",
    ],
    "Hồ Ba Bể là hồ nước ngọt tự nhiên nổi tiếng thuộc tỉnh Bắc Kạn.",
  );

  addQuestion(
    "geo-vn-provinces-061-05",
    "vn-provinces",
    "Thác Bản Giốc nằm ở tỉnh nào của Việt Nam?",
    "Cao Bằng",
    [
      "Hòa Bình",
      "Phú Thọ",
      "Yên Bái",
    ],
    "Thác Bản Giốc nằm ở tỉnh Cao Bằng, gần biên giới Việt Nam - Trung Quốc.",
  );

  addQuestion(
    "geo-vn-provinces-061-06",
    "vn-provinces",
    "Cao nguyên đá Đồng Văn thuộc tỉnh nào?",
    "Hà Giang",
    [
      "Hải Dương",
      "Hưng Yên",
      "Bắc Ninh",
    ],
    "Cao nguyên đá Đồng Văn là một địa danh địa chất nổi tiếng của tỉnh Hà Giang.",
  );

  /* =====================================================
     62. SÔNG NGÒI MIỀN BẮC
  ===================================================== */

  addQuestion(
    "geo-vn-rivers-062-01",
    "vn-rivers",
    "Sông nào chảy qua thủ đô Hà Nội?",
    "Sông Hồng",
    [
      "Sông Tiền",
      "Sông Hậu",
      "Sông Vàm Cỏ",
    ],
    "Sông Hồng chảy qua Hà Nội và có vai trò quan trọng đối với Đồng bằng sông Hồng.",
  );

  addQuestion(
    "geo-vn-rivers-062-02",
    "vn-rivers",
    "Sông Đà là phụ lưu lớn của hệ thống sông nào?",
    "Sông Hồng",
    [
      "Sông Đồng Nai",
      "Sông Thu Bồn",
      "Sông Hương",
    ],
    "Sông Đà là một phụ lưu lớn và quan trọng của hệ thống sông Hồng.",
  );

  addQuestion(
    "geo-vn-rivers-062-03",
    "vn-rivers",
    "Nhà máy thủy điện Hòa Bình được xây dựng trên sông nào?",
    "Sông Đà",
    [
      "Sông Hương",
      "Sông Tiền",
      "Sông Hậu",
    ],
    "Nhà máy thủy điện Hòa Bình được xây dựng trên sông Đà.",
  );

  addQuestion(
    "geo-vn-rivers-062-04",
    "vn-rivers",
    "Nhà máy thủy điện Sơn La nằm trên dòng sông nào?",
    "Sông Đà",
    [
      "Sông Mã",
      "Sông Cả",
      "Sông Gianh",
    ],
    "Thủy điện Sơn La được xây dựng trên sông Đà.",
  );

  addQuestion(
    "geo-vn-rivers-062-05",
    "vn-rivers",
    "Hệ thống sông Thái Bình có vai trò quan trọng đối với vùng nào?",
    "Đồng bằng sông Hồng",
    [
      "Tây Nguyên",
      "Đông Nam Bộ",
      "Đồng bằng sông Cửu Long",
    ],
    "Hệ thống sông Thái Bình cùng hệ thống sông Hồng có vai trò quan trọng đối với Đồng bằng sông Hồng.",
  );

  addQuestion(
    "geo-vn-rivers-062-06",
    "vn-rivers",
    "Sông Lô thuộc hệ thống sông lớn nào ở miền Bắc?",
    "Hệ thống sông Hồng",
    [
      "Hệ thống sông Đồng Nai",
      "Hệ thống sông Mê Công",
      "Hệ thống sông Thu Bồn",
    ],
    "Sông Lô là một trong những sông thuộc hệ thống sông Hồng.",
  );

  /* =====================================================
     63. SÔNG NGÒI MIỀN TRUNG
  ===================================================== */

  addQuestion(
    "geo-vn-rivers-063-01",
    "vn-rivers",
    "Sông Hương chảy qua thành phố nào?",
    "Huế",
    [
      "Hải Phòng",
      "Cần Thơ",
      "Buôn Ma Thuột",
    ],
    "Sông Hương là dòng sông nổi tiếng chảy qua thành phố Huế.",
  );

  addQuestion(
    "geo-vn-rivers-063-02",
    "vn-rivers",
    "Sông Thu Bồn gắn liền với khu vực nào ở miền Trung?",
    "Quảng Nam",
    [
      "Hà Giang",
      "Cao Bằng",
      "Điện Biên",
    ],
    "Sông Thu Bồn là một trong những hệ thống sông quan trọng của tỉnh Quảng Nam.",
  );

  addQuestion(
    "geo-vn-rivers-063-03",
    "vn-rivers",
    "Sông Cả còn được gọi phổ biến bằng tên nào?",
    "Sông Lam",
    [
      "Sông Tiền",
      "Sông Hậu",
      "Sông Bé",
    ],
    "Sông Cả còn được gọi là sông Lam, chảy qua khu vực Bắc Trung Bộ.",
  );

  addQuestion(
    "geo-vn-rivers-063-04",
    "vn-rivers",
    "Sông Gianh nằm chủ yếu ở tỉnh nào?",
    "Quảng Bình",
    [
      "Bình Dương",
      "Đồng Nai",
      "Tây Ninh",
    ],
    "Sông Gianh là một dòng sông quan trọng của tỉnh Quảng Bình.",
  );

  addQuestion(
    "geo-vn-rivers-063-05",
    "vn-rivers",
    "Sông Trà Khúc chảy qua tỉnh nào?",
    "Quảng Ngãi",
    [
      "Lạng Sơn",
      "Hà Giang",
      "Bắc Kạn",
    ],
    "Sông Trà Khúc là một trong những con sông chính của tỉnh Quảng Ngãi.",
  );

  addQuestion(
    "geo-vn-rivers-063-06",
    "vn-rivers",
    "Đặc điểm phổ biến của nhiều con sông miền Trung Việt Nam là gì?",
    "Ngắn và dốc",
    [
      "Rất dài và chảy trên đồng bằng rộng",
      "Đóng băng quanh năm",
      "Không có sự thay đổi lưu lượng",
    ],
    "Do lãnh thổ miền Trung hẹp ngang và núi nằm gần biển, nhiều sông có đặc điểm ngắn và dốc.",
  );

  /* =====================================================
     64. SÔNG NGÒI NAM BỘ
  ===================================================== */

  addQuestion(
    "geo-vn-rivers-064-01",
    "vn-rivers",
    "Hai nhánh sông lớn của hệ thống Mê Công ở Việt Nam là gì?",
    "Sông Tiền và sông Hậu",
    [
      "Sông Đà và sông Lô",
      "Sông Mã và sông Chu",
      "Sông Hương và sông Bồ",
    ],
    "Khi vào Đồng bằng sông Cửu Long, hệ thống Mê Công có hai nhánh lớn là sông Tiền và sông Hậu.",
  );

  addQuestion(
    "geo-vn-rivers-064-02",
    "vn-rivers",
    "Sông Hậu chảy qua thành phố lớn nào ở Đồng bằng sông Cửu Long?",
    "Cần Thơ",
    [
      "Hà Nội",
      "Đà Lạt",
      "Thái Nguyên",
    ],
    "Sông Hậu chảy qua thành phố Cần Thơ.",
  );

  addQuestion(
    "geo-vn-rivers-064-03",
    "vn-rivers",
    "Hệ thống sông Đồng Nai có vai trò đặc biệt quan trọng đối với vùng nào?",
    "Đông Nam Bộ",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Bắc Trung Bộ",
    ],
    "Hệ thống sông Đồng Nai cung cấp nguồn nước và có vai trò kinh tế quan trọng đối với Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-rivers-064-04",
    "vn-rivers",
    "Hồ Dầu Tiếng nằm trên hệ thống sông nào?",
    "Sông Sài Gòn",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Hương",
    ],
    "Hồ Dầu Tiếng là hồ chứa lớn được xây dựng trên thượng nguồn sông Sài Gòn.",
  );

  addQuestion(
    "geo-vn-rivers-064-05",
    "vn-rivers",
    "Sông Vàm Cỏ gắn liền với khu vực nào của Việt Nam?",
    "Nam Bộ",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Vùng núi Hoàng Liên Sơn",
    ],
    "Hệ thống sông Vàm Cỏ nằm ở khu vực Nam Bộ.",
  );

  addQuestion(
    "geo-vn-rivers-064-06",
    "vn-rivers",
    "Mạng lưới sông ngòi, kênh rạch dày đặc là đặc điểm nổi bật của vùng nào?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Cao nguyên đá Đồng Văn",
      "Hoàng Liên Sơn",
    ],
    "Đồng bằng sông Cửu Long nổi bật với hệ thống sông ngòi và kênh rạch dày đặc.",
  );

  /* =====================================================
     65. ĐẢO VÀ QUẦN ĐẢO
  ===================================================== */

  addQuestion(
    "geo-vn-islands-065-01",
    "vn-islands",
    "Đảo Phú Quốc nằm trong vùng biển nào?",
    "Vịnh Thái Lan",
    [
      "Vịnh Bắc Bộ",
      "Biển Đỏ",
      "Vịnh Bengal",
    ],
    "Phú Quốc nằm trong vịnh Thái Lan ở phía Tây Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-islands-065-02",
    "vn-islands",
    "Huyện đảo Cô Tô thuộc tỉnh nào?",
    "Quảng Ninh",
    [
      "Lâm Đồng",
      "Đắk Lắk",
      "Bình Phước",
    ],
    "Cô Tô là huyện đảo thuộc tỉnh Quảng Ninh.",
  );

  addQuestion(
    "geo-vn-islands-065-03",
    "vn-islands",
    "Đảo Lý Sơn thuộc tỉnh nào?",
    "Quảng Ngãi",
    [
      "Hà Giang",
      "Sơn La",
      "Hòa Bình",
    ],
    "Lý Sơn là huyện đảo thuộc tỉnh Quảng Ngãi.",
  );

  addQuestion(
    "geo-vn-islands-065-04",
    "vn-islands",
    "Côn Đảo nằm ở vùng biển phía nào của Việt Nam?",
    "Phía Nam",
    [
      "Tây Bắc",
      "Cực Bắc",
      "Giữa vùng núi Đông Bắc",
    ],
    "Côn Đảo là quần đảo nằm ngoài khơi phía Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-islands-065-05",
    "vn-islands",
    "Quần đảo Hoàng Sa nằm ở vùng biển nào?",
    "Biển Đông",
    [
      "Biển Đen",
      "Biển Baltic",
      "Địa Trung Hải",
    ],
    "Quần đảo Hoàng Sa nằm trên Biển Đông.",
  );

  addQuestion(
    "geo-vn-islands-065-06",
    "vn-islands",
    "Quần đảo Trường Sa nằm ở vùng biển nào?",
    "Biển Đông",
    [
      "Biển Caspi",
      "Biển Đỏ",
      "Biển Bắc",
    ],
    "Quần đảo Trường Sa nằm trên Biển Đông.",
  );

  /* =====================================================
     66. VƯỜN QUỐC GIA
  ===================================================== */

  addQuestion(
    "geo-vn-nationalparks-066-01",
    "vn-national-parks",
    "Vườn quốc gia Cúc Phương nổi tiếng với hệ sinh thái nào?",
    "Rừng nhiệt đới",
    [
      "Sa mạc lạnh",
      "Đài nguyên",
      "Sông băng",
    ],
    "Cúc Phương bảo tồn hệ sinh thái rừng nhiệt đới và có mức độ đa dạng sinh học cao.",
  );

  addQuestion(
    "geo-vn-nationalparks-066-02",
    "vn-national-parks",
    "Vườn quốc gia Phong Nha - Kẻ Bàng nổi tiếng với hệ thống nào?",
    "Hang động đá vôi",
    [
      "Sông băng",
      "Núi lửa đang hoạt động",
      "Sa mạc cát",
    ],
    "Phong Nha - Kẻ Bàng nổi tiếng với hệ thống karst và hang động đá vôi.",
  );

  addQuestion(
    "geo-vn-nationalparks-066-03",
    "vn-national-parks",
    "Vườn quốc gia Ba Bể gắn liền với hồ tự nhiên nào?",
    "Hồ Ba Bể",
    [
      "Hồ Tây",
      "Hồ Xuân Hương",
      "Hồ Trị An",
    ],
    "Hồ Ba Bể là cảnh quan tự nhiên đặc biệt quan trọng của Vườn quốc gia Ba Bể.",
  );

  addQuestion(
    "geo-vn-nationalparks-066-04",
    "vn-national-parks",
    "Vườn quốc gia Cát Tiên nằm ở khu vực nào của Việt Nam?",
    "Phía Nam",
    [
      "Cực Bắc",
      "Tây Bắc",
      "Đông Bắc",
    ],
    "Vườn quốc gia Cát Tiên nằm ở khu vực phía Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-nationalparks-066-05",
    "vn-national-parks",
    "Vườn quốc gia Tràm Chim nổi tiếng với kiểu hệ sinh thái nào?",
    "Đất ngập nước",
    [
      "Sa mạc",
      "Băng nguyên",
      "Rừng lá kim vùng cực",
    ],
    "Tràm Chim bảo tồn hệ sinh thái đất ngập nước đặc trưng của Đồng Tháp Mười.",
  );

  addQuestion(
    "geo-vn-nationalparks-066-06",
    "vn-national-parks",
    "Vườn quốc gia Mũi Cà Mau nằm ở khu vực nào?",
    "Cực Nam Việt Nam",
    [
      "Cực Bắc Việt Nam",
      "Tây Bắc Việt Nam",
      "Vùng núi Đông Bắc",
    ],
    "Vườn quốc gia Mũi Cà Mau nằm ở khu vực cực Nam của Việt Nam.",
  );

  /* =====================================================
     67. NÚI VÀ ĐỈNH NÚI
  ===================================================== */

  addQuestion(
    "geo-vn-mountains-067-01",
    "vn-mountains",
    "Đỉnh Fansipan thuộc dãy núi nào?",
    "Hoàng Liên Sơn",
    [
      "Tam Đảo",
      "Bạch Mã",
      "Đông Triều",
    ],
    "Fansipan thuộc dãy Hoàng Liên Sơn.",
  );

  addQuestion(
    "geo-vn-mountains-067-02",
    "vn-mountains",
    "Fansipan nổi tiếng vì đặc điểm nào?",
    "Là đỉnh núi cao nhất Việt Nam",
    [
      "Là núi lửa đang hoạt động",
      "Là đảo lớn nhất Việt Nam",
      "Là điểm thấp nhất Việt Nam",
    ],
    "Fansipan là đỉnh núi cao nhất Việt Nam.",
  );

  addQuestion(
    "geo-vn-mountains-067-03",
    "vn-mountains",
    "Núi Bà Đen nằm ở tỉnh nào?",
    "Tây Ninh",
    [
      "Hà Nam",
      "Hưng Yên",
      "Thái Bình",
    ],
    "Núi Bà Đen là địa danh nổi tiếng của tỉnh Tây Ninh.",
  );

  addQuestion(
    "geo-vn-mountains-067-04",
    "vn-mountains",
    "Dãy Tam Đảo nằm chủ yếu ở khu vực nào của Việt Nam?",
    "Miền Bắc",
    [
      "Đồng bằng sông Cửu Long",
      "Cực Nam",
      "Ngoài khơi Nam Bộ",
    ],
    "Dãy Tam Đảo nằm ở khu vực miền Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-mountains-067-05",
    "vn-mountains",
    "Dãy Bạch Mã nằm ở khu vực nào?",
    "Miền Trung",
    [
      "Tây Nam Bộ",
      "Cực Bắc",
      "Giữa Đồng bằng sông Cửu Long",
    ],
    "Dãy Bạch Mã nằm ở miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-mountains-067-06",
    "vn-mountains",
    "Hướng núi nổi bật của dãy Hoàng Liên Sơn là hướng nào?",
    "Tây Bắc - Đông Nam",
    [
      "Đông - Tây hoàn toàn",
      "Bắc - Nam tuyệt đối",
      "Theo đường xích đạo",
    ],
    "Hoàng Liên Sơn có hướng địa hình chủ yếu là Tây Bắc - Đông Nam.",
  );

  /* =====================================================
     68. ĐÈO NỔI TIẾNG
  ===================================================== */

  addQuestion(
    "geo-vn-passes-068-01",
    "vn-mountain-passes",
    "Đèo Hải Vân nằm giữa khu vực Huế và thành phố nào?",
    "Đà Nẵng",
    [
      "Hà Nội",
      "Cần Thơ",
      "Hải Phòng",
    ],
    "Đèo Hải Vân nằm trên tuyến giao thông giữa khu vực Huế và Đà Nẵng.",
  );

  addQuestion(
    "geo-vn-passes-068-02",
    "vn-mountain-passes",
    "Đèo Hải Vân nằm trên dãy núi nào?",
    "Bạch Mã",
    [
      "Hoàng Liên Sơn",
      "Đông Triều",
      "Tam Đảo",
    ],
    "Đèo Hải Vân vượt qua phần núi Bạch Mã đâm ngang ra biển.",
  );

  addQuestion(
    "geo-vn-passes-068-03",
    "vn-mountain-passes",
    "Đèo Ô Quy Hồ nằm ở khu vực nào?",
    "Tây Bắc",
    [
      "Đồng bằng sông Cửu Long",
      "Đông Nam Bộ",
      "Ven biển Tây Nam",
    ],
    "Đèo Ô Quy Hồ nằm ở vùng núi Tây Bắc.",
  );

  addQuestion(
    "geo-vn-passes-068-04",
    "vn-mountain-passes",
    "Đèo Mã Pí Lèng nằm ở tỉnh nào?",
    "Hà Giang",
    [
      "Bến Tre",
      "Trà Vinh",
      "Sóc Trăng",
    ],
    "Mã Pí Lèng là một đèo núi nổi tiếng ở tỉnh Hà Giang.",
  );

  addQuestion(
    "geo-vn-passes-068-05",
    "vn-mountain-passes",
    "Đèo Pha Đin nằm trên tuyến đường nối hai tỉnh nào?",
    "Sơn La và Điện Biên",
    [
      "Cà Mau và Bạc Liêu",
      "Bến Tre và Trà Vinh",
      "Đồng Nai và Bình Dương",
    ],
    "Đèo Pha Đin nằm trên tuyến giao thông giữa Sơn La và Điện Biên.",
  );

  addQuestion(
    "geo-vn-passes-068-06",
    "vn-mountain-passes",
    "Các đèo lớn ở Việt Nam thường xuất hiện nhiều tại dạng địa hình nào?",
    "Vùng núi",
    [
      "Đồng bằng bằng phẳng",
      "Ngoài khơi biển sâu",
      "Cửa sông",
    ],
    "Đèo là những vị trí giao thông vượt qua các khu vực núi và dãy núi.",
  );

  /* =====================================================
     69. CỬA KHẨU VÀ BIÊN GIỚI
  ===================================================== */

  addQuestion(
    "geo-vn-bordergates-069-01",
    "vn-border-gates",
    "Cửa khẩu quốc tế Hữu Nghị thuộc tỉnh nào?",
    "Lạng Sơn",
    [
      "Cà Mau",
      "Bến Tre",
      "Đồng Tháp",
    ],
    "Cửa khẩu quốc tế Hữu Nghị nằm tại tỉnh Lạng Sơn, trên biên giới Việt Nam - Trung Quốc.",
  );

  addQuestion(
    "geo-vn-bordergates-069-02",
    "vn-border-gates",
    "Cửa khẩu Lào Cai nằm trên biên giới giữa Việt Nam và quốc gia nào?",
    "Trung Quốc",
    [
      "Thái Lan",
      "Malaysia",
      "Singapore",
    ],
    "Lào Cai có đường biên giới với tỉnh Vân Nam của Trung Quốc.",
  );

  addQuestion(
    "geo-vn-bordergates-069-03",
    "vn-border-gates",
    "Cửa khẩu Lao Bảo thuộc tỉnh nào?",
    "Quảng Trị",
    [
      "Quảng Ninh",
      "Ninh Bình",
      "Hà Nam",
    ],
    "Cửa khẩu quốc tế Lao Bảo nằm ở tỉnh Quảng Trị.",
  );

  addQuestion(
    "geo-vn-bordergates-069-04",
    "vn-border-gates",
    "Cửa khẩu Lao Bảo nằm trên biên giới Việt Nam với quốc gia nào?",
    "Lào",
    [
      "Trung Quốc",
      "Thái Lan",
      "Malaysia",
    ],
    "Lao Bảo là một cửa khẩu quan trọng trên biên giới Việt Nam - Lào.",
  );

  addQuestion(
    "geo-vn-bordergates-069-05",
    "vn-border-gates",
    "Cửa khẩu Mộc Bài thuộc tỉnh nào?",
    "Tây Ninh",
    [
      "Lào Cai",
      "Cao Bằng",
      "Lạng Sơn",
    ],
    "Cửa khẩu quốc tế Mộc Bài nằm ở tỉnh Tây Ninh.",
  );

  addQuestion(
    "geo-vn-bordergates-069-06",
    "vn-border-gates",
    "Cửa khẩu Mộc Bài kết nối Việt Nam với quốc gia nào?",
    "Campuchia",
    [
      "Trung Quốc",
      "Myanmar",
      "Malaysia",
    ],
    "Mộc Bài là cửa khẩu quốc tế trên biên giới Việt Nam - Campuchia.",
  );

  /* =====================================================
     70. NHẬN DIỆN ĐỊA DANH VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-landmarks-070-01",
    "vn-landmarks",
    "Một địa danh có hàng nghìn đảo đá vôi trên mặt biển và thuộc Quảng Ninh. Đó là địa danh nào?",
    "Vịnh Hạ Long",
    [
      "Hồ Ba Bể",
      "Cao nguyên Mộc Châu",
      "Đồng Tháp Mười",
    ],
    "Vịnh Hạ Long nổi tiếng với cảnh quan gồm rất nhiều đảo và núi đá vôi trên biển.",
  );

  addQuestion(
    "geo-vn-landmarks-070-02",
    "vn-landmarks",
    "Một khu vực nổi tiếng với ruộng bậc thang, khí hậu núi cao và nằm ở Lào Cai. Địa danh nào phù hợp nhất?",
    "Sa Pa",
    [
      "Vũng Tàu",
      "Cần Thơ",
      "Cà Mau",
    ],
    "Sa Pa nằm ở vùng núi cao Lào Cai và nổi tiếng với cảnh quan ruộng bậc thang.",
  );

  addQuestion(
    "geo-vn-landmarks-070-03",
    "vn-landmarks",
    "Một địa danh nổi tiếng với hệ thống hang động đá vôi lớn ở Quảng Bình là nơi nào?",
    "Phong Nha - Kẻ Bàng",
    [
      "Mũi Cà Mau",
      "Đảo Phú Quốc",
      "Núi Bà Đen",
    ],
    "Phong Nha - Kẻ Bàng ở Quảng Bình nổi tiếng với hệ thống hang động và địa hình karst.",
  );

  addQuestion(
    "geo-vn-landmarks-070-04",
    "vn-landmarks",
    "Một thành phố cao nguyên nổi tiếng với khí hậu mát mẻ và nằm ở Lâm Đồng là thành phố nào?",
    "Đà Lạt",
    [
      "Hạ Long",
      "Mỹ Tho",
      "Rạch Giá",
    ],
    "Đà Lạt nằm trên cao nguyên Lâm Viên và có khí hậu mát mẻ do độ cao địa hình.",
  );

  addQuestion(
    "geo-vn-landmarks-070-05",
    "vn-landmarks",
    "Một hòn đảo du lịch lớn nằm trong vịnh Thái Lan ở phía Tây Nam Việt Nam là đảo nào?",
    "Phú Quốc",
    [
      "Cô Tô",
      "Lý Sơn",
      "Cồn Cỏ",
    ],
    "Phú Quốc nằm trong vịnh Thái Lan ở phía Tây Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-landmarks-070-06",
    "vn-landmarks",
    "Một khu vực ở cực Nam Việt Nam nổi tiếng với hệ sinh thái rừng ngập mặn là nơi nào?",
    "Cà Mau",
    [
      "Hà Giang",
      "Lào Cai",
      "Cao Bằng",
    ],
    "Cà Mau nằm ở cực Nam Việt Nam và có hệ sinh thái rừng ngập mặn đặc trưng.",
  );

    /* =====================================================
     71. VỊ TRÍ TƯƠNG ĐỐI CÁC VÙNG
  ===================================================== */

  addQuestion(
    "geo-vn-relative-071-01",
    "vn-relative-location",
    "Vùng Tây Nguyên nằm về phía nào so với Duyên hải Nam Trung Bộ?",
    "Phía Tây",
    [
      "Phía Đông",
      "Phía Bắc hoàn toàn",
      "Ngoài Biển Đông",
    ],
    "Tây Nguyên nằm ở phía Tây của Duyên hải Nam Trung Bộ.",
  );

  addQuestion(
    "geo-vn-relative-071-02",
    "vn-relative-location",
    "Đồng bằng sông Hồng nằm về phía nào so với vùng Trung du và miền núi Bắc Bộ?",
    "Phía Đông và Đông Nam",
    [
      "Phía Tây Nam",
      "Ngoài Biển Đông",
      "Phía Nam Tây Nguyên",
    ],
    "Đồng bằng sông Hồng nằm chủ yếu về phía đông và đông nam của vùng Trung du và miền núi Bắc Bộ.",
  );

  addQuestion(
    "geo-vn-relative-071-03",
    "vn-relative-location",
    "Đông Nam Bộ nằm về phía nào so với Tây Nguyên?",
    "Phía Nam",
    [
      "Phía Bắc",
      "Phía Đông Bắc",
      "Ngoài vịnh Bắc Bộ",
    ],
    "Đông Nam Bộ nằm về phía nam của Tây Nguyên.",
  );

  addQuestion(
    "geo-vn-relative-071-04",
    "vn-relative-location",
    "Đồng bằng sông Cửu Long nằm về phía nào so với Đông Nam Bộ?",
    "Phía Tây Nam",
    [
      "Phía Đông Bắc",
      "Phía Bắc",
      "Phía Tây Bắc",
    ],
    "Đồng bằng sông Cửu Long nằm chủ yếu về phía tây nam của Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-relative-071-05",
    "vn-relative-location",
    "Bắc Trung Bộ nằm giữa hai khu vực lớn nào theo chiều Bắc - Nam?",
    "Bắc Bộ và Duyên hải Nam Trung Bộ",
    [
      "Tây Nguyên và Đông Nam Bộ",
      "Đông Nam Bộ và Đồng bằng sông Cửu Long",
      "Tây Bắc và vịnh Thái Lan",
    ],
    "Theo chiều Bắc - Nam, Bắc Trung Bộ nằm giữa Bắc Bộ và khu vực Duyên hải Nam Trung Bộ.",
  );

  addQuestion(
    "geo-vn-relative-071-06",
    "vn-relative-location",
    "Nếu đi từ Hà Nội đến Thành phố Hồ Chí Minh theo hướng chung của lãnh thổ, ta chủ yếu di chuyển theo hướng nào?",
    "Từ Bắc xuống Nam",
    [
      "Từ Nam lên Bắc",
      "Từ Tây sang Đông",
      "Từ biển vào Tây Bắc",
    ],
    "Hà Nội nằm ở miền Bắc còn Thành phố Hồ Chí Minh nằm ở miền Nam.",
  );

  /* =====================================================
     72. TỈNH VÀ THÀNH PHỐ GIÁP BIỂN
  ===================================================== */

  addQuestion(
    "geo-vn-coastal-072-01",
    "vn-coastal-provinces",
    "Địa phương nào sau đây giáp Biển Đông?",
    "Quảng Ninh",
    [
      "Điện Biên",
      "Lai Châu",
      "Sơn La",
    ],
    "Quảng Ninh là địa phương ven biển ở vùng Đông Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-coastal-072-02",
    "vn-coastal-provinces",
    "Địa phương nào sau đây không giáp biển?",
    "Đắk Lắk",
    [
      "Khánh Hòa",
      "Quảng Ngãi",
      "Bình Định",
    ],
    "Đắk Lắk nằm trong khu vực Tây Nguyên và không giáp biển.",
  );

  addQuestion(
    "geo-vn-coastal-072-03",
    "vn-coastal-provinces",
    "Thành phố nào sau đây có vị trí ven biển miền Trung?",
    "Đà Nẵng",
    [
      "Pleiku",
      "Buôn Ma Thuột",
      "Điện Biên Phủ",
    ],
    "Đà Nẵng là thành phố ven biển ở miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-coastal-072-04",
    "vn-coastal-provinces",
    "Tỉnh nào sau đây vừa thuộc miền Trung vừa có đường bờ biển?",
    "Quảng Bình",
    [
      "Lai Châu",
      "Đắk Nông",
      "Bình Phước",
    ],
    "Quảng Bình nằm ở Bắc Trung Bộ và có đường bờ biển.",
  );

  addQuestion(
    "geo-vn-coastal-072-05",
    "vn-coastal-provinces",
    "Tỉnh nào sau đây thuộc Tây Nguyên và không có đường bờ biển?",
    "Gia Lai",
    [
      "Phú Yên",
      "Khánh Hòa",
      "Bình Định",
    ],
    "Gia Lai thuộc Tây Nguyên, là tỉnh nội địa không giáp biển.",
  );

  addQuestion(
    "geo-vn-coastal-072-06",
    "vn-coastal-provinces",
    "Tỉnh nào sau đây nằm ở cực Nam và có đường bờ biển dài?",
    "Cà Mau",
    [
      "Hà Giang",
      "Tuyên Quang",
      "Bắc Kạn",
    ],
    "Cà Mau nằm ở cực Nam Việt Nam và tiếp giáp biển.",
  );

  /* =====================================================
     73. BIÊN GIỚI ĐẤT LIỀN
  ===================================================== */

  addQuestion(
    "geo-vn-border-073-01",
    "vn-land-border",
    "Tỉnh nào sau đây có đường biên giới với Trung Quốc?",
    "Lạng Sơn",
    [
      "Thái Bình",
      "Nam Định",
      "Hưng Yên",
    ],
    "Lạng Sơn là một trong các tỉnh biên giới phía Bắc giáp Trung Quốc.",
  );

  addQuestion(
    "geo-vn-border-073-02",
    "vn-land-border",
    "Tỉnh nào sau đây có đường biên giới với Lào?",
    "Điện Biên",
    [
      "Hải Dương",
      "Thái Bình",
      "Nam Định",
    ],
    "Điện Biên nằm ở Tây Bắc và có đường biên giới với Lào.",
  );

  addQuestion(
    "geo-vn-border-073-03",
    "vn-land-border",
    "Tỉnh nào sau đây có đường biên giới với Campuchia?",
    "Tây Ninh",
    [
      "Ninh Bình",
      "Hà Nam",
      "Thái Bình",
    ],
    "Tây Ninh nằm ở Đông Nam Bộ và tiếp giáp Campuchia.",
  );

  addQuestion(
    "geo-vn-border-073-04",
    "vn-land-border",
    "Quảng Trị có đường biên giới đất liền với quốc gia nào?",
    "Lào",
    [
      "Trung Quốc",
      "Thái Lan",
      "Malaysia",
    ],
    "Phía tây tỉnh Quảng Trị tiếp giáp Lào.",
  );

  addQuestion(
    "geo-vn-border-073-05",
    "vn-land-border",
    "Hà Giang nằm trên tuyến biên giới Việt Nam với quốc gia nào?",
    "Trung Quốc",
    [
      "Lào",
      "Campuchia",
      "Thái Lan",
    ],
    "Hà Giang là tỉnh biên giới cực Bắc, tiếp giáp Trung Quốc.",
  );

  addQuestion(
    "geo-vn-border-073-06",
    "vn-land-border",
    "An Giang có đường biên giới đất liền với quốc gia nào?",
    "Campuchia",
    [
      "Trung Quốc",
      "Lào",
      "Myanmar",
    ],
    "An Giang nằm ở Tây Nam Bộ và có đường biên giới với Campuchia.",
  );

  /* =====================================================
     74. SUY LUẬN VỀ SÔNG NGÒI
  ===================================================== */

  addQuestion(
    "geo-vn-river-reasoning-074-01",
    "vn-river-reasoning",
    "Vì sao nhiều sông ở miền Trung Việt Nam có đặc điểm ngắn và dốc?",
    "Lãnh thổ hẹp và núi nằm gần biển",
    [
      "Miền Trung hoàn toàn không có núi",
      "Các sông đều bắt nguồn từ biển",
      "Miền Trung nằm trong vùng cực",
    ],
    "Miền Trung hẹp ngang, nhiều dãy núi nằm gần biển nên quãng đường từ vùng núi ra biển của nhiều sông khá ngắn và có độ dốc lớn.",
  );

  addQuestion(
    "geo-vn-river-reasoning-074-02",
    "vn-river-reasoning",
    "Khi mưa rất lớn xảy ra trên lưu vực sông ngắn và dốc, nguy cơ nào có thể tăng nhanh?",
    "Lũ lên nhanh",
    [
      "Sông đóng băng",
      "Nước biển biến mất",
      "Hình thành sa mạc lạnh",
    ],
    "Sông ngắn, dốc có khả năng tập trung nước nhanh nên mưa lớn có thể làm mực nước tăng nhanh.",
  );

  addQuestion(
    "geo-vn-river-reasoning-074-03",
    "vn-river-reasoning",
    "Vì sao Đồng bằng sông Cửu Long có mạng lưới kênh rạch dày đặc?",
    "Địa hình thấp và hệ thống sông lớn phân nhánh",
    [
      "Có nhiều sông băng",
      "Nằm trên núi rất cao",
      "Khí hậu cực lạnh",
    ],
    "Địa hình thấp, bằng phẳng cùng hệ thống sông Mê Công phân nhánh tạo nên mạng lưới sông ngòi và kênh rạch dày đặc.",
  );

  addQuestion(
    "geo-vn-river-reasoning-074-04",
    "vn-river-reasoning",
    "Một con sông có lưu lượng nước lớn và độ dốc đáng kể ở miền núi có tiềm năng phát triển ngành nào?",
    "Thủy điện",
    [
      "Khai thác năng lượng thủy triều trên núi",
      "Nuôi cá biển sâu",
      "Vận tải đại dương",
    ],
    "Nguồn nước lớn kết hợp độ dốc địa hình tạo điều kiện thuận lợi cho phát triển thủy điện.",
  );

  addQuestion(
    "geo-vn-river-reasoning-074-05",
    "vn-river-reasoning",
    "Phù sa sông có vai trò quan trọng nào đối với nhiều vùng đồng bằng?",
    "Bồi đắp đất",
    [
      "Làm đóng băng đất",
      "Tạo núi lửa",
      "Tạo dầu mỏ ngay trên mặt đất",
    ],
    "Phù sa được sông vận chuyển và bồi tụ góp phần hình thành, bồi đắp nhiều vùng đồng bằng.",
  );

  addQuestion(
    "geo-vn-river-reasoning-074-06",
    "vn-river-reasoning",
    "Nếu lượng phù sa về đồng bằng giảm mạnh trong thời gian dài, quá trình nào có thể bị suy giảm?",
    "Bồi tụ đồng bằng",
    [
      "Hình thành băng hà",
      "Hoạt động núi lửa",
      "Hình thành cực quang",
    ],
    "Phù sa là nguồn vật liệu quan trọng đối với quá trình bồi tụ ở đồng bằng và cửa sông.",
  );

  /* =====================================================
     75. ĐỊA HÌNH VÀ HƯỚNG ĐỊA HÌNH
  ===================================================== */

  addQuestion(
    "geo-vn-terrain-075-01",
    "vn-terrain-reasoning",
    "Địa hình Việt Nam có xu hướng thấp dần chủ yếu theo hướng nào?",
    "Từ Tây Bắc xuống Đông Nam",
    [
      "Từ biển lên núi",
      "Từ Nam lên Bắc tuyệt đối",
      "Từ Đông Nam lên Tây Bắc",
    ],
    "Một nét khái quát của địa hình Việt Nam là xu hướng thấp dần từ Tây Bắc xuống Đông Nam.",
  );

  addQuestion(
    "geo-vn-terrain-075-02",
    "vn-terrain-reasoning",
    "Hướng Tây Bắc - Đông Nam thể hiện rõ ở dãy núi nào?",
    "Hoàng Liên Sơn",
    [
      "Đông Triều",
      "Các cánh cung Đông Bắc",
      "Không có dãy núi nào",
    ],
    "Hoàng Liên Sơn là một trong những dãy núi tiêu biểu có hướng Tây Bắc - Đông Nam.",
  );

  addQuestion(
    "geo-vn-terrain-075-03",
    "vn-terrain-reasoning",
    "Địa hình vùng núi Đông Bắc nổi bật với dạng hướng nào?",
    "Hướng vòng cung",
    [
      "Chỉ hướng Bắc - Nam",
      "Chỉ hướng Đông - Tây",
      "Không có hướng địa hình",
    ],
    "Các dãy núi vùng Đông Bắc nổi bật với cấu trúc dạng cánh cung.",
  );

  addQuestion(
    "geo-vn-terrain-075-04",
    "vn-terrain-reasoning",
    "Vùng nào có địa hình cao nhất Việt Nam?",
    "Tây Bắc",
    [
      "Đồng bằng sông Cửu Long",
      "Đồng bằng sông Hồng",
      "Ven biển Nam Bộ",
    ],
    "Tây Bắc có địa hình cao và đồ sộ nhất Việt Nam, trong đó có dãy Hoàng Liên Sơn.",
  );

  addQuestion(
    "geo-vn-terrain-075-05",
    "vn-terrain-reasoning",
    "Đồng bằng ven biển miền Trung thường có đặc điểm nào?",
    "Hẹp ngang và bị chia cắt",
    [
      "Rất rộng liên tục như một mặt phẳng duy nhất",
      "Nằm hoàn toàn trên độ cao trên 3000 m",
      "Bao phủ chủ yếu bởi băng",
    ],
    "Do các dãy núi ăn lan ra gần biển, nhiều đồng bằng ven biển miền Trung có diện tích nhỏ và bị chia cắt.",
  );

  addQuestion(
    "geo-vn-terrain-075-06",
    "vn-terrain-reasoning",
    "Tại sao giao thông Đông - Tây ở một số khu vực miền Trung gặp trở ngại địa hình?",
    "Nhiều dãy núi chạy ra gần biển",
    [
      "Không có địa hình núi",
      "Toàn bộ khu vực là sa mạc",
      "Mặt đất đóng băng quanh năm",
    ],
    "Núi nằm gần biển và nhiều nhánh núi ăn ngang ra phía đông tạo trở ngại cho giao thông Đông - Tây.",
  );

  /* =====================================================
     76. KHÍ HẬU THEO VÙNG
  ===================================================== */

  addQuestion(
    "geo-vn-climate-076-01",
    "vn-climate-reasoning",
    "Khu vực nào của Việt Nam chịu ảnh hưởng rõ nhất của mùa đông lạnh?",
    "Miền Bắc",
    [
      "Nam Bộ",
      "Cực Nam",
      "Đồng bằng sông Cửu Long",
    ],
    "Miền Bắc chịu ảnh hưởng mạnh hơn của gió mùa Đông Bắc nên có mùa đông lạnh rõ rệt hơn.",
  );

  addQuestion(
    "geo-vn-climate-076-02",
    "vn-climate-reasoning",
    "Nam Bộ thường có sự phân chia mùa rõ nhất theo yếu tố nào?",
    "Mưa và khô",
    [
      "Tuyết và băng",
      "Xuân và đông lạnh",
      "Băng hà và tan băng",
    ],
    "Khí hậu Nam Bộ thể hiện rõ sự luân phiên giữa mùa mưa và mùa khô.",
  );

  addQuestion(
    "geo-vn-climate-076-03",
    "vn-climate-reasoning",
    "Tại sao Đà Lạt có khí hậu mát hơn nhiều vùng đồng bằng phía Nam?",
    "Do nằm ở độ cao lớn",
    [
      "Do nằm sát Bắc Cực",
      "Do có sông băng",
      "Do không nhận ánh sáng Mặt Trời",
    ],
    "Đà Lạt nằm trên cao nguyên ở độ cao lớn nên nhiệt độ thường thấp hơn các vùng đồng bằng cùng vĩ độ.",
  );

  addQuestion(
    "geo-vn-climate-076-04",
    "vn-climate-reasoning",
    "Yếu tố địa hình nào làm khí hậu Việt Nam phân hóa theo độ cao?",
    "Độ cao địa hình",
    [
      "Độ sâu đáy biển",
      "Số lượng thành phố",
      "Số lượng đường quốc lộ",
    ],
    "Nhiệt độ và nhiều yếu tố khí hậu thay đổi theo độ cao địa hình.",
  );

  addQuestion(
    "geo-vn-climate-076-05",
    "vn-climate-reasoning",
    "Cùng một thời điểm mùa đông, nơi nào thường có nhiệt độ thấp hơn?",
    "Vùng núi cao phía Bắc",
    [
      "Đồng bằng Nam Bộ",
      "Ven biển Cà Mau",
      "Phú Quốc",
    ],
    "Vùng núi cao phía Bắc vừa ở vĩ độ cao hơn vừa có độ cao địa hình lớn nên thường lạnh hơn.",
  );

  addQuestion(
    "geo-vn-climate-076-06",
    "vn-climate-reasoning",
    "Sự kéo dài lãnh thổ theo chiều Bắc - Nam góp phần làm khí hậu Việt Nam có đặc điểm nào?",
    "Phân hóa giữa miền Bắc và miền Nam",
    [
      "Hoàn toàn giống nhau trên cả nước",
      "Chỉ có khí hậu hàn đới",
      "Không chịu ảnh hưởng của vĩ độ",
    ],
    "Lãnh thổ kéo dài qua nhiều vĩ độ góp phần tạo nên sự khác biệt khí hậu giữa Bắc và Nam.",
  );

  /* =====================================================
     77. TÀI NGUYÊN VÀ KHOÁNG SẢN
  ===================================================== */

  addQuestion(
    "geo-vn-resources-077-01",
    "vn-natural-resources",
    "Vùng than nổi tiếng nhất của Việt Nam gắn với địa phương nào?",
    "Quảng Ninh",
    [
      "Bến Tre",
      "Trà Vinh",
      "Cà Mau",
    ],
    "Quảng Ninh nổi tiếng với nguồn tài nguyên than đá.",
  );

  addQuestion(
    "geo-vn-resources-077-02",
    "vn-natural-resources",
    "Bôxit là loại khoáng sản có trữ lượng đáng kể ở khu vực nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Vịnh Bắc Bộ",
      "Các đảo ven bờ Đông Bắc",
    ],
    "Tây Nguyên có nguồn tài nguyên bôxit đáng kể.",
  );

  addQuestion(
    "geo-vn-resources-077-03",
    "vn-natural-resources",
    "Dầu khí của Việt Nam tập trung đáng kể ở đâu?",
    "Thềm lục địa",
    [
      "Đỉnh Fansipan",
      "Cao nguyên đá Đồng Văn",
      "Thung lũng Điện Biên",
    ],
    "Nhiều mỏ dầu khí của Việt Nam được phát hiện và khai thác trên thềm lục địa.",
  );

  addQuestion(
    "geo-vn-resources-077-04",
    "vn-natural-resources",
    "Apatit được khai thác nổi tiếng ở tỉnh nào?",
    "Lào Cai",
    [
      "Bến Tre",
      "Bạc Liêu",
      "Trà Vinh",
    ],
    "Lào Cai là khu vực nổi tiếng với tài nguyên apatit.",
  );

  addQuestion(
    "geo-vn-resources-077-05",
    "vn-natural-resources",
    "Đá vôi là nguyên liệu quan trọng cho ngành công nghiệp nào?",
    "Sản xuất xi măng",
    [
      "Sản xuất phần mềm",
      "May mặc",
      "Lắp ráp điện thoại",
    ],
    "Đá vôi là nguyên liệu cơ bản trong sản xuất xi măng.",
  );

  addQuestion(
    "geo-vn-resources-077-06",
    "vn-natural-resources",
    "Nguồn tài nguyên nào sau đây có khả năng tái tạo nếu được quản lý hợp lý?",
    "Rừng",
    [
      "Than đá",
      "Dầu mỏ",
      "Quặng kim loại",
    ],
    "Rừng có khả năng phục hồi và tái tạo nếu được khai thác, bảo vệ và trồng lại hợp lý.",
  );

  /* =====================================================
     78. ĐẤT VÀ NÔNG NGHIỆP
  ===================================================== */

  addQuestion(
    "geo-vn-soil-078-01",
    "vn-soil-agriculture",
    "Đất phù sa tập trung nhiều nhất ở dạng địa hình nào?",
    "Đồng bằng",
    [
      "Đỉnh núi cao",
      "Sườn núi đá",
      "Ngoài khơi biển sâu",
    ],
    "Đất phù sa được hình thành và bồi tụ mạnh tại nhiều khu vực đồng bằng và thung lũng sông.",
  );

  addQuestion(
    "geo-vn-soil-078-02",
    "vn-soil-agriculture",
    "Đất đỏ bazan ở Tây Nguyên đặc biệt thuận lợi cho nhóm cây nào?",
    "Cây công nghiệp lâu năm",
    [
      "Cây vùng cực",
      "Rêu đài nguyên",
      "Cây sống trên băng",
    ],
    "Đất đỏ bazan thích hợp với nhiều cây công nghiệp lâu năm như cà phê, cao su và hồ tiêu.",
  );

  addQuestion(
    "geo-vn-soil-078-03",
    "vn-soil-agriculture",
    "Vùng nào là vùng sản xuất lúa lớn nhất Việt Nam?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Tây Nguyên",
      "Đông Bắc",
    ],
    "Đồng bằng sông Cửu Long là vùng sản xuất lúa lớn nhất Việt Nam.",
  );

  addQuestion(
    "geo-vn-soil-078-04",
    "vn-soil-agriculture",
    "Điều kiện địa hình nào thuận lợi nhất cho việc hình thành những cánh đồng lúa quy mô lớn?",
    "Địa hình bằng phẳng",
    [
      "Sườn núi rất dốc",
      "Vách đá dựng đứng",
      "Đỉnh núi cao",
    ],
    "Địa hình bằng phẳng thuận lợi cho thủy lợi, cơ giới hóa và canh tác lúa trên diện tích lớn.",
  );

  addQuestion(
    "geo-vn-soil-078-05",
    "vn-soil-agriculture",
    "Cà phê được trồng tập trung nhiều ở Tây Nguyên chủ yếu nhờ điều kiện nào?",
    "Đất bazan và khí hậu phù hợp",
    [
      "Băng tuyết quanh năm",
      "Khí hậu hàn đới",
      "Địa hình ngập nước quanh năm",
    ],
    "Tây Nguyên có đất bazan rộng và điều kiện khí hậu phù hợp với cây cà phê.",
  );

  addQuestion(
    "geo-vn-soil-078-06",
    "vn-soil-agriculture",
    "Ở vùng đồi núi dốc, biện pháp nào giúp hạn chế xói mòn đất?",
    "Bảo vệ rừng và che phủ đất",
    [
      "Loại bỏ toàn bộ thực vật",
      "Để đất trống quanh năm",
      "Tăng độ dốc sườn núi",
    ],
    "Lớp phủ thực vật giúp giảm tác động trực tiếp của mưa và hạn chế dòng chảy gây xói mòn.",
  );

  /* =====================================================
     79. SUY LUẬN BIỂN VÀ KINH TẾ BIỂN
  ===================================================== */

  addQuestion(
    "geo-vn-marine-079-01",
    "vn-marine-reasoning",
    "Đường bờ biển dài tạo thuận lợi trực tiếp nhất cho Việt Nam phát triển hoạt động nào?",
    "Kinh tế biển",
    [
      "Kinh tế băng hà",
      "Chăn nuôi tuần lộc",
      "Khai thác rừng lá kim Bắc Cực",
    ],
    "Bờ biển dài tạo điều kiện phát triển thủy sản, cảng biển, vận tải biển và du lịch biển.",
  );

  addQuestion(
    "geo-vn-marine-079-02",
    "vn-marine-reasoning",
    "Nơi có vũng vịnh kín gió và độ sâu phù hợp thường thuận lợi cho việc xây dựng gì?",
    "Cảng biển",
    [
      "Sân trượt tuyết",
      "Đường sắt trên băng",
      "Mỏ than lộ thiên trên biển",
    ],
    "Vũng vịnh kín gió và có độ sâu phù hợp có thể tạo điều kiện thuận lợi để xây dựng cảng.",
  );

  addQuestion(
    "geo-vn-marine-079-03",
    "vn-marine-reasoning",
    "Các bãi biển đẹp và khí hậu ấm áp tạo lợi thế lớn cho ngành nào?",
    "Du lịch biển",
    [
      "Khai thác băng",
      "Trồng lúa trên núi",
      "Khai thác than trong rừng",
    ],
    "Tài nguyên bãi biển và khí hậu thuận lợi là cơ sở quan trọng để phát triển du lịch biển.",
  );

  addQuestion(
    "geo-vn-marine-079-04",
    "vn-marine-reasoning",
    "Nguồn sinh vật biển phong phú tạo điều kiện phát triển ngành nào?",
    "Khai thác và nuôi trồng thủy sản",
    [
      "Trồng cây ôn đới trên băng",
      "Khai thác vàng trên núi",
      "Sản xuất thủy điện",
    ],
    "Nguồn lợi sinh vật biển là cơ sở cho khai thác, nuôi trồng và chế biến thủy sản.",
  );

  addQuestion(
    "geo-vn-marine-079-05",
    "vn-marine-reasoning",
    "Hoạt động kinh tế nào phụ thuộc trực tiếp vào hệ thống cảng biển?",
    "Vận tải hàng hóa bằng đường biển",
    [
      "Vận tải bằng cáp treo núi",
      "Trồng cà phê",
      "Khai thác bôxit",
    ],
    "Cảng biển là đầu mối quan trọng của vận tải hàng hóa bằng đường biển.",
  );

  addQuestion(
    "geo-vn-marine-079-06",
    "vn-marine-reasoning",
    "Rừng ngập mặn ven biển có tác dụng quan trọng nào?",
    "Bảo vệ bờ biển và tạo môi trường sống cho sinh vật",
    [
      "Làm tăng băng tuyết",
      "Tạo sa mạc ven biển",
      "Ngăn hoàn toàn thủy triều",
    ],
    "Rừng ngập mặn góp phần bảo vệ bờ, giảm tác động của sóng và là nơi sinh sống của nhiều loài.",
  );

  /* =====================================================
     80. SUY LUẬN TỔNG HỢP ĐỊA LÝ VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-reasoning-080-01",
    "vn-geography-reasoning",
    "Một tỉnh có địa hình cao nguyên, nhiều đất đỏ bazan, không giáp biển và nổi tiếng trồng cà phê. Tỉnh đó nhiều khả năng thuộc vùng nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Đồng bằng sông Cửu Long",
      "Ven biển Đông Bắc",
    ],
    "Địa hình cao nguyên, đất bazan và sản xuất cà phê là những đặc điểm tiêu biểu của Tây Nguyên.",
  );

  addQuestion(
    "geo-vn-reasoning-080-02",
    "vn-geography-reasoning",
    "Một khu vực có địa hình thấp, bằng phẳng, nhiều sông và kênh rạch, sản xuất lúa rất lớn. Khu vực đó nhiều khả năng là vùng nào?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Hoàng Liên Sơn",
    ],
    "Đồng bằng sông Cửu Long có địa hình thấp, mạng lưới sông ngòi dày đặc và là vùng sản xuất lúa lớn.",
  );

  addQuestion(
    "geo-vn-reasoning-080-03",
    "vn-geography-reasoning",
    "Một địa phương nằm ở biên giới phía Bắc, có địa hình núi cao và tiếp giáp Trung Quốc. Địa phương nào phù hợp nhất?",
    "Hà Giang",
    [
      "Bến Tre",
      "Cà Mau",
      "Trà Vinh",
    ],
    "Hà Giang là tỉnh miền núi ở cực Bắc và có đường biên giới với Trung Quốc.",
  );

  addQuestion(
    "geo-vn-reasoning-080-04",
    "vn-geography-reasoning",
    "Một vùng có mùa đông lạnh hơn phần còn lại của Việt Nam và chịu ảnh hưởng mạnh của gió mùa Đông Bắc. Đó chủ yếu là khu vực nào?",
    "Miền Bắc",
    [
      "Nam Bộ",
      "Cực Nam",
      "Phú Quốc",
    ],
    "Miền Bắc chịu tác động rõ rệt của gió mùa Đông Bắc vào mùa đông.",
  );

  addQuestion(
    "geo-vn-reasoning-080-05",
    "vn-geography-reasoning",
    "Một tỉnh vừa có biển, vừa có biên giới với Trung Quốc và nổi tiếng với Vịnh Hạ Long. Đó là tỉnh nào?",
    "Quảng Ninh",
    [
      "Điện Biên",
      "Sơn La",
      "Hòa Bình",
    ],
    "Quảng Ninh vừa tiếp giáp Trung Quốc, vừa có đường bờ biển và là nơi có Vịnh Hạ Long.",
  );

  addQuestion(
    "geo-vn-reasoning-080-06",
    "vn-geography-reasoning",
    "Một vùng có nhiều cao nguyên bazan, thế mạnh về cà phê và thủy điện nhưng không giáp biển. Đó là vùng nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Duyên hải miền Trung",
      "Đồng bằng sông Cửu Long",
    ],
    "Tây Nguyên có hệ thống cao nguyên bazan, thế mạnh cây công nghiệp và tiềm năng thủy điện.",
  );

    /* =====================================================
     81. CÁC ĐIỂM CỰC VÀ VỊ TRÍ LÃNH THỔ
  ===================================================== */

  addQuestion(
    "geo-vn-extreme-081-01",
    "vn-extreme-points",
    "Điểm cực Bắc trên đất liền Việt Nam thuộc tỉnh nào?",
    "Hà Giang",
    [
      "Cao Bằng",
      "Lào Cai",
      "Lạng Sơn",
    ],
    "Điểm cực Bắc trên đất liền Việt Nam thuộc tỉnh Hà Giang.",
  );

  addQuestion(
    "geo-vn-extreme-081-02",
    "vn-extreme-points",
    "Điểm cực Nam trên đất liền Việt Nam thuộc tỉnh nào?",
    "Cà Mau",
    [
      "Kiên Giang",
      "Bạc Liêu",
      "Sóc Trăng",
    ],
    "Điểm cực Nam trên đất liền Việt Nam thuộc tỉnh Cà Mau.",
  );

  addQuestion(
    "geo-vn-extreme-081-03",
    "vn-extreme-points",
    "Mũi Cà Mau nằm ở khu vực nào của Việt Nam?",
    "Cực Nam",
    [
      "Cực Bắc",
      "Tây Bắc",
      "Đông Bắc",
    ],
    "Mũi Cà Mau nằm ở khu vực cực Nam của Việt Nam.",
  );

  addQuestion(
    "geo-vn-extreme-081-04",
    "vn-extreme-points",
    "Lũng Cú là địa danh nổi tiếng thuộc tỉnh nào?",
    "Hà Giang",
    [
      "Nghệ An",
      "Quảng Nam",
      "Lâm Đồng",
    ],
    "Lũng Cú thuộc tỉnh Hà Giang, gần khu vực cực Bắc của Việt Nam.",
  );

  addQuestion(
    "geo-vn-extreme-081-05",
    "vn-extreme-points",
    "Khoảng cách lớn giữa cực Bắc và cực Nam góp phần làm lãnh thổ Việt Nam có đặc điểm nào?",
    "Kéo dài theo chiều Bắc - Nam",
    [
      "Chỉ kéo dài theo chiều Đông - Tây",
      "Có dạng hình tròn",
      "Không có sự phân hóa khí hậu",
    ],
    "Lãnh thổ Việt Nam kéo dài rõ rệt theo chiều Bắc - Nam.",
  );

  addQuestion(
    "geo-vn-extreme-081-06",
    "vn-extreme-points",
    "Việc lãnh thổ kéo dài theo nhiều vĩ độ làm tăng rõ nhất sự phân hóa nào?",
    "Khí hậu Bắc - Nam",
    [
      "Múi giờ giữa các tỉnh",
      "Trọng lực giữa các thành phố",
      "Khoảng cách từ Trái Đất đến Mặt Trời",
    ],
    "Lãnh thổ kéo dài theo vĩ độ là một nguyên nhân quan trọng làm khí hậu phân hóa giữa Bắc và Nam.",
  );

  /* =====================================================
     82. CAO NGUYÊN VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-plateau-082-01",
    "vn-plateaus",
    "Cao nguyên Mộc Châu thuộc khu vực nào của Việt Nam?",
    "Tây Bắc",
    [
      "Đồng bằng sông Cửu Long",
      "Đông Nam Bộ",
      "Ven biển Nam Trung Bộ",
    ],
    "Cao nguyên Mộc Châu nằm ở khu vực Tây Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-plateau-082-02",
    "vn-plateaus",
    "Cao nguyên Lâm Viên thuộc khu vực nào?",
    "Tây Nguyên",
    [
      "Đông Bắc",
      "Đồng bằng sông Hồng",
      "Tây Nam Bộ",
    ],
    "Cao nguyên Lâm Viên nằm ở khu vực Tây Nguyên.",
  );

  addQuestion(
    "geo-vn-plateau-082-03",
    "vn-plateaus",
    "Thành phố Đà Lạt nằm trên cao nguyên nào?",
    "Lâm Viên",
    [
      "Mộc Châu",
      "Đồng Văn",
      "Sơn La",
    ],
    "Đà Lạt nằm trên cao nguyên Lâm Viên.",
  );

  addQuestion(
    "geo-vn-plateau-082-04",
    "vn-plateaus",
    "Cao nguyên đá Đồng Văn thuộc tỉnh nào?",
    "Hà Giang",
    [
      "Lâm Đồng",
      "Đắk Lắk",
      "Gia Lai",
    ],
    "Cao nguyên đá Đồng Văn nằm ở tỉnh Hà Giang.",
  );

  addQuestion(
    "geo-vn-plateau-082-05",
    "vn-plateaus",
    "Nhiều cao nguyên ở Tây Nguyên có nguồn gốc gắn với loại đá nào?",
    "Đá bazan",
    [
      "Băng hà",
      "San hô",
      "Muối kết tinh",
    ],
    "Nhiều cao nguyên Tây Nguyên có bề mặt bazan hình thành từ hoạt động núi lửa cổ.",
  );

  addQuestion(
    "geo-vn-plateau-082-06",
    "vn-plateaus",
    "Đất bazan trên các cao nguyên Tây Nguyên thuận lợi đặc biệt cho hoạt động nào?",
    "Trồng cây công nghiệp lâu năm",
    [
      "Đánh bắt cá biển sâu",
      "Nuôi tuần lộc",
      "Khai thác băng",
    ],
    "Đất bazan khá màu mỡ và phù hợp với nhiều cây công nghiệp lâu năm.",
  );

  /* =====================================================
     83. HỒ TỰ NHIÊN VÀ HỒ NHÂN TẠO
  ===================================================== */

  addQuestion(
    "geo-vn-lake-083-01",
    "vn-lakes",
    "Hồ Ba Bể thuộc tỉnh nào?",
    "Bắc Kạn",
    [
      "Lâm Đồng",
      "Đắk Lắk",
      "An Giang",
    ],
    "Hồ Ba Bể nằm ở tỉnh Bắc Kạn.",
  );

  addQuestion(
    "geo-vn-lake-083-02",
    "vn-lakes",
    "Hồ Ba Bể nổi tiếng là dạng hồ nào?",
    "Hồ nước ngọt tự nhiên",
    [
      "Hồ nước mặn nhân tạo",
      "Hồ dung nham đang hoạt động",
      "Hồ băng",
    ],
    "Ba Bể là một hồ nước ngọt tự nhiên nổi tiếng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-lake-083-03",
    "vn-lakes",
    "Hồ Thác Bà thuộc tỉnh nào?",
    "Yên Bái",
    [
      "Bến Tre",
      "Bạc Liêu",
      "Sóc Trăng",
    ],
    "Hồ Thác Bà nằm ở tỉnh Yên Bái.",
  );

  addQuestion(
    "geo-vn-lake-083-04",
    "vn-lakes",
    "Hồ Hòa Bình được hình thành chủ yếu do công trình nào?",
    "Đập thủy điện",
    [
      "Núi lửa đang phun",
      "Sông băng",
      "Sụt lún sa mạc",
    ],
    "Hồ Hòa Bình là hồ chứa hình thành khi xây dựng công trình thủy điện trên sông Đà.",
  );

  addQuestion(
    "geo-vn-lake-083-05",
    "vn-lakes",
    "Hồ chứa của nhà máy thủy điện có vai trò quan trọng nào?",
    "Tích trữ và điều tiết nước",
    [
      "Tạo băng vĩnh cửu",
      "Tạo nước biển",
      "Làm tăng độ cao của núi",
    ],
    "Hồ chứa giúp tích trữ, điều tiết nước và phục vụ hoạt động phát điện.",
  );

  addQuestion(
    "geo-vn-lake-083-06",
    "vn-lakes",
    "Ngoài phát điện, nhiều hồ chứa lớn còn có thể hỗ trợ hoạt động nào?",
    "Cấp nước và nuôi trồng thủy sản",
    [
      "Khai thác dầu ngoài khơi",
      "Tạo sa mạc",
      "Khai thác băng trôi",
    ],
    "Nhiều hồ chứa còn phục vụ cấp nước, thủy sản, du lịch và điều tiết dòng chảy.",
  );

  /* =====================================================
     84. THÁC NƯỚC
  ===================================================== */

  addQuestion(
    "geo-vn-waterfall-084-01",
    "vn-waterfalls",
    "Thác Bản Giốc thuộc tỉnh nào?",
    "Cao Bằng",
    [
      "Cà Mau",
      "Lâm Đồng",
      "Kiên Giang",
    ],
    "Thác Bản Giốc nằm ở tỉnh Cao Bằng.",
  );

  addQuestion(
    "geo-vn-waterfall-084-02",
    "vn-waterfalls",
    "Thác Bản Giốc nằm gần đường biên giới Việt Nam với quốc gia nào?",
    "Trung Quốc",
    [
      "Lào",
      "Campuchia",
      "Thái Lan",
    ],
    "Thác Bản Giốc nằm trên khu vực biên giới Việt Nam - Trung Quốc.",
  );

  addQuestion(
    "geo-vn-waterfall-084-03",
    "vn-waterfalls",
    "Điều kiện địa hình nào thuận lợi cho việc hình thành thác nước?",
    "Dòng sông có sự thay đổi độ cao đột ngột",
    [
      "Đồng bằng hoàn toàn bằng phẳng",
      "Biển sâu hàng nghìn mét",
      "Sa mạc không có nước",
    ],
    "Thác thường hình thành tại nơi dòng nước vượt qua sự chênh lệch độ cao lớn.",
  );

  addQuestion(
    "geo-vn-waterfall-084-04",
    "vn-waterfalls",
    "Các vùng đồi núi thường có nhiều thác hơn đồng bằng chủ yếu vì sao?",
    "Địa hình có độ dốc và chênh lệch độ cao lớn",
    [
      "Không có sông",
      "Không có mưa",
      "Luôn có băng tuyết",
    ],
    "Độ dốc và sự chênh lệch độ cao của địa hình tạo điều kiện hình thành nhiều ghềnh thác.",
  );

  addQuestion(
    "geo-vn-waterfall-084-05",
    "vn-waterfalls",
    "Thác nước đẹp kết hợp với rừng và địa hình núi có thể tạo thế mạnh cho ngành nào?",
    "Du lịch",
    [
      "Đóng tàu biển cỡ lớn",
      "Khai thác dầu ngoài khơi",
      "Vận tải đại dương",
    ],
    "Cảnh quan thác nước có giá trị lớn đối với du lịch sinh thái và tham quan.",
  );

  addQuestion(
    "geo-vn-waterfall-084-06",
    "vn-waterfalls",
    "Ở vùng thượng nguồn dốc, việc mất rừng có thể làm tăng nguy cơ nào?",
    "Lũ quét và xói mòn",
    [
      "Băng hà mở rộng",
      "Nước biển đóng băng",
      "Sa mạc cực hình thành ngay lập tức",
    ],
    "Mất lớp phủ rừng làm tăng dòng chảy mặt, xói mòn và nguy cơ lũ quét.",
  );

  /* =====================================================
     85. VỊNH VÀ BỜ BIỂN
  ===================================================== */

  addQuestion(
    "geo-vn-bay-085-01",
    "vn-bays",
    "Vịnh Hạ Long thuộc vùng biển nào?",
    "Vịnh Bắc Bộ",
    [
      "Vịnh Thái Lan",
      "Biển Đỏ",
      "Địa Trung Hải",
    ],
    "Vịnh Hạ Long nằm trong khu vực Vịnh Bắc Bộ.",
  );

  addQuestion(
    "geo-vn-bay-085-02",
    "vn-bays",
    "Vịnh Cam Ranh thuộc tỉnh nào?",
    "Khánh Hòa",
    [
      "Hà Giang",
      "Điện Biên",
      "Lai Châu",
    ],
    "Vịnh Cam Ranh nằm ở tỉnh Khánh Hòa.",
  );

  addQuestion(
    "geo-vn-bay-085-03",
    "vn-bays",
    "Vịnh Vân Phong nằm ở tỉnh nào?",
    "Khánh Hòa",
    [
      "Cao Bằng",
      "Bắc Kạn",
      "Tuyên Quang",
    ],
    "Vịnh Vân Phong nằm trên bờ biển tỉnh Khánh Hòa.",
  );

  addQuestion(
    "geo-vn-bay-085-04",
    "vn-bays",
    "Vũng vịnh kín gió thường tạo thuận lợi cho hoạt động nào?",
    "Xây dựng cảng và neo đậu tàu",
    [
      "Trồng lúa trên núi",
      "Khai thác than trên cao nguyên",
      "Nuôi gia súc vùng cực",
    ],
    "Vũng vịnh kín gió giúp tàu thuyền neo đậu an toàn hơn và thuận lợi cho phát triển cảng.",
  );

  addQuestion(
    "geo-vn-bay-085-05",
    "vn-bays",
    "Các vịnh có cảnh quan đẹp và bãi biển thuận lợi có thể phát triển mạnh ngành nào?",
    "Du lịch biển",
    [
      "Khai thác băng",
      "Trồng lúa mì vùng cực",
      "Chăn nuôi tuần lộc",
    ],
    "Cảnh quan biển và vịnh là tài nguyên quan trọng cho phát triển du lịch.",
  );

  addQuestion(
    "geo-vn-bay-085-06",
    "vn-bays",
    "Vịnh Bắc Bộ nằm ở phía nào của Việt Nam?",
    "Phía Đông Bắc",
    [
      "Phía Tây Nam",
      "Phía Tây Tây Nguyên",
      "Giữa đồng bằng sông Cửu Long",
    ],
    "Vịnh Bắc Bộ nằm ở khu vực phía đông bắc của Việt Nam.",
  );

  /* =====================================================
     86. HANG ĐỘNG VÀ ĐỊA HÌNH KARST
  ===================================================== */

  addQuestion(
    "geo-vn-cave-086-01",
    "vn-caves",
    "Phong Nha - Kẻ Bàng nổi tiếng với loại địa hình nào?",
    "Địa hình karst đá vôi",
    [
      "Địa hình băng hà",
      "Sa mạc cát",
      "Đồng bằng phù sa thấp",
    ],
    "Phong Nha - Kẻ Bàng nổi tiếng với hệ thống karst đá vôi và hang động.",
  );

  addQuestion(
    "geo-vn-cave-086-02",
    "vn-caves",
    "Phong Nha - Kẻ Bàng nằm ở tỉnh nào?",
    "Quảng Bình",
    [
      "Cà Mau",
      "An Giang",
      "Đồng Tháp",
    ],
    "Vườn quốc gia Phong Nha - Kẻ Bàng nằm ở tỉnh Quảng Bình.",
  );

  addQuestion(
    "geo-vn-cave-086-03",
    "vn-caves",
    "Hang Sơn Đoòng thuộc khu vực nào?",
    "Phong Nha - Kẻ Bàng",
    [
      "Vịnh Hạ Long",
      "Đồng bằng sông Hồng",
      "Cao nguyên Mộc Châu",
    ],
    "Hang Sơn Đoòng nằm trong khu vực Phong Nha - Kẻ Bàng.",
  );

  addQuestion(
    "geo-vn-cave-086-04",
    "vn-caves",
    "Loại đá nào thường gắn với sự hình thành địa hình karst và nhiều hang động?",
    "Đá vôi",
    [
      "Than đá",
      "Đá bazan duy nhất",
      "Quặng sắt",
    ],
    "Nước hòa tan đá vôi trong thời gian dài có thể tạo nên các dạng địa hình karst và hang động.",
  );

  addQuestion(
    "geo-vn-cave-086-05",
    "vn-caves",
    "Nhũ đá và măng đá trong hang động đá vôi được hình thành chủ yếu nhờ quá trình nào?",
    "Kết tủa khoáng chất từ nước",
    [
      "Nước biển đóng băng",
      "Gió thổi cát sa mạc",
      "Dung nham phun liên tục",
    ],
    "Nước chứa khoáng chất nhỏ giọt và kết tủa trong thời gian dài tạo nên nhũ đá và măng đá.",
  );

  addQuestion(
    "geo-vn-cave-086-06",
    "vn-caves",
    "Hệ thống hang động lớn tạo lợi thế trực tiếp cho loại hình du lịch nào?",
    "Du lịch khám phá",
    [
      "Du lịch trượt tuyết",
      "Du lịch sa mạc",
      "Du lịch vùng cực",
    ],
    "Các hang động có cảnh quan đặc sắc tạo điều kiện phát triển du lịch khám phá và sinh thái.",
  );

  /* =====================================================
     87. ĐẢO VÀ QUẦN ĐẢO
  ===================================================== */

  addQuestion(
    "geo-vn-island-087-01",
    "vn-islands-advanced",
    "Đảo Phú Quốc nằm trong vùng biển nào?",
    "Vịnh Thái Lan",
    [
      "Vịnh Bắc Bộ",
      "Biển Đỏ",
      "Biển Đen",
    ],
    "Phú Quốc nằm trong Vịnh Thái Lan ở phía Tây Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-island-087-02",
    "vn-islands-advanced",
    "Đảo Cát Bà nằm gần thành phố nào?",
    "Hải Phòng",
    [
      "Buôn Ma Thuột",
      "Pleiku",
      "Đà Lạt",
    ],
    "Quần đảo Cát Bà thuộc thành phố Hải Phòng.",
  );

  addQuestion(
    "geo-vn-island-087-03",
    "vn-islands-advanced",
    "Côn Đảo nằm ngoài khơi khu vực nào của Việt Nam?",
    "Phía Nam",
    [
      "Tây Bắc",
      "Cực Bắc",
      "Thượng nguồn sông Hồng",
    ],
    "Côn Đảo nằm ngoài khơi vùng biển phía Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-island-087-04",
    "vn-islands-advanced",
    "Lý Sơn là huyện đảo nổi tiếng thuộc tỉnh nào?",
    "Quảng Ngãi",
    [
      "Lào Cai",
      "Hà Giang",
      "Điện Biên",
    ],
    "Đảo Lý Sơn thuộc tỉnh Quảng Ngãi.",
  );

  addQuestion(
    "geo-vn-island-087-05",
    "vn-islands-advanced",
    "Đảo Phú Quý thuộc tỉnh nào?",
    "Bình Thuận",
    [
      "Cao Bằng",
      "Lạng Sơn",
      "Bắc Kạn",
    ],
    "Đảo Phú Quý thuộc tỉnh Bình Thuận.",
  );

  addQuestion(
    "geo-vn-island-087-06",
    "vn-islands-advanced",
    "Các đảo ven bờ có thể tạo điều kiện phát triển đồng thời những ngành nào?",
    "Du lịch và thủy sản",
    [
      "Khai thác băng và tuần lộc",
      "Trồng lúa mì vùng cực",
      "Khai thác sông băng",
    ],
    "Nhiều đảo có tài nguyên cảnh quan và nguồn lợi biển thuận lợi cho du lịch và thủy sản.",
  );

  /* =====================================================
     88. VƯỜN QUỐC GIA VÀ THIÊN NHIÊN
  ===================================================== */

  addQuestion(
    "geo-vn-nationalpark-088-01",
    "vn-national-parks",
    "Vườn quốc gia Cúc Phương nổi tiếng với hệ sinh thái nào?",
    "Rừng nhiệt đới",
    [
      "Đài nguyên",
      "Sa mạc lạnh",
      "Băng nguyên",
    ],
    "Cúc Phương bảo tồn hệ sinh thái rừng nhiệt đới với đa dạng sinh học cao.",
  );

  addQuestion(
    "geo-vn-nationalpark-088-02",
    "vn-national-parks",
    "Vườn quốc gia Ba Bể gắn với thắng cảnh tự nhiên nổi tiếng nào?",
    "Hồ Ba Bể",
    [
      "Vịnh Cam Ranh",
      "Mũi Cà Mau",
      "Đảo Phú Quốc",
    ],
    "Hồ Ba Bể là cảnh quan nổi bật của Vườn quốc gia Ba Bể.",
  );

  addQuestion(
    "geo-vn-nationalpark-088-03",
    "vn-national-parks",
    "Vườn quốc gia Phong Nha - Kẻ Bàng có giá trị nổi bật về yếu tố nào?",
    "Địa chất, địa mạo và đa dạng sinh học",
    [
      "Băng hà và đài nguyên",
      "Sa mạc nóng",
      "Núi lửa đang hoạt động",
    ],
    "Phong Nha - Kẻ Bàng nổi bật với địa chất karst, hang động và đa dạng sinh học.",
  );

  addQuestion(
    "geo-vn-nationalpark-088-04",
    "vn-national-parks",
    "Mục tiêu quan trọng của các vườn quốc gia là gì?",
    "Bảo tồn thiên nhiên và đa dạng sinh học",
    [
      "Thay toàn bộ rừng bằng đô thị",
      "Khai thác hết khoáng sản",
      "Loại bỏ toàn bộ động vật hoang dã",
    ],
    "Vườn quốc gia có chức năng quan trọng trong bảo tồn hệ sinh thái và đa dạng sinh học.",
  );

  addQuestion(
    "geo-vn-nationalpark-088-05",
    "vn-national-parks",
    "Hoạt động du lịch nào phù hợp hơn với mục tiêu bảo tồn tại vườn quốc gia?",
    "Du lịch sinh thái có kiểm soát",
    [
      "Phá rừng để mở rộng khu vui chơi",
      "Săn bắt động vật tự do",
      "Khai thác khoáng sản quy mô lớn",
    ],
    "Du lịch sinh thái được quản lý hợp lý có thể kết hợp tham quan với bảo tồn thiên nhiên.",
  );

  addQuestion(
    "geo-vn-nationalpark-088-06",
    "vn-national-parks",
    "Việc bảo vệ rừng đầu nguồn có tác dụng quan trọng nào?",
    "Giữ nước và hạn chế xói mòn",
    [
      "Làm tăng sa mạc hóa ngay lập tức",
      "Tạo thêm nước biển",
      "Làm núi cao thêm",
    ],
    "Rừng đầu nguồn giúp giữ nước, bảo vệ đất và giảm dòng chảy mặt.",
  );

  /* =====================================================
     89. NHẬN DIỆN ĐỊA DANH
  ===================================================== */

  addQuestion(
    "geo-vn-landmark-089-01",
    "vn-landmarks",
    "Địa danh nào nổi tiếng với ruộng bậc thang ở vùng núi phía Bắc?",
    "Mù Cang Chải",
    [
      "Mũi Né",
      "Cửa Lò",
      "Vũng Tàu",
    ],
    "Mù Cang Chải nổi tiếng với cảnh quan ruộng bậc thang.",
  );

  addQuestion(
    "geo-vn-landmark-089-02",
    "vn-landmarks",
    "Sa Pa thuộc khu vực địa hình nào?",
    "Vùng núi Tây Bắc",
    [
      "Đồng bằng sông Cửu Long",
      "Ven biển cực Nam",
      "Đồng bằng Đông Nam Bộ",
    ],
    "Sa Pa nằm ở vùng núi Tây Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-landmark-089-03",
    "vn-landmarks",
    "Đà Lạt nổi tiếng với khí hậu mát mẻ chủ yếu do yếu tố nào?",
    "Độ cao địa hình",
    [
      "Nằm gần Bắc Cực",
      "Có băng hà",
      "Nằm dưới mực nước biển",
    ],
    "Đà Lạt nằm ở độ cao lớn trên cao nguyên nên có khí hậu mát hơn vùng thấp.",
  );

  addQuestion(
    "geo-vn-landmark-089-04",
    "vn-landmarks",
    "Mũi Né là địa danh du lịch ven biển thuộc tỉnh nào?",
    "Bình Thuận",
    [
      "Hà Giang",
      "Lai Châu",
      "Điện Biên",
    ],
    "Mũi Né thuộc tỉnh Bình Thuận và nổi tiếng với du lịch biển.",
  );

  addQuestion(
    "geo-vn-landmark-089-05",
    "vn-landmarks",
    "Nha Trang là thành phố ven biển thuộc tỉnh nào?",
    "Khánh Hòa",
    [
      "Lào Cai",
      "Sơn La",
      "Hòa Bình",
    ],
    "Nha Trang là thành phố ven biển thuộc tỉnh Khánh Hòa.",
  );

  addQuestion(
    "geo-vn-landmark-089-06",
    "vn-landmarks",
    "Buôn Ma Thuột là đô thị lớn gắn với vùng địa lý nào?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Tây Nam Bộ",
      "Đông Bắc ven biển",
    ],
    "Buôn Ma Thuột là một đô thị lớn của khu vực Tây Nguyên.",
  );

  /* =====================================================
     90. SUY LUẬN ĐỊA DANH TỔNG HỢP
  ===================================================== */

  addQuestion(
    "geo-vn-landmark-reasoning-090-01",
    "vn-landmark-reasoning",
    "Một địa danh nằm ở Hà Giang, nổi tiếng với cao nguyên đá và cảnh quan núi đá vôi. Địa danh phù hợp nhất là gì?",
    "Đồng Văn",
    [
      "Phú Quốc",
      "Cà Mau",
      "Vũng Tàu",
    ],
    "Đồng Văn nằm trong khu vực Cao nguyên đá Đồng Văn ở Hà Giang.",
  );

  addQuestion(
    "geo-vn-landmark-reasoning-090-02",
    "vn-landmark-reasoning",
    "Một địa danh thuộc Quảng Bình, nổi tiếng với hang động và địa hình karst. Đó là nơi nào?",
    "Phong Nha - Kẻ Bàng",
    [
      "Mũi Cà Mau",
      "Cao nguyên Mộc Châu",
      "Vịnh Cam Ranh",
    ],
    "Phong Nha - Kẻ Bàng thuộc Quảng Bình và nổi tiếng với hệ thống hang động karst.",
  );

  addQuestion(
    "geo-vn-landmark-reasoning-090-03",
    "vn-landmark-reasoning",
    "Một địa danh thuộc Quảng Ninh, có hàng nghìn đảo đá vôi trên biển và nổi tiếng về du lịch. Đó là nơi nào?",
    "Vịnh Hạ Long",
    [
      "Hồ Ba Bể",
      "Cao nguyên Lâm Viên",
      "Mũi Cà Mau",
    ],
    "Vịnh Hạ Long thuộc Quảng Ninh, nổi tiếng với cảnh quan đảo đá vôi.",
  );

  addQuestion(
    "geo-vn-landmark-reasoning-090-04",
    "vn-landmark-reasoning",
    "Một thành phố nằm trên cao nguyên Lâm Viên, có khí hậu mát mẻ quanh năm. Đó là thành phố nào?",
    "Đà Lạt",
    [
      "Cần Thơ",
      "Hải Phòng",
      "Cà Mau",
    ],
    "Đà Lạt nằm trên cao nguyên Lâm Viên và nổi tiếng với khí hậu mát mẻ.",
  );

  addQuestion(
    "geo-vn-landmark-reasoning-090-05",
    "vn-landmark-reasoning",
    "Một hòn đảo lớn nằm ở Vịnh Thái Lan, nổi tiếng về du lịch biển. Đó là đảo nào?",
    "Phú Quốc",
    [
      "Cát Bà",
      "Lý Sơn",
      "Cồn Cỏ",
    ],
    "Phú Quốc là đảo lớn nằm trong Vịnh Thái Lan và là trung tâm du lịch biển quan trọng.",
  );

  addQuestion(
    "geo-vn-landmark-reasoning-090-06",
    "vn-landmark-reasoning",
    "Một địa danh thuộc Cao Bằng, nằm gần biên giới Việt - Trung và nổi tiếng với cảnh quan thác nước. Đó là nơi nào?",
    "Thác Bản Giốc",
    [
      "Vịnh Hạ Long",
      "Hồ Ba Bể",
      "Mũi Né",
    ],
    "Thác Bản Giốc thuộc Cao Bằng và nằm ở khu vực biên giới Việt Nam - Trung Quốc.",
  );

    /* =====================================================
     91. SÔNG LỚN VÀ KHU VỰC
  ===================================================== */

  addQuestion(
    "geo-vn-river-091-01",
    "vn-rivers-advanced",
    "Sông Đà là phụ lưu lớn của hệ thống sông nào?",
    "Sông Hồng",
    [
      "Sông Đồng Nai",
      "Sông Thu Bồn",
      "Sông Cả",
    ],
    "Sông Đà là một phụ lưu lớn và quan trọng của hệ thống sông Hồng.",
  );

  addQuestion(
    "geo-vn-river-091-02",
    "vn-rivers-advanced",
    "Sông Hậu thuộc hệ thống sông lớn nào?",
    "Sông Mê Công",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Cả",
    ],
    "Sông Hậu là một nhánh lớn của hệ thống sông Mê Công ở Việt Nam.",
  );

  addQuestion(
    "geo-vn-river-091-03",
    "vn-rivers-advanced",
    "Sông Tiền chảy chủ yếu qua vùng nào của Việt Nam?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Bắc Trung Bộ",
    ],
    "Sông Tiền là một trong những dòng sông chính của đồng bằng sông Cửu Long.",
  );

  addQuestion(
    "geo-vn-river-091-04",
    "vn-rivers-advanced",
    "Sông Đồng Nai có vai trò đặc biệt quan trọng đối với khu vực nào?",
    "Đông Nam Bộ",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Cực Bắc",
    ],
    "Hệ thống sông Đồng Nai có vai trò lớn đối với cấp nước, thủy điện và kinh tế của Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-river-091-05",
    "vn-rivers-advanced",
    "Sông Thu Bồn gắn liền với khu vực nào?",
    "Quảng Nam",
    [
      "Hà Giang",
      "Cao Bằng",
      "Cà Mau",
    ],
    "Sông Thu Bồn là một hệ thống sông quan trọng của tỉnh Quảng Nam.",
  );

  addQuestion(
    "geo-vn-river-091-06",
    "vn-rivers-advanced",
    "Sông Hương chảy qua thành phố nào?",
    "Huế",
    [
      "Hải Phòng",
      "Cần Thơ",
      "Buôn Ma Thuột",
    ],
    "Sông Hương là dòng sông nổi tiếng chảy qua thành phố Huế.",
  );

  /* =====================================================
     92. ĐÈO NỔI TIẾNG
  ===================================================== */

  addQuestion(
    "geo-vn-pass-092-01",
    "vn-mountain-passes",
    "Đèo Hải Vân nằm giữa Huế và thành phố nào?",
    "Đà Nẵng",
    [
      "Hà Nội",
      "Cần Thơ",
      "Hải Phòng",
    ],
    "Đèo Hải Vân nằm trên tuyến giao thông giữa khu vực Huế và Đà Nẵng.",
  );

  addQuestion(
    "geo-vn-pass-092-02",
    "vn-mountain-passes",
    "Đèo Hải Vân nằm trên dãy núi nào?",
    "Bạch Mã",
    [
      "Hoàng Liên Sơn",
      "Tam Đảo",
      "Đông Triều",
    ],
    "Đèo Hải Vân nằm trên nhánh núi Bạch Mã đâm ngang ra biển.",
  );

  addQuestion(
    "geo-vn-pass-092-03",
    "vn-mountain-passes",
    "Đèo Ô Quy Hồ nằm ở vùng nào của Việt Nam?",
    "Tây Bắc",
    [
      "Đồng bằng sông Cửu Long",
      "Đông Nam Bộ",
      "Tây Nam Bộ",
    ],
    "Đèo Ô Quy Hồ nằm trong vùng núi Tây Bắc.",
  );

  addQuestion(
    "geo-vn-pass-092-04",
    "vn-mountain-passes",
    "Đèo Mã Pí Lèng thuộc tỉnh nào?",
    "Hà Giang",
    [
      "Bình Dương",
      "Bến Tre",
      "Tây Ninh",
    ],
    "Đèo Mã Pí Lèng là một địa danh nổi tiếng của Hà Giang.",
  );

  addQuestion(
    "geo-vn-pass-092-05",
    "vn-mountain-passes",
    "Các đèo lớn ở Việt Nam thường xuất hiện ở dạng địa hình nào?",
    "Vùng núi",
    [
      "Đồng bằng thấp hoàn toàn",
      "Ngoài khơi xa",
      "Giữa các hồ nước",
    ],
    "Đèo là những vị trí thấp tương đối trên các dãy núi, thường được sử dụng làm đường vượt núi.",
  );

  addQuestion(
    "geo-vn-pass-092-06",
    "vn-mountain-passes",
    "Địa hình đèo dốc thường gây khó khăn lớn nhất cho hoạt động nào?",
    "Giao thông đường bộ",
    [
      "Đánh bắt cá biển",
      "Nuôi thủy sản nước lợ",
      "Vận tải hàng hải",
    ],
    "Đường qua đèo thường quanh co và có độ dốc lớn nên gây khó khăn cho giao thông đường bộ.",
  );

  /* =====================================================
     93. NÚI VÀ ĐỈNH NÚI
  ===================================================== */

  addQuestion(
    "geo-vn-mountain-093-01",
    "vn-mountains-advanced",
    "Fansipan nằm ở vùng nào của Việt Nam?",
    "Tây Bắc",
    [
      "Tây Nam Bộ",
      "Đông Nam Bộ",
      "Đồng bằng sông Cửu Long",
    ],
    "Fansipan nằm trong dãy Hoàng Liên Sơn thuộc vùng Tây Bắc.",
  );

  addQuestion(
    "geo-vn-mountain-093-02",
    "vn-mountains-advanced",
    "Fansipan thuộc dãy núi nào?",
    "Hoàng Liên Sơn",
    [
      "Trường Sơn Nam",
      "Bạch Mã",
      "Tam Đảo",
    ],
    "Fansipan thuộc dãy Hoàng Liên Sơn.",
  );

  addQuestion(
    "geo-vn-mountain-093-03",
    "vn-mountains-advanced",
    "Đỉnh Fansipan có độ cao xấp xỉ bao nhiêu mét?",
    "3.143 m",
    [
      "1.143 m",
      "2.143 m",
      "5.143 m",
    ],
    "Fansipan có độ cao khoảng 3.143 m so với mực nước biển.",
  );

  addQuestion(
    "geo-vn-mountain-093-04",
    "vn-mountains-advanced",
    "Núi Bà Đen thuộc tỉnh nào?",
    "Tây Ninh",
    [
      "Lào Cai",
      "Cao Bằng",
      "Hà Giang",
    ],
    "Núi Bà Đen nằm tại tỉnh Tây Ninh.",
  );

  addQuestion(
    "geo-vn-mountain-093-05",
    "vn-mountains-advanced",
    "Núi Ngọc Linh nằm trong khu vực nào?",
    "Trường Sơn",
    [
      "Đồng bằng sông Hồng",
      "Đồng bằng sông Cửu Long",
      "Vịnh Bắc Bộ",
    ],
    "Khối núi Ngọc Linh thuộc hệ thống Trường Sơn.",
  );

  addQuestion(
    "geo-vn-mountain-093-06",
    "vn-mountains-advanced",
    "Khi độ cao địa hình tăng, nhiệt độ không khí nhìn chung thay đổi thế nào?",
    "Giảm xuống",
    [
      "Luôn tăng mạnh",
      "Không bao giờ thay đổi",
      "Tăng gấp đôi sau mỗi 100 m",
    ],
    "Trong tầng đối lưu, nhiệt độ nhìn chung giảm khi độ cao tăng.",
  );

  /* =====================================================
     94. CỬA KHẨU VÀ BIÊN GIỚI
  ===================================================== */

  addQuestion(
    "geo-vn-bordergate-094-01",
    "vn-border-gates",
    "Cửa khẩu Hữu Nghị nằm trên biên giới Việt Nam với quốc gia nào?",
    "Trung Quốc",
    [
      "Campuchia",
      "Thái Lan",
      "Malaysia",
    ],
    "Cửa khẩu Hữu Nghị nằm trên biên giới Việt Nam - Trung Quốc.",
  );

  addQuestion(
    "geo-vn-bordergate-094-02",
    "vn-border-gates",
    "Cửa khẩu Hữu Nghị thuộc tỉnh nào?",
    "Lạng Sơn",
    [
      "Cà Mau",
      "Bến Tre",
      "Đồng Tháp",
    ],
    "Cửa khẩu quốc tế Hữu Nghị nằm tại tỉnh Lạng Sơn.",
  );

  addQuestion(
    "geo-vn-bordergate-094-03",
    "vn-border-gates",
    "Cửa khẩu Lào Cai kết nối Việt Nam với quốc gia nào?",
    "Trung Quốc",
    [
      "Thái Lan",
      "Myanmar",
      "Malaysia",
    ],
    "Lào Cai nằm trên tuyến biên giới Việt Nam - Trung Quốc.",
  );

  addQuestion(
    "geo-vn-bordergate-094-04",
    "vn-border-gates",
    "Cửa khẩu Lao Bảo thuộc tỉnh nào?",
    "Quảng Trị",
    [
      "Hà Giang",
      "Bắc Kạn",
      "Cà Mau",
    ],
    "Cửa khẩu Lao Bảo nằm tại tỉnh Quảng Trị.",
  );

  addQuestion(
    "geo-vn-bordergate-094-05",
    "vn-border-gates",
    "Cửa khẩu Lao Bảo nằm trên biên giới Việt Nam với quốc gia nào?",
    "Lào",
    [
      "Trung Quốc",
      "Thái Lan",
      "Malaysia",
    ],
    "Lao Bảo là cửa khẩu quan trọng trên biên giới Việt Nam - Lào.",
  );

  addQuestion(
    "geo-vn-bordergate-094-06",
    "vn-border-gates",
    "Các cửa khẩu quốc tế có vai trò quan trọng nhất đối với hoạt động nào?",
    "Giao thương qua biên giới",
    [
      "Đánh bắt cá đại dương",
      "Khai thác dầu ngoài khơi",
      "Nuôi trồng san hô",
    ],
    "Cửa khẩu là đầu mối quan trọng cho giao thương và đi lại giữa các quốc gia.",
  );

  /* =====================================================
     95. ĐỒNG BẰNG VÀ PHÙ SA
  ===================================================== */

  addQuestion(
    "geo-vn-delta-095-01",
    "vn-deltas-advanced",
    "Đồng bằng sông Hồng được bồi đắp chủ yếu bởi hệ thống sông nào?",
    "Sông Hồng và sông Thái Bình",
    [
      "Sông Tiền và sông Hậu",
      "Sông Đồng Nai và sông Bé",
      "Sông Thu Bồn và sông Ba",
    ],
    "Đồng bằng sông Hồng được hình thành và bồi đắp chủ yếu bởi hệ thống sông Hồng và sông Thái Bình.",
  );

  addQuestion(
    "geo-vn-delta-095-02",
    "vn-deltas-advanced",
    "Đồng bằng sông Cửu Long được bồi đắp chủ yếu bởi hệ thống sông nào?",
    "Sông Mê Công",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Cả",
    ],
    "Đồng bằng sông Cửu Long được hình thành chủ yếu từ phù sa của hệ thống sông Mê Công.",
  );

  addQuestion(
    "geo-vn-delta-095-03",
    "vn-deltas-advanced",
    "Các đồng bằng ven biển miền Trung thường có đặc điểm nào?",
    "Nhỏ và hẹp",
    [
      "Rất rộng và liên tục",
      "Luôn nằm trên độ cao trên 2.000 m",
      "Hoàn toàn không có sông",
    ],
    "Do các dãy núi tiến gần ra biển, nhiều đồng bằng ven biển miền Trung có diện tích nhỏ và hẹp.",
  );

  addQuestion(
    "geo-vn-delta-095-04",
    "vn-deltas-advanced",
    "Loại đất phổ biến và có giá trị nông nghiệp ở nhiều đồng bằng là gì?",
    "Đất phù sa",
    [
      "Đất băng",
      "Đất hoang mạc",
      "Đất đài nguyên",
    ],
    "Đất phù sa do sông bồi đắp có giá trị lớn đối với sản xuất nông nghiệp.",
  );

  addQuestion(
    "geo-vn-delta-095-05",
    "vn-deltas-advanced",
    "Địa hình tương đối bằng phẳng của đồng bằng thuận lợi cho hoạt động nào?",
    "Xây dựng và giao thông",
    [
      "Leo núi chuyên nghiệp",
      "Khai thác băng",
      "Trượt tuyết quanh năm",
    ],
    "Địa hình bằng phẳng tạo nhiều thuận lợi cho xây dựng cơ sở hạ tầng và giao thông.",
  );

  addQuestion(
    "geo-vn-delta-095-06",
    "vn-deltas-advanced",
    "Tại sao nhiều đô thị lớn của Việt Nam hình thành ở đồng bằng?",
    "Địa hình thuận lợi và tập trung đông dân",
    [
      "Vì đồng bằng luôn có khí hậu lạnh",
      "Vì không có sông",
      "Vì không thể sản xuất nông nghiệp",
    ],
    "Đồng bằng có địa hình thuận lợi, dân cư đông và hệ thống giao thông phát triển.",
  );

  /* =====================================================
     96. CÂY TRỒNG THEO VÙNG
  ===================================================== */

  addQuestion(
    "geo-vn-crop-096-01",
    "vn-regional-crops",
    "Tây Nguyên là vùng sản xuất nổi bật của loại cây nào?",
    "Cà phê",
    [
      "Lúa mì vùng lạnh",
      "Ô liu Địa Trung Hải",
      "Chà là sa mạc",
    ],
    "Tây Nguyên là vùng sản xuất cà phê quan trọng hàng đầu của Việt Nam.",
  );

  addQuestion(
    "geo-vn-crop-096-02",
    "vn-regional-crops",
    "Đất đỏ bazan đặc biệt phù hợp với nhóm cây nào?",
    "Cây công nghiệp lâu năm",
    [
      "Rong biển",
      "Cây vùng cực",
      "Thực vật đài nguyên",
    ],
    "Đất đỏ bazan thuận lợi cho nhiều cây công nghiệp lâu năm như cà phê, cao su và hồ tiêu.",
  );

  addQuestion(
    "geo-vn-crop-096-03",
    "vn-regional-crops",
    "Đông Nam Bộ nổi bật với cây công nghiệp lâu năm nào?",
    "Cao su",
    [
      "Lúa mì",
      "Lúa mạch vùng lạnh",
      "Rêu địa cực",
    ],
    "Đông Nam Bộ là một trong những vùng trồng cao su quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-crop-096-04",
    "vn-regional-crops",
    "Trung du và miền núi phía Bắc nổi tiếng với cây công nghiệp nào?",
    "Chè",
    [
      "Chà là",
      "Ô liu",
      "Lúa mì mùa đông",
    ],
    "Chè là cây công nghiệp quan trọng ở nhiều tỉnh trung du và miền núi phía Bắc.",
  );

  addQuestion(
    "geo-vn-crop-096-05",
    "vn-regional-crops",
    "Đồng bằng sông Cửu Long nổi bật nhất với cây lương thực nào?",
    "Lúa",
    [
      "Lúa mì",
      "Đại mạch",
      "Yến mạch",
    ],
    "Đồng bằng sông Cửu Long là vùng sản xuất lúa lớn của Việt Nam.",
  );

  addQuestion(
    "geo-vn-crop-096-06",
    "vn-regional-crops",
    "Khí hậu mát mẻ của Đà Lạt thuận lợi cho sản xuất nhóm nông sản nào?",
    "Rau và hoa",
    [
      "Chà là sa mạc",
      "Rêu Bắc Cực",
      "Cây vùng băng giá",
    ],
    "Khí hậu cao nguyên mát mẻ giúp Đà Lạt phát triển mạnh sản xuất rau và hoa.",
  );

  /* =====================================================
     97. THỦY ĐIỆN VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-hydropower-097-01",
    "vn-hydropower",
    "Nhà máy thủy điện Hòa Bình được xây dựng trên sông nào?",
    "Sông Đà",
    [
      "Sông Hương",
      "Sông Tiền",
      "Sông Hậu",
    ],
    "Nhà máy thủy điện Hòa Bình được xây dựng trên sông Đà.",
  );

  addQuestion(
    "geo-vn-hydropower-097-02",
    "vn-hydropower",
    "Nhà máy thủy điện Sơn La nằm trên sông nào?",
    "Sông Đà",
    [
      "Sông Hồng",
      "Sông Đồng Nai",
      "Sông Thu Bồn",
    ],
    "Thủy điện Sơn La được xây dựng trên sông Đà.",
  );

  addQuestion(
    "geo-vn-hydropower-097-03",
    "vn-hydropower",
    "Nhà máy thủy điện Lai Châu được xây dựng trên sông nào?",
    "Sông Đà",
    [
      "Sông Hậu",
      "Sông Tiền",
      "Sông Hương",
    ],
    "Thủy điện Lai Châu là một công trình thủy điện lớn trên sông Đà.",
  );

  addQuestion(
    "geo-vn-hydropower-097-04",
    "vn-hydropower",
    "Vùng núi có tiềm năng thủy điện lớn chủ yếu nhờ đặc điểm nào?",
    "Sông có độ dốc lớn",
    [
      "Không có nước",
      "Địa hình hoàn toàn bằng phẳng",
      "Luôn có băng hà",
    ],
    "Sông ngòi ở vùng núi có độ dốc và chênh lệch độ cao lớn nên có tiềm năng thủy điện.",
  );

  addQuestion(
    "geo-vn-hydropower-097-05",
    "vn-hydropower",
    "Ngoài phát điện, hồ thủy điện có thể góp phần thực hiện nhiệm vụ nào?",
    "Điều tiết dòng chảy",
    [
      "Tạo núi mới",
      "Tạo nước biển",
      "Làm tăng độ cao địa hình",
    ],
    "Hồ thủy điện có thể góp phần điều tiết dòng chảy và cung cấp nước.",
  );

  addQuestion(
    "geo-vn-hydropower-097-06",
    "vn-hydropower",
    "Nguồn năng lượng của thủy điện thuộc nhóm nào?",
    "Năng lượng tái tạo",
    [
      "Nhiên liệu hóa thạch",
      "Khoáng sản kim loại",
      "Nhiên liệu hạt nhân",
    ],
    "Thủy điện khai thác năng lượng của vòng tuần hoàn nước và được xếp vào nhóm năng lượng tái tạo.",
  );

  /* =====================================================
     98. SUY LUẬN ĐỊA HÌNH
  ===================================================== */

  addQuestion(
    "geo-vn-terrain-reasoning-098-01",
    "vn-terrain-reasoning",
    "Một khu vực có địa hình cao, dốc, nhiều sông suối ngắn và nước chảy mạnh. Ngành năng lượng nào có nhiều tiềm năng?",
    "Thủy điện",
    [
      "Điện từ than bùn duy nhất",
      "Điện từ thủy triều trên núi",
      "Điện từ sóng biển",
    ],
    "Địa hình dốc và dòng nước mạnh tạo tiềm năng lớn cho thủy điện.",
  );

  addQuestion(
    "geo-vn-terrain-reasoning-098-02",
    "vn-terrain-reasoning",
    "Một vùng có đất đỏ bazan rộng lớn và khí hậu nhiệt đới. Hoạt động nào phù hợp nhất?",
    "Trồng cây công nghiệp lâu năm",
    [
      "Nuôi tuần lộc",
      "Trồng cây vùng cực",
      "Khai thác băng",
    ],
    "Đất bazan và khí hậu nhiệt đới thuận lợi cho nhiều cây công nghiệp lâu năm.",
  );

  addQuestion(
    "geo-vn-terrain-reasoning-098-03",
    "vn-terrain-reasoning",
    "Một vùng thấp, bằng phẳng, có nhiều phù sa và nguồn nước dồi dào. Cây trồng nào phù hợp?",
    "Lúa nước",
    [
      "Xương rồng sa mạc",
      "Rêu địa cực",
      "Thông vùng băng giá",
    ],
    "Đồng bằng phù sa có nguồn nước dồi dào rất thuận lợi cho trồng lúa nước.",
  );

  addQuestion(
    "geo-vn-terrain-reasoning-098-04",
    "vn-terrain-reasoning",
    "Một vùng núi có mưa rất lớn và bị mất nhiều rừng. Nguy cơ nào có thể tăng?",
    "Lũ quét và sạt lở đất",
    [
      "Băng trôi",
      "Nước biển đóng băng",
      "Bão cát đại dương",
    ],
    "Mưa lớn kết hợp địa hình dốc và suy giảm rừng làm tăng nguy cơ lũ quét, sạt lở.",
  );

  addQuestion(
    "geo-vn-terrain-reasoning-098-05",
    "vn-terrain-reasoning",
    "Một khu vực ven biển có vũng vịnh sâu và kín gió. Hoạt động nào có lợi thế?",
    "Phát triển cảng biển",
    [
      "Trồng lúa trên núi cao",
      "Khai thác băng",
      "Nuôi tuần lộc",
    ],
    "Vũng vịnh sâu và kín gió tạo điều kiện thuận lợi cho xây dựng cảng và neo đậu tàu.",
  );

  addQuestion(
    "geo-vn-terrain-reasoning-098-06",
    "vn-terrain-reasoning",
    "Một vùng cao có khí hậu mát hơn vùng đồng bằng xung quanh. Nguyên nhân hợp lý nhất là gì?",
    "Độ cao địa hình lớn",
    [
      "Gần tâm Trái Đất hơn",
      "Không nhận ánh sáng Mặt Trời",
      "Luôn có băng hà",
    ],
    "Nhiệt độ nhìn chung giảm theo độ cao nên vùng cao thường mát hơn vùng thấp.",
  );

  /* =====================================================
     99. SUY LUẬN KINH TẾ THEO VÙNG
  ===================================================== */

  addQuestion(
    "geo-vn-economic-region-099-01",
    "vn-economic-reasoning",
    "Một vùng có đường bờ biển dài, nhiều bãi biển đẹp và khí hậu ấm. Ngành nào có lợi thế phát triển?",
    "Du lịch biển",
    [
      "Khai thác băng",
      "Trồng cây vùng cực",
      "Nuôi tuần lộc",
    ],
    "Bãi biển và khí hậu thuận lợi tạo điều kiện phát triển du lịch biển.",
  );

  addQuestion(
    "geo-vn-economic-region-099-02",
    "vn-economic-reasoning",
    "Một vùng có ngư trường rộng và nhiều cảng cá. Hoạt động kinh tế phù hợp nhất là gì?",
    "Khai thác thủy sản",
    [
      "Trồng lúa mì vùng lạnh",
      "Khai thác băng hà",
      "Chăn nuôi tuần lộc",
    ],
    "Ngư trường và cảng cá là điều kiện quan trọng cho khai thác thủy sản.",
  );

  addQuestion(
    "geo-vn-economic-region-099-03",
    "vn-economic-reasoning",
    "Một đồng bằng có dân số đông và nhiều đô thị lớn thường có lợi thế nào?",
    "Thị trường tiêu thụ lớn",
    [
      "Không có lao động",
      "Không có nhu cầu hàng hóa",
      "Hoàn toàn không có giao thông",
    ],
    "Dân số đông và đô thị phát triển tạo nên thị trường tiêu thụ hàng hóa và dịch vụ lớn.",
  );

  addQuestion(
    "geo-vn-economic-region-099-04",
    "vn-economic-reasoning",
    "Một khu vực nằm gần tuyến hàng hải quốc tế và có cảng nước sâu có lợi thế phát triển ngành nào?",
    "Vận tải biển và logistics",
    [
      "Khai thác băng",
      "Trồng lúa trên đỉnh núi",
      "Nuôi động vật vùng cực",
    ],
    "Vị trí gần tuyến hàng hải và cảng nước sâu thuận lợi cho vận tải biển và logistics.",
  );

  addQuestion(
    "geo-vn-economic-region-099-05",
    "vn-economic-reasoning",
    "Một vùng có nhiều sông ngòi, kênh rạch và địa hình thấp bằng phẳng có thể phát triển tốt loại giao thông nào?",
    "Đường thủy",
    [
      "Đường băng trên tuyết",
      "Đường sắt leo núi duy nhất",
      "Xe trượt tuyết",
    ],
    "Mạng lưới sông và kênh rạch dày đặc thuận lợi cho giao thông đường thủy.",
  );

  addQuestion(
    "geo-vn-economic-region-099-06",
    "vn-economic-reasoning",
    "Một vùng chuyên canh cây công nghiệp quy mô lớn cần phát triển ngành nào để nâng cao giá trị sản phẩm?",
    "Công nghiệp chế biến",
    [
      "Khai thác băng",
      "Đóng tàu ngầm duy nhất",
      "Sản xuất tuyết nhân tạo",
    ],
    "Công nghiệp chế biến giúp nâng cao giá trị và khả năng tiêu thụ nông sản.",
  );

  /* =====================================================
     100. TỔNG HỢP ĐỊA LÝ VIỆT NAM
  ===================================================== */

  addQuestion(
    "geo-vn-summary-100-01",
    "vn-geography-summary",
    "Nếu đi từ Hà Nội đến Thành phố Hồ Chí Minh, hướng di chuyển chính là hướng nào?",
    "Từ Bắc xuống Nam",
    [
      "Từ Nam lên Bắc",
      "Từ Tây sang Đông hoàn toàn",
      "Từ biển vào Tây Bắc",
    ],
    "Hà Nội nằm ở miền Bắc còn Thành phố Hồ Chí Minh nằm ở miền Nam Việt Nam.",
  );

  addQuestion(
    "geo-vn-summary-100-02",
    "vn-geography-summary",
    "Nếu đi từ Tây Nguyên xuống vùng duyên hải Nam Trung Bộ, địa hình nhìn chung thay đổi thế nào?",
    "Từ cao xuống thấp",
    [
      "Từ biển lên núi cao hơn",
      "Không thay đổi độ cao",
      "Từ đồng bằng xuống đáy đại dương",
    ],
    "Tây Nguyên có địa hình cao nguyên, trong khi vùng duyên hải nằm thấp hơn về phía biển.",
  );

  addQuestion(
    "geo-vn-summary-100-03",
    "vn-geography-summary",
    "Vùng nào của Việt Nam nổi bật đồng thời về sản xuất lúa, thủy sản và mạng lưới sông ngòi dày đặc?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Đồng bằng sông Cửu Long có thế mạnh nổi bật về lúa, thủy sản và hệ thống sông ngòi, kênh rạch.",
  );

  addQuestion(
    "geo-vn-summary-100-04",
    "vn-geography-summary",
    "Vùng nào nổi bật với đất bazan, cà phê và địa hình cao nguyên?",
    "Tây Nguyên",
    [
      "Đồng bằng sông Hồng",
      "Đồng bằng sông Cửu Long",
      "Vịnh Bắc Bộ",
    ],
    "Tây Nguyên có các cao nguyên bazan rộng và là vùng sản xuất cà phê quan trọng.",
  );

  addQuestion(
    "geo-vn-summary-100-05",
    "vn-geography-summary",
    "Vùng nào có Hoàng Liên Sơn, Fansipan và nhiều địa hình núi cao?",
    "Tây Bắc",
    [
      "Đông Nam Bộ",
      "Đồng bằng sông Cửu Long",
      "Tây Nam Bộ",
    ],
    "Hoàng Liên Sơn và Fansipan nằm trong vùng Tây Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-summary-100-06",
    "vn-geography-summary",
    "Đặc điểm nào giải thích Việt Nam có tiềm năng phát triển đồng thời kinh tế biển và kinh tế đất liền đa dạng?",
    "Lãnh thổ kéo dài, giáp biển và địa hình đa dạng",
    [
      "Việt Nam hoàn toàn là quốc gia đảo",
      "Lãnh thổ chỉ có đồng bằng",
      "Việt Nam không có vùng núi",
    ],
    "Lãnh thổ kéo dài, đường bờ biển dài và địa hình đa dạng tạo điều kiện phát triển nhiều hoạt động kinh tế khác nhau.",
  );

    /* =====================================================
     101. TỈNH GIÁP BIỂN
  ===================================================== */

  addQuestion(
    "geo-vn-coastal-101-01",
    "vn-coastal-provinces",
    "Tỉnh nào sau đây giáp Biển Đông?",
    "Quảng Ninh",
    [
      "Hà Giang",
      "Điện Biên",
      "Lai Châu",
    ],
    "Quảng Ninh là tỉnh ven biển ở vùng Đông Bắc Việt Nam.",
  );

  addQuestion(
    "geo-vn-coastal-101-02",
    "vn-coastal-provinces",
    "Tỉnh nào sau đây không giáp biển?",
    "Đắk Lắk",
    [
      "Khánh Hòa",
      "Bình Thuận",
      "Quảng Nam",
    ],
    "Đắk Lắk nằm trong khu vực Tây Nguyên và không giáp biển.",
  );

  addQuestion(
    "geo-vn-coastal-101-03",
    "vn-coastal-provinces",
    "Khánh Hòa thuộc nhóm tỉnh có lợi thế nổi bật nào?",
    "Du lịch biển và cảng biển",
    [
      "Khai thác băng",
      "Nông nghiệp vùng cực",
      "Chăn nuôi tuần lộc",
    ],
    "Khánh Hòa có đường bờ biển, nhiều vịnh đẹp và hệ thống cảng biển.",
  );

  addQuestion(
    "geo-vn-coastal-101-04",
    "vn-coastal-provinces",
    "Bình Thuận nằm ven vùng biển nào?",
    "Biển Đông",
    [
      "Biển Đen",
      "Biển Baltic",
      "Địa Trung Hải",
    ],
    "Bình Thuận là tỉnh ven Biển Đông ở khu vực Nam Trung Bộ.",
  );

  addQuestion(
    "geo-vn-coastal-101-05",
    "vn-coastal-provinces",
    "Tỉnh nào sau đây thuộc đồng bằng sông Cửu Long và có bờ biển?",
    "Cà Mau",
    [
      "An Giang",
      "Đồng Tháp",
      "Vĩnh Long",
    ],
    "Cà Mau nằm ở cực Nam và có bờ biển dài.",
  );

  addQuestion(
    "geo-vn-coastal-101-06",
    "vn-coastal-provinces",
    "Lợi thế chung của nhiều tỉnh ven biển Việt Nam là gì?",
    "Phát triển thủy sản và du lịch biển",
    [
      "Khai thác băng hà",
      "Nuôi tuần lộc",
      "Trồng cây vùng cực",
    ],
    "Các tỉnh ven biển có điều kiện phát triển thủy sản, cảng biển và du lịch.",
  );

  /* =====================================================
     102. TỈNH BIÊN GIỚI PHÍA BẮC
  ===================================================== */

  addQuestion(
    "geo-vn-border-north-102-01",
    "vn-border-provinces",
    "Hà Giang giáp quốc gia nào?",
    "Trung Quốc",
    [
      "Lào",
      "Campuchia",
      "Thái Lan",
    ],
    "Hà Giang là tỉnh biên giới phía Bắc giáp Trung Quốc.",
  );

  addQuestion(
    "geo-vn-border-north-102-02",
    "vn-border-provinces",
    "Lào Cai có đường biên giới với quốc gia nào?",
    "Trung Quốc",
    [
      "Campuchia",
      "Malaysia",
      "Thái Lan",
    ],
    "Lào Cai nằm trên biên giới Việt Nam - Trung Quốc.",
  );

  addQuestion(
    "geo-vn-border-north-102-03",
    "vn-border-provinces",
    "Lạng Sơn thuộc khu vực biên giới nào?",
    "Biên giới Việt Nam - Trung Quốc",
    [
      "Biên giới Việt Nam - Campuchia",
      "Biên giới Việt Nam - Thái Lan",
      "Biên giới Việt Nam - Malaysia",
    ],
    "Lạng Sơn nằm ở vùng biên giới phía Bắc giáp Trung Quốc.",
  );

  addQuestion(
    "geo-vn-border-north-102-04",
    "vn-border-provinces",
    "Cao Bằng giáp quốc gia nào?",
    "Trung Quốc",
    [
      "Lào",
      "Campuchia",
      "Myanmar",
    ],
    "Cao Bằng là tỉnh miền núi phía Bắc giáp Trung Quốc.",
  );

  addQuestion(
    "geo-vn-border-north-102-05",
    "vn-border-provinces",
    "Tỉnh nào sau đây không nằm trên biên giới Việt Nam - Trung Quốc?",
    "Đắk Nông",
    [
      "Hà Giang",
      "Cao Bằng",
      "Lạng Sơn",
    ],
    "Đắk Nông nằm ở Tây Nguyên, không giáp Trung Quốc.",
  );

  addQuestion(
    "geo-vn-border-north-102-06",
    "vn-border-provinces",
    "Các tỉnh biên giới phía Bắc có vai trò kinh tế quan trọng nào?",
    "Giao thương với Trung Quốc",
    [
      "Giao thương trực tiếp với Australia bằng đường bộ",
      "Khai thác băng biển",
      "Vận tải qua sa mạc",
    ],
    "Vị trí biên giới tạo điều kiện phát triển thương mại và cửa khẩu với Trung Quốc.",
  );

  /* =====================================================
     103. TỈNH GIÁP LÀO
  ===================================================== */

  addQuestion(
    "geo-vn-border-laos-103-01",
    "vn-border-laos",
    "Điện Biên có biên giới với quốc gia nào?",
    "Lào",
    [
      "Malaysia",
      "Philippines",
      "Singapore",
    ],
    "Điện Biên có đường biên giới với Lào.",
  );

  addQuestion(
    "geo-vn-border-laos-103-02",
    "vn-border-laos",
    "Nghệ An có đường biên giới phía Tây với quốc gia nào?",
    "Lào",
    [
      "Trung Quốc",
      "Campuchia",
      "Thái Lan",
    ],
    "Phía Tây Nghệ An tiếp giáp Lào.",
  );

  addQuestion(
    "geo-vn-border-laos-103-03",
    "vn-border-laos",
    "Quảng Trị có cửa khẩu quốc tế quan trọng nối với quốc gia nào?",
    "Lào",
    [
      "Trung Quốc",
      "Malaysia",
      "Indonesia",
    ],
    "Cửa khẩu Lao Bảo tại Quảng Trị nối Việt Nam với Lào.",
  );

  addQuestion(
    "geo-vn-border-laos-103-04",
    "vn-border-laos",
    "Tỉnh nào sau đây có biên giới với Lào?",
    "Quảng Bình",
    [
      "Bến Tre",
      "Tiền Giang",
      "Trà Vinh",
    ],
    "Quảng Bình có đường biên giới phía Tây với Lào.",
  );

  addQuestion(
    "geo-vn-border-laos-103-05",
    "vn-border-laos",
    "Địa hình dọc biên giới Việt - Lào chủ yếu là dạng nào?",
    "Đồi núi",
    [
      "Đồng bằng thấp hoàn toàn",
      "Sa mạc",
      "Băng nguyên",
    ],
    "Phần lớn đường biên giới Việt - Lào chạy qua khu vực núi thuộc hệ thống Trường Sơn.",
  );

  addQuestion(
    "geo-vn-border-laos-103-06",
    "vn-border-laos",
    "Hệ thống núi nào gắn nhiều với đường biên giới Việt Nam - Lào?",
    "Trường Sơn",
    [
      "Hoàng Liên Sơn duy nhất",
      "Tam Đảo",
      "Đông Triều",
    ],
    "Nhiều đoạn biên giới Việt - Lào chạy dọc hệ thống Trường Sơn.",
  );

  /* =====================================================
     104. TỈNH GIÁP CAMPUCHIA
  ===================================================== */

  addQuestion(
    "geo-vn-border-cambodia-104-01",
    "vn-border-cambodia",
    "Tây Ninh giáp quốc gia nào?",
    "Campuchia",
    [
      "Trung Quốc",
      "Lào",
      "Malaysia",
    ],
    "Tây Ninh có đường biên giới với Campuchia.",
  );

  addQuestion(
    "geo-vn-border-cambodia-104-02",
    "vn-border-cambodia",
    "An Giang có đường biên giới với quốc gia nào?",
    "Campuchia",
    [
      "Trung Quốc",
      "Thái Lan",
      "Lào",
    ],
    "An Giang nằm ở Tây Nam Bộ và có đường biên giới với Campuchia.",
  );

  addQuestion(
    "geo-vn-border-cambodia-104-03",
    "vn-border-cambodia",
    "Kiên Giang có biên giới đất liền với quốc gia nào?",
    "Campuchia",
    [
      "Trung Quốc",
      "Lào",
      "Myanmar",
    ],
    "Kiên Giang có một đoạn biên giới đất liền với Campuchia.",
  );

  addQuestion(
    "geo-vn-border-cambodia-104-04",
    "vn-border-cambodia",
    "Đắk Nông có đường biên giới với quốc gia nào?",
    "Campuchia",
    [
      "Trung Quốc",
      "Thái Lan",
      "Malaysia",
    ],
    "Đắk Nông nằm ở Tây Nguyên và có đường biên giới với Campuchia.",
  );

  addQuestion(
    "geo-vn-border-cambodia-104-05",
    "vn-border-cambodia",
    "Tỉnh nào sau đây không giáp Campuchia?",
    "Hà Nam",
    [
      "Tây Ninh",
      "An Giang",
      "Kiên Giang",
    ],
    "Hà Nam nằm ở đồng bằng sông Hồng và không giáp Campuchia.",
  );

  addQuestion(
    "geo-vn-border-cambodia-104-06",
    "vn-border-cambodia",
    "Khu vực biên giới Việt Nam - Campuchia tập trung chủ yếu ở phần nào của Việt Nam?",
    "Phía Tây Nam",
    [
      "Cực Bắc",
      "Đông Bắc",
      "Vịnh Bắc Bộ",
    ],
    "Biên giới Việt Nam - Campuchia nằm chủ yếu ở phía Tây Nam lãnh thổ.",
  );

  /* =====================================================
     105. THÀNH PHỐ TRỰC THUỘC TRUNG ƯƠNG
  ===================================================== */

  addQuestion(
    "geo-vn-city-105-01",
    "vn-major-cities",
    "Hà Nội nằm trong vùng địa lý nào?",
    "Đồng bằng sông Hồng",
    [
      "Tây Nguyên",
      "Đồng bằng sông Cửu Long",
      "Tây Bắc",
    ],
    "Hà Nội nằm ở trung tâm đồng bằng sông Hồng.",
  );

  addQuestion(
    "geo-vn-city-105-02",
    "vn-major-cities",
    "Thành phố Hồ Chí Minh thuộc vùng kinh tế nào?",
    "Đông Nam Bộ",
    [
      "Tây Bắc",
      "Bắc Trung Bộ",
      "Đông Bắc",
    ],
    "Thành phố Hồ Chí Minh thuộc vùng Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-city-105-03",
    "vn-major-cities",
    "Đà Nẵng nằm ở khu vực nào?",
    "Duyên hải miền Trung",
    [
      "Tây Nguyên",
      "Đồng bằng sông Cửu Long",
      "Tây Bắc",
    ],
    "Đà Nẵng là thành phố ven biển ở miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-city-105-04",
    "vn-major-cities",
    "Hải Phòng có thế mạnh nổi bật nào?",
    "Cảng biển",
    [
      "Khai thác băng",
      "Trồng cà phê Tây Nguyên",
      "Nuôi tuần lộc",
    ],
    "Hải Phòng là một trung tâm cảng biển quan trọng ở miền Bắc.",
  );

  addQuestion(
    "geo-vn-city-105-05",
    "vn-major-cities",
    "Cần Thơ nằm ở vùng nào?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Tây Nguyên",
    ],
    "Cần Thơ là đô thị lớn của đồng bằng sông Cửu Long.",
  );

  addQuestion(
    "geo-vn-city-105-06",
    "vn-major-cities",
    "Đô thị lớn thường có vai trò nào đối với vùng xung quanh?",
    "Trung tâm kinh tế và dịch vụ",
    [
      "Chỉ sản xuất nông nghiệp tự cung tự cấp",
      "Không có hoạt động thương mại",
      "Không có hệ thống giao thông",
    ],
    "Các đô thị lớn thường tập trung nhiều hoạt động kinh tế, dịch vụ, giáo dục và giao thông.",
  );

  /* =====================================================
     106. VÙNG TRUNG DU VÀ MIỀN NÚI PHÍA BẮC
  ===================================================== */

  addQuestion(
    "geo-vn-region-northmountain-106-01",
    "vn-regions",
    "Trung du và miền núi phía Bắc có thế mạnh lớn về tài nguyên nào?",
    "Khoáng sản và thủy điện",
    [
      "Dầu khí ngoài khơi duy nhất",
      "Rừng ngập mặn duy nhất",
      "San hô nhiệt đới duy nhất",
    ],
    "Vùng có nhiều khoáng sản và hệ thống sông dốc thuận lợi cho thủy điện.",
  );

  addQuestion(
    "geo-vn-region-northmountain-106-02",
    "vn-regions",
    "Tây Bắc có địa hình nổi bật nào?",
    "Núi cao và hiểm trở",
    [
      "Đồng bằng rộng lớn",
      "Sa mạc thấp",
      "Băng nguyên",
    ],
    "Tây Bắc là vùng có nhiều núi cao, bao gồm dãy Hoàng Liên Sơn.",
  );

  addQuestion(
    "geo-vn-region-northmountain-106-03",
    "vn-regions",
    "Đông Bắc nổi bật với dạng địa hình nào?",
    "Các cánh cung núi",
    [
      "Cao nguyên băng",
      "Sa mạc cát",
      "Đồng bằng tuyệt đối",
    ],
    "Địa hình Đông Bắc nổi bật với các cánh cung núi.",
  );

  addQuestion(
    "geo-vn-region-northmountain-106-04",
    "vn-regions",
    "Cây chè được trồng nhiều ở vùng nào?",
    "Trung du và miền núi phía Bắc",
    [
      "Vịnh Bắc Bộ",
      "Ngoài khơi Nam Bộ",
      "Biển Đông",
    ],
    "Khí hậu và đất đai của nhiều khu vực trung du, miền núi phía Bắc phù hợp với cây chè.",
  );

  addQuestion(
    "geo-vn-region-northmountain-106-05",
    "vn-regions",
    "Nguồn thủy năng lớn ở miền núi phía Bắc chủ yếu đến từ yếu tố nào?",
    "Sông dốc và lượng nước lớn",
    [
      "Không có sông",
      "Địa hình hoàn toàn bằng phẳng",
      "Sa mạc rộng",
    ],
    "Địa hình dốc kết hợp mạng lưới sông tạo tiềm năng thủy điện lớn.",
  );

  addQuestion(
    "geo-vn-region-northmountain-106-06",
    "vn-regions",
    "Khó khăn giao thông phổ biến ở miền núi phía Bắc liên quan đến yếu tố nào?",
    "Địa hình chia cắt mạnh",
    [
      "Địa hình quá bằng phẳng",
      "Không có mưa",
      "Không có dân cư",
    ],
    "Địa hình núi cao và chia cắt khiến việc xây dựng giao thông khó khăn hơn.",
  );

  /* =====================================================
     107. BẮC TRUNG BỘ VÀ DUYÊN HẢI MIỀN TRUNG
  ===================================================== */

  addQuestion(
    "geo-vn-central-107-01",
    "vn-central-region",
    "Đồng bằng ven biển miền Trung thường có đặc điểm nào?",
    "Hẹp ngang",
    [
      "Rất rộng và liên tục",
      "Luôn cao trên 2.000 m",
      "Không có sông",
    ],
    "Do núi tiến sát biển, nhiều đồng bằng miền Trung có bề ngang hẹp.",
  );

  addQuestion(
    "geo-vn-central-107-02",
    "vn-central-region",
    "Miền Trung Việt Nam thường chịu ảnh hưởng mạnh của thiên tai nào?",
    "Bão và lũ",
    [
      "Bão tuyết quanh năm",
      "Núi lửa phun hàng ngày",
      "Băng trôi",
    ],
    "Nhiều tỉnh miền Trung thường chịu ảnh hưởng của bão, mưa lớn và lũ.",
  );

  addQuestion(
    "geo-vn-central-107-03",
    "vn-central-region",
    "Duyên hải miền Trung có lợi thế nổi bật nào?",
    "Du lịch biển",
    [
      "Khai thác băng hà",
      "Nuôi tuần lộc",
      "Trồng rêu vùng cực",
    ],
    "Đường bờ biển dài và nhiều bãi biển đẹp tạo lợi thế lớn cho du lịch.",
  );

  addQuestion(
    "geo-vn-central-107-04",
    "vn-central-region",
    "Nhiều cảng biển miền Trung có điều kiện thuận lợi nhờ đặc điểm nào?",
    "Có nhiều vũng vịnh",
    [
      "Không có biển",
      "Chỉ có hồ nước ngọt",
      "Có băng vĩnh cửu",
    ],
    "Bờ biển miền Trung có nhiều vũng vịnh thuận lợi cho xây dựng cảng.",
  );

  addQuestion(
    "geo-vn-central-107-05",
    "vn-central-region",
    "Dãy núi nào ảnh hưởng mạnh đến địa hình miền Trung?",
    "Trường Sơn",
    [
      "Ural",
      "Alps",
      "Andes",
    ],
    "Hệ thống Trường Sơn kéo dài dọc phía Tây miền Trung Việt Nam.",
  );

  addQuestion(
    "geo-vn-central-107-06",
    "vn-central-region",
    "Tại sao sông miền Trung thường ngắn và dốc?",
    "Núi nằm gần biển",
    [
      "Không có mưa",
      "Không có địa hình cao",
      "Sông đều bắt nguồn từ đại dương",
    ],
    "Khoảng cách từ vùng núi đến biển ngắn nên nhiều sông miền Trung ngắn và dốc.",
  );

  /* =====================================================
     108. ĐÔNG NAM BỘ
  ===================================================== */

  addQuestion(
    "geo-vn-southeast-108-01",
    "vn-southeast",
    "Đông Nam Bộ có trung tâm kinh tế lớn nhất là thành phố nào?",
    "Thành phố Hồ Chí Minh",
    [
      "Hà Giang",
      "Cao Bằng",
      "Điện Biên",
    ],
    "Thành phố Hồ Chí Minh là trung tâm kinh tế lớn của Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-southeast-108-02",
    "vn-southeast",
    "Cây công nghiệp lâu năm nổi bật ở Đông Nam Bộ là gì?",
    "Cao su",
    [
      "Lúa mì vùng lạnh",
      "Rêu địa cực",
      "Chà là sa mạc",
    ],
    "Đông Nam Bộ là vùng trồng cao su quan trọng.",
  );

  addQuestion(
    "geo-vn-southeast-108-03",
    "vn-southeast",
    "Đông Nam Bộ có lợi thế phát triển công nghiệp nhờ yếu tố nào?",
    "Cơ sở hạ tầng và thị trường lớn",
    [
      "Không có dân cư",
      "Không có giao thông",
      "Không có đô thị",
    ],
    "Vùng có đô thị lớn, cơ sở hạ tầng và thị trường phát triển.",
  );

  addQuestion(
    "geo-vn-southeast-108-04",
    "vn-southeast",
    "Hệ thống sông quan trọng của Đông Nam Bộ là hệ thống nào?",
    "Sông Đồng Nai",
    [
      "Sông Hồng",
      "Sông Mã",
      "Sông Cả",
    ],
    "Sông Đồng Nai là hệ thống sông lớn của Đông Nam Bộ.",
  );

  addQuestion(
    "geo-vn-southeast-108-05",
    "vn-southeast",
    "Đông Nam Bộ nằm liền kề vùng nào ở phía Tây Nam?",
    "Đồng bằng sông Cửu Long",
    [
      "Tây Bắc",
      "Đông Bắc",
      "Trung du miền núi phía Bắc",
    ],
    "Đông Nam Bộ tiếp giáp đồng bằng sông Cửu Long ở phía Tây Nam.",
  );

  addQuestion(
    "geo-vn-southeast-108-06",
    "vn-southeast",
    "Thế mạnh nổi bật của Đông Nam Bộ so với nhiều vùng khác là gì?",
    "Công nghiệp và dịch vụ",
    [
      "Khai thác băng",
      "Chăn nuôi tuần lộc",
      "Nông nghiệp vùng cực",
    ],
    "Đông Nam Bộ là vùng có mức độ công nghiệp hóa và đô thị hóa cao.",
  );

  /* =====================================================
     109. ĐỒNG BẰNG SÔNG CỬU LONG
  ===================================================== */

  addQuestion(
    "geo-vn-mekong-109-01",
    "vn-mekong-region",
    "Đồng bằng sông Cửu Long nổi bật với mạng lưới nào?",
    "Sông ngòi và kênh rạch",
    [
      "Sông băng",
      "Hẻm núi tuyết",
      "Sa mạc",
    ],
    "Vùng có mạng lưới sông ngòi và kênh rạch dày đặc.",
  );

  addQuestion(
    "geo-vn-mekong-109-02",
    "vn-mekong-region",
    "Ngành sản xuất nào có vai trò đặc biệt lớn ở đồng bằng sông Cửu Long?",
    "Lúa gạo",
    [
      "Khai thác băng",
      "Sản xuất len cừu vùng lạnh",
      "Trồng ô liu",
    ],
    "Đây là vùng sản xuất lúa gạo quan trọng của Việt Nam.",
  );

  addQuestion(
    "geo-vn-mekong-109-03",
    "vn-mekong-region",
    "Ngoài lúa gạo, đồng bằng sông Cửu Long còn mạnh về ngành nào?",
    "Nuôi trồng thủy sản",
    [
      "Khai thác than đá núi cao",
      "Chăn nuôi tuần lộc",
      "Trồng cây vùng cực",
    ],
    "Mạng lưới sông nước và vùng ven biển tạo điều kiện phát triển thủy sản.",
  );

  addQuestion(
    "geo-vn-mekong-109-04",
    "vn-mekong-region",
    "Khó khăn môi trường đáng chú ý ở đồng bằng sông Cửu Long là gì?",
    "Xâm nhập mặn",
    [
      "Băng hà mở rộng",
      "Núi lửa hoạt động liên tục",
      "Bão tuyết quanh năm",
    ],
    "Mùa khô và nước biển xâm nhập có thể gây tình trạng xâm nhập mặn.",
  );

  addQuestion(
    "geo-vn-mekong-109-05",
    "vn-mekong-region",
    "Địa hình đồng bằng sông Cửu Long nhìn chung như thế nào?",
    "Thấp và bằng phẳng",
    [
      "Núi cao hiểm trở",
      "Cao nguyên trên 3.000 m",
      "Sa mạc đá",
    ],
    "Đồng bằng sông Cửu Long có địa hình thấp và khá bằng phẳng.",
  );

  addQuestion(
    "geo-vn-mekong-109-06",
    "vn-mekong-region",
    "Địa hình thấp của đồng bằng sông Cửu Long làm khu vực dễ bị ảnh hưởng bởi yếu tố nào?",
    "Nước biển dâng",
    [
      "Băng hà núi cao",
      "Bão tuyết",
      "Núi lửa",
    ],
    "Địa hình thấp khiến nhiều khu vực nhạy cảm với nước biển dâng và ngập.",
  );

  /* =====================================================
     110. SUY LUẬN TỈNH - VÙNG - ĐẶC ĐIỂM
  ===================================================== */

  addQuestion(
    "geo-vn-province-reasoning-110-01",
    "vn-province-reasoning",
    "Một tỉnh nằm ở cực Bắc, có cao nguyên đá Đồng Văn và giáp Trung Quốc. Đó là tỉnh nào?",
    "Hà Giang",
    [
      "Bến Tre",
      "Sóc Trăng",
      "Bình Dương",
    ],
    "Hà Giang nằm ở cực Bắc, có Cao nguyên đá Đồng Văn và giáp Trung Quốc.",
  );

  addQuestion(
    "geo-vn-province-reasoning-110-02",
    "vn-province-reasoning",
    "Một tỉnh có Vịnh Hạ Long, nhiều mỏ than và giáp biển. Đó là tỉnh nào?",
    "Quảng Ninh",
    [
      "Đắk Lắk",
      "Gia Lai",
      "Kon Tum",
    ],
    "Quảng Ninh nổi tiếng với Vịnh Hạ Long và tài nguyên than.",
  );

  addQuestion(
    "geo-vn-province-reasoning-110-03",
    "vn-province-reasoning",
    "Một tỉnh thuộc Tây Nguyên, nổi tiếng với thành phố Buôn Ma Thuột và cà phê. Đó là tỉnh nào?",
    "Đắk Lắk",
    [
      "Hải Dương",
      "Nam Định",
      "Thái Bình",
    ],
    "Buôn Ma Thuột là trung tâm của Đắk Lắk, một vùng sản xuất cà phê lớn.",
  );

  addQuestion(
    "geo-vn-province-reasoning-110-04",
    "vn-province-reasoning",
    "Một tỉnh ven biển Nam Trung Bộ có thành phố Nha Trang và vịnh Cam Ranh. Đó là tỉnh nào?",
    "Khánh Hòa",
    [
      "Hà Nam",
      "Bắc Kạn",
      "Tuyên Quang",
    ],
    "Nha Trang và Cam Ranh đều thuộc tỉnh Khánh Hòa.",
  );

  addQuestion(
    "geo-vn-province-reasoning-110-05",
    "vn-province-reasoning",
    "Một tỉnh ở cực Nam, có Mũi Cà Mau và giáp cả Biển Đông lẫn Vịnh Thái Lan. Đó là tỉnh nào?",
    "Cà Mau",
    [
      "Hà Giang",
      "Lạng Sơn",
      "Cao Bằng",
    ],
    "Cà Mau nằm ở cực Nam Việt Nam và có bờ biển ở cả phía Đông và phía Tây.",
  );

  addQuestion(
    "geo-vn-province-reasoning-110-06",
    "vn-province-reasoning",
    "Một tỉnh nằm ở đồng bằng sông Cửu Long, giáp Campuchia và nổi tiếng với vùng Bảy Núi. Đó là tỉnh nào?",
    "An Giang",
    [
      "Thái Bình",
      "Hưng Yên",
      "Hà Nam",
    ],
    "An Giang giáp Campuchia và có vùng Bảy Núi ở phía Tây Nam.",
  );

  return questions;
}

/* =========================================================
   ĐỊA LÝ KINH TẾ
========================================================= */

const economicFacts = [
  {
    key: "agriculture-rice",
    question:
      "Cây lúa nước phát triển thuận lợi ở loại địa hình nào?",
    answer:
      "Đồng bằng có nguồn nước phù hợp",
    wrong: [
      "Đỉnh núi băng giá",
      "Sa mạc cực khô",
      "Sông băng",
    ],
    explanation:
      "Lúa nước cần điều kiện nhiệt, nước và đất phù hợp; nhiều vùng đồng bằng đáp ứng tốt các điều kiện này.",
  },
  {
    key: "port",
    question:
      "Cảng biển có vai trò trực tiếp quan trọng đối với loại hình vận tải nào?",
    answer:
      "Vận tải biển",
    wrong: [
      "Vận tải đường ống duy nhất",
      "Vận tải vũ trụ",
      "Vận tải bằng động vật",
    ],
    explanation:
      "Cảng biển là đầu mối phục vụ tàu biển, hàng hóa và hành khách đường biển.",
  },
  {
    key: "mineral",
    question:
      "Khoáng sản thuộc nhóm tài nguyên nào?",
    answer:
      "Tài nguyên thiên nhiên",
    wrong: [
      "Tài nguyên ngôn ngữ",
      "Tài nguyên toán học",
      "Tài nguyên văn phạm",
    ],
    explanation:
      "Khoáng sản là một dạng tài nguyên thiên nhiên được khai thác từ vỏ Trái Đất.",
  },
  {
    key: "hydropower",
    question:
      "Nhà máy thủy điện khai thác trực tiếp năng lượng chủ yếu từ yếu tố nào?",
    answer:
      "Dòng nước",
    wrong: [
      "Cát sa mạc",
      "Ánh sáng từ Mặt Trăng",
      "Muối ăn",
    ],
    explanation:
      "Thủy điện chuyển năng lượng của dòng nước thành điện năng.",
  },
  {
    key: "solar",
    question:
      "Điện mặt trời phụ thuộc trực tiếp vào nguồn năng lượng nào?",
    answer:
      "Bức xạ Mặt Trời",
    wrong: [
      "Than đá",
      "Dòng sông",
      "Khí nitơ",
    ],
    explanation:
      "Pin quang điện chuyển năng lượng bức xạ Mặt Trời thành điện năng.",
  },
  {
    key: "wind",
    question:
      "Điện gió khai thác năng lượng từ yếu tố tự nhiên nào?",
    answer: "Gió",
    wrong: [
      "Đá vôi",
      "Nước ngầm",
      "Đất sét",
    ],
    explanation:
      "Tuabin gió chuyển động năng của không khí thành năng lượng cơ học rồi điện năng.",
  },
];

function generateEconomicQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (const fact of economicFacts) {
    questions.push(
      createQuestion({
        id: `geo-economic-${fact.key}`,
        topic: "economic-geography",
        difficulty: difficulty(index++),
        question: fact.question,
        correctAnswer: fact.answer,
        distractors: fact.wrong,
        explanation: fact.explanation,
      }),
    );
  }

  /*
   * Năng suất = sản lượng / diện tích.
   */
  for (
    let area = 100;
    area <= 1000;
    area += 50
  ) {
    for (
      let yieldValue = 2;
      yieldValue <= 8;
      yieldValue++
    ) {
      const output =
        area * yieldValue;

      questions.push(
        createQuestion({
          id:
            `geo-economic-yield-` +
            `${area}-${yieldValue}`,
          topic: "economic-geography",
          difficulty: difficulty(index++),
          question:
            `Một vùng có ${area} ha cây trồng, ` +
            `thu được ${output} tấn sản phẩm. ` +
            `Năng suất trung bình là bao nhiêu tấn/ha?`,
          correctAnswer:
            `${yieldValue} tấn/ha`,
          distractors: [
            `${yieldValue + 1} tấn/ha`,
            `${Math.max(
              1,
              yieldValue - 1,
            )} tấn/ha`,
            `${yieldValue * 2} tấn/ha`,
          ],
          explanation:
            `Năng suất = sản lượng / diện tích = ` +
            `${output} / ${area} = ${yieldValue} tấn/ha.`,
        }),
      );
    }
  }

  /*
   * Khối lượng luân chuyển hàng hóa.
   */
  for (
    let cargo = 10;
    cargo <= 100;
    cargo += 10
  ) {
    for (
      let distance = 50;
      distance <= 500;
      distance += 50
    ) {
      const tonKm =
        cargo * distance;

      questions.push(
        createQuestion({
          id:
            `geo-economic-freight-` +
            `${cargo}-${distance}`,
          topic: "economic-geography",
          difficulty: difficulty(index++),
          question:
            `Vận chuyển ${cargo} tấn hàng trên quãng đường ` +
            `${distance} km. Khối lượng luân chuyển là bao nhiêu tấn.km?`,
          correctAnswer:
            `${tonKm} tấn.km`,
          distractors: [
            `${tonKm + distance} tấn.km`,
            `${Math.max(
              1,
              tonKm - distance,
            )} tấn.km`,
            `${cargo + distance} tấn.km`,
          ],
          explanation:
            `Khối lượng luân chuyển = khối lượng hàng × quãng đường = ` +
            `${cargo} × ${distance} = ${tonKm} tấn.km.`,
        }),
      );
    }
  }

  /*
   * Tăng trưởng sản lượng.
   */
  for (
    let oldValue = 100;
    oldValue <= 1000;
    oldValue += 100
  ) {
    for (
      let percent = 5;
      percent <= 50;
      percent += 5
    ) {
      const increase =
        (oldValue * percent) / 100;

      const newValue =
        oldValue + increase;

      questions.push(
        createQuestion({
          id:
            `geo-economic-growth-` +
            `${oldValue}-${percent}`,
          topic: "economic-geography",
          difficulty: difficulty(index++),
          question:
            `Sản lượng ban đầu là ${oldValue} nghìn tấn. ` +
            `Nếu tăng ${percent}%, sản lượng mới là bao nhiêu?`,
          correctAnswer:
            `${newValue} nghìn tấn`,
          distractors: [
            `${oldValue + percent} nghìn tấn`,
            `${newValue + increase} nghìn tấn`,
            `${Math.max(
              0,
              oldValue - increase,
            )} nghìn tấn`,
          ],
          explanation:
            `Mức tăng = ${oldValue} × ${percent}/100 = ` +
            `${increase}. Sản lượng mới = ${oldValue} + ${increase} = ${newValue} nghìn tấn.`,
        }),
      );
    }
  }

  return questions;
}

/* =========================================================
   KIẾN THỨC THẾ GIỚI
========================================================= */

const worldFacts = [
  {
    key: "equator",
    question:
      "Đường xích đạo chia Trái Đất thành hai phần nào?",
    answer:
      "Bán cầu Bắc và bán cầu Nam",
    wrong: [
      "Bán cầu Đông và bán cầu Tây",
      "Châu Á và châu Âu",
      "Đất liền và đại dương",
    ],
    explanation:
      "Đường xích đạo là vĩ tuyến 0°, chia Trái Đất thành bán cầu Bắc và bán cầu Nam.",
  },
  {
    key: "greenwich",
    question:
      "Kinh tuyến gốc được quy ước đi qua địa danh nào?",
    answer:
      "Greenwich",
    wrong: [
      "Tokyo",
      "Hà Nội",
      "Sydney",
    ],
    explanation:
      "Kinh tuyến 0° được quy ước đi qua Greenwich ở London.",
  },
  {
    key: "latitude",
    question:
      "Vĩ độ của một địa điểm được xác định dựa vào khoảng cách góc tới đường nào?",
    answer: "Xích đạo",
    wrong: [
      "Kinh tuyến 180°",
      "Chí tuyến Bắc duy nhất",
      "Vòng Bắc Cực duy nhất",
    ],
    explanation:
      "Vĩ độ biểu thị khoảng cách góc của địa điểm về phía bắc hoặc nam so với xích đạo.",
  },
  {
    key: "longitude",
    question:
      "Kinh độ của một địa điểm được xác định so với đường nào?",
    answer:
      "Kinh tuyến gốc",
    wrong: [
      "Xích đạo",
      "Chí tuyến Nam",
      "Vòng Bắc Cực",
    ],
    explanation:
      "Kinh độ được đo về phía đông hoặc tây từ kinh tuyến gốc.",
  },
  {
    key: "rotation",
    question:
      "Sự luân phiên ngày và đêm chủ yếu liên quan đến chuyển động nào của Trái Đất?",
    answer:
      "Tự quay quanh trục",
    wrong: [
      "Mặt Trăng tự quay",
      "Mặt Trời quay quanh Trái Đất mỗi ngày",
      "Các lục địa đổi vị trí mỗi giờ",
    ],
    explanation:
      "Trái Đất tự quay quanh trục làm các khu vực lần lượt hướng về và khuất khỏi Mặt Trời.",
  },
  {
    key: "revolution",
    question:
      "Một năm của Trái Đất gắn với chuyển động nào?",
    answer:
      "Trái Đất chuyển động quanh Mặt Trời",
    wrong: [
      "Mặt Trăng chuyển động quanh Trái Đất một vòng",
      "Trái Đất tự quay một vòng",
      "Mặt Trời chuyển động quanh Mặt Trăng",
    ],
    explanation:
      "Một năm tương ứng gần với thời gian Trái Đất hoàn thành một vòng quỹ đạo quanh Mặt Trời.",
  },
];

function generateWorldQuestions() {
  const questions: QuizQuestion[] = [];
  let index = 0;

  for (const fact of worldFacts) {
    questions.push(
      createQuestion({
        id: `geo-world-${fact.key}`,
        topic: "world-geography",
        difficulty: difficulty(index++),
        question: fact.question,
        correctAnswer: fact.answer,
        distractors: fact.wrong,
        explanation: fact.explanation,
      }),
    );
  }

  for (const country of countries) {
    const sameContinent = countries.filter(
      item =>
        item.code !== country.code &&
        item.continent === country.continent,
    );

    const different = countries.filter(
      item =>
        item.continent !== country.continent,
    );

    if (sameContinent.length > 0) {
      const correct =
        sameContinent[
          hash(
            country.code +
              "world-continent",
          ) % sameContinent.length
        ];

      questions.push(
        createQuestion({
          id:
            `geo-world-same-continent-` +
            `${country.code}`,
          topic: "world-geography",
          difficulty: difficulty(index++),
          question:
            `Quốc gia nào sau đây nằm cùng châu lục với ${country.name}?`,
          correctAnswer: correct.name,
          distractors: different
            .sort(
              (a, b) =>
                hash(
                  country.code +
                    "world" +
                    a.code,
                ) -
                hash(
                  country.code +
                    "world" +
                    b.code,
                ),
            )
            .slice(0, 3)
            .map(item => item.name),
          explanation:
            `${country.name} và ${correct.name} cùng thuộc ${country.continent}.`,
        }),
      );

      questions.push(
        createQuestion({
          id:
            `geo-world-capital-continent-` +
            `${country.code}`,
          topic: "world-geography",
          difficulty: difficulty(index++),
          question:
            `Thủ đô nào thuộc một quốc gia cùng châu lục với ${country.name}?`,
          correctAnswer:
            correct.capital,
          distractors: different
            .slice(0, 3)
            .map(item => item.capital),
          explanation:
            `${correct.capital} là thủ đô của ${correct.name}; ` +
            `${correct.name} cùng thuộc ${country.continent} với ${country.name}.`,
        }),
      );
    }
  }

  /*
   * So sánh diện tích theo ba quốc gia.
   */
  for (
    let first = 0;
    first < countries.length;
    first++
  ) {
    for (
      let second = first + 1;
      second < countries.length;
      second++
    ) {
      const a = countries[first];
      const b = countries[second];

      const larger =
        a.area > b.area ? a : b;

      const smaller =
        a.area < b.area ? a : b;

      questions.push(
        createQuestion({
          id:
            `geo-world-area-difference-` +
            `${a.code}-${b.code}`,
          topic: "world-geography",
          difficulty: difficulty(index++),
          question:
            `Xét ${a.name} và ${b.name}, ` +
            `quốc gia nào có lãnh thổ rộng hơn theo số liệu diện tích trong thư viện?`,
          correctAnswer: larger.name,
          distractors: [
            smaller.name,
            "Hai quốc gia bằng nhau",
            "Không quốc gia nào",
          ],
          explanation:
            `${larger.name}: ${larger.area.toLocaleString(
              "vi-VN",
            )} km²; ${smaller.name}: ` +
            `${smaller.area.toLocaleString(
              "vi-VN",
            )} km².`,
        }),
      );
    }
  }

  return questions;
}

/* =========================================================
   EXPORT
========================================================= */

export const geographyQuestions:
  QuizQuestion[] = [
    ...generateCountryCapitalQuestions(),
    ...generateCountryKnowledgeQuestions(),

    ...generateContinentQuestions(),
    ...generateContinentRelationQuestions(),

    ...generateAreaQuestions(),

    ...generateMapDirectionQuestions(),
    ...generateCoordinateQuestions(),
    ...generateTimezoneQuestions(),

    ...generatePhysicalQuestions(),
    ...generateOceanQuestions(),
    ...generateClimateQuestions(),

    ...generateVietnamQuestions(),
    ...generateEconomicQuestions(),
    ...generateWorldQuestions(),
  ];

/* =========================================================
   VALIDATION
========================================================= */

function validateGeographyQuestions(
  questions: QuizQuestion[],
) {
  const ids = new Set<string>();

  for (const question of questions) {
    // Kiểm tra ID trùng
    if (ids.has(question.id)) {
      throw new Error(
        `Thư viện Địa lý có ID bị trùng: ${question.id}`,
      );
    }

    ids.add(question.id);

    // Kiểm tra category
    if (question.category !== "geography") {
      throw new Error(
        `Sai category ở câu ${question.id}`,
      );
    }

    // Phải có đúng 4 đáp án
    if (question.answers.length !== 4) {
      throw new Error(
        `Câu ${question.id} không có đúng 4 đáp án.`,
      );
    }

    // 4 đáp án phải khác nhau
    if (
      new Set(question.answers).size !== 4
    ) {
      throw new Error(
        `Câu ${question.id} có đáp án bị trùng.`,
      );
    }

    // Đáp án đúng phải nằm trong answers
    if (
      !question.answers.includes(
        question.correctAnswer,
      )
    ) {
      throw new Error(
        `Đáp án đúng không nằm trong answers ở câu ${question.id}`,
      );
    }

    // Phải có câu hỏi
    if (!question.question.trim()) {
      throw new Error(
        `Câu ${question.id} thiếu nội dung câu hỏi.`,
      );
    }

    // Phải có giải thích
    if (!question.explanation?.trim()) {
      throw new Error(
        `Câu ${question.id} thiếu lời giải thích.`,
      );
    }
  }
}



validateGeographyQuestions(
  geographyQuestions,
);