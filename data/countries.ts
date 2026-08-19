export type Country = {
  name: string;
  code: string;

  difficulty:
    | "easy"
    | "medium"
    | "hard";

  flagMeaning: string;

  /*
   * Giữ tương thích với code cũ,
   * nhưng không bắt buộc mỗi quốc gia
   * phải có emoji.
   */
  flag?: string;
};
export const countries: Country[] = [
  // =========================
  // DỄ
  // =========================

  {
    name: "Việt Nam",
    code: "VN",
    difficulty: "easy",
    flagMeaning:
      "Nền đỏ tượng trưng cho cách mạng và sự hy sinh trong đấu tranh giành độc lập. Ngôi sao vàng năm cánh thể hiện sự đoàn kết của các tầng lớp nhân dân Việt Nam.",
  },
  {
    name: "Nhật Bản",
    code: "JP",
    difficulty: "easy",
    flagMeaning:
      "Hình tròn đỏ tượng trưng cho Mặt Trời, gắn với hình ảnh Nhật Bản là đất nước Mặt Trời mọc. Nền trắng thể hiện sự trong sáng và chân thành.",
  },
  {
    name: "Hàn Quốc",
    code: "KR",
    difficulty: "easy",
    flagMeaning:
      "Biểu tượng thái cực ở trung tâm thể hiện sự cân bằng của các lực đối lập. Bốn quẻ màu đen đại diện cho những nguyên lý cơ bản của tự nhiên.",
  },
  {
    name: "Trung Quốc",
    code: "CN",
    difficulty: "easy",
    flagMeaning:
      "Nền đỏ gắn với cách mạng. Ngôi sao lớn tượng trưng cho Đảng Cộng sản Trung Quốc, bốn ngôi sao nhỏ thể hiện sự đoàn kết của nhân dân.",
  },
  {
    name: "Thái Lan",
    code: "TH",
    difficulty: "easy",
    flagMeaning:
      "Ba màu đỏ, trắng và xanh lần lượt gắn với dân tộc, tôn giáo và hoàng gia. Dải xanh ở giữa cũng là màu truyền thống của chế độ quân chủ.",
  },
  {
    name: "Singapore",
    code: "SG",
    difficulty: "easy",
    flagMeaning:
      "Màu đỏ thể hiện tình hữu nghị và bình đẳng, màu trắng tượng trưng cho sự trong sạch. Trăng lưỡi liềm thể hiện một quốc gia trẻ đang phát triển; năm ngôi sao đại diện cho các lý tưởng quốc gia.",
  },
  {
    name: "Indonesia",
    code: "ID",
    difficulty: "easy",
    flagMeaning:
      "Màu đỏ tượng trưng cho lòng dũng cảm, còn màu trắng thể hiện sự trong sạch. Đây là hai màu có ý nghĩa lâu đời trong lịch sử Indonesia.",
  },
  {
    name: "Malaysia",
    code: "MY",
    difficulty: "easy",
    flagMeaning:
      "Các sọc đỏ trắng đại diện cho các bang và chính quyền liên bang. Trăng lưỡi liềm tượng trưng cho Hồi giáo, còn ngôi sao nhiều cánh thể hiện sự thống nhất.",
  },
  {
    name: "Hoa Kỳ",
    code: "US",
    difficulty: "easy",
    flagMeaning:
      "Năm mươi ngôi sao đại diện cho 50 tiểu bang. Mười ba sọc đỏ trắng đại diện cho 13 thuộc địa ban đầu đã tuyên bố độc lập.",
  },
  {
    name: "Canada",
    code: "CA",
    difficulty: "easy",
    flagMeaning:
      "Lá phong là biểu tượng quốc gia nổi bật của Canada. Hai màu đỏ và trắng là các màu sắc quốc gia chính thức.",
  },
  {
    name: "Vương quốc Anh",
    code: "GB",
    difficulty: "easy",
    flagMeaning:
      "Quốc kỳ kết hợp các hình thập tự gắn với Anh, Scotland và Ireland, thể hiện sự hợp nhất lịch sử của các quốc gia trong Vương quốc Anh.",
  },
  {
    name: "Pháp",
    code: "FR",
    difficulty: "easy",
    flagMeaning:
      "Ba màu xanh, trắng và đỏ gắn với lịch sử Cách mạng Pháp và các giá trị tự do, bình đẳng, bác ái.",
  },
  {
    name: "Đức",
    code: "DE",
    difficulty: "easy",
    flagMeaning:
      "Ba màu đen, đỏ và vàng gắn với phong trào thống nhất và tự do của nước Đức trong lịch sử.",
  },
  {
    name: "Ý",
    code: "IT",
    difficulty: "easy",
    flagMeaning:
      "Ba dải xanh, trắng và đỏ là những màu sắc gắn với quá trình thống nhất nước Ý và bản sắc quốc gia.",
  },
  {
    name: "Tây Ban Nha",
    code: "ES",
    difficulty: "easy",
    flagMeaning:
      "Quốc kỳ có các dải đỏ và vàng, cùng quốc huy thể hiện những vương quốc lịch sử hợp thành Tây Ban Nha.",
  },
  {
    name: "Brazil",
    code: "BR",
    difficulty: "easy",
    flagMeaning:
      "Nền xanh và hình thoi vàng gắn với lịch sử hoàng gia Brazil. Quả cầu xanh thể hiện bầu trời, các ngôi sao đại diện cho các đơn vị hành chính của đất nước.",
  },
  {
    name: "Argentina",
    code: "AR",
    difficulty: "easy",
    flagMeaning:
      "Hai dải xanh da trời và dải trắng gắn với phong trào độc lập Argentina. Hình Mặt Trời tháng Năm tượng trưng cho Cách mạng tháng Năm năm 1810.",
  },
  {
    name: "Úc",
    code: "AU",
    difficulty: "easy",
    flagMeaning:
      "Biểu tượng Union Jack thể hiện mối liên hệ lịch sử với Anh. Ngôi sao Liên bang và chòm sao Nam Thập Tự đại diện cho Australia và vị trí ở Nam bán cầu.",
  },

  // =========================
  // TRUNG BÌNH
  // =========================

  {
    name: "Ấn Độ",
    code: "IN",
    difficulty: "medium",
    flagMeaning:
      "Màu nghệ tây gắn với lòng can đảm, màu trắng với hòa bình, màu xanh với sự sống. Bánh xe Ashoka 24 nan tượng trưng cho luật pháp và sự vận động.",
  },
  {
    name: "Philippines",
    code: "PH",
    difficulty: "medium",
    flagMeaning:
      "Mặt Trời tượng trưng cho tự do, tám tia sáng đại diện cho các tỉnh đầu tiên nổi dậy. Ba ngôi sao đại diện cho ba vùng đảo lớn Luzon, Visayas và Mindanao.",
  },
  {
    name: "Mexico",
    code: "MX",
    difficulty: "medium",
    flagMeaning:
      "Quốc huy có hình đại bàng ngậm rắn đứng trên cây xương rồng, bắt nguồn từ truyền thuyết về sự hình thành kinh đô của người Aztec.",
  },
  {
    name: "Thổ Nhĩ Kỳ",
    code: "TR",
    difficulty: "medium",
    flagMeaning:
      "Nền đỏ cùng trăng lưỡi liềm và ngôi sao trắng là những biểu tượng gắn lâu đời với lịch sử Ottoman và Thổ Nhĩ Kỳ.",
  },
  {
    name: "Thụy Sĩ",
    code: "CH",
    difficulty: "medium",
    flagMeaning:
      "Thập tự trắng trên nền đỏ là biểu tượng lịch sử của Liên bang Thụy Sĩ. Đây cũng là một trong số ít quốc kỳ có dạng hình vuông.",
  },
  {
    name: "Thụy Điển",
    code: "SE",
    difficulty: "medium",
    flagMeaning:
      "Chữ thập Bắc Âu thể hiện truyền thống Kitô giáo và mối liên hệ văn hóa giữa các nước Bắc Âu. Màu xanh và vàng là màu truyền thống của Thụy Điển.",
  },
  {
    name: "Na Uy",
    code: "NO",
    difficulty: "medium",
    flagMeaning:
      "Chữ thập Bắc Âu thể hiện truyền thống và mối liên hệ với khu vực Scandinavia. Các màu đỏ, trắng, xanh cũng gắn với tự do.",
  },
  {
    name: "Phần Lan",
    code: "FI",
    difficulty: "medium",
    flagMeaning:
      "Chữ thập xanh trên nền trắng thường gợi lên hình ảnh những hồ nước xanh và cảnh quan tuyết trắng của Phần Lan.",
  },
  {
    name: "Đan Mạch",
    code: "DK",
    difficulty: "medium",
    flagMeaning:
      "Chữ thập trắng trên nền đỏ là biểu tượng Kitô giáo. Quốc kỳ Đan Mạch, gọi là Dannebrog, được xem là một trong những quốc kỳ lâu đời nhất vẫn còn sử dụng.",
  },
  {
    name: "Ba Lan",
    code: "PL",
    difficulty: "medium",
    flagMeaning:
      "Hai màu trắng và đỏ là màu sắc quốc gia của Ba Lan, bắt nguồn từ quốc huy đại bàng trắng trên nền đỏ.",
  },
  {
    name: "Hà Lan",
    code: "NL",
    difficulty: "medium",
    flagMeaning:
      "Ba dải đỏ, trắng và xanh phát triển từ các màu sắc từng được sử dụng trong cuộc đấu tranh giành độc lập của Hà Lan.",
  },
  {
    name: "Bỉ",
    code: "BE",
    difficulty: "medium",
    flagMeaning:
      "Ba màu đen, vàng và đỏ bắt nguồn từ quốc huy của Công quốc Brabant và trở thành biểu tượng của cuộc cách mạng giành độc lập Bỉ.",
  },
  {
    name: "Bồ Đào Nha",
    code: "PT",
    difficulty: "medium",
    flagMeaning:
      "Quốc huy và quả cầu thiên văn gợi nhắc lịch sử hàng hải của Bồ Đào Nha. Các khiên và lâu đài gắn với quá trình hình thành, bảo vệ đất nước.",
  },
  {
    name: "Hy Lạp",
    code: "GR",
    difficulty: "medium",
    flagMeaning:
      "Chữ thập thể hiện truyền thống Chính thống giáo. Chín sọc xanh trắng thường được liên hệ với khẩu hiệu đấu tranh giành độc lập của Hy Lạp.",
  },
  {
    name: "Ai Cập",
    code: "EG",
    difficulty: "medium",
    flagMeaning:
      "Ba dải đỏ, trắng, đen gắn với lịch sử hiện đại của Ai Cập và thế giới Arab. Đại bàng Saladin ở giữa là biểu tượng của sức mạnh và chủ quyền.",
  },
  {
    name: "Nam Phi",
    code: "ZA",
    difficulty: "medium",
    flagMeaning:
      "Hình chữ Y thể hiện sự hội tụ của nhiều cộng đồng để cùng tiến về phía trước. Các màu sắc phản ánh nhiều truyền thống lịch sử của Nam Phi.",
  },
  {
    name: "Ả Rập Xê Út",
    code: "SA",
    difficulty: "medium",
    flagMeaning:
      "Nền xanh và dòng chữ Shahada thể hiện nền tảng Hồi giáo của quốc gia. Thanh kiếm tượng trưng cho công lý và sức mạnh.",
  },
  {
    name: "Các Tiểu vương quốc Ả Rập Thống nhất",
    code: "AE",
    difficulty: "medium",
    flagMeaning:
      "Bốn màu đỏ, xanh, trắng và đen là các màu sắc Arab, thường gắn với lòng dũng cảm, hy vọng, hòa bình và sức mạnh.",
  },

  // =========================
  // KHÓ
  // =========================

  {
    name: "Kazakhstan",
    code: "KZ",
    difficulty: "hard",
    flagMeaning:
      "Nền xanh tượng trưng cho bầu trời và sự thống nhất. Mặt Trời và đại bàng thể hiện sự sống, tự do và khát vọng vươn cao.",
  },
  {
    name: "Uzbekistan",
    code: "UZ",
    difficulty: "hard",
    flagMeaning:
      "Màu xanh gắn với bầu trời và nước, trắng với hòa bình, xanh lá với thiên nhiên. Trăng lưỡi liềm biểu thị nền độc lập, còn các ngôi sao gắn với truyền thống.",
  },
  {
    name: "Mông Cổ",
    code: "MN",
    difficulty: "hard",
    flagMeaning:
      "Biểu tượng Soyombo chứa các hình Mặt Trời, Mặt Trăng, lửa và những yếu tố triết học, thể hiện độc lập, sự trường tồn và cân bằng.",
  },
  {
    name: "Nepal",
    code: "NP",
    difficulty: "hard",
    flagMeaning:
      "Hai hình tam giác tạo nên quốc kỳ quốc gia duy nhất không phải hình chữ nhật. Mặt Trăng và Mặt Trời thể hiện mong muốn Nepal tồn tại lâu bền.",
  },
  {
    name: "Bhutan",
    code: "BT",
    difficulty: "hard",
    flagMeaning:
      "Con rồng trắng Druk tượng trưng cho Bhutan, đất nước Rồng Sấm. Các viên ngọc thể hiện sự giàu có, còn hai màu thể hiện quyền lực thế tục và truyền thống Phật giáo.",
  },
  {
    name: "Bangladesh",
    code: "BD",
    difficulty: "hard",
    flagMeaning:
      "Hình tròn đỏ tượng trưng cho Mặt Trời mọc và sự hy sinh trong cuộc đấu tranh giành độc lập. Nền xanh thể hiện thiên nhiên tươi tốt.",
  },
  {
    name: "Sri Lanka",
    code: "LK",
    difficulty: "hard",
    flagMeaning:
      "Sư tử cầm kiếm gắn với dân tộc Sinhala và chủ quyền. Bốn lá bồ đề thể hiện những phẩm chất trong Phật giáo; các dải màu đại diện cho cộng đồng dân cư.",
  },
  {
    name: "Myanmar",
    code: "MM",
    difficulty: "hard",
    flagMeaning:
      "Màu vàng, xanh lá và đỏ gắn với đoàn kết, hòa bình, thiên nhiên và lòng dũng cảm. Ngôi sao trắng thể hiện sự thống nhất.",
  },
  {
    name: "Lào",
    code: "LA",
    difficulty: "hard",
    flagMeaning:
      "Màu đỏ gắn với sự hy sinh, màu xanh tượng trưng cho tài nguyên và sự thịnh vượng. Hình tròn trắng thường được liên hệ với Mặt Trăng trên sông Mekong.",
  },
  {
    name: "Campuchia",
    code: "KH",
    difficulty: "hard",
    flagMeaning:
      "Hình Angkor Wat tượng trưng cho di sản văn hóa Khmer. Màu xanh gắn với hoàng gia, màu đỏ với dân tộc, còn màu trắng thể hiện tôn giáo.",
  },
  {
    name: "Iceland",
    code: "IS",
    difficulty: "hard",
    flagMeaning:
      "Chữ thập Bắc Âu thể hiện mối liên hệ văn hóa với Scandinavia. Màu xanh, trắng và đỏ thường gợi lên biển, băng tuyết và núi lửa Iceland.",
  },
  {
    name: "Croatia",
    code: "HR",
    difficulty: "hard",
    flagMeaning:
      "Ba màu đỏ, trắng, xanh thuộc truyền thống Slav. Họa tiết bàn cờ đỏ trắng là biểu tượng lịch sử nổi bật của Croatia.",
  },
  {
    name: "Serbia",
    code: "RS",
    difficulty: "hard",
    flagMeaning:
      "Ba màu đỏ, xanh, trắng thuộc truyền thống Slav. Quốc huy có đại bàng hai đầu và thập tự Serbia, thể hiện lịch sử và bản sắc quốc gia.",
  },
  {
    name: "Slovakia",
    code: "SK",
    difficulty: "hard",
    flagMeaning:
      "Ba màu trắng, xanh, đỏ thuộc truyền thống Slav. Quốc huy có thập tự kép trên ba ngọn núi tượng trưng cho di sản lịch sử Slovakia.",
  },
  {
    name: "Slovenia",
    code: "SI",
    difficulty: "hard",
    flagMeaning:
      "Quốc huy thể hiện núi Triglav, biển Adriatic và các dòng sông. Ba ngôi sao vàng bắt nguồn từ biểu tượng của các bá tước Celje.",
  },
  {
    name: "Estonia",
    code: "EE",
    difficulty: "hard",
    flagMeaning:
      "Màu xanh gợi lên bầu trời và biển, đen gắn với đất đai và lịch sử, trắng tượng trưng cho ánh sáng và khát vọng.",
  },
  {
    name: "Latvia",
    code: "LV",
    difficulty: "hard",
    flagMeaning:
      "Màu đỏ sẫm và dải trắng gắn với truyền thuyết lịch sử Latvia. Màu trắng tượng trưng cho công lý và tự do.",
  },
  {
    name: "Lithuania",
    code: "LT",
    difficulty: "hard",
    flagMeaning:
      "Màu vàng gắn với ánh sáng và thịnh vượng, xanh với thiên nhiên và hy vọng, đỏ với lòng dũng cảm và sự hy sinh.",
  },

  // =========================
  // QUỐC GIA BỔ SUNG
  // =========================

  {
    name: "Nga",
    code: "RU",
    difficulty: "medium",
    flagMeaning:
      "Quốc kỳ Nga gồm ba dải ngang trắng, xanh và đỏ. Đây là các màu có ảnh hưởng lớn đến nhiều quốc kỳ Slav.",
  },
  {
    name: "Ukraine",
    code: "UA",
    difficulty: "medium",
    flagMeaning:
      "Màu xanh tượng trưng cho bầu trời, còn màu vàng thường gợi lên những cánh đồng lúa mì rộng lớn của Ukraine.",
  },
  {
    name: "Áo",
    code: "AT",
    difficulty: "medium",
    flagMeaning:
      "Ba dải đỏ, trắng, đỏ là những màu sắc lịch sử của Áo. Đây là một trong những mẫu quốc kỳ lâu đời tại châu Âu.",
  },
  {
    name: "Cộng hòa Séc",
    code: "CZ",
    difficulty: "medium",
    flagMeaning:
      "Màu trắng và đỏ bắt nguồn từ vùng Bohemia. Tam giác xanh được thêm vào để phân biệt và thể hiện các vùng đất lịch sử của quốc gia.",
  },
  {
    name: "Ireland",
    code: "IE",
    difficulty: "medium",
    flagMeaning:
      "Màu xanh lá gắn với truyền thống Ireland, màu cam với cộng đồng theo William xứ Orange, còn màu trắng tượng trưng cho hòa bình giữa hai cộng đồng.",
  },
  {
    name: "Iran",
    code: "IR",
    difficulty: "hard",
    flagMeaning:
      "Màu xanh, trắng và đỏ gắn với tôn giáo, hòa bình và lòng dũng cảm. Biểu tượng ở trung tâm và dòng chữ trang trí phản ánh bản sắc Hồi giáo của Iran.",
  },
  {
    name: "Israel",
    code: "IL",
    difficulty: "hard",
    flagMeaning:
      "Ngôi sao David là biểu tượng nổi bật của Do Thái giáo. Hai sọc xanh được lấy cảm hứng từ khăn choàng cầu nguyện truyền thống của người Do Thái.",
  },
  {
    name: "Pakistan",
    code: "PK",
    difficulty: "hard",
    flagMeaning:
      "Nền xanh và trăng lưỡi liềm thể hiện truyền thống Hồi giáo. Dải trắng đại diện cho các cộng đồng tôn giáo thiểu số; ngôi sao tượng trưng cho ánh sáng và tri thức.",
  },
  {
    name: "New Zealand",
    code: "NZ",
    difficulty: "medium",
    flagMeaning:
      "Union Jack thể hiện mối liên hệ lịch sử với Anh. Bốn ngôi sao đỏ của chòm Nam Thập Tự thể hiện vị trí của New Zealand ở Nam bán cầu.",
  },
  {
    name: "Chile",
    code: "CL",
    difficulty: "medium",
    flagMeaning:
      "Ngôi sao trắng thể hiện sự dẫn đường và thống nhất. Màu xanh gắn với bầu trời, trắng với dãy Andes, đỏ với sự hy sinh vì độc lập.",
  },
  {
    name: "Colombia",
    code: "CO",
    difficulty: "medium",
    flagMeaning:
      "Màu vàng thường gắn với tài nguyên và ánh sáng, xanh với biển và sông, đỏ với lòng dũng cảm và sự hy sinh trong lịch sử.",
  },
  {
    name: "Peru",
    code: "PE",
    difficulty: "medium",
    flagMeaning:
      "Hai màu đỏ và trắng gắn với quá trình giành độc lập và bản sắc quốc gia Peru.",
  },
  {
    name: "Cuba",
    code: "CU",
    difficulty: "medium",
    flagMeaning:
      "Ba sọc xanh đại diện cho các khu vực lịch sử, các sọc trắng gắn với lý tưởng độc lập. Tam giác đỏ và ngôi sao trắng thể hiện tự do và sự hy sinh.",
  },
  {
    name: "Nigeria",
    code: "NG",
    difficulty: "medium",
    flagMeaning:
      "Hai dải xanh tượng trưng cho nông nghiệp và tài nguyên thiên nhiên, còn dải trắng thể hiện hòa bình và đoàn kết.",
  },
  {
    name: "Kenya",
    code: "KE",
    difficulty: "hard",
    flagMeaning:
      "Màu đen đại diện cho nhân dân, đỏ gắn với cuộc đấu tranh giành tự do, xanh với thiên nhiên. Khiên và giáo Maasai tượng trưng cho việc bảo vệ đất nước.",
  },
  {
    name: "Maroc",
    code: "MA",
    difficulty: "hard",
    flagMeaning:
      "Nền đỏ là màu sắc lịch sử của hoàng gia Maroc. Ngôi sao năm cánh màu xanh thường được gọi là Ấn triện Solomon.",
  },
  {
    name: "Algeria",
    code: "DZ",
    difficulty: "hard",
    flagMeaning:
      "Màu xanh và trăng lưỡi liềm gắn với truyền thống Hồi giáo, màu trắng tượng trưng cho hòa bình và sự trong sạch, màu đỏ gắn với tự do.",
  },
  {
    name: "Ethiopia",
    code: "ET",
    difficulty: "hard",
    flagMeaning:
      "Ba màu xanh lá, vàng và đỏ có ảnh hưởng lớn đến phong trào Liên Phi. Ngôi sao ở trung tâm thể hiện sự đoàn kết và bình đẳng.",
  },
  {
    name: "Brunei",
    code: "BN",
    difficulty: "hard",
    flagMeaning:
        "Nền vàng tượng trưng cho hoàng gia Brunei. Hai dải chéo trắng và đen gắn với các chức vụ truyền thống, còn quốc huy màu đỏ thể hiện nền quân chủ và các giá trị quốc gia.",
    },
    {
    name: "Đông Timor",
    code: "TL",
    difficulty: "hard",
    flagMeaning:
        "Màu đỏ gắn với cuộc đấu tranh giành độc lập, màu vàng thể hiện dấu vết của lịch sử thuộc địa, màu đen tượng trưng cho những khó khăn đã vượt qua. Ngôi sao trắng thể hiện hòa bình và ánh sáng dẫn đường.",
    },
];