import type { QuizQuestion } from "./types";

export function generateScienceBlock1Questions(): QuizQuestion[] {
  return [
    /* =====================================================
       KHOA HỌC - BLOCK 1
       PHƯƠNG TIỆN
       science-b01-001 → science-b01-050
    ===================================================== */

    {
      id: "science-b01-001",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Bộ phận nào truyền lực từ bàn đạp đến bánh sau trên phần lớn xe đạp truyền thống?",
      answers: ["Xích", "Tay lái", "Yên xe", "Phanh"],
      correctAnswer: "Xích",
      explanation:
        "Đáp án đúng: Xích. Khi người lái quay bàn đạp, đĩa trước kéo xích và xích truyền chuyển động tới líp ở bánh sau, làm bánh xe quay.",
    },

    {
      id: "science-b01-002",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Bộ phận nào của xe đạp được sử dụng trực tiếp để thay đổi hướng di chuyển?",
      answers: ["Tay lái", "Xích", "Bàn đạp", "Líp"],
      correctAnswer: "Tay lái",
      explanation:
        "Đáp án đúng: Tay lái. Tay lái liên kết với bánh trước thông qua hệ thống cổ lái, cho phép người điều khiển thay đổi hướng của xe.",
    },

    {
      id: "science-b01-003",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Khi đi xe đạp lên dốc, chuyển sang số nhẹ chủ yếu giúp điều gì?",
      answers: [
        "Giảm lực cần tác dụng lên bàn đạp",
        "Tăng đường kính bánh xe",
        "Loại bỏ hoàn toàn ma sát",
        "Làm xe tự chạy",
      ],
      correctAnswer: "Giảm lực cần tác dụng lên bàn đạp",
      explanation:
        "Đáp án đúng: Giảm lực cần tác dụng lên bàn đạp. Tỷ số truyền nhẹ giúp người lái tạo mô-men xoắn lớn hơn tại bánh xe với lực đạp nhỏ hơn, đổi lại phải đạp nhiều vòng hơn.",
    },

    {
      id: "science-b01-004",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Phanh đĩa trên xe tạo lực hãm bằng cách nào?",
      answers: [
        "Ép má phanh vào đĩa phanh",
        "Khóa xích xe",
        "Giảm áp suất lốp",
        "Đổi tỷ số truyền",
      ],
      correctAnswer: "Ép má phanh vào đĩa phanh",
      explanation:
        "Đáp án đúng: Ép má phanh vào đĩa phanh. Ma sát giữa má phanh và đĩa làm giảm tốc độ quay của bánh xe, từ đó làm phương tiện giảm tốc.",
    },

    {
      id: "science-b01-005",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Rãnh trên lốp xe có tác dụng quan trọng nào?",
      answers: [
        "Hỗ trợ bám đường và thoát nước",
        "Tạo nhiên liệu",
        "Làm động cơ mạnh hơn",
        "Thay thế hệ thống phanh",
      ],
      correctAnswer: "Hỗ trợ bám đường và thoát nước",
      explanation:
        "Đáp án đúng: Hỗ trợ bám đường và thoát nước. Các rãnh lốp đặc biệt quan trọng trên đường ướt vì giúp dẫn nước ra khỏi vùng tiếp xúc giữa lốp và mặt đường.",
    },

    /* ================= XE MÁY ================= */

    {
      id: "science-b01-006",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Động cơ xe máy chạy xăng biến đổi chủ yếu dạng năng lượng nào thành cơ năng?",
      answers: [
        "Năng lượng hóa học của nhiên liệu",
        "Năng lượng ánh sáng",
        "Năng lượng âm thanh",
        "Năng lượng từ lốp",
      ],
      correctAnswer: "Năng lượng hóa học của nhiên liệu",
      explanation:
        "Đáp án đúng: Năng lượng hóa học của nhiên liệu. Quá trình đốt cháy xăng giải phóng năng lượng, tạo áp suất tác dụng lên piston và cuối cùng sinh ra chuyển động quay.",
    },

    {
      id: "science-b01-007",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Bugi trong động cơ xăng có nhiệm vụ chính nào?",
      answers: [
        "Tạo tia lửa đốt hỗn hợp nhiên liệu và không khí",
        "Bơm dầu bôi trơn",
        "Làm quay bánh xe",
        "Làm mát động cơ",
      ],
      correctAnswer:
        "Tạo tia lửa đốt hỗn hợp nhiên liệu và không khí",
      explanation:
        "Đáp án đúng: Tạo tia lửa đốt hỗn hợp nhiên liệu và không khí. Tia lửa điện của bugi khởi đầu quá trình cháy trong buồng đốt của động cơ xăng.",
    },

    {
      id: "science-b01-008",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Trong động cơ bốn kỳ, bốn kỳ cơ bản theo thứ tự là gì?",
      answers: [
        "Nạp - nén - nổ - xả",
        "Nổ - xả - nạp - dừng",
        "Nạp - xả - nạp - nổ",
        "Nén - làm mát - nạp - phanh",
      ],
      correctAnswer: "Nạp - nén - nổ - xả",
      explanation:
        "Đáp án đúng: Nạp - nén - nổ - xả. Động cơ bốn kỳ lần lượt nạp hỗn hợp hoặc không khí, nén, thực hiện kỳ sinh công do quá trình cháy rồi thải khí cháy ra ngoài.",
    },

    {
      id: "science-b01-009",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Bộ ly hợp trên xe máy số và ô tô số sàn có chức năng cơ bản nào?",
      answers: [
        "Nối hoặc ngắt truyền lực giữa động cơ và hệ truyền động",
        "Điều khiển đèn pha",
        "Bơm nhiên liệu vào bình",
        "Điều chỉnh áp suất lốp",
      ],
      correctAnswer:
        "Nối hoặc ngắt truyền lực giữa động cơ và hệ truyền động",
      explanation:
        "Đáp án đúng: Nối hoặc ngắt truyền lực giữa động cơ và hệ truyền động. Ly hợp cho phép người lái tạm thời tách động cơ khỏi hộp số để khởi hành, dừng hoặc chuyển số.",
    },

    {
      id: "science-b01-010",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Dầu nhớt trong động cơ có nhiệm vụ quan trọng nào?",
      answers: [
        "Bôi trơn các chi tiết chuyển động",
        "Thay thế xăng",
        "Tăng áp suất lốp",
        "Tạo tia lửa điện",
      ],
      correctAnswer: "Bôi trơn các chi tiết chuyển động",
      explanation:
        "Đáp án đúng: Bôi trơn các chi tiết chuyển động. Dầu động cơ giúp giảm ma sát, giảm mài mòn, hỗ trợ làm mát và làm sạch các bề mặt bên trong động cơ.",
    },

    /* ================= Ô TÔ ================= */

    {
      id: "science-b01-011",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Trong động cơ piston, piston chuyển động chủ yếu theo kiểu nào?",
      answers: [
        "Lên xuống trong xi-lanh",
        "Quay quanh bánh xe",
        "Trượt quanh lốp",
        "Quay như turbine",
      ],
      correctAnswer: "Lên xuống trong xi-lanh",
      explanation:
        "Đáp án đúng: Lên xuống trong xi-lanh. Áp suất khí trong buồng đốt tác dụng lên piston, tạo chuyển động tịnh tiến được truyền tới trục khuỷu.",
    },

    {
      id: "science-b01-012",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Trục khuỷu của động cơ piston có nhiệm vụ chính nào?",
      answers: [
        "Biến chuyển động lên xuống của piston thành chuyển động quay",
        "Phun xăng vào bình nhiên liệu",
        "Điều khiển vô lăng",
        "Làm mát lốp",
      ],
      correctAnswer:
        "Biến chuyển động lên xuống của piston thành chuyển động quay",
      explanation:
        "Đáp án đúng: Biến chuyển động lên xuống của piston thành chuyển động quay. Trục khuỷu nhận lực qua thanh truyền và tạo chuyển động quay để đưa công suất ra hệ truyền động.",
    },

    {
      id: "science-b01-013",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Hộp số ô tô có chức năng chính nào?",
      answers: [
        "Thay đổi tỷ số truyền giữa động cơ và bánh xe",
        "Làm lạnh động cơ",
        "Tạo nhiên liệu",
        "Điều khiển hệ thống đèn",
      ],
      correctAnswer:
        "Thay đổi tỷ số truyền giữa động cơ và bánh xe",
      explanation:
        "Đáp án đúng: Thay đổi tỷ số truyền giữa động cơ và bánh xe. Các tỷ số truyền khác nhau giúp xe ưu tiên mô-men xoắn khi khởi hành hoặc tốc độ khi xe đã chạy nhanh.",
    },

    {
      id: "science-b01-014",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Bộ vi sai trên ô tô đặc biệt quan trọng khi xe làm gì?",
      answers: ["Vào cua", "Bấm còi", "Bật đèn", "Tắt điều hòa"],
      correctAnswer: "Vào cua",
      explanation:
        "Đáp án đúng: Vào cua. Khi xe quay vòng, bánh phía ngoài phải đi quãng đường dài hơn bánh phía trong. Vi sai cho phép hai bánh chủ động quay với tốc độ khác nhau.",
    },

    {
      id: "science-b01-015",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "ABS trên ô tô có nhiệm vụ chính nào?",
      answers: [
        "Hạn chế bánh xe bị bó cứng khi phanh",
        "Tăng công suất động cơ",
        "Tự động bơm xăng",
        "Thay đổi tỷ số truyền",
      ],
      correctAnswer:
        "Hạn chế bánh xe bị bó cứng khi phanh",
      explanation:
        "Đáp án đúng: Hạn chế bánh xe bị bó cứng khi phanh. ABS điều chỉnh lực phanh rất nhanh, giúp bánh xe duy trì khả năng lăn và hỗ trợ người lái kiểm soát hướng.",
    },

    {
      id: "science-b01-016",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Turbo tăng áp thông thường lấy năng lượng từ đâu để quay turbine?",
      answers: [
        "Khí thải của động cơ",
        "Đèn pha",
        "Máy điều hòa",
        "Lốp xe",
      ],
      correctAnswer: "Khí thải của động cơ",
      explanation:
        "Đáp án đúng: Khí thải của động cơ. Dòng khí thải làm quay turbine, turbine nối với máy nén để đưa nhiều không khí hơn vào động cơ.",
    },

    {
      id: "science-b01-017",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Turbo giúp động cơ tăng công suất chủ yếu bằng cách nào?",
      answers: [
        "Nén thêm không khí đưa vào động cơ",
        "Tăng kích thước bánh xe",
        "Tăng dung tích bình xăng",
        "Giảm số lượng piston",
      ],
      correctAnswer:
        "Nén thêm không khí đưa vào động cơ",
      explanation:
        "Đáp án đúng: Nén thêm không khí đưa vào động cơ. Lượng không khí lớn hơn cho phép đốt lượng nhiên liệu phù hợp lớn hơn, từ đó tăng khả năng sinh công.",
    },

    {
      id: "science-b01-018",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Động cơ diesel thông thường đốt cháy nhiên liệu bằng nguyên lý nào?",
      answers: [
        "Nhiên liệu tự cháy trong không khí bị nén nóng",
        "Bugi đánh lửa giống động cơ xăng thông thường",
        "Ánh sáng Mặt Trời",
        "Ma sát của bánh xe",
      ],
      correctAnswer:
        "Nhiên liệu tự cháy trong không khí bị nén nóng",
      explanation:
        "Đáp án đúng: Nhiên liệu tự cháy trong không khí bị nén nóng. Động cơ diesel nén không khí tới áp suất và nhiệt độ cao rồi phun nhiên liệu vào để xảy ra quá trình cháy.",
    },

    {
      id: "science-b01-019",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Két nước trên nhiều ô tô có vai trò chính nào?",
      answers: [
        "Tản nhiệt cho hệ thống làm mát động cơ",
        "Chứa nhiên liệu",
        "Chứa dầu phanh",
        "Tạo điện cho xe",
      ],
      correctAnswer:
        "Tản nhiệt cho hệ thống làm mát động cơ",
      explanation:
        "Đáp án đúng: Tản nhiệt cho hệ thống làm mát động cơ. Chất làm mát mang nhiệt từ động cơ tới két nước, nơi nhiệt được truyền ra không khí.",
    },

    {
      id: "science-b01-020",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Túi khí trên ô tô được thiết kế chủ yếu để làm gì?",
      answers: [
        "Giảm nguy cơ chấn thương cho người ngồi khi va chạm",
        "Làm xe nổi trên nước",
        "Tăng tốc xe",
        "Thay thế động cơ",
      ],
      correctAnswer:
        "Giảm nguy cơ chấn thương cho người ngồi khi va chạm",
      explanation:
        "Đáp án đúng: Giảm nguy cơ chấn thương cho người ngồi khi va chạm. Túi khí bung rất nhanh và hoạt động cùng dây an toàn để giảm tác động lên cơ thể.",
    },

    /* ================= XE ĐIỆN ================= */

    {
      id: "science-b01-021",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Xe điện thuần túy sử dụng thiết bị nào để tạo lực quay dẫn động bánh xe?",
      answers: ["Động cơ điện", "Bugi", "Turbo", "Bộ chế hòa khí"],
      correctAnswer: "Động cơ điện",
      explanation:
        "Đáp án đúng: Động cơ điện. Điện năng từ bộ pin được cung cấp cho động cơ điện để tạo mô-men xoắn dẫn động bánh xe.",
    },

    {
      id: "science-b01-022",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Điện năng của ô tô điện được lưu trữ chủ yếu trong bộ phận nào?",
      answers: ["Bộ pin", "Ống xả", "Bình xăng", "Két nước"],
      correctAnswer: "Bộ pin",
      explanation:
        "Đáp án đúng: Bộ pin. Xe điện sử dụng bộ pin có thể sạc lại để lưu trữ năng lượng cung cấp cho hệ thống truyền động.",
    },

    {
      id: "science-b01-023",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Đơn vị kWh của pin xe điện biểu thị chủ yếu điều gì?",
      answers: [
        "Lượng năng lượng có thể lưu trữ",
        "Tốc độ tối đa",
        "Công suất tức thời của động cơ",
        "Áp suất lốp",
      ],
      correctAnswer:
        "Lượng năng lượng có thể lưu trữ",
      explanation:
        "Đáp án đúng: Lượng năng lượng có thể lưu trữ. Kilowatt-giờ là đơn vị năng lượng và thường được dùng để mô tả dung lượng năng lượng của bộ pin.",
    },

    {
      id: "science-b01-024",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Phanh tái tạo trên xe điện có thể làm gì?",
      answers: [
        "Thu hồi một phần động năng thành điện năng",
        "Tạo xăng",
        "Làm pin lớn hơn",
        "Loại bỏ hoàn toàn phanh cơ khí",
      ],
      correctAnswer:
        "Thu hồi một phần động năng thành điện năng",
      explanation:
        "Đáp án đúng: Thu hồi một phần động năng thành điện năng. Khi xe giảm tốc, động cơ điện có thể hoạt động như máy phát để chuyển một phần động năng thành điện đưa về pin.",
    },

    {
      id: "science-b01-025",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Một lợi thế của động cơ điện là có thể tạo mô-men xoắn lớn ở điều kiện nào?",
      answers: [
        "Ngay từ tốc độ quay thấp",
        "Chỉ ở tốc độ tối đa",
        "Chỉ khi xe xuống dốc",
        "Chỉ khi pin gần hết",
      ],
      correctAnswer:
        "Ngay từ tốc độ quay thấp",
      explanation:
        "Đáp án đúng: Ngay từ tốc độ quay thấp. Đặc tính này giúp nhiều xe điện phản ứng nhanh và có khả năng tăng tốc mạnh ngay từ khi bắt đầu di chuyển.",
    },

    /* ================= TÀU HỎA ================= */

    {
      id: "science-b01-026",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Tàu hỏa truyền thống di chuyển trên hệ thống nào?",
      answers: ["Đường ray", "Đường băng", "Đường thủy", "Cáp treo"],
      correctAnswer: "Đường ray",
      explanation:
        "Đáp án đúng: Đường ray. Bánh tàu bằng thép chạy trên các thanh ray, giúp định hướng chuyển động của đoàn tàu.",
    },

    {
      id: "science-b01-027",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Một ưu điểm của bánh thép chạy trên ray thép là gì?",
      answers: [
        "Lực cản lăn tương đối thấp",
        "Có thể chạy mà không cần năng lượng",
        "Có thể tự bay",
        "Không cần hệ thống phanh",
      ],
      correctAnswer:
        "Lực cản lăn tương đối thấp",
      explanation:
        "Đáp án đúng: Lực cản lăn tương đối thấp. Điều này góp phần giúp đường sắt vận chuyển khối lượng lớn với hiệu quả năng lượng cao.",
    },

    {
      id: "science-b01-028",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Tàu điện lấy năng lượng chủ yếu từ nguồn nào?",
      answers: [
        "Hệ thống cung cấp điện bên ngoài",
        "Gió tự nhiên",
        "Ánh sáng từ đèn ga",
        "Lực của hành khách",
      ],
      correctAnswer:
        "Hệ thống cung cấp điện bên ngoài",
      explanation:
        "Đáp án đúng: Hệ thống cung cấp điện bên ngoài. Tàu điện có thể nhận điện từ dây dẫn trên cao hoặc hệ thống cấp điện bố trí dọc đường ray.",
    },

    {
      id: "science-b01-029",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question:
        "Tàu đệm từ Maglev khác tàu hỏa thông thường ở đặc điểm nổi bật nào?",
      answers: [
        "Sử dụng lực điện từ để nâng hoặc dẫn hướng đoàn tàu",
        "Chỉ sử dụng động cơ hơi nước",
        "Không sử dụng điện",
        "Di chuyển bằng cánh quạt",
      ],
      correctAnswer:
        "Sử dụng lực điện từ để nâng hoặc dẫn hướng đoàn tàu",
      explanation:
        "Đáp án đúng: Sử dụng lực điện từ để nâng hoặc dẫn hướng đoàn tàu. Công nghệ đệm từ có thể giảm hoặc loại bỏ tiếp xúc cơ học trực tiếp giữa tàu và đường dẫn khi vận hành.",
    },

    {
      id: "science-b01-030",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Tại sao tàu cao tốc thường có phần đầu thuôn dài?",
      answers: [
        "Giảm lực cản khí động học và các biến đổi áp suất",
        "Tăng lực cản không khí",
        "Làm tàu nặng hơn",
        "Tăng ma sát với đường ray",
      ],
      correctAnswer:
        "Giảm lực cản khí động học và các biến đổi áp suất",
      explanation:
        "Đáp án đúng: Giảm lực cản khí động học và các biến đổi áp suất. Thiết kế khí động học đặc biệt quan trọng khi đoàn tàu di chuyển ở tốc độ cao và khi đi vào đường hầm.",
    },

    /* ================= TÀU THỦY ================= */

    {
      id: "science-b01-031",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Lực nào giúp một con tàu có thể nổi trên mặt nước?",
      answers: ["Lực đẩy Archimedes", "Lực điện", "Lực từ", "Lực hạt nhân"],
      correctAnswer: "Lực đẩy Archimedes",
      explanation:
        "Đáp án đúng: Lực đẩy Archimedes. Nước tác dụng lực đẩy hướng lên vật chìm trong nó; tàu nổi khi lực đẩy có thể cân bằng trọng lượng của tàu.",
    },

    {
      id: "science-b01-032",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Chân vịt tàu thủy tạo lực đẩy bằng cách nào?",
      answers: [
        "Đẩy nước về phía sau",
        "Hút tàu về phía trước bằng từ trường",
        "Làm giảm trọng lực",
        "Tạo đường ray dưới nước",
      ],
      correctAnswer: "Đẩy nước về phía sau",
      explanation:
        "Đáp án đúng: Đẩy nước về phía sau. Chân vịt truyền động lượng cho nước theo một hướng và nước tác dụng phản lực lên tàu theo hướng ngược lại.",
    },

    {
      id: "science-b01-033",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Bánh lái của tàu thủy chủ yếu được sử dụng để làm gì?",
      answers: [
        "Điều khiển hướng di chuyển",
        "Tạo điện",
        "Chứa nhiên liệu",
        "Đo độ sâu đại dương",
      ],
      correctAnswer: "Điều khiển hướng di chuyển",
      explanation:
        "Đáp án đúng: Điều khiển hướng di chuyển. Khi dòng nước đi qua bánh lái đang lệch góc, lực thủy động tạo mô-men giúp tàu đổi hướng.",
    },

    {
      id: "science-b01-034",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Tàu ngầm thay đổi độ nổi chủ yếu bằng hệ thống nào?",
      answers: [
        "Két dằn",
        "Cánh buồm",
        "Bánh xe",
        "Đường ray",
      ],
      correctAnswer: "Két dằn",
      explanation:
        "Đáp án đúng: Két dằn. Tàu ngầm điều chỉnh lượng nước và không khí trong các két dằn để thay đổi lực nổi, hỗ trợ quá trình lặn và nổi.",
    },

    {
      id: "science-b01-035",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question:
        "Sonar trên tàu và tàu ngầm chủ yếu sử dụng dạng sóng nào?",
      answers: [
        "Sóng âm",
        "Ánh sáng nhìn thấy",
        "Tia X",
        "Tia gamma",
      ],
      correctAnswer: "Sóng âm",
      explanation:
        "Đáp án đúng: Sóng âm. Sonar phát và thu sóng âm trong nước để phát hiện vật thể, xác định khoảng cách hoặc khảo sát môi trường dưới nước.",
    },

    /* ================= MÁY BAY ================= */

    {
      id: "science-b01-036",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Lực khí động học nào giúp máy bay duy trì khả năng bay lên?",
      answers: ["Lực nâng", "Trọng lực", "Ma sát nghỉ", "Lực đàn hồi"],
      correctAnswer: "Lực nâng",
      explanation:
        "Đáp án đúng: Lực nâng. Dòng không khí tương tác với cánh máy bay tạo lực khí động học có thành phần hướng lên, giúp chống lại trọng lượng của máy bay.",
    },

    {
      id: "science-b01-037",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Lực nào kéo máy bay về phía Trái Đất?",
      answers: ["Trọng lực", "Lực nâng", "Lực đẩy", "Lực từ"],
      correctAnswer: "Trọng lực",
      explanation:
        "Đáp án đúng: Trọng lực. Trái Đất hút máy bay về phía tâm Trái Đất, tạo nên trọng lượng của máy bay.",
    },

    {
      id: "science-b01-038",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Động cơ máy bay tạo lực đẩy chủ yếu nhằm chống lại lực nào khi bay?",
      answers: [
        "Lực cản không khí",
        "Lực nâng",
        "Trọng lực trong mọi phương",
        "Lực nổi của nước",
      ],
      correctAnswer: "Lực cản không khí",
      explanation:
        "Đáp án đúng: Lực cản không khí. Lực đẩy đưa máy bay tiến về phía trước, trong khi lực cản khí động học chống lại chuyển động đó.",
    },

    {
      id: "science-b01-039",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Động cơ phản lực tạo lực đẩy cơ bản bằng cách nào?",
      answers: [
        "Gia tốc một dòng khí về phía sau",
        "Kéo không khí phía trước bằng nam châm",
        "Giảm khối lượng máy bay về 0",
        "Loại bỏ trọng lực",
      ],
      correctAnswer:
        "Gia tốc một dòng khí về phía sau",
      explanation:
        "Đáp án đúng: Gia tốc một dòng khí về phía sau. Động cơ tạo thay đổi động lượng của dòng khí và nhận phản lực theo hướng ngược lại, đẩy máy bay tiến về phía trước.",
    },

    {
      id: "science-b01-040",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Cánh tà flap thường được triển khai khi cất cánh hoặc hạ cánh nhằm mục đích gì?",
      answers: [
        "Tăng lực nâng ở tốc độ thấp",
        "Tắt động cơ",
        "Thu càng đáp",
        "Giảm diện tích cánh",
      ],
      correctAnswer:
        "Tăng lực nâng ở tốc độ thấp",
      explanation:
        "Đáp án đúng: Tăng lực nâng ở tốc độ thấp. Flap thay đổi hình dạng cánh, giúp tạo thêm lực nâng nhưng đồng thời cũng làm tăng lực cản.",
    },

    {
      id: "science-b01-041",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Càng đáp của máy bay được sử dụng chủ yếu trong giai đoạn nào?",
      answers: [
        "Cất cánh, hạ cánh và di chuyển trên mặt đất",
        "Bay hành trình ở độ cao lớn",
        "Tạo lực nâng chính",
        "Tạo áp suất cabin",
      ],
      correctAnswer:
        "Cất cánh, hạ cánh và di chuyển trên mặt đất",
      explanation:
        "Đáp án đúng: Cất cánh, hạ cánh và di chuyển trên mặt đất. Càng đáp chịu tải của máy bay khi tiếp xúc với mặt đất và thường được thu vào khi bay để giảm lực cản.",
    },

    {
      id: "science-b01-042",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Aileron trên cánh máy bay chủ yếu điều khiển chuyển động nào?",
      answers: [
        "Lăn quanh trục dọc của thân máy bay",
        "Tăng giảm áp suất cabin",
        "Đóng mở càng đáp",
        "Khởi động động cơ",
      ],
      correctAnswer:
        "Lăn quanh trục dọc của thân máy bay",
      explanation:
        "Đáp án đúng: Lăn quanh trục dọc của thân máy bay. Hai aileron thường lệch theo hướng đối nhau để tạo chênh lệch lực nâng giữa hai cánh và làm máy bay nghiêng.",
    },

    {
      id: "science-b01-043",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Rudder trên đuôi đứng của máy bay chủ yếu điều khiển chuyển động nào?",
      answers: [
        "Yaw - quay mũi sang trái hoặc phải",
        "Roll - nghiêng hai cánh",
        "Thay đổi áp suất lốp",
        "Thu càng đáp",
      ],
      correctAnswer:
        "Yaw - quay mũi sang trái hoặc phải",
      explanation:
        "Đáp án đúng: Yaw - quay mũi sang trái hoặc phải. Rudder tạo lực khí động ở đuôi đứng để điều khiển chuyển động quay quanh trục thẳng đứng.",
    },

    {
      id: "science-b01-044",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Elevator trên đuôi ngang của máy bay chủ yếu điều khiển chuyển động nào?",
      answers: [
        "Pitch - nâng hoặc hạ mũi máy bay",
        "Yaw",
        "Roll",
        "Quay bánh xe",
      ],
      correctAnswer:
        "Pitch - nâng hoặc hạ mũi máy bay",
      explanation:
        "Đáp án đúng: Pitch - nâng hoặc hạ mũi máy bay. Elevator thay đổi lực khí động ở phần đuôi và điều khiển góc chúi hoặc ngẩng của máy bay.",
    },

    {
      id: "science-b01-045",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Số Mach dùng để so sánh tốc độ của vật với đại lượng nào?",
      answers: [
        "Tốc độ âm thanh",
        "Tốc độ ánh sáng",
        "Tốc độ quay Trái Đất",
        "Tốc độ gió bằng 0",
      ],
      correctAnswer: "Tốc độ âm thanh",
      explanation:
        "Đáp án đúng: Tốc độ âm thanh. Mach 1 tương ứng với tốc độ bằng tốc độ âm thanh trong môi trường tại điều kiện đang xét.",
    },

    {
      id: "science-b01-046",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question:
        "Máy bay trực thăng tạo lực nâng chủ yếu nhờ bộ phận nào?",
      answers: [
        "Cánh quạt chính",
        "Bánh xe",
        "Càng đáp",
        "Đèn tín hiệu",
      ],
      correctAnswer: "Cánh quạt chính",
      explanation:
        "Đáp án đúng: Cánh quạt chính. Các lá rotor quay hoạt động như những cánh khí động chuyển động liên tục và tạo lực nâng cho trực thăng.",
    },

    {
      id: "science-b01-047",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Cánh quạt đuôi trên nhiều trực thăng có chức năng quan trọng nào?",
      answers: [
        "Chống lại mô-men xoắn của rotor chính và hỗ trợ điều khiển hướng",
        "Tạo toàn bộ lực nâng chính",
        "Thay thế động cơ",
        "Điều khiển càng đáp",
      ],
      correctAnswer:
        "Chống lại mô-men xoắn của rotor chính và hỗ trợ điều khiển hướng",
      explanation:
        "Đáp án đúng: Chống lại mô-men xoắn của rotor chính và hỗ trợ điều khiển hướng. Nếu không được cân bằng, phản lực từ rotor chính có xu hướng làm thân trực thăng quay theo hướng ngược lại.",
    },

    {
      id: "science-b01-048",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Tại sao cabin của máy bay chở khách bay cao cần được điều áp?",
      answers: [
        "Vì áp suất khí quyển bên ngoài giảm mạnh khi độ cao tăng",
        "Vì bên ngoài không còn trọng lực",
        "Vì không khí bên ngoài biến thành nước",
        "Vì máy bay phải tăng khối lượng",
      ],
      correctAnswer:
        "Vì áp suất khí quyển bên ngoài giảm mạnh khi độ cao tăng",
      explanation:
        "Đáp án đúng: Vì áp suất khí quyển bên ngoài giảm mạnh khi độ cao tăng. Hệ thống điều áp duy trì môi trường cabin phù hợp hơn cho hành khách và phi hành đoàn.",
    },

    {
      id: "science-b01-049",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question:
        "Hộp đen trên máy bay thường dùng để lưu giữ loại thông tin nào?",
      answers: [
        "Dữ liệu chuyến bay và âm thanh buồng lái",
        "Nhiên liệu dự phòng",
        "Hành lý của phi công",
        "Oxy cho động cơ",
      ],
      correctAnswer:
        "Dữ liệu chuyến bay và âm thanh buồng lái",
      explanation:
        "Đáp án đúng: Dữ liệu chuyến bay và âm thanh buồng lái. Các thiết bị ghi này cung cấp dữ liệu quan trọng phục vụ điều tra và phân tích sự cố hàng không.",
    },

    {
      id: "science-b01-050",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question:
        "Vì sao phương tiện di chuyển càng nhanh thì thiết kế khí động học thường càng quan trọng?",
      answers: [
        "Lực cản khí động học tăng mạnh khi tốc độ tăng",
        "Trọng lực biến mất khi tốc độ tăng",
        "Khối lượng phương tiện tự động tăng gấp đôi",
        "Không khí ngừng tác dụng lên phương tiện",
      ],
      correctAnswer:
        "Lực cản khí động học tăng mạnh khi tốc độ tăng",
      explanation:
        "Đáp án đúng: Lực cản khí động học tăng mạnh khi tốc độ tăng. Trong nhiều điều kiện, lực cản khí động học xấp xỉ tỷ lệ với bình phương tốc độ, vì vậy hình dạng phương tiện ngày càng quan trọng ở tốc độ cao.",
    },
        /* =====================================================
       PHƯƠNG TIỆN - PHẦN 2
       science-b01-051 → science-b01-100
    ===================================================== */

    {
      id: "science-b01-051",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Đồng hồ tốc độ trên ô tô dùng để hiển thị đại lượng nào?",
      answers: [
        "Tốc độ của xe",
        "Dung tích động cơ",
        "Khối lượng xe",
        "Nhiệt độ ngoài trời",
      ],
      correctAnswer: "Tốc độ của xe",
      explanation:
        "Đáp án đúng: Tốc độ của xe. Đồng hồ tốc độ cho người lái biết tốc độ tức thời của phương tiện, thường được hiển thị bằng km/h hoặc mph.",
    },

    {
      id: "science-b01-052",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Đồng hồ vòng tua RPM trên ô tô cho biết điều gì?",
      answers: [
        "Số vòng quay của động cơ trong một phút",
        "Số kilomet xe đã đi",
        "Lượng nhiên liệu còn lại",
        "Tốc độ gió bên ngoài",
      ],
      correctAnswer: "Số vòng quay của động cơ trong một phút",
      explanation:
        "Đáp án đúng: Số vòng quay của động cơ trong một phút. RPM là viết tắt của revolutions per minute, thường dùng để biểu thị tốc độ quay của trục khuỷu động cơ.",
    },

    {
      id: "science-b01-053",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Dung tích động cơ 2.0L trên ô tô biểu thị gần đúng điều gì?",
      answers: [
        "Tổng thể tích làm việc của các xi-lanh",
        "Dung tích bình xăng",
        "Lượng dầu động cơ",
        "Dung tích két nước",
      ],
      correctAnswer: "Tổng thể tích làm việc của các xi-lanh",
      explanation:
        "Đáp án đúng: Tổng thể tích làm việc của các xi-lanh. Con số 2.0L thường chỉ tổng dung tích quét của tất cả piston trong các xi-lanh của động cơ.",
    },

    {
      id: "science-b01-054",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Mô-men xoắn của động cơ thể hiện gần nhất khả năng nào?",
      answers: [
        "Khả năng tạo lực quay",
        "Khả năng chứa nhiên liệu",
        "Khả năng làm lạnh cabin",
        "Khả năng phát sáng",
      ],
      correctAnswer: "Khả năng tạo lực quay",
      explanation:
        "Đáp án đúng: Khả năng tạo lực quay. Mô-men xoắn mô tả tác dụng quay quanh một trục và là thông số quan trọng đối với khả năng kéo, tăng tốc và vận hành của phương tiện.",
    },

    {
      id: "science-b01-055",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Công suất động cơ cho biết chủ yếu điều gì?",
      answers: [
        "Tốc độ thực hiện công hoặc truyền năng lượng",
        "Dung tích bình nhiên liệu",
        "Đường kính bánh xe",
        "Số ghế của phương tiện",
      ],
      correctAnswer: "Tốc độ thực hiện công hoặc truyền năng lượng",
      explanation:
        "Đáp án đúng: Tốc độ thực hiện công hoặc truyền năng lượng. Trong hệ SI, công suất được đo bằng watt; trên phương tiện còn thường gặp kilowatt hoặc mã lực.",
    },

    {
      id: "science-b01-056",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Đơn vị kW trên thông số động cơ biểu thị đại lượng nào?",
      answers: ["Công suất", "Khối lượng", "Tốc độ", "Quãng đường"],
      correctAnswer: "Công suất",
      explanation:
        "Đáp án đúng: Công suất. Kilowatt là đơn vị công suất; 1 kW bằng 1.000 watt.",
    },

    {
      id: "science-b01-057",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Mã lực thường được sử dụng để mô tả thông số nào của động cơ?",
      answers: [
        "Công suất",
        "Dung tích xi-lanh",
        "Áp suất lốp",
        "Dung tích bình xăng",
      ],
      correctAnswer: "Công suất",
      explanation:
        "Đáp án đúng: Công suất. Mã lực là một đơn vị công suất truyền thống thường được sử dụng khi mô tả động cơ ô tô và các loại máy móc.",
    },

    {
      id: "science-b01-058",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Hệ dẫn động FWD trên ô tô có nghĩa là gì?",
      answers: [
        "Động cơ truyền lực chủ yếu tới bánh trước",
        "Động cơ truyền lực chủ yếu tới bánh sau",
        "Cả bốn bánh luôn quay cùng tốc độ",
        "Xe không sử dụng bánh chủ động",
      ],
      correctAnswer: "Động cơ truyền lực chủ yếu tới bánh trước",
      explanation:
        "Đáp án đúng: Động cơ truyền lực chủ yếu tới bánh trước. FWD là viết tắt của Front-Wheel Drive, nghĩa là dẫn động cầu trước.",
    },

    {
      id: "science-b01-059",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Hệ dẫn động RWD truyền công suất động cơ chủ yếu tới đâu?",
      answers: [
        "Bánh sau",
        "Bánh trước",
        "Vô lăng",
        "Bánh dự phòng",
      ],
      correctAnswer: "Bánh sau",
      explanation:
        "Đáp án đúng: Bánh sau. RWD là viết tắt của Rear-Wheel Drive, tức hệ dẫn động sử dụng bánh sau làm bánh chủ động.",
    },

    {
      id: "science-b01-060",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "AWD trên ô tô thường chỉ hệ thống nào?",
      answers: [
        "Dẫn động có khả năng truyền lực tới cả bốn bánh",
        "Chỉ dẫn động bánh trước",
        "Chỉ dẫn động bánh sau",
        "Không sử dụng hộp số",
      ],
      correctAnswer:
        "Dẫn động có khả năng truyền lực tới cả bốn bánh",
      explanation:
        "Đáp án đúng: Dẫn động có khả năng truyền lực tới cả bốn bánh. AWD có thể phân phối mô-men xoắn tới nhiều bánh để cải thiện độ bám trong các điều kiện vận hành khác nhau.",
    },

    {
      id: "science-b01-061",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Hệ thống treo trên ô tô có tác dụng chính nào?",
      answers: [
        "Hỗ trợ giữ bánh tiếp xúc với mặt đường và giảm rung xóc",
        "Tạo nhiên liệu",
        "Tạo tia lửa điện",
        "Thay thế vô lăng",
      ],
      correctAnswer:
        "Hỗ trợ giữ bánh tiếp xúc với mặt đường và giảm rung xóc",
      explanation:
        "Đáp án đúng: Hỗ trợ giữ bánh tiếp xúc với mặt đường và giảm rung xóc. Hệ thống treo góp phần cải thiện độ êm, khả năng kiểm soát và độ bám của xe.",
    },

    {
      id: "science-b01-062",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Giảm xóc trên phương tiện có chức năng quan trọng nào?",
      answers: [
        "Hạn chế dao động của hệ thống treo",
        "Tăng dung tích động cơ",
        "Tạo điện cho đèn",
        "Tăng áp suất lốp",
      ],
      correctAnswer: "Hạn chế dao động của hệ thống treo",
      explanation:
        "Đáp án đúng: Hạn chế dao động của hệ thống treo. Bộ giảm chấn tiêu tán năng lượng dao động, giúp xe ổn định nhanh hơn sau khi đi qua chỗ gồ ghề.",
    },

    {
      id: "science-b01-063",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Lò xo trong hệ thống treo có nhiệm vụ cơ bản nào?",
      answers: [
        "Đỡ tải và cho phép bánh xe dao động theo mặt đường",
        "Đốt nhiên liệu",
        "Tạo tia lửa",
        "Điều khiển hộp số",
      ],
      correctAnswer:
        "Đỡ tải và cho phép bánh xe dao động theo mặt đường",
      explanation:
        "Đáp án đúng: Đỡ tải và cho phép bánh xe dao động theo mặt đường. Lò xo hấp thụ và lưu trữ một phần năng lượng khi hệ thống treo bị nén hoặc giãn.",
    },

    {
      id: "science-b01-064",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Trợ lực lái giúp người lái thực hiện việc gì dễ dàng hơn?",
      answers: [
        "Xoay vô lăng",
        "Đạp ga",
        "Mở cửa",
        "Bơm nhiên liệu",
      ],
      correctAnswer: "Xoay vô lăng",
      explanation:
        "Đáp án đúng: Xoay vô lăng. Hệ thống trợ lực thủy lực hoặc điện làm giảm lực người lái phải tác dụng khi điều khiển hướng bánh xe.",
    },

    {
      id: "science-b01-065",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Dây an toàn trên ô tô có mục đích chính nào?",
      answers: [
        "Giữ người ngồi và giảm nguy cơ chấn thương khi va chạm",
        "Tăng tốc độ xe",
        "Khởi động động cơ",
        "Điều khiển phanh",
      ],
      correctAnswer:
        "Giữ người ngồi và giảm nguy cơ chấn thương khi va chạm",
      explanation:
        "Đáp án đúng: Giữ người ngồi và giảm nguy cơ chấn thương khi va chạm. Dây an toàn hạn chế cơ thể tiếp tục lao về phía trước khi phương tiện giảm tốc đột ngột.",
    },

    {
      id: "science-b01-066",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Vùng hấp thụ xung lực trên thân ô tô được thiết kế nhằm mục đích gì?",
      answers: [
        "Biến dạng có kiểm soát để hấp thụ một phần năng lượng va chạm",
        "Làm xe cứng tuyệt đối ở mọi vị trí",
        "Tăng tốc độ tối đa",
        "Chứa thêm nhiên liệu",
      ],
      correctAnswer:
        "Biến dạng có kiểm soát để hấp thụ một phần năng lượng va chạm",
      explanation:
        "Đáp án đúng: Biến dạng có kiểm soát để hấp thụ một phần năng lượng va chạm. Thiết kế này giúp giảm mức độ truyền xung lực tới khoang hành khách.",
    },

    {
      id: "science-b01-067",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tại sao khoảng cách phanh thường tăng đáng kể khi tốc độ xe tăng?",
      answers: [
        "Động năng của xe tăng theo bình phương tốc độ",
        "Trọng lực biến mất",
        "Phanh tự nhỏ lại",
        "Khối lượng xe luôn tăng theo tốc độ",
      ],
      correctAnswer:
        "Động năng của xe tăng theo bình phương tốc độ",
      explanation:
        "Đáp án đúng: Động năng của xe tăng theo bình phương tốc độ. Khi tốc độ tăng, hệ thống phanh phải tiêu tán nhiều năng lượng hơn, vì vậy quãng đường cần để dừng xe có thể tăng mạnh.",
    },

    {
      id: "science-b01-068",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Hiện tượng aquaplaning xảy ra khi nào?",
      answers: [
        "Lốp mất tiếp xúc hiệu quả với mặt đường do lớp nước",
        "Động cơ quá nóng",
        "Xe hết nhiên liệu",
        "Ắc quy bị hết điện",
      ],
      correctAnswer:
        "Lốp mất tiếp xúc hiệu quả với mặt đường do lớp nước",
      explanation:
        "Đáp án đúng: Lốp mất tiếp xúc hiệu quả với mặt đường do lớp nước. Khi nước không được thoát đủ nhanh, lốp có thể trượt trên một lớp nước và mất đáng kể khả năng bám đường.",
    },

    {
      id: "science-b01-069",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Áp suất lốp quá thấp thường gây ra hậu quả nào?",
      answers: [
        "Tăng biến dạng lốp và lực cản lăn",
        "Loại bỏ hoàn toàn ma sát",
        "Làm xe nhẹ hơn",
        "Tăng dung lượng pin",
      ],
      correctAnswer:
        "Tăng biến dạng lốp và lực cản lăn",
      explanation:
        "Đáp án đúng: Tăng biến dạng lốp và lực cản lăn. Lốp non có thể nóng hơn, làm tăng tiêu hao năng lượng và ảnh hưởng tới khả năng điều khiển.",
    },

    {
      id: "science-b01-070",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Gương chiếu hậu trên phương tiện giúp người lái chủ yếu làm gì?",
      answers: [
        "Quan sát khu vực phía sau và xung quanh xe",
        "Đo tốc độ động cơ",
        "Điều khiển phanh",
        "Làm mát động cơ",
      ],
      correctAnswer:
        "Quan sát khu vực phía sau và xung quanh xe",
      explanation:
        "Đáp án đúng: Quan sát khu vực phía sau và xung quanh xe. Gương giúp mở rộng vùng quan sát nhưng vẫn có thể tồn tại các điểm mù.",
    },

    /* ================= XE HYBRID / XE ĐIỆN ================= */

    {
      id: "science-b01-071",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe hybrid thường kết hợp hai hệ thống tạo động lực nào?",
      answers: [
        "Động cơ đốt trong và động cơ điện",
        "Động cơ hơi nước và buồm",
        "Động cơ phản lực và chân vịt",
        "Động cơ tên lửa và turbine gió",
      ],
      correctAnswer:
        "Động cơ đốt trong và động cơ điện",
      explanation:
        "Đáp án đúng: Động cơ đốt trong và động cơ điện. Xe hybrid kết hợp hai nguồn động lực nhằm cải thiện hiệu quả sử dụng năng lượng trong nhiều điều kiện vận hành.",
    },

    {
      id: "science-b01-072",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Xe plug-in hybrid khác nhiều xe hybrid thông thường ở khả năng nào?",
      answers: [
        "Có thể sạc bộ pin từ nguồn điện bên ngoài",
        "Không có động cơ điện",
        "Không có bánh xe",
        "Chỉ sử dụng dầu diesel",
      ],
      correctAnswer:
        "Có thể sạc bộ pin từ nguồn điện bên ngoài",
      explanation:
        "Đáp án đúng: Có thể sạc bộ pin từ nguồn điện bên ngoài. Plug-in hybrid thường có bộ pin lớn hơn và có thể chạy một quãng đường nhất định chỉ bằng điện.",
    },

    {
      id: "science-b01-073",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "BMS trên xe điện có nhiệm vụ liên quan chủ yếu đến bộ phận nào?",
      answers: [
        "Bộ pin",
        "Lốp xe",
        "Kính chắn gió",
        "Hệ thống xả",
      ],
      correctAnswer: "Bộ pin",
      explanation:
        "Đáp án đúng: Bộ pin. BMS là hệ thống quản lý pin, theo dõi các thông số như điện áp, nhiệt độ và trạng thái của các tế bào pin để hỗ trợ vận hành an toàn và hiệu quả.",
    },

    {
      id: "science-b01-074",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Inverter trên nhiều xe điện có chức năng quan trọng nào?",
      answers: [
        "Điều khiển quá trình chuyển đổi điện năng phục vụ động cơ",
        "Chứa dầu bôi trơn",
        "Tạo xăng từ điện",
        "Tăng áp suất lốp",
      ],
      correctAnswer:
        "Điều khiển quá trình chuyển đổi điện năng phục vụ động cơ",
      explanation:
        "Đáp án đúng: Điều khiển quá trình chuyển đổi điện năng phục vụ động cơ. Inverter thường chuyển điện một chiều từ pin thành dạng điện phù hợp cho động cơ xoay chiều và điều khiển công suất cung cấp cho động cơ.",
    },

    {
      id: "science-b01-075",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Vì sao bộ pin xe điện cần hệ thống quản lý nhiệt?",
      answers: [
        "Nhiệt độ ảnh hưởng tới hiệu suất, tuổi thọ và an toàn của pin",
        "Pin chỉ hoạt động ở 0°C",
        "Để biến điện thành xăng",
        "Để tăng kích thước bánh xe",
      ],
      correctAnswer:
        "Nhiệt độ ảnh hưởng tới hiệu suất, tuổi thọ và an toàn của pin",
      explanation:
        "Đáp án đúng: Nhiệt độ ảnh hưởng tới hiệu suất, tuổi thọ và an toàn của pin. Hệ thống quản lý nhiệt giúp bộ pin hoạt động trong khoảng nhiệt độ phù hợp.",
    },

    {
      id: "science-b01-076",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Sạc nhanh DC cho xe điện khác sạc AC thông thường ở điểm cơ bản nào?",
      answers: [
        "Có thể đưa điện một chiều công suất lớn tới hệ thống pin",
        "Không sử dụng điện",
        "Chỉ hoạt động khi xe đang chạy",
        "Dùng xăng để sạc pin",
      ],
      correctAnswer:
        "Có thể đưa điện một chiều công suất lớn tới hệ thống pin",
      explanation:
        "Đáp án đúng: Có thể đưa điện một chiều công suất lớn tới hệ thống pin. Với sạc nhanh DC, quá trình chuyển đổi chính được thực hiện tại trạm sạc thay vì phụ thuộc hoàn toàn vào bộ sạc AC tích hợp trên xe.",
    },

    {
      id: "science-b01-077",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Quãng đường một xe điện đi được sau mỗi lần sạc phụ thuộc vào yếu tố nào?",
      answers: [
        "Dung lượng pin, hiệu suất xe và điều kiện vận hành",
        "Chỉ màu sơn của xe",
        "Chỉ số lượng cửa",
        "Chỉ kích thước màn hình",
      ],
      correctAnswer:
        "Dung lượng pin, hiệu suất xe và điều kiện vận hành",
      explanation:
        "Đáp án đúng: Dung lượng pin, hiệu suất xe và điều kiện vận hành. Tốc độ, nhiệt độ, tải trọng, địa hình và việc sử dụng điều hòa cũng có thể ảnh hưởng tới phạm vi hoạt động.",
    },

    {
      id: "science-b01-078",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tại sao xe điện thường không cần hộp số nhiều cấp phức tạp như nhiều ô tô động cơ đốt trong?",
      answers: [
        "Động cơ điện có thể hoạt động hiệu quả trên dải tốc độ quay rộng",
        "Xe điện không cần truyền lực tới bánh",
        "Động cơ điện chỉ quay ở một tốc độ",
        "Pin tự làm bánh xe quay trực tiếp",
      ],
      correctAnswer:
        "Động cơ điện có thể hoạt động hiệu quả trên dải tốc độ quay rộng",
      explanation:
        "Đáp án đúng: Động cơ điện có thể hoạt động hiệu quả trên dải tốc độ quay rộng. Vì vậy nhiều xe điện chỉ cần một cấp giảm tốc thay vì hộp số nhiều cấp.",
    },

    {
      id: "science-b01-079",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe điện thuần túy khi vận hành bằng pin có ống xả khí thải từ động cơ không?",
      answers: [
        "Không",
        "Luôn có hai ống xả",
        "Chỉ có khi chạy chậm",
        "Chỉ có khi sạc",
      ],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Xe điện thuần túy không đốt xăng hoặc diesel trong động cơ nên không tạo khí thải trực tiếp qua ống xả khi vận hành.",
    },

    {
      id: "science-b01-080",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Pin lithium-ion hoạt động dựa trên sự di chuyển của loại ion nào?",
      answers: [
        "Ion lithium",
        "Ion vàng",
        "Ion helium",
        "Ion neon",
      ],
      correctAnswer: "Ion lithium",
      explanation:
        "Đáp án đúng: Ion lithium. Trong quá trình sạc và xả, ion lithium di chuyển giữa các điện cực qua chất điện phân, còn electron đi qua mạch điện bên ngoài.",
    },

    /* ================= XE TẢI / XE CÔNG TRÌNH ================= */

    {
      id: "science-b01-081",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe tải hạng nặng thường ưu tiên động cơ có đặc tính nào?",
      answers: [
        "Mô-men xoắn lớn để kéo tải",
        "Không tạo mô-men xoắn",
        "Chỉ hoạt động ở tốc độ cực cao",
        "Không cần hệ thống làm mát",
      ],
      correctAnswer: "Mô-men xoắn lớn để kéo tải",
      explanation:
        "Đáp án đúng: Mô-men xoắn lớn để kéo tải. Xe tải cần khả năng tạo lực kéo lớn để khởi hành, leo dốc và vận chuyển khối lượng hàng hóa lớn.",
    },

    {
      id: "science-b01-082",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Phanh khí nén thường được sử dụng trên loại phương tiện nào?",
      answers: [
        "Xe tải và xe buýt hạng nặng",
        "Xe đạp thông thường",
        "Ván trượt",
        "Xuồng chèo tay",
      ],
      correctAnswer:
        "Xe tải và xe buýt hạng nặng",
      explanation:
        "Đáp án đúng: Xe tải và xe buýt hạng nặng. Hệ thống phanh khí nén sử dụng khí nén để điều khiển cơ cấu phanh và phù hợp với nhiều phương tiện thương mại cỡ lớn.",
    },

    {
      id: "science-b01-083",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe ben được thiết kế đặc biệt để làm gì?",
      answers: [
        "Tự nâng thùng để đổ vật liệu",
        "Bay trên không",
        "Lặn dưới biển",
        "Chạy trên đường ray",
      ],
      correctAnswer:
        "Tự nâng thùng để đổ vật liệu",
      explanation:
        "Đáp án đúng: Tự nâng thùng để đổ vật liệu. Xe ben thường sử dụng hệ thống thủy lực để nâng thùng hàng và đổ đất, đá hoặc vật liệu xây dựng.",
    },

    {
      id: "science-b01-084",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Máy xúc thủy lực sử dụng chất lỏng áp suất cao chủ yếu để làm gì?",
      answers: [
        "Điều khiển chuyển động của cần, tay gầu và gầu xúc",
        "Tạo ánh sáng",
        "Làm nhiên liệu hạt nhân",
        "Thay thế hoàn toàn động cơ",
      ],
      correctAnswer:
        "Điều khiển chuyển động của cần, tay gầu và gầu xúc",
      explanation:
        "Đáp án đúng: Điều khiển chuyển động của cần, tay gầu và gầu xúc. Hệ thống thủy lực truyền lực thông qua chất lỏng có áp suất để tạo lực lớn tại các xi-lanh.",
    },

    {
      id: "science-b01-085",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Xe bánh xích có lợi thế nào trên nền đất mềm?",
      answers: [
        "Phân bố trọng lượng trên diện tích tiếp xúc lớn hơn",
        "Không chịu tác dụng của trọng lực",
        "Không cần động cơ",
        "Không tạo ma sát",
      ],
      correctAnswer:
        "Phân bố trọng lượng trên diện tích tiếp xúc lớn hơn",
      explanation:
        "Đáp án đúng: Phân bố trọng lượng trên diện tích tiếp xúc lớn hơn. Bánh xích giúp giảm áp suất trung bình lên nền đất và cải thiện khả năng di chuyển trên địa hình mềm hoặc gồ ghề.",
    },

    /* ================= ĐƯỜNG SẮT ================= */

    {
      id: "science-b01-086",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Đầu máy diesel-điện thường truyền công suất tới bánh xe theo cách nào?",
      answers: [
        "Động cơ diesel chạy máy phát điện rồi động cơ điện kéo bánh",
        "Động cơ diesel thổi trực tiếp vào bánh xe",
        "Sử dụng buồm",
        "Sử dụng động cơ tên lửa",
      ],
      correctAnswer:
        "Động cơ diesel chạy máy phát điện rồi động cơ điện kéo bánh",
      explanation:
        "Đáp án đúng: Động cơ diesel chạy máy phát điện rồi động cơ điện kéo bánh. Cấu hình diesel-điện giúp truyền công suất hiệu quả và tạo lực kéo lớn.",
    },

    {
      id: "science-b01-087",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Pantograph trên nhiều tàu điện dùng để làm gì?",
      answers: [
        "Tiếp xúc với dây điện trên cao để nhận điện",
        "Phanh bánh xe",
        "Điều khiển cửa toa tàu",
        "Đo tốc độ gió",
      ],
      correctAnswer:
        "Tiếp xúc với dây điện trên cao để nhận điện",
      explanation:
        "Đáp án đúng: Tiếp xúc với dây điện trên cao để nhận điện. Pantograph duy trì tiếp xúc điện khi đoàn tàu di chuyển dưới hệ thống dây cấp điện.",
    },

    {
      id: "science-b01-088",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tại sao đoàn tàu rất nặng cần quãng đường phanh dài?",
      answers: [
        "Khối lượng lớn tạo động lượng và động năng lớn",
        "Tàu không có phanh",
        "Đường ray luôn nghiêng xuống",
        "Bánh tàu không quay",
      ],
      correctAnswer:
        "Khối lượng lớn tạo động lượng và động năng lớn",
      explanation:
        "Đáp án đúng: Khối lượng lớn tạo động lượng và động năng lớn. Đồng thời độ bám giữa bánh thép và ray thép có giới hạn, nên đoàn tàu cần khoảng cách đáng kể để giảm tốc an toàn.",
    },

    {
      id: "science-b01-089",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một lý do đường sắt phù hợp để vận chuyển hàng hóa nặng trên quãng đường dài là gì?",
      answers: [
        "Lực cản lăn giữa bánh thép và ray tương đối thấp",
        "Tàu không cần năng lượng",
        "Tàu không chịu lực cản không khí",
        "Khối lượng hàng hóa biến mất khi lên tàu",
      ],
      correctAnswer:
        "Lực cản lăn giữa bánh thép và ray tương đối thấp",
      explanation:
        "Đáp án đúng: Lực cản lăn giữa bánh thép và ray tương đối thấp. Điều này giúp đường sắt có thể vận chuyển lượng hàng lớn với hiệu quả năng lượng tốt.",
    },

    {
      id: "science-b01-090",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Tốc độ kỷ lục thử nghiệm của tàu đệm từ có thể vượt mức nào?",
      answers: [
        "600 km/h",
        "60 km/h",
        "120 km/h",
        "200 km/h",
      ],
      correctAnswer: "600 km/h",
      explanation:
        "Đáp án đúng: 600 km/h. Một số hệ thống tàu đệm từ thử nghiệm đã vượt mốc 600 km/h nhờ giảm đáng kể ma sát tiếp xúc cơ học giữa đoàn tàu và đường dẫn.",
    },

    /* ================= TÀU BIỂN / TÀU NGẦM ================= */

    {
      id: "science-b01-091",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Đơn vị knot thường được dùng để đo đại lượng nào trong hàng hải và hàng không?",
      answers: [
        "Tốc độ",
        "Khối lượng",
        "Nhiệt độ",
        "Công suất",
      ],
      correctAnswer: "Tốc độ",
      explanation:
        "Đáp án đúng: Tốc độ. Một knot tương đương một hải lý mỗi giờ, tức khoảng 1,852 km/h.",
    },

    {
      id: "science-b01-092",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một hải lý có độ dài xấp xỉ bao nhiêu?",
      answers: [
        "1,852 km",
        "1 km",
        "10 km",
        "0,1 km",
      ],
      correctAnswer: "1,852 km",
      explanation:
        "Đáp án đúng: 1,852 km. Hải lý quốc tế được định nghĩa bằng chính xác 1.852 mét và được sử dụng rộng rãi trong hàng hải và hàng không.",
    },

    {
      id: "science-b01-093",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tàu container được thiết kế chủ yếu để vận chuyển hàng hóa dưới dạng nào?",
      answers: [
        "Container tiêu chuẩn hóa",
        "Chỉ chất lỏng",
        "Chỉ hành khách",
        "Chỉ khí nén",
      ],
      correctAnswer:
        "Container tiêu chuẩn hóa",
      explanation:
        "Đáp án đúng: Container tiêu chuẩn hóa. Việc tiêu chuẩn hóa container giúp hàng hóa dễ dàng chuyển giữa tàu biển, xe tải và đường sắt.",
    },

    {
      id: "science-b01-094",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tàu chở dầu được thiết kế chủ yếu để vận chuyển loại hàng nào?",
      answers: [
        "Chất lỏng với khối lượng lớn",
        "Máy bay",
        "Hành khách đường sắt",
        "Container rỗng duy nhất",
      ],
      correctAnswer:
        "Chất lỏng với khối lượng lớn",
      explanation:
        "Đáp án đúng: Chất lỏng với khối lượng lớn. Tàu chở dầu có các khoang chứa lớn chuyên dùng để vận chuyển dầu thô, sản phẩm dầu mỏ hoặc các chất lỏng phù hợp khác.",
    },

    {
      id: "science-b01-095",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Tại sao thân chịu áp lực của tàu ngầm phải có kết cấu rất chắc chắn?",
      answers: [
        "Áp suất nước tăng theo độ sâu",
        "Trọng lực biến mất dưới nước",
        "Nước không tạo áp suất",
        "Để tàu có thể bay",
      ],
      correctAnswer:
        "Áp suất nước tăng theo độ sâu",
      explanation:
        "Đáp án đúng: Áp suất nước tăng theo độ sâu. Khi tàu ngầm lặn sâu, thân chịu áp lực phải chống lại áp suất nước bên ngoài rất lớn.",
    },

    /* ================= HÀNG KHÔNG ================= */

    {
      id: "science-b01-096",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tốc độ hành trình của nhiều máy bay phản lực chở khách hiện đại thường nằm khoảng nào?",
      answers: [
        "800 - 950 km/h",
        "50 - 100 km/h",
        "150 - 200 km/h",
        "3.000 - 4.000 km/h",
      ],
      correctAnswer:
        "800 - 950 km/h",
      explanation:
        "Đáp án đúng: 800 - 950 km/h. Nhiều máy bay phản lực thương mại đường dài bay hành trình ở tốc độ cận âm, thường vào khoảng Mach 0,8 đến Mach 0,9.",
    },

    {
      id: "science-b01-097",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Máy bay chở khách phản lực thường bay hành trình ở độ cao khoảng nào?",
      answers: [
        "Khoảng 9 - 12 km",
        "Khoảng 100 m",
        "Khoảng 500 m",
        "Khoảng 100 km",
      ],
      correctAnswer:
        "Khoảng 9 - 12 km",
      explanation:
        "Đáp án đúng: Khoảng 9 - 12 km. Nhiều chuyến bay thương mại hoạt động ở tầng đối lưu phía trên hoặc gần vùng chuyển tiếp, nơi không khí loãng hơn giúp giảm lực cản.",
    },

    {
      id: "science-b01-098",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Turbofan được sử dụng phổ biến trên loại phương tiện nào?",
      answers: [
        "Máy bay phản lực chở khách",
        "Xe đạp",
        "Tàu ngầm",
        "Xe ben",
      ],
      correctAnswer:
        "Máy bay phản lực chở khách",
      explanation:
        "Đáp án đúng: Máy bay phản lực chở khách. Động cơ turbofan sử dụng một quạt lớn ở phía trước và có hiệu suất tốt ở dải tốc độ cận âm của hàng không thương mại.",
    },

    {
      id: "science-b01-099",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Máy bay Concorde nổi tiếng vì khả năng nào?",
      answers: [
        "Chở hành khách với tốc độ siêu thanh",
        "Bay bằng năng lượng Mặt Trời hoàn toàn",
        "Cất cánh thẳng đứng như trực thăng",
        "Bay vào quỹ đạo Trái Đất",
      ],
      correctAnswer:
        "Chở hành khách với tốc độ siêu thanh",
      explanation:
        "Đáp án đúng: Chở hành khách với tốc độ siêu thanh. Concorde là máy bay vận tải hành khách siêu thanh nổi tiếng, có thể bay hành trình ở tốc độ khoảng Mach 2.",
    },

    {
      id: "science-b01-100",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Sonic boom xuất hiện khi một vật thể bay trong khí quyển ở điều kiện nào?",
      answers: [
        "Bay nhanh hơn tốc độ âm thanh",
        "Bay chậm hơn 10 km/h",
        "Đứng yên trên mặt đất",
        "Tắt động cơ",
      ],
      correctAnswer:
        "Bay nhanh hơn tốc độ âm thanh",
      explanation:
        "Đáp án đúng: Bay nhanh hơn tốc độ âm thanh. Khi vật thể chuyển động siêu thanh, các sóng áp suất tạo thành hệ sóng xung kích; khi chúng truyền qua người quan sát có thể tạo ra tiếng nổ siêu thanh.",
    },
        /* =====================================================
       PHƯƠNG TIỆN - PHẦN 3
       science-b01-101 → science-b01-200
    ===================================================== */

    {
      id: "science-b01-101",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Spoiler trên ô tô hiệu suất cao thường có tác dụng khí động học nào?",
      answers: [
        "Thay đổi dòng khí và có thể tăng lực ép xuống",
        "Tăng dung tích động cơ",
        "Làm mát nhiên liệu",
        "Tăng áp suất lốp",
      ],
      correctAnswer:
        "Thay đổi dòng khí và có thể tăng lực ép xuống",
      explanation:
        "Đáp án đúng: Thay đổi dòng khí và có thể tăng lực ép xuống. Spoiler và các bộ phận khí động học được thiết kế để kiểm soát dòng không khí quanh xe, giúp cải thiện độ ổn định ở tốc độ cao.",
    },

    {
      id: "science-b01-102",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Downforce trên xe đua có tác dụng chính nào?",
      answers: [
        "Ép xe xuống mặt đường để tăng khả năng bám",
        "Làm xe bay lên",
        "Giảm trọng lượng thực của xe",
        "Tăng dung tích bình nhiên liệu",
      ],
      correctAnswer:
        "Ép xe xuống mặt đường để tăng khả năng bám",
      explanation:
        "Đáp án đúng: Ép xe xuống mặt đường để tăng khả năng bám. Lực ép khí động học giúp lốp tạo lực bám lớn hơn, đặc biệt hữu ích khi xe vào cua ở tốc độ cao.",
    },

    {
      id: "science-b01-103",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Bộ khuếch tán khí động học diffuser thường được đặt ở vị trí nào trên ô tô hiệu suất cao?",
      answers: [
        "Phía dưới đuôi xe",
        "Bên trong bình xăng",
        "Trên vô lăng",
        "Bên trong động cơ",
      ],
      correctAnswer: "Phía dưới đuôi xe",
      explanation:
        "Đáp án đúng: Phía dưới đuôi xe. Diffuser giúp kiểm soát quá trình dòng khí dưới gầm xe thoát ra phía sau và có thể góp phần tạo lực ép khí động học.",
    },

    {
      id: "science-b01-104",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Hệ số cản khí động học Cd càng thấp thường cho thấy điều gì?",
      answers: [
        "Hình dạng tạo lực cản khí động học tương đối thấp hơn",
        "Xe luôn có động cơ mạnh hơn",
        "Xe luôn nặng hơn",
        "Lốp luôn lớn hơn",
      ],
      correctAnswer:
        "Hình dạng tạo lực cản khí động học tương đối thấp hơn",
      explanation:
        "Đáp án đúng: Hình dạng tạo lực cản khí động học tương đối thấp hơn. Tuy nhiên lực cản thực tế còn phụ thuộc diện tích cản, mật độ không khí và tốc độ của xe.",
    },

    {
      id: "science-b01-105",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Nếu tốc độ xe tăng gấp đôi, lực cản khí động học trong điều kiện tương tự xấp xỉ tăng bao nhiêu lần?",
      answers: [
        "4 lần",
        "2 lần",
        "8 lần",
        "Không thay đổi",
      ],
      correctAnswer: "4 lần",
      explanation:
        "Đáp án đúng: 4 lần. Trong mô hình khí động học cơ bản, lực cản tỷ lệ gần với bình phương tốc độ, vì vậy tăng tốc độ gấp đôi làm lực cản xấp xỉ tăng bốn lần.",
    },

    {
      id: "science-b01-106",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Công suất cần thiết để thắng lực cản khí động học ở tốc độ cao tăng gần theo đại lượng nào?",
      answers: [
        "Lập phương của tốc độ",
        "Căn bậc hai của tốc độ",
        "Không phụ thuộc tốc độ",
        "Nghịch đảo tốc độ",
      ],
      correctAnswer: "Lập phương của tốc độ",
      explanation:
        "Đáp án đúng: Lập phương của tốc độ. Vì lực cản khí động học gần tỷ lệ với bình phương tốc độ và công suất bằng lực nhân vận tốc, công suất cần để thắng lực cản tăng rất nhanh khi xe chạy nhanh hơn.",
    },

    {
      id: "science-b01-107",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Siêu xe thường sử dụng vật liệu sợi carbon nhằm mục đích chính nào?",
      answers: [
        "Tạo kết cấu nhẹ nhưng có độ cứng cao",
        "Tạo nhiên liệu",
        "Thay thế lốp cao su",
        "Tạo điện cho bugi",
      ],
      correctAnswer:
        "Tạo kết cấu nhẹ nhưng có độ cứng cao",
      explanation:
        "Đáp án đúng: Tạo kết cấu nhẹ nhưng có độ cứng cao. Vật liệu composite sợi carbon có tỷ lệ độ bền và độ cứng trên khối lượng tốt nên được sử dụng rộng rãi trong phương tiện hiệu suất cao.",
    },

    {
      id: "science-b01-108",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Phanh carbon-ceramic trên nhiều xe hiệu suất cao có ưu điểm nổi bật nào?",
      answers: [
        "Chịu nhiệt tốt và khối lượng tương đối thấp",
        "Không bao giờ bị mòn",
        "Không tạo nhiệt khi phanh",
        "Không cần má phanh",
      ],
      correctAnswer:
        "Chịu nhiệt tốt và khối lượng tương đối thấp",
      explanation:
        "Đáp án đúng: Chịu nhiệt tốt và khối lượng tương đối thấp. Đĩa carbon-ceramic có khả năng làm việc ở nhiệt độ cao và giúp giảm một phần khối lượng không được treo.",
    },

    {
      id: "science-b01-109",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Launch control trên ô tô hiệu suất cao hỗ trợ chủ yếu việc gì?",
      answers: [
        "Tối ưu khả năng tăng tốc khi xuất phát",
        "Tự động đỗ xe",
        "Tăng dung tích động cơ",
        "Làm mát cabin",
      ],
      correctAnswer:
        "Tối ưu khả năng tăng tốc khi xuất phát",
      explanation:
        "Đáp án đúng: Tối ưu khả năng tăng tốc khi xuất phát. Hệ thống có thể phối hợp động cơ, hộp số và kiểm soát độ bám để hạn chế trượt bánh và tạo khả năng xuất phát hiệu quả.",
    },

    {
      id: "science-b01-110",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Traction control trên ô tô có chức năng chính nào?",
      answers: [
        "Hạn chế bánh chủ động quay trượt quá mức",
        "Tăng kích thước bánh xe",
        "Tăng dung tích bình xăng",
        "Điều khiển điều hòa",
      ],
      correctAnswer:
        "Hạn chế bánh chủ động quay trượt quá mức",
      explanation:
        "Đáp án đúng: Hạn chế bánh chủ động quay trượt quá mức. Hệ thống kiểm soát lực kéo có thể giảm mô-men động cơ hoặc tác động phanh để hỗ trợ duy trì độ bám.",
    },

    {
      id: "science-b01-111",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "ESC hoặc ESP trên ô tô được thiết kế chủ yếu để hỗ trợ điều gì?",
      answers: [
        "Ổn định hướng chuyển động của xe",
        "Sạc điện thoại",
        "Tăng dung tích động cơ",
        "Điều khiển đèn nội thất",
      ],
      correctAnswer:
        "Ổn định hướng chuyển động của xe",
      explanation:
        "Đáp án đúng: Ổn định hướng chuyển động của xe. Hệ thống cân bằng điện tử có thể tác động phanh từng bánh và điều chỉnh công suất động cơ khi phát hiện xe mất ổn định.",
    },

    {
      id: "science-b01-112",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Lốp slick dùng trong đua xe trên đường khô có đặc điểm nào?",
      answers: [
        "Bề mặt gần như không có rãnh",
        "Có gai rất sâu để đi bùn",
        "Được làm hoàn toàn bằng kim loại",
        "Không sử dụng cao su",
      ],
      correctAnswer:
        "Bề mặt gần như không có rãnh",
      explanation:
        "Đáp án đúng: Bề mặt gần như không có rãnh. Lốp slick tối đa hóa vùng cao su tiếp xúc với mặt đường khô nhưng không phù hợp để thoát nước khi trời mưa.",
    },

    {
      id: "science-b01-113",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Vì sao xe đua phải đổi sang lốp có rãnh phù hợp khi đường có nhiều nước?",
      answers: [
        "Để hỗ trợ thoát nước và giảm nguy cơ mất tiếp xúc với mặt đường",
        "Để tăng dung tích động cơ",
        "Để giảm số bánh xe",
        "Để tạo thêm nhiên liệu",
      ],
      correctAnswer:
        "Để hỗ trợ thoát nước và giảm nguy cơ mất tiếp xúc với mặt đường",
      explanation:
        "Đáp án đúng: Để hỗ trợ thoát nước và giảm nguy cơ mất tiếp xúc với mặt đường. Các rãnh dẫn nước ra khỏi vùng tiếp xúc của lốp, giúp duy trì độ bám tốt hơn trên đường ướt.",
    },

    {
      id: "science-b01-114",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Hộp số ly hợp kép DCT có đặc điểm nổi bật nào?",
      answers: [
        "Sử dụng hai ly hợp để hỗ trợ chuyển số nhanh",
        "Không có bánh răng",
        "Chỉ dùng cho xe đạp",
        "Không truyền mô-men xoắn",
      ],
      correctAnswer:
        "Sử dụng hai ly hợp để hỗ trợ chuyển số nhanh",
      explanation:
        "Đáp án đúng: Sử dụng hai ly hợp để hỗ trợ chuyển số nhanh. Một ly hợp thường phụ trách một nhóm cấp số và ly hợp còn lại phụ trách nhóm cấp số kia, giúp chuẩn bị trước cấp số tiếp theo.",
    },

    {
      id: "science-b01-115",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Hộp số CVT khác hộp số nhiều cấp truyền thống ở đặc điểm nào?",
      answers: [
        "Có thể thay đổi tỷ số truyền liên tục trong một khoảng",
        "Chỉ có đúng một tỷ số truyền cố định",
        "Không truyền lực",
        "Chỉ sử dụng trên tàu biển",
      ],
      correctAnswer:
        "Có thể thay đổi tỷ số truyền liên tục trong một khoảng",
      explanation:
        "Đáp án đúng: Có thể thay đổi tỷ số truyền liên tục trong một khoảng. CVT không nhất thiết sử dụng các cấp số cố định như hộp số bánh răng truyền thống.",
    },

    {
      id: "science-b01-116",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Bộ chuyển đổi mô-men torque converter thường được tìm thấy trên loại hộp số nào?",
      answers: [
        "Nhiều hộp số tự động truyền thống",
        "Xe đạp một tốc độ",
        "Tàu buồm",
        "Máy bay không động cơ",
      ],
      correctAnswer:
        "Nhiều hộp số tự động truyền thống",
      explanation:
        "Đáp án đúng: Nhiều hộp số tự động truyền thống. Torque converter sử dụng chất lỏng để truyền mô-men giữa động cơ và hộp số, đồng thời cho phép xe dừng mà động cơ vẫn hoạt động.",
    },

    {
      id: "science-b01-117",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe SUV thường có đặc điểm nào so với sedan thông thường?",
      answers: [
        "Thân xe và khoảng sáng gầm thường cao hơn",
        "Không có bánh xe",
        "Luôn chỉ có hai chỗ ngồi",
        "Không thể sử dụng động cơ điện",
      ],
      correctAnswer:
        "Thân xe và khoảng sáng gầm thường cao hơn",
      explanation:
        "Đáp án đúng: Thân xe và khoảng sáng gầm thường cao hơn. SUV thường được thiết kế với tư thế ngồi cao, không gian sử dụng lớn và khả năng thích nghi nhiều điều kiện đường sá.",
    },

    {
      id: "science-b01-118",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe bán tải pickup có đặc điểm nhận dạng phổ biến nào?",
      answers: [
        "Có thùng chở hàng mở phía sau cabin",
        "Không có cabin",
        "Chỉ chạy trên đường ray",
        "Không có động cơ",
      ],
      correctAnswer:
        "Có thùng chở hàng mở phía sau cabin",
      explanation:
        "Đáp án đúng: Có thùng chở hàng mở phía sau cabin. Thiết kế này kết hợp khoang hành khách phía trước với khu vực chở hàng riêng phía sau.",
    },

    {
      id: "science-b01-119",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Khóa vi sai trên xe địa hình có thể hữu ích khi nào?",
      answers: [
        "Khi một bánh chủ động bị mất độ bám",
        "Khi bật radio",
        "Khi điều hòa quá lạnh",
        "Khi xe đang đỗ trên mặt đường bằng",
      ],
      correctAnswer:
        "Khi một bánh chủ động bị mất độ bám",
      explanation:
        "Đáp án đúng: Khi một bánh chủ động bị mất độ bám. Khóa vi sai hạn chế sự chênh lệch tốc độ giữa các bánh liên quan, giúp truyền mô-men tới bánh vẫn còn khả năng bám.",
    },

    {
      id: "science-b01-120",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Khoảng sáng gầm lớn mang lại lợi ích nào cho xe địa hình?",
      answers: [
        "Giúp vượt chướng ngại vật mà giảm nguy cơ va gầm",
        "Loại bỏ trọng lực",
        "Làm xe không cần lốp",
        "Làm động cơ không cần nhiên liệu",
      ],
      correctAnswer:
        "Giúp vượt chướng ngại vật mà giảm nguy cơ va gầm",
      explanation:
        "Đáp án đúng: Giúp vượt chướng ngại vật mà giảm nguy cơ va gầm. Khoảng sáng gầm lớn hữu ích khi xe di chuyển qua đá, rãnh hoặc địa hình không bằng phẳng.",
    },

    /* ================= XE CHUYÊN DỤNG ================= */

    {
      id: "science-b01-121",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe cứu hỏa thường mang theo thiết bị chính nào để chữa cháy?",
      answers: [
        "Máy bơm, vòi và nguồn nước hoặc chất chữa cháy",
        "Cánh máy bay",
        "Đường ray",
        "Chân vịt tàu",
      ],
      correctAnswer:
        "Máy bơm, vòi và nguồn nước hoặc chất chữa cháy",
      explanation:
        "Đáp án đúng: Máy bơm, vòi và nguồn nước hoặc chất chữa cháy. Xe cứu hỏa là phương tiện chuyên dụng đưa nhân lực và thiết bị chữa cháy tới hiện trường.",
    },

    {
      id: "science-b01-122",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe cứu thương được thiết kế chủ yếu để làm gì?",
      answers: [
        "Vận chuyển và hỗ trợ chăm sóc người bệnh hoặc người bị thương",
        "Chở container",
        "Kéo toa tàu",
        "Dập cháy rừng bằng cánh quạt",
      ],
      correctAnswer:
        "Vận chuyển và hỗ trợ chăm sóc người bệnh hoặc người bị thương",
      explanation:
        "Đáp án đúng: Vận chuyển và hỗ trợ chăm sóc người bệnh hoặc người bị thương. Khoang sau xe thường được bố trí thiết bị y tế phục vụ cấp cứu và vận chuyển.",
    },

    {
      id: "science-b01-123",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Cần cẩu di động thường sử dụng hệ thống nào để tạo lực nâng lớn?",
      answers: [
        "Hệ thống thủy lực và cơ cấu cáp",
        "Đèn pha",
        "Hệ thống âm thanh",
        "Điều hòa",
      ],
      correctAnswer:
        "Hệ thống thủy lực và cơ cấu cáp",
      explanation:
        "Đáp án đúng: Hệ thống thủy lực và cơ cấu cáp. Các cơ cấu này cho phép cần cẩu nâng và di chuyển tải trọng lớn trong phạm vi thiết kế.",
    },

    {
      id: "science-b01-124",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Chân chống outrigger trên xe cẩu có tác dụng chính nào?",
      answers: [
        "Tăng độ ổn định khi nâng tải",
        "Tăng tốc độ tối đa",
        "Thay thế động cơ",
        "Tạo nhiên liệu",
      ],
      correctAnswer:
        "Tăng độ ổn định khi nâng tải",
      explanation:
        "Đáp án đúng: Tăng độ ổn định khi nâng tải. Các chân chống mở rộng diện tích đỡ của phương tiện và giúp giảm nguy cơ xe bị lật khi cần cẩu làm việc.",
    },

    {
      id: "science-b01-125",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe nâng forklift được sử dụng chủ yếu để làm gì?",
      answers: [
        "Nâng và di chuyển hàng hóa trong khoảng cách ngắn",
        "Bay chở khách",
        "Kéo tàu biển",
        "Lặn dưới nước",
      ],
      correctAnswer:
        "Nâng và di chuyển hàng hóa trong khoảng cách ngắn",
      explanation:
        "Đáp án đúng: Nâng và di chuyển hàng hóa trong khoảng cách ngắn. Xe nâng đặc biệt phổ biến trong nhà kho, nhà máy và trung tâm logistics.",
    },

    {
      id: "science-b01-126",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Đối trọng phía sau xe nâng có vai trò chính nào?",
      answers: [
        "Cân bằng mô-men do tải ở càng nâng phía trước",
        "Tạo điện",
        "Làm nhiên liệu",
        "Điều khiển phanh",
      ],
      correctAnswer:
        "Cân bằng mô-men do tải ở càng nâng phía trước",
      explanation:
        "Đáp án đúng: Cân bằng mô-men do tải ở càng nâng phía trước. Đối trọng giúp xe duy trì ổn định khi nâng hàng trong giới hạn tải trọng thiết kế.",
    },

    {
      id: "science-b01-127",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe ủi bulldozer thường sử dụng bộ phận lớn nào ở phía trước?",
      answers: [
        "Lưỡi ủi",
        "Cánh máy bay",
        "Chân vịt",
        "Cánh buồm",
      ],
      correctAnswer: "Lưỡi ủi",
      explanation:
        "Đáp án đúng: Lưỡi ủi. Lưỡi kim loại lớn phía trước được sử dụng để đẩy đất, đá và vật liệu trong các công trình xây dựng hoặc khai thác.",
    },

    {
      id: "science-b01-128",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Xe lu được sử dụng chủ yếu để làm gì?",
      answers: [
        "Nén chặt đất hoặc lớp vật liệu làm đường",
        "Đào hầm sâu",
        "Chở hành khách hàng không",
        "Kéo tàu biển",
      ],
      correctAnswer:
        "Nén chặt đất hoặc lớp vật liệu làm đường",
      explanation:
        "Đáp án đúng: Nén chặt đất hoặc lớp vật liệu làm đường. Trọng lượng và hệ thống rung của một số xe lu giúp tăng độ chặt của nền hoặc lớp mặt đường.",
    },

    {
      id: "science-b01-129",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Xe trộn bê tông quay thùng trong quá trình vận chuyển chủ yếu để làm gì?",
      answers: [
        "Giữ hỗn hợp bê tông được trộn và hạn chế phân tầng",
        "Tạo điện cho xe",
        "Làm xe tăng tốc",
        "Làm mát lốp",
      ],
      correctAnswer:
        "Giữ hỗn hợp bê tông được trộn và hạn chế phân tầng",
      explanation:
        "Đáp án đúng: Giữ hỗn hợp bê tông được trộn và hạn chế phân tầng. Thùng quay giúp duy trì tính đồng đều của hỗn hợp trong quá trình vận chuyển tới công trường.",
    },

    {
      id: "science-b01-130",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Xe bọc thép thường được thiết kế với đặc điểm nào?",
      answers: [
        "Thân xe có khả năng bảo vệ người và thiết bị tốt hơn phương tiện thông thường",
        "Thân hoàn toàn bằng kính mỏng",
        "Không có hệ thống truyền động",
        "Chỉ hoạt động dưới nước",
      ],
      correctAnswer:
        "Thân xe có khả năng bảo vệ người và thiết bị tốt hơn phương tiện thông thường",
      explanation:
        "Đáp án đúng: Thân xe có khả năng bảo vệ người và thiết bị tốt hơn phương tiện thông thường. Xe bọc thép sử dụng kết cấu và vật liệu bảo vệ phù hợp với nhiệm vụ của phương tiện.",
    },

    /* ================= XE TỰ LÁI / CÔNG NGHỆ ================= */

    {
      id: "science-b01-131",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Camera trên hệ thống hỗ trợ lái ô tô có thể được sử dụng để nhận biết điều gì?",
      answers: [
        "Làn đường, biển báo và các vật thể xung quanh",
        "Thành phần hóa học của lõi Trái Đất",
        "Các thiên hà xa hàng tỷ năm ánh sáng",
        "Nhiệt độ lõi Mặt Trời",
      ],
      correctAnswer:
        "Làn đường, biển báo và các vật thể xung quanh",
      explanation:
        "Đáp án đúng: Làn đường, biển báo và các vật thể xung quanh. Camera kết hợp phần mềm xử lý hình ảnh giúp nhiều hệ thống hỗ trợ người lái nhận biết môi trường giao thông.",
    },

    {
      id: "science-b01-132",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Radar trên ô tô thường hữu ích để đo đại lượng nào của phương tiện phía trước?",
      answers: [
        "Khoảng cách và vận tốc tương đối",
        "Khối lượng chính xác",
        "Dung tích động cơ",
        "Lượng nhiên liệu trong bình",
      ],
      correctAnswer:
        "Khoảng cách và vận tốc tương đối",
      explanation:
        "Đáp án đúng: Khoảng cách và vận tốc tương đối. Radar phát sóng vô tuyến và phân tích tín hiệu phản xạ để phát hiện vật thể và hỗ trợ xác định chuyển động tương đối.",
    },

    {
      id: "science-b01-133",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "LiDAR xác định khoảng cách tới vật thể chủ yếu bằng cách nào?",
      answers: [
        "Phát ánh sáng laser và đo tín hiệu phản xạ",
        "Phát sóng âm duy nhất",
        "Sử dụng la bàn từ",
        "Đo nhiệt độ động cơ",
      ],
      correctAnswer:
        "Phát ánh sáng laser và đo tín hiệu phản xạ",
      explanation:
        "Đáp án đúng: Phát ánh sáng laser và đo tín hiệu phản xạ. LiDAR có thể tạo dữ liệu khoảng cách với độ phân giải cao để xây dựng mô hình không gian xung quanh phương tiện.",
    },

    {
      id: "science-b01-134",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Adaptive Cruise Control khác cruise control cơ bản ở khả năng nào?",
      answers: [
        "Có thể điều chỉnh tốc độ để duy trì khoảng cách với xe phía trước",
        "Biến ô tô thành máy bay",
        "Thay đổi kích thước động cơ",
        "Tự thay lốp",
      ],
      correctAnswer:
        "Có thể điều chỉnh tốc độ để duy trì khoảng cách với xe phía trước",
      explanation:
        "Đáp án đúng: Có thể điều chỉnh tốc độ để duy trì khoảng cách với xe phía trước. Hệ thống sử dụng cảm biến để theo dõi giao thông phía trước và điều chỉnh tốc độ trong giới hạn hoạt động.",
    },

    {
      id: "science-b01-135",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Hệ thống cảnh báo điểm mù trên ô tô hỗ trợ người lái chủ yếu khi nào?",
      answers: [
        "Khi có phương tiện nằm trong vùng khó quan sát bên cạnh xe",
        "Khi động cơ hết dầu",
        "Khi xe cần thay màu sơn",
        "Khi radio mất tín hiệu",
      ],
      correctAnswer:
        "Khi có phương tiện nằm trong vùng khó quan sát bên cạnh xe",
      explanation:
        "Đáp án đúng: Khi có phương tiện nằm trong vùng khó quan sát bên cạnh xe. Các cảm biến có thể phát hiện phương tiện ở vùng điểm mù và cảnh báo người lái.",
    },

    {
      id: "science-b01-136",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Phanh khẩn cấp tự động AEB có thể làm gì khi phát hiện nguy cơ va chạm?",
      answers: [
        "Tự động tác động phanh trong những điều kiện nhất định",
        "Tự động tăng tốc tối đa",
        "Tắt toàn bộ đèn xe",
        "Tháo dây an toàn",
      ],
      correctAnswer:
        "Tự động tác động phanh trong những điều kiện nhất định",
      explanation:
        "Đáp án đúng: Tự động tác động phanh trong những điều kiện nhất định. AEB được thiết kế để giảm nguy cơ hoặc mức độ nghiêm trọng của một số tình huống va chạm.",
    },

    {
      id: "science-b01-137",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "GPS trên ô tô được sử dụng phổ biến cho mục đích nào?",
      answers: [
        "Xác định vị trí và hỗ trợ dẫn đường",
        "Tạo nhiên liệu",
        "Làm mát động cơ",
        "Tăng áp suất lốp",
      ],
      correctAnswer:
        "Xác định vị trí và hỗ trợ dẫn đường",
      explanation:
        "Đáp án đúng: Xác định vị trí và hỗ trợ dẫn đường. Thiết bị nhận tín hiệu từ các vệ tinh định vị để tính toán vị trí của phương tiện.",
    },

    {
      id: "science-b01-138",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Cảm biến siêu âm trên ô tô thường được sử dụng trong chức năng nào?",
      answers: [
        "Hỗ trợ phát hiện vật cản khi đỗ xe",
        "Đo khoảng cách tới Mặt Trăng",
        "Tạo điện cho động cơ",
        "Điều khiển turbo",
      ],
      correctAnswer:
        "Hỗ trợ phát hiện vật cản khi đỗ xe",
      explanation:
        "Đáp án đúng: Hỗ trợ phát hiện vật cản khi đỗ xe. Cảm biến phát sóng siêu âm và đo tín hiệu phản xạ để ước tính khoảng cách tới vật thể gần xe.",
    },

    {
      id: "science-b01-139",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "ADAS là tên gọi chung của nhóm công nghệ nào?",
      answers: [
        "Các hệ thống hỗ trợ người lái tiên tiến",
        "Hệ thống sản xuất nhiên liệu",
        "Động cơ phản lực",
        "Hệ thống đường sắt",
      ],
      correctAnswer:
        "Các hệ thống hỗ trợ người lái tiên tiến",
      explanation:
        "Đáp án đúng: Các hệ thống hỗ trợ người lái tiên tiến. ADAS có thể bao gồm kiểm soát hành trình thích ứng, hỗ trợ giữ làn, cảnh báo va chạm và nhiều chức năng khác.",
    },

    {
      id: "science-b01-140",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một phương tiện tự động hóa cao cần đặc biệt dựa vào yếu tố nào?",
      answers: [
        "Cảm biến, máy tính và phần mềm điều khiển",
        "Chỉ màu sơn",
        "Chỉ kích thước bánh xe",
        "Chỉ số lượng ghế",
      ],
      correctAnswer:
        "Cảm biến, máy tính và phần mềm điều khiển",
      explanation:
        "Đáp án đúng: Cảm biến, máy tính và phần mềm điều khiển. Phương tiện cần nhận biết môi trường, xử lý dữ liệu và đưa ra lệnh điều khiển phù hợp.",
    },

    /* ================= TÀU HỎA ================= */

    {
      id: "science-b01-141",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Đầu máy hơi nước tạo chuyển động nhờ nguồn năng lượng nào?",
      answers: [
        "Hơi nước áp suất cao",
        "Ánh sáng Mặt Trời trực tiếp",
        "Pin lithium-ion duy nhất",
        "Sóng âm",
      ],
      correctAnswer:
        "Hơi nước áp suất cao",
      explanation:
        "Đáp án đúng: Hơi nước áp suất cao. Nhiệt đun nước tạo hơi, hơi nước giãn nở và thực hiện công lên piston hoặc cơ cấu phù hợp để tạo chuyển động.",
    },

    {
      id: "science-b01-142",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Trong đầu máy hơi nước cổ điển, than thường được sử dụng để làm gì?",
      answers: [
        "Đốt tạo nhiệt để đun nước",
        "Bôi trơn bánh xe",
        "Tạo đường ray",
        "Làm phanh",
      ],
      correctAnswer:
        "Đốt tạo nhiệt để đun nước",
      explanation:
        "Đáp án đúng: Đốt tạo nhiệt để đun nước. Năng lượng hóa học của than được chuyển thành nhiệt, sau đó thành năng lượng của hơi nước và cuối cùng thành cơ năng.",
    },

    {
      id: "science-b01-143",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Khoảng cách giữa hai thanh ray được gọi là gì?",
      answers: [
        "Khổ đường ray",
        "Sải cánh",
        "Chiều dài cơ sở",
        "Mớn nước",
      ],
      correctAnswer: "Khổ đường ray",
      explanation:
        "Đáp án đúng: Khổ đường ray. Khổ đường ray là khoảng cách quy định giữa hai thanh ray và có nhiều tiêu chuẩn khác nhau trên thế giới.",
    },

    {
      id: "science-b01-144",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Khổ đường sắt tiêu chuẩn được sử dụng rộng rãi trên thế giới có giá trị bao nhiêu?",
      answers: [
        "1.435 mm",
        "435 mm",
        "2.435 mm",
        "3.435 mm",
      ],
      correctAnswer: "1.435 mm",
      explanation:
        "Đáp án đúng: 1.435 mm. Đây là khổ đường sắt tiêu chuẩn quốc tế được sử dụng trên phần lớn mạng lưới đường sắt của nhiều quốc gia.",
    },

    {
      id: "science-b01-145",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tàu cao tốc Shinkansen gắn liền với quốc gia nào?",
      answers: [
        "Nhật Bản",
        "Brazil",
        "Ai Cập",
        "Canada",
      ],
      correctAnswer: "Nhật Bản",
      explanation:
        "Đáp án đúng: Nhật Bản. Shinkansen là mạng lưới đường sắt cao tốc nổi tiếng của Nhật Bản, bắt đầu khai thác thương mại từ năm 1964.",
    },

    {
      id: "science-b01-146",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "TGV là hệ thống tàu cao tốc nổi tiếng có nguồn gốc từ quốc gia nào?",
      answers: [
        "Pháp",
        "Ấn Độ",
        "Mexico",
        "Australia",
      ],
      correctAnswer: "Pháp",
      explanation:
        "Đáp án đúng: Pháp. TGV là hệ thống đường sắt cao tốc của Pháp và trở thành một trong những biểu tượng của công nghệ đường sắt cao tốc châu Âu.",
    },

    {
      id: "science-b01-147",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tàu cao tốc thường sử dụng điện thay vì động cơ hơi nước vì lợi thế nào?",
      answers: [
        "Động cơ điện phù hợp với công suất lớn và điều khiển hiệu quả",
        "Điện không có năng lượng",
        "Tàu điện không cần động cơ",
        "Điện loại bỏ hoàn toàn lực cản",
      ],
      correctAnswer:
        "Động cơ điện phù hợp với công suất lớn và điều khiển hiệu quả",
      explanation:
        "Đáp án đúng: Động cơ điện phù hợp với công suất lớn và điều khiển hiệu quả. Hệ truyền động điện có khả năng tạo lực kéo tốt và phù hợp với hoạt động đường sắt tốc độ cao.",
    },

    {
      id: "science-b01-148",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Tại sao áp suất không khí thay đổi mạnh khi tàu cao tốc đi vào đường hầm?",
      answers: [
        "Đoàn tàu nén khối không khí phía trước trong không gian hạn chế",
        "Trọng lực trong đường hầm biến mất",
        "Đường ray tạo chân không tuyệt đối",
        "Động cơ ngừng hoạt động",
      ],
      correctAnswer:
        "Đoàn tàu nén khối không khí phía trước trong không gian hạn chế",
      explanation:
        "Đáp án đúng: Đoàn tàu nén khối không khí phía trước trong không gian hạn chế. Hiệu ứng áp suất này là một lý do tàu cao tốc cần thiết kế mũi khí động học đặc biệt.",
    },

    {
      id: "science-b01-149",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Ray đường sắt hiện đại thường được chế tạo chủ yếu từ vật liệu nào?",
      answers: [
        "Thép",
        "Gỗ",
        "Cao su",
        "Thủy tinh",
      ],
      correctAnswer: "Thép",
      explanation:
        "Đáp án đúng: Thép. Ray phải chịu tải trọng lớn, lực tiếp xúc lặp lại và mài mòn nên thường được chế tạo từ các loại thép chuyên dụng.",
    },

    {
      id: "science-b01-150",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tại sao bánh tàu hỏa thường được làm bằng thép?",
      answers: [
        "Có khả năng chịu tải lớn và làm việc tốt với ray thép",
        "Để tàu nổi trên nước",
        "Để bánh không cần quay",
        "Để hấp thụ ánh sáng",
      ],
      correctAnswer:
        "Có khả năng chịu tải lớn và làm việc tốt với ray thép",
      explanation:
        "Đáp án đúng: Có khả năng chịu tải lớn và làm việc tốt với ray thép. Cặp bánh thép - ray thép cho phép chịu tải lớn với lực cản lăn tương đối thấp.",
    },

    /* ================= TÀU BIỂN ================= */

    {
      id: "science-b01-151",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Phần thân tàu nằm dưới mặt nước được gọi chung là gì?",
      answers: [
        "Phần chìm của thân tàu",
        "Sải cánh",
        "Càng đáp",
        "Trục lái ô tô",
      ],
      correctAnswer:
        "Phần chìm của thân tàu",
      explanation:
        "Đáp án đúng: Phần chìm của thân tàu. Hình dạng phần thân tiếp xúc với nước ảnh hưởng lớn tới lực cản thủy động và khả năng ổn định của tàu.",
    },

    {
      id: "science-b01-152",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Mớn nước của tàu biểu thị điều gì?",
      answers: [
        "Độ sâu từ mặt nước tới phần thấp nhất thích hợp của thân tàu",
        "Chiều cao cột buồm",
        "Tốc độ tối đa",
        "Công suất động cơ",
      ],
      correctAnswer:
        "Độ sâu từ mặt nước tới phần thấp nhất thích hợp của thân tàu",
      explanation:
        "Đáp án đúng: Độ sâu từ mặt nước tới phần thấp nhất thích hợp của thân tàu. Mớn nước là thông số quan trọng để xác định tàu có thể hoạt động an toàn tại vùng nước có độ sâu nhất định hay không.",
    },

    {
      id: "science-b01-153",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tại sao một con tàu bằng thép rất nặng vẫn có thể nổi?",
      answers: [
        "Hình dạng rỗng làm mật độ trung bình của toàn tàu đủ thấp để lực nổi cân bằng trọng lượng",
        "Thép không chịu trọng lực",
        "Nước không tác dụng lên thép",
        "Động cơ luôn đẩy tàu lên trên",
      ],
      correctAnswer:
        "Hình dạng rỗng làm mật độ trung bình của toàn tàu đủ thấp để lực nổi cân bằng trọng lượng",
      explanation:
        "Đáp án đúng: Hình dạng rỗng làm mật độ trung bình của toàn tàu đủ thấp để lực nổi cân bằng trọng lượng. Tàu chiếm chỗ một lượng nước đủ lớn để tạo lực đẩy Archimedes cân bằng trọng lượng.",
    },

    {
      id: "science-b01-154",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Ballast trên tàu biển được sử dụng chủ yếu để làm gì?",
      answers: [
        "Điều chỉnh độ ổn định và trạng thái tải của tàu",
        "Tạo ánh sáng",
        "Thay thế động cơ",
        "Tạo sóng vô tuyến",
      ],
      correctAnswer:
        "Điều chỉnh độ ổn định và trạng thái tải của tàu",
      explanation:
        "Đáp án đúng: Điều chỉnh độ ổn định và trạng thái tải của tàu. Nước ballast có thể được đưa vào hoặc xả khỏi các két để điều chỉnh mớn nước, độ nghiêng và ổn định của tàu.",
    },

    {
      id: "science-b01-155",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Tàu phá băng được thiết kế đặc biệt để hoạt động ở đâu?",
      answers: [
        "Vùng biển có băng",
        "Sa mạc",
        "Đường cao tốc",
        "Đường ray",
      ],
      correctAnswer: "Vùng biển có băng",
      explanation:
        "Đáp án đúng: Vùng biển có băng. Tàu phá băng có thân được gia cường và hình dạng phù hợp để phá hoặc vượt qua lớp băng trên mặt nước.",
    },

    {
      id: "science-b01-156",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tàu cánh ngầm hydrofoil giảm lực cản nước bằng cách nào?",
      answers: [
        "Dùng các cánh dưới nước nâng phần lớn thân tàu lên khi đạt tốc độ",
        "Loại bỏ trọng lực",
        "Biến nước thành khí",
        "Chạy trên đường ray dưới biển",
      ],
      correctAnswer:
        "Dùng các cánh dưới nước nâng phần lớn thân tàu lên khi đạt tốc độ",
      explanation:
        "Đáp án đúng: Dùng các cánh dưới nước nâng phần lớn thân tàu lên khi đạt tốc độ. Khi thân tàu được nâng cao hơn khỏi mặt nước, diện tích tiếp xúc với nước giảm và lực cản có thể giảm đáng kể.",
    },

    {
      id: "science-b01-157",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Catamaran là loại tàu có đặc điểm nào?",
      answers: [
        "Hai thân chính song song",
        "Không có thân tàu",
        "Chỉ có một bánh xe",
        "Chạy trên đường ray",
      ],
      correctAnswer:
        "Hai thân chính song song",
      explanation:
        "Đáp án đúng: Hai thân chính song song. Thiết kế hai thân có thể mang lại độ ổn định và không gian boong lớn trong nhiều loại tàu.",
    },

    {
      id: "science-b01-158",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Tàu buồm sử dụng nguồn năng lượng tự nhiên nào để tạo chuyển động?",
      answers: [
        "Gió",
        "Phóng xạ",
        "Địa nhiệt",
        "Sóng gamma",
      ],
      correctAnswer: "Gió",
      explanation:
        "Đáp án đúng: Gió. Buồm tương tác với dòng không khí để tạo lực khí động học giúp tàu chuyển động trên mặt nước.",
    },

    {
      id: "science-b01-159",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Mỏ neo của tàu có chức năng chính nào?",
      answers: [
        "Giúp giữ tàu tại một khu vực",
        "Tạo lực đẩy chính",
        "Tạo điện cho tàu",
        "Điều khiển chân vịt",
      ],
      correctAnswer:
        "Giúp giữ tàu tại một khu vực",
      explanation:
        "Đáp án đúng: Giúp giữ tàu tại một khu vực. Mỏ neo cùng dây hoặc xích neo truyền lực xuống đáy biển để hạn chế tàu bị trôi do gió và dòng nước.",
    },

    {
      id: "science-b01-160",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Chân vịt có bước biến đổi cho phép tàu làm gì?",
      answers: [
        "Điều chỉnh góc của các cánh chân vịt để thay đổi lực đẩy",
        "Thay đổi chiều dài thân tàu",
        "Biến nước thành nhiên liệu",
        "Loại bỏ bánh lái trong mọi trường hợp",
      ],
      correctAnswer:
        "Điều chỉnh góc của các cánh chân vịt để thay đổi lực đẩy",
      explanation:
        "Đáp án đúng: Điều chỉnh góc của các cánh chân vịt để thay đổi lực đẩy. Cơ cấu này cho phép tối ưu lực đẩy trong nhiều điều kiện vận hành và có thể hỗ trợ đảo chiều lực đẩy.",
    },

    /* ================= TÀU NGẦM ================= */

    {
      id: "science-b01-161",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Tàu ngầm muốn lặn xuống thường làm gì với két dằn chính?",
      answers: [
        "Cho nước vào két dằn",
        "Bơm toàn bộ nước ra",
        "Tháo chân vịt",
        "Mở cửa thân tàu",
      ],
      correctAnswer:
        "Cho nước vào két dằn",
      explanation:
        "Đáp án đúng: Cho nước vào két dằn. Việc đưa nước vào làm tăng khối lượng của tàu so với lực nổi, hỗ trợ tàu bắt đầu quá trình lặn.",
    },

    {
      id: "science-b01-162",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Để nổi lên, tàu ngầm thường làm gì với nước trong két dằn chính?",
      answers: [
        "Dùng khí nén đẩy nước ra ngoài",
        "Cho thêm nước vào",
        "Tắt toàn bộ thiết bị",
        "Tháo bánh lái",
      ],
      correctAnswer:
        "Dùng khí nén đẩy nước ra ngoài",
      explanation:
        "Đáp án đúng: Dùng khí nén đẩy nước ra ngoài. Khi nước ballast được thay bằng không khí, khối lượng trung bình của tàu giảm và lực nổi có thể đưa tàu lên.",
    },

    {
      id: "science-b01-163",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tàu ngầm hạt nhân sử dụng lò phản ứng chủ yếu để làm gì?",
      answers: [
        "Cung cấp năng lượng cho hệ thống đẩy và điện trên tàu",
        "Tạo oxy trực tiếp từ uranium",
        "Làm thân tàu nhẹ hơn",
        "Loại bỏ áp suất nước",
      ],
      correctAnswer:
        "Cung cấp năng lượng cho hệ thống đẩy và điện trên tàu",
      explanation:
        "Đáp án đúng: Cung cấp năng lượng cho hệ thống đẩy và điện trên tàu. Nhiệt từ phản ứng phân hạch được sử dụng trong hệ thống năng lượng để tạo công suất cho tàu.",
    },

    {
      id: "science-b01-164",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một lợi thế lớn của động lực hạt nhân đối với tàu ngầm là gì?",
      answers: [
        "Có thể hoạt động dưới nước trong thời gian rất dài mà không cần lấy oxy để đốt nhiên liệu",
        "Không cần thủy thủ",
        "Không chịu áp suất nước",
        "Có thể di chuyển nhanh hơn ánh sáng",
      ],
      correctAnswer:
        "Có thể hoạt động dưới nước trong thời gian rất dài mà không cần lấy oxy để đốt nhiên liệu",
      explanation:
        "Đáp án đúng: Có thể hoạt động dưới nước trong thời gian rất dài mà không cần lấy oxy để đốt nhiên liệu. Thời gian hoạt động thực tế vẫn bị giới hạn bởi các yếu tố như nhu yếu phẩm, bảo trì và con người.",
    },

    {
      id: "science-b01-165",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Kính tiềm vọng truyền thống trên tàu ngầm được sử dụng để làm gì?",
      answers: [
        "Quan sát phía trên mặt nước khi tàu ở gần mặt biển",
        "Đo nhiệt độ lõi Trái Đất",
        "Tạo lực đẩy",
        "Bơm nước khỏi két dằn",
      ],
      correctAnswer:
        "Quan sát phía trên mặt nước khi tàu ở gần mặt biển",
      explanation:
        "Đáp án đúng: Quan sát phía trên mặt nước khi tàu ở gần mặt biển. Các tàu hiện đại cũng có thể sử dụng cột quang điện tử thay cho kính tiềm vọng quang học truyền thống.",
    },

    {
      id: "science-b01-166",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Sonar chủ động hoạt động theo nguyên lý cơ bản nào?",
      answers: [
        "Phát âm thanh rồi phân tích tiếng vọng trở lại",
        "Chỉ thu ánh sáng Mặt Trời",
        "Phát tia X xuyên đại dương",
        "Đo từ trường Mặt Trăng",
      ],
      correctAnswer:
        "Phát âm thanh rồi phân tích tiếng vọng trở lại",
      explanation:
        "Đáp án đúng: Phát âm thanh rồi phân tích tiếng vọng trở lại. Thời gian và đặc tính của tín hiệu phản xạ có thể cung cấp thông tin về khoảng cách và vật thể dưới nước.",
    },

    {
      id: "science-b01-167",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Sonar thụ động khác sonar chủ động ở điểm cơ bản nào?",
      answers: [
        "Chủ yếu lắng nghe âm thanh mà không cần phát xung sonar",
        "Chỉ hoạt động ngoài không gian",
        "Sử dụng tia gamma",
        "Không sử dụng âm thanh",
      ],
      correctAnswer:
        "Chủ yếu lắng nghe âm thanh mà không cần phát xung sonar",
      explanation:
        "Đáp án đúng: Chủ yếu lắng nghe âm thanh mà không cần phát xung sonar. Sonar thụ động sử dụng các hydrophone để thu âm thanh có sẵn trong môi trường nước.",
    },

    {
      id: "science-b01-168",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Tại sao thân chịu áp lực của nhiều tàu ngầm có tiết diện gần hình tròn?",
      answers: [
        "Hình dạng này phân bố áp lực bên ngoài tương đối đều và hiệu quả",
        "Để tàu có thể chạy trên đường ray",
        "Để tạo cánh nâng như máy bay",
        "Để chứa nhiều bánh xe",
      ],
      correctAnswer:
        "Hình dạng này phân bố áp lực bên ngoài tương đối đều và hiệu quả",
      explanation:
        "Đáp án đúng: Hình dạng này phân bố áp lực bên ngoài tương đối đều và hiệu quả. Kết cấu gần hình trụ với tiết diện tròn phù hợp để chịu áp suất nước lớn từ nhiều hướng.",
    },

    {
      id: "science-b01-169",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Cánh điều khiển trên tàu ngầm hỗ trợ chủ yếu việc gì?",
      answers: [
        "Điều khiển độ sâu và tư thế của tàu khi di chuyển",
        "Tạo điện hạt nhân",
        "Thay thế két dằn hoàn toàn",
        "Tạo không khí trong tàu",
      ],
      correctAnswer:
        "Điều khiển độ sâu và tư thế của tàu khi di chuyển",
      explanation:
        "Đáp án đúng: Điều khiển độ sâu và tư thế của tàu khi di chuyển. Các bề mặt thủy động học tạo lực khi nước chảy qua, tương tự vai trò của một số bề mặt điều khiển trên máy bay.",
    },

    {
      id: "science-b01-170",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Hiện tượng cavitation quanh chân vịt xảy ra khi nào?",
      answers: [
        "Áp suất cục bộ giảm đủ thấp để hình thành các bọt hơi trong nước",
        "Nước đóng băng hoàn toàn",
        "Chân vịt ngừng quay",
        "Tàu ra khỏi khí quyển",
      ],
      correctAnswer:
        "Áp suất cục bộ giảm đủ thấp để hình thành các bọt hơi trong nước",
      explanation:
        "Đáp án đúng: Áp suất cục bộ giảm đủ thấp để hình thành các bọt hơi trong nước. Khi các bọt này sụp đổ, chúng có thể gây tiếng ồn, rung và làm xói mòn bề mặt chân vịt.",
    },

    /* ================= TRỰC THĂNG ================= */

    {
      id: "science-b01-171",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Trực thăng có lợi thế nổi bật nào so với máy bay cánh cố định thông thường?",
      answers: [
        "Có thể cất và hạ cánh thẳng đứng",
        "Luôn bay nhanh hơn máy bay phản lực",
        "Không cần động cơ",
        "Không chịu trọng lực",
      ],
      correctAnswer:
        "Có thể cất và hạ cánh thẳng đứng",
      explanation:
        "Đáp án đúng: Có thể cất và hạ cánh thẳng đứng. Rotor chính cho phép trực thăng tạo lực nâng mà không cần chạy dài trên đường băng.",
    },

    {
      id: "science-b01-172",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Collective control trên trực thăng thay đổi điều gì?",
      answers: [
        "Góc bước của các lá rotor chính cùng lúc",
        "Chiều dài thân trực thăng",
        "Số lượng động cơ",
        "Áp suất lốp",
      ],
      correctAnswer:
        "Góc bước của các lá rotor chính cùng lúc",
      explanation:
        "Đáp án đúng: Góc bước của các lá rotor chính cùng lúc. Collective thay đổi lực nâng tổng thể của rotor, giúp trực thăng tăng hoặc giảm lực nâng.",
    },

    {
      id: "science-b01-173",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Cyclic control trên trực thăng chủ yếu giúp điều khiển điều gì?",
      answers: [
        "Hướng nghiêng của đĩa rotor và hướng chuyển động",
        "Dung tích bình nhiên liệu",
        "Màu đèn tín hiệu",
        "Áp suất cabin",
      ],
      correctAnswer:
        "Hướng nghiêng của đĩa rotor và hướng chuyển động",
      explanation:
        "Đáp án đúng: Hướng nghiêng của đĩa rotor và hướng chuyển động. Cyclic thay đổi góc bước của các lá rotor theo vị trí trong vòng quay, làm đĩa rotor nghiêng theo hướng mong muốn.",
    },

    {
      id: "science-b01-174",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Trực thăng đồng trục coaxial có đặc điểm nào?",
      answers: [
        "Hai rotor chính quay ngược chiều trên cùng một trục",
        "Không có rotor",
        "Chỉ có cánh cố định",
        "Sử dụng đường ray",
      ],
      correctAnswer:
        "Hai rotor chính quay ngược chiều trên cùng một trục",
      explanation:
        "Đáp án đúng: Hai rotor chính quay ngược chiều trên cùng một trục. Mô-men phản lực của hai rotor có thể triệt tiêu phần lớn lẫn nhau nên thiết kế này không nhất thiết cần rotor đuôi truyền thống.",
    },

    {
      id: "science-b01-175",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Trực thăng tandem rotor có đặc điểm nào?",
      answers: [
        "Có hai rotor chính bố trí trước và sau",
        "Không có rotor chính",
        "Chỉ sử dụng động cơ piston",
        "Có cánh giống tàu buồm",
      ],
      correctAnswer:
        "Có hai rotor chính bố trí trước và sau",
      explanation:
        "Đáp án đúng: Có hai rotor chính bố trí trước và sau. Hai rotor quay theo cách phù hợp để cân bằng mô-men và có thể tạo khả năng nâng tải lớn.",
    },

    {
      id: "science-b01-176",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Autorotation giúp trực thăng làm gì trong một số tình huống mất công suất động cơ?",
      answers: [
        "Dùng dòng không khí qua rotor để duy trì rotor quay và hỗ trợ hạ cánh",
        "Bay lên vũ trụ",
        "Tạo nhiên liệu mới",
        "Tăng tốc vượt âm",
      ],
      correctAnswer:
        "Dùng dòng không khí qua rotor để duy trì rotor quay và hỗ trợ hạ cánh",
      explanation:
        "Đáp án đúng: Dùng dòng không khí qua rotor để duy trì rotor quay và hỗ trợ hạ cánh. Trong autorotation, dòng khí đi qua rotor có thể duy trì chuyển động quay ngay cả khi động cơ không cung cấp công suất.",
    },

    {
      id: "science-b01-177",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Động cơ turboshaft được sử dụng phổ biến trên phương tiện nào?",
      answers: [
        "Trực thăng",
        "Xe đạp",
        "Tàu buồm",
        "Xe kéo tay",
      ],
      correctAnswer: "Trực thăng",
      explanation:
        "Đáp án đúng: Trực thăng. Turboshaft là một dạng động cơ turbine khí được thiết kế chủ yếu để cung cấp công suất quay cho trục thay vì tạo lực đẩy phản lực trực tiếp.",
    },

    {
      id: "science-b01-178",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Rotor đuôi trực thăng truyền thống còn giúp phi công điều khiển chuyển động nào?",
      answers: [
        "Yaw",
        "Chỉ roll",
        "Chỉ pitch",
        "Không điều khiển chuyển động nào",
      ],
      correctAnswer: "Yaw",
      explanation:
        "Đáp án đúng: Yaw. Thay đổi lực đẩy của rotor đuôi làm mũi trực thăng quay sang trái hoặc phải quanh trục thẳng đứng.",
    },

    {
      id: "science-b01-179",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Helipad là khu vực dành chủ yếu cho phương tiện nào?",
      answers: [
        "Trực thăng",
        "Tàu hỏa",
        "Tàu ngầm",
        "Xe tải",
      ],
      correctAnswer: "Trực thăng",
      explanation:
        "Đáp án đúng: Trực thăng. Helipad là khu vực được thiết kế hoặc đánh dấu để trực thăng cất cánh và hạ cánh.",
    },

    {
      id: "science-b01-180",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "V-22 Osprey thuộc kiểu phương tiện hàng không đặc biệt nào?",
      answers: [
        "Máy bay tiltrotor",
        "Khinh khí cầu",
        "Tàu lượn",
        "Máy bay không cánh",
      ],
      correctAnswer:
        "Máy bay tiltrotor",
      explanation:
        "Đáp án đúng: Máy bay tiltrotor. Thiết kế tiltrotor có thể xoay cụm rotor để kết hợp khả năng cất hạ cánh thẳng đứng với khả năng bay tiến giống máy bay cánh cố định.",
    },

    /* ================= MÁY BAY ================= */

    {
      id: "science-b01-181",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Máy bay cánh cố định cần chuyển động tương đối với không khí để tạo chủ yếu lực nào?",
      answers: [
        "Lực nâng",
        "Lực hạt nhân",
        "Lực nổi Archimedes trong nước",
        "Lực từ của Trái Đất",
      ],
      correctAnswer: "Lực nâng",
      explanation:
        "Đáp án đúng: Lực nâng. Khi không khí chuyển động tương đối qua cánh, hình dạng và góc của cánh tạo ra lực khí động học có thành phần hướng lên.",
    },

    {
      id: "science-b01-182",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Góc tấn angle of attack của cánh máy bay là góc giữa dây cung cánh và đại lượng nào?",
      answers: [
        "Dòng không khí tương đối",
        "Mặt đất trong mọi trường hợp",
        "Trục bánh xe",
        "Đường xích đạo",
      ],
      correctAnswer:
        "Dòng không khí tương đối",
      explanation:
        "Đáp án đúng: Dòng không khí tương đối. Góc tấn ảnh hưởng mạnh tới lực nâng và lực cản của cánh.",
    },

    {
      id: "science-b01-183",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Stall khí động học xảy ra chủ yếu khi nào?",
      answers: [
        "Góc tấn vượt quá giá trị tới hạn và dòng khí trên cánh bị tách mạnh",
        "Máy bay hết hành khách",
        "Bánh xe ngừng quay khi đã bay",
        "Cabin được điều áp",
      ],
      correctAnswer:
        "Góc tấn vượt quá giá trị tới hạn và dòng khí trên cánh bị tách mạnh",
      explanation:
        "Đáp án đúng: Góc tấn vượt quá giá trị tới hạn và dòng khí trên cánh bị tách mạnh. Khi đó lực nâng giảm đáng kể và lực cản thường tăng.",
    },

    {
      id: "science-b01-184",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Slat ở mép trước cánh máy bay được sử dụng chủ yếu để làm gì?",
      answers: [
        "Cải thiện khả năng tạo lực nâng ở góc tấn lớn và tốc độ thấp",
        "Thu càng đáp",
        "Tạo điện",
        "Điều áp cabin",
      ],
      correctAnswer:
        "Cải thiện khả năng tạo lực nâng ở góc tấn lớn và tốc độ thấp",
      explanation:
        "Đáp án đúng: Cải thiện khả năng tạo lực nâng ở góc tấn lớn và tốc độ thấp. Slat giúp kiểm soát dòng khí trên cánh và trì hoãn hiện tượng mất lực nâng trong một số điều kiện.",
    },

    {
      id: "science-b01-185",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Spoiler trên cánh máy bay có thể được sử dụng để làm gì?",
      answers: [
        "Giảm lực nâng và tăng lực cản khi cần",
        "Tăng dung tích nhiên liệu",
        "Tạo oxy trong cabin",
        "Khởi động động cơ",
      ],
      correctAnswer:
        "Giảm lực nâng và tăng lực cản khi cần",
      explanation:
        "Đáp án đúng: Giảm lực nâng và tăng lực cản khi cần. Sau khi hạ cánh, spoiler thường được triển khai để giảm lực nâng của cánh và giúp trọng lượng truyền xuống bánh xe nhiều hơn.",
    },

    {
      id: "science-b01-186",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Reverse thrust trên máy bay phản lực thường được sử dụng khi nào?",
      answers: [
        "Sau khi máy bay chạm đường băng để hỗ trợ giảm tốc",
        "Khi bay hành trình để tăng tốc",
        "Để tạo lực nâng",
        "Để điều áp cabin",
      ],
      correctAnswer:
        "Sau khi máy bay chạm đường băng để hỗ trợ giảm tốc",
      explanation:
        "Đáp án đúng: Sau khi máy bay chạm đường băng để hỗ trợ giảm tốc. Hệ thống đảo chiều lực đẩy chuyển hướng một phần dòng khí để hỗ trợ phanh bánh xe làm giảm tốc máy bay.",
    },

    {
      id: "science-b01-187",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "APU trên nhiều máy bay chở khách có chức năng chính nào?",
      answers: [
        "Cung cấp điện và khí nén phụ trợ khi cần",
        "Tạo toàn bộ lực nâng của máy bay",
        "Thay thế cánh",
        "Điều khiển bánh lái",
      ],
      correctAnswer:
        "Cung cấp điện và khí nén phụ trợ khi cần",
      explanation:
        "Đáp án đúng: Cung cấp điện và khí nén phụ trợ khi cần. APU là một động cơ phụ nhỏ, thường hỗ trợ cấp điện, điều hòa và khởi động động cơ chính khi máy bay ở mặt đất.",
    },

    {
      id: "science-b01-188",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Pitot tube trên máy bay được sử dụng trong việc xác định đại lượng nào?",
      answers: [
        "Tốc độ của máy bay so với khối không khí",
        "Khối lượng hành khách",
        "Dung tích bình nhiên liệu",
        "Khoảng cách tới Mặt Trăng",
      ],
      correctAnswer:
        "Tốc độ của máy bay so với khối không khí",
      explanation:
        "Đáp án đúng: Tốc độ của máy bay so với khối không khí. Hệ thống pitot-static sử dụng các phép đo áp suất để xác định tốc độ chỉ thị của máy bay.",
    },

    {
      id: "science-b01-189",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Altimeter trên máy bay được sử dụng để hiển thị đại lượng nào?",
      answers: [
        "Độ cao",
        "Khối lượng",
        "Công suất động cơ",
        "Số hành khách",
      ],
      correctAnswer: "Độ cao",
      explanation:
        "Đáp án đúng: Độ cao. Altimeter khí áp sử dụng áp suất khí quyển để suy ra độ cao theo thiết lập áp suất phù hợp.",
    },

    {
      id: "science-b01-190",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Autopilot trên máy bay có nhiệm vụ cơ bản nào?",
      answers: [
        "Tự động điều khiển một số tham số bay theo lệnh và chế độ được thiết lập",
        "Thay thế hoàn toàn phi công trong mọi tình huống",
        "Tạo nhiên liệu",
        "Tạo lực nâng mà không cần cánh",
      ],
      correctAnswer:
        "Tự động điều khiển một số tham số bay theo lệnh và chế độ được thiết lập",
      explanation:
        "Đáp án đúng: Tự động điều khiển một số tham số bay theo lệnh và chế độ được thiết lập. Autopilot có thể hỗ trợ duy trì hướng, độ cao, tốc độ hoặc đường bay tùy hệ thống.",
    },

    {
      id: "science-b01-191",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Máy bay turboprop tạo phần lớn lực đẩy nhờ bộ phận nào?",
      answers: [
        "Cánh quạt được turbine khí dẫn động",
        "Bánh xe",
        "Càng đáp",
        "Đuôi đứng",
      ],
      correctAnswer:
        "Cánh quạt được turbine khí dẫn động",
      explanation:
        "Đáp án đúng: Cánh quạt được turbine khí dẫn động. Động cơ turbine cung cấp công suất quay cho cánh quạt, và cánh quạt tạo phần lớn lực đẩy của máy bay.",
    },

    {
      id: "science-b01-192",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Turboprop thường có lợi thế về hiệu suất trong điều kiện nào?",
      answers: [
        "Các chuyến bay tốc độ thấp hơn và chặng ngắn hoặc trung bình",
        "Bay nhanh hơn ánh sáng",
        "Bay ngoài Hệ Mặt Trời",
        "Chỉ khi đứng yên",
      ],
      correctAnswer:
        "Các chuyến bay tốc độ thấp hơn và chặng ngắn hoặc trung bình",
      explanation:
        "Đáp án đúng: Các chuyến bay tốc độ thấp hơn và chặng ngắn hoặc trung bình. Turboprop thường có hiệu suất nhiên liệu tốt ở tốc độ thấp hơn máy bay phản lực lớn.",
    },

    {
      id: "science-b01-193",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Máy bay glider hay tàu lượn có đặc điểm nổi bật nào?",
      answers: [
        "Có thể bay mà không cần động cơ tạo lực đẩy liên tục",
        "Không có cánh",
        "Chỉ hoạt động dưới nước",
        "Không chịu trọng lực",
      ],
      correctAnswer:
        "Có thể bay mà không cần động cơ tạo lực đẩy liên tục",
      explanation:
        "Đáp án đúng: Có thể bay mà không cần động cơ tạo lực đẩy liên tục. Tàu lượn sử dụng độ cao và các dòng khí đi lên để duy trì chuyến bay trong thời gian dài.",
    },

    {
      id: "science-b01-194",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Seaplane là loại máy bay có khả năng đặc biệt nào?",
      answers: [
        "Hoạt động trên mặt nước",
        "Bay ngoài không gian",
        "Chạy dưới lòng đất",
        "Chỉ chạy trên đường ray",
      ],
      correctAnswer:
        "Hoạt động trên mặt nước",
      explanation:
        "Đáp án đúng: Hoạt động trên mặt nước. Thủy phi cơ sử dụng phao hoặc thân tàu đặc biệt để cất cánh và hạ cánh trên mặt nước.",
    },

    {
      id: "science-b01-195",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Máy bay STOL được thiết kế nổi bật với khả năng nào?",
      answers: [
        "Cất và hạ cánh trên đường băng tương đối ngắn",
        "Bay nhanh hơn ánh sáng",
        "Bay không cần cánh",
        "Lặn xuống đại dương",
      ],
      correctAnswer:
        "Cất và hạ cánh trên đường băng tương đối ngắn",
      explanation:
        "Đáp án đúng: Cất và hạ cánh trên đường băng tương đối ngắn. STOL là viết tắt của Short Takeoff and Landing.",
    },

    {
      id: "science-b01-196",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "VTOL là thuật ngữ chỉ khả năng nào của phương tiện bay?",
      answers: [
        "Cất và hạ cánh thẳng đứng",
        "Bay vượt tốc độ ánh sáng",
        "Bay không cần năng lượng",
        "Chỉ hạ cánh trên nước",
      ],
      correctAnswer:
        "Cất và hạ cánh thẳng đứng",
      explanation:
        "Đáp án đúng: Cất và hạ cánh thẳng đứng. VTOL là viết tắt của Vertical Take-Off and Landing và được áp dụng cho trực thăng cùng một số loại máy bay đặc biệt.",
    },

    {
      id: "science-b01-197",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "UAV là tên gọi chung thường dùng cho loại phương tiện nào?",
      answers: [
        "Phương tiện bay không người lái",
        "Tàu ngầm hạt nhân",
        "Tàu cao tốc",
        "Xe tải điện",
      ],
      correctAnswer:
        "Phương tiện bay không người lái",
      explanation:
        "Đáp án đúng: Phương tiện bay không người lái. UAV là viết tắt của Unmanned Aerial Vehicle và bao gồm nhiều loại máy bay hoặc thiết bị bay không có người điều khiển trực tiếp trên phương tiện.",
    },

    {
      id: "science-b01-198",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Drone quadcopter thông thường sử dụng bao nhiêu rotor?",
      answers: [
        "4",
        "2",
        "6",
        "8",
      ],
      correctAnswer: "4",
      explanation:
        "Đáp án đúng: 4. Từ 'quad' chỉ bốn; quadcopter sử dụng bốn rotor và điều chỉnh tốc độ quay của chúng để tạo lực nâng cũng như điều khiển chuyển động.",
    },

    {
      id: "science-b01-199",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Máy bay phản lực siêu thanh là máy bay có tốc độ lớn hơn đại lượng nào?",
      answers: [
        "Tốc độ âm thanh",
        "Tốc độ ánh sáng",
        "Tốc độ quay của Trái Đất",
        "Tốc độ gió 10 km/h",
      ],
      correctAnswer:
        "Tốc độ âm thanh",
      explanation:
        "Đáp án đúng: Tốc độ âm thanh. Khi tốc độ bay lớn hơn Mach 1 trong điều kiện đang xét, phương tiện được coi là bay ở chế độ siêu thanh.",
    },

    {
      id: "science-b01-200",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Điểm chung cơ bản của ô tô, tàu hỏa, tàu thủy và máy bay là gì?",
      answers: [
        "Đều phải biến đổi năng lượng và tạo lực để thắng các lực cản khi chuyển động",
        "Đều sử dụng cùng một loại động cơ",
        "Đều di chuyển trên đường ray",
        "Đều sử dụng cánh để tạo lực nâng",
      ],
      correctAnswer:
        "Đều phải biến đổi năng lượng và tạo lực để thắng các lực cản khi chuyển động",
      explanation:
        "Đáp án đúng: Đều phải biến đổi năng lượng và tạo lực để thắng các lực cản khi chuyển động. Dù hoạt động trên mặt đất, đường ray, mặt nước hay trong không khí, các phương tiện đều dựa trên những nguyên lý vật lý về năng lượng, lực, chuyển động và hiệu suất.",
    },
        /* =====================================================
       PHƯƠNG TIỆN - LỊCH SỬ PHÁT TRIỂN
       science-b01-201 →
    ===================================================== */

    {
      id: "science-b01-201",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Chiếc xe đạp hai bánh có bàn đạp được phát triển vào khoảng thập niên nào?",
      answers: [
        "Thập niên 1860",
        "Thập niên 1760",
        "Thập niên 1960",
        "Thập niên 2000",
      ],
      correctAnswer: "Thập niên 1860",
      explanation:
        "Đáp án đúng: Thập niên 1860. Những mẫu velocipede có bàn đạp gắn vào bánh trước xuất hiện và trở nên phổ biến tại châu Âu trong thập niên 1860.",
    },

    {
      id: "science-b01-202",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Karl Drais nổi tiếng trong lịch sử xe đạp nhờ phát triển phương tiện nào vào năm 1817?",
      answers: [
        "Draisine - xe hai bánh không có bàn đạp",
        "Xe đạp điện",
        "Xe đạp địa hình",
        "Xe máy chạy xăng",
      ],
      correctAnswer: "Draisine - xe hai bánh không có bàn đạp",
      explanation:
        "Đáp án đúng: Draisine - xe hai bánh không có bàn đạp. Năm 1817, Karl Drais giới thiệu phương tiện hai bánh điều khiển bằng tay lái, người sử dụng dùng chân đẩy trên mặt đất.",
    },

    {
      id: "science-b01-203",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một cải tiến quan trọng của xe đạp 'safety bicycle' cuối thế kỷ XIX là gì?",
      answers: [
        "Hai bánh có kích thước gần bằng nhau và truyền động bằng xích",
        "Bánh trước cực lớn",
        "Không có tay lái",
        "Sử dụng động cơ phản lực",
      ],
      correctAnswer:
        "Hai bánh có kích thước gần bằng nhau và truyền động bằng xích",
      explanation:
        "Đáp án đúng: Hai bánh có kích thước gần bằng nhau và truyền động bằng xích. Thiết kế safety bicycle cuối thế kỷ XIX gần với cấu trúc cơ bản của xe đạp hiện đại hơn loại penny-farthing bánh trước rất lớn.",
    },

    {
      id: "science-b01-204",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "John Boyd Dunlop nổi tiếng với cải tiến nào cho phương tiện vào cuối thế kỷ XIX?",
      answers: [
        "Lốp khí nén",
        "Động cơ diesel",
        "Phanh ABS",
        "Động cơ phản lực",
      ],
      correctAnswer: "Lốp khí nén",
      explanation:
        "Đáp án đúng: Lốp khí nén. Dunlop phát triển lốp khí nén thực dụng vào năm 1888, ban đầu liên quan đến xe ba bánh và xe đạp.",
    },

    {
      id: "science-b01-205",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Phương tiện cơ giới đường bộ đầu tiên chủ yếu sử dụng loại động lực nào trước khi động cơ xăng trở nên phổ biến?",
      answers: [
        "Hơi nước",
        "Phản lực",
        "Năng lượng hạt nhân",
        "Tên lửa",
      ],
      correctAnswer: "Hơi nước",
      explanation:
        "Đáp án đúng: Hơi nước. Những phương tiện tự hành đầu tiên trong thế kỷ XVIII và XIX đã thử nghiệm động cơ hơi nước trước thời đại ô tô động cơ đốt trong.",
    },

    {
      id: "science-b01-206",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Nicolas-Joseph Cugnot chế tạo phương tiện tự hành chạy bằng hơi nước vào khoảng năm nào?",
      answers: [
        "1769",
        "1869",
        "1969",
        "1669",
      ],
      correctAnswer: "1769",
      explanation:
        "Đáp án đúng: 1769. Cugnot chế tạo một phương tiện ba bánh chạy bằng hơi nước tại Pháp, thường được nhắc đến trong lịch sử những phương tiện cơ giới tự hành đầu tiên.",
    },

    {
      id: "science-b01-207",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Ai được biết đến với động cơ đốt trong bốn kỳ thực dụng được phát triển vào năm 1876?",
      answers: [
        "Nikolaus Otto",
        "James Watt",
        "Wright Brothers",
        "Rudolf Diesel",
      ],
      correctAnswer: "Nikolaus Otto",
      explanation:
        "Đáp án đúng: Nikolaus Otto. Năm 1876, Otto phát triển động cơ bốn kỳ thành công, tạo nền tảng quan trọng cho nhiều động cơ xăng sau này.",
    },

    {
      id: "science-b01-208",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Chu trình bốn kỳ của động cơ piston thường gồm những giai đoạn nào?",
      answers: [
        "Nạp, nén, cháy - giãn nở, xả",
        "Nạp, bay, lặn, xả",
        "Nén, đông lạnh, bay, phanh",
        "Hút nước, nén nước, đẩy nước, xả",
      ],
      correctAnswer:
        "Nạp, nén, cháy - giãn nở, xả",
      explanation:
        "Đáp án đúng: Nạp, nén, cháy - giãn nở, xả. Chu trình bốn kỳ trở thành nguyên lý cơ bản của rất nhiều động cơ đốt trong dùng trên phương tiện.",
    },

    {
      id: "science-b01-209",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Karl Benz chế tạo chiếc Benz Patent-Motorwagen vào khoảng năm nào?",
      answers: [
        "1885",
        "1785",
        "1985",
        "1915",
      ],
      correctAnswer: "1885",
      explanation:
        "Đáp án đúng: 1885. Karl Benz hoàn thành chiếc Motorwagen vào năm 1885 và nhận bằng sáng chế tại Đức vào năm 1886.",
    },

    {
      id: "science-b01-210",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Karl Benz thường được nhắc đến trong lịch sử phương tiện vì thành tựu nào?",
      answers: [
        "Phát triển một trong những ô tô chạy xăng thực dụng đầu tiên",
        "Phát minh máy bay phản lực",
        "Phát minh tàu ngầm hạt nhân",
        "Phát minh tàu cao tốc",
      ],
      correctAnswer:
        "Phát triển một trong những ô tô chạy xăng thực dụng đầu tiên",
      explanation:
        "Đáp án đúng: Phát triển một trong những ô tô chạy xăng thực dụng đầu tiên. Benz Patent-Motorwagen là một cột mốc quan trọng trong sự hình thành của ô tô hiện đại.",
    },

    {
      id: "science-b01-211",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Bằng sáng chế của Benz Patent-Motorwagen được cấp vào năm nào?",
      answers: [
        "1886",
        "1786",
        "1906",
        "1926",
      ],
      correctAnswer: "1886",
      explanation:
        "Đáp án đúng: 1886. Bằng sáng chế DRP 37435 của Karl Benz được cấp cho phương tiện sử dụng động cơ chạy xăng.",
    },

    {
      id: "science-b01-212",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Bertha Benz nổi tiếng với sự kiện nào trong lịch sử ô tô?",
      answers: [
        "Thực hiện chuyến đi đường dài bằng ô tô năm 1888",
        "Phát minh động cơ phản lực",
        "Chế tạo tàu cao tốc",
        "Phát minh xe đạp",
      ],
      correctAnswer:
        "Thực hiện chuyến đi đường dài bằng ô tô năm 1888",
      explanation:
        "Đáp án đúng: Thực hiện chuyến đi đường dài bằng ô tô năm 1888. Chuyến đi của Bertha Benz chứng minh tính thực dụng của phương tiện và góp phần quảng bá chiếc Motorwagen.",
    },

    {
      id: "science-b01-213",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Gottlieb Daimler và Wilhelm Maybach có đóng góp quan trọng nào cho lịch sử phương tiện?",
      answers: [
        "Phát triển động cơ xăng tốc độ cao và ứng dụng nó vào phương tiện",
        "Phát minh tàu đệm từ",
        "Phát minh GPS",
        "Phát minh động cơ hạt nhân",
      ],
      correctAnswer:
        "Phát triển động cơ xăng tốc độ cao và ứng dụng nó vào phương tiện",
      explanation:
        "Đáp án đúng: Phát triển động cơ xăng tốc độ cao và ứng dụng nó vào phương tiện. Công việc của Daimler và Maybach trong thập niên 1880 góp phần quan trọng vào sự phát triển của phương tiện động cơ đốt trong.",
    },

    {
      id: "science-b01-214",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Daimler Reitwagen năm 1885 thường được nhắc đến trong lịch sử loại phương tiện nào?",
      answers: [
        "Xe máy",
        "Tàu hỏa",
        "Máy bay",
        "Tàu thủy",
      ],
      correctAnswer: "Xe máy",
      explanation:
        "Đáp án đúng: Xe máy. Daimler Reitwagen được chế tạo năm 1885 và thường được xem là một trong những phương tiện hai bánh động cơ đốt trong đầu tiên.",
    },

    {
      id: "science-b01-215",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Rudolf Diesel nổi tiếng với việc phát triển loại động cơ nào?",
      answers: [
        "Động cơ diesel",
        "Động cơ phản lực",
        "Động cơ điện",
        "Động cơ tên lửa",
      ],
      correctAnswer: "Động cơ diesel",
      explanation:
        "Đáp án đúng: Động cơ diesel. Rudolf Diesel phát triển động cơ đánh lửa do nén vào cuối thế kỷ XIX.",
    },

    {
      id: "science-b01-216",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Nguyên mẫu động cơ diesel thành công của Rudolf Diesel xuất hiện vào thập niên nào?",
      answers: [
        "Thập niên 1890",
        "Thập niên 1790",
        "Thập niên 1690",
        "Thập niên 1990",
      ],
      correctAnswer: "Thập niên 1890",
      explanation:
        "Đáp án đúng: Thập niên 1890. Các thử nghiệm của Rudolf Diesel trong thập niên này dẫn tới động cơ diesel thực dụng, với một mẫu thành công quan trọng vào năm 1897.",
    },

    {
      id: "science-b01-217",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Ford Model T bắt đầu được sản xuất vào năm nào?",
      answers: [
        "1908",
        "1808",
        "1958",
        "2008",
      ],
      correctAnswer: "1908",
      explanation:
        "Đáp án đúng: 1908. Ford Model T trở thành một trong những mẫu ô tô có ảnh hưởng lớn nhất trong quá trình phổ biến ô tô tới đông đảo người tiêu dùng.",
    },

    {
      id: "science-b01-218",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Henry Ford nổi tiếng vì cải tiến lớn nào trong ngành sản xuất ô tô?",
      answers: [
        "Ứng dụng dây chuyền lắp ráp chuyển động để sản xuất quy mô lớn",
        "Phát minh động cơ phản lực",
        "Phát minh xe đạp",
        "Phát minh bánh xe",
      ],
      correctAnswer:
        "Ứng dụng dây chuyền lắp ráp chuyển động để sản xuất quy mô lớn",
      explanation:
        "Đáp án đúng: Ứng dụng dây chuyền lắp ráp chuyển động để sản xuất quy mô lớn. Ford không phát minh ra khái niệm dây chuyền sản xuất, nhưng công ty đã phát triển và ứng dụng mạnh phương pháp này vào sản xuất ô tô.",
    },

    {
      id: "science-b01-219",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Dây chuyền lắp ráp chuyển động của Ford được triển khai nổi tiếng vào khoảng năm nào?",
      answers: [
        "1913",
        "1813",
        "1963",
        "2013",
      ],
      correctAnswer: "1913",
      explanation:
        "Đáp án đúng: 1913. Ford triển khai dây chuyền lắp ráp chuyển động tại nhà máy Highland Park, giúp giảm mạnh thời gian sản xuất Model T.",
    },

    {
      id: "science-b01-220",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tác động quan trọng của sản xuất hàng loạt đối với ô tô đầu thế kỷ XX là gì?",
      answers: [
        "Giảm chi phí và giúp ô tô tiếp cận nhiều người hơn",
        "Làm ô tô biến mất",
        "Loại bỏ động cơ",
        "Làm tất cả ô tô chạy bằng điện",
      ],
      correctAnswer:
        "Giảm chi phí và giúp ô tô tiếp cận nhiều người hơn",
      explanation:
        "Đáp án đúng: Giảm chi phí và giúp ô tô tiếp cận nhiều người hơn. Sản xuất quy mô lớn và tiêu chuẩn hóa linh kiện góp phần biến ô tô từ sản phẩm đắt đỏ thành phương tiện phổ biến hơn.",
    },

    {
      id: "science-b01-221",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Bộ khởi động điện trên ô tô đầu thế kỷ XX giúp thay thế phương pháp nào?",
      answers: [
        "Quay tay để khởi động động cơ",
        "Đẩy xe bằng chân",
        "Dùng động cơ phản lực",
        "Dùng hơi nước",
      ],
      correctAnswer:
        "Quay tay để khởi động động cơ",
      explanation:
        "Đáp án đúng: Quay tay để khởi động động cơ. Bộ khởi động điện làm việc khởi động động cơ thuận tiện và an toàn hơn so với sử dụng tay quay phía trước xe.",
    },

    {
      id: "science-b01-222",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "Mẫu Cadillac năm 1912 nổi tiếng với cải tiến nào?",
      answers: [
        "Khởi động điện tiêu chuẩn",
        "Động cơ phản lực",
        "Radar tự lái",
        "Pin lithium-ion",
      ],
      correctAnswer:
        "Khởi động điện tiêu chuẩn",
      explanation:
        "Đáp án đúng: Khởi động điện tiêu chuẩn. Cadillac đưa hệ thống khởi động điện vào sản xuất năm 1912, giúp thay đổi đáng kể cách người dùng khởi động ô tô.",
    },

    {
      id: "science-b01-223",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Phanh thủy lực bắt đầu trở thành một cải tiến quan trọng trên ô tô vào giai đoạn nào?",
      answers: [
        "Đầu thế kỷ XX",
        "Thế kỷ XV",
        "Thế kỷ XVI",
        "Thời La Mã cổ đại",
      ],
      correctAnswer:
        "Đầu thế kỷ XX",
      explanation:
        "Đáp án đúng: Đầu thế kỷ XX. Phanh thủy lực giúp truyền lực phanh thông qua chất lỏng và dần thay thế nhiều hệ thống phanh cơ khí.",
    },

    {
      id: "science-b01-224",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Hộp số tự động hoàn toàn Hydra-Matic được đưa vào ô tô sản xuất hàng loạt vào khoảng năm nào?",
      answers: [
        "1940",
        "1840",
        "1890",
        "1990",
      ],
      correctAnswer: "1940",
      explanation:
        "Đáp án đúng: 1940. Hydra-Matic của General Motors là một trong những hộp số tự động hoàn toàn đầu tiên được sản xuất quy mô lớn.",
    },

    {
      id: "science-b01-225",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Dây an toàn ba điểm hiện đại gắn liền với kỹ sư nào?",
      answers: [
        "Nils Bohlin",
        "Karl Benz",
        "Rudolf Diesel",
        "James Watt",
      ],
      correctAnswer: "Nils Bohlin",
      explanation:
        "Đáp án đúng: Nils Bohlin. Kỹ sư người Thụy Điển Nils Bohlin phát triển thiết kế dây an toàn ba điểm hiện đại khi làm việc tại Volvo.",
    },

    {
      id: "science-b01-226",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Dây an toàn ba điểm của Nils Bohlin được Volvo giới thiệu trên ô tô sản xuất vào năm nào?",
      answers: [
        "1959",
        "1859",
        "1929",
        "1999",
      ],
      correctAnswer: "1959",
      explanation:
        "Đáp án đúng: 1959. Volvo đưa dây an toàn ba điểm vào các mẫu xe sản xuất năm 1959, tạo ra một bước tiến rất quan trọng về an toàn ô tô.",
    },

    {
      id: "science-b01-227",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "ABS trên ô tô được phát triển nhằm giải quyết vấn đề chính nào?",
      answers: [
        "Hạn chế bánh xe bị khóa khi phanh mạnh",
        "Tăng dung tích động cơ",
        "Tự động bơm nhiên liệu",
        "Tăng kích thước xe",
      ],
      correctAnswer:
        "Hạn chế bánh xe bị khóa khi phanh mạnh",
      explanation:
        "Đáp án đúng: Hạn chế bánh xe bị khóa khi phanh mạnh. ABS điều chỉnh áp suất phanh nhanh chóng để giúp bánh tiếp tục quay ở mức phù hợp và duy trì khả năng điều khiển tốt hơn.",
    },

    {
      id: "science-b01-228",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "ABS điện tử bắt đầu xuất hiện rộng hơn trên ô tô cao cấp vào giai đoạn nào?",
      answers: [
        "Cuối thập niên 1970",
        "Thập niên 1770",
        "Thập niên 1870",
        "Thập niên 1920",
      ],
      correctAnswer:
        "Cuối thập niên 1970",
      explanation:
        "Đáp án đúng: Cuối thập niên 1970. Các hệ thống ABS điện tử hiện đại bắt đầu xuất hiện trên một số ô tô sản xuất vào giai đoạn này rồi dần trở nên phổ biến hơn.",
    },

    {
      id: "science-b01-229",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Túi khí ô tô bắt đầu trở nên phổ biến mạnh vào giai đoạn nào?",
      answers: [
        "Cuối thế kỷ XX",
        "Thế kỷ XVIII",
        "Thế kỷ XVII",
        "Thời cổ đại",
      ],
      correctAnswer:
        "Cuối thế kỷ XX",
      explanation:
        "Đáp án đúng: Cuối thế kỷ XX. Công nghệ túi khí được nghiên cứu từ trước đó nhưng được triển khai ngày càng rộng trên ô tô trong những thập niên cuối thế kỷ XX.",
    },

    {
      id: "science-b01-230",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một thay đổi lớn trong động cơ ô tô cuối thế kỷ XX là việc hệ thống nào dần thay thế chế hòa khí?",
      answers: [
        "Phun nhiên liệu điện tử",
        "Động cơ hơi nước",
        "Cánh quạt",
        "Buồm",
      ],
      correctAnswer:
        "Phun nhiên liệu điện tử",
      explanation:
        "Đáp án đúng: Phun nhiên liệu điện tử. Hệ thống điện tử cho phép kiểm soát lượng nhiên liệu chính xác hơn, hỗ trợ cải thiện hiệu suất, khả năng vận hành và kiểm soát khí thải.",
    },

    /* ================= LỊCH SỬ XE ĐIỆN ================= */

    {
      id: "science-b01-231",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Xe điện có phải là phát minh chỉ xuất hiện trong thế kỷ XXI không?",
      answers: [
        "Không, xe điện đã xuất hiện từ thế kỷ XIX",
        "Có, chỉ xuất hiện sau năm 2010",
        "Có, chỉ xuất hiện sau năm 2020",
        "Không, đã có từ thời La Mã",
      ],
      correctAnswer:
        "Không, xe điện đã xuất hiện từ thế kỷ XIX",
      explanation:
        "Đáp án đúng: Không, xe điện đã xuất hiện từ thế kỷ XIX. Các phương tiện điện thử nghiệm và thực dụng sơ khai đã xuất hiện từ thế kỷ XIX, rất lâu trước xe điện hiện đại.",
    },

    {
      id: "science-b01-232",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Xe điện từng khá phổ biến tại một số thành phố vào khoảng giai đoạn nào?",
      answers: [
        "Cuối thế kỷ XIX và đầu thế kỷ XX",
        "Thế kỷ XV",
        "Thời đồ đá",
        "Chỉ sau năm 2020",
      ],
      correctAnswer:
        "Cuối thế kỷ XIX và đầu thế kỷ XX",
      explanation:
        "Đáp án đúng: Cuối thế kỷ XIX và đầu thế kỷ XX. Xe điện từng cạnh tranh với xe hơi nước và xe xăng trong những năm đầu của ngành ô tô.",
    },

    {
      id: "science-b01-233",
      category: "science",
      topic: "vehicles",
      difficulty: "hard",
      question: "La Jamais Contente năm 1899 nổi tiếng với thành tích nào?",
      answers: [
        "Là xe đường bộ đầu tiên vượt 100 km/h",
        "Là ô tô đầu tiên chạy diesel",
        "Là xe đầu tiên có ABS",
        "Là xe đầu tiên có GPS",
      ],
      correctAnswer:
        "Là xe đường bộ đầu tiên vượt 100 km/h",
      explanation:
        "Đáp án đúng: Là xe đường bộ đầu tiên vượt 100 km/h. Đáng chú ý, La Jamais Contente là một chiếc xe chạy điện.",
    },

    {
      id: "science-b01-234",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một nguyên nhân khiến xe chạy xăng vượt lên xe điện trong phần lớn thế kỷ XX là gì?",
      answers: [
        "Xăng có mật độ năng lượng cao và việc tiếp nhiên liệu nhanh",
        "Điện chưa được phát hiện",
        "Động cơ điện không thể quay",
        "Pin không tồn tại",
      ],
      correctAnswer:
        "Xăng có mật độ năng lượng cao và việc tiếp nhiên liệu nhanh",
      explanation:
        "Đáp án đúng: Xăng có mật độ năng lượng cao và việc tiếp nhiên liệu nhanh. Cùng với sản xuất hàng loạt, mạng lưới nhiên liệu và các cải tiến của động cơ đốt trong, điều này giúp ô tô xăng thống trị thị trường trong nhiều thập niên.",
    },

    {
      id: "science-b01-235",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Toyota Prius được giới thiệu lần đầu tại Nhật Bản vào năm nào?",
      answers: [
        "1997",
        "1977",
        "1987",
        "2007",
      ],
      correctAnswer: "1997",
      explanation:
        "Đáp án đúng: 1997. Toyota Prius trở thành một trong những mẫu xe hybrid sản xuất hàng loạt có ảnh hưởng lớn nhất tới quá trình phổ biến công nghệ hybrid.",
    },

    {
      id: "science-b01-236",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Toyota Prius có ý nghĩa lớn trong lịch sử phương tiện nhờ công nghệ nào?",
      answers: [
        "Hybrid xăng - điện",
        "Động cơ hơi nước",
        "Động cơ phản lực",
        "Động cơ hạt nhân",
      ],
      correctAnswer:
        "Hybrid xăng - điện",
      explanation:
        "Đáp án đúng: Hybrid xăng - điện. Prius kết hợp động cơ đốt trong với động cơ điện và góp phần đưa công nghệ hybrid tới thị trường đại chúng.",
    },

    {
      id: "science-b01-237",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Pin lithium-ion được thương mại hóa rộng rãi lần đầu vào đầu thập niên nào?",
      answers: [
        "Thập niên 1990",
        "Thập niên 1890",
        "Thập niên 1930",
        "Thập niên 1960",
      ],
      correctAnswer:
        "Thập niên 1990",
      explanation:
        "Đáp án đúng: Thập niên 1990. Pin lithium-ion thương mại xuất hiện vào năm 1991 và sau đó trở thành công nghệ rất quan trọng cho thiết bị điện tử cũng như xe điện.",
    },

    {
      id: "science-b01-238",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Nissan Leaf được đưa ra thị trường vào khoảng năm nào?",
      answers: [
        "2010",
        "1990",
        "1980",
        "2020",
      ],
      correctAnswer: "2010",
      explanation:
        "Đáp án đúng: 2010. Nissan Leaf là một trong những xe điện chạy pin sản xuất quy mô lớn quan trọng của giai đoạn xe điện hiện đại.",
    },

    {
      id: "science-b01-239",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Sự phát triển pin lithium-ion tác động mạnh tới xe điện chủ yếu vì điều gì?",
      answers: [
        "Cho phép lưu trữ nhiều năng lượng hơn với khối lượng hợp lý",
        "Làm xe không cần động cơ",
        "Loại bỏ hoàn toàn thời gian sạc",
        "Làm điện trở thành nhiên liệu hóa thạch",
      ],
      correctAnswer:
        "Cho phép lưu trữ nhiều năng lượng hơn với khối lượng hợp lý",
      explanation:
        "Đáp án đúng: Cho phép lưu trữ nhiều năng lượng hơn với khối lượng hợp lý. Mật độ năng lượng và khả năng sạc lại của lithium-ion là những yếu tố quan trọng đối với xe điện hiện đại.",
    },

    {
      id: "science-b01-240",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một cải tiến quan trọng của xe điện hiện đại so với nhiều xe điện đầu thế kỷ XX là gì?",
      answers: [
        "Pin có mật độ năng lượng cao hơn và hệ thống điều khiển điện tử tiên tiến",
        "Sử dụng bánh xe hình vuông",
        "Không cần hệ thống phanh",
        "Không cần làm mát",
      ],
      correctAnswer:
        "Pin có mật độ năng lượng cao hơn và hệ thống điều khiển điện tử tiên tiến",
      explanation:
        "Đáp án đúng: Pin có mật độ năng lượng cao hơn và hệ thống điều khiển điện tử tiên tiến. Công nghệ pin, điện tử công suất, động cơ điện và phần mềm đã cải thiện đáng kể phạm vi hoạt động và hiệu suất.",
    },

    /* ================= LỊCH SỬ ĐƯỜNG SẮT ================= */

    {
      id: "science-b01-241",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "George Stephenson nổi tiếng với đóng góp nào trong lịch sử giao thông?",
      answers: [
        "Phát triển đầu máy hơi nước và đường sắt",
        "Phát minh ô tô điện",
        "Phát minh máy bay",
        "Phát minh trực thăng",
      ],
      correctAnswer:
        "Phát triển đầu máy hơi nước và đường sắt",
      explanation:
        "Đáp án đúng: Phát triển đầu máy hơi nước và đường sắt. Stephenson là một trong những nhân vật quan trọng nhất của sự phát triển đường sắt hơi nước đầu thế kỷ XIX.",
    },

    {
      id: "science-b01-242",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Đầu máy Rocket của George và Robert Stephenson nổi tiếng từ cuộc thi Rainhill Trials năm nào?",
      answers: [
        "1829",
        "1729",
        "1929",
        "1879",
      ],
      correctAnswer: "1829",
      explanation:
        "Đáp án đúng: 1829. Rocket thể hiện nhiều đặc điểm thiết kế quan trọng và trở thành một cột mốc nổi tiếng trong lịch sử đầu máy hơi nước.",
    },

    {
      id: "science-b01-243",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tuyến đường sắt Liverpool - Manchester mở cửa năm 1830 có ý nghĩa gì?",
      answers: [
        "Là một cột mốc lớn của đường sắt vận chuyển hành khách và hàng hóa bằng đầu máy hơi nước",
        "Là tuyến tàu điện ngầm đầu tiên trên Sao Hỏa",
        "Là tuyến tàu đệm từ đầu tiên",
        "Là tuyến đường sắt hạt nhân",
      ],
      correctAnswer:
        "Là một cột mốc lớn của đường sắt vận chuyển hành khách và hàng hóa bằng đầu máy hơi nước",
      explanation:
        "Đáp án đúng: Là một cột mốc lớn của đường sắt vận chuyển hành khách và hàng hóa bằng đầu máy hơi nước. Tuyến này góp phần chứng minh tiềm năng thương mại của đường sắt hiện đại.",
    },

    {
      id: "science-b01-244",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Đường sắt phát triển mạnh trong thế kỷ XIX đã tạo thay đổi lớn nào?",
      answers: [
        "Giúp vận chuyển người và hàng hóa nhanh hơn trên đất liền",
        "Loại bỏ hoàn toàn tàu biển",
        "Làm ô tô biến mất",
        "Cho phép con người bay vào vũ trụ",
      ],
      correctAnswer:
        "Giúp vận chuyển người và hàng hóa nhanh hơn trên đất liền",
      explanation:
        "Đáp án đúng: Giúp vận chuyển người và hàng hóa nhanh hơn trên đất liền. Đường sắt trở thành một phần quan trọng của Cách mạng Công nghiệp và mạng lưới vận tải.",
    },

    {
      id: "science-b01-245",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Tàu điện ngầm London bắt đầu hoạt động vào năm nào?",
      answers: [
        "1863",
        "1763",
        "1963",
        "1903",
      ],
      correctAnswer: "1863",
      explanation:
        "Đáp án đúng: 1863. Metropolitan Railway tại London mở cửa năm 1863 và được xem là tuyến đường sắt đô thị ngầm đầu tiên trên thế giới.",
    },

    {
      id: "science-b01-246",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Shinkansen của Nhật Bản bắt đầu hoạt động thương mại vào năm nào?",
      answers: [
        "1964",
        "1944",
        "1984",
        "2004",
      ],
      correctAnswer: "1964",
      explanation:
        "Đáp án đúng: 1964. Tuyến Tokaido Shinkansen khai trương giữa Tokyo và Osaka, trở thành một cột mốc lớn của đường sắt cao tốc hiện đại.",
    },

    {
      id: "science-b01-247",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Shinkansen đánh dấu bước phát triển quan trọng nào của giao thông đường sắt?",
      answers: [
        "Đường sắt cao tốc chuyên dụng hiện đại",
        "Quay lại sử dụng ngựa kéo",
        "Thay tàu điện bằng tàu buồm",
        "Sử dụng động cơ tên lửa",
      ],
      correctAnswer:
        "Đường sắt cao tốc chuyên dụng hiện đại",
      explanation:
        "Đáp án đúng: Đường sắt cao tốc chuyên dụng hiện đại. Shinkansen chứng minh khả năng vận chuyển hành khách tốc độ cao, tần suất lớn và trở thành hình mẫu cho nhiều mạng lưới cao tốc sau này.",
    },

    {
      id: "science-b01-248",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "TGV của Pháp bắt đầu khai thác thương mại vào năm nào?",
      answers: [
        "1981",
        "1961",
        "2001",
        "1941",
      ],
      correctAnswer: "1981",
      explanation:
        "Đáp án đúng: 1981. TGV bắt đầu dịch vụ thương mại trên tuyến Paris - Lyon và trở thành một biểu tượng của đường sắt cao tốc châu Âu.",
    },

    /* ================= LỊCH SỬ TÀU THỦY ================= */

    {
      id: "science-b01-249",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Trước thời đại động cơ, tàu biển đường dài chủ yếu dựa vào nguồn năng lượng nào?",
      answers: [
        "Gió",
        "Điện hạt nhân",
        "Pin lithium-ion",
        "Động cơ phản lực",
      ],
      correctAnswer: "Gió",
      explanation:
        "Đáp án đúng: Gió. Trong hàng nghìn năm, buồm là một trong những phương thức tạo lực đẩy quan trọng nhất của tàu biển.",
    },

    {
      id: "science-b01-250",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Robert Fulton nổi tiếng với sự phát triển của loại phương tiện nào đầu thế kỷ XIX?",
      answers: [
        "Tàu hơi nước thương mại",
        "Máy bay phản lực",
        "Xe điện",
        "Tàu đệm từ",
      ],
      correctAnswer:
        "Tàu hơi nước thương mại",
      explanation:
        "Đáp án đúng: Tàu hơi nước thương mại. Chuyến tàu hơi nước thành công của Fulton trên sông Hudson năm 1807 góp phần chứng minh tính thực dụng của vận tải thủy chạy hơi nước.",
    },

    {
      id: "science-b01-251",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Sự chuyển đổi từ tàu buồm sang tàu hơi nước mang lại lợi thế lớn nào?",
      answers: [
        "Tàu ít phụ thuộc vào hướng và sức gió hơn",
        "Tàu không còn chịu lực cản nước",
        "Tàu không cần nhiên liệu",
        "Tàu có thể bay",
      ],
      correctAnswer:
        "Tàu ít phụ thuộc vào hướng và sức gió hơn",
      explanation:
        "Đáp án đúng: Tàu ít phụ thuộc vào hướng và sức gió hơn. Động cơ cho phép tàu duy trì hành trình chủ động hơn so với chỉ sử dụng buồm.",
    },

    {
      id: "science-b01-252",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Chân vịt dần thay thế bánh guồng trên nhiều tàu hơi nước chủ yếu vì ưu điểm nào?",
      answers: [
        "Hiệu quả và phù hợp hơn với nhiều loại tàu biển",
        "Không cần quay",
        "Không tiếp xúc với nước",
        "Không cần động cơ",
      ],
      correctAnswer:
        "Hiệu quả và phù hợp hơn với nhiều loại tàu biển",
      explanation:
        "Đáp án đúng: Hiệu quả và phù hợp hơn với nhiều loại tàu biển. Chân vịt chìm dưới nước trở thành hệ thống tạo lực đẩy phổ biến trên tàu động cơ.",
    },

    {
      id: "science-b01-253",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Việc sử dụng thép thay cho gỗ trong đóng tàu mang lại lợi ích quan trọng nào?",
      answers: [
        "Cho phép đóng tàu lớn và có kết cấu chịu lực tốt hơn",
        "Làm tàu không chịu trọng lực",
        "Làm tàu không cần động cơ",
        "Loại bỏ hoàn toàn ăn mòn",
      ],
      correctAnswer:
        "Cho phép đóng tàu lớn và có kết cấu chịu lực tốt hơn",
      explanation:
        "Đáp án đúng: Cho phép đóng tàu lớn và có kết cấu chịu lực tốt hơn. Sự phát triển luyện kim góp phần quan trọng vào sự xuất hiện của những tàu biển kích thước rất lớn.",
    },

    {
      id: "science-b01-254",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Động cơ diesel trở nên quan trọng đối với tàu biển trong thế kỷ XX chủ yếu vì lý do nào?",
      answers: [
        "Hiệu suất tốt và phù hợp với vận hành đường dài",
        "Không cần nhiên liệu",
        "Không tạo nhiệt",
        "Không cần hệ thống làm mát",
      ],
      correctAnswer:
        "Hiệu suất tốt và phù hợp với vận hành đường dài",
      explanation:
        "Đáp án đúng: Hiệu suất tốt và phù hợp với vận hành đường dài. Động cơ diesel cỡ lớn trở thành một trong những loại động cơ phổ biến nhất của tàu thương mại.",
    },

    {
      id: "science-b01-255",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Container hóa vận tải biển phát triển mạnh từ nửa sau thế kỷ XX nhờ lợi ích nào?",
      answers: [
        "Chuẩn hóa việc chuyển hàng giữa tàu, xe tải và đường sắt",
        "Loại bỏ nhu cầu cảng biển",
        "Làm tàu không cần thủy thủ",
        "Làm hàng hóa không có khối lượng",
      ],
      correctAnswer:
        "Chuẩn hóa việc chuyển hàng giữa tàu, xe tải và đường sắt",
      explanation:
        "Đáp án đúng: Chuẩn hóa việc chuyển hàng giữa tàu, xe tải và đường sắt. Container hóa làm giảm đáng kể công việc bốc dỡ riêng lẻ và thay đổi hệ thống logistics toàn cầu.",
    },

    /* ================= LỊCH SỬ HÀNG KHÔNG ================= */

    {
      id: "science-b01-256",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Anh em Wright thực hiện chuyến bay có động cơ nổi tiếng vào năm nào?",
      answers: [
        "1903",
        "1803",
        "1953",
        "2003",
      ],
      correctAnswer: "1903",
      explanation:
        "Đáp án đúng: 1903. Ngày 17/12/1903, Wright Flyer thực hiện các chuyến bay có động cơ và được điều khiển tại Kitty Hawk, Bắc Carolina.",
    },

    {
      id: "science-b01-257",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Hai anh em thực hiện chuyến bay Wright Flyer năm 1903 là ai?",
      answers: [
        "Orville và Wilbur Wright",
        "Karl và Bertha Benz",
        "Henry và Edsel Ford",
        "James Watt và Rudolf Diesel",
      ],
      correctAnswer:
        "Orville và Wilbur Wright",
      explanation:
        "Đáp án đúng: Orville và Wilbur Wright. Hai anh em Wright nghiên cứu khí động học, cánh quạt và hệ thống điều khiển để phát triển máy bay có khả năng bay được điều khiển.",
    },

    {
      id: "science-b01-258",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một đóng góp đặc biệt quan trọng của anh em Wright ngoài việc tạo động cơ là gì?",
      answers: [
        "Phát triển hệ thống điều khiển máy bay theo nhiều trục",
        "Phát minh động cơ diesel",
        "Phát minh tàu ngầm",
        "Phát minh đường sắt",
      ],
      correctAnswer:
        "Phát triển hệ thống điều khiển máy bay theo nhiều trục",
      explanation:
        "Đáp án đúng: Phát triển hệ thống điều khiển máy bay theo nhiều trục. Khả năng kiểm soát hướng và tư thế máy bay là yếu tố quan trọng giúp chuyến bay có động cơ trở nên thực dụng.",
    },

    {
      id: "science-b01-259",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Charles Lindbergh nổi tiếng với chuyến bay xuyên Đại Tây Dương một mình không dừng vào năm nào?",
      answers: [
        "1927",
        "1907",
        "1947",
        "1967",
      ],
      correctAnswer: "1927",
      explanation:
        "Đáp án đúng: 1927. Lindbergh bay từ New York tới Paris trên chiếc Spirit of St. Louis, đánh dấu một cột mốc nổi tiếng của hàng không đường dài.",
    },

    {
      id: "science-b01-260",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Frank Whittle và Hans von Ohain được biết đến với đóng góp quan trọng nào?",
      answers: [
        "Phát triển động cơ phản lực hiện đại một cách độc lập",
        "Phát minh xe đạp",
        "Phát minh tàu điện ngầm",
        "Phát minh dây an toàn",
      ],
      correctAnswer:
        "Phát triển động cơ phản lực hiện đại một cách độc lập",
      explanation:
        "Đáp án đúng: Phát triển động cơ phản lực hiện đại một cách độc lập. Whittle tại Anh và von Ohain tại Đức là hai nhân vật quan trọng trong sự hình thành động cơ turbojet.",
    },

    {
      id: "science-b01-261",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Máy bay phản lực Heinkel He 178 thực hiện chuyến bay đầu tiên vào năm nào?",
      answers: [
        "1939",
        "1919",
        "1959",
        "1979",
      ],
      correctAnswer: "1939",
      explanation:
        "Đáp án đúng: 1939. Heinkel He 178 của Đức được ghi nhận là máy bay đầu tiên bay thành công chỉ nhờ động cơ turbojet.",
    },

    {
      id: "science-b01-262",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Kỷ nguyên máy bay phản lực thương mại phát triển mạnh sau giai đoạn nào?",
      answers: [
        "Sau Chiến tranh thế giới thứ hai",
        "Sau thời La Mã",
        "Trước khi động cơ hơi nước xuất hiện",
        "Thời đồ đá",
      ],
      correctAnswer:
        "Sau Chiến tranh thế giới thứ hai",
      explanation:
        "Đáp án đúng: Sau Chiến tranh thế giới thứ hai. Công nghệ turbine khí phát triển nhanh và dần được ứng dụng rộng rãi vào hàng không dân dụng.",
    },

    {
      id: "science-b01-263",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Boeing 707 bắt đầu dịch vụ thương mại vào năm nào?",
      answers: [
        "1958",
        "1938",
        "1978",
        "1998",
      ],
      correctAnswer: "1958",
      explanation:
        "Đáp án đúng: 1958. Boeing 707 góp phần quan trọng vào việc phổ biến vận tải hành khách bằng máy bay phản lực đường dài.",
    },

    {
      id: "science-b01-264",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Boeing 747 thực hiện chuyến bay đầu tiên vào năm nào?",
      answers: [
        "1969",
        "1949",
        "1989",
        "2009",
      ],
      correctAnswer: "1969",
      explanation:
        "Đáp án đúng: 1969. Boeing 747 với thân rộng và sức chở lớn trở thành một trong những máy bay có ảnh hưởng nhất trong lịch sử hàng không thương mại.",
    },

    {
      id: "science-b01-265",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Boeing 747 tạo ra thay đổi đáng kể nào đối với hàng không dân dụng?",
      answers: [
        "Tăng mạnh khả năng chuyên chở hành khách trên các đường bay dài",
        "Loại bỏ hoàn toàn sân bay",
        "Cho phép máy bay bay vào quỹ đạo",
        "Không cần động cơ",
      ],
      correctAnswer:
        "Tăng mạnh khả năng chuyên chở hành khách trên các đường bay dài",
      explanation:
        "Đáp án đúng: Tăng mạnh khả năng chuyên chở hành khách trên các đường bay dài. Máy bay thân rộng như 747 giúp giảm chi phí trên mỗi ghế và mở rộng vận tải hàng không đại chúng.",
    },

    {
      id: "science-b01-266",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Concorde bắt đầu chở hành khách thương mại vào năm nào?",
      answers: [
        "1976",
        "1956",
        "1996",
        "2006",
      ],
      correctAnswer: "1976",
      explanation:
        "Đáp án đúng: 1976. Concorde khai thác thương mại với tốc độ siêu thanh, nhanh hơn khoảng hai lần tốc độ âm thanh trong hành trình.",
    },

    {
      id: "science-b01-267",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Concorde ngừng hoạt động thương mại vào năm nào?",
      answers: [
        "2003",
        "1993",
        "2013",
        "1983",
      ],
      correctAnswer: "2003",
      explanation:
        "Đáp án đúng: 2003. Concorde kết thúc dịch vụ thương mại sau gần ba thập niên khai thác.",
    },

    {
      id: "science-b01-268",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một cải tiến quan trọng của động cơ turbofan hiện đại so với turbojet đời đầu là gì?",
      answers: [
        "Hiệu suất nhiên liệu tốt hơn và tiếng ồn thấp hơn trong nhiều ứng dụng",
        "Không cần không khí",
        "Không cần nhiên liệu",
        "Có thể hoạt động dưới nước",
      ],
      correctAnswer:
        "Hiệu suất nhiên liệu tốt hơn và tiếng ồn thấp hơn trong nhiều ứng dụng",
      explanation:
        "Đáp án đúng: Hiệu suất nhiên liệu tốt hơn và tiếng ồn thấp hơn trong nhiều ứng dụng. Turbofan tỷ lệ bypass cao trở thành lựa chọn phổ biến cho máy bay chở khách hiện đại.",
    },

    /* ================= TRỰC THĂNG ================= */

    {
      id: "science-b01-269",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Igor Sikorsky nổi tiếng với đóng góp nào trong lịch sử hàng không?",
      answers: [
        "Phát triển trực thăng rotor đơn thực dụng",
        "Phát minh tàu cao tốc",
        "Phát minh ô tô",
        "Phát minh động cơ diesel",
      ],
      correctAnswer:
        "Phát triển trực thăng rotor đơn thực dụng",
      explanation:
        "Đáp án đúng: Phát triển trực thăng rotor đơn thực dụng. Sikorsky là một trong những nhân vật quan trọng nhất trong sự phát triển của trực thăng hiện đại.",
    },

    {
      id: "science-b01-270",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Nguyên mẫu trực thăng VS-300 của Igor Sikorsky bay thử vào khoảng năm nào?",
      answers: [
        "1939",
        "1909",
        "1969",
        "1999",
      ],
      correctAnswer: "1939",
      explanation:
        "Đáp án đúng: 1939. VS-300 trở thành một bước quan trọng trong quá trình hoàn thiện cấu hình trực thăng rotor chính và rotor đuôi.",
    },

    /* ================= CẢI TIẾN PHƯƠNG TIỆN HIỆN ĐẠI ================= */

    {
      id: "science-b01-271",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Bộ chuyển đổi xúc tác catalytic converter trở nên phổ biến trên ô tô nhằm mục đích gì?",
      answers: [
        "Giảm một số chất ô nhiễm trong khí thải",
        "Tăng số bánh xe",
        "Tạo xăng",
        "Thay thế hộp số",
      ],
      correctAnswer:
        "Giảm một số chất ô nhiễm trong khí thải",
      explanation:
        "Đáp án đúng: Giảm một số chất ô nhiễm trong khí thải. Bộ xúc tác thúc đẩy các phản ứng hóa học chuyển một số thành phần độc hại trong khí xả thành các chất ít gây hại hơn.",
    },

    {
      id: "science-b01-272",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Turbocharger trên ô tô tận dụng nguồn năng lượng nào để nén không khí nạp?",
      answers: [
        "Năng lượng của dòng khí xả",
        "Ánh sáng từ đèn pha",
        "Ma sát của lốp",
        "Năng lượng từ radio",
      ],
      correctAnswer:
        "Năng lượng của dòng khí xả",
      explanation:
        "Đáp án đúng: Năng lượng của dòng khí xả. Khí xả quay turbine, turbine nối với máy nén để đưa nhiều không khí hơn vào động cơ.",
    },

    {
      id: "science-b01-273",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một xu hướng quan trọng trong thiết kế động cơ ô tô hiện đại là downsizing kết hợp turbo nhằm mục tiêu nào?",
      answers: [
        "Giảm dung tích động cơ trong khi vẫn duy trì công suất phù hợp và cải thiện hiệu suất",
        "Tăng số bánh lên tám bánh",
        "Loại bỏ hệ thống làm mát",
        "Biến ô tô thành tàu thủy",
      ],
      correctAnswer:
        "Giảm dung tích động cơ trong khi vẫn duy trì công suất phù hợp và cải thiện hiệu suất",
      explanation:
        "Đáp án đúng: Giảm dung tích động cơ trong khi vẫn duy trì công suất phù hợp và cải thiện hiệu suất. Turbo cho phép động cơ nhỏ hơn nạp nhiều không khí khi cần công suất cao.",
    },

    {
      id: "science-b01-274",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Phanh tái sinh trở nên đặc biệt quan trọng cùng sự phát triển của loại xe nào?",
      answers: [
        "Xe hybrid và xe điện",
        "Xe ngựa",
        "Tàu buồm",
        "Xe đạp không phanh",
      ],
      correctAnswer:
        "Xe hybrid và xe điện",
      explanation:
        "Đáp án đúng: Xe hybrid và xe điện. Động cơ điện có thể hoạt động như máy phát trong quá trình giảm tốc để thu hồi một phần động năng và nạp lại pin.",
    },

    {
      id: "science-b01-275",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Một thay đổi lớn của ô tô từ cuối thế kỷ XX sang thế kỷ XXI là gì?",
      answers: [
        "Ngày càng tích hợp nhiều máy tính, cảm biến và phần mềm",
        "Quay lại sử dụng động cơ hơi nước",
        "Loại bỏ toàn bộ hệ thống điện",
        "Chuyển sang bánh xe bằng gỗ",
      ],
      correctAnswer:
        "Ngày càng tích hợp nhiều máy tính, cảm biến và phần mềm",
      explanation:
        "Đáp án đúng: Ngày càng tích hợp nhiều máy tính, cảm biến và phần mềm. Điều khiển động cơ, phanh, cân bằng, an toàn, giải trí và hỗ trợ lái ngày càng phụ thuộc vào hệ thống điện tử.",
    },

    {
      id: "science-b01-276",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Electronic Stability Control phát triển dựa trên khả năng phối hợp chủ yếu giữa những hệ thống nào?",
      answers: [
        "Cảm biến chuyển động, phanh từng bánh và điều khiển động cơ",
        "Radio và điều hòa",
        "Đèn pha và còi",
        "Ghế và cửa xe",
      ],
      correctAnswer:
        "Cảm biến chuyển động, phanh từng bánh và điều khiển động cơ",
      explanation:
        "Đáp án đúng: Cảm biến chuyển động, phanh từng bánh và điều khiển động cơ. Hệ thống điện tử có thể nhận biết xu hướng mất ổn định và can thiệp để hỗ trợ người lái.",
    },

    {
      id: "science-b01-277",
      category: "science",
      topic: "vehicles",
      difficulty: "easy",
      question: "Camera lùi trên ô tô được phát triển rộng rãi nhằm hỗ trợ thao tác nào?",
      answers: [
        "Quan sát khi lùi xe",
        "Tăng tốc",
        "Sạc pin",
        "Làm mát động cơ",
      ],
      correctAnswer:
        "Quan sát khi lùi xe",
      explanation:
        "Đáp án đúng: Quan sát khi lùi xe. Camera phía sau giúp người lái quan sát vùng mà gương hoặc mắt thường khó nhìn thấy.",
    },

    {
      id: "science-b01-278",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Cruise control thích ứng là bước phát triển từ cruise control truyền thống nhờ bổ sung khả năng nào?",
      answers: [
        "Theo dõi phương tiện phía trước và tự điều chỉnh tốc độ",
        "Biến xe thành máy bay",
        "Tự thay nhiên liệu",
        "Tự thay lốp khi chạy",
      ],
      correctAnswer:
        "Theo dõi phương tiện phía trước và tự điều chỉnh tốc độ",
      explanation:
        "Đáp án đúng: Theo dõi phương tiện phía trước và tự điều chỉnh tốc độ. Radar hoặc cảm biến khác giúp hệ thống phản ứng với tốc độ của giao thông phía trước.",
    },

    {
      id: "science-b01-279",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Sự xuất hiện của GPS đã thay đổi việc dẫn đường trên phương tiện như thế nào?",
      answers: [
        "Cho phép xác định vị trí và dẫn đường tự động theo dữ liệu bản đồ",
        "Làm phương tiện không cần người điều khiển trong mọi trường hợp",
        "Tạo nhiên liệu miễn phí",
        "Loại bỏ đường giao thông",
      ],
      correctAnswer:
        "Cho phép xác định vị trí và dẫn đường tự động theo dữ liệu bản đồ",
      explanation:
        "Đáp án đúng: Cho phép xác định vị trí và dẫn đường tự động theo dữ liệu bản đồ. Thiết bị định vị vệ tinh đã thay đổi mạnh cách tài xế, tàu biển và máy bay xác định vị trí và lập hành trình.",
    },

    {
      id: "science-b01-280",
      category: "science",
      topic: "vehicles",
      difficulty: "medium",
      question: "Xu hướng điện hóa phương tiện trong thế kỷ XXI tập trung vào thay đổi lớn nào?",
      answers: [
        "Chuyển một phần hoặc toàn bộ hệ truyền động sang sử dụng điện",
        "Chuyển tất cả phương tiện sang hơi nước",
        "Loại bỏ động cơ điện",
        "Thay bánh xe bằng chân vịt",
      ],
      correctAnswer:
        "Chuyển một phần hoặc toàn bộ hệ truyền động sang sử dụng điện",
      explanation:
        "Đáp án đúng: Chuyển một phần hoặc toàn bộ hệ truyền động sang sử dụng điện. Hybrid, plug-in hybrid và xe điện thuần túy là những cấp độ khác nhau của quá trình điện hóa phương tiện.",
    },
  ];
}



/* =====================================================
   BLOCK 2 - HÀNG KHÔNG & VŨ TRỤ
   aerospace
===================================================== */
export function generateScienceBlock2Questions(): QuizQuestion[] {
  return [
    {
      id: "science-b02-001",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Bộ phận nào của máy bay tạo ra phần lớn lực nâng?",
      answers: ["Cánh", "Bánh xe", "Đuôi đứng", "Cửa khoang"],
      correctAnswer: "Cánh",
      explanation:
        "Đáp án đúng: Cánh. Hình dạng và góc của cánh giúp tạo lực nâng khi máy bay chuyển động trong không khí.",
    },

    {
      id: "science-b02-002",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Bốn lực cơ bản tác dụng lên máy bay khi bay là gì?",
      answers: [
        "Lực nâng, trọng lực, lực đẩy và lực cản",
        "Điện, từ, nhiệt và ánh sáng",
        "Nén, kéo, xoắn và nhiệt",
        "Áp suất, điện, nhiệt và từ trường",
      ],
      correctAnswer: "Lực nâng, trọng lực, lực đẩy và lực cản",
      explanation:
        "Đáp án đúng: Lực nâng, trọng lực, lực đẩy và lực cản. Đây là bốn lực cơ bản dùng để mô tả chuyển động của máy bay.",
    },

    {
      id: "science-b02-003",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Động cơ máy bay chủ yếu tạo ra lực nào?",
      answers: ["Lực đẩy", "Trọng lực", "Lực nổi", "Lực từ"],
      correctAnswer: "Lực đẩy",
      explanation:
        "Đáp án đúng: Lực đẩy. Động cơ tạo lực đẩy giúp máy bay chuyển động về phía trước.",
    },

    {
      id: "science-b02-004",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Bộ phận nào giúp phi công điều khiển hướng quay sang trái hoặc phải quanh trục đứng?",
      answers: ["Bánh lái hướng", "Càng đáp", "Ghế ngồi", "Khoang hành lý"],
      correctAnswer: "Bánh lái hướng",
      explanation:
        "Đáp án đúng: Bánh lái hướng. Rudder thường nằm trên đuôi đứng và điều khiển chuyển động yaw.",
    },

    {
      id: "science-b02-005",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Aileron trên cánh máy bay chủ yếu dùng để điều khiển chuyển động nào?",
      answers: ["Lăn quanh trục dọc", "Tăng tốc động cơ", "Mở càng đáp", "Giảm áp suất cabin"],
      correctAnswer: "Lăn quanh trục dọc",
      explanation:
        "Đáp án đúng: Lăn quanh trục dọc. Hai aileron thay đổi lực nâng giữa hai cánh để máy bay nghiêng sang trái hoặc phải.",
    },

    {
      id: "science-b02-006",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Elevator trên đuôi máy bay chủ yếu điều khiển chuyển động nào?",
      answers: ["Chúc hoặc ngẩng mũi", "Quay bánh xe", "Tăng áp suất cabin", "Đóng cửa máy bay"],
      correctAnswer: "Chúc hoặc ngẩng mũi",
      explanation:
        "Đáp án đúng: Chúc hoặc ngẩng mũi. Elevator điều khiển chuyển động pitch của máy bay.",
    },

    {
      id: "science-b02-007",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Càng đáp của máy bay có chức năng chính nào?",
      answers: ["Hỗ trợ cất cánh, hạ cánh và di chuyển trên mặt đất", "Tạo oxy", "Tạo lực nâng chính", "Điều khiển radar"],
      correctAnswer: "Hỗ trợ cất cánh, hạ cánh và di chuyển trên mặt đất",
      explanation:
        "Đáp án đúng: Hỗ trợ cất cánh, hạ cánh và di chuyển trên mặt đất.",
    },

    {
      id: "science-b02-008",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Flap trên cánh thường được sử dụng khi nào?",
      answers: ["Cất cánh và hạ cánh", "Chỉ khi máy bay tắt động cơ", "Chỉ khi bay trong vũ trụ", "Chỉ khi đỗ"],
      correctAnswer: "Cất cánh và hạ cánh",
      explanation:
        "Đáp án đúng: Cất cánh và hạ cánh. Flap giúp tăng lực nâng và lực cản ở tốc độ thấp.",
    },

    {
      id: "science-b02-009",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Buồng lái của máy bay được gọi là gì?",
      answers: ["Cockpit", "Cabin", "Hangar", "Runway"],
      correctAnswer: "Cockpit",
      explanation:
        "Đáp án đúng: Cockpit. Đây là khu vực phi công điều khiển máy bay.",
    },

    {
      id: "science-b02-010",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Đường dành cho máy bay cất và hạ cánh tại sân bay gọi là gì?",
      answers: ["Đường băng", "Đường ray", "Đường cao tốc", "Đường hầm"],
      correctAnswer: "Đường băng",
      explanation:
        "Đáp án đúng: Đường băng. Máy bay sử dụng runway để tăng tốc cất cánh hoặc giảm tốc sau khi hạ cánh.",
    },

    {
      id: "science-b02-011",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Động cơ turbojet tạo lực đẩy chủ yếu bằng cách nào?",
      answers: [
        "Đẩy dòng khí tốc độ cao về phía sau",
        "Quay bánh xe",
        "Đẩy nước xuống dưới",
        "Sử dụng từ trường Trái Đất",
      ],
      correctAnswer: "Đẩy dòng khí tốc độ cao về phía sau",
      explanation:
        "Đáp án đúng: Đẩy dòng khí tốc độ cao về phía sau. Phản lực của dòng khí tạo lực đẩy máy bay về phía trước.",
    },

    {
      id: "science-b02-012",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Trong động cơ phản lực, máy nén có nhiệm vụ gì?",
      answers: ["Nén không khí trước khi vào buồng đốt", "Làm bánh xe quay", "Làm lạnh cabin", "Điều khiển cánh"],
      correctAnswer: "Nén không khí trước khi vào buồng đốt",
      explanation:
        "Đáp án đúng: Nén không khí trước khi vào buồng đốt.",
    },

    {
      id: "science-b02-013",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Nhiên liệu được đốt cháy chủ yếu ở bộ phận nào của động cơ turbine khí?",
      answers: ["Buồng đốt", "Máy nén", "Cánh máy bay", "Càng đáp"],
      correctAnswer: "Buồng đốt",
      explanation:
        "Đáp án đúng: Buồng đốt. Không khí nén được trộn với nhiên liệu rồi đốt cháy tại đây.",
    },

    {
      id: "science-b02-014",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Turbine trong động cơ phản lực lấy năng lượng chủ yếu từ đâu?",
      answers: ["Dòng khí nóng sau quá trình cháy", "Bánh xe", "Pin điện thoại", "Ánh sáng Mặt Trời"],
      correctAnswer: "Dòng khí nóng sau quá trình cháy",
      explanation:
        "Đáp án đúng: Dòng khí nóng sau quá trình cháy. Dòng khí làm turbine quay và turbine kéo máy nén.",
    },

    {
      id: "science-b02-015",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Loại động cơ phản lực nào được sử dụng rất phổ biến trên máy bay chở khách hiện đại?",
      answers: ["Turbofan", "Động cơ hơi nước", "Động cơ Stirling", "Động cơ tên lửa rắn"],
      correctAnswer: "Turbofan",
      explanation:
        "Đáp án đúng: Turbofan. Động cơ turbofan có hiệu suất tốt và phù hợp với máy bay chở khách.",
    },

    {
      id: "science-b02-016",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Máy bay chở khách phản lực thường bay hành trình ở độ cao khoảng nào?",
      answers: ["9-12 km", "100-200 m", "50-60 km", "500 km"],
      correctAnswer: "9-12 km",
      explanation:
        "Đáp án đúng: 9-12 km. Nhiều chuyến bay thương mại hành trình ở khoảng 30.000-40.000 feet.",
    },

    {
      id: "science-b02-017",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tốc độ hành trình của nhiều máy bay chở khách phản lực thường vào khoảng nào?",
      answers: ["800-950 km/h", "80-100 km/h", "2.000-3.000 km/h", "20 km/h"],
      correctAnswer: "800-950 km/h",
      explanation:
        "Đáp án đúng: 800-950 km/h. Tốc độ cụ thể phụ thuộc loại máy bay và điều kiện bay.",
    },

    {
      id: "science-b02-018",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Mach 1 có nghĩa là gì?",
      answers: ["Xấp xỉ tốc độ âm thanh", "Tốc độ ánh sáng", "1 km/h", "1 vòng Trái Đất mỗi giây"],
      correctAnswer: "Xấp xỉ tốc độ âm thanh",
      explanation:
        "Đáp án đúng: Xấp xỉ tốc độ âm thanh. Giá trị vận tốc thực tế của Mach 1 thay đổi theo điều kiện khí quyển.",
    },

    {
      id: "science-b02-019",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Máy bay bay nhanh hơn Mach 1 được gọi là gì?",
      answers: ["Máy bay siêu thanh", "Máy bay dưới âm", "Khinh khí cầu", "Tàu lượn"],
      correctAnswer: "Máy bay siêu thanh",
      explanation:
        "Đáp án đúng: Máy bay siêu thanh. Supersonic là vùng tốc độ lớn hơn tốc độ âm thanh.",
    },

    {
      id: "science-b02-020",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Sonic boom thường liên quan đến hiện tượng nào?",
      answers: ["Vật thể bay siêu thanh", "Máy bay đang đỗ", "Xe đạp chạy chậm", "Vệ tinh đứng yên"],
      correctAnswer: "Vật thể bay siêu thanh",
      explanation:
        "Đáp án đúng: Vật thể bay siêu thanh. Sóng xung kích do vật thể chuyển động nhanh hơn âm thanh có thể tạo tiếng nổ âm thanh.",
    },

    /* ================= TÊN LỬA ================= */

    {
      id: "science-b02-021",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tên lửa tạo lực đẩy dựa chủ yếu trên nguyên lý nào?",
      answers: ["Đẩy khí về phía sau để nhận phản lực về phía trước", "Dựa vào bánh xe", "Dựa vào lực nổi của nước", "Dựa vào cánh quạt gió"],
      correctAnswer: "Đẩy khí về phía sau để nhận phản lực về phía trước",
      explanation:
        "Đáp án đúng: Đẩy khí về phía sau để nhận phản lực về phía trước. Đây là ứng dụng của định luật III Newton.",
    },

    {
      id: "science-b02-022",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tên lửa có thể hoạt động trong chân không không?",
      answers: ["Có", "Không", "Chỉ khi có gió", "Chỉ khi có oxy bên ngoài"],
      correctAnswer: "Có",
      explanation:
        "Đáp án đúng: Có. Tên lửa mang theo cả nhiên liệu và chất oxy hóa cần thiết cho quá trình cháy.",
    },

    {
      id: "science-b02-023",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Vì sao động cơ phản lực thông thường của máy bay không hoạt động giống tên lửa trong chân không?",
      answers: ["Nó cần lấy không khí từ khí quyển", "Nó cần đường ray", "Nó cần nước biển", "Nó không sử dụng nhiên liệu"],
      correctAnswer: "Nó cần lấy không khí từ khí quyển",
      explanation:
        "Đáp án đúng: Nó cần lấy không khí từ khí quyển. Động cơ phản lực hút không khí bên ngoài, trong khi tên lửa mang chất oxy hóa theo.",
    },

    {
      id: "science-b02-024",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Hai thành phần cơ bản cần cho quá trình cháy trong nhiều động cơ tên lửa hóa học là gì?",
      answers: ["Nhiên liệu và chất oxy hóa", "Nước và muối", "Nitơ và cát", "Sắt và đồng"],
      correctAnswer: "Nhiên liệu và chất oxy hóa",
      explanation:
        "Đáp án đúng: Nhiên liệu và chất oxy hóa. Phản ứng giữa chúng giải phóng năng lượng tạo khí nóng tốc độ cao.",
    },

    {
      id: "science-b02-025",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Bộ phận hình chuông ở phía dưới nhiều động cơ tên lửa gọi là gì?",
      answers: ["Vòi phun", "Radar", "Cánh quạt", "Máy nén"],
      correctAnswer: "Vòi phun",
      explanation:
        "Đáp án đúng: Vòi phun. Vòi phun giúp biến năng lượng của khí nóng thành dòng khí có vận tốc rất cao.",
    },

    {
      id: "science-b02-026",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tên lửa nhiều tầng có ưu điểm quan trọng nào?",
      answers: ["Có thể loại bỏ phần khối lượng không còn cần thiết trong quá trình bay", "Không cần nhiên liệu", "Không chịu trọng lực", "Không cần động cơ"],
      correctAnswer: "Có thể loại bỏ phần khối lượng không còn cần thiết trong quá trình bay",
      explanation:
        "Đáp án đúng: Có thể loại bỏ phần khối lượng không còn cần thiết trong quá trình bay. Các tầng đã hết nhiên liệu có thể được tách ra.",
    },

    {
      id: "science-b02-027",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tầng đầu của tên lửa thường có nhiệm vụ chính nào?",
      answers: ["Tạo lực đẩy rất lớn trong giai đoạn đầu", "Chụp ảnh hành khách", "Phát sóng truyền hình", "Tạo mưa"],
      correctAnswer: "Tạo lực đẩy rất lớn trong giai đoạn đầu",
      explanation:
        "Đáp án đúng: Tạo lực đẩy rất lớn trong giai đoạn đầu để nâng phương tiện khỏi mặt đất và tăng tốc.",
    },

    {
      id: "science-b02-028",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tốc độ quỹ đạo thấp quanh Trái Đất vào khoảng bao nhiêu?",
      answers: ["Khoảng 7,8 km/s", "Khoảng 78 m/s", "Khoảng 780 km/s", "Khoảng 10 m/s"],
      correctAnswer: "Khoảng 7,8 km/s",
      explanation:
        "Đáp án đúng: Khoảng 7,8 km/s. Giá trị cụ thể phụ thuộc độ cao của quỹ đạo.",
    },

    {
      id: "science-b02-029",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "7,8 km/s tương đương xấp xỉ bao nhiêu km/h?",
      answers: ["28.000 km/h", "2.800 km/h", "280 km/h", "280.000 km/h"],
      correctAnswer: "28.000 km/h",
      explanation:
        "Đáp án đúng: 28.000 km/h. Đây là mức tốc độ điển hình để duy trì quỹ đạo thấp quanh Trái Đất.",
    },

    {
      id: "science-b02-030",
      category: "science",
      topic: "aerospace",
      difficulty: "hard",
      question: "Vận tốc thoát khỏi Trái Đất tại gần bề mặt xấp xỉ bao nhiêu?",
      answers: ["11,2 km/s", "1,12 km/s", "112 m/s", "112 km/s"],
      correctAnswer: "11,2 km/s",
      explanation:
        "Đáp án đúng: 11,2 km/s. Đây là vận tốc thoát lý tưởng tại bề mặt nếu bỏ qua khí quyển và các yếu tố khác.",
    },

    /* ================= VỆ TINH ================= */

    {
      id: "science-b02-031",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Vệ tinh nhân tạo là gì?",
      answers: ["Vật thể do con người đưa vào quỹ đạo", "Một loại máy bay", "Một ngôi sao", "Một đám mây"],
      correctAnswer: "Vật thể do con người đưa vào quỹ đạo",
      explanation:
        "Đáp án đúng: Vật thể do con người đưa vào quỹ đạo.",
    },

    {
      id: "science-b02-032",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Vệ tinh nhân tạo đầu tiên của loài người là gì?",
      answers: ["Sputnik 1", "Apollo 11", "Voyager 1", "Hubble"],
      correctAnswer: "Sputnik 1",
      explanation:
        "Đáp án đúng: Sputnik 1. Liên Xô phóng Sputnik 1 vào năm 1957.",
    },

    {
      id: "science-b02-033",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Sputnik 1 được phóng vào năm nào?",
      answers: ["1957", "1947", "1967", "1977"],
      correctAnswer: "1957",
      explanation:
        "Đáp án đúng: 1957. Sự kiện này đánh dấu một cột mốc mở đầu kỷ nguyên không gian.",
    },

    {
      id: "science-b02-034",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Vệ tinh GPS chủ yếu giúp thực hiện chức năng nào?",
      answers: ["Định vị và dẫn đường", "Tạo oxy", "Tạo nhiên liệu", "Thay đổi trọng lực"],
      correctAnswer: "Định vị và dẫn đường",
      explanation:
        "Đáp án đúng: Định vị và dẫn đường. Máy thu sử dụng tín hiệu từ nhiều vệ tinh để xác định vị trí.",
    },

    {
      id: "science-b02-035",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Vệ tinh khí tượng được sử dụng chủ yếu để làm gì?",
      answers: ["Quan sát thời tiết và khí quyển", "Sản xuất ô tô", "Khoan dầu", "Điều khiển tàu ngầm"],
      correctAnswer: "Quan sát thời tiết và khí quyển",
      explanation:
        "Đáp án đúng: Quan sát thời tiết và khí quyển. Dữ liệu vệ tinh rất quan trọng đối với dự báo thời tiết.",
    },

    {
      id: "science-b02-036",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Vệ tinh địa tĩnh có đặc điểm nổi bật nào khi quan sát từ mặt đất?",
      answers: ["Có vẻ đứng gần như cố định trên một vị trí", "Bay qua mỗi giây", "Luôn rơi xuống đất", "Không chuyển động quanh Trái Đất"],
      correctAnswer: "Có vẻ đứng gần như cố định trên một vị trí",
      explanation:
        "Đáp án đúng: Có vẻ đứng gần như cố định trên một vị trí. Chu kỳ quỹ đạo của nó phù hợp với tốc độ quay của Trái Đất.",
    },

    {
      id: "science-b02-037",
      category: "science",
      topic: "aerospace",
      difficulty: "hard",
      question: "Vệ tinh địa tĩnh thường nằm ở độ cao xấp xỉ bao nhiêu so với xích đạo?",
      answers: ["35.786 km", "3.578 km", "358 km", "358.000 km"],
      correctAnswer: "35.786 km",
      explanation:
        "Đáp án đúng: 35.786 km. Đây là độ cao quỹ đạo địa tĩnh điển hình phía trên xích đạo.",
    },

    {
      id: "science-b02-038",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "ISS hoạt động chủ yếu ở loại quỹ đạo nào?",
      answers: ["Quỹ đạo Trái Đất thấp", "Quỹ đạo địa tĩnh", "Quỹ đạo quanh Mặt Trời", "Quỹ đạo quanh Sao Hỏa"],
      correctAnswer: "Quỹ đạo Trái Đất thấp",
      explanation:
        "Đáp án đúng: Quỹ đạo Trái Đất thấp. ISS bay ở độ cao khoảng vài trăm kilomet.",
    },

    {
      id: "science-b02-039",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "ISS hoàn thành một vòng quanh Trái Đất trong khoảng bao lâu?",
      answers: ["Khoảng 90 phút", "24 giờ", "30 ngày", "1 năm"],
      correctAnswer: "Khoảng 90 phút",
      explanation:
        "Đáp án đúng: Khoảng 90 phút. ISS di chuyển với tốc độ khoảng 28.000 km/h.",
    },

    {
      id: "science-b02-040",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "ISS là viết tắt của tên nào?",
      answers: ["Trạm Vũ trụ Quốc tế", "Hệ thống vệ tinh Internet", "Trạm Mặt Trăng Quốc tế", "Hệ thống an toàn hàng không"],
      correctAnswer: "Trạm Vũ trụ Quốc tế",
      explanation:
        "Đáp án đúng: Trạm Vũ trụ Quốc tế.",
    },

    /* ================= KHÔNG GIAN & TÀU VŨ TRỤ ================= */

    {
      id: "science-b02-041",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Người đầu tiên bay vào không gian là ai?",
      answers: ["Yuri Gagarin", "Neil Armstrong", "Buzz Aldrin", "John Glenn"],
      correctAnswer: "Yuri Gagarin",
      explanation:
        "Đáp án đúng: Yuri Gagarin. Ông thực hiện chuyến bay Vostok 1 năm 1961.",
    },

    {
      id: "science-b02-042",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Yuri Gagarin bay vào không gian vào năm nào?",
      answers: ["1961", "1951", "1971", "1981"],
      correctAnswer: "1961",
      explanation:
        "Đáp án đúng: 1961. Chuyến bay Vostok 1 diễn ra ngày 12/4/1961.",
    },

    {
      id: "science-b02-043",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Người đầu tiên bước lên Mặt Trăng là ai?",
      answers: ["Neil Armstrong", "Yuri Gagarin", "Alan Shepard", "John Glenn"],
      correctAnswer: "Neil Armstrong",
      explanation:
        "Đáp án đúng: Neil Armstrong. Ông bước lên bề mặt Mặt Trăng trong nhiệm vụ Apollo 11.",
    },

    {
      id: "science-b02-044",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Apollo 11 đưa con người lên Mặt Trăng vào năm nào?",
      answers: ["1969", "1959", "1979", "1989"],
      correctAnswer: "1969",
      explanation:
        "Đáp án đúng: 1969. Apollo 11 hạ cánh xuống Mặt Trăng tháng 7/1969.",
    },

    {
      id: "science-b02-045",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Hai phi hành gia Apollo 11 bước trên bề mặt Mặt Trăng là ai?",
      answers: ["Neil Armstrong và Buzz Aldrin", "Armstrong và Gagarin", "Aldrin và Glenn", "Gagarin và Glenn"],
      correctAnswer: "Neil Armstrong và Buzz Aldrin",
      explanation:
        "Đáp án đúng: Neil Armstrong và Buzz Aldrin. Michael Collins ở lại trên module chỉ huy trên quỹ đạo Mặt Trăng.",
    },

    {
      id: "science-b02-046",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tên lửa đưa Apollo 11 lên không gian là loại nào?",
      answers: ["Saturn V", "Falcon 1", "V-2", "Soyuz"],
      correctAnswer: "Saturn V",
      explanation:
        "Đáp án đúng: Saturn V. Đây là tên lửa hạng nặng được sử dụng trong chương trình Apollo.",
    },

    {
      id: "science-b02-047",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Saturn V cao xấp xỉ bao nhiêu?",
      answers: ["111 mét", "11 mét", "51 mét", "211 mét"],
      correctAnswer: "111 mét",
      explanation:
        "Đáp án đúng: 111 mét. Saturn V là một trong những tên lửa lớn và mạnh nhất từng được đưa vào hoạt động.",
    },

    {
      id: "science-b02-048",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tàu thăm dò Voyager 1 được phóng vào năm nào?",
      answers: ["1977", "1967", "1987", "1997"],
      correctAnswer: "1977",
      explanation:
        "Đáp án đúng: 1977. Voyager 1 được phóng để nghiên cứu các hành tinh ngoài và sau đó tiếp tục hành trình ra xa.",
    },

    {
      id: "science-b02-049",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Voyager 1 đã bay qua gần hai hành tinh lớn nào?",
      answers: ["Sao Mộc và Sao Thổ", "Sao Kim và Sao Hỏa", "Sao Thủy và Trái Đất", "Sao Hỏa và Sao Hải Vương"],
      correctAnswer: "Sao Mộc và Sao Thổ",
      explanation:
        "Đáp án đúng: Sao Mộc và Sao Thổ. Voyager 1 thực hiện các lần bay qua hai hành tinh này trước khi tiếp tục ra ngoài Hệ Mặt Trời.",
    },

    {
      id: "science-b02-050",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Kính thiên văn không gian Hubble được phóng vào năm nào?",
      answers: ["1990", "1970", "1980", "2000"],
      correctAnswer: "1990",
      explanation:
        "Đáp án đúng: 1990. Hubble hoạt động trên quỹ đạo Trái Đất và thực hiện nhiều quan sát thiên văn quan trọng.",
    },

    {
      id: "science-b02-051",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tại sao kính thiên văn đặt ngoài không gian có lợi thế lớn?",
      answers: ["Không bị khí quyển Trái Đất làm nhiễu theo cùng cách như kính dưới mặt đất", "Không cần ánh sáng", "Có thể nhìn xuyên mọi vật", "Không cần nguồn điện"],
      correctAnswer: "Không bị khí quyển Trái Đất làm nhiễu theo cùng cách như kính dưới mặt đất",
      explanation:
        "Đáp án đúng: Không bị khí quyển Trái Đất làm nhiễu theo cùng cách như kính dưới mặt đất.",
    },

    {
      id: "science-b02-052",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tàu con thoi Space Shuttle thực hiện chuyến bay đầu tiên vào năm nào?",
      answers: ["1981", "1961", "1971", "1991"],
      correctAnswer: "1981",
      explanation:
        "Đáp án đúng: 1981. Columbia thực hiện nhiệm vụ STS-1, chuyến bay đầu tiên của chương trình Space Shuttle.",
    },

    {
      id: "science-b02-053",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Điểm đặc biệt của tàu con thoi Space Shuttle là gì?",
      answers: ["Orbiter có thể tái sử dụng và hạ cánh như tàu lượn", "Toàn bộ tên lửa được dùng một lần", "Không cần tên lửa khi phóng", "Có thể bay bằng cánh quạt trong vũ trụ"],
      correctAnswer: "Orbiter có thể tái sử dụng và hạ cánh như tàu lượn",
      explanation:
        "Đáp án đúng: Orbiter có thể tái sử dụng và hạ cánh như tàu lượn.",
    },

    {
      id: "science-b02-054",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Chương trình Space Shuttle kết thúc vào năm nào?",
      answers: ["2011", "2001", "2021", "1991"],
      correctAnswer: "2011",
      explanation:
        "Đáp án đúng: 2011. Nhiệm vụ STS-135 của Atlantis là chuyến bay cuối cùng của chương trình.",
    },

    {
      id: "science-b02-055",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Rover là tên thường dùng cho loại phương tiện nào trong thám hiểm không gian?",
      answers: ["Xe tự hành trên bề mặt thiên thể", "Máy bay chở khách", "Tên lửa đẩy", "Vệ tinh địa tĩnh"],
      correctAnswer: "Xe tự hành trên bề mặt thiên thể",
      explanation:
        "Đáp án đúng: Xe tự hành trên bề mặt thiên thể. Rover có thể di chuyển để nghiên cứu nhiều khu vực khác nhau.",
    },

    {
      id: "science-b02-056",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Curiosity là xe tự hành đang nghiên cứu thiên thể nào?",
      answers: ["Sao Hỏa", "Mặt Trăng", "Sao Kim", "Sao Thủy"],
      correctAnswer: "Sao Hỏa",
      explanation:
        "Đáp án đúng: Sao Hỏa. Curiosity hạ cánh xuống Sao Hỏa năm 2012.",
    },

    {
      id: "science-b02-057",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Perseverance hạ cánh xuống Sao Hỏa vào năm nào?",
      answers: ["2021", "2011", "2001", "1991"],
      correctAnswer: "2021",
      explanation:
        "Đáp án đúng: 2021. Perseverance hạ cánh tại miệng hố Jezero.",
    },

    {
      id: "science-b02-058",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Ingenuity là phương tiện đặc biệt nào được đưa tới Sao Hỏa?",
      answers: ["Trực thăng nhỏ", "Tàu ngầm", "Tàu hỏa", "Khinh khí cầu chở người"],
      correctAnswer: "Trực thăng nhỏ",
      explanation:
        "Đáp án đúng: Trực thăng nhỏ. Ingenuity được đưa tới Sao Hỏa cùng Perseverance.",
    },

    {
      id: "science-b02-059",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Ingenuity tạo dấu mốc nào vào năm 2021?",
      answers: ["Thực hiện chuyến bay có động cơ được điều khiển đầu tiên trên một hành tinh khác", "Đưa người lên Sao Hỏa", "Bay tới Sao Mộc", "Rời Hệ Mặt Trời"],
      correctAnswer: "Thực hiện chuyến bay có động cơ được điều khiển đầu tiên trên một hành tinh khác",
      explanation:
        "Đáp án đúng: Thực hiện chuyến bay có động cơ được điều khiển đầu tiên trên một hành tinh khác.",
    },

    {
      id: "science-b02-060",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tín hiệu vô tuyến từ Trái Đất tới Sao Hỏa có truyền đến tức thời không?",
      answers: ["Không, thường mất vài phút đến hơn 20 phút một chiều tùy vị trí", "Có, luôn tức thời", "Luôn mất đúng 1 giây", "Luôn mất đúng 24 giờ"],
      correctAnswer: "Không, thường mất vài phút đến hơn 20 phút một chiều tùy vị trí",
      explanation:
        "Đáp án đúng: Không, thường mất vài phút đến hơn 20 phút một chiều tùy vị trí. Sóng vô tuyến truyền với tốc độ ánh sáng nhưng khoảng cách giữa hai hành tinh rất lớn.",
    },

    /* ================= QUỸ ĐẠO - TRỌNG LỰC ================= */

    {
      id: "science-b02-061",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Vệ tinh ở quỹ đạo có phải hoàn toàn không chịu lực hấp dẫn của Trái Đất không?",
      answers: ["Không", "Có", "Chỉ vào ban đêm", "Chỉ khi có Mặt Trời"],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Chính lực hấp dẫn của Trái Đất góp phần giữ vệ tinh chuyển động trên quỹ đạo.",
    },

    {
      id: "science-b02-062",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Vì sao phi hành gia trên ISS có cảm giác gần như không trọng lượng?",
      answers: ["ISS và phi hành gia cùng ở trạng thái rơi tự do quanh Trái Đất", "Ngoài khí quyển không có hấp dẫn", "ISS tạo phản trọng lực", "Mặt Trăng hút hết trọng lực"],
      correctAnswer: "ISS và phi hành gia cùng ở trạng thái rơi tự do quanh Trái Đất",
      explanation:
        "Đáp án đúng: ISS và phi hành gia cùng ở trạng thái rơi tự do quanh Trái Đất. Hiện tượng này thường được gọi là vi trọng lực.",
    },

    {
      id: "science-b02-063",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Nếu vệ tinh ở quỹ đạo thấp bị giảm tốc đáng kể, điều gì có thể xảy ra?",
      answers: ["Quỹ đạo hạ thấp và cuối cùng có thể rơi vào khí quyển", "Bay nhanh ra khỏi thiên hà", "Biến thành sao", "Ngừng chịu hấp dẫn"],
      correctAnswer: "Quỹ đạo hạ thấp và cuối cùng có thể rơi vào khí quyển",
      explanation:
        "Đáp án đúng: Quỹ đạo hạ thấp và cuối cùng có thể rơi vào khí quyển.",
    },

    {
      id: "science-b02-064",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Quỹ đạo là kết quả của sự kết hợp chủ yếu giữa yếu tố nào?",
      answers: ["Chuyển động ngang và lực hấp dẫn", "Âm thanh và ánh sáng", "Điện và nhiệt", "Gió và mưa"],
      correctAnswer: "Chuyển động ngang và lực hấp dẫn",
      explanation:
        "Đáp án đúng: Chuyển động ngang và lực hấp dẫn. Vật thể liên tục rơi về phía thiên thể nhưng chuyển động ngang đủ nhanh để liên tục 'trượt' quanh nó.",
    },

    {
      id: "science-b02-065",
      category: "science",
      topic: "aerospace",
      difficulty: "hard",
      question: "Quỹ đạo càng thấp quanh Trái Đất thì vệ tinh thường phải chuyển động như thế nào?",
      answers: ["Nhanh hơn", "Chậm hơn", "Đứng yên", "Không có quy luật"],
      correctAnswer: "Nhanh hơn",
      explanation:
        "Đáp án đúng: Nhanh hơn. Trong quỹ đạo tròn, quỹ đạo thấp hơn có vận tốc quỹ đạo lớn hơn.",
    },

    /* ================= TÊN LỬA HIỆN ĐẠI ================= */

    {
      id: "science-b02-066",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tên lửa tái sử dụng được phát triển chủ yếu nhằm lợi ích nào?",
      answers: ["Có thể sử dụng lại một phần phần cứng và giảm chi phí tiềm năng", "Loại bỏ trọng lực", "Không cần nhiên liệu", "Không cần bệ phóng"],
      correctAnswer: "Có thể sử dụng lại một phần phần cứng và giảm chi phí tiềm năng",
      explanation:
        "Đáp án đúng: Có thể sử dụng lại một phần phần cứng và giảm chi phí tiềm năng.",
    },

    {
      id: "science-b02-067",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Một tầng tên lửa muốn hạ cánh thẳng đứng bằng động cơ phải làm gì trước khi chạm đất?",
      answers: ["Giảm vận tốc bằng lực đẩy của động cơ", "Tăng tốc tối đa", "Tắt mọi hệ thống từ rất sớm", "Mở cánh máy bay chở khách"],
      correctAnswer: "Giảm vận tốc bằng lực đẩy của động cơ",
      explanation:
        "Đáp án đúng: Giảm vận tốc bằng lực đẩy của động cơ. Tầng tên lửa phải kiểm soát hướng và tốc độ rất chính xác.",
    },

    {
      id: "science-b02-068",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tấm chắn nhiệt trên tàu vũ trụ có vai trò đặc biệt quan trọng khi nào?",
      answers: ["Khi tái nhập khí quyển", "Khi đỗ trên bệ phóng", "Khi phi hành gia ăn", "Khi vệ tinh chụp ảnh"],
      correctAnswer: "Khi tái nhập khí quyển",
      explanation:
        "Đáp án đúng: Khi tái nhập khí quyển. Phương tiện phải chịu nhiệt độ rất cao do tương tác mạnh với khí quyển ở tốc độ lớn.",
    },

    {
      id: "science-b02-069",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tại sao tàu vũ trụ không thể đơn giản lao thẳng vào khí quyển với tốc độ quỹ đạo mà không có bảo vệ nhiệt?",
      answers: ["Quá trình tái nhập tạo ra tải nhiệt cực lớn", "Không khí không có trọng lượng", "Tàu sẽ mất màu sơn ngay lập tức", "Radio sẽ tự tắt"],
      correctAnswer: "Quá trình tái nhập tạo ra tải nhiệt cực lớn",
      explanation:
        "Đáp án đúng: Quá trình tái nhập tạo ra tải nhiệt cực lớn. Tấm chắn nhiệt và quỹ đạo tái nhập được thiết kế để quản lý năng lượng rất lớn này.",
    },

    {
      id: "science-b02-070",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Capsule chở người thường sử dụng hệ thống nào để giảm tốc cuối cùng khi trở về Trái Đất?",
      answers: ["Dù", "Cánh quạt bàn", "Bánh xe tăng", "Buồm"],
      correctAnswer: "Dù",
      explanation:
        "Đáp án đúng: Dù. Nhiều capsule sử dụng một hoặc nhiều tầng dù để giảm tốc trước khi tiếp đất hoặc xuống biển.",
    },

    /* ================= SỰ SỐNG TRONG KHÔNG GIAN ================= */

    {
      id: "science-b02-071",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Trong tàu vũ trụ có người, hệ thống hỗ trợ sự sống phải cung cấp thứ quan trọng nào?",
      answers: ["Oxy", "Xăng", "Than đá", "Nước biển"],
      correctAnswer: "Oxy",
      explanation:
        "Đáp án đúng: Oxy. Phi hành gia cần môi trường có thành phần khí và áp suất phù hợp để sống.",
    },

    {
      id: "science-b02-072",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Ngoài cung cấp oxy, hệ thống hỗ trợ sự sống còn phải loại bỏ khí nào do con người thở ra?",
      answers: ["CO2", "Helium", "Neon", "Argon hoàn toàn"],
      correctAnswer: "CO2",
      explanation:
        "Đáp án đúng: CO2. Carbon dioxide phải được kiểm soát để không tích tụ đến mức nguy hiểm.",
    },

    {
      id: "science-b02-073",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Nước trên trạm vũ trụ có thể được xử lý và tái chế nhằm mục đích gì?",
      answers: ["Giảm lượng nước phải vận chuyển từ Trái Đất", "Tăng trọng lượng trạm", "Tạo trọng lực", "Tăng tốc độ quỹ đạo"],
      correctAnswer: "Giảm lượng nước phải vận chuyển từ Trái Đất",
      explanation:
        "Đáp án đúng: Giảm lượng nước phải vận chuyển từ Trái Đất. Tái chế tài nguyên rất quan trọng đối với nhiệm vụ không gian dài ngày.",
    },

    {
      id: "science-b02-074",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Bộ đồ phi hành gia khi hoạt động ngoài tàu phải cung cấp chức năng quan trọng nào?",
      answers: ["Áp suất và oxy thích hợp", "Xăng cho tên lửa", "Lực hấp dẫn nhân tạo hoàn chỉnh", "Không khí từ môi trường ngoài"],
      correctAnswer: "Áp suất và oxy thích hợp",
      explanation:
        "Đáp án đúng: Áp suất và oxy thích hợp. Không gian gần như chân không nên bộ đồ phải hoạt động như một hệ thống hỗ trợ sự sống cá nhân.",
    },

    {
      id: "science-b02-075",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Một nguy cơ đối với phi hành gia ngoài từ trường bảo vệ mạnh của Trái Đất là gì?",
      answers: ["Bức xạ không gian", "Sóng biển", "Mưa trên Mặt Trăng", "Sấm sét trong chân không"],
      correctAnswer: "Bức xạ không gian",
      explanation:
        "Đáp án đúng: Bức xạ không gian. Đây là một trong những thách thức lớn đối với các nhiệm vụ dài ngày ngoài quỹ đạo thấp.",
    },

    /* ================= LỊCH SỬ HÀNG KHÔNG - VŨ TRỤ ================= */

    {
      id: "science-b02-076",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Khinh khí cầu chở người đầu tiên thành công vào năm 1783 gắn liền với hai anh em nào?",
      answers: ["Montgolfier", "Wright", "Benz", "Lumière"],
      correctAnswer: "Montgolfier",
      explanation:
        "Đáp án đúng: Montgolfier. Anh em Joseph-Michel và Jacques-Étienne Montgolfier có vai trò quan trọng trong sự phát triển khinh khí cầu nóng.",
    },

    {
      id: "science-b02-077",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Otto Lilienthal nổi tiếng trong lịch sử hàng không nhờ nghiên cứu loại phương tiện nào?",
      answers: ["Tàu lượn", "Tên lửa", "Trực thăng phản lực", "Vệ tinh"],
      correctAnswer: "Tàu lượn",
      explanation:
        "Đáp án đúng: Tàu lượn. Những chuyến bay thử nghiệm của Lilienthal cuối thế kỷ XIX đóng góp kiến thức quan trọng về khí động học.",
    },

    {
      id: "science-b02-078",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Robert H. Goddard thực hiện vụ phóng tên lửa nhiên liệu lỏng thành công đầu tiên vào năm nào?",
      answers: ["1926", "1906", "1946", "1966"],
      correctAnswer: "1926",
      explanation:
        "Đáp án đúng: 1926. Công trình của Goddard đóng vai trò quan trọng trong sự phát triển tên lửa hiện đại.",
    },

    {
      id: "science-b02-079",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tên lửa V-2 trong thập niên 1940 có ý nghĩa công nghệ nào?",
      answers: ["Là một bước phát triển lớn của tên lửa đạn đạo nhiên liệu lỏng", "Là vệ tinh đầu tiên", "Là máy bay chở khách đầu tiên", "Là trực thăng đầu tiên"],
      correctAnswer: "Là một bước phát triển lớn của tên lửa đạn đạo nhiên liệu lỏng",
      explanation:
        "Đáp án đúng: Là một bước phát triển lớn của tên lửa đạn đạo nhiên liệu lỏng. Công nghệ tên lửa sau chiến tranh tiếp tục phát triển mạnh cho các chương trình không gian.",
    },

    {
      id: "science-b02-080",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Chuck Yeager nổi tiếng với cột mốc hàng không nào vào năm 1947?",
      answers: ["Bay có điều khiển vượt tốc độ âm thanh", "Bay lên Mặt Trăng", "Phóng vệ tinh đầu tiên", "Phát minh trực thăng"],
      correctAnswer: "Bay có điều khiển vượt tốc độ âm thanh",
      explanation:
        "Đáp án đúng: Bay có điều khiển vượt tốc độ âm thanh. Yeager thực hiện chuyến bay lịch sử bằng Bell X-1.",
    },

    {
      id: "science-b02-081",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Bell X-1 gắn với cột mốc nào?",
      answers: ["Máy bay có người lái đầu tiên được xác nhận vượt Mach 1 trong bay có điều khiển", "Máy bay đầu tiên lên Mặt Trăng", "Máy bay điện đầu tiên", "Máy bay đầu tiên có bánh xe"],
      correctAnswer: "Máy bay có người lái đầu tiên được xác nhận vượt Mach 1 trong bay có điều khiển",
      explanation:
        "Đáp án đúng: Máy bay có người lái đầu tiên được xác nhận vượt Mach 1 trong bay có điều khiển.",
    },

    {
      id: "science-b02-082",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Sputnik 1 năm 1957 mở đầu giai đoạn thường được gọi là gì?",
      answers: ["Kỷ nguyên không gian", "Kỷ băng hà", "Thời đồ đá", "Kỷ nguyên hơi nước"],
      correctAnswer: "Kỷ nguyên không gian",
      explanation:
        "Đáp án đúng: Kỷ nguyên không gian. Việc đưa vệ tinh nhân tạo vào quỹ đạo tạo ra bước ngoặt lớn trong khoa học và công nghệ.",
    },

    {
      id: "science-b02-083",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Valentina Tereshkova trở thành người phụ nữ đầu tiên bay vào không gian vào năm nào?",
      answers: ["1963", "1953", "1973", "1983"],
      correctAnswer: "1963",
      explanation:
        "Đáp án đúng: 1963. Bà thực hiện chuyến bay trên tàu Vostok 6.",
    },

    {
      id: "science-b02-084",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Alexei Leonov tạo dấu mốc nào vào năm 1965?",
      answers: ["Thực hiện chuyến đi bộ ngoài không gian đầu tiên", "Bước lên Mặt Trăng", "Phóng Sputnik 1", "Bay xuyên Đại Tây Dương"],
      correctAnswer: "Thực hiện chuyến đi bộ ngoài không gian đầu tiên",
      explanation:
        "Đáp án đúng: Thực hiện chuyến đi bộ ngoài không gian đầu tiên.",
    },

    {
      id: "science-b02-085",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Apollo 8 năm 1968 nổi tiếng vì thành tựu nào?",
      answers: ["Đưa con người bay quanh Mặt Trăng", "Hạ cánh người lên Sao Hỏa", "Phóng vệ tinh đầu tiên", "Tạo ISS"],
      correctAnswer: "Đưa con người bay quanh Mặt Trăng",
      explanation:
        "Đáp án đúng: Đưa con người bay quanh Mặt Trăng. Apollo 8 là nhiệm vụ có người đầu tiên rời quỹ đạo thấp Trái Đất và bay quanh Mặt Trăng.",
    },

    {
      id: "science-b02-086",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Trạm vũ trụ Mir được phóng module lõi vào năm nào?",
      answers: ["1986", "1976", "1996", "2006"],
      correctAnswer: "1986",
      explanation:
        "Đáp án đúng: 1986. Mir trở thành một trạm vũ trụ quan trọng trong lịch sử các nhiệm vụ dài ngày.",
    },

    {
      id: "science-b02-087",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Module đầu tiên của ISS được phóng vào năm nào?",
      answers: ["1998", "1988", "2008", "1978"],
      correctAnswer: "1998",
      explanation:
        "Đáp án đúng: 1998. Việc lắp ráp Trạm Vũ trụ Quốc tế tiếp tục trong nhiều năm sau đó.",
    },

    {
      id: "science-b02-088",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "New Horizons thực hiện chuyến bay qua gần Sao Diêm Vương vào năm nào?",
      answers: ["2015", "2005", "1995", "2025"],
      correctAnswer: "2015",
      explanation:
        "Đáp án đúng: 2015. New Horizons cung cấp những hình ảnh và dữ liệu chi tiết chưa từng có về Sao Diêm Vương.",
    },

    {
      id: "science-b02-089",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Kính thiên văn không gian James Webb được phóng vào năm nào?",
      answers: ["2021", "2011", "2001", "1991"],
      correctAnswer: "2021",
      explanation:
        "Đáp án đúng: 2021. James Webb được thiết kế đặc biệt mạnh trong quan sát hồng ngoại.",
    },

    {
      id: "science-b02-090",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "James Webb hoạt động gần khu vực nào trong hệ Mặt Trời - Trái Đất?",
      answers: ["Điểm Lagrange L2", "Bề mặt Mặt Trăng", "Quỹ đạo thấp 100 km", "Bề mặt Sao Hỏa"],
      correctAnswer: "Điểm Lagrange L2",
      explanation:
        "Đáp án đúng: Điểm Lagrange L2. Kính hoạt động trên một quỹ đạo quanh vùng L2 của hệ Mặt Trời - Trái Đất.",
    },

    /* ================= CÂU HỎI TỔNG HỢP ================= */

    {
      id: "science-b02-091",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Phương tiện nào phù hợp nhất để đưa vệ tinh từ mặt đất lên quỹ đạo?",
      answers: ["Tên lửa", "Ô tô", "Tàu thủy", "Xe đạp"],
      correctAnswer: "Tên lửa",
      explanation:
        "Đáp án đúng: Tên lửa. Tên lửa có thể tạo lực đẩy trong khí quyển và chân không.",
    },

    {
      id: "science-b02-092",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Máy bay thông thường và tên lửa khác nhau quan trọng ở điểm nào?",
      answers: ["Máy bay lấy chất oxy hóa từ không khí, tên lửa mang theo chất oxy hóa", "Tên lửa luôn có cánh lớn hơn", "Máy bay không có động cơ", "Tên lửa không tạo lực đẩy"],
      correctAnswer: "Máy bay lấy chất oxy hóa từ không khí, tên lửa mang theo chất oxy hóa",
      explanation:
        "Đáp án đúng: Máy bay lấy chất oxy hóa từ không khí, tên lửa mang theo chất oxy hóa. Vì vậy tên lửa có thể hoạt động ngoài khí quyển.",
    },

    {
      id: "science-b02-093",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tại sao tên lửa cần rất nhiều nhiên liệu khi phóng lên quỹ đạo?",
      answers: ["Phải tăng tốc lên vận tốc rất lớn đồng thời chống lại trọng lực và các tổn thất khác", "Vì không gian chứa nhiều nước", "Vì vệ tinh tạo ma sát cực lớn trong chân không", "Vì tên lửa không có động cơ"],
      correctAnswer: "Phải tăng tốc lên vận tốc rất lớn đồng thời chống lại trọng lực và các tổn thất khác",
      explanation:
        "Đáp án đúng: Phải tăng tốc lên vận tốc rất lớn đồng thời chống lại trọng lực và các tổn thất khác.",
    },

    {
      id: "science-b02-094",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tại sao tên lửa thường phóng theo quỹ đạo dần nghiêng thay vì chỉ bay thẳng đứng mãi?",
      answers: ["Cần tạo vận tốc ngang rất lớn để vào quỹ đạo", "Để tìm nhiều không khí hơn", "Để giảm kích thước Trái Đất", "Để động cơ ngừng hoạt động"],
      correctAnswer: "Cần tạo vận tốc ngang rất lớn để vào quỹ đạo",
      explanation:
        "Đáp án đúng: Cần tạo vận tốc ngang rất lớn để vào quỹ đạo. Đạt độ cao thôi chưa đủ; phương tiện còn phải đạt vận tốc quỹ đạo.",
    },

    {
      id: "science-b02-095",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Vật thể trên quỹ đạo thấp có thể di chuyển khoảng 28.000 km/h nhưng phi hành gia bên trong vẫn sinh hoạt được vì sao?",
      answers: ["Phi hành gia và tàu cùng chuyển động gần như cùng vận tốc", "Con người không cảm nhận được bất kỳ gia tốc nào", "Tàu đứng yên", "Không gian làm thời gian dừng lại"],
      correctAnswer: "Phi hành gia và tàu cùng chuyển động gần như cùng vận tốc",
      explanation:
        "Đáp án đúng: Phi hành gia và tàu cùng chuyển động gần như cùng vận tốc. Vận tốc lớn ổn định không đồng nghĩa với việc cơ thể luôn cảm nhận một lực lớn.",
    },

    {
      id: "science-b02-096",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Khoảng cách trung bình từ Trái Đất tới Mặt Trăng xấp xỉ bao nhiêu?",
      answers: ["384.400 km", "38.440 km", "3.844 km", "3.844.000 km"],
      correctAnswer: "384.400 km",
      explanation:
        "Đáp án đúng: Khoảng 384.400 km. Khoảng cách thực tế thay đổi do quỹ đạo Mặt Trăng không phải hình tròn hoàn hảo.",
    },

    {
      id: "science-b02-097",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Ánh sáng mất khoảng bao lâu để đi từ Mặt Trăng tới Trái Đất?",
      answers: ["Khoảng 1,3 giây", "Khoảng 13 phút", "Khoảng 1 giờ", "Khoảng 1 ngày"],
      correctAnswer: "Khoảng 1,3 giây",
      explanation:
        "Đáp án đúng: Khoảng 1,3 giây. Khoảng cách trung bình Mặt Trăng - Trái Đất khoảng 384.400 km.",
    },

    {
      id: "science-b02-098",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Ánh sáng từ Mặt Trời tới Trái Đất mất khoảng bao lâu?",
      answers: ["8 phút 20 giây", "8 giây", "80 phút", "24 giờ"],
      correctAnswer: "8 phút 20 giây",
      explanation:
        "Đáp án đúng: Khoảng 8 phút 20 giây. Khoảng cách trung bình giữa Trái Đất và Mặt Trời khoảng 150 triệu km.",
    },

    {
      id: "science-b02-099",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Một năm ánh sáng là đơn vị đo gì?",
      answers: ["Khoảng cách", "Thời gian", "Khối lượng", "Nhiệt độ"],
      correctAnswer: "Khoảng cách",
      explanation:
        "Đáp án đúng: Khoảng cách. Một năm ánh sáng là quãng đường ánh sáng truyền trong chân không trong một năm.",
    },

    {
      id: "science-b02-100",
      category: "science",
      topic: "aerospace",
      difficulty: "hard",
      question: "Một năm ánh sáng xấp xỉ bao nhiêu kilomet?",
      answers: ["9,46 nghìn tỷ km", "9,46 triệu km", "946 nghìn km", "94,6 tỷ km"],
      correctAnswer: "9,46 nghìn tỷ km",
      explanation:
        "Đáp án đúng: Khoảng 9,46 nghìn tỷ km. Khoảng cách giữa các ngôi sao lớn đến mức kilomet trở nên bất tiện nên thiên văn học thường sử dụng năm ánh sáng.",
    },

    /* =====================================================
      BLOCK 2 - HÀNG KHÔNG & VŨ TRỤ
      PHẦN 2: 101 → 200
    ===================================================== */

    {
      id: "science-b02-101",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Trực thăng tạo lực nâng chủ yếu bằng bộ phận nào?",
      answers: ["Rotor chính", "Bánh xe", "Cửa cabin", "Đèn tín hiệu"],
      correctAnswer: "Rotor chính",
      explanation:
        "Đáp án đúng: Rotor chính. Các cánh rotor quay tạo lực khí động học giúp trực thăng nâng khỏi mặt đất.",
    },

    {
      id: "science-b02-102",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Rotor đuôi trên nhiều trực thăng có nhiệm vụ quan trọng nào?",
      answers: [
        "Chống mô-men xoắn của rotor chính và hỗ trợ điều khiển hướng",
        "Tạo điện cho thành phố",
        "Thay thế càng đáp",
        "Chứa nhiên liệu",
      ],
      correctAnswer:
        "Chống mô-men xoắn của rotor chính và hỗ trợ điều khiển hướng",
      explanation:
        "Đáp án đúng: Chống mô-men xoắn của rotor chính và hỗ trợ điều khiển hướng.",
    },

    {
      id: "science-b02-103",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Ưu điểm nổi bật của trực thăng so với máy bay cánh cố định là gì?",
      answers: [
        "Có thể cất và hạ cánh thẳng đứng",
        "Luôn bay nhanh hơn",
        "Không cần động cơ",
        "Không chịu trọng lực",
      ],
      correctAnswer: "Có thể cất và hạ cánh thẳng đứng",
      explanation:
        "Đáp án đúng: Có thể cất và hạ cánh thẳng đứng. Trực thăng không cần đường băng dài như phần lớn máy bay.",
    },

    {
      id: "science-b02-104",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Trực thăng có khả năng đứng gần như yên một chỗ trên không được gọi là gì?",
      answers: ["Bay treo", "Bay siêu thanh", "Bay quỹ đạo", "Bay đạn đạo"],
      correctAnswer: "Bay treo",
      explanation:
        "Đáp án đúng: Bay treo. Khi hover, lực nâng của rotor cân bằng gần với trọng lượng trực thăng.",
    },

    {
      id: "science-b02-105",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Nếu động cơ trực thăng gặp sự cố, kỹ thuật nào có thể giúp một số trực thăng hạ xuống có kiểm soát?",
      answers: ["Autorotation", "Afterburner", "Warp drive", "Supersonic boom"],
      correctAnswer: "Autorotation",
      explanation:
        "Đáp án đúng: Autorotation. Luồng không khí đi qua rotor khi trực thăng hạ xuống có thể duy trì rotor quay để hỗ trợ hạ cánh.",
    },

    {
      id: "science-b02-106",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Máy bay cánh cố định muốn tạo đủ lực nâng để cất cánh thường cần làm gì?",
      answers: [
        "Đạt tốc độ đủ lớn so với không khí",
        "Đứng yên hoàn toàn",
        "Tắt động cơ",
        "Gập toàn bộ cánh",
      ],
      correctAnswer: "Đạt tốc độ đủ lớn so với không khí",
      explanation:
        "Đáp án đúng: Đạt tốc độ đủ lớn so với không khí. Dòng không khí qua cánh tạo lực khí động học cần thiết.",
    },

    {
      id: "science-b02-107",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Góc giữa dây cung cánh và dòng không khí tương đối được gọi là gì?",
      answers: ["Góc tấn", "Góc quỹ đạo", "Góc từ", "Góc phản xạ"],
      correctAnswer: "Góc tấn",
      explanation:
        "Đáp án đúng: Góc tấn. Angle of attack ảnh hưởng mạnh đến lực nâng và hiện tượng thất tốc.",
    },

    {
      id: "science-b02-108",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Điều gì có thể xảy ra nếu góc tấn của cánh tăng vượt quá giới hạn tới hạn?",
      answers: ["Thất tốc", "Máy bay tự vào quỹ đạo", "Động cơ biến thành tên lửa", "Trọng lực biến mất"],
      correctAnswer: "Thất tốc",
      explanation:
        "Đáp án đúng: Thất tốc. Dòng khí trên cánh bị tách mạnh làm lực nâng giảm đáng kể.",
    },

    {
      id: "science-b02-109",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Thất tốc của máy bay chủ yếu liên quan trực tiếp đến yếu tố nào?",
      answers: ["Góc tấn quá lớn", "Hết điện cabin", "Đèn tắt", "Màu sơn máy bay"],
      correctAnswer: "Góc tấn quá lớn",
      explanation:
        "Đáp án đúng: Góc tấn quá lớn. Thất tốc khí động học không đơn giản chỉ là máy bay bay chậm.",
    },

    {
      id: "science-b02-110",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Bộ phận nào của máy bay thường chứa hành khách?",
      answers: ["Thân máy bay", "Động cơ", "Càng đáp", "Cánh tà"],
      correctAnswer: "Thân máy bay",
      explanation:
        "Đáp án đúng: Thân máy bay. Fuselage chứa cockpit, cabin và nhiều hệ thống khác.",
    },

    /* ================= KHÍ ĐỘNG HỌC ================= */

    {
      id: "science-b02-111",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Lực cản không khí tác dụng lên máy bay theo hướng nào?",
      answers: [
        "Ngược với hướng chuyển động tương đối",
        "Luôn hướng lên trên",
        "Luôn hướng xuống dưới",
        "Luôn hướng về Mặt Trời",
      ],
      correctAnswer: "Ngược với hướng chuyển động tương đối",
      explanation:
        "Đáp án đúng: Ngược với hướng chuyển động tương đối. Lực cản chống lại chuyển động của máy bay qua không khí.",
    },

    {
      id: "science-b02-112",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Thiết kế máy bay có hình dạng khí động học tốt nhằm giảm chủ yếu lực nào?",
      answers: ["Lực cản", "Trọng lực", "Lực hấp dẫn của Mặt Trăng", "Lực từ"],
      correctAnswer: "Lực cản",
      explanation:
        "Đáp án đúng: Lực cản. Giảm drag có thể giúp tăng hiệu suất và giảm tiêu thụ nhiên liệu.",
    },

    {
      id: "science-b02-113",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Winglet ở đầu cánh máy bay có thể giúp giảm loại lực cản nào?",
      answers: ["Lực cản cảm ứng", "Trọng lực", "Ma sát bánh xe khi đỗ", "Lực từ"],
      correctAnswer: "Lực cản cảm ứng",
      explanation:
        "Đáp án đúng: Lực cản cảm ứng. Winglet có thể làm giảm ảnh hưởng của xoáy đầu cánh.",
    },

    {
      id: "science-b02-114",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Xoáy đầu cánh xuất hiện chủ yếu do nguyên nhân nào?",
      answers: [
        "Chênh lệch áp suất giữa hai phía của cánh",
        "Động cơ quá lạnh",
        "Bánh xe quay",
        "Radar phát sóng",
      ],
      correctAnswer: "Chênh lệch áp suất giữa hai phía của cánh",
      explanation:
        "Đáp án đúng: Chênh lệch áp suất giữa hai phía của cánh. Không khí có xu hướng chuyển quanh đầu cánh và tạo xoáy.",
    },

    {
      id: "science-b02-115",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Máy bay cánh xuôi thường có lợi thế đặc biệt khi bay ở tốc độ cao vì sao?",
      answers: [
        "Giúp trì hoãn một số hiệu ứng nén của không khí khi tiến gần tốc độ âm thanh",
        "Loại bỏ hoàn toàn trọng lực",
        "Không cần động cơ",
        "Tạo oxy",
      ],
      correctAnswer:
        "Giúp trì hoãn một số hiệu ứng nén của không khí khi tiến gần tốc độ âm thanh",
      explanation:
        "Đáp án đúng: Cánh xuôi đặc biệt hữu ích đối với máy bay tốc độ cao.",
    },

    {
      id: "science-b02-116",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Cánh delta thường được sử dụng trên một số máy bay tốc độ cao vì có hình dạng gần giống gì?",
      answers: ["Tam giác", "Hình tròn", "Hình vuông", "Ngôi sao"],
      correctAnswer: "Tam giác",
      explanation:
        "Đáp án đúng: Tam giác. Cánh delta từng được sử dụng trên nhiều máy bay tốc độ cao và siêu thanh.",
    },

    {
      id: "science-b02-117",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Concorde sử dụng kiểu cánh nổi bật nào?",
      answers: ["Cánh delta", "Cánh hình tròn", "Cánh quạt trực thăng", "Không có cánh"],
      correctAnswer: "Cánh delta",
      explanation:
        "Đáp án đúng: Cánh delta. Concorde sử dụng thiết kế cánh delta thanh mảnh phù hợp với chuyến bay siêu thanh.",
    },

    {
      id: "science-b02-118",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Concorde có tốc độ hành trình khoảng bao nhiêu?",
      answers: ["Mach 2", "Mach 0,2", "Mach 10", "Mach 20"],
      correctAnswer: "Mach 2",
      explanation:
        "Đáp án đúng: Khoảng Mach 2. Concorde có thể bay nhanh hơn khoảng hai lần tốc độ âm thanh.",
    },

    {
      id: "science-b02-119",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "SR-71 Blackbird nổi tiếng vì khả năng bay ở tốc độ khoảng mức nào?",
      answers: ["Trên Mach 3", "Khoảng 100 km/h", "Mach 0,1", "Trên Mach 20"],
      correctAnswer: "Trên Mach 3",
      explanation:
        "Đáp án đúng: Trên Mach 3. SR-71 là một trong những máy bay có người lái nhanh nhất từng hoạt động.",
    },

    {
      id: "science-b02-120",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Máy bay bay ở tốc độ từ Mach 5 trở lên thường được xếp vào vùng nào?",
      answers: ["Siêu vượt âm", "Dưới âm", "Cận âm", "Tốc độ đường bộ"],
      correctAnswer: "Siêu vượt âm",
      explanation:
        "Đáp án đúng: Siêu vượt âm. Hypersonic thường chỉ vùng tốc độ từ Mach 5 trở lên.",
    },

    /* ================= ĐỘNG CƠ MÁY BAY ================= */

    {
      id: "science-b02-121",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Máy bay cánh quạt nhỏ thường có thể sử dụng loại động cơ nào?",
      answers: ["Động cơ piston", "Động cơ tên lửa hạt nhân", "Động cơ hơi nước tàu biển", "Motor xe máy"],
      correctAnswer: "Động cơ piston",
      explanation:
        "Đáp án đúng: Động cơ piston. Nhiều máy bay nhỏ sử dụng động cơ piston quay cánh quạt.",
    },

    {
      id: "science-b02-122",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Động cơ turboprop sử dụng turbine khí chủ yếu để làm gì?",
      answers: ["Quay cánh quạt", "Quay bánh xe ô tô", "Tạo trọng lực", "Chạy radar"],
      correctAnswer: "Quay cánh quạt",
      explanation:
        "Đáp án đúng: Quay cánh quạt. Phần lớn lực đẩy của turboprop được tạo bởi cánh quạt.",
    },

    {
      id: "science-b02-123",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Turboprop thường có hiệu quả tốt trong loại chuyến bay nào?",
      answers: ["Các tuyến ngắn và tốc độ vừa phải", "Bay liên hành tinh", "Bay Mach 10", "Bay trong chân không"],
      correctAnswer: "Các tuyến ngắn và tốc độ vừa phải",
      explanation:
        "Đáp án đúng: Các tuyến ngắn và tốc độ vừa phải. Turboprop được sử dụng nhiều trên máy bay khu vực.",
    },

    {
      id: "science-b02-124",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Afterburner trên một số động cơ phản lực dùng để làm gì?",
      answers: [
        "Tăng lực đẩy trong thời gian cần thiết bằng cách đốt thêm nhiên liệu trong dòng khí xả",
        "Giảm trọng lực",
        "Tạo oxy",
        "Hạ càng đáp",
      ],
      correctAnswer:
        "Tăng lực đẩy trong thời gian cần thiết bằng cách đốt thêm nhiên liệu trong dòng khí xả",
      explanation:
        "Đáp án đúng: Tăng lực đẩy bằng cách đốt thêm nhiên liệu phía sau turbine.",
    },

    {
      id: "science-b02-125",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Nhược điểm lớn của việc sử dụng afterburner là gì?",
      answers: ["Tiêu thụ nhiên liệu rất lớn", "Không tạo thêm lực đẩy", "Không tạo nhiệt", "Làm động cơ ngừng quay"],
      correctAnswer: "Tiêu thụ nhiên liệu rất lớn",
      explanation:
        "Đáp án đúng: Tiêu thụ nhiên liệu rất lớn. Vì vậy afterburner thường không được dùng liên tục.",
    },

    {
      id: "science-b02-126",
      category: "science",
      topic: "aerospace",
      difficulty: "hard",
      question: "Ramjet khác turbojet ở điểm quan trọng nào?",
      answers: [
        "Ramjet không sử dụng máy nén quay truyền thống",
        "Ramjet không cần không khí",
        "Ramjet hoạt động tốt khi đứng yên",
        "Ramjet sử dụng bánh xe để nén khí",
      ],
      correctAnswer: "Ramjet không sử dụng máy nén quay truyền thống",
      explanation:
        "Đáp án đúng: Ramjet không sử dụng máy nén quay truyền thống mà tận dụng tốc độ tiến của phương tiện để nén không khí.",
    },

    {
      id: "science-b02-127",
      category: "science",
      topic: "aerospace",
      difficulty: "hard",
      question: "Scramjet được thiết kế để quá trình cháy diễn ra khi dòng khí trong buồng đốt vẫn ở trạng thái nào?",
      answers: ["Siêu thanh", "Đứng yên", "Dạng lỏng", "Đông đặc"],
      correctAnswer: "Siêu thanh",
      explanation:
        "Đáp án đúng: Siêu thanh. Scramjet là viết tắt của supersonic combustion ramjet.",
    },

    {
      id: "science-b02-128",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Động cơ tên lửa khác động cơ phản lực hút khí ở ưu điểm quan trọng nào?",
      answers: ["Có thể hoạt động trong chân không", "Không cần nhiên liệu", "Không tạo nhiệt", "Không tạo khí xả"],
      correctAnswer: "Có thể hoạt động trong chân không",
      explanation:
        "Đáp án đúng: Có thể hoạt động trong chân không vì tên lửa mang theo chất oxy hóa.",
    },

    {
      id: "science-b02-129",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Động cơ tên lửa nhiên liệu rắn có đặc điểm cơ bản nào?",
      answers: [
        "Nhiên liệu và chất oxy hóa được chứa trong hỗn hợp rắn",
        "Chỉ dùng nước",
        "Hút oxy từ khí quyển",
        "Không tạo khí nóng",
      ],
      correctAnswer:
        "Nhiên liệu và chất oxy hóa được chứa trong hỗn hợp rắn",
      explanation:
        "Đáp án đúng: Nhiên liệu và chất oxy hóa nằm trong thuốc phóng rắn.",
    },

    {
      id: "science-b02-130",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Động cơ tên lửa nhiên liệu lỏng có lợi thế nào so với nhiều động cơ nhiên liệu rắn?",
      answers: ["Có khả năng kiểm soát lực đẩy và tắt động cơ tốt hơn trong nhiều thiết kế", "Không cần bình chứa", "Không cần nhiên liệu", "Không sinh nhiệt"],
      correctAnswer: "Có khả năng kiểm soát lực đẩy và tắt động cơ tốt hơn trong nhiều thiết kế",
      explanation:
        "Đáp án đúng: Động cơ nhiên liệu lỏng thường cho phép kiểm soát hoạt động linh hoạt hơn.",
    },

    /* ================= TÊN LỬA - PHÓNG QUỸ ĐẠO ================= */

    {
      id: "science-b02-131",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Payload của tên lửa có nghĩa là gì?",
      answers: ["Tải trọng hữu ích", "Khói tên lửa", "Bệ phóng", "Vỏ động cơ"],
      correctAnswer: "Tải trọng hữu ích",
      explanation:
        "Đáp án đúng: Tải trọng hữu ích. Payload có thể là vệ tinh, tàu vũ trụ, thiết bị khoa học hoặc hàng hóa.",
    },

    {
      id: "science-b02-132",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Fairing ở đầu nhiều tên lửa có chức năng gì?",
      answers: ["Bảo vệ tải trọng khi bay qua khí quyển", "Chứa bánh xe", "Tạo oxy", "Làm ghế phi hành gia"],
      correctAnswer: "Bảo vệ tải trọng khi bay qua khí quyển",
      explanation:
        "Đáp án đúng: Bảo vệ tải trọng khỏi lực khí động học và môi trường trong giai đoạn đầu của chuyến bay.",
    },

    {
      id: "science-b02-133",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Fairing thường được tách bỏ khi nào?",
      answers: [
        "Khi tên lửa đã lên đủ cao và không còn cần lớp bảo vệ khí động học",
        "Ngay trước khi động cơ khởi động",
        "Sau khi vệ tinh hoạt động 10 năm",
        "Không bao giờ tách",
      ],
      correctAnswer:
        "Khi tên lửa đã lên đủ cao và không còn cần lớp bảo vệ khí động học",
      explanation:
        "Đáp án đúng: Fairing được bỏ đi để giảm khối lượng khi nó không còn cần thiết.",
    },

    {
      id: "science-b02-134",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Max Q trong một vụ phóng tên lửa là gì?",
      answers: ["Thời điểm áp suất động khí động học đạt mức cực đại", "Thời điểm tên lửa hết nhiên liệu hoàn toàn", "Thời điểm vệ tinh chụp ảnh", "Thời điểm phi hành gia ngủ"],
      correctAnswer: "Thời điểm áp suất động khí động học đạt mức cực đại",
      explanation:
        "Đáp án đúng: Thời điểm áp suất động đạt cực đại. Đây là giai đoạn tải khí động học lên phương tiện rất đáng chú ý.",
    },

    {
      id: "science-b02-135",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Gravity turn trong chuyến bay tên lửa nhằm mục tiêu chính nào?",
      answers: ["Chuyển dần từ bay lên cao sang tạo vận tốc ngang", "Quay tên lửa xuống đất ngay lập tức", "Dừng động cơ", "Tạo trọng lực nhân tạo"],
      correctAnswer: "Chuyển dần từ bay lên cao sang tạo vận tốc ngang",
      explanation:
        "Đáp án đúng: Chuyển dần sang tạo vận tốc ngang cần thiết để đạt quỹ đạo.",
    },

    {
      id: "science-b02-136",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Để vào quỹ đạo Trái Đất, yếu tố quan trọng hơn việc chỉ bay thật cao là gì?",
      answers: ["Đạt đủ vận tốc ngang", "Có nhiều cửa sổ", "Có cánh lớn", "Có bánh xe"],
      correctAnswer: "Đạt đủ vận tốc ngang",
      explanation:
        "Đáp án đúng: Đạt đủ vận tốc ngang. Một vật có thể bay rất cao nhưng vẫn rơi trở lại nếu không có vận tốc quỹ đạo.",
    },

    {
      id: "science-b02-137",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Chuyến bay suborbital khác orbital ở điểm cơ bản nào?",
      answers: ["Suborbital không đạt quỹ đạo ổn định quanh Trái Đất", "Suborbital luôn nhanh hơn orbital", "Orbital không vào không gian", "Không có khác biệt"],
      correctAnswer: "Suborbital không đạt quỹ đạo ổn định quanh Trái Đất",
      explanation:
        "Đáp án đúng: Suborbital có thể lên không gian nhưng quỹ đạo đưa phương tiện trở lại Trái Đất thay vì duy trì vòng quanh hành tinh.",
    },

    {
      id: "science-b02-138",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Đường Kármán thường được quy ước ở độ cao khoảng bao nhiêu?",
      answers: ["100 km", "10 km", "1.000 km", "10.000 km"],
      correctAnswer: "100 km",
      explanation:
        "Đáp án đúng: Khoảng 100 km. Đây là một quy ước phổ biến về ranh giới của không gian.",
    },

    {
      id: "science-b02-139",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tại sao phóng tên lửa gần xích đạo về hướng đông có thể có lợi?",
      answers: ["Có thể tận dụng vận tốc quay của Trái Đất", "Trọng lực bằng 0", "Không có khí quyển", "Khoảng cách tới Mặt Trăng ngắn hơn rất nhiều"],
      correctAnswer: "Có thể tận dụng vận tốc quay của Trái Đất",
      explanation:
        "Đáp án đúng: Có thể tận dụng một phần vận tốc quay của Trái Đất để hỗ trợ việc đạt vận tốc quỹ đạo.",
    },

    {
      id: "science-b02-140",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Bệ phóng tên lửa thường có hệ thống phun lượng lớn nước nhằm mục đích nào?",
      answers: ["Giảm tác động âm thanh và nhiệt trong quá trình phóng", "Làm nhiên liệu chính", "Tạo mưa", "Làm tên lửa nổi"],
      correctAnswer: "Giảm tác động âm thanh và nhiệt trong quá trình phóng",
      explanation:
        "Đáp án đúng: Hệ thống nước có thể hấp thụ năng lượng âm thanh và hỗ trợ bảo vệ cơ sở phóng.",
    },

    /* ================= VỆ TINH & QUỸ ĐẠO ================= */

    {
      id: "science-b02-141",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "LEO là viết tắt của loại quỹ đạo nào?",
      answers: ["Quỹ đạo Trái Đất thấp", "Quỹ đạo Mặt Trăng", "Quỹ đạo Mặt Trời", "Quỹ đạo Sao Hỏa"],
      correctAnswer: "Quỹ đạo Trái Đất thấp",
      explanation:
        "Đáp án đúng: Quỹ đạo Trái Đất thấp, tiếng Anh là Low Earth Orbit.",
    },

    {
      id: "science-b02-142",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Nhiều vệ tinh quan sát Trái Đất hoạt động ở loại quỹ đạo nào?",
      answers: ["Quỹ đạo Trái Đất thấp", "Bên trong Mặt Trời", "Bề mặt Mặt Trăng", "Ngoài thiên hà"],
      correctAnswer: "Quỹ đạo Trái Đất thấp",
      explanation:
        "Đáp án đúng: Quỹ đạo Trái Đất thấp. Khoảng cách tương đối gần giúp quan sát bề mặt với độ chi tiết cao.",
    },

    {
      id: "science-b02-143",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "MEO là vùng quỹ đạo nằm chủ yếu ở đâu?",
      answers: ["Giữa quỹ đạo thấp và quỹ đạo địa tĩnh", "Bên dưới mặt đất", "Ngoài Hệ Mặt Trời", "Bên trong Mặt Trăng"],
      correctAnswer: "Giữa quỹ đạo thấp và quỹ đạo địa tĩnh",
      explanation:
        "Đáp án đúng: MEO là Medium Earth Orbit, nằm cao hơn LEO và thấp hơn vùng GEO.",
    },

    {
      id: "science-b02-144",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Nhiều vệ tinh của hệ thống GPS hoạt động trong vùng quỹ đạo nào?",
      answers: ["MEO", "Bề mặt Trái Đất", "LEO rất thấp 100 km", "Quỹ đạo quanh Sao Hỏa"],
      correctAnswer: "MEO",
      explanation:
        "Đáp án đúng: MEO. Các vệ tinh GPS hoạt động ở độ cao khoảng 20.200 km.",
    },

    {
      id: "science-b02-145",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Vệ tinh địa tĩnh phải quay quanh Trái Đất theo hướng nào?",
      answers: ["Cùng hướng quay của Trái Đất", "Ngược hướng bắt buộc", "Theo hướng Bắc-Nam", "Không cần quay"],
      correctAnswer: "Cùng hướng quay của Trái Đất",
      explanation:
        "Đáp án đúng: Cùng hướng quay của Trái Đất và nằm trên mặt phẳng xích đạo.",
    },

    {
      id: "science-b02-146",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Một ứng dụng quan trọng của vệ tinh địa tĩnh là gì?",
      answers: ["Thông tin liên lạc và quan sát thời tiết", "Đào đường hầm", "Sản xuất thép", "Lọc nước biển trực tiếp"],
      correctAnswer: "Thông tin liên lạc và quan sát thời tiết",
      explanation:
        "Đáp án đúng: Thông tin liên lạc và quan sát thời tiết. Vệ tinh có thể liên tục quan sát một khu vực rộng.",
    },

    {
      id: "science-b02-147",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Quỹ đạo cực có đặc điểm nào?",
      answers: ["Đi gần qua khu vực hai cực của Trái Đất", "Luôn nằm trên xích đạo", "Không quay quanh Trái Đất", "Chỉ tồn tại trên Mặt Trăng"],
      correctAnswer: "Đi gần qua khu vực hai cực của Trái Đất",
      explanation:
        "Đáp án đúng: Đi gần qua hai cực. Khi Trái Đất quay bên dưới, vệ tinh có thể quan sát nhiều khu vực khác nhau.",
    },

    {
      id: "science-b02-148",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Quỹ đạo đồng bộ Mặt Trời hữu ích cho vệ tinh quan sát Trái Đất vì sao?",
      answers: ["Có thể đi qua một khu vực vào thời gian Mặt Trời địa phương gần tương tự", "Vệ tinh luôn nằm giữa Trái Đất và Mặt Trời", "Không chịu hấp dẫn", "Không có ban đêm"],
      correctAnswer: "Có thể đi qua một khu vực vào thời gian Mặt Trời địa phương gần tương tự",
      explanation:
        "Đáp án đúng: Điều kiện chiếu sáng tương đối nhất quán rất hữu ích cho việc so sánh ảnh.",
    },

    {
      id: "science-b02-149",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Vệ tinh liên lạc hoạt động như một trạm chuyển tiếp nhằm làm gì?",
      answers: ["Nhận và truyền lại tín hiệu", "Tạo nhiên liệu", "Tạo trọng lực", "Tạo mưa"],
      correctAnswer: "Nhận và truyền lại tín hiệu",
      explanation:
        "Đáp án đúng: Nhận và truyền lại tín hiệu giữa các khu vực cách xa nhau.",
    },

    {
      id: "science-b02-150",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tấm pin Mặt Trời trên nhiều vệ tinh dùng để làm gì?",
      answers: ["Tạo điện", "Tạo trọng lực", "Tạo oxy trực tiếp", "Tạo nhiên liệu tên lửa rắn"],
      correctAnswer: "Tạo điện",
      explanation:
        "Đáp án đúng: Tạo điện. Pin quang điện chuyển năng lượng ánh sáng thành điện năng.",
    },

    /* ================= TÀU VŨ TRỤ ================= */

    {
      id: "science-b02-151",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tàu vũ trụ không người lái gửi đi nghiên cứu thiên thể thường được gọi là gì?",
      answers: ["Tàu thăm dò", "Xe buýt", "Tàu điện ngầm", "Máy kéo"],
      correctAnswer: "Tàu thăm dò",
      explanation:
        "Đáp án đúng: Tàu thăm dò. Space probe có thể nghiên cứu hành tinh, Mặt Trăng, tiểu hành tinh và các thiên thể khác.",
    },

    {
      id: "science-b02-152",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Flyby trong thám hiểm không gian có nghĩa là gì?",
      answers: ["Tàu bay qua gần thiên thể để quan sát", "Tàu hạ cánh vĩnh viễn", "Tàu quay về Trái Đất ngay", "Tàu ngừng hoạt động"],
      correctAnswer: "Tàu bay qua gần thiên thể để quan sát",
      explanation:
        "Đáp án đúng: Tàu bay qua gần thiên thể để thu thập dữ liệu mà không nhất thiết đi vào quỹ đạo.",
    },

    {
      id: "science-b02-153",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Orbiter là tàu vũ trụ được thiết kế chủ yếu để làm gì?",
      answers: ["Đi vào quỹ đạo quanh một thiên thể", "Chạy trên bề mặt", "Bay trong khí quyển Trái Đất như trực thăng", "Đào đất"],
      correctAnswer: "Đi vào quỹ đạo quanh một thiên thể",
      explanation:
        "Đáp án đúng: Đi vào quỹ đạo quanh một thiên thể để thực hiện quan sát dài hạn.",
    },

    {
      id: "science-b02-154",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Lander là loại tàu được thiết kế để làm gì?",
      answers: ["Hạ xuống bề mặt thiên thể", "Chỉ bay qua", "Chỉ ở quỹ đạo Trái Đất", "Bay như máy bay chở khách"],
      correctAnswer: "Hạ xuống bề mặt thiên thể",
      explanation:
        "Đáp án đúng: Hạ xuống bề mặt thiên thể. Lander có thể mang theo thiết bị khoa học hoặc rover.",
    },

    {
      id: "science-b02-155",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Rover khác lander ở khả năng nổi bật nào?",
      answers: ["Có thể di chuyển trên bề mặt", "Có thể tạo Mặt Trời", "Không cần năng lượng", "Không chịu trọng lực"],
      correctAnswer: "Có thể di chuyển trên bề mặt",
      explanation:
        "Đáp án đúng: Có thể di chuyển trên bề mặt để khảo sát nhiều địa điểm.",
    },

    {
      id: "science-b02-156",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Sample-return mission là nhiệm vụ nhằm làm gì?",
      answers: ["Mang mẫu vật từ thiên thể về Trái Đất", "Đưa toàn bộ hành tinh về Trái Đất", "Tạo vệ tinh mới", "Phóng máy bay"],
      correctAnswer: "Mang mẫu vật từ thiên thể về Trái Đất",
      explanation:
        "Đáp án đúng: Mang mẫu vật về Trái Đất để nghiên cứu bằng các phòng thí nghiệm.",
    },

    {
      id: "science-b02-157",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Hayabusa2 đã mang mẫu vật về Trái Đất từ thiên thể nào?",
      answers: ["Tiểu hành tinh Ryugu", "Sao Mộc", "Mặt Trời", "Sao Hải Vương"],
      correctAnswer: "Tiểu hành tinh Ryugu",
      explanation:
        "Đáp án đúng: Tiểu hành tinh Ryugu. Capsule chứa mẫu trở về Trái Đất năm 2020.",
    },

    {
      id: "science-b02-158",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "OSIRIS-REx thu thập mẫu từ tiểu hành tinh nào?",
      answers: ["Bennu", "Ceres", "Vesta", "Eros"],
      correctAnswer: "Bennu",
      explanation:
        "Đáp án đúng: Bennu. Mẫu vật được đưa về Trái Đất vào năm 2023.",
    },

    {
      id: "science-b02-159",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Gravity assist giúp tàu vũ trụ làm gì?",
      answers: ["Thay đổi vận tốc và hướng bằng chuyển động và hấp dẫn của hành tinh", "Tắt trọng lực", "Tạo nhiên liệu từ chân không", "Dừng thời gian"],
      correctAnswer: "Thay đổi vận tốc và hướng bằng chuyển động và hấp dẫn của hành tinh",
      explanation:
        "Đáp án đúng: Tàu có thể trao đổi năng lượng quỹ đạo với hành tinh để thay đổi vận tốc tương đối với Mặt Trời.",
    },

    {
      id: "science-b02-160",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Voyager sử dụng kỹ thuật nào để hỗ trợ hành trình qua các hành tinh ngoài?",
      answers: ["Gravity assist", "Phanh ABS", "Cánh buồm thông thường", "Đường ray"],
      correctAnswer: "Gravity assist",
      explanation:
        "Đáp án đúng: Gravity assist. Các lần bay qua hành tinh giúp thay đổi quỹ đạo và vận tốc của tàu.",
    },

    /* ================= MẶT TRĂNG ================= */

    {
      id: "science-b02-161",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Lực hấp dẫn trên bề mặt Mặt Trăng xấp xỉ bằng bao nhiêu so với Trái Đất?",
      answers: ["Khoảng 1/6", "Bằng nhau", "Gấp 6 lần", "Khoảng 1/100"],
      correctAnswer: "Khoảng 1/6",
      explanation:
        "Đáp án đúng: Khoảng 1/6. Một người sẽ có trọng lượng nhỏ hơn đáng kể trên Mặt Trăng.",
    },

    {
      id: "science-b02-162",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Mặt Trăng có khí quyển dày giống Trái Đất không?",
      answers: ["Không", "Có", "Dày hơn Trái Đất", "Có nhiều oxy tự do"],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Mặt Trăng chỉ có một ngoại quyển cực kỳ loãng.",
    },

    {
      id: "science-b02-163",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Vì Mặt Trăng gần như không có khí quyển nên dù có hoạt động hiệu quả để hạ cánh không?",
      answers: ["Không", "Có, giống Trái Đất", "Chỉ ban đêm", "Chỉ ở cực Bắc"],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Không có đủ không khí để dù tạo lực cản cần thiết.",
    },

    {
      id: "science-b02-164",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tàu hạ cánh Mặt Trăng thường phải giảm tốc cuối bằng phương pháp nào?",
      answers: ["Động cơ tên lửa", "Dù khí quyển", "Cánh quạt gió", "Phanh bánh xe từ quỹ đạo"],
      correctAnswer: "Động cơ tên lửa",
      explanation:
        "Đáp án đúng: Động cơ tên lửa. Không có khí quyển đủ dày để sử dụng dù như trên Trái Đất.",
    },

    {
      id: "science-b02-165",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Một ngày Mặt Trăng, tính từ một lần Mặt Trời mọc đến lần tiếp theo, dài khoảng bao nhiêu ngày Trái Đất?",
      answers: ["Khoảng 29,5 ngày", "24 giờ", "7 ngày", "365 ngày"],
      correctAnswer: "Khoảng 29,5 ngày",
      explanation:
        "Đáp án đúng: Khoảng 29,5 ngày Trái Đất. Vì vậy một chu kỳ ngày-đêm trên bề mặt Mặt Trăng rất dài.",
    },

    {
      id: "science-b02-166",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Chương trình đưa con người lên Mặt Trăng của Hoa Kỳ trong thế kỷ XX có tên gì?",
      answers: ["Apollo", "Voyager", "Viking", "Pioneer"],
      correctAnswer: "Apollo",
      explanation:
        "Đáp án đúng: Apollo. Sáu nhiệm vụ Apollo đã đưa con người hạ cánh thành công trên Mặt Trăng.",
    },

    {
      id: "science-b02-167",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Có bao nhiêu nhiệm vụ Apollo đã đưa người hạ cánh thành công trên Mặt Trăng?",
      answers: ["6", "1", "3", "12"],
      correctAnswer: "6",
      explanation:
        "Đáp án đúng: 6. Đó là Apollo 11, 12, 14, 15, 16 và 17.",
    },

    {
      id: "science-b02-168",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Có tổng cộng bao nhiêu người từng bước trên Mặt Trăng trong chương trình Apollo?",
      answers: ["12", "6", "24", "2"],
      correctAnswer: "12",
      explanation:
        "Đáp án đúng: 12 người. Mỗi trong sáu lần hạ cánh thành công có hai phi hành gia đi trên bề mặt.",
    },

    {
      id: "science-b02-169",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Nhiệm vụ Apollo cuối cùng đưa người lên Mặt Trăng là nhiệm vụ nào?",
      answers: ["Apollo 17", "Apollo 11", "Apollo 13", "Apollo 20"],
      correctAnswer: "Apollo 17",
      explanation:
        "Đáp án đúng: Apollo 17. Nhiệm vụ diễn ra vào năm 1972.",
    },

    {
      id: "science-b02-170",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Apollo 13 có hạ cánh xuống Mặt Trăng không?",
      answers: ["Không", "Có", "Hạ cánh hai lần", "Hạ cánh xuống Sao Hỏa"],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Nhiệm vụ hạ cánh bị hủy sau sự cố nghiêm trọng, nhưng phi hành đoàn trở về Trái Đất an toàn.",
    },

    /* ================= SAO HỎA ================= */

    {
      id: "science-b02-171",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Sao Hỏa thường được gọi bằng biệt danh nào?",
      answers: ["Hành tinh Đỏ", "Hành tinh Xanh", "Hành tinh Vòng", "Hành tinh Băng"],
      correctAnswer: "Hành tinh Đỏ",
      explanation:
        "Đáp án đúng: Hành tinh Đỏ. Màu đỏ đặc trưng liên quan nhiều đến các oxit sắt trên bề mặt.",
    },

    {
      id: "science-b02-172",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Khí quyển Sao Hỏa chủ yếu chứa khí nào?",
      answers: ["Carbon dioxide", "Oxy", "Hydro", "Helium"],
      correctAnswer: "Carbon dioxide",
      explanation:
        "Đáp án đúng: Carbon dioxide. CO2 chiếm phần lớn khí quyển mỏng của Sao Hỏa.",
    },

    {
      id: "science-b02-173",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Một ngày trên Sao Hỏa dài khoảng bao lâu?",
      answers: ["24 giờ 39 phút", "12 giờ", "48 giờ", "7 ngày"],
      correctAnswer: "24 giờ 39 phút",
      explanation:
        "Đáp án đúng: Khoảng 24 giờ 39 phút. Một ngày Sao Hỏa thường được gọi là một sol.",
    },

    {
      id: "science-b02-174",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Olympus Mons trên Sao Hỏa là gì?",
      answers: ["Một núi lửa khổng lồ", "Một đại dương", "Một vệ tinh", "Một tàu vũ trụ"],
      correctAnswer: "Một núi lửa khổng lồ",
      explanation:
        "Đáp án đúng: Một núi lửa khổng lồ. Olympus Mons là núi lửa lớn nổi bật trong Hệ Mặt Trời.",
    },

    {
      id: "science-b02-175",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Valles Marineris trên Sao Hỏa là gì?",
      answers: ["Hệ thống hẻm vực khổng lồ", "Một ngọn núi", "Một vệ tinh", "Một tàu thăm dò"],
      correctAnswer: "Hệ thống hẻm vực khổng lồ",
      explanation:
        "Đáp án đúng: Hệ thống hẻm vực khổng lồ kéo dài hàng nghìn kilomet trên Sao Hỏa.",
    },

    {
      id: "science-b02-176",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Viking 1 hạ cánh thành công trên Sao Hỏa vào năm nào?",
      answers: ["1976", "1966", "1986", "1996"],
      correctAnswer: "1976",
      explanation:
        "Đáp án đúng: 1976. Viking 1 là một trong những nhiệm vụ hạ cánh thành công quan trọng đầu tiên trên Sao Hỏa.",
    },

    {
      id: "science-b02-177",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Sojourner năm 1997 nổi tiếng vì là gì?",
      answers: ["Một trong những rover thành công đầu tiên hoạt động trên Sao Hỏa", "Người đầu tiên lên Sao Hỏa", "Vệ tinh đầu tiên", "Tên lửa đầu tiên"],
      correctAnswer: "Một trong những rover thành công đầu tiên hoạt động trên Sao Hỏa",
      explanation:
        "Đáp án đúng: Sojourner hoạt động trong nhiệm vụ Mars Pathfinder và chứng minh khả năng sử dụng rover nhỏ trên Sao Hỏa.",
    },

    {
      id: "science-b02-178",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Spirit và Opportunity hạ cánh trên Sao Hỏa vào năm nào?",
      answers: ["2004", "1994", "2014", "1984"],
      correctAnswer: "2004",
      explanation:
        "Đáp án đúng: 2004. Hai rover nghiên cứu địa chất và bằng chứng về môi trường nước trong quá khứ.",
    },

    {
      id: "science-b02-179",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Curiosity hạ cánh trên Sao Hỏa bằng hệ thống đặc biệt nào trong giai đoạn cuối?",
      answers: ["Sky crane", "Tàu ngầm", "Khinh khí cầu", "Cánh tà máy bay"],
      correctAnswer: "Sky crane",
      explanation:
        "Đáp án đúng: Sky crane. Một tầng hạ cánh dùng động cơ treo phía trên và hạ rover bằng dây.",
    },

    {
      id: "science-b02-180",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Perseverance được thiết kế để lưu trữ mẫu đá Sao Hỏa nhằm hỗ trợ mục tiêu nào?",
      answers: ["Khả năng đưa mẫu về Trái Đất trong tương lai", "Biến đá thành nhiên liệu ngay", "Xây nhà trên Sao Hỏa", "Tạo vệ tinh"],
      correctAnswer: "Khả năng đưa mẫu về Trái Đất trong tương lai",
      explanation:
        "Đáp án đúng: Rover thu thập và niêm phong các mẫu để phục vụ nghiên cứu khoa học và khả năng thu hồi trong tương lai.",
    },

    /* ================= CÁC HÀNH TINH KHÁC ================= */

    {
      id: "science-b02-181",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tàu thăm dò nào nổi tiếng với nhiệm vụ nghiên cứu Sao Thổ trong nhiều năm?",
      answers: ["Cassini", "Apollo 11", "Vostok 1", "Sputnik 1"],
      correctAnswer: "Cassini",
      explanation:
        "Đáp án đúng: Cassini. Tàu đi vào quỹ đạo Sao Thổ năm 2004 và nghiên cứu hệ Sao Thổ tới năm 2017.",
    },

    {
      id: "science-b02-182",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Huygens hạ cánh trên Titan vào năm nào?",
      answers: ["2005", "1995", "2015", "1985"],
      correctAnswer: "2005",
      explanation:
        "Đáp án đúng: 2005. Huygens hạ xuống Titan, vệ tinh lớn nhất của Sao Thổ.",
    },

    {
      id: "science-b02-183",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Titan đặc biệt vì có đặc điểm nào?",
      answers: ["Có khí quyển dày và các hồ hydrocarbon trên bề mặt", "Có rừng giống Trái Đất", "Là một ngôi sao", "Không có khí quyển"],
      correctAnswer: "Có khí quyển dày và các hồ hydrocarbon trên bề mặt",
      explanation:
        "Đáp án đúng: Titan có khí quyển dày và các hồ, biển chứa methane và ethane lỏng.",
    },

    {
      id: "science-b02-184",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Juno là tàu vũ trụ nghiên cứu chủ yếu hành tinh nào?",
      answers: ["Sao Mộc", "Sao Hỏa", "Sao Kim", "Sao Thủy"],
      correctAnswer: "Sao Mộc",
      explanation:
        "Đáp án đúng: Sao Mộc. Juno đi vào quỹ đạo Sao Mộc năm 2016.",
    },

    {
      id: "science-b02-185",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Galileo là tàu thăm dò từng nghiên cứu sâu hệ hành tinh nào?",
      answers: ["Sao Mộc", "Sao Thủy", "Sao Kim", "Sao Hỏa"],
      correctAnswer: "Sao Mộc",
      explanation:
        "Đáp án đúng: Sao Mộc. Galileo nghiên cứu hành tinh và nhiều vệ tinh của nó.",
    },

    {
      id: "science-b02-186",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Mariner 2 năm 1962 thực hiện chuyến bay qua thành công hành tinh nào?",
      answers: ["Sao Kim", "Sao Mộc", "Sao Thổ", "Sao Hải Vương"],
      correctAnswer: "Sao Kim",
      explanation:
        "Đáp án đúng: Sao Kim. Mariner 2 là một cột mốc quan trọng của thám hiểm liên hành tinh.",
    },

    {
      id: "science-b02-187",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "MESSENGER là nhiệm vụ nghiên cứu hành tinh nào?",
      answers: ["Sao Thủy", "Sao Hỏa", "Sao Mộc", "Sao Thổ"],
      correctAnswer: "Sao Thủy",
      explanation:
        "Đáp án đúng: Sao Thủy. MESSENGER trở thành tàu đầu tiên đi vào quỹ đạo Sao Thủy.",
    },

    {
      id: "science-b02-188",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Voyager 2 là tàu duy nhất đến nay đã bay qua gần hai hành tinh nào?",
      answers: ["Sao Thiên Vương và Sao Hải Vương", "Trái Đất và Sao Hỏa", "Sao Kim và Sao Thủy", "Sao Mộc và Trái Đất"],
      correctAnswer: "Sao Thiên Vương và Sao Hải Vương",
      explanation:
        "Đáp án đúng: Sao Thiên Vương và Sao Hải Vương. Voyager 2 bay qua Uranus năm 1986 và Neptune năm 1989.",
    },

    {
      id: "science-b02-189",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "New Horizons mất khoảng bao lâu để đi từ Trái Đất tới Sao Diêm Vương?",
      answers: ["Khoảng 9,5 năm", "Khoảng 9 ngày", "Khoảng 9 tháng", "Khoảng 90 năm"],
      correctAnswer: "Khoảng 9,5 năm",
      explanation:
        "Đáp án đúng: Khoảng 9,5 năm. Tàu được phóng năm 2006 và bay qua Sao Diêm Vương năm 2015.",
    },

    {
      id: "science-b02-190",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Parker Solar Probe được thiết kế chủ yếu để nghiên cứu thiên thể nào?",
      answers: ["Mặt Trời", "Mặt Trăng", "Sao Hỏa", "Sao Thổ"],
      correctAnswer: "Mặt Trời",
      explanation:
        "Đáp án đúng: Mặt Trời. Tàu thực hiện những lần tiếp cận rất gần để nghiên cứu vành nhật hoa và gió Mặt Trời.",
    },

    /* ================= TỔNG HỢP 191 → 200 ================= */

    {
      id: "science-b02-191",
      category: "science",
      topic: "aerospace",
      difficulty: "easy",
      question: "Tên lửa cần cánh tạo lực nâng giống máy bay để hoạt động trong không gian không?",
      answers: ["Không", "Có", "Chỉ trên Mặt Trăng", "Chỉ ngoài Hệ Mặt Trời"],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Tên lửa tạo lực đẩy bằng động cơ và có thể điều khiển trong chân không bằng nhiều phương pháp khác nhau.",
    },

    {
      id: "science-b02-192",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Trong chân không, cánh máy bay thông thường có thể tạo lực nâng khí động học như trong khí quyển không?",
      answers: ["Không", "Có như bình thường", "Tạo lực nâng mạnh hơn vô hạn", "Chỉ khi sơn màu trắng"],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Không có dòng không khí đủ để cánh tạo lực nâng khí động học theo cách thông thường.",
    },

    {
      id: "science-b02-193",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Trong không gian, tàu vũ trụ có thể đổi hướng bằng cách nào?",
      answers: ["Sử dụng động cơ đẩy hoặc hệ thống điều khiển tư thế", "Quay vô lăng để bánh trước đổi hướng", "Dùng cánh tà trong chân không", "Mở cửa cabin"],
      correctAnswer: "Sử dụng động cơ đẩy hoặc hệ thống điều khiển tư thế",
      explanation:
        "Đáp án đúng: Tàu có thể dùng thruster, bánh đà phản ứng hoặc các hệ thống điều khiển tư thế khác.",
    },

    {
      id: "science-b02-194",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Reaction wheel trên vệ tinh có thể được sử dụng để làm gì?",
      answers: ["Thay đổi tư thế của vệ tinh", "Đưa vệ tinh từ mặt đất lên quỹ đạo", "Tạo oxy", "Tạo nhiên liệu"],
      correctAnswer: "Thay đổi tư thế của vệ tinh",
      explanation:
        "Đáp án đúng: Thay đổi tư thế của vệ tinh. Việc thay đổi tốc độ quay của bánh đà tạo phản ứng làm thân vệ tinh xoay.",
    },

    {
      id: "science-b02-195",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Star tracker trên tàu vũ trụ có thể giúp xác định điều gì?",
      answers: ["Hướng và tư thế của tàu dựa vào vị trí các ngôi sao", "Lượng xăng của ô tô", "Độ sâu đại dương", "Áp suất lốp"],
      correctAnswer: "Hướng và tư thế của tàu dựa vào vị trí các ngôi sao",
      explanation:
        "Đáp án đúng: Star tracker quan sát các mẫu sao và so sánh với dữ liệu để xác định hướng của tàu.",
    },

    {
      id: "science-b02-196",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tàu vũ trụ hoạt động xa Mặt Trời có thể sử dụng nguồn điện nào thay cho pin Mặt Trời?",
      answers: ["Máy phát nhiệt điện đồng vị phóng xạ", "Động cơ diesel ô tô", "Than đá", "Cối xay gió"],
      correctAnswer: "Máy phát nhiệt điện đồng vị phóng xạ",
      explanation:
        "Đáp án đúng: Máy phát nhiệt điện đồng vị phóng xạ, thường viết tắt là RTG. Voyager là ví dụ nổi tiếng sử dụng nguồn điện này.",
    },

    {
      id: "science-b02-197",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Tại sao nhiều tàu thăm dò rất xa sử dụng RTG?",
      answers: ["Ánh sáng Mặt Trời ở xa trở nên yếu hơn nhiều", "Không gian không có nhiệt độ", "RTG tạo trọng lực", "Pin Mặt Trời chỉ hoạt động trên Trái Đất"],
      correctAnswer: "Ánh sáng Mặt Trời ở xa trở nên yếu hơn nhiều",
      explanation:
        "Đáp án đúng: Ánh sáng Mặt Trời giảm mạnh theo khoảng cách, khiến việc sử dụng pin Mặt Trời trở nên khó khăn hơn đối với một số nhiệm vụ rất xa.",
    },

    {
      id: "science-b02-198",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Deep Space Network được sử dụng chủ yếu để làm gì?",
      answers: ["Liên lạc với các tàu thăm dò không gian xa", "Điều khiển đèn giao thông", "Sạc xe điện", "Theo dõi tàu ngầm bằng sonar"],
      correctAnswer: "Liên lạc với các tàu thăm dò không gian xa",
      explanation:
        "Đáp án đúng: Liên lạc với các tàu thăm dò không gian xa bằng các anten vô tuyến lớn.",
    },

    {
      id: "science-b02-199",
      category: "science",
      topic: "aerospace",
      difficulty: "hard",
      question: "Nếu tín hiệu vô tuyến mất 20 phút để đi từ Trái Đất tới một tàu trên Sao Hỏa, thời gian sớm nhất để nhận phản hồi sau khi tàu nhận lệnh là khoảng bao lâu nếu bỏ qua thời gian xử lý?",
      answers: ["40 phút", "20 phút", "10 phút", "1 phút"],
      correctAnswer: "40 phút",
      explanation:
        "Đáp án đúng: 40 phút. Tín hiệu cần 20 phút đi tới Sao Hỏa và phản hồi cần thêm khoảng 20 phút quay lại.",
    },

    {
      id: "science-b02-200",
      category: "science",
      topic: "aerospace",
      difficulty: "medium",
      question: "Yếu tố nào là một trong những giới hạn cơ bản khiến không thể điều khiển rover trên Sao Hỏa theo thời gian thực như xe điều khiển từ xa trên Trái Đất?",
      answers: ["Độ trễ truyền tín hiệu do khoảng cách rất lớn", "Sao Hỏa không có trọng lực", "Sóng vô tuyến không truyền trong chân không", "Rover không sử dụng máy tính"],
      correctAnswer: "Độ trễ truyền tín hiệu do khoảng cách rất lớn",
      explanation:
        "Đáp án đúng: Độ trễ truyền tín hiệu do khoảng cách rất lớn. Vì vậy rover phải có mức độ tự động hóa nhất định thay vì nhận từng thao tác tức thời từ Trái Đất.",
    },
  ];
}

/* =====================================================
   BLOCK 3 - NHIÊN LIỆU & NĂNG LƯỢNG
   fuels
   PHẦN 1: 001 → 100
===================================================== */

/* ================= KHÁI NIỆM CƠ BẢN ================= */

export function generateScienceBlock3Questions(): QuizQuestion[] {
  return [
      {
        id: "science-b03-001",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nhiên liệu là chất hoặc vật liệu được sử dụng chủ yếu để làm gì?",
        answers: ["Cung cấp năng lượng", "Tạo trọng lực", "Tạo chân không", "Làm giảm khối lượng vật thể"],
        correctAnswer: "Cung cấp năng lượng",
        explanation:
          "Đáp án đúng: Cung cấp năng lượng. Năng lượng trong nhiên liệu có thể được chuyển thành nhiệt, cơ năng hoặc điện năng.",
      },

      {
        id: "science-b03-002",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Than đá, dầu mỏ và khí tự nhiên được gọi chung là gì?",
        answers: ["Nhiên liệu hóa thạch", "Nhiên liệu hạt nhân", "Kim loại quý", "Khoáng vật phóng xạ"],
        correctAnswer: "Nhiên liệu hóa thạch",
        explanation:
          "Đáp án đúng: Nhiên liệu hóa thạch. Chúng hình thành từ vật chất hữu cơ cổ đại qua thời gian địa chất rất dài.",
      },

      {
        id: "science-b03-003",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nguồn năng lượng nào sau đây là tái tạo?",
        answers: ["Ánh sáng Mặt Trời", "Than đá", "Dầu mỏ", "Khí tự nhiên"],
        correctAnswer: "Ánh sáng Mặt Trời",
        explanation:
          "Đáp án đúng: Ánh sáng Mặt Trời. Năng lượng Mặt Trời được bổ sung liên tục trên quy mô thời gian của con người.",
      },

      {
        id: "science-b03-004",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nguồn nào sau đây không phải năng lượng tái tạo?",
        answers: ["Than đá", "Gió", "Mặt Trời", "Thủy năng"],
        correctAnswer: "Than đá",
        explanation:
          "Đáp án đúng: Than đá. Than cần hàng triệu năm để hình thành.",
      },

      {
        id: "science-b03-005",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Đốt nhiên liệu hóa thạch giải phóng chủ yếu dạng năng lượng nào đầu tiên?",
        answers: ["Nhiệt năng", "Năng lượng âm thanh", "Năng lượng hấp dẫn", "Năng lượng từ trường"],
        correctAnswer: "Nhiệt năng",
        explanation:
          "Đáp án đúng: Nhiệt năng. Năng lượng hóa học của nhiên liệu được giải phóng qua quá trình cháy.",
      },

      {
        id: "science-b03-006",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Khí nào thường được tạo ra với lượng lớn khi đốt hoàn toàn nhiên liệu chứa carbon?",
        answers: ["Carbon dioxide", "Helium", "Neon", "Argon"],
        correctAnswer: "Carbon dioxide",
        explanation:
          "Đáp án đúng: Carbon dioxide. Carbon trong nhiên liệu kết hợp với oxy khi cháy hoàn toàn.",
      },

      {
        id: "science-b03-007",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Đơn vị SI của năng lượng là gì?",
        answers: ["Joule", "Watt", "Volt", "Ampere"],
        correctAnswer: "Joule",
        explanation:
          "Đáp án đúng: Joule. Ký hiệu của joule là J.",
      },

      {
        id: "science-b03-008",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Watt là đơn vị đo đại lượng nào?",
        answers: ["Công suất", "Năng lượng", "Điện tích", "Khối lượng"],
        correctAnswer: "Công suất",
        explanation:
          "Đáp án đúng: Công suất. Một watt tương đương một joule năng lượng mỗi giây.",
      },

      {
        id: "science-b03-009",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "1 kilowatt bằng bao nhiêu watt?",
        answers: ["1.000 W", "100 W", "10.000 W", "10 W"],
        correctAnswer: "1.000 W",
        explanation:
          "Đáp án đúng: 1.000 W.",
      },

      {
        id: "science-b03-010",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "kWh thường được sử dụng để đo gì?",
        answers: ["Năng lượng", "Công suất tức thời", "Điện áp", "Dòng điện"],
        correctAnswer: "Năng lượng",
        explanation:
          "Đáp án đúng: Năng lượng. Một kilowatt-giờ là năng lượng sử dụng khi công suất 1 kW hoạt động trong 1 giờ.",
      },

      /* ================= THAN ĐÁ ================= */

      {
        id: "science-b03-011",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Than đá được hình thành chủ yếu từ vật chất nào?",
        answers: ["Tàn tích thực vật cổ đại", "Kim loại nóng chảy", "Nước biển", "Cát sa mạc"],
        correctAnswer: "Tàn tích thực vật cổ đại",
        explanation:
          "Đáp án đúng: Tàn tích thực vật cổ đại. Chúng bị chôn vùi và biến đổi qua hàng triệu năm.",
      },

      {
        id: "science-b03-012",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Quá trình hình thành than đá thường kéo dài trong khoảng thời gian nào?",
        answers: ["Hàng triệu năm", "Vài giờ", "Vài ngày", "Một tháng"],
        correctAnswer: "Hàng triệu năm",
        explanation:
          "Đáp án đúng: Hàng triệu năm. Vì vậy than được xếp vào nguồn năng lượng không tái tạo.",
      },

      {
        id: "science-b03-013",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Than đá từng là nguồn năng lượng đặc biệt quan trọng trong cuộc cách mạng nào?",
        answers: ["Cách mạng Công nghiệp", "Cách mạng Đồ đá", "Cách mạng kỹ thuật số", "Cách mạng nông nghiệp thời đồ đá mới"],
        correctAnswer: "Cách mạng Công nghiệp",
        explanation:
          "Đáp án đúng: Cách mạng Công nghiệp. Than cung cấp năng lượng cho động cơ hơi nước và nhiều ngành công nghiệp.",
      },

      {
        id: "science-b03-014",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trong nhà máy nhiệt điện than, than được đốt chủ yếu để làm gì?",
        answers: ["Đun nóng nước tạo hơi", "Tạo ánh sáng trực tiếp cho thành phố", "Làm lạnh turbine", "Tạo gió"],
        correctAnswer: "Đun nóng nước tạo hơi",
        explanation:
          "Đáp án đúng: Đun nóng nước tạo hơi. Hơi nước áp suất cao sau đó có thể làm quay turbine.",
      },

      {
        id: "science-b03-015",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trong nhà máy nhiệt điện truyền thống, turbine thường làm quay thiết bị nào để tạo điện?",
        answers: ["Máy phát điện", "Máy nén khí ô tô", "Pin", "Tấm pin Mặt Trời"],
        correctAnswer: "Máy phát điện",
        explanation:
          "Đáp án đúng: Máy phát điện. Chuyển động quay của turbine được chuyển thành điện năng.",
      },

      {
        id: "science-b03-016",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Loại than nào thường có hàm lượng carbon cao và giá trị nhiệt cao?",
        answers: ["Anthracite", "Than bùn", "Gỗ", "Rơm"],
        correctAnswer: "Anthracite",
        explanation:
          "Đáp án đúng: Anthracite, còn gọi là than antraxit.",
      },

      {
        id: "science-b03-017",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Than nâu còn thường được gọi là gì?",
        answers: ["Lignite", "Anthracite", "Graphene", "Methane"],
        correctAnswer: "Lignite",
        explanation:
          "Đáp án đúng: Lignite. Đây là loại than có cấp than tương đối thấp.",
      },

      {
        id: "science-b03-018",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Than đá thuộc nhóm tài nguyên nào?",
        answers: ["Không tái tạo", "Tái tạo nhanh", "Vô hạn", "Tạo lại trong vài ngày"],
        correctAnswer: "Không tái tạo",
        explanation:
          "Đáp án đúng: Không tái tạo.",
      },

      {
        id: "science-b03-019",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Một vấn đề môi trường lớn khi đốt than là gì?",
        answers: ["Phát thải CO2 và các chất ô nhiễm không khí", "Làm mất hoàn toàn trọng lực", "Tạo chân không", "Làm Trái Đất ngừng quay"],
        correctAnswer: "Phát thải CO2 và các chất ô nhiễm không khí",
        explanation:
          "Đáp án đúng: Phát thải CO2 và các chất ô nhiễm không khí.",
      },

      {
        id: "science-b03-020",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trước khi điện trở nên phổ biến, than đá được sử dụng rộng rãi để cung cấp năng lượng cho loại phương tiện nào?",
        answers: ["Đầu máy hơi nước", "Xe điện hiện đại", "Vệ tinh", "Máy bay phản lực"],
        correctAnswer: "Đầu máy hơi nước",
        explanation:
          "Đáp án đúng: Đầu máy hơi nước. Than được đốt để tạo hơi nước vận hành động cơ.",
      },

      /* ================= DẦU MỎ ================= */

      {
        id: "science-b03-021",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Dầu mỏ thô thường được khai thác từ đâu?",
        answers: ["Các mỏ dầu dưới lòng đất hoặc đáy biển", "Mây", "Sông", "Băng trên núi"],
        correctAnswer: "Các mỏ dầu dưới lòng đất hoặc đáy biển",
        explanation:
          "Đáp án đúng: Các mỏ dầu dưới lòng đất hoặc đáy biển.",
      },

      {
        id: "science-b03-022",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Dầu thô chủ yếu là hỗn hợp của nhóm hợp chất nào?",
        answers: ["Hydrocarbon", "Protein", "Muối", "Vitamin"],
        correctAnswer: "Hydrocarbon",
        explanation:
          "Đáp án đúng: Hydrocarbon. Đây là các hợp chất chủ yếu chứa carbon và hydro.",
      },

      {
        id: "science-b03-023",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nơi xử lý dầu thô thành nhiều sản phẩm khác nhau gọi là gì?",
        answers: ["Nhà máy lọc dầu", "Nhà máy thủy điện", "Trang trại gió", "Lò phản ứng hạt nhân"],
        correctAnswer: "Nhà máy lọc dầu",
        explanation:
          "Đáp án đúng: Nhà máy lọc dầu.",
      },

      {
        id: "science-b03-024",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Phương pháp quan trọng để tách dầu thô thành các phân đoạn dựa trên nhiệt độ sôi là gì?",
        answers: ["Chưng cất phân đoạn", "Điện phân", "Quang hợp", "Đông lạnh hoàn toàn"],
        correctAnswer: "Chưng cất phân đoạn",
        explanation:
          "Đáp án đúng: Chưng cất phân đoạn. Các thành phần có khoảng nhiệt độ sôi khác nhau được tách ra.",
      },

      {
        id: "science-b03-025",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Sản phẩm nào có thể được tạo ra từ dầu mỏ?",
        answers: ["Xăng", "Oxy nguyên chất tự nhiên", "Nước", "Uranium"],
        correctAnswer: "Xăng",
        explanation:
          "Đáp án đúng: Xăng. Dầu mỏ còn là nguồn tạo diesel, nhiên liệu phản lực, nhựa và nhiều hóa chất.",
      },

      {
        id: "science-b03-026",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Diesel có thể được sản xuất từ nguồn nào?",
        answers: ["Dầu mỏ", "Ánh sáng Mặt Trời trực tiếp", "Gió", "Nước tinh khiết"],
        correctAnswer: "Dầu mỏ",
        explanation:
          "Đáp án đúng: Dầu mỏ. Diesel dầu mỏ là một sản phẩm quan trọng của quá trình lọc dầu.",
      },

      {
        id: "science-b03-027",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nhiên liệu phản lực Jet A/Jet A-1 thuộc nhóm nhiên liệu gần với loại nào?",
        answers: ["Kerosene", "Than đá", "Hydro rắn", "Gỗ"],
        correctAnswer: "Kerosene",
        explanation:
          "Đáp án đúng: Kerosene. Nhiên liệu phản lực thương mại thường dựa trên kerosene.",
      },

      {
        id: "science-b03-028",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Bitumen từ dầu mỏ thường được sử dụng nhiều trong lĩnh vực nào?",
        answers: ["Làm đường", "Sản xuất oxy", "Chế tạo pin Mặt Trời trực tiếp", "Tạo nước uống"],
        correctAnswer: "Làm đường",
        explanation:
          "Đáp án đúng: Làm đường. Bitumen là thành phần quan trọng trong vật liệu asphalt.",
      },

      {
        id: "science-b03-029",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Cracking trong công nghiệp dầu mỏ nhằm mục đích gì?",
        answers: ["Phá vỡ hydrocarbon lớn thành các phân tử nhỏ hơn", "Đóng băng dầu", "Biến dầu thành kim loại", "Loại bỏ toàn bộ carbon"],
        correctAnswer: "Phá vỡ hydrocarbon lớn thành các phân tử nhỏ hơn",
        explanation:
          "Đáp án đúng: Phá vỡ các phân tử hydrocarbon lớn để tạo các sản phẩm hữu ích hơn.",
      },

      {
        id: "science-b03-030",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Dầu mỏ được xếp vào nguồn năng lượng không tái tạo vì sao?",
        answers: ["Hình thành rất chậm qua thời gian địa chất", "Không thể cháy", "Không chứa năng lượng", "Chỉ tồn tại trên biển"],
        correctAnswer: "Hình thành rất chậm qua thời gian địa chất",
        explanation:
          "Đáp án đúng: Hình thành rất chậm qua thời gian địa chất.",
      },

      /* ================= XĂNG ================= */

      {
        id: "science-b03-031",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Xăng được sử dụng phổ biến nhất cho loại động cơ nào?",
        answers: ["Động cơ đánh lửa bằng bugi", "Turbine thủy điện", "Động cơ điện thuần túy", "Lò phản ứng hạt nhân"],
        correctAnswer: "Động cơ đánh lửa bằng bugi",
        explanation:
          "Đáp án đúng: Động cơ đánh lửa bằng bugi. Đây là nguyên lý phổ biến của động cơ xăng.",
      },

      {
        id: "science-b03-032",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Trong động cơ xăng, bộ phận nào tạo tia lửa để đốt hỗn hợp nhiên liệu-không khí?",
        answers: ["Bugi", "Piston", "Trục khuỷu", "Bộ tản nhiệt"],
        correctAnswer: "Bugi",
        explanation:
          "Đáp án đúng: Bugi.",
      },

      {
        id: "science-b03-033",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Chỉ số octane của xăng chủ yếu thể hiện khả năng nào?",
        answers: ["Chống kích nổ", "Độ nhớt của dầu động cơ", "Khả năng dẫn điện", "Khối lượng của xăng"],
        correctAnswer: "Chống kích nổ",
        explanation:
          "Đáp án đúng: Chống kích nổ. Octane cao hơn thể hiện khả năng chống tự kích nổ tốt hơn trong điều kiện thử nghiệm.",
      },

      {
        id: "science-b03-034",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "RON 95 trên xăng liên quan đến đại lượng nào?",
        answers: ["Chỉ số octane nghiên cứu", "Điện áp", "Nhiệt độ đông đặc", "Khối lượng riêng của nước"],
        correctAnswer: "Chỉ số octane nghiên cứu",
        explanation:
          "Đáp án đúng: Chỉ số octane nghiên cứu, Research Octane Number.",
      },

      {
        id: "science-b03-035",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Xăng E10 thường có ý nghĩa gì?",
        answers: ["Xăng pha khoảng 10% ethanol", "Xăng chứa 10% nước", "Xăng có 10 octane", "Xăng dành cho 10 xi-lanh"],
        correctAnswer: "Xăng pha khoảng 10% ethanol",
        explanation:
          "Đáp án đúng: Xăng pha khoảng 10% ethanol theo thể tích.",
      },

      {
        id: "science-b03-036",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Ethanol có thể được sản xuất từ nguyên liệu sinh học nào?",
        answers: ["Mía hoặc ngô", "Sắt", "Đồng", "Cát"],
        correctAnswer: "Mía hoặc ngô",
        explanation:
          "Đáp án đúng: Mía hoặc ngô. Ethanol nhiên liệu có thể được sản xuất bằng lên men nguyên liệu giàu đường hoặc tinh bột.",
      },

      {
        id: "science-b03-037",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trong động cơ bốn kỳ, kỳ nào hỗn hợp cháy đẩy piston tạo công hữu ích?",
        answers: ["Kỳ nổ/sinh công", "Kỳ hút", "Kỳ xả", "Kỳ nén"],
        correctAnswer: "Kỳ nổ/sinh công",
        explanation:
          "Đáp án đúng: Kỳ nổ/sinh công. Khí cháy giãn nở đẩy piston xuống.",
      },

      {
        id: "science-b03-038",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Bốn kỳ cơ bản của động cơ xăng bốn kỳ là gì?",
        answers: ["Hút, nén, sinh công, xả", "Đốt, đông, chảy, bay hơi", "Nạp điện, xả điện, quay, dừng", "Nâng, hạ, trái, phải"],
        correctAnswer: "Hút, nén, sinh công, xả",
        explanation:
          "Đáp án đúng: Hút, nén, sinh công và xả.",
      },

      {
        id: "science-b03-039",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Bộ phận nào chuyển chuyển động tịnh tiến của piston thành chuyển động quay?",
        answers: ["Trục khuỷu", "Bugi", "Bình nhiên liệu", "Bộ lọc khí"],
        correctAnswer: "Trục khuỷu",
        explanation:
          "Đáp án đúng: Trục khuỷu, thông qua thanh truyền.",
      },

      {
        id: "science-b03-040",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Bộ xúc tác khí thải trên ô tô xăng có mục tiêu chính nào?",
        answers: ["Giảm một số chất ô nhiễm trong khí thải", "Tăng kích thước động cơ", "Làm xăng không cháy", "Tạo điện cho cả thành phố"],
        correctAnswer: "Giảm một số chất ô nhiễm trong khí thải",
        explanation:
          "Đáp án đúng: Giảm một số chất ô nhiễm trong khí thải như CO, hydrocarbon chưa cháy và NOx.",
      },

      /* ================= DIESEL ================= */

      {
        id: "science-b03-041",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Động cơ diesel thông thường có cần bugi đánh lửa như động cơ xăng không?",
        answers: ["Không", "Có, luôn luôn", "Chỉ khi chạy nhanh", "Chỉ khi xe có 4 bánh"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Không. Động cơ diesel sử dụng nhiệt sinh ra do nén không khí để làm nhiên liệu tự cháy.",
      },

      {
        id: "science-b03-042",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Động cơ diesel làm nhiên liệu cháy chủ yếu nhờ yếu tố nào?",
        answers: ["Nhiệt độ cao do nén không khí", "Tia lửa bugi chính", "Ánh sáng Mặt Trời", "Pin lithium"],
        correctAnswer: "Nhiệt độ cao do nén không khí",
        explanation:
          "Đáp án đúng: Nhiệt độ cao do nén không khí.",
      },

      {
        id: "science-b03-043",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Ai là người gắn liền với sự phát triển động cơ diesel?",
        answers: ["Rudolf Diesel", "James Watt", "Nikola Tesla", "Alexander Fleming"],
        correctAnswer: "Rudolf Diesel",
        explanation:
          "Đáp án đúng: Rudolf Diesel. Động cơ mang tên ông.",
      },

      {
        id: "science-b03-044",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Rudolf Diesel nhận bằng sáng chế quan trọng cho ý tưởng động cơ của mình vào thập niên nào?",
        answers: ["Thập niên 1890", "Thập niên 1690", "Thập niên 1790", "Thập niên 1990"],
        correctAnswer: "Thập niên 1890",
        explanation:
          "Đáp án đúng: Thập niên 1890. Công nghệ diesel phát triển vào cuối thế kỷ XIX.",
      },

      {
        id: "science-b03-045",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "So với nhiều động cơ xăng tương đương, động cơ diesel thường có đặc điểm nào?",
        answers: ["Hiệu suất nhiệt cao hơn", "Luôn nhẹ hơn rất nhiều", "Không tạo khí thải", "Không cần làm mát"],
        correctAnswer: "Hiệu suất nhiệt cao hơn",
        explanation:
          "Đáp án đúng: Hiệu suất nhiệt thường cao hơn, một lý do diesel được dùng nhiều trong vận tải nặng.",
      },

      {
        id: "science-b03-046",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Động cơ diesel được sử dụng phổ biến trên phương tiện nào?",
        answers: ["Xe tải hạng nặng", "Xe đạp thường", "Tàu lượn không động cơ", "Vệ tinh"],
        correctAnswer: "Xe tải hạng nặng",
        explanation:
          "Đáp án đúng: Xe tải hạng nặng. Diesel cũng phổ biến trên tàu thủy và nhiều máy công nghiệp.",
      },

      {
        id: "science-b03-047",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Chỉ số cetane của nhiên liệu diesel liên quan chủ yếu đến điều gì?",
        answers: ["Khả năng tự bắt cháy", "Khả năng dẫn điện", "Màu nhiên liệu", "Khối lượng động cơ"],
        correctAnswer: "Khả năng tự bắt cháy",
        explanation:
          "Đáp án đúng: Khả năng tự bắt cháy. Cetane cao thường tương ứng với thời gian trễ đánh lửa ngắn hơn.",
      },

      {
        id: "science-b03-048",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Turbocharger trên động cơ đốt trong có tác dụng chính nào?",
        answers: ["Nén thêm không khí đưa vào động cơ", "Làm bánh xe lớn hơn", "Tạo xăng", "Thay thế piston"],
        correctAnswer: "Nén thêm không khí đưa vào động cơ",
        explanation:
          "Đáp án đúng: Nén thêm không khí vào động cơ, cho phép đốt nhiều nhiên liệu hơn khi cần.",
      },

      {
        id: "science-b03-049",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Turbocharger thường tận dụng năng lượng từ đâu?",
        answers: ["Khí thải", "Bánh xe", "Đèn pha", "Ắc quy duy nhất"],
        correctAnswer: "Khí thải",
        explanation:
          "Đáp án đúng: Khí thải làm quay turbine nối với máy nén.",
      },

      {
        id: "science-b03-050",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Biodiesel có thể được sản xuất từ nguồn nào?",
        answers: ["Dầu thực vật hoặc chất béo", "Đá granite", "Cát", "Nước tinh khiết"],
        correctAnswer: "Dầu thực vật hoặc chất béo",
        explanation:
          "Đáp án đúng: Dầu thực vật hoặc chất béo có thể được chuyển hóa thành biodiesel.",
      },

      /* ================= KHÍ TỰ NHIÊN ================= */

      {
        id: "science-b03-051",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Thành phần chính của khí tự nhiên là gì?",
        answers: ["Methane", "Oxy", "Nitơ", "Helium"],
        correctAnswer: "Methane",
        explanation:
          "Đáp án đúng: Methane, công thức hóa học CH4.",
      },

      {
        id: "science-b03-052",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Công thức hóa học của methane là gì?",
        answers: ["CH4", "CO2", "H2O", "O2"],
        correctAnswer: "CH4",
        explanation:
          "Đáp án đúng: CH4.",
      },

      {
        id: "science-b03-053",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "CNG là viết tắt của loại nhiên liệu nào?",
        answers: ["Khí tự nhiên nén", "Khí tự nhiên đông đá", "Carbon nguyên chất", "Than nghiền"],
        correctAnswer: "Khí tự nhiên nén",
        explanation:
          "Đáp án đúng: Compressed Natural Gas, tức khí tự nhiên nén.",
      },

      {
        id: "science-b03-054",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "LNG là gì?",
        answers: ["Khí tự nhiên hóa lỏng", "Xăng không chì", "Than lỏng", "Hydro nén"],
        correctAnswer: "Khí tự nhiên hóa lỏng",
        explanation:
          "Đáp án đúng: Liquefied Natural Gas, tức khí tự nhiên hóa lỏng.",
      },

      {
        id: "science-b03-055",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Tại sao khí tự nhiên được hóa lỏng thành LNG để vận chuyển đường dài bằng tàu?",
        answers: ["Giảm mạnh thể tích", "Tăng trọng lực", "Biến thành kim loại", "Loại bỏ toàn bộ carbon"],
        correctAnswer: "Giảm mạnh thể tích",
        explanation:
          "Đáp án đúng: Giảm mạnh thể tích, giúp việc lưu trữ và vận chuyển lượng lớn khí thuận tiện hơn.",
      },

      {
        id: "science-b03-056",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "LNG chủ yếu được tạo bằng cách làm gì với khí tự nhiên?",
        answers: ["Làm lạnh đến nhiệt độ rất thấp", "Đun đến hàng nghìn độ", "Trộn với than", "Chiếu tia X"],
        correctAnswer: "Làm lạnh đến nhiệt độ rất thấp",
        explanation:
          "Đáp án đúng: Làm lạnh khí tự nhiên đến khoảng -162°C ở áp suất gần khí quyển để hóa lỏng.",
      },

      {
        id: "science-b03-057",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Khí tự nhiên có thể được sử dụng để làm gì?",
        answers: ["Phát điện", "Tạo trọng lực", "Tạo Mặt Trời", "Dừng chuyển động Trái Đất"],
        correctAnswer: "Phát điện",
        explanation:
          "Đáp án đúng: Phát điện. Khí tự nhiên còn được dùng để sưởi, nấu ăn và trong công nghiệp.",
      },

      {
        id: "science-b03-058",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Nhà máy điện chu trình hỗn hợp khí thường kết hợp những thiết bị nào?",
        answers: ["Turbine khí và turbine hơi", "Pin và xe đạp", "Cánh buồm và turbine gió", "Động cơ diesel và tên lửa"],
        correctAnswer: "Turbine khí và turbine hơi",
        explanation:
          "Đáp án đúng: Turbine khí và turbine hơi. Nhiệt khí thải từ turbine khí được tận dụng để tạo hơi chạy turbine thứ hai.",
      },

      {
        id: "science-b03-059",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "So với than, đốt khí tự nhiên thường phát thải CO2 trên mỗi đơn vị năng lượng như thế nào?",
        answers: ["Thấp hơn", "Cao hơn rất nhiều trong mọi trường hợp", "Bằng 0", "Không chứa carbon nên luôn bằng 0"],
        correctAnswer: "Thấp hơn",
        explanation:
          "Đáp án đúng: Thấp hơn khi xét phát thải trực tiếp từ quá trình đốt trên mỗi đơn vị năng lượng, dù khí tự nhiên vẫn là nhiên liệu hóa thạch.",
      },

      {
        id: "science-b03-060",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Rò rỉ methane đáng chú ý về môi trường vì methane là gì?",
        answers: ["Một khí nhà kính mạnh", "Một kim loại", "Một loại nước", "Một chất không tương tác với khí hậu"],
        correctAnswer: "Một khí nhà kính mạnh",
        explanation:
          "Đáp án đúng: Một khí nhà kính mạnh.",
      },

      /* ================= ĐIỆN ================= */

      {
        id: "science-b03-061",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Điện có phải là nguồn năng lượng sơ cấp giống than đá trong mọi trường hợp không?",
        answers: ["Không", "Có", "Chỉ vào ban đêm", "Chỉ khi dùng pin"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Không. Điện thường là dạng năng lượng thứ cấp được tạo ra từ các nguồn như than, khí, hạt nhân, nước, gió hoặc Mặt Trời.",
      },

      {
        id: "science-b03-062",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Thiết bị nào chuyển cơ năng thành điện năng?",
        answers: ["Máy phát điện", "Động cơ điện", "Bóng đèn", "Điện trở"],
        correctAnswer: "Máy phát điện",
        explanation:
          "Đáp án đúng: Máy phát điện.",
      },

      {
        id: "science-b03-063",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Động cơ điện chuyển điện năng chủ yếu thành dạng năng lượng nào?",
        answers: ["Cơ năng", "Năng lượng hạt nhân", "Năng lượng hóa học", "Năng lượng hấp dẫn"],
        correctAnswer: "Cơ năng",
        explanation:
          "Đáp án đúng: Cơ năng.",
      },

      {
        id: "science-b03-064",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Máy phát điện hoạt động dựa nhiều vào hiện tượng vật lý nào?",
        answers: ["Cảm ứng điện từ", "Quang hợp", "Phóng xạ alpha bắt buộc", "Bay hơi nước"],
        correctAnswer: "Cảm ứng điện từ",
        explanation:
          "Đáp án đúng: Cảm ứng điện từ. Sự biến thiên từ thông có thể tạo ra suất điện động.",
      },

      {
        id: "science-b03-065",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Nhà khoa học nào nổi tiếng với khám phá về cảm ứng điện từ?",
        answers: ["Michael Faraday", "Charles Darwin", "Louis Pasteur", "Galileo Galilei"],
        correctAnswer: "Michael Faraday",
        explanation:
          "Đáp án đúng: Michael Faraday. Các thí nghiệm của ông vào năm 1831 có vai trò nền tảng đối với máy phát điện.",
      },

      {
        id: "science-b03-066",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Máy biến áp được sử dụng chủ yếu với loại dòng điện nào?",
        answers: ["Dòng điện xoay chiều", "Dòng điện tĩnh", "Không cần điện", "Chỉ dòng từ pin AA"],
        correctAnswer: "Dòng điện xoay chiều",
        explanation:
          "Đáp án đúng: Dòng điện xoay chiều. Máy biến áp có thể tăng hoặc giảm điện áp AC.",
      },

      {
        id: "science-b03-067",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Tại sao điện năng thường được truyền tải ở điện áp cao?",
        answers: ["Giúp giảm tổn hao trên đường dây đối với cùng công suất truyền", "Làm electron nặng hơn", "Tạo thêm năng lượng miễn phí", "Loại bỏ hoàn toàn điện trở"],
        correctAnswer: "Giúp giảm tổn hao trên đường dây đối với cùng công suất truyền",
        explanation:
          "Đáp án đúng: Điện áp cao cho phép giảm dòng điện đối với cùng công suất, từ đó giảm tổn thất I²R.",
      },

      {
        id: "science-b03-068",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Mạng lưới truyền và phân phối điện rộng lớn thường được gọi là gì?",
        answers: ["Lưới điện", "Đường băng", "Đường ống dầu", "Quỹ đạo"],
        correctAnswer: "Lưới điện",
        explanation:
          "Đáp án đúng: Lưới điện.",
      },

      {
        id: "science-b03-069",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Điện xoay chiều được viết tắt phổ biến là gì?",
        answers: ["AC", "DC", "EV", "ICE"],
        correctAnswer: "AC",
        explanation:
          "Đáp án đúng: AC, Alternating Current.",
      },

      {
        id: "science-b03-070",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Điện một chiều được viết tắt phổ biến là gì?",
        answers: ["DC", "AC", "HVAC", "RPM"],
        correctAnswer: "DC",
        explanation:
          "Đáp án đúng: DC, Direct Current.",
      },

      /* ================= PIN & LƯU TRỮ ================= */

      {
        id: "science-b03-071",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Pin lưu trữ năng lượng chủ yếu dưới dạng nào?",
        answers: ["Hóa năng", "Trọng lực", "Âm thanh", "Ánh sáng"],
        correctAnswer: "Hóa năng",
        explanation:
          "Đáp án đúng: Hóa năng. Khi pin phóng điện, phản ứng điện hóa tạo ra điện năng.",
      },

      {
        id: "science-b03-072",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Loại pin nào được sử dụng rất phổ biến trong điện thoại thông minh và xe điện?",
        answers: ["Lithium-ion", "Pin than đá", "Pin hơi nước", "Pin cát"],
        correctAnswer: "Lithium-ion",
        explanation:
          "Đáp án đúng: Lithium-ion.",
      },

      {
        id: "science-b03-073",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trong pin lithium-ion, ion lithium di chuyển giữa hai điện cực thông qua môi trường nào?",
        answers: ["Chất điện phân", "Chân không hoàn toàn", "Không khí bên ngoài bắt buộc", "Dầu động cơ"],
        correctAnswer: "Chất điện phân",
        explanation:
          "Đáp án đúng: Chất điện phân cho phép ion di chuyển giữa các điện cực.",
      },

      {
        id: "science-b03-074",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Pin có thể sạc lại được gọi chung là gì?",
        answers: ["Pin thứ cấp", "Pin sơ cấp", "Nhiên liệu hóa thạch", "Turbine"],
        correctAnswer: "Pin thứ cấp",
        explanation:
          "Đáp án đúng: Pin thứ cấp. Phản ứng điện hóa có thể được đảo ngược ở mức độ thiết kế cho phép.",
      },

      {
        id: "science-b03-075",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Ắc quy chì-axit được sử dụng phổ biến trong ô tô truyền thống để làm gì?",
        answers: ["Khởi động động cơ và cấp điện cho hệ thống", "Làm nhiên liệu chính cho động cơ", "Thay xăng", "Tạo khí oxy"],
        correctAnswer: "Khởi động động cơ và cấp điện cho hệ thống",
        explanation:
          "Đáp án đúng: Khởi động động cơ và hỗ trợ hệ thống điện.",
      },

      {
        id: "science-b03-076",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Dung lượng pin thường được biểu thị bằng đơn vị nào trong nhiều thiết bị?",
        answers: ["Ah hoặc mAh", "km/h", "Pascal", "Newton"],
        correctAnswer: "Ah hoặc mAh",
        explanation:
          "Đáp án đúng: Ampere-giờ hoặc milliampere-giờ thường được dùng để biểu thị dung lượng điện tích.",
      },

      {
        id: "science-b03-077",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Năng lượng của bộ pin xe điện thường được biểu thị bằng đơn vị nào?",
        answers: ["kWh", "km", "kg/m", "rpm"],
        correctAnswer: "kWh",
        explanation:
          "Đáp án đúng: kWh. Ví dụ một bộ pin có thể có dung lượng năng lượng hàng chục kWh.",
      },

      {
        id: "science-b03-078",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "BMS trong bộ pin hiện đại có nghĩa là gì?",
        answers: ["Hệ thống quản lý pin", "Hệ thống phanh cơ khí", "Máy phát hơi", "Hệ thống lọc dầu"],
        correctAnswer: "Hệ thống quản lý pin",
        explanation:
          "Đáp án đúng: Battery Management System. BMS giám sát các thông số quan trọng của bộ pin.",
      },

      {
        id: "science-b03-079",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Một nhiệm vụ quan trọng của BMS là gì?",
        answers: ["Theo dõi điện áp, nhiệt độ và trạng thái pin", "Tạo xăng", "Làm bánh xe quay trực tiếp", "Sản xuất lithium"],
        correctAnswer: "Theo dõi điện áp, nhiệt độ và trạng thái pin",
        explanation:
          "Đáp án đúng: BMS giúp kiểm soát hoạt động của các cell và bảo vệ bộ pin.",
      },

      {
        id: "science-b03-080",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Phanh tái sinh trên xe điện giúp làm gì?",
        answers: ["Thu hồi một phần động năng thành điện năng", "Tạo xăng", "Loại bỏ pin", "Tăng trọng lực xe"],
        correctAnswer: "Thu hồi một phần động năng thành điện năng",
        explanation:
          "Đáp án đúng: Motor có thể hoạt động như máy phát khi giảm tốc và đưa một phần năng lượng trở lại pin.",
      },

      /* ================= THỦY ĐIỆN ================= */

      {
        id: "science-b03-081",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nhà máy thủy điện sử dụng năng lượng chủ yếu của gì?",
        answers: ["Nước", "Than", "Xăng", "Uranium"],
        correctAnswer: "Nước",
        explanation:
          "Đáp án đúng: Nước. Thế năng và động năng của nước được chuyển thành cơ năng rồi điện năng.",
      },

      {
        id: "science-b03-082",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nước trong nhà máy thủy điện thường làm quay thiết bị nào?",
        answers: ["Turbine", "Pin", "Tấm pin Mặt Trời", "Bugi"],
        correctAnswer: "Turbine",
        explanation:
          "Đáp án đúng: Turbine.",
      },

      {
        id: "science-b03-083",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Turbine thủy điện nối với thiết bị nào để sản xuất điện?",
        answers: ["Máy phát điện", "Bình xăng", "Bộ xúc tác", "Máy nén điều hòa"],
        correctAnswer: "Máy phát điện",
        explanation:
          "Đáp án đúng: Máy phát điện.",
      },

      {
        id: "science-b03-084",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Đập thủy điện có thể lưu trữ năng lượng chủ yếu dưới dạng nào?",
        answers: ["Thế năng hấp dẫn của nước", "Hóa năng của xăng", "Năng lượng hạt nhân", "Năng lượng âm thanh"],
        correctAnswer: "Thế năng hấp dẫn của nước",
        explanation:
          "Đáp án đúng: Thế năng hấp dẫn của nước ở độ cao.",
      },

      {
        id: "science-b03-085",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Thủy điện tích năng lưu trữ năng lượng bằng cách nào?",
        answers: ["Bơm nước lên hồ cao khi có điện dư", "Đốt nước", "Biến nước thành dầu", "Nén than"],
        correctAnswer: "Bơm nước lên hồ cao khi có điện dư",
        explanation:
          "Đáp án đúng: Điện dư được dùng bơm nước lên cao, sau đó nước được xả xuống qua turbine khi cần phát điện.",
      },

      /* ================= NĂNG LƯỢNG MẶT TRỜI ================= */

      {
        id: "science-b03-086",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Tấm pin quang điện chuyển đổi trực tiếp dạng năng lượng nào thành điện?",
        answers: ["Ánh sáng", "Âm thanh", "Trọng lực", "Hóa năng của than"],
        correctAnswer: "Ánh sáng",
        explanation:
          "Đáp án đúng: Ánh sáng.",
      },

      {
        id: "science-b03-087",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Vật liệu bán dẫn phổ biến trong pin Mặt Trời hiện nay là gì?",
        answers: ["Silicon", "Gỗ", "Than", "Đồng nguyên chất duy nhất"],
        correctAnswer: "Silicon",
        explanation:
          "Đáp án đúng: Silicon. Nhiều cell quang điện thương mại sử dụng silicon tinh thể.",
      },

      {
        id: "science-b03-088",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Pin Mặt Trời tạo điện dựa trên hiệu ứng nào?",
        answers: ["Hiệu ứng quang điện/quang điện áp", "Hiệu ứng nhà kính", "Hiệu ứng Doppler", "Hiệu ứng Coriolis"],
        correctAnswer: "Hiệu ứng quang điện/quang điện áp",
        explanation:
          "Đáp án đúng: Hiệu ứng quang điện áp trong vật liệu bán dẫn tạo ra dòng điện khi hấp thụ photon.",
      },

      {
        id: "science-b03-089",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Điện do nhiều hệ pin Mặt Trời tạo ra ban đầu thường là loại nào?",
        answers: ["DC", "AC", "Không phải điện", "Chỉ điện tĩnh"],
        correctAnswer: "DC",
        explanation:
          "Đáp án đúng: DC, tức dòng điện một chiều.",
      },

      {
        id: "science-b03-090",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Thiết bị inverter trong hệ thống điện Mặt Trời thường có nhiệm vụ gì?",
        answers: ["Chuyển DC thành AC", "Chuyển nước thành hydro", "Chuyển than thành dầu", "Chuyển AC thành ánh sáng duy nhất"],
        correctAnswer: "Chuyển DC thành AC",
        explanation:
          "Đáp án đúng: Chuyển điện DC từ các tấm pin thành AC phù hợp với nhiều thiết bị và lưới điện.",
      },

      /* ================= GIÓ ================= */

      {
        id: "science-b03-091",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Turbine gió chuyển động năng của gì thành điện năng?",
        answers: ["Không khí chuyển động", "Nước", "Than", "Dầu"],
        correctAnswer: "Không khí chuyển động",
        explanation:
          "Đáp án đúng: Không khí chuyển động, tức gió.",
      },

      {
        id: "science-b03-092",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Cánh turbine gió làm quay bộ phận nào để cuối cùng tạo điện?",
        answers: ["Rotor", "Bugi", "Piston ô tô", "Pin lithium"],
        correctAnswer: "Rotor",
        explanation:
          "Đáp án đúng: Rotor. Chuyển động quay sau đó được truyền tới hệ thống phát điện.",
      },

      {
        id: "science-b03-093",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Turbine gió ngoài khơi được đặt ở đâu?",
        answers: ["Trên biển", "Trong mỏ than", "Dưới lòng đất", "Trên Mặt Trăng"],
        correctAnswer: "Trên biển",
        explanation:
          "Đáp án đúng: Trên biển. Nhiều khu vực ngoài khơi có nguồn gió mạnh và ổn định.",
      },

      {
        id: "science-b03-094",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Điện gió có cần đốt nhiên liệu trong quá trình turbine phát điện không?",
        answers: ["Không", "Có, luôn phải đốt than", "Có, luôn phải đốt xăng", "Chỉ đốt diesel"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Không. Turbine khai thác động năng của gió.",
      },

      /* ================= HẠT NHÂN ================= */

      {
        id: "science-b03-095",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nhà máy điện hạt nhân hiện nay chủ yếu tạo năng lượng từ quá trình nào?",
        answers: ["Phân hạch hạt nhân", "Quang hợp", "Đốt xăng", "Đốt methane trong lò phản ứng"],
        correctAnswer: "Phân hạch hạt nhân",
        explanation:
          "Đáp án đúng: Phân hạch hạt nhân.",
      },

      {
        id: "science-b03-096",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Nhiên liệu phổ biến trong nhiều lò phản ứng hạt nhân là nguyên tố nào?",
        answers: ["Uranium", "Sắt", "Nhôm", "Silicon"],
        correctAnswer: "Uranium",
        explanation:
          "Đáp án đúng: Uranium. Uranium-235 là đồng vị phân hạch quan trọng trong nhiều lò phản ứng.",
      },

      {
        id: "science-b03-097",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trong phân hạch hạt nhân, điều gì xảy ra với một hạt nhân nặng?",
        answers: ["Tách thành các hạt nhân nhỏ hơn và giải phóng năng lượng", "Biến thành nước", "Mất toàn bộ khối lượng", "Biến thành ánh sáng mà không có sản phẩm khác"],
        correctAnswer: "Tách thành các hạt nhân nhỏ hơn và giải phóng năng lượng",
        explanation:
          "Đáp án đúng: Hạt nhân nặng phân chia thành các hạt nhân nhẹ hơn, đồng thời giải phóng năng lượng và neutron.",
      },

      {
        id: "science-b03-098",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Nhiệt từ lò phản ứng hạt nhân cuối cùng thường được dùng để làm gì trong nhà máy điện?",
        answers: ["Tạo hơi để quay turbine", "Tạo xăng", "Tạo gió tự nhiên", "Làm pin lithium"],
        correctAnswer: "Tạo hơi để quay turbine",
        explanation:
          "Đáp án đúng: Tạo hơi hoặc truyền nhiệt tới hệ thống tạo hơi để quay turbine phát điện.",
      },

      /* ================= HYDRO ================= */

      {
        id: "science-b03-099",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Pin nhiên liệu hydro tạo điện bằng cách kết hợp hydro với chất nào?",
        answers: ["Oxy", "Than", "Uranium", "Silicon"],
        correctAnswer: "Oxy",
        explanation:
          "Đáp án đúng: Oxy. Phản ứng điện hóa tạo ra điện, với nước là sản phẩm chính tại điểm sử dụng của pin nhiên liệu hydro.",
      },

      {
        id: "science-b03-100",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Điện phân nước có thể được sử dụng để sản xuất khí nào?",
        answers: ["Hydro", "Methane trực tiếp", "Propane", "Carbon dioxide duy nhất"],
        correctAnswer: "Hydro",
        explanation:
          "Đáp án đúng: Hydro. Điện năng được sử dụng để tách nước thành hydro và oxy.",
      },

/* =====================================================
   BLOCK 3 - NHIÊN LIỆU & NĂNG LƯỢNG
   fuels
   PHẦN 2: 101 → 200
===================================================== */

/* ================= LỊCH SỬ NĂNG LƯỢNG ================= */

      {
        id: "science-b03-101",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nguồn năng lượng nào được con người sử dụng từ rất sớm để sưởi ấm và nấu ăn?",
        answers: ["Củi", "Uranium", "Pin lithium-ion", "Khí hydro"],
        correctAnswer: "Củi",
        explanation:
          "Đáp án đúng: Củi. Việc kiểm soát lửa và sử dụng sinh khối là một trong những bước phát triển năng lượng sớm nhất của con người.",
      },

      {
        id: "science-b03-102",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Trước thời đại động cơ, con người thường tận dụng sức gió bằng thiết bị nào?",
        answers: ["Cối xay gió", "Lò phản ứng", "Động cơ diesel", "Pin điện"],
        correctAnswer: "Cối xay gió",
        explanation:
          "Đáp án đúng: Cối xay gió. Sức gió từng được sử dụng để nghiền ngũ cốc và bơm nước.",
      },

      {
        id: "science-b03-103",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Bánh xe nước cổ đại tận dụng năng lượng của gì?",
        answers: ["Dòng nước", "Than", "Dầu mỏ", "Điện"],
        correctAnswer: "Dòng nước",
        explanation:
          "Đáp án đúng: Dòng nước. Đây là tiền thân về nguyên lý của turbine thủy điện hiện đại.",
      },

      {
        id: "science-b03-104",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Nguồn nhiên liệu nào đóng vai trò đặc biệt quan trọng trong Cách mạng Công nghiệp?",
        answers: ["Than đá", "Hydro", "Pin lithium-ion", "Năng lượng Mặt Trời"],
        correctAnswer: "Than đá",
        explanation:
          "Đáp án đúng: Than đá. Than cung cấp nhiệt cho động cơ hơi nước và nhiều ngành công nghiệp.",
      },

      {
        id: "science-b03-105",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Động cơ hơi nước cải tiến của James Watt phát triển mạnh vào thế kỷ nào?",
        answers: ["Thế kỷ XVIII", "Thế kỷ XV", "Thế kỷ XX", "Thế kỷ XXI"],
        correctAnswer: "Thế kỷ XVIII",
        explanation:
          "Đáp án đúng: Thế kỷ XVIII. Các cải tiến của James Watt từ thập niên 1760 giúp động cơ hơi nước hiệu quả hơn.",
      },

      {
        id: "science-b03-106",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "James Watt nổi tiếng vì cải tiến công nghệ nào?",
        answers: ["Động cơ hơi nước", "Pin lithium-ion", "Turbine gió", "Lò phản ứng hạt nhân"],
        correctAnswer: "Động cơ hơi nước",
        explanation:
          "Đáp án đúng: Động cơ hơi nước. Watt không phải người đầu tiên chế tạo động cơ hơi nước nhưng có những cải tiến rất quan trọng.",
      },

      {
        id: "science-b03-107",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Động cơ hơi nước chuyển năng lượng nhiệt thành dạng năng lượng nào để vận hành máy móc?",
        answers: ["Cơ năng", "Quang năng", "Năng lượng hạt nhân", "Năng lượng hóa học"],
        correctAnswer: "Cơ năng",
        explanation:
          "Đáp án đúng: Cơ năng. Hơi nước tạo áp suất để thực hiện công cơ học.",
      },

      {
        id: "science-b03-108",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Tên đơn vị công suất watt được đặt theo tên của ai?",
        answers: ["James Watt", "Michael Faraday", "Alessandro Volta", "Georg Ohm"],
        correctAnswer: "James Watt",
        explanation:
          "Đáp án đúng: James Watt.",
      },

      {
        id: "science-b03-109",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Việc sử dụng than quy mô lớn đã giúp thúc đẩy ngành vận tải nào trong thế kỷ XIX?",
        answers: ["Đường sắt hơi nước", "Máy bay phản lực", "Xe điện pin lithium", "Tên lửa"],
        correctAnswer: "Đường sắt hơi nước",
        explanation:
          "Đáp án đúng: Đường sắt hơi nước. Đầu máy sử dụng than để đun nước tạo hơi.",
      },

      {
        id: "science-b03-110",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Tàu thủy chạy bằng hơi nước ban đầu thường đốt nhiên liệu nào?",
        answers: ["Than hoặc củi", "Hydro lỏng", "Uranium", "Pin lithium-ion"],
        correctAnswer: "Than hoặc củi",
        explanation:
          "Đáp án đúng: Than hoặc củi. Nhiệt được dùng để tạo hơi nước vận hành động cơ.",
      },

      /* ================= LỊCH SỬ DẦU MỎ ================= */

      {
        id: "science-b03-111",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Giếng dầu nổi tiếng của Edwin Drake tại Pennsylvania được khoan thành công vào năm nào?",
        answers: ["1859", "1759", "1959", "1659"],
        correctAnswer: "1859",
        explanation:
          "Đáp án đúng: 1859. Giếng Drake thường được xem là một cột mốc lớn của ngành dầu mỏ hiện đại tại Hoa Kỳ.",
      },

      {
        id: "science-b03-112",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Edwin Drake gắn liền với sự kiện nào trong lịch sử năng lượng?",
        answers: ["Khoan một giếng dầu thương mại nổi tiếng", "Phát minh pin lithium", "Xây lò phản ứng đầu tiên", "Phát minh turbine gió"],
        correctAnswer: "Khoan một giếng dầu thương mại nổi tiếng",
        explanation:
          "Đáp án đúng: Khoan một giếng dầu thương mại nổi tiếng tại Pennsylvania năm 1859.",
      },

      {
        id: "science-b03-113",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trong thế kỷ XIX, một sản phẩm dầu mỏ quan trọng được sử dụng rộng rãi cho đèn chiếu sáng là gì?",
        answers: ["Dầu hỏa", "Diesel sinh học", "Hydro", "Methane lỏng"],
        correctAnswer: "Dầu hỏa",
        explanation:
          "Đáp án đúng: Dầu hỏa, hay kerosene.",
      },

      {
        id: "science-b03-114",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Sự phát triển mạnh của ô tô đầu thế kỷ XX làm nhu cầu đối với nhiên liệu nào tăng nhanh?",
        answers: ["Xăng", "Củi", "Than bùn", "Hydro lỏng"],
        correctAnswer: "Xăng",
        explanation:
          "Đáp án đúng: Xăng. Sự phổ biến của động cơ đốt trong làm xăng trở thành sản phẩm dầu mỏ đặc biệt quan trọng.",
      },

      {
        id: "science-b03-115",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Dầu mỏ không chỉ được dùng làm nhiên liệu mà còn là nguyên liệu quan trọng để sản xuất gì?",
        answers: ["Nhựa", "Đá granite", "Oxy trong khí quyển", "Uranium"],
        correctAnswer: "Nhựa",
        explanation:
          "Đáp án đúng: Nhựa. Ngành hóa dầu tạo ra rất nhiều vật liệu và hóa chất.",
      },

      {
        id: "science-b03-116",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Petrochemical có nghĩa gần nhất với lĩnh vực nào?",
        answers: ["Hóa dầu", "Thủy điện", "Điện hạt nhân", "Năng lượng gió"],
        correctAnswer: "Hóa dầu",
        explanation:
          "Đáp án đúng: Hóa dầu. Đây là ngành sản xuất hóa chất từ dầu mỏ và khí tự nhiên.",
      },

      {
        id: "science-b03-117",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Dầu thô nhẹ và dầu thô nặng khác nhau đáng kể ở đặc tính nào?",
        answers: ["Khối lượng riêng và thành phần hydrocarbon", "Số electron của carbon", "Tốc độ ánh sáng", "Lực hấp dẫn"],
        correctAnswer: "Khối lượng riêng và thành phần hydrocarbon",
        explanation:
          "Đáp án đúng: Khối lượng riêng và thành phần hydrocarbon.",
      },

      {
        id: "science-b03-118",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Đường ống dẫn dầu được xây dựng chủ yếu nhằm mục đích gì?",
        answers: ["Vận chuyển dầu với khối lượng lớn", "Sản xuất dầu", "Tạo dầu từ nước", "Lọc dầu trực tiếp"],
        correctAnswer: "Vận chuyển dầu với khối lượng lớn",
        explanation:
          "Đáp án đúng: Vận chuyển dầu hoặc sản phẩm dầu giữa các khu vực.",
      },

      {
        id: "science-b03-119",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Tàu chuyên vận chuyển lượng lớn dầu thô được gọi là gì?",
        answers: ["Tàu chở dầu", "Tàu sân bay", "Tàu phá băng", "Tàu nghiên cứu"],
        correctAnswer: "Tàu chở dầu",
        explanation:
          "Đáp án đúng: Tàu chở dầu.",
      },

      {
        id: "science-b03-120",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Một sự cố tràn dầu lớn trên biển có thể gây tác động trực tiếp đến đâu?",
        answers: ["Hệ sinh thái biển và ven bờ", "Quỹ đạo Trái Đất", "Lõi Mặt Trời", "Từ trường Sao Mộc"],
        correctAnswer: "Hệ sinh thái biển và ven bờ",
        explanation:
          "Đáp án đúng: Hệ sinh thái biển và ven bờ.",
      },

      /* ================= LỊCH SỬ ĐIỆN ================= */

      {
        id: "science-b03-121",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Ai chế tạo pin volta, một trong những nguồn điện liên tục đầu tiên?",
        answers: ["Alessandro Volta", "James Watt", "Rudolf Diesel", "Henry Ford"],
        correctAnswer: "Alessandro Volta",
        explanation:
          "Đáp án đúng: Alessandro Volta.",
      },

      {
        id: "science-b03-122",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Pin volta được Alessandro Volta công bố khoảng năm nào?",
        answers: ["1800", "1700", "1900", "2000"],
        correctAnswer: "1800",
        explanation:
          "Đáp án đúng: 1800. Volta mô tả pin điện của mình vào đầu thế kỷ XIX.",
      },

      {
        id: "science-b03-123",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Đơn vị volt được đặt theo tên nhà khoa học nào?",
        answers: ["Alessandro Volta", "Isaac Newton", "James Joule", "Heinrich Hertz"],
        correctAnswer: "Alessandro Volta",
        explanation:
          "Đáp án đúng: Alessandro Volta.",
      },

      {
        id: "science-b03-124",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Michael Faraday phát hiện cảm ứng điện từ vào năm nào?",
        answers: ["1831", "1731", "1931", "1881"],
        correctAnswer: "1831",
        explanation:
          "Đáp án đúng: 1831. Khám phá này là nền tảng quan trọng của máy phát điện và máy biến áp.",
      },

      {
        id: "science-b03-125",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Khám phá của Faraday đặc biệt quan trọng đối với sự phát triển của thiết bị nào?",
        answers: ["Máy phát điện", "Động cơ diesel", "Tên lửa hóa học", "Lò luyện thép"],
        correctAnswer: "Máy phát điện",
        explanation:
          "Đáp án đúng: Máy phát điện.",
      },

      {
        id: "science-b03-126",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Thomas Edison mở nhà máy điện Pearl Street tại New York vào năm nào?",
        answers: ["1882", "1782", "1982", "1852"],
        correctAnswer: "1882",
        explanation:
          "Đáp án đúng: 1882. Pearl Street Station là một cột mốc quan trọng trong lịch sử cung cấp điện thương mại.",
      },

      {
        id: "science-b03-127",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Hệ thống điện ban đầu của Thomas Edison sử dụng chủ yếu loại dòng điện nào?",
        answers: ["Dòng điện một chiều", "Dòng điện xoay chiều ba pha hiện đại", "Không dùng điện", "Điện tĩnh"],
        correctAnswer: "Dòng điện một chiều",
        explanation:
          "Đáp án đúng: Dòng điện một chiều, DC.",
      },

      {
        id: "science-b03-128",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Nikola Tesla nổi tiếng với những đóng góp quan trọng cho hệ thống điện nào?",
        answers: ["Điện xoay chiều", "Pin chì-axit", "Động cơ diesel", "Lò hơi than"],
        correctAnswer: "Điện xoay chiều",
        explanation:
          "Đáp án đúng: Điện xoay chiều. Tesla có nhiều đóng góp quan trọng cho động cơ cảm ứng và hệ thống AC đa pha.",
      },

      {
        id: "science-b03-129",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Doanh nhân và kỹ sư nào đóng vai trò lớn trong việc thương mại hóa hệ thống điện xoay chiều tại Hoa Kỳ?",
        answers: ["George Westinghouse", "Henry Ford", "Rudolf Diesel", "Karl Benz"],
        correctAnswer: "George Westinghouse",
        explanation:
          "Đáp án đúng: George Westinghouse. Công ty của ông phát triển và triển khai hệ thống AC trên quy mô lớn.",
      },

      {
        id: "science-b03-130",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Một lợi thế lớn của hệ thống AC trong truyền tải điện là gì?",
        answers: ["Điện áp có thể được thay đổi thuận tiện bằng máy biến áp", "AC không có tổn hao", "AC không cần dây dẫn", "AC tạo năng lượng miễn phí"],
        correctAnswer: "Điện áp có thể được thay đổi thuận tiện bằng máy biến áp",
        explanation:
          "Đáp án đúng: Điện áp AC có thể được tăng lên để truyền tải và giảm xuống khi phân phối.",
      },

      /* ================= PIN - LỊCH SỬ & CÔNG NGHỆ ================= */

      {
        id: "science-b03-131",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Ắc quy chì-axit được phát minh vào năm 1859 bởi ai?",
        answers: ["Gaston Planté", "Alessandro Volta", "Nikola Tesla", "Thomas Edison"],
        correctAnswer: "Gaston Planté",
        explanation:
          "Đáp án đúng: Gaston Planté. Đây là một trong những loại pin sạc lâu đời nhất.",
      },

      {
        id: "science-b03-132",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Ắc quy chì-axit có ưu điểm nổi bật nào khiến nó vẫn được dùng trên nhiều ô tô?",
        answers: ["Có thể cung cấp dòng khởi động lớn", "Nhẹ nhất trong mọi loại pin", "Không chứa vật liệu nặng", "Có mật độ năng lượng cao nhất"],
        correctAnswer: "Có thể cung cấp dòng khởi động lớn",
        explanation:
          "Đáp án đúng: Có thể cung cấp dòng điện lớn trong thời gian ngắn để khởi động động cơ.",
      },

      {
        id: "science-b03-133",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Pin nickel-cadmium thường được viết tắt là gì?",
        answers: ["Ni-Cd", "Li-ion", "LFP", "Pb-H"],
        correctAnswer: "Ni-Cd",
        explanation:
          "Đáp án đúng: Ni-Cd.",
      },

      {
        id: "science-b03-134",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Pin nickel-metal hydride thường được viết tắt là gì?",
        answers: ["NiMH", "LNG", "CNG", "RON"],
        correctAnswer: "NiMH",
        explanation:
          "Đáp án đúng: NiMH.",
      },

      {
        id: "science-b03-135",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Pin lithium-ion thương mại đầu tiên được Sony đưa ra thị trường vào khoảng năm nào?",
        answers: ["1991", "1971", "2011", "1951"],
        correctAnswer: "1991",
        explanation:
          "Đáp án đúng: 1991. Việc thương mại hóa lithium-ion tạo bước tiến lớn cho thiết bị điện tử di động.",
      },

      {
        id: "science-b03-136",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Ba nhà khoa học nhận Nobel Hóa học năm 2019 vì phát triển pin lithium-ion là John B. Goodenough, M. Stanley Whittingham và ai?",
        answers: ["Akira Yoshino", "Albert Einstein", "James Watt", "Rudolf Diesel"],
        correctAnswer: "Akira Yoshino",
        explanation:
          "Đáp án đúng: Akira Yoshino.",
      },

      {
        id: "science-b03-137",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "LFP trong công nghệ pin là viết tắt liên quan đến vật liệu cathode nào?",
        answers: ["Lithium iron phosphate", "Lithium fuel petroleum", "Liquid fuel power", "Lead fuel phosphate"],
        correctAnswer: "Lithium iron phosphate",
        explanation:
          "Đáp án đúng: Lithium iron phosphate, thường viết công thức là LiFePO4.",
      },

      {
        id: "science-b03-138",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Một ưu điểm thường được nhắc tới của pin LFP là gì?",
        answers: ["Độ bền chu kỳ và ổn định nhiệt tốt", "Không cần lithium", "Không có cathode", "Không cần BMS"],
        correctAnswer: "Độ bền chu kỳ và ổn định nhiệt tốt",
        explanation:
          "Đáp án đúng: LFP được đánh giá cao về tuổi thọ chu kỳ và độ ổn định nhiệt.",
      },

      {
        id: "science-b03-139",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Mật độ năng lượng của pin cho biết điều gì?",
        answers: ["Lượng năng lượng lưu trữ so với khối lượng hoặc thể tích", "Tốc độ tối đa của xe", "Điện áp lưới điện quốc gia", "Số bánh xe"],
        correctAnswer: "Lượng năng lượng lưu trữ so với khối lượng hoặc thể tích",
        explanation:
          "Đáp án đúng: Mật độ năng lượng cho biết khả năng lưu trữ năng lượng trên một đơn vị khối lượng hoặc thể tích.",
      },

      {
        id: "science-b03-140",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Solid-state battery khác pin lithium-ion thông thường chủ yếu ở điểm nào?",
        answers: ["Sử dụng chất điện phân rắn", "Không có điện cực", "Không chứa ion", "Không thể sạc"],
        correctAnswer: "Sử dụng chất điện phân rắn",
        explanation:
          "Đáp án đúng: Pin thể rắn sử dụng chất điện phân rắn thay cho chất điện phân lỏng hoặc gel trong nhiều thiết kế truyền thống.",
      },

      /* ================= NĂNG LƯỢNG MẶT TRỜI ================= */

      {
        id: "science-b03-141",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Hiệu ứng quang điện được quan sát từ thế kỷ XIX và được Albert Einstein giải thích bằng khái niệm nào?",
        answers: ["Lượng tử ánh sáng", "Trọng lực lượng tử hoàn chỉnh", "Phản ứng phân hạch", "Sóng âm"],
        correctAnswer: "Lượng tử ánh sáng",
        explanation:
          "Đáp án đúng: Lượng tử ánh sáng. Einstein sử dụng ý tưởng lượng tử năng lượng ánh sáng để giải thích hiệu ứng quang điện.",
      },

      {
        id: "science-b03-142",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Pin Mặt Trời silicon thực dụng đầu tiên tại Bell Labs được trình diễn vào năm nào?",
        answers: ["1954", "1854", "1974", "1994"],
        correctAnswer: "1954",
        explanation:
          "Đáp án đúng: 1954. Bell Labs trình diễn một cell quang điện silicon có hiệu suất đủ đáng kể cho nhiều ứng dụng thực tế.",
      },

      {
        id: "science-b03-143",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Một trong những ứng dụng sớm quan trọng của pin Mặt Trời là cung cấp điện cho gì?",
        answers: ["Vệ tinh", "Đầu máy hơi nước", "Xe ngựa", "Tàu buồm"],
        correctAnswer: "Vệ tinh",
        explanation:
          "Đáp án đúng: Vệ tinh. Pin Mặt Trời rất phù hợp để cung cấp điện lâu dài trong không gian gần Trái Đất.",
      },

      {
        id: "science-b03-144",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Vanguard 1 năm 1958 nổi tiếng trong lịch sử năng lượng Mặt Trời vì điều gì?",
        answers: ["Là một vệ tinh sớm sử dụng pin Mặt Trời", "Là ô tô điện đầu tiên", "Là nhà máy điện hạt nhân", "Là turbine gió đầu tiên"],
        correctAnswer: "Là một vệ tinh sớm sử dụng pin Mặt Trời",
        explanation:
          "Đáp án đúng: Vanguard 1 sử dụng các cell Mặt Trời để cấp điện cho một phần hệ thống.",
      },

      {
        id: "science-b03-145",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Công suất điện của tấm pin Mặt Trời thường giảm khi yếu tố nào giảm mạnh?",
        answers: ["Cường độ ánh sáng", "Khối lượng Trái Đất", "Tốc độ âm thanh", "Lượng muối biển"],
        correctAnswer: "Cường độ ánh sáng",
        explanation:
          "Đáp án đúng: Cường độ ánh sáng. Ít bức xạ Mặt Trời tới tấm pin thường đồng nghĩa với công suất đầu ra thấp hơn.",
      },

      {
        id: "science-b03-146",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Solar farm là gì?",
        answers: ["Khu vực có nhiều hệ thống pin Mặt Trời phát điện", "Mỏ dầu", "Trang trại trồng than", "Nhà máy diesel"],
        correctAnswer: "Khu vực có nhiều hệ thống pin Mặt Trời phát điện",
        explanation:
          "Đáp án đúng: Một cơ sở điện Mặt Trời quy mô lớn.",
      },

      {
        id: "science-b03-147",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Hệ thống theo dõi Mặt Trời trên solar farm có thể làm gì?",
        answers: ["Điều chỉnh hướng tấm pin theo vị trí Mặt Trời", "Tạo thêm Mặt Trời", "Làm pin hoạt động ban đêm không cần lưu trữ", "Tạo uranium"],
        correctAnswer: "Điều chỉnh hướng tấm pin theo vị trí Mặt Trời",
        explanation:
          "Đáp án đúng: Điều chỉnh góc tấm pin để tăng lượng bức xạ thu được.",
      },

      {
        id: "science-b03-148",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Điện Mặt Trời tập trung CSP khác điện quang điện PV ở điểm nào?",
        answers: ["CSP tập trung nhiệt Mặt Trời để tạo nhiệt rồi phát điện", "CSP chỉ dùng pin AA", "PV phải đốt than", "PV không sử dụng ánh sáng"],
        correctAnswer: "CSP tập trung nhiệt Mặt Trời để tạo nhiệt rồi phát điện",
        explanation:
          "Đáp án đúng: CSP sử dụng gương hoặc hệ quang học để tập trung bức xạ Mặt Trời tạo nhiệt.",
      },

      /* ================= NĂNG LƯỢNG GIÓ ================= */

      {
        id: "science-b03-149",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Máy phát điện gió tự động đầu tiên thường được gắn với James Blyth vào thập niên nào?",
        answers: ["Thập niên 1880", "Thập niên 1680", "Thập niên 1980", "Thập niên 1780"],
        correctAnswer: "Thập niên 1880",
        explanation:
          "Đáp án đúng: Thập niên 1880. James Blyth xây dựng turbine gió phát điện tại Scotland.",
      },

      {
        id: "science-b03-150",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Turbine gió hiện đại thường có bao nhiêu cánh rotor?",
        answers: ["3", "20", "1 bắt buộc", "50"],
        correctAnswer: "3",
        explanation:
          "Đáp án đúng: 3. Đây là cấu hình phổ biến của turbine gió trục ngang hiện đại.",
      },

      {
        id: "science-b03-151",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Tại sao cánh turbine gió hiện đại có hình dạng giống cánh máy bay?",
        answers: ["Để tạo lực khí động học làm rotor quay", "Để chứa xăng", "Để tạo trọng lực", "Để phát sáng"],
        correctAnswer: "Để tạo lực khí động học làm rotor quay",
        explanation:
          "Đáp án đúng: Hình dạng airfoil tạo lực khí động học khi gió đi qua.",
      },

      {
        id: "science-b03-152",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Pitch control trên turbine gió dùng để làm gì?",
        answers: ["Điều chỉnh góc cánh", "Thay đổi chiều cao tháp", "Tạo gió", "Sản xuất dầu"],
        correctAnswer: "Điều chỉnh góc cánh",
        explanation:
          "Đáp án đúng: Điều chỉnh góc cánh để kiểm soát công suất và tải lên turbine.",
      },

      {
        id: "science-b03-153",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Yaw system của turbine gió trục ngang có nhiệm vụ gì?",
        answers: ["Xoay nacelle để rotor hướng phù hợp với gió", "Tăng chiều dài cánh", "Sạc pin điện thoại", "Bơm dầu"],
        correctAnswer: "Xoay nacelle để rotor hướng phù hợp với gió",
        explanation:
          "Đáp án đúng: Hệ thống yaw xoay phần nacelle để turbine hướng theo gió.",
      },

      {
        id: "science-b03-154",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Nacelle của turbine gió nằm ở đâu?",
        answers: ["Trên đỉnh tháp, phía sau rotor", "Dưới lòng đất", "Trong cánh duy nhất", "Dưới biển bắt buộc"],
        correctAnswer: "Trên đỉnh tháp, phía sau rotor",
        explanation:
          "Đáp án đúng: Nacelle chứa nhiều thiết bị quan trọng như trục, hộp số ở một số thiết kế và máy phát.",
      },

      {
        id: "science-b03-155",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Một turbine gió có thể tiếp tục tăng công suất vô hạn khi tốc độ gió tăng không?",
        answers: ["Không", "Có", "Chỉ ngoài biển", "Chỉ turbine ba cánh"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Không. Turbine có công suất định mức và giới hạn vận hành an toàn.",
      },

      {
        id: "science-b03-156",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Khi gió quá mạnh, turbine gió có thể làm gì để bảo vệ thiết bị?",
        answers: ["Dừng hoạt động", "Quay nhanh vô hạn", "Đốt nhiên liệu", "Tháo cánh tự động"],
        correctAnswer: "Dừng hoạt động",
        explanation:
          "Đáp án đúng: Turbine có tốc độ gió ngắt để dừng máy khi điều kiện vượt giới hạn an toàn.",
      },

      /* ================= THỦY ĐIỆN ================= */

      {
        id: "science-b03-157",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Một trong những nhà máy thủy điện thương mại đầu tiên bắt đầu hoạt động tại Wisconsin, Hoa Kỳ vào năm nào?",
        answers: ["1882", "1782", "1982", "1902"],
        correctAnswer: "1882",
        explanation:
          "Đáp án đúng: 1882. Vulcan Street Plant tại Appleton là một cột mốc sớm của thủy điện thương mại.",
      },

      {
        id: "science-b03-158",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Công suất thủy điện phụ thuộc đáng kể vào lưu lượng nước và yếu tố nào?",
        answers: ["Độ chênh cao", "Màu nước", "Độ mặn duy nhất", "Số lượng cá"],
        correctAnswer: "Độ chênh cao",
        explanation:
          "Đáp án đúng: Độ chênh cao hay hydraulic head.",
      },

      {
        id: "science-b03-159",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Turbine Pelton phù hợp nhất với điều kiện nào?",
        answers: ["Cột nước cao và lưu lượng tương đối thấp", "Không có nước", "Chỉ nước biển tĩnh", "Không có chênh cao"],
        correctAnswer: "Cột nước cao và lưu lượng tương đối thấp",
        explanation:
          "Đáp án đúng: Pelton là turbine xung lực phù hợp với cột nước cao.",
      },

      {
        id: "science-b03-160",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Turbine Kaplan thường phù hợp với điều kiện nào?",
        answers: ["Cột nước thấp và lưu lượng lớn", "Không có nước", "Cột nước cực cao và lưu lượng rất thấp bắt buộc", "Chỉ dùng hơi nước"],
        correctAnswer: "Cột nước thấp và lưu lượng lớn",
        explanation:
          "Đáp án đúng: Kaplan thường được sử dụng với lưu lượng lớn và độ chênh cao tương đối thấp.",
      },

      /* ================= NĂNG LƯỢNG HẠT NHÂN ================= */

      {
        id: "science-b03-161",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Hiện tượng phân hạch hạt nhân được phát hiện vào cuối năm nào?",
        answers: ["1938", "1838", "1958", "1988"],
        correctAnswer: "1938",
        explanation:
          "Đáp án đúng: 1938. Otto Hahn và Fritz Strassmann thực hiện các thí nghiệm quan trọng, sau đó Lise Meitner và Otto Frisch giải thích hiện tượng phân hạch.",
      },

      {
        id: "science-b03-162",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Lò phản ứng hạt nhân nhân tạo đầu tiên đạt phản ứng dây chuyền tự duy trì vào năm nào?",
        answers: ["1942", "1922", "1962", "1982"],
        correctAnswer: "1942",
        explanation:
          "Đáp án đúng: 1942. Chicago Pile-1 đạt phản ứng dây chuyền tự duy trì.",
      },

      {
        id: "science-b03-163",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Nhà khoa học nào lãnh đạo nhóm xây dựng Chicago Pile-1?",
        answers: ["Enrico Fermi", "James Watt", "Rudolf Diesel", "Michael Faraday"],
        correctAnswer: "Enrico Fermi",
        explanation:
          "Đáp án đúng: Enrico Fermi.",
      },

      {
        id: "science-b03-164",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Chicago Pile-1 đạt phản ứng dây chuyền tự duy trì vào ngày 2 tháng 12 năm nào?",
        answers: ["1942", "1932", "1952", "1962"],
        correctAnswer: "1942",
        explanation:
          "Đáp án đúng: 1942.",
      },

      {
        id: "science-b03-165",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Nhà máy điện hạt nhân Obninsk bắt đầu cung cấp điện vào lưới điện năm nào?",
        answers: ["1954", "1944", "1964", "1974"],
        correctAnswer: "1954",
        explanation:
          "Đáp án đúng: 1954. Obninsk tại Liên Xô là một cột mốc quan trọng của điện hạt nhân.",
      },

      {
        id: "science-b03-166",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Thanh điều khiển trong lò phản ứng phân hạch có nhiệm vụ chính nào?",
        answers: ["Hấp thụ neutron để kiểm soát phản ứng dây chuyền", "Tạo uranium", "Tạo điện trực tiếp", "Làm turbine quay"],
        correctAnswer: "Hấp thụ neutron để kiểm soát phản ứng dây chuyền",
        explanation:
          "Đáp án đúng: Thanh điều khiển hấp thụ neutron và giúp điều chỉnh tốc độ phản ứng.",
      },

      {
        id: "science-b03-167",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Moderator trong một số lò phản ứng hạt nhân có nhiệm vụ gì?",
        answers: ["Làm chậm neutron", "Tăng tốc turbine", "Tạo điện áp", "Làm uranium biến mất"],
        correctAnswer: "Làm chậm neutron",
        explanation:
          "Đáp án đúng: Chất làm chậm giảm tốc neutron để tăng khả năng gây phân hạch trong một số loại lò phản ứng.",
      },

      {
        id: "science-b03-168",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trong nhiều lò phản ứng nước nhẹ, chất nào vừa làm mát vừa có thể đóng vai trò chất làm chậm neutron?",
        answers: ["Nước", "Xăng", "Dầu diesel", "Methane"],
        correctAnswer: "Nước",
        explanation:
          "Đáp án đúng: Nước.",
      },

      {
        id: "science-b03-169",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "PWR là viết tắt của loại lò phản ứng nào?",
        answers: ["Lò phản ứng nước áp lực", "Lò phản ứng gió", "Lò phản ứng dầu", "Lò phản ứng pin"],
        correctAnswer: "Lò phản ứng nước áp lực",
        explanation:
          "Đáp án đúng: Pressurized Water Reactor.",
      },

      {
        id: "science-b03-170",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "BWR là viết tắt của loại lò phản ứng nào?",
        answers: ["Lò phản ứng nước sôi", "Lò phản ứng pin", "Lò phản ứng gió", "Lò phản ứng diesel"],
        correctAnswer: "Lò phản ứng nước sôi",
        explanation:
          "Đáp án đúng: Boiling Water Reactor.",
      },

      /* ================= HYDRO ================= */

      {
        id: "science-b03-171",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Hydro là nguyên tố có ký hiệu hóa học nào?",
        answers: ["H", "He", "Hy", "Hd"],
        correctAnswer: "H",
        explanation:
          "Đáp án đúng: H.",
      },

      {
        id: "science-b03-172",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Hydro là nguyên tố đứng thứ mấy trong bảng tuần hoàn?",
        answers: ["Thứ nhất", "Thứ hai", "Thứ sáu", "Thứ tám"],
        correctAnswer: "Thứ nhất",
        explanation:
          "Đáp án đúng: Thứ nhất. Hydro có số nguyên tử 1.",
      },

      {
        id: "science-b03-173",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Hydro xanh thường chỉ hydro được sản xuất bằng phương pháp nào?",
        answers: ["Điện phân sử dụng điện từ nguồn tái tạo", "Đốt than trực tiếp", "Lọc dầu duy nhất", "Đốt củi"],
        correctAnswer: "Điện phân sử dụng điện từ nguồn tái tạo",
        explanation:
          "Đáp án đúng: Hydro xanh thường chỉ hydro tạo bằng điện phân với điện từ nguồn tái tạo.",
      },

      {
        id: "science-b03-174",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Hydro xám hiện nay thường được sản xuất chủ yếu từ gì?",
        answers: ["Khí tự nhiên", "Gió", "Ánh sáng Mặt Trời trực tiếp", "Thủy điện duy nhất"],
        correctAnswer: "Khí tự nhiên",
        explanation:
          "Đáp án đúng: Khí tự nhiên, thường thông qua quá trình steam methane reforming.",
      },

      {
        id: "science-b03-175",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Steam methane reforming thường sử dụng nguyên liệu chính nào?",
        answers: ["Methane", "Uranium", "Silicon", "Lithium"],
        correctAnswer: "Methane",
        explanation:
          "Đáp án đúng: Methane.",
      },

      {
        id: "science-b03-176",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trong pin nhiên liệu hydro, quá trình tạo điện là quá trình gì?",
        answers: ["Điện hóa", "Đốt cháy bắt buộc bằng ngọn lửa", "Phân hạch", "Nhiệt hạch"],
        correctAnswer: "Điện hóa",
        explanation:
          "Đáp án đúng: Điện hóa. Pin nhiên liệu chuyển hóa năng lượng hóa học thành điện mà không cần quá trình cháy thông thường.",
      },

      {
        id: "science-b03-177",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Sản phẩm chính tại ống xả của xe pin nhiên liệu hydro là gì?",
        answers: ["Nước", "Than", "Uranium", "Tro"],
        correctAnswer: "Nước",
        explanation:
          "Đáp án đúng: Nước. Tuy nhiên tác động môi trường tổng thể còn phụ thuộc cách hydro được sản xuất.",
      },

      {
        id: "science-b03-178",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Một khó khăn lớn khi lưu trữ hydro là gì?",
        answers: ["Mật độ năng lượng theo thể tích thấp ở điều kiện thường", "Hydro quá nặng", "Hydro là kim loại rắn", "Hydro không thể nén"],
        correctAnswer: "Mật độ năng lượng theo thể tích thấp ở điều kiện thường",
        explanation:
          "Đáp án đúng: Hydro thường cần nén ở áp suất cao hoặc hóa lỏng để lưu trữ lượng lớn trong thể tích nhỏ.",
      },

      {
        id: "science-b03-179",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Hydro lỏng cần được giữ ở nhiệt độ xấp xỉ nào?",
        answers: ["Khoảng -253°C", "0°C", "100°C", "500°C"],
        correctAnswer: "Khoảng -253°C",
        explanation:
          "Đáp án đúng: Khoảng -253°C ở áp suất gần khí quyển.",
      },

      {
        id: "science-b03-180",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Hydro lỏng từng được sử dụng làm nhiên liệu trong lĩnh vực nào?",
        answers: ["Tên lửa", "Xe đạp", "Cối xay gió", "Thủy điện"],
        correctAnswer: "Tên lửa",
        explanation:
          "Đáp án đúng: Tên lửa. Hydro lỏng kết hợp với oxy lỏng được sử dụng trong một số động cơ tên lửa.",
      },

      /* ================= SINH KHỐI & NHIÊN LIỆU SINH HỌC ================= */

      {
        id: "science-b03-181",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Biomass có nghĩa là gì?",
        answers: ["Sinh khối", "Dầu mỏ", "Uranium", "Khí tự nhiên"],
        correctAnswer: "Sinh khối",
        explanation:
          "Đáp án đúng: Sinh khối. Đây là vật liệu hữu cơ có nguồn gốc từ sinh vật.",
      },

      {
        id: "science-b03-182",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Nguồn nào sau đây là sinh khối?",
        answers: ["Gỗ", "Uranium", "Khí helium", "Đá granite"],
        correctAnswer: "Gỗ",
        explanation:
          "Đáp án đúng: Gỗ.",
      },

      {
        id: "science-b03-183",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Biogas thường được tạo ra khi chất hữu cơ phân hủy trong điều kiện nào?",
        answers: ["Thiếu oxy", "Có lượng oxy rất lớn bắt buộc", "Trong chân không tuyệt đối", "Ở nhiệt độ Mặt Trời"],
        correctAnswer: "Thiếu oxy",
        explanation:
          "Đáp án đúng: Thiếu oxy. Quá trình này được gọi là phân hủy kỵ khí.",
      },

      {
        id: "science-b03-184",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Thành phần năng lượng quan trọng của biogas là khí nào?",
        answers: ["Methane", "Oxy", "Nitơ", "Neon"],
        correctAnswer: "Methane",
        explanation:
          "Đáp án đúng: Methane.",
      },

      {
        id: "science-b03-185",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Ethanol nhiên liệu có thể được tạo ra nhờ quá trình nào?",
        answers: ["Lên men", "Phân hạch", "Nhiệt hạch", "Điện từ"],
        correctAnswer: "Lên men",
        explanation:
          "Đáp án đúng: Lên men đường bởi vi sinh vật.",
      },

      {
        id: "science-b03-186",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Quốc gia nào nổi tiếng với việc sử dụng ethanol từ mía làm nhiên liệu ô tô trên quy mô lớn?",
        answers: ["Brazil", "Iceland", "Mông Cổ", "Nepal"],
        correctAnswer: "Brazil",
        explanation:
          "Đáp án đúng: Brazil. Quốc gia này phát triển ngành ethanol mía quy mô lớn.",
      },

      {
        id: "science-b03-187",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Xe flex-fuel được thiết kế để có thể sử dụng gì?",
        answers: ["Các hỗn hợp xăng và ethanol với tỷ lệ khác nhau", "Chỉ than đá", "Chỉ uranium", "Chỉ điện từ lưới"],
        correctAnswer: "Các hỗn hợp xăng và ethanol với tỷ lệ khác nhau",
        explanation:
          "Đáp án đúng: Xe flex-fuel có thể vận hành với nhiều tỷ lệ xăng-ethanol trong giới hạn thiết kế.",
      },

      {
        id: "science-b03-188",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Biodiesel thường được sử dụng trong loại động cơ nào?",
        answers: ["Động cơ diesel phù hợp", "Động cơ phản lực bắt buộc", "Motor điện", "Turbine thủy điện"],
        correctAnswer: "Động cơ diesel phù hợp",
        explanation:
          "Đáp án đúng: Biodiesel có thể được dùng riêng hoặc pha với diesel dầu mỏ tùy động cơ và tiêu chuẩn nhiên liệu.",
      },

      /* ================= HIỆU SUẤT & CHUYỂN ĐỔI NĂNG LƯỢNG ================= */

      {
        id: "science-b03-189",
        category: "science",
        topic: "fuels",
        difficulty: "easy",
        question: "Hiệu suất 100% có nghĩa là gì về mặt lý tưởng?",
        answers: ["Toàn bộ năng lượng đầu vào hữu ích được chuyển thành năng lượng đầu ra mong muốn", "Không có năng lượng đầu vào", "Tạo thêm năng lượng", "Máy hoạt động vô hạn"],
        correctAnswer: "Toàn bộ năng lượng đầu vào hữu ích được chuyển thành năng lượng đầu ra mong muốn",
        explanation:
          "Đáp án đúng: Hiệu suất 100% nghĩa là không có phần năng lượng đầu vào bị chuyển sang dạng không mong muốn.",
      },

      {
        id: "science-b03-190",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Tại sao máy móc thực tế thường không đạt hiệu suất 100%?",
        answers: ["Một phần năng lượng bị chuyển thành nhiệt và các dạng không mong muốn", "Năng lượng tự biến mất hoàn toàn", "Trọng lực lấy hết năng lượng", "Không có định luật vật lý"],
        correctAnswer: "Một phần năng lượng bị chuyển thành nhiệt và các dạng không mong muốn",
        explanation:
          "Đáp án đúng: Ma sát, điện trở và nhiều quá trình khác làm một phần năng lượng chuyển sang dạng không hữu ích cho mục tiêu chính.",
      },

      {
        id: "science-b03-191",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Động cơ điện thường có hiệu suất chuyển đổi năng lượng cao hơn loại động cơ nào?",
        answers: ["Động cơ đốt trong", "Một động cơ điện giống hệt", "Máy phát lý tưởng", "Không thể so sánh bất kỳ trường hợp nào"],
        correctAnswer: "Động cơ đốt trong",
        explanation:
          "Đáp án đúng: Động cơ đốt trong. Motor điện thường chuyển phần lớn điện năng thành cơ năng hiệu quả hơn.",
      },

      {
        id: "science-b03-192",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Trong động cơ đốt trong, phần đáng kể năng lượng nhiên liệu bị thất thoát dưới dạng nào?",
        answers: ["Nhiệt", "Khối lượng", "Trọng lực", "Từ trường Trái Đất"],
        correctAnswer: "Nhiệt",
        explanation:
          "Đáp án đúng: Nhiệt. Nhiệt thoát qua khí xả, hệ thống làm mát và các cơ chế khác.",
      },

      {
        id: "science-b03-193",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Combined heat and power có mục tiêu gì?",
        answers: ["Tận dụng cả điện và nhiệt hữu ích", "Chỉ tạo nhiệt rồi bỏ điện", "Chỉ tạo ánh sáng", "Tạo nhiên liệu từ không khí"],
        correctAnswer: "Tận dụng cả điện và nhiệt hữu ích",
        explanation:
          "Đáp án đúng: CHP hay đồng phát tận dụng nhiệt vốn có thể bị thải bỏ trong quá trình phát điện.",
      },

      {
        id: "science-b03-194",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Heat pump có thể cung cấp nhiều nhiệt hơn lượng điện nó tiêu thụ xét theo năng lượng nhiệt chuyển tới không gian cần sưởi vì sao?",
        answers: ["Nó chuyển nhiệt từ môi trường thay vì chỉ biến điện trực tiếp thành nhiệt", "Nó tạo năng lượng từ hư không", "Nó phá vỡ định luật bảo toàn năng lượng", "Nó đốt uranium"],
        correctAnswer: "Nó chuyển nhiệt từ môi trường thay vì chỉ biến điện trực tiếp thành nhiệt",
        explanation:
          "Đáp án đúng: Heat pump sử dụng điện để vận chuyển nhiệt từ nơi này sang nơi khác.",
      },

      /* ================= LƯU TRỮ NĂNG LƯỢNG ================= */

      {
        id: "science-b03-195",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Ngoài pin, công nghệ nào có thể lưu trữ lượng lớn điện năng cho lưới điện?",
        answers: ["Thủy điện tích năng", "Động cơ xăng đứng yên", "Ống xả", "Bugi"],
        correctAnswer: "Thủy điện tích năng",
        explanation:
          "Đáp án đúng: Thủy điện tích năng là một trong những phương pháp lưu trữ năng lượng quy mô lớn.",
      },

      {
        id: "science-b03-196",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Flywheel lưu trữ năng lượng dưới dạng nào?",
        answers: ["Động năng quay", "Hóa năng", "Năng lượng hạt nhân", "Năng lượng ánh sáng"],
        correctAnswer: "Động năng quay",
        explanation:
          "Đáp án đúng: Động năng của một rotor quay với tốc độ cao.",
      },

      {
        id: "science-b03-197",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Compressed-air energy storage lưu trữ năng lượng bằng cách nào?",
        answers: ["Nén không khí", "Đốt không khí", "Đông đặc oxy", "Tạo chân không tuyệt đối"],
        correctAnswer: "Nén không khí",
        explanation:
          "Đáp án đúng: Điện được dùng để nén không khí, sau đó năng lượng được thu hồi khi cần.",
      },

      {
        id: "science-b03-198",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Một lý do lưới điện cần hệ thống lưu trữ khi sử dụng nhiều điện gió và Mặt Trời là gì?",
        answers: ["Sản lượng của chúng thay đổi theo điều kiện tự nhiên", "Chúng luôn phát đúng bằng nhu cầu", "Chúng không tạo điện", "Điện không thể truyền qua dây"],
        correctAnswer: "Sản lượng của chúng thay đổi theo điều kiện tự nhiên",
        explanation:
          "Đáp án đúng: Gió và ánh sáng Mặt Trời biến đổi theo thời gian nên lưu trữ có thể hỗ trợ cân bằng cung-cầu.",
      },

      {
        id: "science-b03-199",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Vehicle-to-grid, thường viết tắt V2G, là ý tưởng cho phép gì?",
        answers: ["Xe điện có thể trao đổi điện năng với lưới điện", "Xe biến thành nhà máy dầu", "Xe tự tạo lithium", "Xe chạy không cần năng lượng"],
        correctAnswer: "Xe điện có thể trao đổi điện năng với lưới điện",
        explanation:
          "Đáp án đúng: V2G cho phép xe điện phù hợp nhận điện và có khả năng cấp điện trở lại lưới trong những hệ thống hỗ trợ.",
      },

      {
        id: "science-b03-200",
        category: "science",
        topic: "fuels",
        difficulty: "medium",
        question: "Xu hướng quan trọng của hệ thống năng lượng hiện đại là kết hợp nhiều nguồn điện với công nghệ nào để tăng khả năng cân bằng cung và cầu?",
        answers: ["Lưu trữ năng lượng và lưới điện thông minh", "Chỉ động cơ hơi nước", "Chỉ đốt củi", "Loại bỏ toàn bộ đường dây điện"],
        correctAnswer: "Lưu trữ năng lượng và lưới điện thông minh",
        explanation:
          "Đáp án đúng: Lưu trữ năng lượng và lưới điện thông minh giúp phối hợp nhiều nguồn điện, phụ tải và thời điểm sử dụng.",
      },     
    ];
  }

  /* =====================================================
   BLOCK 4 - KHÔNG GIAN
   topic: "space"
   PHẦN 1: 001 → 100

   Nội dung:
   - Trái Đất
   - Mặt Trăng
   - Mặt Trời
   - Hệ Mặt Trời
   - 8 hành tinh
   - Hành tinh lùn
   - Tiểu hành tinh
   - Sao chổi
   - Thiên thạch
===================================================== */

/* ================= TRÁI ĐẤT ================= */
export function generateScienceBlock4Questions(): QuizQuestion[] {
  return [
      {
        id: "science-b04-001",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Trái Đất là hành tinh thứ mấy tính từ Mặt Trời?",
        answers: ["Thứ ba", "Thứ hai", "Thứ tư", "Thứ năm"],
        correctAnswer: "Thứ ba",
        explanation:
          "Đáp án đúng: Thứ ba. Trái Đất nằm sau Sao Thủy và Sao Kim.",
      },

      {
        id: "science-b04-002",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Trái Đất mất khoảng bao lâu để quay một vòng quanh Mặt Trời?",
        answers: ["365,25 ngày", "24 giờ", "30 ngày", "12 giờ"],
        correctAnswer: "365,25 ngày",
        explanation:
          "Đáp án đúng: Khoảng 365,25 ngày, tạo nên một năm.",
      },

      {
        id: "science-b04-003",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Trái Đất mất khoảng bao lâu để tự quay một vòng quanh trục?",
        answers: ["24 giờ", "365 ngày", "30 ngày", "12 tháng"],
        correctAnswer: "24 giờ",
        explanation:
          "Đáp án đúng: Khoảng 24 giờ.",
      },

      {
        id: "science-b04-004",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hiện tượng ngày và đêm chủ yếu do điều gì tạo ra?",
        answers: ["Trái Đất tự quay", "Mặt Trời quay quanh Trái Đất", "Mặt Trăng che Mặt Trời mỗi ngày", "Trái Đất thay đổi kích thước"],
        correctAnswer: "Trái Đất tự quay",
        explanation:
          "Đáp án đúng: Trái Đất tự quay quanh trục.",
      },

      {
        id: "science-b04-005",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Trục quay của Trái Đất nghiêng khoảng bao nhiêu độ so với phương vuông góc với mặt phẳng quỹ đạo?",
        answers: ["23,5°", "5°", "45°", "90°"],
        correctAnswer: "23,5°",
        explanation:
          "Đáp án đúng: Khoảng 23,5°.",
      },

      {
        id: "science-b04-006",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Nguyên nhân chính tạo ra các mùa trên Trái Đất là gì?",
        answers: ["Trục Trái Đất nghiêng khi quay quanh Mặt Trời", "Khoảng cách Trái Đất-Mặt Trời thay đổi hoàn toàn", "Mặt Trăng", "Gió Mặt Trời"],
        correctAnswer: "Trục Trái Đất nghiêng khi quay quanh Mặt Trời",
        explanation:
          "Đáp án đúng: Độ nghiêng trục kết hợp với chuyển động quanh Mặt Trời làm thay đổi góc chiếu và thời gian nhận ánh sáng.",
      },

      {
        id: "science-b04-007",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Khoảng bao nhiêu phần trăm bề mặt Trái Đất được bao phủ bởi nước?",
        answers: ["Khoảng 71%", "Khoảng 10%", "Khoảng 30%", "Khoảng 95%"],
        correctAnswer: "Khoảng 71%",
        explanation:
          "Đáp án đúng: Khoảng 71%.",
      },

      {
        id: "science-b04-008",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Khí chiếm tỷ lệ lớn nhất trong khí quyển Trái Đất là gì?",
        answers: ["Nitơ", "Oxy", "Carbon dioxide", "Hydro"],
        correctAnswer: "Nitơ",
        explanation:
          "Đáp án đúng: Nitơ, chiếm khoảng 78% khí quyển khô.",
      },

      {
        id: "science-b04-009",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Oxy chiếm khoảng bao nhiêu phần trăm khí quyển Trái Đất?",
        answers: ["21%", "78%", "50%", "1%"],
        correctAnswer: "21%",
        explanation:
          "Đáp án đúng: Khoảng 21%.",
      },

      {
        id: "science-b04-010",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Vệ tinh tự nhiên của Trái Đất là gì?",
        answers: ["Mặt Trăng", "Sao Hỏa", "Sao Kim", "Mặt Trời"],
        correctAnswer: "Mặt Trăng",
        explanation:
          "Đáp án đúng: Mặt Trăng.",
      },

      /* ================= MẶT TRĂNG ================= */

      {
        id: "science-b04-011",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Mặt Trăng quay quanh thiên thể nào?",
        answers: ["Trái Đất", "Sao Hỏa", "Sao Mộc", "Sao Kim"],
        correctAnswer: "Trái Đất",
        explanation:
          "Đáp án đúng: Trái Đất.",
      },

      {
        id: "science-b04-012",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Khoảng cách trung bình từ Trái Đất đến Mặt Trăng là bao nhiêu?",
        answers: ["Khoảng 384.400 km", "Khoảng 38.000 km", "Khoảng 1,5 triệu km", "Khoảng 150 triệu km"],
        correctAnswer: "Khoảng 384.400 km",
        explanation:
          "Đáp án đúng: Khoảng 384.400 km.",
      },

      {
        id: "science-b04-013",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Đường kính Mặt Trăng khoảng bao nhiêu?",
        answers: ["3.474 km", "12.742 km", "1.000 km", "20.000 km"],
        correctAnswer: "3.474 km",
        explanation:
          "Đáp án đúng: Khoảng 3.474 km.",
      },

      {
        id: "science-b04-014",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Mặt Trăng có tự phát ra ánh sáng nhìn thấy mạnh như Mặt Trời không?",
        answers: ["Không", "Có", "Chỉ ban đêm", "Chỉ khi trăng tròn"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Không. Ánh sáng Mặt Trăng nhìn thấy chủ yếu là ánh sáng Mặt Trời phản xạ.",
      },

      {
        id: "science-b04-015",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tại sao từ Trái Đất chúng ta thường nhìn thấy gần như cùng một mặt của Mặt Trăng?",
        answers: ["Mặt Trăng bị khóa thủy triều với Trái Đất", "Mặt Trăng không quay", "Mặt Trăng có một mặt phát sáng", "Trái Đất không quay"],
        correctAnswer: "Mặt Trăng bị khóa thủy triều với Trái Đất",
        explanation:
          "Đáp án đúng: Chu kỳ tự quay của Mặt Trăng gần bằng chu kỳ nó quay quanh Trái Đất.",
      },

      {
        id: "science-b04-016",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Mặt Trăng mất khoảng bao lâu để hoàn thành một vòng quỹ đạo quanh Trái Đất so với các sao?",
        answers: ["27,3 ngày", "24 giờ", "365 ngày", "7 ngày"],
        correctAnswer: "27,3 ngày",
        explanation:
          "Đáp án đúng: Khoảng 27,3 ngày.",
      },

      {
        id: "science-b04-017",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Chu kỳ từ một lần trăng tròn đến lần trăng tròn tiếp theo khoảng bao lâu?",
        answers: ["29,5 ngày", "24 giờ", "365 ngày", "14 ngày"],
        correctAnswer: "29,5 ngày",
        explanation:
          "Đáp án đúng: Khoảng 29,5 ngày, gọi là tháng giao hội.",
      },

      {
        id: "science-b04-018",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Khi Mặt Trăng nằm giữa Trái Đất và Mặt Trời, hiện tượng nào có thể xảy ra nếu ba thiên thể thẳng hàng phù hợp?",
        answers: ["Nhật thực", "Nguyệt thực", "Cực quang", "Mưa sao băng"],
        correctAnswer: "Nhật thực",
        explanation:
          "Đáp án đúng: Nhật thực.",
      },

      {
        id: "science-b04-019",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Khi Trái Đất nằm giữa Mặt Trời và Mặt Trăng, hiện tượng nào có thể xảy ra nếu chúng thẳng hàng?",
        answers: ["Nguyệt thực", "Nhật thực", "Mưa sao băng", "Siêu tân tinh"],
        correctAnswer: "Nguyệt thực",
        explanation:
          "Đáp án đúng: Nguyệt thực.",
      },

      {
        id: "science-b04-020",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Lực hấp dẫn của Mặt Trăng góp phần lớn tạo ra hiện tượng nào trên Trái Đất?",
        answers: ["Thủy triều", "Động đất", "Sấm sét", "Núi lửa"],
        correctAnswer: "Thủy triều",
        explanation:
          "Đáp án đúng: Thủy triều. Mặt Trời cũng góp phần vào thủy triều.",
      },

      /* ================= CON NGƯỜI & MẶT TRĂNG ================= */

      {
        id: "science-b04-021",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Con người lần đầu tiên đặt chân lên Mặt Trăng vào năm nào?",
        answers: ["1969", "1959", "1979", "1989"],
        correctAnswer: "1969",
        explanation:
          "Đáp án đúng: 1969.",
      },

      {
        id: "science-b04-022",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Sứ mệnh đầu tiên đưa con người đặt chân lên Mặt Trăng là gì?",
        answers: ["Apollo 11", "Apollo 8", "Sputnik 1", "Voyager 1"],
        correctAnswer: "Apollo 11",
        explanation:
          "Đáp án đúng: Apollo 11.",
      },

      {
        id: "science-b04-023",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Người đầu tiên bước lên bề mặt Mặt Trăng là ai?",
        answers: ["Neil Armstrong", "Yuri Gagarin", "Buzz Aldrin", "John Glenn"],
        correctAnswer: "Neil Armstrong",
        explanation:
          "Đáp án đúng: Neil Armstrong.",
      },

      {
        id: "science-b04-024",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Người thứ hai bước lên Mặt Trăng là ai?",
        answers: ["Buzz Aldrin", "Michael Collins", "Yuri Gagarin", "Alan Shepard"],
        correctAnswer: "Buzz Aldrin",
        explanation:
          "Đáp án đúng: Buzz Aldrin.",
      },

      {
        id: "science-b04-025",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Ai ở lại tàu chỉ huy trên quỹ đạo Mặt Trăng trong sứ mệnh Apollo 11?",
        answers: ["Michael Collins", "Neil Armstrong", "Buzz Aldrin", "John Glenn"],
        correctAnswer: "Michael Collins",
        explanation:
          "Đáp án đúng: Michael Collins.",
      },

      {
        id: "science-b04-026",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tàu đổ bộ Mặt Trăng của Apollo 11 có tên là gì?",
        answers: ["Eagle", "Columbia", "Discovery", "Voyager"],
        correctAnswer: "Eagle",
        explanation:
          "Đáp án đúng: Eagle.",
      },

      {
        id: "science-b04-027",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Có tổng cộng bao nhiêu người đã từng đi bộ trên Mặt Trăng?",
        answers: ["12", "2", "6", "24"],
        correctAnswer: "12",
        explanation:
          "Đáp án đúng: 12 người, trong các sứ mệnh Apollo từ 1969 đến 1972.",
      },

      {
        id: "science-b04-028",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sứ mệnh Apollo cuối cùng đưa con người lên bề mặt Mặt Trăng là gì?",
        answers: ["Apollo 17", "Apollo 11", "Apollo 13", "Apollo 20"],
        correctAnswer: "Apollo 17",
        explanation:
          "Đáp án đúng: Apollo 17 vào năm 1972.",
      },

      /* ================= MẶT TRỜI ================= */

      {
        id: "science-b04-029",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Mặt Trời là loại thiên thể nào?",
        answers: ["Ngôi sao", "Hành tinh", "Vệ tinh", "Sao chổi"],
        correctAnswer: "Ngôi sao",
        explanation:
          "Đáp án đúng: Ngôi sao.",
      },

      {
        id: "science-b04-030",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Mặt Trời nằm ở trung tâm của hệ nào?",
        answers: ["Hệ Mặt Trời", "Ngân Hà", "Vũ trụ", "Hệ Trái Đất"],
        correctAnswer: "Hệ Mặt Trời",
        explanation:
          "Đáp án đúng: Hệ Mặt Trời.",
      },

      {
        id: "science-b04-031",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Khoảng cách trung bình từ Trái Đất đến Mặt Trời khoảng bao nhiêu?",
        answers: ["150 triệu km", "384.400 km", "15 triệu km", "1,5 triệu km"],
        correctAnswer: "150 triệu km",
        explanation:
          "Đáp án đúng: Khoảng 149,6 triệu km.",
      },

      {
        id: "science-b04-032",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Một đơn vị thiên văn AU xấp xỉ bằng khoảng cách nào?",
        answers: ["Khoảng cách trung bình Trái Đất-Mặt Trời", "Trái Đất-Mặt Trăng", "Mặt Trời-Sao Thủy", "Đường kính Trái Đất"],
        correctAnswer: "Khoảng cách trung bình Trái Đất-Mặt Trời",
        explanation:
          "Đáp án đúng: Một AU xấp xỉ 149,6 triệu km.",
      },

      {
        id: "science-b04-033",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Ánh sáng từ Mặt Trời mất khoảng bao lâu để đến Trái Đất?",
        answers: ["8 phút 20 giây", "1 giây", "1 giờ", "24 giờ"],
        correctAnswer: "8 phút 20 giây",
        explanation:
          "Đáp án đúng: Khoảng 8 phút 20 giây.",
      },

      {
        id: "science-b04-034",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Mặt Trời chủ yếu gồm hai nguyên tố nào?",
        answers: ["Hydro và helium", "Oxy và nitơ", "Sắt và nickel", "Carbon và silicon"],
        correctAnswer: "Hydro và helium",
        explanation:
          "Đáp án đúng: Hydro và helium.",
      },

      {
        id: "science-b04-035",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Nguồn năng lượng chính của Mặt Trời đến từ quá trình nào?",
        answers: ["Nhiệt hạch hạt nhân", "Phân hạch uranium", "Đốt than", "Đốt hydro bằng oxy"],
        correctAnswer: "Nhiệt hạch hạt nhân",
        explanation:
          "Đáp án đúng: Nhiệt hạch hạt nhân.",
      },

      {
        id: "science-b04-036",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Trong lõi Mặt Trời, hydro chủ yếu được hợp nhất để tạo thành nguyên tố nào?",
        answers: ["Helium", "Carbon", "Oxy", "Sắt"],
        correctAnswer: "Helium",
        explanation:
          "Đáp án đúng: Helium.",
      },

      {
        id: "science-b04-037",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Nhiệt độ bề mặt nhìn thấy của Mặt Trời khoảng bao nhiêu?",
        answers: ["Khoảng 5.500°C", "Khoảng 100°C", "Khoảng 500°C", "Khoảng 1 triệu°C"],
        correctAnswer: "Khoảng 5.500°C",
        explanation:
          "Đáp án đúng: Quang quyển có nhiệt độ khoảng 5.500°C.",
      },

      {
        id: "science-b04-038",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Nhiệt độ lõi Mặt Trời xấp xỉ bao nhiêu?",
        answers: ["Khoảng 15 triệu°C", "5.500°C", "100.000°C", "1.000°C"],
        correctAnswer: "Khoảng 15 triệu°C",
        explanation:
          "Đáp án đúng: Khoảng 15 triệu°C.",
      },

      {
        id: "science-b04-039",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Đường kính Mặt Trời xấp xỉ bao nhiêu?",
        answers: ["1,39 triệu km", "12.742 km", "384.400 km", "140.000 km"],
        correctAnswer: "1,39 triệu km",
        explanation:
          "Đáp án đúng: Khoảng 1,39 triệu km.",
      },

      {
        id: "science-b04-040",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Mặt Trời chứa khoảng bao nhiêu phần trăm khối lượng của toàn Hệ Mặt Trời?",
        answers: ["Khoảng 99,8%", "Khoảng 50%", "Khoảng 10%", "Khoảng 25%"],
        correctAnswer: "Khoảng 99,8%",
        explanation:
          "Đáp án đúng: Khoảng 99,8%.",
      },

      /* ================= HOẠT ĐỘNG MẶT TRỜI ================= */

      {
        id: "science-b04-041",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vết đen Mặt Trời là những vùng có đặc điểm nào?",
        answers: ["Mát hơn vùng xung quanh và có từ trường mạnh", "Không có vật chất", "Là các lỗ xuyên qua Mặt Trời", "Lạnh dưới 0°C"],
        correctAnswer: "Mát hơn vùng xung quanh và có từ trường mạnh",
        explanation:
          "Đáp án đúng: Vết đen có nhiệt độ thấp hơn quang quyển xung quanh và liên quan tới từ trường mạnh.",
      },

      {
        id: "science-b04-042",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Chu kỳ hoạt động vết đen Mặt Trời trung bình khoảng bao lâu?",
        answers: ["11 năm", "1 năm", "100 năm", "24 giờ"],
        correctAnswer: "11 năm",
        explanation:
          "Đáp án đúng: Khoảng 11 năm.",
      },

      {
        id: "science-b04-043",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Solar flare là gì?",
        answers: ["Bùng phát năng lượng mạnh trên Mặt Trời", "Một hành tinh", "Một vệ tinh", "Một hố đen"],
        correctAnswer: "Bùng phát năng lượng mạnh trên Mặt Trời",
        explanation:
          "Đáp án đúng: Bùng phát Mặt Trời.",
      },

      {
        id: "science-b04-044",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "CME trong thiên văn Mặt Trời là gì?",
        answers: ["Sự phóng khối lượng vành nhật hoa", "Một loại hành tinh", "Một kính thiên văn", "Một vệ tinh của Sao Mộc"],
        correctAnswer: "Sự phóng khối lượng vành nhật hoa",
        explanation:
          "Đáp án đúng: Coronal Mass Ejection.",
      },

      {
        id: "science-b04-045",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Gió Mặt Trời chủ yếu gồm gì?",
        answers: ["Các hạt mang điện", "Nước", "Bụi than", "Oxy lỏng"],
        correctAnswer: "Các hạt mang điện",
        explanation:
          "Đáp án đúng: Chủ yếu là plasma gồm proton, electron và các ion khác.",
      },

      {
        id: "science-b04-046",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Cực quang trên Trái Đất có liên quan đến tương tác giữa các hạt từ Mặt Trời với gì?",
        answers: ["Từ trường và khí quyển Trái Đất", "Đại dương", "Lõi Trái Đất trực tiếp", "Mặt Trăng"],
        correctAnswer: "Từ trường và khí quyển Trái Đất",
        explanation:
          "Đáp án đúng: Các hạt năng lượng tương tác với từ quyển và khí quyển tạo ra ánh sáng cực quang.",
      },

      /* ================= HỆ MẶT TRỜI ================= */

      {
        id: "science-b04-047",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hệ Mặt Trời có bao nhiêu hành tinh được công nhận?",
        answers: ["8", "9", "10", "7"],
        correctAnswer: "8",
        explanation:
          "Đáp án đúng: 8 hành tinh.",
      },

      {
        id: "science-b04-048",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hành tinh gần Mặt Trời nhất là gì?",
        answers: ["Sao Thủy", "Sao Kim", "Trái Đất", "Sao Hỏa"],
        correctAnswer: "Sao Thủy",
        explanation:
          "Đáp án đúng: Sao Thủy.",
      },

      {
        id: "science-b04-049",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hành tinh xa Mặt Trời nhất trong 8 hành tinh là gì?",
        answers: ["Sao Hải Vương", "Sao Thiên Vương", "Sao Thổ", "Sao Mộc"],
        correctAnswer: "Sao Hải Vương",
        explanation:
          "Đáp án đúng: Sao Hải Vương.",
      },

      {
        id: "science-b04-050",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Thứ tự bốn hành tinh gần Mặt Trời nhất là gì?",
        answers: ["Thủy - Kim - Trái Đất - Hỏa", "Kim - Thủy - Hỏa - Trái Đất", "Thủy - Trái Đất - Kim - Hỏa", "Hỏa - Kim - Thủy - Trái Đất"],
        correctAnswer: "Thủy - Kim - Trái Đất - Hỏa",
        explanation:
          "Đáp án đúng: Sao Thủy, Sao Kim, Trái Đất, Sao Hỏa.",
      },

      /* ================= SAO THỦY ================= */

      {
        id: "science-b04-051",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hành tinh nhỏ nhất trong Hệ Mặt Trời là gì?",
        answers: ["Sao Thủy", "Sao Hỏa", "Sao Kim", "Trái Đất"],
        correctAnswer: "Sao Thủy",
        explanation:
          "Đáp án đúng: Sao Thủy.",
      },

      {
        id: "science-b04-052",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Một năm trên Sao Thủy kéo dài khoảng bao nhiêu ngày Trái Đất?",
        answers: ["88 ngày", "225 ngày", "365 ngày", "687 ngày"],
        correctAnswer: "88 ngày",
        explanation:
          "Đáp án đúng: Khoảng 88 ngày.",
      },

      {
        id: "science-b04-053",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao Thủy có bao nhiêu vệ tinh tự nhiên đã biết?",
        answers: ["0", "1", "2", "4"],
        correctAnswer: "0",
        explanation:
          "Đáp án đúng: Sao Thủy không có vệ tinh tự nhiên.",
      },

      {
        id: "science-b04-054",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Bề mặt Sao Thủy có nhiều đặc điểm giống thiên thể nào?",
        answers: ["Mặt Trăng", "Sao Mộc", "Mặt Trời", "Sao Hải Vương"],
        correctAnswer: "Mặt Trăng",
        explanation:
          "Đáp án đúng: Mặt Trăng, do có rất nhiều hố va chạm.",
      },

      /* ================= SAO KIM ================= */

      {
        id: "science-b04-055",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hành tinh thứ hai tính từ Mặt Trời là gì?",
        answers: ["Sao Kim", "Sao Thủy", "Trái Đất", "Sao Hỏa"],
        correctAnswer: "Sao Kim",
        explanation:
          "Đáp án đúng: Sao Kim.",
      },

      {
        id: "science-b04-056",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hành tinh nóng nhất trong Hệ Mặt Trời là gì?",
        answers: ["Sao Kim", "Sao Thủy", "Sao Hỏa", "Sao Mộc"],
        correctAnswer: "Sao Kim",
        explanation:
          "Đáp án đúng: Sao Kim.",
      },

      {
        id: "science-b04-057",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tại sao Sao Kim nóng hơn Sao Thủy dù ở xa Mặt Trời hơn?",
        answers: ["Hiệu ứng nhà kính rất mạnh", "Sao Kim có phản ứng hạt nhân", "Sao Kim lớn hơn Mặt Trời", "Sao Thủy có đại dương"],
        correctAnswer: "Hiệu ứng nhà kính rất mạnh",
        explanation:
          "Đáp án đúng: Khí quyển dày giàu CO2 giữ nhiệt rất mạnh.",
      },

      {
        id: "science-b04-058",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Khí quyển Sao Kim chủ yếu chứa khí nào?",
        answers: ["Carbon dioxide", "Oxy", "Hydro", "Helium"],
        correctAnswer: "Carbon dioxide",
        explanation:
          "Đáp án đúng: Carbon dioxide.",
      },

      {
        id: "science-b04-059",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao Kim có bao nhiêu vệ tinh tự nhiên?",
        answers: ["0", "1", "2", "14"],
        correctAnswer: "0",
        explanation:
          "Đáp án đúng: Không có.",
      },

      {
        id: "science-b04-060",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Điểm đặc biệt về chuyển động tự quay của Sao Kim là gì?",
        answers: ["Quay ngược chiều so với phần lớn hành tinh", "Không tự quay", "Quay một vòng mỗi giờ", "Luôn hướng một mặt về Mặt Trời"],
        correctAnswer: "Quay ngược chiều so với phần lớn hành tinh",
        explanation:
          "Đáp án đúng: Sao Kim có chuyển động tự quay nghịch hành.",
      },

      /* ================= SAO HỎA ================= */

      {
        id: "science-b04-061",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Sao Hỏa thường được gọi là gì?",
        answers: ["Hành tinh Đỏ", "Hành tinh Xanh", "Hành tinh Vành đai", "Hành tinh Băng"],
        correctAnswer: "Hành tinh Đỏ",
        explanation:
          "Đáp án đúng: Hành tinh Đỏ.",
      },

      {
        id: "science-b04-062",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Màu đỏ của Sao Hỏa chủ yếu do chất nào trên bề mặt?",
        answers: ["Oxide sắt", "Vàng", "Đồng", "Methane lỏng"],
        correctAnswer: "Oxide sắt",
        explanation:
          "Đáp án đúng: Các oxide sắt tạo màu đỏ đặc trưng.",
      },

      {
        id: "science-b04-063",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao Hỏa có bao nhiêu vệ tinh tự nhiên?",
        answers: ["2", "1", "0", "8"],
        correctAnswer: "2",
        explanation:
          "Đáp án đúng: Phobos và Deimos.",
      },

      {
        id: "science-b04-064",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Hai vệ tinh của Sao Hỏa tên là gì?",
        answers: ["Phobos và Deimos", "Io và Europa", "Titan và Rhea", "Triton và Charon"],
        correctAnswer: "Phobos và Deimos",
        explanation:
          "Đáp án đúng: Phobos và Deimos.",
      },

      {
        id: "science-b04-065",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Olympus Mons trên Sao Hỏa là gì?",
        answers: ["Một núi lửa khổng lồ", "Một đại dương", "Một vệ tinh", "Một hố đen"],
        correctAnswer: "Một núi lửa khổng lồ",
        explanation:
          "Đáp án đúng: Olympus Mons là núi lửa khiên khổng lồ.",
      },

      {
        id: "science-b04-066",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Olympus Mons cao khoảng bao nhiêu so với mốc địa hình tham chiếu của Sao Hỏa?",
        answers: ["Hơn 20 km", "Khoảng 1 km", "Khoảng 5 km", "Khoảng 100 km"],
        correctAnswer: "Hơn 20 km",
        explanation:
          "Đáp án đúng: Olympus Mons cao hơn 20 km tùy cách đo.",
      },

      {
        id: "science-b04-067",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Valles Marineris trên Sao Hỏa là gì?",
        answers: ["Hệ thống hẻm núi khổng lồ", "Một núi lửa", "Một đại dương", "Một vệ tinh"],
        correctAnswer: "Hệ thống hẻm núi khổng lồ",
        explanation:
          "Đáp án đúng: Đây là một hệ thống hẻm núi khổng lồ kéo dài hàng nghìn km.",
      },

      {
        id: "science-b04-068",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Một ngày trên Sao Hỏa dài khoảng bao lâu?",
        answers: ["24 giờ 39 phút", "12 giờ", "48 giờ", "7 ngày"],
        correctAnswer: "24 giờ 39 phút",
        explanation:
          "Đáp án đúng: Khoảng 24 giờ 39 phút.",
      },

      {
        id: "science-b04-069",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Một năm trên Sao Hỏa dài khoảng bao nhiêu ngày Trái Đất?",
        answers: ["687 ngày", "365 ngày", "88 ngày", "225 ngày"],
        correctAnswer: "687 ngày",
        explanation:
          "Đáp án đúng: Khoảng 687 ngày.",
      },

      {
        id: "science-b04-070",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Robot Curiosity hạ cánh xuống Sao Hỏa vào năm nào?",
        answers: ["2012", "2002", "2020", "1997"],
        correctAnswer: "2012",
        explanation:
          "Đáp án đúng: 2012.",
      },

      /* ================= SAO MỘC ================= */

      {
        id: "science-b04-071",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hành tinh lớn nhất Hệ Mặt Trời là gì?",
        answers: ["Sao Mộc", "Sao Thổ", "Trái Đất", "Sao Hải Vương"],
        correctAnswer: "Sao Mộc",
        explanation:
          "Đáp án đúng: Sao Mộc.",
      },

      {
        id: "science-b04-072",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao Mộc thuộc nhóm hành tinh nào?",
        answers: ["Hành tinh khí khổng lồ", "Hành tinh đá", "Hành tinh lùn", "Tiểu hành tinh"],
        correctAnswer: "Hành tinh khí khổng lồ",
        explanation:
          "Đáp án đúng: Hành tinh khí khổng lồ.",
      },

      {
        id: "science-b04-073",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vết Đỏ Lớn trên Sao Mộc là gì?",
        answers: ["Một cơn bão khổng lồ", "Một núi lửa", "Một lục địa", "Một hố va chạm"],
        correctAnswer: "Một cơn bão khổng lồ",
        explanation:
          "Đáp án đúng: Đây là hệ thống bão tồn tại rất lâu trong khí quyển Sao Mộc.",
      },

      {
        id: "science-b04-074",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Bốn vệ tinh lớn nổi tiếng của Sao Mộc được gọi chung là gì?",
        answers: ["Vệ tinh Galileo", "Vệ tinh Apollo", "Vệ tinh Voyager", "Vệ tinh Hubble"],
        correctAnswer: "Vệ tinh Galileo",
        explanation:
          "Đáp án đúng: Các vệ tinh Galileo.",
      },

      {
        id: "science-b04-075",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Bốn vệ tinh Galileo của Sao Mộc gồm những vệ tinh nào?",
        answers: ["Io, Europa, Ganymede, Callisto", "Titan, Rhea, Iapetus, Dione", "Phobos, Deimos, Triton, Charon", "Mimas, Titania, Ariel, Miranda"],
        correctAnswer: "Io, Europa, Ganymede, Callisto",
        explanation:
          "Đáp án đúng: Io, Europa, Ganymede và Callisto.",
      },

      {
        id: "science-b04-076",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vệ tinh lớn nhất Hệ Mặt Trời là gì?",
        answers: ["Ganymede", "Mặt Trăng", "Titan", "Europa"],
        correctAnswer: "Ganymede",
        explanation:
          "Đáp án đúng: Ganymede, vệ tinh của Sao Mộc.",
      },

      {
        id: "science-b04-077",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Europa được các nhà khoa học đặc biệt quan tâm vì có khả năng tồn tại gì dưới lớp băng?",
        answers: ["Đại dương nước lỏng", "Rừng nhiệt đới", "Dầu mỏ", "Khí quyển oxy dày như Trái Đất"],
        correctAnswer: "Đại dương nước lỏng",
        explanation:
          "Đáp án đúng: Bằng chứng cho thấy Europa có thể có đại dương nước mặn dưới lớp vỏ băng.",
      },

      /* ================= SAO THỔ ================= */

      {
        id: "science-b04-078",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hành tinh nổi tiếng nhất với hệ thống vành đai lớn là gì?",
        answers: ["Sao Thổ", "Sao Hỏa", "Sao Kim", "Sao Thủy"],
        correctAnswer: "Sao Thổ",
        explanation:
          "Đáp án đúng: Sao Thổ.",
      },

      {
        id: "science-b04-079",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vành đai Sao Thổ chủ yếu gồm gì?",
        answers: ["Băng và đá", "Khí oxy", "Dung nham", "Nước lỏng"],
        correctAnswer: "Băng và đá",
        explanation:
          "Đáp án đúng: Chủ yếu gồm vô số hạt băng cùng vật liệu đá.",
      },

      {
        id: "science-b04-080",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vệ tinh lớn nhất của Sao Thổ là gì?",
        answers: ["Titan", "Europa", "Ganymede", "Triton"],
        correctAnswer: "Titan",
        explanation:
          "Đáp án đúng: Titan.",
      },

      {
        id: "science-b04-081",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Titan đặc biệt vì có đặc điểm nào?",
        answers: ["Khí quyển dày", "Không có khí quyển", "Là ngôi sao", "Có nhiệt độ cao hơn Mặt Trời"],
        correctAnswer: "Khí quyển dày",
        explanation:
          "Đáp án đúng: Titan có khí quyển dày, chủ yếu là nitơ.",
      },

      {
        id: "science-b04-082",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Các hồ và biển trên bề mặt Titan chủ yếu chứa chất lỏng nào?",
        answers: ["Methane và ethane", "Nước nóng", "Sắt nóng chảy", "Oxy lỏng"],
        correctAnswer: "Methane và ethane",
        explanation:
          "Đáp án đúng: Methane và ethane lỏng.",
      },

      {
        id: "science-b04-083",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Enceladus, vệ tinh của Sao Thổ, nổi tiếng với hiện tượng nào?",
        answers: ["Các vòi phun vật chất chứa hơi nước và hạt băng", "Núi lửa sắt", "Khí quyển dày hơn Trái Đất", "Vành đai riêng khổng lồ"],
        correctAnswer: "Các vòi phun vật chất chứa hơi nước và hạt băng",
        explanation:
          "Đáp án đúng: Các vòi phun từ vùng cực nam cho thấy khả năng có đại dương dưới bề mặt.",
      },

      /* ================= SAO THIÊN VƯƠNG ================= */

      {
        id: "science-b04-084",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hành tinh thứ bảy tính từ Mặt Trời là gì?",
        answers: ["Sao Thiên Vương", "Sao Hải Vương", "Sao Thổ", "Sao Mộc"],
        correctAnswer: "Sao Thiên Vương",
        explanation:
          "Đáp án đúng: Sao Thiên Vương.",
      },

      {
        id: "science-b04-085",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao Thiên Vương được William Herschel phát hiện vào năm nào?",
        answers: ["1781", "1681", "1881", "1981"],
        correctAnswer: "1781",
        explanation:
          "Đáp án đúng: 1781.",
      },

      {
        id: "science-b04-086",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Điểm đặc biệt về trục quay của Sao Thiên Vương là gì?",
        answers: ["Nghiêng gần như nằm ngang", "Hoàn toàn không nghiêng", "Luôn hướng về Trái Đất", "Không tự quay"],
        correctAnswer: "Nghiêng gần như nằm ngang",
        explanation:
          "Đáp án đúng: Trục quay của Sao Thiên Vương nghiêng khoảng 98°.",
      },

      {
        id: "science-b04-087",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Màu xanh lam-lục của Sao Thiên Vương chủ yếu liên quan đến khí nào?",
        answers: ["Methane", "Oxy", "Hydro nguyên chất", "Carbon monoxide"],
        correctAnswer: "Methane",
        explanation:
          "Đáp án đúng: Methane hấp thụ mạnh ánh sáng đỏ.",
      },

      /* ================= SAO HẢI VƯƠNG ================= */

      {
        id: "science-b04-088",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hành tinh thứ tám tính từ Mặt Trời là gì?",
        answers: ["Sao Hải Vương", "Sao Thiên Vương", "Sao Thổ", "Sao Mộc"],
        correctAnswer: "Sao Hải Vương",
        explanation:
          "Đáp án đúng: Sao Hải Vương.",
      },

      {
        id: "science-b04-089",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao Hải Vương được phát hiện vào năm nào?",
        answers: ["1846", "1746", "1946", "1646"],
        correctAnswer: "1846",
        explanation:
          "Đáp án đúng: 1846.",
      },

      {
        id: "science-b04-090",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao Hải Vương nổi tiếng với đặc điểm thời tiết nào?",
        answers: ["Gió cực mạnh", "Không có gió", "Mưa nước liên tục như Trái Đất", "Nhiệt độ bề mặt 1.000°C"],
        correctAnswer: "Gió cực mạnh",
        explanation:
          "Đáp án đúng: Sao Hải Vương có những luồng gió nhanh nhất được quan sát trong Hệ Mặt Trời.",
      },

      {
        id: "science-b04-091",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vệ tinh lớn nhất của Sao Hải Vương là gì?",
        answers: ["Triton", "Titan", "Europa", "Ganymede"],
        correctAnswer: "Triton",
        explanation:
          "Đáp án đúng: Triton.",
      },

      {
        id: "science-b04-092",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Điểm đặc biệt của quỹ đạo Triton quanh Sao Hải Vương là gì?",
        answers: ["Chuyển động nghịch hành", "Không chuyển động", "Quay quanh Mặt Trời thay vì Sao Hải Vương", "Quỹ đạo nằm trong khí quyển Trái Đất"],
        correctAnswer: "Chuyển động nghịch hành",
        explanation:
          "Đáp án đúng: Triton quay theo hướng ngược với chiều tự quay của Sao Hải Vương.",
      },

      /* ================= PLUTO & HÀNH TINH LÙN ================= */

      {
        id: "science-b04-093",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Pluto hiện được xếp vào loại thiên thể nào?",
        answers: ["Hành tinh lùn", "Hành tinh khí", "Ngôi sao", "Vệ tinh"],
        correctAnswer: "Hành tinh lùn",
        explanation:
          "Đáp án đúng: Hành tinh lùn.",
      },

      {
        id: "science-b04-094",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Pluto được phát hiện vào năm nào?",
        answers: ["1930", "1830", "1950", "1970"],
        correctAnswer: "1930",
        explanation:
          "Đáp án đúng: 1930.",
      },

      {
        id: "science-b04-095",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Ai là người phát hiện Pluto?",
        answers: ["Clyde Tombaugh", "Edwin Hubble", "Galileo Galilei", "Johannes Kepler"],
        correctAnswer: "Clyde Tombaugh",
        explanation:
          "Đáp án đúng: Clyde Tombaugh.",
      },

      {
        id: "science-b04-096",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Pluto được phân loại lại thành hành tinh lùn vào năm nào?",
        answers: ["2006", "1996", "2016", "1986"],
        correctAnswer: "2006",
        explanation:
          "Đáp án đúng: Năm 2006, Liên đoàn Thiên văn Quốc tế đưa ra định nghĩa chính thức về hành tinh.",
      },

      {
        id: "science-b04-097",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vệ tinh lớn nhất của Pluto là gì?",
        answers: ["Charon", "Triton", "Titan", "Europa"],
        correctAnswer: "Charon",
        explanation:
          "Đáp án đúng: Charon.",
      },

      /* ================= TIỂU HÀNH TINH - SAO CHỔI ================= */

      {
        id: "science-b04-098",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Vành đai tiểu hành tinh chính nằm chủ yếu giữa hai hành tinh nào?",
        answers: ["Sao Hỏa và Sao Mộc", "Trái Đất và Sao Hỏa", "Sao Mộc và Sao Thổ", "Sao Kim và Trái Đất"],
        correctAnswer: "Sao Hỏa và Sao Mộc",
        explanation:
          "Đáp án đúng: Giữa quỹ đạo Sao Hỏa và Sao Mộc.",
      },

      {
        id: "science-b04-099",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao chổi chủ yếu được cấu tạo từ những vật liệu nào?",
        answers: ["Băng, bụi và đá", "Sắt nguyên chất", "Khí oxy", "Dung nham"],
        correctAnswer: "Băng, bụi và đá",
        explanation:
          "Đáp án đúng: Sao chổi chứa nhiều loại băng cùng bụi và vật liệu đá.",
      },

      {
        id: "science-b04-100",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tại sao đuôi sao chổi thường hướng ra xa Mặt Trời?",
        answers: ["Do bức xạ và gió Mặt Trời tác động lên vật chất của sao chổi", "Do Trái Đất hút đuôi", "Do sao chổi bay lùi", "Do Sao Mộc luôn hút đuôi"],
        correctAnswer: "Do bức xạ và gió Mặt Trời tác động lên vật chất của sao chổi",
        explanation:
          "Đáp án đúng: Áp suất bức xạ và gió Mặt Trời làm bụi và khí tạo thành các đuôi hướng ra xa Mặt Trời.",
      },


      /* =====================================================
   BLOCK 4 - KHÔNG GIAN
   topic: "space"
   PHẦN 2: 101 → 200

   Nội dung:
   - Thiên thạch
   - Sao chổi
   - Ngôi sao
   - Vòng đời sao
   - Sao lùn trắng
   - Siêu tân tinh
   - Sao neutron
   - Pulsar
   - Hố đen
   - Năm ánh sáng
   - Tinh vân
   - Ngân Hà
   - Thiên hà
   - Andromeda
   - Big Bang
   - Vũ trụ
===================================================== */

/* ================= THIÊN THẠCH ================= */

      {
        id: "science-b04-101",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Meteoroid là gì?",
        answers: [
          "Một vật thể đá hoặc kim loại nhỏ chuyển động trong không gian",
          "Một hành tinh",
          "Một ngôi sao",
          "Một thiên hà",
        ],
        correctAnswer: "Một vật thể đá hoặc kim loại nhỏ chuyển động trong không gian",
        explanation:
          "Đáp án đúng: Meteoroid là vật thể tự nhiên tương đối nhỏ chuyển động trong không gian.",
      },

      {
        id: "science-b04-102",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Meteor là hiện tượng gì?",
        answers: [
          "Vệt sáng khi vật thể không gian đi vào khí quyển",
          "Một hành tinh mới",
          "Một loại thiên hà",
          "Một vệ tinh nhân tạo",
        ],
        correctAnswer: "Vệt sáng khi vật thể không gian đi vào khí quyển",
        explanation:
          "Đáp án đúng: Meteor là hiện tượng phát sáng khi meteoroid đi vào khí quyển với tốc độ cao.",
      },

      {
        id: "science-b04-103",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Meteorite là gì?",
        answers: [
          "Phần vật thể từ không gian còn lại và rơi xuống mặt đất",
          "Một ngôi sao đang hình thành",
          "Một hành tinh lùn",
          "Một loại vệ tinh",
        ],
        correctAnswer: "Phần vật thể từ không gian còn lại và rơi xuống mặt đất",
        explanation:
          "Đáp án đúng: Phần vật thể sống sót qua khí quyển và chạm bề mặt được gọi là meteorite.",
      },

      {
        id: "science-b04-104",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Tên gọi phổ biến 'sao băng' thực chất thường chỉ hiện tượng nào?",
        answers: ["Meteor", "Một ngôi sao rơi", "Một hành tinh", "Một vệ tinh"],
        correctAnswer: "Meteor",
        explanation:
          "Đáp án đúng: Sao băng không phải một ngôi sao rơi mà là hiện tượng meteor trong khí quyển.",
      },

      {
        id: "science-b04-105",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Phần lớn meteoroid nhỏ bị phá hủy ở đâu?",
        answers: [
          "Trong khí quyển Trái Đất",
          "Trong lõi Trái Đất",
          "Trên Mặt Trăng",
          "Trong đại dương",
        ],
        correctAnswer: "Trong khí quyển Trái Đất",
        explanation:
          "Đáp án đúng: Nhiệt và áp lực khi đi vào khí quyển khiến nhiều vật thể nhỏ bị phá hủy.",
      },

      {
        id: "science-b04-106",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Hố va chạm Barringer nổi tiếng nằm ở bang nào của Hoa Kỳ?",
        answers: ["Arizona", "Florida", "Alaska", "New York"],
        correctAnswer: "Arizona",
        explanation:
          "Đáp án đúng: Arizona. Hố này còn thường được gọi là Meteor Crater.",
      },

      {
        id: "science-b04-107",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Hố Chicxulub nằm gần khu vực nào?",
        answers: [
          "Bán đảo Yucatán của Mexico",
          "Sa mạc Sahara",
          "Nam Cực",
          "Australia",
        ],
        correctAnswer: "Bán đảo Yucatán của Mexico",
        explanation:
          "Đáp án đúng: Hố Chicxulub nằm tại khu vực bán đảo Yucatán.",
      },

      {
        id: "science-b04-108",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vụ va chạm Chicxulub xảy ra khoảng bao nhiêu triệu năm trước?",
        answers: ["66 triệu năm", "6 triệu năm", "660 triệu năm", "1 triệu năm"],
        correctAnswer: "66 triệu năm",
        explanation:
          "Đáp án đúng: Khoảng 66 triệu năm trước.",
      },

      {
        id: "science-b04-109",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vụ va chạm Chicxulub có liên hệ mạnh với sự kiện nào?",
        answers: [
          "Cuộc tuyệt chủng cuối kỷ Phấn Trắng",
          "Sự hình thành Mặt Trăng",
          "Sự hình thành Mặt Trời",
          "Big Bang",
        ],
        correctAnswer: "Cuộc tuyệt chủng cuối kỷ Phấn Trắng",
        explanation:
          "Đáp án đúng: Vụ va chạm là một nguyên nhân lớn của sự kiện tuyệt chủng khoảng 66 triệu năm trước.",
      },

      {
        id: "science-b04-110",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Mưa sao băng thường xảy ra khi Trái Đất đi qua gì?",
        answers: [
          "Dòng bụi và mảnh vụn trên quỹ đạo",
          "Một ngôi sao",
          "Khí quyển Sao Mộc",
          "Một hố đen",
        ],
        correctAnswer: "Dòng bụi và mảnh vụn trên quỹ đạo",
        explanation:
          "Đáp án đúng: Nhiều trận mưa sao băng xuất hiện khi Trái Đất đi qua dòng mảnh vụn do sao chổi để lại.",
      },

      /* ================= SAO CHỔI ================= */

      {
        id: "science-b04-111",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Sao chổi Halley có thể quan sát từ Trái Đất theo chu kỳ trung bình khoảng bao lâu?",
        answers: ["Khoảng 76 năm", "Khoảng 1 năm", "Khoảng 10 năm", "Khoảng 500 năm"],
        correctAnswer: "Khoảng 76 năm",
        explanation:
          "Đáp án đúng: Chu kỳ quỹ đạo của sao chổi Halley khoảng 75-76 năm.",
      },

      {
        id: "science-b04-112",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao chổi Halley xuất hiện gần Mặt Trời lần gần đây nhất vào năm nào?",
        answers: ["1986", "1969", "2001", "2010"],
        correctAnswer: "1986",
        explanation:
          "Đáp án đúng: 1986.",
      },

      {
        id: "science-b04-113",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao chổi Halley dự kiến trở lại vùng gần Mặt Trời vào khoảng năm nào?",
        answers: ["2061", "2030", "2100", "2050"],
        correctAnswer: "2061",
        explanation:
          "Đáp án đúng: Sao chổi Halley dự kiến đạt điểm cận nhật tiếp theo vào năm 2061.",
      },

      {
        id: "science-b04-114",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tên sao chổi Halley được đặt theo nhà thiên văn nào?",
        answers: ["Edmond Halley", "Edwin Hubble", "Galileo Galilei", "Isaac Newton"],
        correctAnswer: "Edmond Halley",
        explanation:
          "Đáp án đúng: Edmond Halley.",
      },

      {
        id: "science-b04-115",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Khi sao chổi tiến gần Mặt Trời, băng trên nó có thể làm gì?",
        answers: [
          "Thăng hoa và giải phóng khí, bụi",
          "Biến thành uranium",
          "Ngừng chuyển động",
          "Biến thành ngôi sao",
        ],
        correctAnswer: "Thăng hoa và giải phóng khí, bụi",
        explanation:
          "Đáp án đúng: Nhiệt Mặt Trời làm các chất dễ bay hơi thăng hoa, tạo coma và đuôi.",
      },

      {
        id: "science-b04-116",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Coma của sao chổi là gì?",
        answers: [
          "Đám khí và bụi bao quanh nhân",
          "Một hố đen",
          "Lõi kim loại của hành tinh",
          "Một vệ tinh",
        ],
        correctAnswer: "Đám khí và bụi bao quanh nhân",
        explanation:
          "Đáp án đúng: Coma hình thành quanh nhân sao chổi khi nó được Mặt Trời làm nóng.",
      },

      {
        id: "science-b04-117",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vùng Kuiper nằm chủ yếu ở đâu?",
        answers: [
          "Phía ngoài quỹ đạo Sao Hải Vương",
          "Giữa Trái Đất và Sao Hỏa",
          "Trong khí quyển Mặt Trời",
          "Giữa Sao Kim và Trái Đất",
        ],
        correctAnswer: "Phía ngoài quỹ đạo Sao Hải Vương",
        explanation:
          "Đáp án đúng: Vành đai Kuiper là vùng chứa nhiều vật thể băng giá phía ngoài Sao Hải Vương.",
      },

      {
        id: "science-b04-118",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Đám mây Oort được cho là nguồn của nhiều loại sao chổi nào?",
        answers: [
          "Sao chổi chu kỳ dài",
          "Chỉ sao chổi chu kỳ một ngày",
          "Tiểu hành tinh kim loại",
          "Vệ tinh nhân tạo",
        ],
        correctAnswer: "Sao chổi chu kỳ dài",
        explanation:
          "Đáp án đúng: Đám mây Oort giả thuyết nằm rất xa Mặt Trời và là nguồn của nhiều sao chổi chu kỳ dài.",
      },

      /* ================= NGÔI SAO ================= */

      {
        id: "science-b04-119",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Ngôi sao gần Trái Đất nhất là gì?",
        answers: ["Mặt Trời", "Sirius", "Proxima Centauri", "Betelgeuse"],
        correctAnswer: "Mặt Trời",
        explanation:
          "Đáp án đúng: Mặt Trời.",
      },

      {
        id: "science-b04-120",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Ngôi sao gần Hệ Mặt Trời nhất ngoài Mặt Trời là gì?",
        answers: ["Proxima Centauri", "Sirius", "Vega", "Betelgeuse"],
        correctAnswer: "Proxima Centauri",
        explanation:
          "Đáp án đúng: Proxima Centauri.",
      },

      {
        id: "science-b04-121",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Proxima Centauri cách Trái Đất khoảng bao nhiêu năm ánh sáng?",
        answers: ["4,24 năm ánh sáng", "1 năm ánh sáng", "42 năm ánh sáng", "100 năm ánh sáng"],
        correctAnswer: "4,24 năm ánh sáng",
        explanation:
          "Đáp án đúng: Khoảng 4,24 năm ánh sáng.",
      },

      {
        id: "science-b04-122",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Ngôi sao phát sáng chủ yếu nhờ quá trình nào?",
        answers: ["Nhiệt hạch", "Đốt than", "Đốt dầu", "Phản xạ ánh sáng"],
        correctAnswer: "Nhiệt hạch",
        explanation:
          "Đáp án đúng: Phản ứng nhiệt hạch trong lõi giải phóng năng lượng.",
      },

      {
        id: "science-b04-123",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Ngôi sao màu xanh thường có nhiệt độ bề mặt như thế nào so với ngôi sao màu đỏ?",
        answers: ["Cao hơn", "Thấp hơn", "Luôn bằng nhau", "Không thể phát sáng"],
        correctAnswer: "Cao hơn",
        explanation:
          "Đáp án đúng: Các sao xanh nhìn chung có nhiệt độ bề mặt cao hơn các sao đỏ.",
      },

      {
        id: "science-b04-124",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Mặt Trời hiện thuộc giai đoạn chính nào trong vòng đời sao?",
        answers: ["Dãy chính", "Sao neutron", "Sao lùn trắng", "Siêu tân tinh"],
        correctAnswer: "Dãy chính",
        explanation:
          "Đáp án đúng: Mặt Trời hiện là một ngôi sao dãy chính.",
      },

      {
        id: "science-b04-125",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Mặt Trời thuộc lớp quang phổ nào?",
        answers: ["G", "O", "B", "M"],
        correctAnswer: "G",
        explanation:
          "Đáp án đúng: Mặt Trời là sao loại G, cụ thể khoảng G2V.",
      },

      {
        id: "science-b04-126",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tuổi của Mặt Trời khoảng bao nhiêu?",
        answers: ["4,6 tỷ năm", "460 triệu năm", "13,8 tỷ năm", "100 triệu năm"],
        correctAnswer: "4,6 tỷ năm",
        explanation:
          "Đáp án đúng: Mặt Trời hình thành khoảng 4,6 tỷ năm trước.",
      },

      {
        id: "science-b04-127",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Mặt Trời dự kiến còn ở giai đoạn dãy chính khoảng bao lâu nữa?",
        answers: ["Khoảng 5 tỷ năm", "Khoảng 1 triệu năm", "Khoảng 100 năm", "Khoảng 50 tỷ năm"],
        correctAnswer: "Khoảng 5 tỷ năm",
        explanation:
          "Đáp án đúng: Khoảng 5 tỷ năm nữa trước khi tiến hóa mạnh sang giai đoạn sao khổng lồ đỏ.",
      },

      {
        id: "science-b04-128",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Sirius thường được biết đến là gì?",
        answers: [
          "Ngôi sao sáng nhất trên bầu trời đêm nhìn từ Trái Đất",
          "Hành tinh lớn nhất",
          "Thiên hà gần nhất",
          "Hố đen gần nhất",
        ],
        correctAnswer: "Ngôi sao sáng nhất trên bầu trời đêm nhìn từ Trái Đất",
        explanation:
          "Đáp án đúng: Sirius có độ sáng biểu kiến lớn nhất trong các ngôi sao trên bầu trời đêm.",
      },

      /* ================= VÒNG ĐỜI NGÔI SAO ================= */

      {
        id: "science-b04-129",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Ngôi sao thường hình thành bên trong những đám mây lớn chứa khí và bụi gọi là gì?",
        answers: ["Tinh vân", "Hố đen", "Tiểu hành tinh", "Vệ tinh"],
        correctAnswer: "Tinh vân",
        explanation:
          "Đáp án đúng: Nhiều ngôi sao hình thành trong các đám mây phân tử thuộc tinh vân.",
      },

      {
        id: "science-b04-130",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Protostar là gì?",
        answers: [
          "Tiền sao đang hình thành",
          "Một ngôi sao đã chết",
          "Một hành tinh",
          "Một thiên hà",
        ],
        correctAnswer: "Tiền sao đang hình thành",
        explanation:
          "Đáp án đúng: Protostar là giai đoạn sớm của quá trình hình thành sao.",
      },

      {
        id: "science-b04-131",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Điều gì khiến một đám mây khí có thể co lại để hình thành sao?",
        answers: ["Lực hấp dẫn", "Lực ma sát với Trái Đất", "Ánh sáng Mặt Trăng", "Thủy triều"],
        correctAnswer: "Lực hấp dẫn",
        explanation:
          "Đáp án đúng: Hấp dẫn kéo vật chất lại với nhau.",
      },

      {
        id: "science-b04-132",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Khi nhiệt độ và áp suất trong lõi tiền sao đủ lớn, quá trình nào bắt đầu?",
        answers: ["Nhiệt hạch hydro", "Đốt than", "Phân hạch uranium", "Bay hơi toàn bộ"],
        correctAnswer: "Nhiệt hạch hydro",
        explanation:
          "Đáp án đúng: Nhiệt hạch hydro đánh dấu sự hình thành một ngôi sao dãy chính.",
      },

      {
        id: "science-b04-133",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Điều gì quyết định mạnh đến vòng đời cuối cùng của một ngôi sao?",
        answers: ["Khối lượng ban đầu", "Tên của ngôi sao", "Khoảng cách tới Trái Đất", "Màu kính thiên văn"],
        correctAnswer: "Khối lượng ban đầu",
        explanation:
          "Đáp án đúng: Khối lượng là yếu tố rất quan trọng quyết định tốc độ tiến hóa và kết cục của sao.",
      },

      {
        id: "science-b04-134",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Một ngôi sao có khối lượng tương tự Mặt Trời về sau sẽ phình ra thành gì?",
        answers: ["Sao khổng lồ đỏ", "Hố đen ngay lập tức", "Sao neutron", "Hành tinh"],
        correctAnswer: "Sao khổng lồ đỏ",
        explanation:
          "Đáp án đúng: Khi hydro trong lõi cạn dần, Mặt Trời sẽ tiến hóa thành sao khổng lồ đỏ.",
      },

      {
        id: "science-b04-135",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sau giai đoạn khổng lồ đỏ, một ngôi sao giống Mặt Trời cuối cùng để lại lõi dạng gì?",
        answers: ["Sao lùn trắng", "Sao neutron", "Hố đen", "Hành tinh khí"],
        correctAnswer: "Sao lùn trắng",
        explanation:
          "Đáp án đúng: Lõi còn lại của sao khối lượng thấp và trung bình có thể trở thành sao lùn trắng.",
      },

      {
        id: "science-b04-136",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao lùn trắng còn tiếp tục nhiệt hạch mạnh như sao dãy chính không?",
        answers: ["Không", "Có", "Chỉ ban đêm", "Chỉ khi gần Trái Đất"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Sao lùn trắng chủ yếu phát sáng nhờ lượng nhiệt còn lại.",
      },

      {
        id: "science-b04-137",
        category: "science",
        topic: "space",
        difficulty: "hard",
        question: "Giới hạn Chandrasekhar của sao lùn trắng xấp xỉ bao nhiêu lần khối lượng Mặt Trời?",
        answers: ["1,4 lần", "14 lần", "100 lần", "0,01 lần"],
        correctAnswer: "1,4 lần",
        explanation:
          "Đáp án đúng: Khoảng 1,4 khối lượng Mặt Trời.",
      },

      {
        id: "science-b04-138",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Những ngôi sao có khối lượng lớn có thể kết thúc cuộc đời bằng vụ nổ gì?",
        answers: ["Siêu tân tinh", "Nhật thực", "Nguyệt thực", "Mưa sao băng"],
        correctAnswer: "Siêu tân tinh",
        explanation:
          "Đáp án đúng: Một số sao khối lượng lớn kết thúc bằng vụ nổ supernova.",
      },

      /* ================= SIÊU TÂN TINH ================= */

      {
        id: "science-b04-139",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Supernova trong tiếng Việt thường gọi là gì?",
        answers: ["Siêu tân tinh", "Sao chổi", "Tinh vân", "Hành tinh lùn"],
        correctAnswer: "Siêu tân tinh",
        explanation:
          "Đáp án đúng: Siêu tân tinh.",
      },

      {
        id: "science-b04-140",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vụ nổ siêu tân tinh có thể giải phóng gì vào không gian?",
        answers: [
          "Một lượng lớn năng lượng và các nguyên tố",
          "Chỉ nước",
          "Chỉ hydro",
          "Không có vật chất",
        ],
        correctAnswer: "Một lượng lớn năng lượng và các nguyên tố",
        explanation:
          "Đáp án đúng: Supernova góp phần phát tán nhiều nguyên tố vào môi trường liên sao.",
      },

      {
        id: "science-b04-141",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Siêu tân tinh SN 1054 tạo ra tàn tích nổi tiếng nào?",
        answers: ["Tinh vân Con Cua", "Tinh vân Orion", "Andromeda", "Vành đai Kuiper"],
        correctAnswer: "Tinh vân Con Cua",
        explanation:
          "Đáp án đúng: Tinh vân Con Cua là tàn tích của vụ nổ được quan sát vào năm 1054.",
      },

      {
        id: "science-b04-142",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Ở trung tâm Tinh vân Con Cua có thiên thể nào?",
        answers: ["Một pulsar", "Một hành tinh", "Một sao chổi", "Một thiên hà"],
        correctAnswer: "Một pulsar",
        explanation:
          "Đáp án đúng: Crab Pulsar là một sao neutron quay nhanh.",
      },

      /* ================= SAO NEUTRON & PULSAR ================= */

      {
        id: "science-b04-143",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao neutron có thể hình thành sau sự kiện nào?",
        answers: [
          "Sự sụp đổ lõi của một sao khối lượng lớn và vụ nổ siêu tân tinh",
          "Nhật thực",
          "Mưa sao băng",
          "Sao chổi đi qua",
        ],
        correctAnswer: "Sự sụp đổ lõi của một sao khối lượng lớn và vụ nổ siêu tân tinh",
        explanation:
          "Đáp án đúng: Lõi còn lại của một số sao khối lượng lớn có thể trở thành sao neutron.",
      },

      {
        id: "science-b04-144",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sao neutron có đặc điểm nổi bật nào?",
        answers: [
          "Mật độ cực lớn",
          "Mật độ thấp hơn không khí",
          "Không có lực hấp dẫn",
          "Lớn hơn toàn bộ thiên hà",
        ],
        correctAnswer: "Mật độ cực lớn",
        explanation:
          "Đáp án đúng: Sao neutron chứa khối lượng cỡ một ngôi sao trong đường kính chỉ khoảng vài chục km.",
      },

      {
        id: "science-b04-145",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Pulsar là loại thiên thể nào?",
        answers: [
          "Sao neutron quay nhanh phát ra các chùm bức xạ",
          "Hành tinh đá",
          "Sao chổi",
          "Thiên hà xoắn ốc",
        ],
        correctAnswer: "Sao neutron quay nhanh phát ra các chùm bức xạ",
        explanation:
          "Đáp án đúng: Pulsar là sao neutron quay nhanh với các chùm bức xạ mạnh.",
      },

      {
        id: "science-b04-146",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Pulsar đầu tiên được phát hiện vào năm nào?",
        answers: ["1967", "1867", "2007", "1947"],
        correctAnswer: "1967",
        explanation:
          "Đáp án đúng: Pulsar đầu tiên được phát hiện năm 1967.",
      },

      {
        id: "science-b04-147",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Nhà thiên văn nào đóng vai trò quan trọng trong việc phát hiện pulsar đầu tiên?",
        answers: ["Jocelyn Bell Burnell", "Marie Curie", "Edwin Hubble", "Johannes Kepler"],
        correctAnswer: "Jocelyn Bell Burnell",
        explanation:
          "Đáp án đúng: Jocelyn Bell Burnell phát hiện tín hiệu pulsar khi còn là nghiên cứu sinh.",
      },

      {
        id: "science-b04-148",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Magnetar là một loại sao neutron có đặc điểm gì?",
        answers: [
          "Từ trường cực mạnh",
          "Không có từ trường",
          "Có đại dương nước",
          "Là một hành tinh",
        ],
        correctAnswer: "Từ trường cực mạnh",
        explanation:
          "Đáp án đúng: Magnetar là sao neutron có từ trường cực mạnh.",
      },

      /* ================= HỐ ĐEN ================= */

      {
        id: "science-b04-149",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hố đen là vùng không gian có đặc điểm gì nổi bật?",
        answers: [
          "Trọng lực mạnh đến mức ánh sáng bên trong chân trời sự kiện không thể thoát ra",
          "Không có lực hấp dẫn",
          "Chỉ chứa nước",
          "Luôn có màu đen vì bị sơn đen",
        ],
        correctAnswer: "Trọng lực mạnh đến mức ánh sáng bên trong chân trời sự kiện không thể thoát ra",
        explanation:
          "Đáp án đúng: Bên trong chân trời sự kiện, vận tốc thoát vượt quá tốc độ ánh sáng.",
      },

      {
        id: "science-b04-150",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Ranh giới mà sau khi vượt qua ánh sáng không thể thoát khỏi hố đen được gọi là gì?",
        answers: ["Chân trời sự kiện", "Quang quyển", "Vành đai Kuiper", "Tầng ozone"],
        correctAnswer: "Chân trời sự kiện",
        explanation:
          "Đáp án đúng: Event horizon hay chân trời sự kiện.",
      },

      {
        id: "science-b04-151",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Hố đen khối lượng sao thường hình thành từ đâu?",
        answers: [
          "Sự sụp đổ của lõi một số ngôi sao rất lớn",
          "Một hành tinh đá",
          "Sao chổi",
          "Mặt Trăng",
        ],
        correctAnswer: "Sự sụp đổ của lõi một số ngôi sao rất lớn",
        explanation:
          "Đáp án đúng: Một số sao khối lượng lớn có thể để lại hố đen sau khi lõi sụp đổ.",
      },

      {
        id: "science-b04-152",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Hố đen siêu khối lượng thường được tìm thấy ở đâu?",
        answers: [
          "Trung tâm nhiều thiên hà lớn",
          "Trong khí quyển Trái Đất",
          "Trên bề mặt Mặt Trăng",
          "Trong các đại dương",
        ],
        correctAnswer: "Trung tâm nhiều thiên hà lớn",
        explanation:
          "Đáp án đúng: Nhiều thiên hà lớn chứa hố đen siêu khối lượng ở trung tâm.",
      },

      {
        id: "science-b04-153",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Hố đen siêu khối lượng ở trung tâm Ngân Hà có tên là gì?",
        answers: ["Sagittarius A*", "Sirius A", "Proxima A", "Andromeda A"],
        correctAnswer: "Sagittarius A*",
        explanation:
          "Đáp án đúng: Sagittarius A*, thường viết Sgr A*.",
      },

      {
        id: "science-b04-154",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sagittarius A* có khối lượng khoảng bao nhiêu lần Mặt Trời?",
        answers: ["Khoảng 4 triệu lần", "Khoảng 4 lần", "Khoảng 400 lần", "Khoảng 4 tỷ lần"],
        correctAnswer: "Khoảng 4 triệu lần",
        explanation:
          "Đáp án đúng: Khối lượng của Sagittarius A* vào khoảng bốn triệu khối lượng Mặt Trời.",
      },

      {
        id: "science-b04-155",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Bức ảnh đầu tiên về bóng của một hố đen được công bố vào năm nào?",
        answers: ["2019", "2009", "1999", "2022"],
        correctAnswer: "2019",
        explanation:
          "Đáp án đúng: Năm 2019, Event Horizon Telescope công bố hình ảnh hố đen tại trung tâm M87.",
      },

      {
        id: "science-b04-156",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Hố đen trong bức ảnh lịch sử công bố năm 2019 nằm ở thiên hà nào?",
        answers: ["M87", "Ngân Hà", "Andromeda", "Tam Giác"],
        correctAnswer: "M87",
        explanation:
          "Đáp án đúng: Thiên hà Messier 87.",
      },

      {
        id: "science-b04-157",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Kính thiên văn nào thực chất là mạng lưới toàn cầu tạo ra hình ảnh hố đen M87*?",
        answers: [
          "Event Horizon Telescope",
          "Hubble",
          "Kepler",
          "Voyager",
        ],
        correctAnswer: "Event Horizon Telescope",
        explanation:
          "Đáp án đúng: Event Horizon Telescope sử dụng kỹ thuật giao thoa từ nhiều đài quan sát vô tuyến.",
      },

      {
        id: "science-b04-158",
        category: "science",
        topic: "space",
        difficulty: "hard",
        question: "Bức xạ lý thuyết liên quan đến hiệu ứng lượng tử gần hố đen mang tên nhà vật lý nào?",
        answers: ["Stephen Hawking", "Isaac Newton", "Galileo Galilei", "Edwin Hubble"],
        correctAnswer: "Stephen Hawking",
        explanation:
          "Đáp án đúng: Bức xạ Hawking được đặt theo Stephen Hawking.",
      },

      /* ================= NĂM ÁNH SÁNG ================= */

      {
        id: "science-b04-159",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Năm ánh sáng là đơn vị đo gì?",
        answers: ["Khoảng cách", "Thời gian", "Khối lượng", "Nhiệt độ"],
        correctAnswer: "Khoảng cách",
        explanation:
          "Đáp án đúng: Năm ánh sáng là khoảng cách ánh sáng truyền được trong một năm.",
      },

      {
        id: "science-b04-160",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Một năm ánh sáng xấp xỉ bao nhiêu kilomet?",
        answers: ["9,46 nghìn tỷ km", "9,46 triệu km", "150 triệu km", "384.400 km"],
        correctAnswer: "9,46 nghìn tỷ km",
        explanation:
          "Đáp án đúng: Khoảng 9,46 nghìn tỷ kilomet.",
      },

      {
        id: "science-b04-161",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Tốc độ ánh sáng trong chân không xấp xỉ bao nhiêu?",
        answers: ["300.000 km/s", "30.000 km/s", "3.000 km/s", "1.000 km/s"],
        correctAnswer: "300.000 km/s",
        explanation:
          "Đáp án đúng: Khoảng 299.792 km/s, thường làm tròn thành 300.000 km/s.",
      },

      {
        id: "science-b04-162",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Nếu một ngôi sao cách chúng ta 100 năm ánh sáng, ánh sáng ta thấy hôm nay đã rời ngôi sao khoảng bao lâu trước?",
        answers: ["100 năm", "1 năm", "10 năm", "1.000 năm"],
        correctAnswer: "100 năm",
        explanation:
          "Đáp án đúng: Chúng ta quan sát ngôi sao như nó đã tồn tại khoảng 100 năm trước.",
      },

      /* ================= TINH VÂN ================= */

      {
        id: "science-b04-163",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Tinh vân là gì?",
        answers: [
          "Đám mây khí và bụi trong không gian",
          "Một hành tinh",
          "Một vệ tinh",
          "Một hố đen",
        ],
        correctAnswer: "Đám mây khí và bụi trong không gian",
        explanation:
          "Đáp án đúng: Tinh vân là các cấu trúc khí và bụi liên sao.",
      },

      {
        id: "science-b04-164",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tinh vân Orion nổi tiếng vì là khu vực có hoạt động gì?",
        answers: ["Hình thành sao", "Hình thành hành tinh duy nhất", "Không có sao", "Tạo hố đen siêu khối lượng"],
        correctAnswer: "Hình thành sao",
        explanation:
          "Đáp án đúng: Orion Nebula là một vùng hình thành sao nổi tiếng.",
      },

      {
        id: "science-b04-165",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tinh vân hành tinh có nhất thiết chứa hành tinh không?",
        answers: ["Không", "Có", "Luôn có 8 hành tinh", "Luôn có Trái Đất"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Tên gọi mang tính lịch sử; tinh vân hành tinh là lớp khí do một số sao già giải phóng.",
      },

      {
        id: "science-b04-166",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tinh vân Con Cua thuộc loại nào?",
        answers: ["Tàn tích siêu tân tinh", "Hành tinh", "Sao chổi", "Thiên hà xoắn ốc"],
        correctAnswer: "Tàn tích siêu tân tinh",
        explanation:
          "Đáp án đúng: Crab Nebula là tàn tích của một vụ nổ siêu tân tinh.",
      },

      /* ================= NGÂN HÀ ================= */

      {
        id: "science-b04-167",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Hệ Mặt Trời nằm trong thiên hà nào?",
        answers: ["Ngân Hà", "Andromeda", "M87", "Sombrero"],
        correctAnswer: "Ngân Hà",
        explanation:
          "Đáp án đúng: Milky Way hay Ngân Hà.",
      },

      {
        id: "science-b04-168",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Ngân Hà thuộc loại thiên hà nào?",
        answers: ["Thiên hà xoắn ốc có thanh", "Thiên hà elip", "Thiên hà không có sao", "Thiên hà hình cầu hoàn hảo"],
        correctAnswer: "Thiên hà xoắn ốc có thanh",
        explanation:
          "Đáp án đúng: Ngân Hà được phân loại là thiên hà xoắn ốc có thanh.",
      },

      {
        id: "science-b04-169",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Đường kính đĩa sao chính của Ngân Hà vào cỡ nào?",
        answers: [
          "Khoảng 100.000 năm ánh sáng",
          "Khoảng 100 năm ánh sáng",
          "Khoảng 1 năm ánh sáng",
          "Khoảng 1 triệu km",
        ],
        correctAnswer: "Khoảng 100.000 năm ánh sáng",
        explanation:
          "Đáp án đúng: Đĩa sao chính của Ngân Hà có kích thước vào cỡ 100.000 năm ánh sáng.",
      },

      {
        id: "science-b04-170",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Hệ Mặt Trời nằm ở khu vực nào của Ngân Hà?",
        answers: [
          "Nhánh Orion",
          "Ngay trong hố đen trung tâm",
          "Bên ngoài hoàn toàn Ngân Hà",
          "Nhánh Andromeda",
        ],
        correctAnswer: "Nhánh Orion",
        explanation:
          "Đáp án đúng: Hệ Mặt Trời nằm trong vùng thường gọi là Orion Spur hoặc Local Arm.",
      },

      {
        id: "science-b04-171",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Hệ Mặt Trời mất khoảng bao lâu để quay một vòng quanh tâm Ngân Hà?",
        answers: [
          "Khoảng 230 triệu năm",
          "Khoảng 365 ngày",
          "Khoảng 10.000 năm",
          "Khoảng 1 triệu năm",
        ],
        correctAnswer: "Khoảng 230 triệu năm",
        explanation:
          "Đáp án đúng: Một vòng quỹ đạo của Mặt Trời quanh tâm Ngân Hà mất khoảng vài trăm triệu năm, thường ước tính khoảng 225-250 triệu năm.",
      },

      {
        id: "science-b04-172",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Một vòng quay của Mặt Trời quanh tâm Ngân Hà đôi khi được gọi là gì?",
        answers: ["Năm thiên hà", "Tháng Mặt Trời", "Ngày ánh sáng", "Năm Mặt Trăng"],
        correctAnswer: "Năm thiên hà",
        explanation:
          "Đáp án đúng: Galactic year hay năm thiên hà.",
      },

      /* ================= THIÊN HÀ ================= */

      {
        id: "science-b04-173",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Thiên hà là một hệ thống khổng lồ chứa chủ yếu những gì?",
        answers: [
          "Sao, khí, bụi và vật chất tối liên kết bởi hấp dẫn",
          "Chỉ một ngôi sao",
          "Chỉ hành tinh",
          "Chỉ hố đen",
        ],
        correctAnswer: "Sao, khí, bụi và vật chất tối liên kết bởi hấp dẫn",
        explanation:
          "Đáp án đúng: Thiên hà là hệ thống hấp dẫn chứa sao và nhiều thành phần khác.",
      },

      {
        id: "science-b04-174",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Ba dạng hình thái thiên hà phổ biến là xoắn ốc, elip và gì?",
        answers: ["Không đều", "Hình vuông", "Hình tam giác", "Hình ống"],
        correctAnswer: "Không đều",
        explanation:
          "Đáp án đúng: Thiên hà không đều.",
      },

      {
        id: "science-b04-175",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Thiên hà Andromeda còn có tên trong danh mục Messier là gì?",
        answers: ["M31", "M87", "M42", "M1"],
        correctAnswer: "M31",
        explanation:
          "Đáp án đúng: Messier 31.",
      },

      {
        id: "science-b04-176",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Andromeda cách Ngân Hà khoảng bao nhiêu?",
        answers: [
          "Khoảng 2,5 triệu năm ánh sáng",
          "Khoảng 4 năm ánh sáng",
          "Khoảng 100 năm ánh sáng",
          "Khoảng 50 triệu năm ánh sáng",
        ],
        correctAnswer: "Khoảng 2,5 triệu năm ánh sáng",
        explanation:
          "Đáp án đúng: Khoảng 2,5 triệu năm ánh sáng.",
      },

      {
        id: "science-b04-177",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Andromeda và Ngân Hà đang có xu hướng chuyển động như thế nào so với nhau?",
        answers: ["Tiến lại gần nhau", "Luôn đứng yên", "Rời xa nhau cực nhanh", "Không chịu hấp dẫn"],
        correctAnswer: "Tiến lại gần nhau",
        explanation:
          "Đáp án đúng: Hai thiên hà lớn đang tiến lại gần và dự kiến tương tác mạnh trong tương lai rất xa.",
      },

      {
        id: "science-b04-178",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Ngân Hà và Andromeda thuộc nhóm thiên hà nào?",
        answers: ["Nhóm Địa Phương", "Nhóm Mặt Trời", "Nhóm Orion duy nhất", "Nhóm Kuiper"],
        correctAnswer: "Nhóm Địa Phương",
        explanation:
          "Đáp án đúng: Local Group hay Nhóm Địa Phương.",
      },

      {
        id: "science-b04-179",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Thiên hà Tam Giác còn được gọi là gì?",
        answers: ["M33", "M31", "M87", "M1"],
        correctAnswer: "M33",
        explanation:
          "Đáp án đúng: Messier 33.",
      },

      {
        id: "science-b04-180",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "M87 nổi tiếng vì chứa gì ở trung tâm?",
        answers: [
          "Một hố đen siêu khối lượng",
          "Trái Đất",
          "Mặt Trăng",
          "Sao chổi Halley",
        ],
        correctAnswer: "Một hố đen siêu khối lượng",
        explanation:
          "Đáp án đúng: Hố đen M87* là mục tiêu của hình ảnh hố đen công bố năm 2019.",
      },

      /* ================= HUBBLE & VŨ TRỤ GIÃN NỞ ================= */

      {
        id: "science-b04-181",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Edwin Hubble nổi tiếng với bằng chứng quan sát cho thấy điều gì về nhiều thiên hà xa?",
        answers: [
          "Chúng nhìn chung đang rời xa chúng ta",
          "Tất cả đứng yên",
          "Tất cả quay quanh Trái Đất",
          "Không tồn tại thiên hà khác",
        ],
        correctAnswer: "Chúng nhìn chung đang rời xa chúng ta",
        explanation:
          "Đáp án đúng: Các quan sát khoảng cách và dịch chuyển đỏ góp phần thiết lập bức tranh vũ trụ đang giãn nở.",
      },

      {
        id: "science-b04-182",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Dịch chuyển đỏ của ánh sáng từ thiên hà xa thường cho biết điều gì?",
        answers: [
          "Bước sóng ánh sáng quan sát được bị kéo dài",
          "Thiên hà biến thành màu đỏ thật",
          "Thiên hà mất toàn bộ sao",
          "Ánh sáng dừng chuyển động",
        ],
        correctAnswer: "Bước sóng ánh sáng quan sát được bị kéo dài",
        explanation:
          "Đáp án đúng: Redshift là sự dịch chuyển phổ về phía bước sóng dài hơn.",
      },

      {
        id: "science-b04-183",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Định luật Hubble-Lemaître liên hệ vận tốc lùi xa của thiên hà với đại lượng nào?",
        answers: [
          "Khoảng cách của thiên hà",
          "Khối lượng Trái Đất",
          "Nhiệt độ Mặt Trời",
          "Kích thước Mặt Trăng",
        ],
        correctAnswer: "Khoảng cách của thiên hà",
        explanation:
          "Đáp án đúng: Ở quy mô lớn, thiên hà càng xa thường có vận tốc lùi xa do giãn nở vũ trụ càng lớn.",
      },

      {
        id: "science-b04-184",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Sự giãn nở của vũ trụ có nghĩa đơn giản nhất là gì?",
        answers: [
          "Khoảng cách giữa các cấu trúc không bị liên kết hấp dẫn ở quy mô lớn tăng theo thời gian",
          "Trái Đất đang phình to",
          "Mặt Trời đang bay khỏi Hệ Mặt Trời",
          "Mọi vật thể đều tự lớn lên",
        ],
        correctAnswer: "Khoảng cách giữa các cấu trúc không bị liên kết hấp dẫn ở quy mô lớn tăng theo thời gian",
        explanation:
          "Đáp án đúng: Không gian ở quy mô vũ trụ đang giãn nở.",
      },

      /* ================= BIG BANG ================= */

      {
        id: "science-b04-185",
        category: "science",
        topic: "space",
        difficulty: "easy",
        question: "Mô hình khoa học chính mô tả vũ trụ sơ khai nóng và đậm đặc được gọi là gì?",
        answers: ["Big Bang", "Big Star", "Solar Bang", "Super Earth"],
        correctAnswer: "Big Bang",
        explanation:
          "Đáp án đúng: Mô hình Big Bang.",
      },

      {
        id: "science-b04-186",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tuổi của vũ trụ được ước tính khoảng bao nhiêu?",
        answers: ["13,8 tỷ năm", "4,6 tỷ năm", "100 tỷ năm", "1 tỷ năm"],
        correctAnswer: "13,8 tỷ năm",
        explanation:
          "Đáp án đúng: Khoảng 13,8 tỷ năm.",
      },

      {
        id: "science-b04-187",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Big Bang nên được hiểu gần đúng là gì?",
        answers: [
          "Vũ trụ từng ở trạng thái rất nóng và đậm đặc rồi giãn nở",
          "Một quả bom nổ tại một vị trí trong không gian có sẵn",
          "Mặt Trời phát nổ",
          "Hai hành tinh va chạm",
        ],
        correctAnswer: "Vũ trụ từng ở trạng thái rất nóng và đậm đặc rồi giãn nở",
        explanation:
          "Đáp án đúng: Big Bang không đơn giản là một vụ nổ thông thường diễn ra tại một điểm trong không gian có sẵn.",
      },

      {
        id: "science-b04-188",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Bức xạ nền vi sóng vũ trụ thường được viết tắt là gì?",
        answers: ["CMB", "GPS", "ISS", "CME"],
        correctAnswer: "CMB",
        explanation:
          "Đáp án đúng: Cosmic Microwave Background.",
      },

      {
        id: "science-b04-189",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Bức xạ nền vi sóng vũ trụ được xem là gì?",
        answers: [
          "Bức xạ còn lại từ vũ trụ sơ khai",
          "Ánh sáng từ đèn trên Trái Đất",
          "Bức xạ chỉ từ Mặt Trời",
          "Sóng radio của điện thoại",
        ],
        correctAnswer: "Bức xạ còn lại từ vũ trụ sơ khai",
        explanation:
          "Đáp án đúng: CMB là một trong những bằng chứng quan trọng hỗ trợ mô hình Big Bang.",
      },

      {
        id: "science-b04-190",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Bức xạ nền vi sóng vũ trụ được Arno Penzias và Robert Wilson phát hiện vào năm nào?",
        answers: ["1965", "1865", "2005", "1945"],
        correctAnswer: "1965",
        explanation:
          "Đáp án đúng: Công trình công bố năm 1965 trở thành bằng chứng quan trọng cho mô hình vũ trụ nóng.",
      },

      /* ================= VẬT CHẤT TỐI ================= */

      {
        id: "science-b04-191",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vật chất tối được gọi là 'tối' chủ yếu vì sao?",
        answers: [
          "Nó không phát, hấp thụ hay phản xạ ánh sáng theo cách dễ quan sát trực tiếp",
          "Nó có màu đen",
          "Nó chỉ tồn tại ban đêm",
          "Nó nằm trong hố đen",
        ],
        correctAnswer: "Nó không phát, hấp thụ hay phản xạ ánh sáng theo cách dễ quan sát trực tiếp",
        explanation:
          "Đáp án đúng: Vật chất tối được suy ra chủ yếu thông qua tác động hấp dẫn.",
      },

      {
        id: "science-b04-192",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Một bằng chứng quan trọng cho vật chất tối đến từ việc quan sát gì?",
        answers: [
          "Chuyển động và hiệu ứng hấp dẫn trong thiên hà, cụm thiên hà",
          "Màu của đại dương",
          "Nhiệt độ cơ thể người",
          "Thủy triều trên Trái Đất duy nhất",
        ],
        correctAnswer: "Chuyển động và hiệu ứng hấp dẫn trong thiên hà, cụm thiên hà",
        explanation:
          "Đáp án đúng: Chuyển động của sao, thiên hà và thấu kính hấp dẫn cho thấy có nhiều khối lượng không nhìn thấy trực tiếp.",
      },

      {
        id: "science-b04-193",
        category: "science",
        topic: "space",
        difficulty: "hard",
        question: "Nhà thiên văn Vera Rubin nổi tiếng với các quan sát liên quan đến điều gì?",
        answers: [
          "Đường cong quay của thiên hà",
          "Bề mặt Sao Hỏa",
          "Mặt Trăng",
          "Sao chổi Halley",
        ],
        correctAnswer: "Đường cong quay của thiên hà",
        explanation:
          "Đáp án đúng: Các quan sát của Vera Rubin và cộng sự cung cấp bằng chứng mạnh cho sự tồn tại của vật chất tối trong thiên hà.",
      },

      {
        id: "science-b04-194",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vật chất thông thường mà con người, hành tinh và ngôi sao cấu tạo nên chiếm phần lớn vũ trụ không?",
        answers: ["Không", "Có", "Chiếm 100%", "Chiếm chính xác 90%"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Vật chất thông thường chỉ chiếm một phần nhỏ tổng thành phần năng lượng-vật chất của vũ trụ theo mô hình hiện đại.",
      },

      /* ================= NĂNG LƯỢNG TỐI ================= */

      {
        id: "science-b04-195",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Năng lượng tối được đưa ra để giải thích hiện tượng nào?",
        answers: [
          "Sự giãn nở tăng tốc của vũ trụ",
          "Ngày và đêm",
          "Thủy triều",
          "Núi lửa",
        ],
        correctAnswer: "Sự giãn nở tăng tốc của vũ trụ",
        explanation:
          "Đáp án đúng: Năng lượng tối là tên gọi cho thành phần chưa hiểu rõ liên quan đến sự giãn nở tăng tốc.",
      },

      {
        id: "science-b04-196",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Bằng chứng quan trọng về sự giãn nở tăng tốc của vũ trụ được công bố vào cuối thập niên nào?",
        answers: ["1990", "1960", "1930", "2010"],
        correctAnswer: "1990",
        explanation:
          "Đáp án đúng: Cuối thập niên 1990, các quan sát siêu tân tinh loại Ia cho thấy sự giãn nở đang tăng tốc.",
      },

      {
        id: "science-b04-197",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Theo mô hình vũ trụ học hiện đại, thành phần chiếm tỷ lệ lớn nhất trong tổng mật độ năng lượng của vũ trụ là gì?",
        answers: ["Năng lượng tối", "Các ngôi sao", "Các hành tinh", "Hố đen"],
        correctAnswer: "Năng lượng tối",
        explanation:
          "Đáp án đúng: Năng lượng tối được ước tính chiếm khoảng hai phần ba tổng mật độ năng lượng của vũ trụ.",
      },

      /* ================= QUY MÔ VŨ TRỤ ================= */

      {
        id: "science-b04-198",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Vũ trụ quan sát được có đường kính xấp xỉ bao nhiêu?",
        answers: [
          "Khoảng 93 tỷ năm ánh sáng",
          "13,8 tỷ năm ánh sáng",
          "100.000 năm ánh sáng",
          "2,5 triệu năm ánh sáng",
        ],
        correctAnswer: "Khoảng 93 tỷ năm ánh sáng",
        explanation:
          "Đáp án đúng: Đường kính vũ trụ quan sát được hiện vào khoảng 93 tỷ năm ánh sáng do không gian đã giãn nở trong thời gian ánh sáng truyền tới chúng ta.",
      },

      {
        id: "science-b04-199",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Tại sao bán kính vũ trụ quan sát được lớn hơn 13,8 tỷ năm ánh sáng dù tuổi vũ trụ khoảng 13,8 tỷ năm?",
        answers: [
          "Vì không gian đã giãn nở trong thời gian ánh sáng truyền tới chúng ta",
          "Vì ánh sáng nhanh hơn tốc độ ánh sáng",
          "Vì tuổi vũ trụ bị tính bằng kilomet",
          "Vì Trái Đất nằm ngoài vũ trụ",
        ],
        correctAnswer: "Vì không gian đã giãn nở trong thời gian ánh sáng truyền tới chúng ta",
        explanation:
          "Đáp án đúng: Khoảng cách hiện tại tới các vùng phát ánh sáng cổ xưa đã tăng lên do sự giãn nở của không gian.",
      },

      {
        id: "science-b04-200",
        category: "science",
        topic: "space",
        difficulty: "medium",
        question: "Thứ tự quy mô nào sau đây đúng từ nhỏ đến lớn?",
        answers: [
          "Trái Đất → Hệ Mặt Trời → Ngân Hà → Nhóm Địa Phương → Vũ trụ quan sát được",
          "Ngân Hà → Trái Đất → Hệ Mặt Trời → Vũ trụ",
          "Hệ Mặt Trời → Trái Đất → Ngân Hà → Mặt Trăng",
          "Vũ trụ → Ngân Hà → Hệ Mặt Trời → Trái Đất",
        ],
        correctAnswer: "Trái Đất → Hệ Mặt Trời → Ngân Hà → Nhóm Địa Phương → Vũ trụ quan sát được",
        explanation:
          "Đáp án đúng: Trái Đất nằm trong Hệ Mặt Trời; Hệ Mặt Trời nằm trong Ngân Hà; Ngân Hà thuộc Nhóm Địa Phương và tất cả đều nằm trong vũ trụ quan sát được.",
      },
    ];
  }


/* =====================================================
   BLOCK 5 - PHÁT MINH
   topic: "inventions"
   PHẦN 1: 001 → 100

   Nội dung:
   - Phát minh cổ đại
   - Bánh xe
   - Giấy
   - La bàn
   - Thuốc súng
   - Máy in
   - Đồng hồ
   - Kính thiên văn
   - Kính hiển vi
   - Động cơ hơi nước
   - Máy dệt
   - Pin
   - Điện
   - Điện báo
   - Điện thoại
   - Bóng đèn
   - Động cơ điện
   - Động cơ đốt trong
   - Radio
   - Nhiếp ảnh
   - Máy ghi âm
===================================================== */

/* ================= PHÁT MINH CỔ ĐẠI ================= */
export function generateScienceBlock5Questions(): QuizQuestion[] {
  return [
      {
        id: "science-b05-001",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Một trong những phát minh quan trọng nhất giúp con người vận chuyển hàng hóa thời cổ đại là gì?",
        answers: ["Bánh xe", "Điện thoại", "Radio", "Máy tính"],
        correctAnswer: "Bánh xe",
        explanation:
          "Đáp án đúng: Bánh xe. Nó tạo nền tảng cho nhiều phương tiện và máy móc sau này.",
      },

      {
        id: "science-b05-002",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Bánh xe xuất hiện vào khoảng thời gian nào?",
        answers: [
          "Khoảng thiên niên kỷ thứ 4 TCN",
          "Khoảng năm 1500",
          "Khoảng năm 1800",
          "Khoảng năm 1900",
        ],
        correctAnswer: "Khoảng thiên niên kỷ thứ 4 TCN",
        explanation:
          "Đáp án đúng: Những bằng chứng bánh xe sớm xuất hiện vào khoảng thiên niên kỷ thứ 4 trước Công nguyên.",
      },

      {
        id: "science-b05-003",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Những bánh xe đầu tiên được biết đến không nhất thiết được dùng cho phương tiện mà còn liên quan đến nghề nào?",
        answers: ["Làm gốm", "Lập trình", "Hàng không", "Điện tử"],
        correctAnswer: "Làm gốm",
        explanation:
          "Đáp án đúng: Bàn xoay của thợ gốm là một ứng dụng rất sớm của chuyển động quay.",
      },

      {
        id: "science-b05-004",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Phát minh bánh xe giúp giảm khó khăn chủ yếu trong công việc nào?",
        answers: [
          "Vận chuyển vật nặng",
          "Tạo ra điện",
          "Truyền tín hiệu radio",
          "Chụp ảnh",
        ],
        correctAnswer: "Vận chuyển vật nặng",
        explanation:
          "Đáp án đúng: Bánh xe giúp vận chuyển vật nặng hiệu quả hơn.",
      },

      {
        id: "science-b05-005",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Cơ cấu bánh xe và trục gồm hai bộ phận chính nào?",
        answers: [
          "Bánh xe và trục",
          "Piston và xi lanh",
          "Rotor và stator",
          "Pin và dây dẫn",
        ],
        correctAnswer: "Bánh xe và trục",
        explanation:
          "Đáp án đúng: Một bánh tròn quay quanh hoặc cùng với một trục.",
      },

      {
        id: "science-b05-006",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Công cụ cổ đại nào dùng một thanh cứng và điểm tựa để nâng vật nặng?",
        answers: ["Đòn bẩy", "Pin", "Máy phát điện", "Điện thoại"],
        correctAnswer: "Đòn bẩy",
        explanation:
          "Đáp án đúng: Đòn bẩy là một trong các máy cơ đơn giản.",
      },

      {
        id: "science-b05-007",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ròng rọc chủ yếu giúp con người làm gì?",
        answers: [
          "Thay đổi hướng lực hoặc hỗ trợ nâng vật",
          "Tạo ánh sáng",
          "Lưu dữ liệu",
          "Truyền sóng radio",
        ],
        correctAnswer: "Thay đổi hướng lực hoặc hỗ trợ nâng vật",
        explanation:
          "Đáp án đúng: Ròng rọc giúp nâng vật thuận tiện và trong hệ nhiều ròng rọc có thể tạo lợi về lực.",
      },

      {
        id: "science-b05-008",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Vít Archimedes được sử dụng chủ yếu để làm gì?",
        answers: [
          "Nâng nước",
          "Phát điện hạt nhân",
          "Đo thời gian",
          "Truyền âm thanh",
        ],
        correctAnswer: "Nâng nước",
        explanation:
          "Đáp án đúng: Vít Archimedes là thiết bị cổ dùng để nâng nước hoặc vật liệu.",
      },

      {
        id: "science-b05-009",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Archimedes sống vào khoảng thế kỷ nào?",
        answers: [
          "Thế kỷ III TCN",
          "Thế kỷ XV",
          "Thế kỷ XVIII",
          "Thế kỷ XX",
        ],
        correctAnswer: "Thế kỷ III TCN",
        explanation:
          "Đáp án đúng: Archimedes sống khoảng năm 287-212 TCN.",
      },

      {
        id: "science-b05-010",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Công cụ nào thời cổ đại được sử dụng để xác định thời gian dựa vào bóng của Mặt Trời?",
        answers: ["Đồng hồ Mặt Trời", "Đồng hồ nguyên tử", "Điện thoại", "La bàn"],
        correctAnswer: "Đồng hồ Mặt Trời",
        explanation:
          "Đáp án đúng: Đồng hồ Mặt Trời sử dụng vị trí bóng để xác định thời gian.",
      },

      /* ================= GIẤY ================= */

      {
        id: "science-b05-011",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Giấy được phát triển từ rất sớm tại nền văn minh nào?",
        answers: ["Trung Quốc", "Brazil", "Hoa Kỳ", "Australia"],
        correctAnswer: "Trung Quốc",
        explanation:
          "Đáp án đúng: Trung Quốc.",
      },

      {
        id: "science-b05-012",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Nhân vật Trung Quốc thường được gắn với việc cải tiến kỹ thuật làm giấy vào năm 105 là ai?",
        answers: ["Thái Luân", "Khổng Tử", "Tần Thủy Hoàng", "Trương Hành"],
        correctAnswer: "Thái Luân",
        explanation:
          "Đáp án đúng: Thái Luân thường được ghi nhận với việc cải tiến và chuẩn hóa kỹ thuật làm giấy thời Đông Hán.",
      },

      {
        id: "science-b05-013",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Thái Luân cải tiến kỹ thuật làm giấy vào khoảng thời kỳ nào?",
        answers: ["Đông Hán", "Nhà Minh", "Nhà Thanh", "Nhà Nguyên"],
        correctAnswer: "Đông Hán",
        explanation:
          "Đáp án đúng: Thời Đông Hán.",
      },

      {
        id: "science-b05-014",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Trước khi giấy phổ biến, người Trung Quốc từng viết trên vật liệu nào?",
        answers: [
          "Thẻ tre và lụa",
          "Nhựa plastic",
          "Silicon",
          "Nhôm",
        ],
        correctAnswer: "Thẻ tre và lụa",
        explanation:
          "Đáp án đúng: Thẻ tre, thẻ gỗ và lụa từng được sử dụng để ghi chép.",
      },

      {
        id: "science-b05-015",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Một lợi thế quan trọng của giấy so với nhiều vật liệu ghi chép cổ là gì?",
        answers: [
          "Nhẹ và tương đối dễ sản xuất",
          "Không bao giờ cháy",
          "Không thể bị rách",
          "Có thể tự phát sáng",
        ],
        correctAnswer: "Nhẹ và tương đối dễ sản xuất",
        explanation:
          "Đáp án đúng: Giấy nhẹ, dễ sử dụng và có thể sản xuất với quy mô lớn.",
      },

      /* ================= LA BÀN ================= */

      {
        id: "science-b05-016",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "La bàn hoạt động dựa chủ yếu vào hiện tượng nào?",
        answers: ["Từ tính", "Phóng xạ", "Nhiệt hạch", "Thủy triều"],
        correctAnswer: "Từ tính",
        explanation:
          "Đáp án đúng: Kim la bàn định hướng theo từ trường Trái Đất.",
      },

      {
        id: "science-b05-017",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "La bàn từ được phát triển từ sớm tại quốc gia nào?",
        answers: ["Trung Quốc", "Canada", "Hoa Kỳ", "Brazil"],
        correctAnswer: "Trung Quốc",
        explanation:
          "Đáp án đúng: Trung Quốc có lịch sử sử dụng vật liệu từ tính và la bàn từ rất sớm.",
      },

      {
        id: "science-b05-018",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Vật liệu từ tự nhiên được sử dụng trong các la bàn sơ khai là gì?",
        answers: ["Đá nam châm", "Thạch anh", "Kim cương", "Than đá"],
        correctAnswer: "Đá nam châm",
        explanation:
          "Đáp án đúng: Lodestone hay đá nam châm là magnetite có từ tính tự nhiên.",
      },

      {
        id: "science-b05-019",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "La bàn đặc biệt quan trọng đối với lĩnh vực nào?",
        answers: ["Hàng hải", "Nấu ăn", "Y học", "Nông nghiệp duy nhất"],
        correctAnswer: "Hàng hải",
        explanation:
          "Đáp án đúng: La bàn giúp thủy thủ xác định phương hướng khi đi biển.",
      },

      {
        id: "science-b05-020",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Kim la bàn thông thường có xu hướng nằm theo hướng nào?",
        answers: ["Bắc-Nam", "Đông-Tây", "Trên-Dưới", "Luôn hướng về Mặt Trời"],
        correctAnswer: "Bắc-Nam",
        explanation:
          "Đáp án đúng: Kim từ tự do có xu hướng định hướng gần theo trục Bắc-Nam từ.",
      },

      /* ================= THUỐC SÚNG ================= */

      {
        id: "science-b05-021",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Thuốc súng được phát minh đầu tiên tại đâu?",
        answers: ["Trung Quốc", "Anh", "Hoa Kỳ", "Nga"],
        correctAnswer: "Trung Quốc",
        explanation:
          "Đáp án đúng: Trung Quốc.",
      },

      {
        id: "science-b05-022",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Thuốc súng xuất hiện tại Trung Quốc khoảng thời kỳ nào?",
        answers: ["Khoảng thế kỷ IX", "Thế kỷ I TCN", "Thế kỷ XVIII", "Thế kỷ XX"],
        correctAnswer: "Khoảng thế kỷ IX",
        explanation:
          "Đáp án đúng: Công thức thuốc súng xuất hiện trong thời kỳ nhà Đường, khoảng thế kỷ IX.",
      },

      {
        id: "science-b05-023",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Thuốc súng đen truyền thống gồm ba thành phần chính nào?",
        answers: [
          "Kali nitrat, than và lưu huỳnh",
          "Sắt, đồng và vàng",
          "Oxy, hydro và helium",
          "Dầu, nước và muối",
        ],
        correctAnswer: "Kali nitrat, than và lưu huỳnh",
        explanation:
          "Đáp án đúng: Thuốc súng đen truyền thống gồm chất oxy hóa kali nitrat cùng than và lưu huỳnh.",
      },

      {
        id: "science-b05-024",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Một ứng dụng hòa bình phổ biến có nguồn gốc từ thuốc súng là gì?",
        answers: ["Pháo hoa", "Máy tính", "Tủ lạnh", "Điện thoại"],
        correctAnswer: "Pháo hoa",
        explanation:
          "Đáp án đúng: Pháo hoa phát triển từ các kỹ thuật sử dụng thuốc súng.",
      },

      {
        id: "science-b05-025",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Tên lửa sơ khai sử dụng thuốc súng được phát triển từ sớm tại đâu?",
        answers: ["Trung Quốc", "Nam Cực", "Australia", "Canada"],
        correctAnswer: "Trung Quốc",
        explanation:
          "Đáp án đúng: Các loại hỏa tiễn sử dụng thuốc súng xuất hiện tại Trung Quốc.",
      },

      /* ================= MÁY IN ================= */

      {
        id: "science-b05-026",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ai nổi tiếng với việc phát triển máy in chữ rời cơ khí ở châu Âu?",
        answers: [
          "Johannes Gutenberg",
          "Isaac Newton",
          "James Watt",
          "Thomas Edison",
        ],
        correctAnswer: "Johannes Gutenberg",
        explanation:
          "Đáp án đúng: Johannes Gutenberg.",
      },

      {
        id: "science-b05-027",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Máy in của Gutenberg được phát triển vào khoảng thế kỷ nào?",
        answers: ["Thế kỷ XV", "Thế kỷ V", "Thế kỷ XVIII", "Thế kỷ XX"],
        correctAnswer: "Thế kỷ XV",
        explanation:
          "Đáp án đúng: Gutenberg phát triển hệ thống in chữ rời cơ khí ở châu Âu vào giữa thế kỷ XV.",
      },

      {
        id: "science-b05-028",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Khoảng năm nào thường được nhắc tới đối với sự phát triển máy in của Gutenberg?",
        answers: ["Khoảng 1450", "Khoảng 1050", "Khoảng 1750", "Khoảng 1950"],
        correctAnswer: "Khoảng 1450",
        explanation:
          "Đáp án đúng: Khoảng những năm 1450.",
      },

      {
        id: "science-b05-029",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Máy in đã làm giảm mạnh chi phí của hoạt động nào?",
        answers: ["Sao chép sách", "Bay vào vũ trụ", "Sản xuất điện", "Luyện thép"],
        correctAnswer: "Sao chép sách",
        explanation:
          "Đáp án đúng: In cơ khí cho phép sản xuất nhiều bản sách nhanh hơn việc chép tay.",
      },

      {
        id: "science-b05-030",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Một trong những tác phẩm nổi tiếng nhất được in bằng hệ thống của Gutenberg là gì?",
        answers: ["Kinh Thánh Gutenberg", "Principia", "Nguồn gốc các loài", "Iliad bản gốc"],
        correctAnswer: "Kinh Thánh Gutenberg",
        explanation:
          "Đáp án đúng: Gutenberg Bible là một trong những sách nổi tiếng nhất của thời kỳ đầu in chữ rời ở châu Âu.",
      },

      {
        id: "science-b05-031",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Trước Gutenberg, kỹ thuật in đã tồn tại từ lâu tại khu vực nào?",
        answers: ["Đông Á", "Nam Cực", "Bắc Cực", "Châu Mỹ hiện đại duy nhất"],
        correctAnswer: "Đông Á",
        explanation:
          "Đáp án đúng: Trung Quốc và các khu vực Đông Á đã sử dụng kỹ thuật in khắc gỗ từ nhiều thế kỷ trước.",
      },

      {
        id: "science-b05-032",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ai thường được ghi nhận phát minh kỹ thuật chữ rời bằng đất nung tại Trung Quốc?",
        answers: ["Tất Thăng", "Thái Luân", "Trương Hành", "Trịnh Hòa"],
        correctAnswer: "Tất Thăng",
        explanation:
          "Đáp án đúng: Bi Sheng, tiếng Việt thường gọi Tất Thăng, phát triển chữ rời vào thế kỷ XI.",
      },

      /* ================= ĐỒNG HỒ ================= */

      {
        id: "science-b05-033",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Đồng hồ cơ được tạo ra để đo đại lượng nào?",
        answers: ["Thời gian", "Khối lượng", "Nhiệt độ", "Điện áp"],
        correctAnswer: "Thời gian",
        explanation:
          "Đáp án đúng: Thời gian.",
      },

      {
        id: "science-b05-034",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Đồng hồ cơ bắt đầu phát triển mạnh ở châu Âu vào khoảng thời kỳ nào?",
        answers: ["Cuối thế kỷ XIII", "Thế kỷ I", "Thế kỷ XVIII TCN", "Thế kỷ XX"],
        correctAnswer: "Cuối thế kỷ XIII",
        explanation:
          "Đáp án đúng: Những đồng hồ cơ lớn xuất hiện ở châu Âu vào khoảng cuối thế kỷ XIII.",
      },

      {
        id: "science-b05-035",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ai chế tạo đồng hồ quả lắc thực dụng đầu tiên vào năm 1656?",
        answers: ["Christiaan Huygens", "Galileo Galilei", "Isaac Newton", "James Watt"],
        correctAnswer: "Christiaan Huygens",
        explanation:
          "Đáp án đúng: Christiaan Huygens.",
      },

      {
        id: "science-b05-036",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Đồng hồ quả lắc của Huygens được chế tạo vào năm nào?",
        answers: ["1656", "1456", "1756", "1856"],
        correctAnswer: "1656",
        explanation:
          "Đáp án đúng: 1656.",
      },

      {
        id: "science-b05-037",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Loại đồng hồ nào hiện có thể đạt độ chính xác cực cao bằng cách sử dụng tần số chuyển mức của nguyên tử?",
        answers: ["Đồng hồ nguyên tử", "Đồng hồ Mặt Trời", "Đồng hồ cát", "Đồng hồ nước"],
        correctAnswer: "Đồng hồ nguyên tử",
        explanation:
          "Đáp án đúng: Đồng hồ nguyên tử.",
      },

      /* ================= KÍNH THIÊN VĂN ================= */

      {
        id: "science-b05-038",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Kính thiên văn quang học đầu tiên xuất hiện tại châu Âu vào khoảng năm nào?",
        answers: ["1608", "1508", "1708", "1808"],
        correctAnswer: "1608",
        explanation:
          "Đáp án đúng: Bằng sáng chế kính thiên văn nổi tiếng đầu tiên được nộp tại Hà Lan năm 1608.",
      },

      {
        id: "science-b05-039",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ai thường được gắn với kính thiên văn đầu tiên được xin bằng sáng chế năm 1608?",
        answers: ["Hans Lippershey", "Galileo Galilei", "Isaac Newton", "Edwin Hubble"],
        correctAnswer: "Hans Lippershey",
        explanation:
          "Đáp án đúng: Hans Lippershey là một thợ chế tạo kính ở Hà Lan.",
      },

      {
        id: "science-b05-040",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Nhà khoa học nào nổi tiếng vì cải tiến kính thiên văn và sử dụng nó quan sát bầu trời từ năm 1609?",
        answers: ["Galileo Galilei", "Charles Darwin", "Louis Pasteur", "Michael Faraday"],
        correctAnswer: "Galileo Galilei",
        explanation:
          "Đáp án đúng: Galileo Galilei.",
      },

      {
        id: "science-b05-041",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Galileo quan sát bốn vệ tinh lớn của hành tinh nào?",
        answers: ["Sao Mộc", "Sao Thổ", "Sao Hỏa", "Sao Kim"],
        correctAnswer: "Sao Mộc",
        explanation:
          "Đáp án đúng: Sao Mộc.",
      },

      {
        id: "science-b05-042",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Isaac Newton chế tạo loại kính thiên văn nổi tiếng nào?",
        answers: ["Kính thiên văn phản xạ", "Kính hiển vi điện tử", "Kính áp tròng", "Kính laser"],
        correctAnswer: "Kính thiên văn phản xạ",
        explanation:
          "Đáp án đúng: Newton chế tạo một kính thiên văn phản xạ thực dụng vào thế kỷ XVII.",
      },

      {
        id: "science-b05-043",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Kính thiên văn phản xạ sử dụng bộ phận nào để thu và hội tụ ánh sáng?",
        answers: ["Gương", "Pin", "Nam châm", "Microphone"],
        correctAnswer: "Gương",
        explanation:
          "Đáp án đúng: Gương.",
      },

      {
        id: "science-b05-044",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Kính thiên văn khúc xạ chủ yếu sử dụng gì?",
        answers: ["Thấu kính", "Gương chính", "Anten radio", "Nam châm điện"],
        correctAnswer: "Thấu kính",
        explanation:
          "Đáp án đúng: Kính khúc xạ sử dụng thấu kính để hội tụ ánh sáng.",
      },

      /* ================= KÍNH HIỂN VI ================= */

      {
        id: "science-b05-045",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Kính hiển vi được sử dụng để làm gì?",
        answers: [
          "Quan sát các vật thể rất nhỏ",
          "Quan sát thiên hà xa",
          "Đo tốc độ ô tô",
          "Truyền sóng radio",
        ],
        correctAnswer: "Quan sát các vật thể rất nhỏ",
        explanation:
          "Đáp án đúng: Kính hiển vi phóng đại các vật thể quá nhỏ để mắt thường quan sát rõ.",
      },

      {
        id: "science-b05-046",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Những kính hiển vi ghép đầu tiên xuất hiện vào khoảng cuối thế kỷ nào?",
        answers: ["Thế kỷ XVI", "Thế kỷ XII", "Thế kỷ XIX", "Thế kỷ XX"],
        correctAnswer: "Thế kỷ XVI",
        explanation:
          "Đáp án đúng: Các kính hiển vi ghép sơ khai thường được xác định vào cuối thế kỷ XVI.",
      },

      {
        id: "science-b05-047",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ai nổi tiếng với việc sử dụng kính hiển vi để quan sát vi sinh vật vào thế kỷ XVII?",
        answers: [
          "Antonie van Leeuwenhoek",
          "Albert Einstein",
          "James Watt",
          "Nikola Tesla",
        ],
        correctAnswer: "Antonie van Leeuwenhoek",
        explanation:
          "Đáp án đúng: Antonie van Leeuwenhoek.",
      },

      {
        id: "science-b05-048",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Robert Hooke sử dụng từ 'cell' sau khi quan sát vật liệu nào?",
        answers: ["Lát nút bần", "Sắt", "Nước biển", "Vàng"],
        correctAnswer: "Lát nút bần",
        explanation:
          "Đáp án đúng: Hooke quan sát các khoang nhỏ trong lát nút bần.",
      },

      {
        id: "science-b05-049",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Robert Hooke xuất bản Micrographia vào năm nào?",
        answers: ["1665", "1565", "1765", "1865"],
        correctAnswer: "1665",
        explanation:
          "Đáp án đúng: 1665.",
      },

      /* ================= ĐỘNG CƠ HƠI NƯỚC ================= */

      {
        id: "science-b05-050",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Động cơ hơi nước biến năng lượng nhiệt thành dạng năng lượng chủ yếu nào?",
        answers: ["Cơ năng", "Ánh sáng", "Hóa năng", "Năng lượng hạt nhân"],
        correctAnswer: "Cơ năng",
        explanation:
          "Đáp án đúng: Hơi nước tạo áp lực để sinh công cơ học.",
      },

      {
        id: "science-b05-051",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Thomas Newcomen nổi tiếng với loại máy nào?",
        answers: ["Động cơ hơi nước khí quyển", "Máy tính", "Điện thoại", "Radio"],
        correctAnswer: "Động cơ hơi nước khí quyển",
        explanation:
          "Đáp án đúng: Newcomen phát triển động cơ hơi nước khí quyển thực dụng.",
      },

      {
        id: "science-b05-052",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Động cơ hơi nước Newcomen được đưa vào sử dụng thực tế khoảng năm nào?",
        answers: ["1712", "1612", "1812", "1912"],
        correctAnswer: "1712",
        explanation:
          "Đáp án đúng: Khoảng năm 1712.",
      },

      {
        id: "science-b05-053",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ai nổi tiếng với những cải tiến lớn đối với động cơ hơi nước trong thế kỷ XVIII?",
        answers: ["James Watt", "Thomas Edison", "Alexander Bell", "Guglielmo Marconi"],
        correctAnswer: "James Watt",
        explanation:
          "Đáp án đúng: James Watt.",
      },

      {
        id: "science-b05-054",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Cải tiến nổi tiếng của James Watt giúp động cơ hơi nước tiết kiệm nhiên liệu hơn là gì?",
        answers: [
          "Bộ ngưng tụ riêng",
          "Anten radio",
          "Pin lithium",
          "Bugi",
        ],
        correctAnswer: "Bộ ngưng tụ riêng",
        explanation:
          "Đáp án đúng: Bộ ngưng tụ tách biệt giúp giảm thất thoát nhiệt.",
      },

      {
        id: "science-b05-055",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Động cơ hơi nước đóng vai trò quan trọng trong cuộc cách mạng nào?",
        answers: [
          "Cách mạng Công nghiệp",
          "Cách mạng kỹ thuật số",
          "Cách mạng Internet",
          "Cách mạng không gian",
        ],
        correctAnswer: "Cách mạng Công nghiệp",
        explanation:
          "Đáp án đúng: Động cơ hơi nước là công nghệ quan trọng của Cách mạng Công nghiệp.",
      },

      {
        id: "science-b05-056",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Động cơ hơi nước từng được sử dụng rộng rãi trên loại phương tiện nào?",
        answers: ["Đầu máy xe lửa", "Điện thoại", "Máy bay phản lực", "Vệ tinh"],
        correctAnswer: "Đầu máy xe lửa",
        explanation:
          "Đáp án đúng: Đầu máy hơi nước đã thay đổi mạnh giao thông đường sắt.",
      },

      /* ================= CÔNG NGHIỆP DỆT ================= */

      {
        id: "science-b05-057",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Spinning Jenny là máy được sử dụng trong ngành nào?",
        answers: ["Dệt may", "Hàng không", "Điện tử", "Vũ trụ"],
        correctAnswer: "Dệt may",
        explanation:
          "Đáp án đúng: Spinning Jenny là máy kéo sợi.",
      },

      {
        id: "science-b05-058",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ai phát triển Spinning Jenny?",
        answers: ["James Hargreaves", "James Watt", "Eli Whitney", "Michael Faraday"],
        correctAnswer: "James Hargreaves",
        explanation:
          "Đáp án đúng: James Hargreaves.",
      },

      {
        id: "science-b05-059",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Spinning Jenny được phát triển vào khoảng thập niên nào?",
        answers: ["1760", "1560", "1860", "1960"],
        correctAnswer: "1760",
        explanation:
          "Đáp án đúng: Spinning Jenny được phát triển vào thập niên 1760.",
      },

      {
        id: "science-b05-060",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Power loom là loại máy nào?",
        answers: ["Máy dệt cơ giới", "Máy phát điện", "Máy in", "Máy bay"],
        correctAnswer: "Máy dệt cơ giới",
        explanation:
          "Đáp án đúng: Power loom cơ giới hóa quá trình dệt.",
      },

      {
        id: "science-b05-061",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ai gắn liền với việc phát minh power loom?",
        answers: ["Edmund Cartwright", "Alexander Bell", "Nikola Tesla", "Henry Ford"],
        correctAnswer: "Edmund Cartwright",
        explanation:
          "Đáp án đúng: Edmund Cartwright.",
      },

      /* ================= PIN ================= */

      {
        id: "science-b05-062",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ai phát minh pin điện đầu tiên có khả năng cung cấp dòng điện liên tục?",
        answers: ["Alessandro Volta", "Thomas Edison", "Isaac Newton", "James Watt"],
        correctAnswer: "Alessandro Volta",
        explanation:
          "Đáp án đúng: Alessandro Volta.",
      },

      {
        id: "science-b05-063",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Pin Volta được giới thiệu vào khoảng năm nào?",
        answers: ["1800", "1700", "1900", "1600"],
        correctAnswer: "1800",
        explanation:
          "Đáp án đúng: Năm 1800.",
      },

      {
        id: "science-b05-064",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Thiết bị pin đầu tiên của Volta thường được gọi là gì?",
        answers: ["Voltaic pile", "Steam pile", "Electric wheel", "Tesla coil"],
        correctAnswer: "Voltaic pile",
        explanation:
          "Đáp án đúng: Voltaic pile.",
      },

      {
        id: "science-b05-065",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Đơn vị điện áp volt được đặt theo tên ai?",
        answers: ["Alessandro Volta", "James Watt", "André-Marie Ampère", "Georg Ohm"],
        correctAnswer: "Alessandro Volta",
        explanation:
          "Đáp án đúng: Alessandro Volta.",
      },

      {
        id: "science-b05-066",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Pin biến đổi chủ yếu dạng năng lượng nào thành điện năng?",
        answers: ["Hóa năng", "Cơ năng", "Năng lượng gió", "Âm năng"],
        correctAnswer: "Hóa năng",
        explanation:
          "Đáp án đúng: Các phản ứng điện hóa tạo ra điện năng.",
      },

      /* ================= ĐIỆN & ĐIỆN TỪ ================= */

      {
        id: "science-b05-067",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Michael Faraday nổi tiếng với khám phá nào có vai trò nền tảng cho máy phát điện?",
        answers: [
          "Cảm ứng điện từ",
          "Phóng xạ",
          "Thuyết tương đối",
          "DNA",
        ],
        correctAnswer: "Cảm ứng điện từ",
        explanation:
          "Đáp án đúng: Cảm ứng điện từ.",
      },

      {
        id: "science-b05-068",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Faraday phát hiện cảm ứng điện từ vào năm nào?",
        answers: ["1831", "1731", "1931", "1801"],
        correctAnswer: "1831",
        explanation:
          "Đáp án đúng: 1831.",
      },

      {
        id: "science-b05-069",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Máy phát điện biến cơ năng thành gì?",
        answers: ["Điện năng", "Hóa năng", "Năng lượng hạt nhân", "Khối lượng"],
        correctAnswer: "Điện năng",
        explanation:
          "Đáp án đúng: Máy phát điện chuyển cơ năng thành điện năng.",
      },

      {
        id: "science-b05-070",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Động cơ điện thực hiện quá trình chuyển đổi chủ yếu nào?",
        answers: [
          "Điện năng thành cơ năng",
          "Cơ năng thành điện năng",
          "Nhiệt năng thành khối lượng",
          "Ánh sáng thành âm thanh duy nhất",
        ],
        correctAnswer: "Điện năng thành cơ năng",
        explanation:
          "Đáp án đúng: Động cơ điện sử dụng điện để tạo chuyển động cơ học.",
      },

      /* ================= ĐIỆN BÁO ================= */

      {
        id: "science-b05-071",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Điện báo cho phép con người làm gì?",
        answers: [
          "Truyền thông tin nhanh qua khoảng cách xa bằng tín hiệu điện",
          "Bay vào không gian",
          "Chụp ảnh X-quang",
          "Tạo năng lượng hạt nhân",
        ],
        correctAnswer: "Truyền thông tin nhanh qua khoảng cách xa bằng tín hiệu điện",
        explanation:
          "Đáp án đúng: Điện báo cách mạng hóa liên lạc đường dài.",
      },

      {
        id: "science-b05-072",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ai nổi tiếng với hệ thống điện báo và mã Morse?",
        answers: ["Samuel Morse", "James Watt", "Karl Benz", "Louis Pasteur"],
        correctAnswer: "Samuel Morse",
        explanation:
          "Đáp án đúng: Samuel Morse.",
      },

      {
        id: "science-b05-073",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Mã Morse biểu diễn ký tự chủ yếu bằng gì?",
        answers: [
          "Các tín hiệu ngắn và dài",
          "Màu sắc",
          "Hình ảnh 3D",
          "Nhiệt độ",
        ],
        correctAnswer: "Các tín hiệu ngắn và dài",
        explanation:
          "Đáp án đúng: Các tổ hợp tín hiệu ngắn và dài thường được biểu diễn bằng chấm và gạch.",
      },

      {
        id: "science-b05-074",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Thông điệp điện báo nổi tiếng 'What hath God wrought' được gửi vào năm nào?",
        answers: ["1844", "1744", "1944", "1800"],
        correctAnswer: "1844",
        explanation:
          "Đáp án đúng: Năm 1844.",
      },

      {
        id: "science-b05-075",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Tuyến điện báo năm 1844 của Morse kết nối Washington với thành phố nào?",
        answers: ["Baltimore", "Boston", "Chicago", "Los Angeles"],
        correctAnswer: "Baltimore",
        explanation:
          "Đáp án đúng: Washington và Baltimore.",
      },

      /* ================= ĐIỆN THOẠI ================= */

      {
        id: "science-b05-076",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ai nổi tiếng với bằng sáng chế điện thoại năm 1876?",
        answers: [
          "Alexander Graham Bell",
          "Thomas Edison",
          "Nikola Tesla",
          "James Watt",
        ],
        correctAnswer: "Alexander Graham Bell",
        explanation:
          "Đáp án đúng: Alexander Graham Bell nhận bằng sáng chế điện thoại nổi tiếng năm 1876.",
      },

      {
        id: "science-b05-077",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Bằng sáng chế điện thoại nổi tiếng của Alexander Graham Bell được cấp năm nào?",
        answers: ["1876", "1776", "1976", "1850"],
        correctAnswer: "1876",
        explanation:
          "Đáp án đúng: 1876.",
      },

      {
        id: "science-b05-078",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Điện thoại ban đầu chuyển giọng nói thành dạng tín hiệu nào để truyền qua dây?",
        answers: ["Tín hiệu điện", "Tín hiệu ánh sáng duy nhất", "Tín hiệu hấp dẫn", "Tia X"],
        correctAnswer: "Tín hiệu điện",
        explanation:
          "Đáp án đúng: Dao động âm thanh được chuyển thành tín hiệu điện biến thiên.",
      },

      {
        id: "science-b05-079",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Câu nói nổi tiếng trong một thí nghiệm điện thoại của Bell gọi người trợ lý nào?",
        answers: ["Thomas Watson", "Samuel Morse", "Thomas Edison", "James Watt"],
        correctAnswer: "Thomas Watson",
        explanation:
          "Đáp án đúng: Thomas A. Watson là trợ lý của Bell.",
      },

      {
        id: "science-b05-080",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Điện thoại đã cải thiện lớn nhất điều gì so với thư truyền thống?",
        answers: [
          "Cho phép giao tiếp bằng giọng nói gần như tức thời từ xa",
          "Tăng tốc độ tàu hỏa",
          "Tạo điện",
          "Sản xuất thép",
        ],
        correctAnswer: "Cho phép giao tiếp bằng giọng nói gần như tức thời từ xa",
        explanation:
          "Đáp án đúng: Điện thoại cho phép hai người ở xa giao tiếp trực tiếp bằng giọng nói.",
      },

      /* ================= BÓNG ĐÈN ================= */

      {
        id: "science-b05-081",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Thomas Edison nổi tiếng với việc phát triển thương mại thành công loại thiết bị chiếu sáng nào?",
        answers: ["Đèn sợi đốt", "Đèn laser", "Đèn neon đầu tiên", "Đèn LED xanh"],
        correctAnswer: "Đèn sợi đốt",
        explanation:
          "Đáp án đúng: Edison và đội ngũ của ông phát triển hệ thống đèn sợi đốt thực dụng và thương mại.",
      },

      {
        id: "science-b05-082",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Đèn sợi đốt thực dụng nổi tiếng của Edison được trình diễn vào khoảng năm nào?",
        answers: ["1879", "1779", "1979", "1859"],
        correctAnswer: "1879",
        explanation:
          "Đáp án đúng: Năm 1879.",
      },

      {
        id: "science-b05-083",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Thomas Edison có phải là người đầu tiên duy nhất nghĩ ra ý tưởng đèn điện không?",
        answers: ["Không", "Có", "Không ai biết điện trước Edison", "Edison phát minh ra Mặt Trời"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Nhiều nhà phát minh đã phát triển đèn điện trước và cùng thời Edison; đóng góp lớn của Edison là hệ thống đèn sợi đốt thực dụng và thương mại.",
      },

      {
        id: "science-b05-084",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Trong bóng đèn sợi đốt, ánh sáng được tạo ra chủ yếu bằng cách nào?",
        answers: [
          "Dòng điện làm dây tóc nóng đến mức phát sáng",
          "Phản ứng hạt nhân",
          "Đốt xăng",
          "Dùng sóng radio",
        ],
        correctAnswer: "Dòng điện làm dây tóc nóng đến mức phát sáng",
        explanation:
          "Đáp án đúng: Hiện tượng phát sáng do nhiệt của dây tóc.",
      },

      {
        id: "science-b05-085",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Vật liệu nào về sau được sử dụng phổ biến làm dây tóc bóng đèn sợi đốt?",
        answers: ["Vonfram", "Gỗ", "Nhôm lá", "Thủy tinh"],
        correctAnswer: "Vonfram",
        explanation:
          "Đáp án đúng: Vonfram có nhiệt độ nóng chảy rất cao.",
      },

      /* ================= ĐỘNG CƠ ĐỐT TRONG ================= */

      {
        id: "science-b05-086",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Động cơ đốt trong đốt nhiên liệu chủ yếu ở đâu?",
        answers: [
          "Bên trong động cơ",
          "Bên ngoài hoàn toàn động cơ",
          "Trong bình xăng",
          "Trong bánh xe",
        ],
        correctAnswer: "Bên trong động cơ",
        explanation:
          "Đáp án đúng: Quá trình cháy xảy ra trong buồng đốt của động cơ.",
      },

      {
        id: "science-b05-087",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Nikolaus Otto nổi tiếng với loại chu trình động cơ nào?",
        answers: ["Chu trình Otto", "Chu trình Diesel", "Chu trình Rankine", "Chu trình Carnot duy nhất"],
        correctAnswer: "Chu trình Otto",
        explanation:
          "Đáp án đúng: Chu trình Otto gắn với động cơ đánh lửa cưỡng bức bốn kỳ.",
      },

      {
        id: "science-b05-088",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Động cơ bốn kỳ thực dụng của Otto được phát triển vào năm nào?",
        answers: ["1876", "1776", "1976", "1856"],
        correctAnswer: "1876",
        explanation:
          "Đáp án đúng: Năm 1876.",
      },

      {
        id: "science-b05-089",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Động cơ Diesel được đặt theo tên nhà phát minh nào?",
        answers: ["Rudolf Diesel", "Karl Benz", "Henry Ford", "James Watt"],
        correctAnswer: "Rudolf Diesel",
        explanation:
          "Đáp án đúng: Rudolf Diesel.",
      },

      {
        id: "science-b05-090",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Điểm khác biệt quan trọng của động cơ diesel so với động cơ xăng truyền thống là gì?",
        answers: [
          "Dùng nhiệt do nén cao để tự cháy nhiên liệu",
          "Không cần nhiên liệu",
          "Chỉ chạy bằng hơi nước",
          "Không có piston",
        ],
        correctAnswer: "Dùng nhiệt do nén cao để tự cháy nhiên liệu",
        explanation:
          "Đáp án đúng: Động cơ diesel sử dụng đánh lửa do nén thay vì bugi đánh lửa như động cơ xăng thông thường.",
      },

      /* ================= NHIẾP ẢNH ================= */

      {
        id: "science-b05-091",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Máy ảnh được tạo ra để ghi lại chủ yếu loại thông tin nào?",
        answers: ["Hình ảnh", "Mùi", "Khối lượng", "Lực hấp dẫn"],
        correctAnswer: "Hình ảnh",
        explanation:
          "Đáp án đúng: Máy ảnh ghi lại hình ảnh thông qua ánh sáng.",
      },

      {
        id: "science-b05-092",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ai tạo ra bức ảnh chụp bằng máy ảnh còn tồn tại lâu đời nhất được biết đến?",
        answers: [
          "Nicéphore Niépce",
          "Thomas Edison",
          "Alexander Bell",
          "Nikola Tesla",
        ],
        correctAnswer: "Nicéphore Niépce",
        explanation:
          "Đáp án đúng: Nicéphore Niépce.",
      },

      {
        id: "science-b05-093",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Bức ảnh lâu đời nổi tiếng của Niépce được tạo ra vào khoảng năm nào?",
        answers: ["1826 hoặc 1827", "1726", "1926", "1626"],
        correctAnswer: "1826 hoặc 1827",
        explanation:
          "Đáp án đúng: Bức View from the Window at Le Gras thường được xác định vào khoảng 1826 hoặc 1827.",
      },

      {
        id: "science-b05-094",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Louis Daguerre nổi tiếng với quy trình nhiếp ảnh nào?",
        answers: ["Daguerreotype", "X-ray", "Telegraph", "Phonograph"],
        correctAnswer: "Daguerreotype",
        explanation:
          "Đáp án đúng: Daguerreotype.",
      },

      {
        id: "science-b05-095",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Quy trình daguerreotype được công bố rộng rãi vào năm nào?",
        answers: ["1839", "1739", "1939", "1809"],
        correctAnswer: "1839",
        explanation:
          "Đáp án đúng: Năm 1839.",
      },

      /* ================= MÁY GHI ÂM ================= */

      {
        id: "science-b05-096",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Phonograph là thiết bị dùng để làm gì?",
        answers: [
          "Ghi và phát lại âm thanh",
          "Phát điện",
          "Chụp X-quang",
          "Đo nhiệt độ",
        ],
        correctAnswer: "Ghi và phát lại âm thanh",
        explanation:
          "Đáp án đúng: Phonograph có khả năng ghi và tái tạo âm thanh.",
      },

      {
        id: "science-b05-097",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ai phát minh phonograph nổi tiếng năm 1877?",
        answers: ["Thomas Edison", "Alexander Bell", "Samuel Morse", "James Watt"],
        correctAnswer: "Thomas Edison",
        explanation:
          "Đáp án đúng: Thomas Edison.",
      },

      {
        id: "science-b05-098",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Phonograph của Edison được phát minh vào năm nào?",
        answers: ["1877", "1777", "1977", "1857"],
        correctAnswer: "1877",
        explanation:
          "Đáp án đúng: 1877.",
      },

      /* ================= RADIO ================= */

      {
        id: "science-b05-099",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Radio truyền thông tin qua không gian chủ yếu bằng gì?",
        answers: ["Sóng điện từ", "Sóng nước", "Dòng nước", "Trọng lực"],
        correctAnswer: "Sóng điện từ",
        explanation:
          "Đáp án đúng: Radio sử dụng sóng điện từ.",
      },

      {
        id: "science-b05-100",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ai nổi tiếng với việc phát triển hệ thống điện báo không dây và truyền thông radio cuối thế kỷ XIX?",
        answers: [
          "Guglielmo Marconi",
          "James Watt",
          "Karl Benz",
          "Charles Darwin",
        ],
        correctAnswer: "Guglielmo Marconi",
        explanation:
          "Đáp án đúng: Guglielmo Marconi có vai trò quan trọng trong việc phát triển và thương mại hóa liên lạc vô tuyến.",
      },
      /* =====================================================
        BLOCK 5 - PHÁT MINH
        topic: "inventions"
        PHẦN 2: 101 → 200
      ===================================================== */

      /* ================= RADIO & ĐIỆN TỪ ================= */

      {
        id: "science-b05-101",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "James Clerk Maxwell nổi tiếng với thành tựu nào liên quan đến sóng radio?",
        answers: [
          "Xây dựng lý thuyết điện từ dự đoán sự tồn tại của sóng điện từ",
          "Phát minh động cơ diesel",
          "Phát minh điện thoại",
          "Phát minh máy in",
        ],
        correctAnswer: "Xây dựng lý thuyết điện từ dự đoán sự tồn tại của sóng điện từ",
        explanation:
          "Đáp án đúng: Maxwell thống nhất điện và từ trong hệ phương trình điện từ, từ đó dự đoán sóng điện từ.",
      },

      {
        id: "science-b05-102",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Heinrich Hertz nổi tiếng với việc chứng minh thực nghiệm điều gì?",
        answers: [
          "Sự tồn tại của sóng điện từ",
          "Sự tồn tại của DNA",
          "Phản ứng hạt nhân",
          "Thuyết tiến hóa",
        ],
        correctAnswer: "Sự tồn tại của sóng điện từ",
        explanation:
          "Đáp án đúng: Hertz tạo và phát hiện sóng điện từ trong phòng thí nghiệm vào cuối thế kỷ XIX.",
      },

      {
        id: "science-b05-103",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Đơn vị hertz được đặt theo tên của nhà khoa học nào?",
        answers: ["Heinrich Hertz", "James Watt", "Alessandro Volta", "Georg Ohm"],
        correctAnswer: "Heinrich Hertz",
        explanation:
          "Đáp án đúng: Heinrich Hertz.",
      },

      {
        id: "science-b05-104",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Marconi thực hiện truyền tín hiệu vô tuyến xuyên Đại Tây Dương nổi tiếng vào năm nào?",
        answers: ["1901", "1881", "1921", "1951"],
        correctAnswer: "1901",
        explanation:
          "Đáp án đúng: Năm 1901, Marconi nhận được tín hiệu vô tuyến xuyên Đại Tây Dương.",
      },

      {
        id: "science-b05-105",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ưu điểm lớn của radio so với điện báo có dây là gì?",
        answers: [
          "Không cần dây nối trực tiếp giữa nơi phát và nơi nhận",
          "Không cần điện",
          "Không cần anten",
          "Không sử dụng sóng điện từ",
        ],
        correctAnswer: "Không cần dây nối trực tiếp giữa nơi phát và nơi nhận",
        explanation:
          "Đáp án đúng: Sóng radio có thể truyền qua không gian mà không cần đường dây vật lý giữa hai điểm.",
      },

      /* ================= TIA X ================= */

      {
        id: "science-b05-106",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ai phát hiện tia X vào năm 1895?",
        answers: [
          "Wilhelm Conrad Röntgen",
          "Marie Curie",
          "Albert Einstein",
          "Alexander Fleming",
        ],
        correctAnswer: "Wilhelm Conrad Röntgen",
        explanation:
          "Đáp án đúng: Wilhelm Conrad Röntgen phát hiện tia X năm 1895.",
      },

      {
        id: "science-b05-107",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Tia X được phát hiện vào năm nào?",
        answers: ["1895", "1795", "1995", "1865"],
        correctAnswer: "1895",
        explanation:
          "Đáp án đúng: 1895.",
      },

      {
        id: "science-b05-108",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ứng dụng nổi tiếng của tia X là gì?",
        answers: [
          "Chụp hình cấu trúc bên trong cơ thể",
          "Phát điện",
          "Đo tốc độ ô tô",
          "Truyền âm thanh",
        ],
        correctAnswer: "Chụp hình cấu trúc bên trong cơ thể",
        explanation:
          "Đáp án đúng: Tia X xuyên qua mô mềm tốt hơn xương nên được sử dụng rộng rãi trong chẩn đoán hình ảnh.",
      },

      {
        id: "science-b05-109",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Bức ảnh tia X nổi tiếng đầu tiên của Röntgen chụp bộ phận nào?",
        answers: ["Bàn tay", "Tim", "Não", "Phổi"],
        correctAnswer: "Bàn tay",
        explanation:
          "Đáp án đúng: Röntgen chụp bàn tay của vợ mình, cho thấy xương và chiếc nhẫn.",
      },

      /* ================= ĐIỆN XOAY CHIỀU & TESLA ================= */

      {
        id: "science-b05-110",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Nikola Tesla nổi tiếng với đóng góp lớn cho hệ thống điện nào?",
        answers: ["Điện xoay chiều", "Điện tĩnh duy nhất", "Pin nhiên liệu", "Động cơ hơi nước"],
        correctAnswer: "Điện xoay chiều",
        explanation:
          "Đáp án đúng: Tesla có nhiều đóng góp quan trọng cho hệ thống AC đa pha.",
      },

      {
        id: "science-b05-111",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Động cơ cảm ứng của Tesla hoạt động chủ yếu nhờ gì?",
        answers: [
          "Từ trường quay",
          "Hơi nước",
          "Đốt nhiên liệu",
          "Tia X",
        ],
        correctAnswer: "Từ trường quay",
        explanation:
          "Đáp án đúng: Dòng điện xoay chiều đa pha tạo từ trường quay làm rotor chuyển động.",
      },

      {
        id: "science-b05-112",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Tesla nhận các bằng sáng chế quan trọng về hệ thống điện xoay chiều vào khoảng thập niên nào?",
        answers: ["Thập niên 1880", "Thập niên 1680", "Thập niên 1780", "Thập niên 1980"],
        correctAnswer: "Thập niên 1880",
        explanation:
          "Đáp án đúng: Nhiều bằng sáng chế AC quan trọng của Tesla được cấp vào cuối thập niên 1880.",
      },

      {
        id: "science-b05-113",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "George Westinghouse nổi tiếng vì làm gì với công nghệ điện xoay chiều?",
        answers: [
          "Thương mại hóa và triển khai trên quy mô lớn",
          "Cấm sử dụng điện",
          "Phát minh máy bay",
          "Phát minh điện thoại",
        ],
        correctAnswer: "Thương mại hóa và triển khai trên quy mô lớn",
        explanation:
          "Đáp án đúng: Westinghouse đóng vai trò lớn trong việc phổ biến hệ thống điện AC.",
      },

      {
        id: "science-b05-114",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Nhà máy thủy điện Niagara Falls cuối thế kỷ XIX nổi tiếng vì ứng dụng hệ thống nào?",
        answers: ["Điện xoay chiều", "Điện thoại", "Radio FM", "Pin lithium"],
        correctAnswer: "Điện xoay chiều",
        explanation:
          "Đáp án đúng: Hệ thống AC được sử dụng để truyền điện từ Niagara Falls đi xa.",
      },

      /* ================= MÁY BAY ================= */

      {
        id: "science-b05-115",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Hai anh em Wright thực hiện chuyến bay có động cơ nổi tiếng vào năm nào?",
        answers: ["1903", "1803", "1953", "2003"],
        correctAnswer: "1903",
        explanation:
          "Đáp án đúng: 1903.",
      },

      {
        id: "science-b05-116",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Hai anh em Wright tên là gì?",
        answers: [
          "Orville và Wilbur Wright",
          "James và John Wright",
          "Thomas và George Wright",
          "Henry và William Wright",
        ],
        correctAnswer: "Orville và Wilbur Wright",
        explanation:
          "Đáp án đúng: Orville và Wilbur Wright.",
      },

      {
        id: "science-b05-117",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Chuyến bay Wright Flyer năm 1903 diễn ra tại đâu?",
        answers: [
          "Kitty Hawk, Bắc Carolina",
          "New York",
          "London",
          "Paris",
        ],
        correctAnswer: "Kitty Hawk, Bắc Carolina",
        explanation:
          "Đáp án đúng: Khu vực Kill Devil Hills gần Kitty Hawk, Bắc Carolina.",
      },

      {
        id: "science-b05-118",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Một yếu tố quan trọng trong thành công của anh em Wright là gì?",
        answers: [
          "Hệ thống điều khiển máy bay hiệu quả",
          "Sử dụng động cơ phản lực",
          "Sử dụng radar",
          "Sử dụng GPS",
        ],
        correctAnswer: "Hệ thống điều khiển máy bay hiệu quả",
        explanation:
          "Đáp án đúng: Anh em Wright đặc biệt chú trọng khả năng điều khiển máy bay theo ba trục.",
      },

      {
        id: "science-b05-119",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Máy bay đầu thế kỷ XX chủ yếu sử dụng loại động cơ nào?",
        answers: [
          "Động cơ piston",
          "Động cơ phản lực",
          "Động cơ hạt nhân",
          "Động cơ ion",
        ],
        correctAnswer: "Động cơ piston",
        explanation:
          "Đáp án đúng: Máy bay giai đoạn đầu chủ yếu dùng động cơ piston quay cánh quạt.",
      },

      /* ================= TRUYỀN HÌNH ================= */

      {
        id: "science-b05-120",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Truyền hình được phát triển để truyền loại thông tin nào?",
        answers: ["Hình ảnh và âm thanh", "Chỉ mùi", "Chỉ nhiệt", "Chỉ lực"],
        correctAnswer: "Hình ảnh và âm thanh",
        explanation:
          "Đáp án đúng: Truyền hình truyền hình ảnh chuyển động cùng âm thanh.",
      },

      {
        id: "science-b05-121",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "John Logie Baird nổi tiếng với sự phát triển loại hệ thống nào?",
        answers: [
          "Truyền hình cơ học",
          "Động cơ diesel",
          "Máy tính điện tử",
          "Radar",
        ],
        correctAnswer: "Truyền hình cơ học",
        explanation:
          "Đáp án đúng: Baird thực hiện các trình diễn truyền hình cơ học trong thập niên 1920.",
      },

      {
        id: "science-b05-122",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Philo Farnsworth nổi tiếng với đóng góp nào?",
        answers: [
          "Phát triển truyền hình điện tử",
          "Phát minh radio AM",
          "Phát minh pin",
          "Phát minh động cơ hơi nước",
        ],
        correctAnswer: "Phát triển truyền hình điện tử",
        explanation:
          "Đáp án đúng: Farnsworth là một trong những người tiên phong của truyền hình điện tử.",
      },

      {
        id: "science-b05-123",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Farnsworth truyền thành công hình ảnh điện tử vào khoảng năm nào?",
        answers: ["1927", "1907", "1947", "1967"],
        correctAnswer: "1927",
        explanation:
          "Đáp án đúng: 1927.",
      },

      {
        id: "science-b05-124",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Truyền hình màu xuất hiện sau truyền hình nào?",
        answers: ["Truyền hình đen trắng", "Truyền hình 8K", "Truyền hình Internet", "Truyền hình vệ tinh"],
        correctAnswer: "Truyền hình đen trắng",
        explanation:
          "Đáp án đúng: Truyền hình đen trắng được thương mại hóa trước truyền hình màu.",
      },

      /* ================= TỦ LẠNH & ĐIỀU HÒA ================= */

      {
        id: "science-b05-125",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Tủ lạnh có chức năng chính nào?",
        answers: [
          "Giữ thực phẩm ở nhiệt độ thấp",
          "Tạo điện",
          "Phát sóng radio",
          "Tăng áp suất không khí",
        ],
        correctAnswer: "Giữ thực phẩm ở nhiệt độ thấp",
        explanation:
          "Đáp án đúng: Tủ lạnh chuyển nhiệt từ bên trong ra môi trường ngoài.",
      },

      {
        id: "science-b05-126",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Máy lạnh cơ học hiện đại hoạt động phổ biến dựa trên chu trình nào?",
        answers: [
          "Nén hơi môi chất lạnh",
          "Đốt than",
          "Nhiệt hạch",
          "Phản ứng pin",
        ],
        correctAnswer: "Nén hơi môi chất lạnh",
        explanation:
          "Đáp án đúng: Chu trình nén hơi là nguyên lý rất phổ biến của tủ lạnh và điều hòa.",
      },

      {
        id: "science-b05-127",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Willis Carrier nổi tiếng với phát minh nào?",
        answers: [
          "Điều hòa không khí hiện đại",
          "Radio",
          "Máy bay",
          "Pin lithium",
        ],
        correctAnswer: "Điều hòa không khí hiện đại",
        explanation:
          "Đáp án đúng: Willis Carrier phát triển hệ thống điều hòa hiện đại đầu thế kỷ XX.",
      },

      {
        id: "science-b05-128",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Hệ thống điều hòa không khí của Carrier được phát triển vào khoảng năm nào?",
        answers: ["1902", "1802", "1952", "2002"],
        correctAnswer: "1902",
        explanation:
          "Đáp án đúng: 1902.",
      },

      /* ================= RADAR ================= */

      {
        id: "science-b05-129",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Radar sử dụng loại sóng nào để phát hiện vật thể?",
        answers: ["Sóng vô tuyến", "Sóng nước", "Sóng âm trong mọi trường hợp", "Sóng địa chấn"],
        correctAnswer: "Sóng vô tuyến",
        explanation:
          "Đáp án đúng: Radar phát sóng radio và phân tích tín hiệu phản xạ.",
      },

      {
        id: "science-b05-130",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Radar có thể dùng để xác định gì?",
        answers: [
          "Khoảng cách và hướng của vật thể",
          "Nhóm máu",
          "Thành phần DNA",
          "Tuổi chính xác của con người",
        ],
        correctAnswer: "Khoảng cách và hướng của vật thể",
        explanation:
          "Đáp án đúng: Radar có thể đo khoảng cách, hướng và trong nhiều hệ thống cả vận tốc.",
      },

      {
        id: "science-b05-131",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Radar phát triển mạnh đặc biệt trong giai đoạn nào?",
        answers: [
          "Thập niên 1930-1940",
          "Thế kỷ XV",
          "Thế kỷ XVII",
          "Thập niên 1700",
        ],
        correctAnswer: "Thập niên 1930-1940",
        explanation:
          "Đáp án đúng: Radar phát triển rất nhanh trước và trong Chiến tranh thế giới thứ hai.",
      },

      {
        id: "science-b05-132",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Magnetron khoang có vai trò quan trọng trong sự phát triển của công nghệ nào?",
        answers: ["Radar vi sóng", "Máy hơi nước", "Pin Volta", "Điện báo"],
        correctAnswer: "Radar vi sóng",
        explanation:
          "Đáp án đúng: Magnetron công suất cao giúp radar vi sóng hoạt động hiệu quả.",
      },

      /* ================= ĐỘNG CƠ PHẢN LỰC ================= */

      {
        id: "science-b05-133",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Frank Whittle nổi tiếng với việc phát triển công nghệ nào?",
        answers: [
          "Động cơ phản lực",
          "Máy in",
          "Động cơ hơi nước",
          "Pin điện",
        ],
        correctAnswer: "Động cơ phản lực",
        explanation:
          "Đáp án đúng: Frank Whittle là một trong những người tiên phong của động cơ turbojet.",
      },

      {
        id: "science-b05-134",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Hans von Ohain cũng nổi tiếng trong lịch sử phát triển loại động cơ nào?",
        answers: ["Động cơ phản lực", "Động cơ điện một chiều", "Động cơ hơi nước", "Động cơ Stirling"],
        correctAnswer: "Động cơ phản lực",
        explanation:
          "Đáp án đúng: Von Ohain phát triển động cơ phản lực độc lập tại Đức.",
      },

      {
        id: "science-b05-135",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Máy bay Heinkel He 178 thực hiện chuyến bay phản lực đầu tiên vào năm nào?",
        answers: ["1939", "1919", "1959", "1979"],
        correctAnswer: "1939",
        explanation:
          "Đáp án đúng: 1939.",
      },

      {
        id: "science-b05-136",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Động cơ phản lực giúp hàng không đạt ưu thế lớn nào so với nhiều động cơ piston?",
        answers: [
          "Khả năng bay nhanh và cao hơn",
          "Không cần nhiên liệu",
          "Không cần không khí",
          "Không tạo lực đẩy",
        ],
        correctAnswer: "Khả năng bay nhanh và cao hơn",
        explanation:
          "Đáp án đúng: Động cơ turbine khí mở đường cho máy bay tốc độ cao và hàng không phản lực thương mại.",
      },

      /* ================= TÊN LỬA ================= */

      {
        id: "science-b05-137",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Robert Goddard nổi tiếng với thành tựu nào?",
        answers: [
          "Phóng tên lửa nhiên liệu lỏng thành công",
          "Phát minh radio",
          "Phát minh bóng đèn",
          "Phát minh truyền hình",
        ],
        correctAnswer: "Phóng tên lửa nhiên liệu lỏng thành công",
        explanation:
          "Đáp án đúng: Goddard là một trong những người tiên phong của tên lửa hiện đại.",
      },

      {
        id: "science-b05-138",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Tên lửa nhiên liệu lỏng của Robert Goddard được phóng thành công năm nào?",
        answers: ["1926", "1906", "1946", "1966"],
        correctAnswer: "1926",
        explanation:
          "Đáp án đúng: 1926.",
      },

      {
        id: "science-b05-139",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Konstantin Tsiolkovsky nổi tiếng với đóng góp nào?",
        answers: [
          "Lý thuyết tên lửa và du hành không gian",
          "Phát minh tủ lạnh",
          "Phát minh máy ảnh",
          "Phát minh điện thoại",
        ],
        correctAnswer: "Lý thuyết tên lửa và du hành không gian",
        explanation:
          "Đáp án đúng: Tsiolkovsky phát triển nhiều ý tưởng nền tảng cho kỹ thuật tên lửa.",
      },

      {
        id: "science-b05-140",
        category: "science",
        topic: "inventions",
        difficulty: "hard",
        question: "Phương trình tên lửa nổi tiếng thường được gắn với tên ai?",
        answers: ["Tsiolkovsky", "Faraday", "Maxwell", "Volta"],
        correctAnswer: "Tsiolkovsky",
        explanation:
          "Đáp án đúng: Phương trình tên lửa Tsiolkovsky liên hệ thay đổi vận tốc với tỷ số khối lượng và vận tốc khí xả.",
      },

      /* ================= MÁY TÍNH CƠ HỌC ================= */

      {
        id: "science-b05-141",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Blaise Pascal nổi tiếng với việc chế tạo thiết bị nào?",
        answers: [
          "Máy tính cơ học",
          "Máy bay",
          "Điện thoại",
          "Radio",
        ],
        correctAnswer: "Máy tính cơ học",
        explanation:
          "Đáp án đúng: Pascal chế tạo Pascaline để hỗ trợ phép tính số học.",
      },

      {
        id: "science-b05-142",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Pascaline được chế tạo vào khoảng thập niên nào?",
        answers: ["1640", "1740", "1840", "1940"],
        correctAnswer: "1640",
        explanation:
          "Đáp án đúng: Pascal phát triển máy tính cơ học trong thập niên 1640.",
      },

      {
        id: "science-b05-143",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Gottfried Wilhelm Leibniz cải tiến máy tính cơ học để thực hiện thêm phép toán nào?",
        answers: ["Nhân và chia", "Chỉ cộng", "Chỉ trừ", "Không thể tính toán"],
        correctAnswer: "Nhân và chia",
        explanation:
          "Đáp án đúng: Máy Step Reckoner của Leibniz có thể hỗ trợ các phép tính phức tạp hơn.",
      },

      {
        id: "science-b05-144",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Charles Babbage thường được gọi là gì trong lịch sử máy tính?",
        answers: [
          "Cha đẻ của máy tính",
          "Cha đẻ của radio",
          "Cha đẻ của điện thoại",
          "Cha đẻ của máy bay",
        ],
        correctAnswer: "Cha đẻ của máy tính",
        explanation:
          "Đáp án đúng: Babbage thiết kế Difference Engine và Analytical Engine.",
      },

      {
        id: "science-b05-145",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Analytical Engine của Charles Babbage có ý nghĩa gì?",
        answers: [
          "Là thiết kế sớm có nhiều đặc điểm của máy tính đa dụng",
          "Là máy bay đầu tiên",
          "Là radio đầu tiên",
          "Là điện thoại đầu tiên",
        ],
        correctAnswer: "Là thiết kế sớm có nhiều đặc điểm của máy tính đa dụng",
        explanation:
          "Đáp án đúng: Analytical Engine có ý tưởng về bộ nhớ, xử lý và chương trình.",
      },

      {
        id: "science-b05-146",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ada Lovelace nổi tiếng trong lịch sử máy tính vì điều gì?",
        answers: [
          "Viết thuật toán cho Analytical Engine",
          "Phát minh radio",
          "Phát minh điện thoại",
          "Phát minh transistor",
        ],
        correctAnswer: "Viết thuật toán cho Analytical Engine",
        explanation:
          "Đáp án đúng: Ada Lovelace thường được nhắc đến như một trong những lập trình viên đầu tiên.",
      },

      /* ================= MÁY TÍNH ĐIỆN TỬ ================= */

      {
        id: "science-b05-147",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "ENIAC là gì?",
        answers: [
          "Một máy tính điện tử số đời đầu",
          "Một loại radio",
          "Một tên lửa",
          "Một vệ tinh",
        ],
        correctAnswer: "Một máy tính điện tử số đời đầu",
        explanation:
          "Đáp án đúng: ENIAC là một máy tính điện tử đa dụng rất quan trọng trong lịch sử.",
      },

      {
        id: "science-b05-148",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "ENIAC được hoàn thành vào khoảng năm nào?",
        answers: ["1945", "1925", "1965", "1985"],
        correctAnswer: "1945",
        explanation:
          "Đáp án đúng: ENIAC được hoàn thành năm 1945 và công bố năm 1946.",
      },

      {
        id: "science-b05-149",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "ENIAC sử dụng số lượng rất lớn loại linh kiện điện tử nào?",
        answers: ["Đèn chân không", "Transistor", "Vi xử lý", "LED"],
        correctAnswer: "Đèn chân không",
        explanation:
          "Đáp án đúng: ENIAC sử dụng hàng chục nghìn đèn chân không.",
      },

      {
        id: "science-b05-150",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "John von Neumann nổi tiếng với kiến trúc máy tính nào?",
        answers: [
          "Kiến trúc lưu chương trình trong bộ nhớ",
          "Kiến trúc hơi nước",
          "Kiến trúc radio",
          "Kiến trúc cơ khí duy nhất",
        ],
        correctAnswer: "Kiến trúc lưu chương trình trong bộ nhớ",
        explanation:
          "Đáp án đúng: Kiến trúc von Neumann lưu dữ liệu và chương trình trong bộ nhớ.",
      },

      /* ================= TRANSISTOR ================= */

      {
        id: "science-b05-151",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Transistor có vai trò quan trọng nào trong điện tử?",
        answers: [
          "Khuếch đại và chuyển mạch tín hiệu",
          "Đốt nhiên liệu",
          "Làm lạnh nước",
          "Tạo trọng lực",
        ],
        correctAnswer: "Khuếch đại và chuyển mạch tín hiệu",
        explanation:
          "Đáp án đúng: Transistor là linh kiện nền tảng của điện tử hiện đại.",
      },

      {
        id: "science-b05-152",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Transistor đầu tiên tại Bell Labs được trình diễn vào năm nào?",
        answers: ["1947", "1927", "1967", "1987"],
        correctAnswer: "1947",
        explanation:
          "Đáp án đúng: 1947.",
      },

      {
        id: "science-b05-153",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ba nhà khoa học gắn với phát minh transistor là John Bardeen, Walter Brattain và ai?",
        answers: [
          "William Shockley",
          "Thomas Edison",
          "Nikola Tesla",
          "Alan Turing",
        ],
        correctAnswer: "William Shockley",
        explanation:
          "Đáp án đúng: William Shockley.",
      },

      {
        id: "science-b05-154",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Transistor dần thay thế linh kiện nào trong nhiều thiết bị điện tử?",
        answers: [
          "Đèn chân không",
          "Bánh răng",
          "Động cơ hơi nước",
          "Cánh quạt",
        ],
        correctAnswer: "Đèn chân không",
        explanation:
          "Đáp án đúng: Transistor nhỏ hơn, bền hơn và tiêu thụ ít điện hơn đèn chân không.",
      },

      {
        id: "science-b05-155",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Sự ra đời của transistor giúp thiết bị điện tử trở nên như thế nào?",
        answers: [
          "Nhỏ hơn và tiết kiệm điện hơn",
          "Nặng hơn bắt buộc",
          "Chỉ dùng cơ khí",
          "Không thể di động",
        ],
        correctAnswer: "Nhỏ hơn và tiết kiệm điện hơn",
        explanation:
          "Đáp án đúng: Transistor tạo nền tảng cho việc thu nhỏ thiết bị điện tử.",
      },

      /* ================= VI MẠCH ================= */

      {
        id: "science-b05-156",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Integrated circuit thường được viết tắt là gì?",
        answers: ["IC", "AC", "DC", "AI"],
        correctAnswer: "IC",
        explanation:
          "Đáp án đúng: IC là Integrated Circuit.",
      },

      {
        id: "science-b05-157",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Jack Kilby nổi tiếng với phát minh nào?",
        answers: ["Mạch tích hợp", "Động cơ phản lực", "Điện thoại", "Radio"],
        correctAnswer: "Mạch tích hợp",
        explanation:
          "Đáp án đúng: Kilby tạo một trong những mạch tích hợp đầu tiên tại Texas Instruments.",
      },

      {
        id: "science-b05-158",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Robert Noyce cũng nổi tiếng với đóng góp lớn cho công nghệ nào?",
        answers: ["Mạch tích hợp", "Động cơ hơi nước", "Radar", "Truyền hình"],
        correctAnswer: "Mạch tích hợp",
        explanation:
          "Đáp án đúng: Noyce phát triển mạch tích hợp dựa trên công nghệ silicon planar.",
      },

      {
        id: "science-b05-159",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Mạch tích hợp xuất hiện vào cuối thập niên nào?",
        answers: ["1950", "1850", "1750", "1990"],
        correctAnswer: "1950",
        explanation:
          "Đáp án đúng: Các IC đầu tiên xuất hiện vào năm 1958-1959.",
      },

      {
        id: "science-b05-160",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Vi mạch cho phép tích hợp nhiều gì trên một miếng bán dẫn nhỏ?",
        answers: ["Transistor và linh kiện điện tử", "Động cơ hơi nước", "Bánh xe", "Ống dẫn dầu"],
        correctAnswer: "Transistor và linh kiện điện tử",
        explanation:
          "Đáp án đúng: IC tích hợp số lượng lớn linh kiện trên một chip.",
      },

      /* ================= LASER ================= */

      {
        id: "science-b05-161",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Laser tạo ra loại ánh sáng có đặc điểm nổi bật nào?",
        answers: [
          "Tính định hướng và kết hợp cao",
          "Luôn là ánh sáng trắng",
          "Không có năng lượng",
          "Không truyền trong chân không",
        ],
        correctAnswer: "Tính định hướng và kết hợp cao",
        explanation:
          "Đáp án đúng: Laser tạo chùm sáng có tính kết hợp cao và thường rất định hướng.",
      },

      {
        id: "science-b05-162",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Laser hoạt động đầu tiên được Theodore Maiman trình diễn vào năm nào?",
        answers: ["1960", "1940", "1980", "2000"],
        correctAnswer: "1960",
        explanation:
          "Đáp án đúng: 1960.",
      },

      {
        id: "science-b05-163",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Laser đầu tiên của Theodore Maiman sử dụng vật liệu nào?",
        answers: ["Ruby", "Silicon", "Than", "Sắt"],
        correctAnswer: "Ruby",
        explanation:
          "Đáp án đúng: Laser ruby.",
      },

      {
        id: "science-b05-164",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Laser được sử dụng trong lĩnh vực nào?",
        answers: [
          "Y học, truyền thông, đo lường và công nghiệp",
          "Chỉ nông nghiệp",
          "Chỉ hàng hải",
          "Không có ứng dụng thực tế",
        ],
        correctAnswer: "Y học, truyền thông, đo lường và công nghiệp",
        explanation:
          "Đáp án đúng: Laser có rất nhiều ứng dụng.",
      },

      {
        id: "science-b05-165",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Đĩa CD và DVD sử dụng laser chủ yếu để làm gì?",
        answers: [
          "Đọc dữ liệu",
          "Tạo điện",
          "Làm quay đĩa bằng lực đẩy",
          "Tạo sóng radio",
        ],
        correctAnswer: "Đọc dữ liệu",
        explanation:
          "Đáp án đúng: Laser đọc các cấu trúc rất nhỏ trên bề mặt đĩa quang.",
      },

      /* ================= VỆ TINH ================= */

      {
        id: "science-b05-166",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Vệ tinh nhân tạo đầu tiên của thế giới là gì?",
        answers: ["Sputnik 1", "Apollo 11", "Hubble", "Voyager 1"],
        correctAnswer: "Sputnik 1",
        explanation:
          "Đáp án đúng: Sputnik 1.",
      },

      {
        id: "science-b05-167",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Sputnik 1 được phóng vào năm nào?",
        answers: ["1957", "1947", "1967", "1977"],
        correctAnswer: "1957",
        explanation:
          "Đáp án đúng: 1957.",
      },

      {
        id: "science-b05-168",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Sputnik 1 được phóng bởi quốc gia nào?",
        answers: ["Liên Xô", "Hoa Kỳ", "Nhật Bản", "Pháp"],
        correctAnswer: "Liên Xô",
        explanation:
          "Đáp án đúng: Liên Xô.",
      },

      {
        id: "science-b05-169",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Vệ tinh nhân tạo có thể được sử dụng để làm gì?",
        answers: [
          "Thông tin liên lạc, định vị, thời tiết và nghiên cứu",
          "Chỉ vận chuyển người trên đường bộ",
          "Chỉ đào mỏ",
          "Chỉ nấu ăn",
        ],
        correctAnswer: "Thông tin liên lạc, định vị, thời tiết và nghiên cứu",
        explanation:
          "Đáp án đúng: Vệ tinh có rất nhiều ứng dụng khoa học và dân sự.",
      },

      /* ================= INTERNET ================= */

      {
        id: "science-b05-170",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Internet là gì?",
        answers: [
          "Mạng lưới kết nối nhiều mạng máy tính",
          "Một máy tính duy nhất",
          "Một vệ tinh duy nhất",
          "Một hệ điều hành",
        ],
        correctAnswer: "Mạng lưới kết nối nhiều mạng máy tính",
        explanation:
          "Đáp án đúng: Internet là mạng của các mạng.",
      },

      {
        id: "science-b05-171",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "ARPANET thường được xem là tiền thân quan trọng của gì?",
        answers: ["Internet", "Radio", "Điện thoại", "Truyền hình"],
        correctAnswer: "Internet",
        explanation:
          "Đáp án đúng: ARPANET là một mạng nghiên cứu rất quan trọng trong lịch sử Internet.",
      },

      {
        id: "science-b05-172",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "ARPANET gửi thông điệp đầu tiên giữa hai máy tính vào năm nào?",
        answers: ["1969", "1959", "1979", "1989"],
        correctAnswer: "1969",
        explanation:
          "Đáp án đúng: 1969.",
      },

      {
        id: "science-b05-173",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Thông điệp đầu tiên qua ARPANET dự định là từ nào?",
        answers: ["LOGIN", "HELLO", "INTERNET", "EMAIL"],
        correctAnswer: "LOGIN",
        explanation:
          "Đáp án đúng: Hệ thống bị lỗi sau hai ký tự đầu, nên thực tế chỉ truyền được 'LO' trước khi kết nối bị ngắt.",
      },

      {
        id: "science-b05-174",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Hai giao thức nền tảng của Internet thường được gọi chung là gì?",
        answers: ["TCP/IP", "HTML/CSS", "GPS/GSM", "AM/FM"],
        correctAnswer: "TCP/IP",
        explanation:
          "Đáp án đúng: TCP/IP là bộ giao thức nền tảng của Internet.",
      },

      {
        id: "science-b05-175",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Vint Cerf và Bob Kahn nổi tiếng với đóng góp nào?",
        answers: [
          "Phát triển TCP/IP",
          "Phát minh transistor",
          "Phát minh điện thoại",
          "Phát minh radio",
        ],
        correctAnswer: "Phát triển TCP/IP",
        explanation:
          "Đáp án đúng: Cerf và Kahn đóng vai trò quan trọng trong việc phát triển các giao thức Internet.",
      },

      {
        id: "science-b05-176",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "ARPANET chuyển sang sử dụng TCP/IP vào năm nào?",
        answers: ["1983", "1973", "1993", "2003"],
        correctAnswer: "1983",
        explanation:
          "Đáp án đúng: Ngày 1/1/1983 thường được xem là một cột mốc lớn của Internet hiện đại.",
      },

      /* ================= GPS ================= */

      {
        id: "science-b05-177",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "GPS được dùng chủ yếu để làm gì?",
        answers: [
          "Xác định vị trí và thời gian",
          "Tạo điện",
          "Chụp X-quang",
          "Phát nhạc",
        ],
        correctAnswer: "Xác định vị trí và thời gian",
        explanation:
          "Đáp án đúng: GPS sử dụng tín hiệu vệ tinh để xác định vị trí và thời gian chính xác.",
      },

      {
        id: "science-b05-178",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "GPS được phát triển ban đầu bởi quốc gia nào?",
        answers: ["Hoa Kỳ", "Pháp", "Nhật Bản", "Brazil"],
        correctAnswer: "Hoa Kỳ",
        explanation:
          "Đáp án đúng: GPS được Bộ Quốc phòng Hoa Kỳ phát triển.",
      },

      {
        id: "science-b05-179",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Vệ tinh GPS đầu tiên của hệ thống NAVSTAR được phóng vào năm nào?",
        answers: ["1978", "1968", "1988", "1998"],
        correctAnswer: "1978",
        explanation:
          "Đáp án đúng: 1978.",
      },

      {
        id: "science-b05-180",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Máy thu GPS cần tín hiệu từ nhiều vệ tinh để làm gì?",
        answers: [
          "Tính vị trí bằng đo thời gian truyền tín hiệu",
          "Tạo trọng lực",
          "Tạo nhiên liệu",
          "Tạo sóng âm",
        ],
        correctAnswer: "Tính vị trí bằng đo thời gian truyền tín hiệu",
        explanation:
          "Đáp án đúng: Máy thu dùng thời gian tín hiệu từ nhiều vệ tinh để xác định khoảng cách và vị trí.",
      },

      /* ================= ĐIỆN THOẠI DI ĐỘNG ================= */

      {
        id: "science-b05-181",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Điện thoại di động cho phép người dùng làm gì mà điện thoại bàn truyền thống khó thực hiện?",
        answers: [
          "Liên lạc khi đang di chuyển",
          "Tạo điện",
          "Bay vào không gian",
          "Chụp tia X",
        ],
        correctAnswer: "Liên lạc khi đang di chuyển",
        explanation:
          "Đáp án đúng: Điện thoại di động sử dụng mạng vô tuyến tế bào.",
      },

      {
        id: "science-b05-182",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Martin Cooper nổi tiếng với sự kiện nào?",
        answers: [
          "Thực hiện cuộc gọi bằng điện thoại di động cầm tay nổi tiếng đầu tiên",
          "Phát minh Internet",
          "Phát minh máy tính",
          "Phát minh radio",
        ],
        correctAnswer: "Thực hiện cuộc gọi bằng điện thoại di động cầm tay nổi tiếng đầu tiên",
        explanation:
          "Đáp án đúng: Martin Cooper của Motorola thực hiện cuộc gọi công khai nổi tiếng bằng điện thoại cầm tay.",
      },

      {
        id: "science-b05-183",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Cuộc gọi điện thoại di động cầm tay nổi tiếng của Martin Cooper diễn ra năm nào?",
        answers: ["1973", "1963", "1983", "1993"],
        correctAnswer: "1973",
        explanation:
          "Đáp án đúng: 1973.",
      },

      {
        id: "science-b05-184",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Mạng điện thoại di động chia vùng phục vụ thành các khu vực nhỏ gọi là gì?",
        answers: ["Cell", "Pixel", "Bit", "Byte"],
        correctAnswer: "Cell",
        explanation:
          "Đáp án đúng: Từ 'cellular' xuất phát từ việc mạng được chia thành nhiều cell.",
      },

      /* ================= WORLD WIDE WEB ================= */

      {
        id: "science-b05-185",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Ai phát minh World Wide Web?",
        answers: [
          "Tim Berners-Lee",
          "Bill Gates",
          "Steve Jobs",
          "Alan Turing",
        ],
        correctAnswer: "Tim Berners-Lee",
        explanation:
          "Đáp án đúng: Tim Berners-Lee.",
      },

      {
        id: "science-b05-186",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Tim Berners-Lee đề xuất World Wide Web vào năm nào?",
        answers: ["1989", "1979", "1999", "1969"],
        correctAnswer: "1989",
        explanation:
          "Đáp án đúng: Berners-Lee đưa ra đề xuất web tại CERN năm 1989.",
      },

      {
        id: "science-b05-187",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "World Wide Web và Internet có phải là cùng một thứ hoàn toàn không?",
        answers: ["Không", "Có", "Web tồn tại trước Internet hàng nghìn năm", "Internet chỉ là một trình duyệt"],
        correctAnswer: "Không",
        explanation:
          "Đáp án đúng: Internet là hạ tầng mạng; Web là một dịch vụ hoạt động trên Internet.",
      },

      {
        id: "science-b05-188",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "HTML được sử dụng chủ yếu để làm gì?",
        answers: [
          "Cấu trúc nội dung trang web",
          "Định vị vệ tinh",
          "Điều khiển động cơ",
          "Phát sóng radio",
        ],
        correctAnswer: "Cấu trúc nội dung trang web",
        explanation:
          "Đáp án đúng: HTML là ngôn ngữ đánh dấu dùng để cấu trúc nội dung web.",
      },

      {
        id: "science-b05-189",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "HTTP được sử dụng chủ yếu trong hoạt động nào?",
        answers: [
          "Trao đổi tài nguyên trên Web",
          "Điều khiển động cơ điện",
          "Định vị GPS",
          "Phát điện",
        ],
        correctAnswer: "Trao đổi tài nguyên trên Web",
        explanation:
          "Đáp án đúng: HTTP là giao thức truyền tải siêu văn bản.",
      },

      {
        id: "science-b05-190",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Trình duyệt web có chức năng chính nào?",
        answers: [
          "Hiển thị và tương tác với nội dung web",
          "Tạo xăng",
          "Điều khiển turbine",
          "Tạo sóng radio",
        ],
        correctAnswer: "Hiển thị và tương tác với nội dung web",
        explanation:
          "Đáp án đúng: Trình duyệt tải và hiển thị các tài nguyên web cho người dùng.",
      },

      /* ================= SMARTPHONE ================= */

      {
        id: "science-b05-191",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Smartphone kết hợp điện thoại với loại thiết bị nào?",
        answers: [
          "Máy tính cá nhân nhỏ",
          "Động cơ hơi nước",
          "Turbine gió",
          "Máy in cơ khí",
        ],
        correctAnswer: "Máy tính cá nhân nhỏ",
        explanation:
          "Đáp án đúng: Smartphone kết hợp liên lạc di động với khả năng xử lý của máy tính.",
      },

      {
        id: "science-b05-192",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "IBM Simon được bán ra năm 1994 và thường được nhắc tới như một trong những thiết bị đầu tiên thuộc loại nào?",
        answers: ["Smartphone", "Laptop", "Máy ảnh số", "Máy chơi game"],
        correctAnswer: "Smartphone",
        explanation:
          "Đáp án đúng: IBM Simon có điện thoại, màn hình cảm ứng và nhiều chức năng giống smartphone.",
      },

      {
        id: "science-b05-193",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Màn hình cảm ứng trên smartphone cho phép người dùng làm gì?",
        answers: [
          "Điều khiển thiết bị trực tiếp bằng chạm",
          "Tạo điện từ không khí",
          "Phát sóng vệ tinh",
          "Làm pin tự sạc",
        ],
        correctAnswer: "Điều khiển thiết bị trực tiếp bằng chạm",
        explanation:
          "Đáp án đúng: Màn hình cảm ứng kết hợp hiển thị và thiết bị nhập liệu.",
      },

      {
        id: "science-b05-194",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Cảm biến gia tốc trong smartphone có thể phát hiện điều gì?",
        answers: [
          "Gia tốc và thay đổi chuyển động",
          "Thành phần hóa học máu",
          "Khoảng cách tới Sao Hỏa",
          "Tuổi của pin chính xác theo năm",
        ],
        correctAnswer: "Gia tốc và thay đổi chuyển động",
        explanation:
          "Đáp án đúng: Accelerometer được dùng để phát hiện hướng, rung và chuyển động của thiết bị.",
      },

      /* ================= PIN LITHIUM-ION ================= */

      {
        id: "science-b05-195",
        category: "science",
        topic: "inventions",
        difficulty: "easy",
        question: "Pin lithium-ion có ưu điểm quan trọng nào?",
        answers: [
          "Mật độ năng lượng cao và có thể sạc lại",
          "Không cần lithium",
          "Không có phản ứng hóa học",
          "Không cần mạch điện",
        ],
        correctAnswer: "Mật độ năng lượng cao và có thể sạc lại",
        explanation:
          "Đáp án đúng: Đây là lý do lithium-ion được dùng rộng rãi trong thiết bị di động và xe điện.",
      },

      {
        id: "science-b05-196",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Pin lithium-ion được thương mại hóa rộng rãi đầu tiên vào khoảng năm nào?",
        answers: ["1991", "1971", "2011", "1951"],
        correctAnswer: "1991",
        explanation:
          "Đáp án đúng: Sony thương mại hóa pin lithium-ion năm 1991.",
      },

      {
        id: "science-b05-197",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Ba nhà khoa học nhận Nobel Hóa học năm 2019 vì phát triển pin lithium-ion là Whittingham, Goodenough và ai?",
        answers: [
          "Akira Yoshino",
          "Nikola Tesla",
          "Tim Berners-Lee",
          "Alan Turing",
        ],
        correctAnswer: "Akira Yoshino",
        explanation:
          "Đáp án đúng: Akira Yoshino.",
      },

      /* ================= TỔNG HỢP ================= */

      {
        id: "science-b05-198",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Phát minh nào tạo nền tảng trực tiếp cho việc thu nhỏ máy tính từ kích thước phòng xuống thiết bị cầm tay?",
        answers: [
          "Transistor và mạch tích hợp",
          "Động cơ hơi nước",
          "La bàn",
          "Máy in Gutenberg",
        ],
        correctAnswer: "Transistor và mạch tích hợp",
        explanation:
          "Đáp án đúng: Transistor và IC cho phép tích hợp ngày càng nhiều linh kiện điện tử trong không gian rất nhỏ.",
      },

      {
        id: "science-b05-199",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Chuỗi phát triển nào sau đây đúng theo thời gian từ sớm đến muộn?",
        answers: [
          "Điện báo → điện thoại → radio → Internet → smartphone",
          "Smartphone → radio → điện thoại → điện báo",
          "Internet → điện báo → máy in → smartphone",
          "Radio → bánh xe → điện thoại → Internet",
        ],
        correctAnswer: "Điện báo → điện thoại → radio → Internet → smartphone",
        explanation:
          "Đáp án đúng: Điện báo phát triển mạnh thế kỷ XIX, tiếp đến điện thoại, radio, Internet rồi smartphone.",
      },

      {
        id: "science-b05-200",
        category: "science",
        topic: "inventions",
        difficulty: "medium",
        question: "Điểm chung quan trọng của nhiều phát minh lớn trong lịch sử là gì?",
        answers: [
          "Chúng thường phát triển từ nhiều khám phá và cải tiến nối tiếp nhau",
          "Luôn do đúng một người tạo ra hoàn chỉnh trong một ngày",
          "Không dựa trên kiến thức trước đó",
          "Không bao giờ được cải tiến sau khi phát minh",
        ],
        correctAnswer: "Chúng thường phát triển từ nhiều khám phá và cải tiến nối tiếp nhau",
        explanation:
          "Đáp án đúng: Nhiều công nghệ lớn là kết quả của cả quá trình nghiên cứu, thử nghiệm và cải tiến qua nhiều thế hệ.",
      },
  ];
}
/* =========================================================
   TRỘN ĐÁP ÁN 
========================================================= */
function shuffleHistoryAnswers(question: QuizQuestion): QuizQuestion {
  const answers = [...question.answers];

  for (let i = answers.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [answers[i], answers[j]] = [answers[j], answers[i]];
  }

  return {
    ...question,
    answers,
  };
}

/* =====================================================
    TỔNG HỢP CÁC CÂU HỎI
===================================================== */
export const scienceQuestions: QuizQuestion[] = [
  ...generateScienceBlock1Questions(),
  ...generateScienceBlock2Questions(),
  ...generateScienceBlock3Questions(),
  ...generateScienceBlock4Questions(),
  ...generateScienceBlock5Questions(),
].map(shuffleHistoryAnswers);