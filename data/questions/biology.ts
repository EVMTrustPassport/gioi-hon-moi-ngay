import type { QuizQuestion } from "./types";

/* =========================================================
   SINH HỌC - BLOCK 1
   TẾ BÀO & NỀN TẢNG SỰ SỐNG

   SINH VẬT
   → TẾ BÀO
   → TẾ BÀO NHÂN SƠ / NHÂN THỰC
   → MÀNG TẾ BÀO
   → TẾ BÀO CHẤT
   → NHÂN
   → DNA
   → TY THỂ
   → RIBOSOME
   → LƯỚI NỘI CHẤT
   → BỘ MÁY GOLGI
   → LYSOSOME
   → TẾ BÀO THỰC VẬT
   → LỤC LẠP
   → KHÔNG BÀO
   → TRAO ĐỔI CHẤT
   → PHÂN BÀO
========================================================= */

function generateBiologyBlock1Questions(): QuizQuestion[] {
  return [

    /* =====================================================
       KHÁI NIỆM CƠ BẢN
    ===================================================== */

    {
      id: "biology-b01-001",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Đơn vị cấu tạo và chức năng cơ bản của cơ thể sống là gì?",
      answers: [
        "Tế bào",
        "Mô",
        "Cơ quan",
        "Protein",
      ],
      correctAnswer: "Tế bào",
      explanation:
        "Đáp án đúng: Tế bào. Tế bào là đơn vị cấu tạo và chức năng cơ bản của sự sống. Cơ thể sinh vật có thể gồm một tế bào hoặc rất nhiều tế bào.",
    },

    {
      id: "biology-b01-002",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Sinh vật chỉ được cấu tạo từ một tế bào được gọi là gì?",
      answers: [
        "Sinh vật đơn bào",
        "Sinh vật đa bào",
        "Động vật có xương sống",
        "Thực vật bậc cao",
      ],
      correctAnswer: "Sinh vật đơn bào",
      explanation:
        "Đáp án đúng: Sinh vật đơn bào. Toàn bộ cơ thể của sinh vật đơn bào chỉ gồm một tế bào nhưng tế bào đó vẫn thực hiện các hoạt động sống cần thiết.",
    },

    {
      id: "biology-b01-003",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Cơ thể con người thuộc loại cơ thể nào?",
      answers: [
        "Đa bào",
        "Đơn bào",
        "Không có tế bào",
        "Chỉ gồm một mô",
      ],
      correctAnswer: "Đa bào",
      explanation:
        "Đáp án đúng: Đa bào. Cơ thể người được cấu tạo từ hàng nghìn tỷ tế bào với nhiều loại tế bào chuyên hóa đảm nhiệm những chức năng khác nhau.",
    },

    {
      id: "biology-b01-004",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Hai nhóm tế bào cơ bản thường được phân biệt dựa trên cấu trúc nhân là gì?",
      answers: [
        "Tế bào nhân sơ và tế bào nhân thực",
        "Tế bào lớn và tế bào nhỏ",
        "Tế bào đỏ và tế bào trắng",
        "Tế bào cứng và tế bào mềm",
      ],
      correctAnswer:
        "Tế bào nhân sơ và tế bào nhân thực",
      explanation:
        "Đáp án đúng: Tế bào nhân sơ và tế bào nhân thực. Tế bào nhân sơ không có nhân được bao bởi màng nhân, trong khi tế bào nhân thực có nhân hoàn chỉnh được màng bao quanh.",
    },

    {
      id: "biology-b01-005",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Vi khuẩn thuộc loại tế bào nào?",
      answers: [
        "Tế bào nhân sơ",
        "Tế bào nhân thực",
        "Tế bào động vật",
        "Tế bào thực vật",
      ],
      correctAnswer: "Tế bào nhân sơ",
      explanation:
        "Đáp án đúng: Tế bào nhân sơ. Vi khuẩn là sinh vật nhân sơ, có cấu tạo tế bào tương đối đơn giản và không có nhân được bao bọc bởi màng nhân.",
    },

    {
      id: "biology-b01-006",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Tế bào của động vật và thực vật thuộc nhóm nào?",
      answers: [
        "Tế bào nhân thực",
        "Tế bào nhân sơ",
        "Không có nhân",
        "Không có màng tế bào",
      ],
      correctAnswer: "Tế bào nhân thực",
      explanation:
        "Đáp án đúng: Tế bào nhân thực. Tế bào động vật và thực vật đều có nhân được bao bởi màng cùng nhiều bào quan có cấu trúc chuyên hóa.",
    },

    /* =====================================================
       MÀNG TẾ BÀO - TẾ BÀO CHẤT - NHÂN
    ===================================================== */

    {
      id: "biology-b01-007",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Bộ phận nào bao quanh tế bào và kiểm soát nhiều chất đi vào hoặc đi ra khỏi tế bào?",
      answers: [
        "Màng tế bào",
        "Nhân",
        "Ribosome",
        "Nhiễm sắc thể",
      ],
      correctAnswer: "Màng tế bào",
      explanation:
        "Đáp án đúng: Màng tế bào. Màng tế bào tạo ranh giới giữa tế bào với môi trường và có tính thấm chọn lọc, giúp điều hòa sự vận chuyển nhiều chất.",
    },

    {
      id: "biology-b01-008",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Thành phần cấu tạo cơ bản của màng tế bào là lớp kép của loại phân tử nào?",
      answers: [
        "Phospholipid",
        "DNA",
        "Tinh bột",
        "Cellulose",
      ],
      correctAnswer: "Phospholipid",
      explanation:
        "Đáp án đúng: Phospholipid. Màng tế bào chủ yếu được tổ chức thành lớp kép phospholipid kết hợp với protein và một số thành phần khác.",
    },

    {
      id: "biology-b01-009",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Phần nằm bên trong màng tế bào nhưng bên ngoài nhân của tế bào nhân thực thường được gọi là gì?",
      answers: [
        "Tế bào chất",
        "Thành tế bào",
        "Nhiễm sắc thể",
        "Màng nhân",
      ],
      correctAnswer: "Tế bào chất",
      explanation:
        "Đáp án đúng: Tế bào chất. Đây là vùng chứa dịch tế bào cùng nhiều cấu trúc và bào quan, nơi diễn ra rất nhiều phản ứng sinh hóa.",
    },

    {
      id: "biology-b01-010",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Trong tế bào nhân thực, phần lớn vật chất di truyền nằm trong cấu trúc nào?",
      answers: [
        "Nhân tế bào",
        "Màng tế bào",
        "Không bào",
        "Bộ máy Golgi",
      ],
      correctAnswer: "Nhân tế bào",
      explanation:
        "Đáp án đúng: Nhân tế bào. Nhân chứa phần lớn DNA của tế bào nhân thực và có vai trò quan trọng trong việc lưu giữ, bảo vệ và sử dụng thông tin di truyền.",
    },

    {
      id: "biology-b01-011",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Vật chất di truyền chủ yếu trong tế bào của con người là gì?",
      answers: [
        "DNA",
        "Tinh bột",
        "Cellulose",
        "Cholesterol",
      ],
      correctAnswer: "DNA",
      explanation:
        "Đáp án đúng: DNA. DNA chứa thông tin di truyền cần thiết cho sự phát triển, hoạt động và sinh sản của tế bào cũng như cơ thể.",
    },

    /* =====================================================
       TY THỂ
    ===================================================== */

    {
      id: "biology-b01-012",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Bào quan thường được gọi là 'nhà máy năng lượng' của tế bào là gì?",
      answers: [
        "Ty thể",
        "Ribosome",
        "Nhân",
        "Bộ máy Golgi",
      ],
      correctAnswer: "Ty thể",
      explanation:
        "Đáp án đúng: Ty thể. Ty thể là nơi diễn ra phần quan trọng của quá trình hô hấp tế bào, giúp tạo ATP cung cấp năng lượng cho nhiều hoạt động của tế bào.",
    },

    {
      id: "biology-b01-013",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Phân tử nào thường được xem là nguồn năng lượng trực tiếp phổ biến cho hoạt động của tế bào?",
      answers: [
        "ATP",
        "DNA",
        "RNA",
        "Cellulose",
      ],
      correctAnswer: "ATP",
      explanation:
        "Đáp án đúng: ATP. Adenosine triphosphate, viết tắt là ATP, có khả năng cung cấp năng lượng trực tiếp cho nhiều quá trình sinh học trong tế bào.",
    },

    {
      id: "biology-b01-014",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Quá trình tạo ra phần lớn ATP trong tế bào nhân thực sử dụng oxy diễn ra chủ yếu ở đâu?",
      answers: [
        "Ty thể",
        "Nhân",
        "Bộ máy Golgi",
        "Lysosome",
      ],
      correctAnswer: "Ty thể",
      explanation:
        "Đáp án đúng: Ty thể. Ty thể thực hiện các giai đoạn quan trọng của hô hấp tế bào hiếu khí và tạo ra phần lớn ATP cho nhiều tế bào nhân thực.",
    },

    /* =====================================================
       RIBOSOME
    ===================================================== */

    {
      id: "biology-b01-015",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Ribosome có chức năng chính nào?",
      answers: [
        "Tổng hợp protein",
        "Lưu trữ toàn bộ DNA",
        "Quang hợp",
        "Tạo thành thành tế bào",
      ],
      correctAnswer: "Tổng hợp protein",
      explanation:
        "Đáp án đúng: Tổng hợp protein. Ribosome đọc thông tin từ RNA thông tin và liên kết các amino acid để tạo thành chuỗi polypeptide.",
    },

    {
      id: "biology-b01-016",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Nguyên liệu cơ bản được ribosome liên kết để tạo protein là gì?",
      answers: [
        "Amino acid",
        "Acid béo",
        "Glucose",
        "Nucleotide DNA",
      ],
      correctAnswer: "Amino acid",
      explanation:
        "Đáp án đúng: Amino acid. Protein được cấu tạo từ các amino acid liên kết với nhau theo trình tự được quy định bởi thông tin di truyền.",
    },

    /* =====================================================
       LƯỚI NỘI CHẤT - GOLGI
    ===================================================== */

    {
      id: "biology-b01-017",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Lưới nội chất hạt có nhiều cấu trúc nào bám trên bề mặt?",
      answers: [
        "Ribosome",
        "Nhiễm sắc thể",
        "Lục lạp",
        "Lysosome",
      ],
      correctAnswer: "Ribosome",
      explanation:
        "Đáp án đúng: Ribosome. Sự hiện diện của nhiều ribosome trên bề mặt tạo cho lưới nội chất hạt vẻ ngoài 'có hạt' khi quan sát bằng kính hiển vi điện tử.",
    },

    {
      id: "biology-b01-018",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Bào quan có vai trò biến đổi, phân loại và đóng gói nhiều protein trong tế bào là gì?",
      answers: [
        "Bộ máy Golgi",
        "Nhân",
        "Ty thể",
        "Trung thể",
      ],
      correctAnswer: "Bộ máy Golgi",
      explanation:
        "Đáp án đúng: Bộ máy Golgi. Bộ máy Golgi tiếp nhận nhiều sản phẩm từ lưới nội chất, sau đó biến đổi, phân loại và đóng gói chúng để vận chuyển tới các vị trí thích hợp.",
    },

    /* =====================================================
       LYSOSOME
    ===================================================== */

    {
      id: "biology-b01-019",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Lysosome của tế bào động vật chứa nhiều enzyme có chức năng chính nào?",
      answers: [
        "Phân giải nhiều loại vật chất",
        "Lưu trữ thông tin di truyền",
        "Tạo ánh sáng",
        "Tổng hợp DNA cho toàn cơ thể",
      ],
      correctAnswer: "Phân giải nhiều loại vật chất",
      explanation:
        "Đáp án đúng: Phân giải nhiều loại vật chất. Lysosome chứa các enzyme thủy phân giúp tế bào phân giải nhiều đại phân tử và thành phần tế bào cần được loại bỏ hoặc tái chế.",
    },

    /* =====================================================
       TẾ BÀO THỰC VẬT
    ===================================================== */

    {
      id: "biology-b01-020",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Cấu trúc nào có ở tế bào thực vật nhưng không có ở tế bào động vật điển hình?",
      answers: [
        "Thành tế bào",
        "Màng tế bào",
        "Ribosome",
        "Ty thể",
      ],
      correctAnswer: "Thành tế bào",
      explanation:
        "Đáp án đúng: Thành tế bào. Tế bào thực vật có thành tế bào nằm phía ngoài màng sinh chất, giúp hỗ trợ và bảo vệ tế bào.",
    },

    {
      id: "biology-b01-021",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Thành tế bào thực vật được cấu tạo chủ yếu từ chất nào?",
      answers: [
        "Cellulose",
        "Glycogen",
        "Hemoglobin",
        "Keratin",
      ],
      correctAnswer: "Cellulose",
      explanation:
        "Đáp án đúng: Cellulose. Cellulose là polysaccharide cấu trúc quan trọng tạo nên phần lớn thành tế bào của thực vật.",
    },

    {
      id: "biology-b01-022",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Bào quan thực hiện quang hợp trong tế bào thực vật là gì?",
      answers: [
        "Lục lạp",
        "Ty thể",
        "Ribosome",
        "Nhân",
      ],
      correctAnswer: "Lục lạp",
      explanation:
        "Đáp án đúng: Lục lạp. Lục lạp chứa hệ thống sắc tố quang hợp và là nơi diễn ra quá trình quang hợp ở thực vật.",
    },

    {
      id: "biology-b01-023",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Sắc tố màu xanh quan trọng đối với quá trình quang hợp là gì?",
      answers: [
        "Diệp lục",
        "Melanin",
        "Hemoglobin",
        "Keratin",
      ],
      correctAnswer: "Diệp lục",
      explanation:
        "Đáp án đúng: Diệp lục. Diệp lục hấp thụ năng lượng ánh sáng và đóng vai trò trung tâm trong quá trình quang hợp của thực vật.",
    },

    {
      id: "biology-b01-024",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Không bào trung tâm lớn là đặc điểm nổi bật của loại tế bào nào?",
      answers: [
        "Tế bào thực vật",
        "Tế bào hồng cầu trưởng thành của người",
        "Vi khuẩn",
        "Virus",
      ],
      correctAnswer: "Tế bào thực vật",
      explanation:
        "Đáp án đúng: Tế bào thực vật. Không bào trung tâm có thể chiếm phần lớn thể tích tế bào và góp phần dự trữ chất cũng như duy trì sức trương của tế bào.",
    },

    /* =====================================================
       VẬN CHUYỂN QUA MÀNG
    ===================================================== */

    {
      id: "biology-b01-025",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Sự di chuyển tự phát của các phân tử từ nơi có nồng độ cao tới nơi có nồng độ thấp được gọi là gì?",
      answers: [
        "Khuếch tán",
        "Nguyên phân",
        "Phiên mã",
        "Thụ tinh",
      ],
      correctAnswer: "Khuếch tán",
      explanation:
        "Đáp án đúng: Khuếch tán. Trong khuếch tán thuần, các hạt có xu hướng di chuyển ròng từ vùng có nồng độ cao sang vùng có nồng độ thấp.",
    },

    {
      id: "biology-b01-026",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Sự di chuyển của nước qua màng bán thấm do chênh lệch nồng độ chất tan thường được gọi là gì?",
      answers: [
        "Thẩm thấu",
        "Quang hợp",
        "Nguyên phân",
        "Dịch mã",
      ],
      correctAnswer: "Thẩm thấu",
      explanation:
        "Đáp án đúng: Thẩm thấu. Thẩm thấu là sự di chuyển ròng của nước qua màng có tính thấm chọn lọc do sự khác biệt về thế nước hoặc nồng độ chất tan.",
    },

    {
      id: "biology-b01-027",
      category: "biology",
      topic: "cell",
      difficulty: "hard",
      question:
        "Vận chuyển chủ động qua màng tế bào khác vận chuyển thụ động ở đặc điểm quan trọng nào?",
      answers: [
        "Có thể cần sử dụng năng lượng của tế bào",
        "Luôn chỉ vận chuyển nước",
        "Không liên quan đến protein màng",
        "Chỉ xảy ra ở tế bào thực vật",
      ],
      correctAnswer:
        "Có thể cần sử dụng năng lượng của tế bào",
      explanation:
        "Đáp án đúng: Có thể cần sử dụng năng lượng của tế bào. Vận chuyển chủ động có thể đưa chất ngược chiều gradient điện hóa và thường cần năng lượng, trực tiếp hoặc gián tiếp.",
    },

    /* =====================================================
       CHUYỂN HÓA
    ===================================================== */

    {
      id: "biology-b01-028",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Tổng hợp các phản ứng hóa học diễn ra trong tế bào và cơ thể được gọi chung là gì?",
      answers: [
        "Trao đổi chất",
        "Phản xạ",
        "Tiến hóa",
        "Sinh sản hữu tính",
      ],
      correctAnswer: "Trao đổi chất",
      explanation:
        "Đáp án đúng: Trao đổi chất. Trao đổi chất hay chuyển hóa bao gồm toàn bộ các phản ứng hóa học giúp cơ thể thu nhận, biến đổi và sử dụng vật chất cũng như năng lượng.",
    },

    {
      id: "biology-b01-029",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Protein có tác dụng xúc tác các phản ứng sinh hóa được gọi là gì?",
      answers: [
        "Enzyme",
        "Lipid",
        "Hormone steroid",
        "Cellulose",
      ],
      correctAnswer: "Enzyme",
      explanation:
        "Đáp án đúng: Enzyme. Phần lớn enzyme là protein có khả năng làm tăng tốc độ phản ứng sinh hóa mà không bị tiêu hao như một chất phản ứng thông thường.",
    },

    {
      id: "biology-b01-030",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Enzyme có vai trò chính nào trong tế bào?",
      answers: [
        "Làm tăng tốc độ nhiều phản ứng sinh hóa",
        "Lưu trữ toàn bộ thông tin di truyền",
        "Tạo thành nhiễm sắc thể duy nhất",
        "Ngăn mọi phản ứng hóa học xảy ra",
      ],
      correctAnswer:
        "Làm tăng tốc độ nhiều phản ứng sinh hóa",
      explanation:
        "Đáp án đúng: Làm tăng tốc độ nhiều phản ứng sinh hóa. Enzyme làm giảm năng lượng hoạt hóa cần thiết, nhờ đó nhiều phản ứng sinh học có thể diễn ra đủ nhanh để duy trì sự sống.",
    },

    /* =====================================================
       PHÂN BÀO
    ===================================================== */

    {
      id: "biology-b01-031",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Quá trình tế bào tạo ra tế bào mới được gọi chung là gì?",
      answers: [
        "Phân bào",
        "Quang hợp",
        "Tiêu hóa",
        "Hô hấp ngoài",
      ],
      correctAnswer: "Phân bào",
      explanation:
        "Đáp án đúng: Phân bào. Phân bào giúp sinh vật tăng số lượng tế bào, phát triển, thay thế tế bào và thực hiện các chức năng sinh sản tùy từng loại sinh vật.",
    },

    {
      id: "biology-b01-032",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Nguyên phân ở tế bào cơ thể có vai trò quan trọng nào?",
      answers: [
        "Tăng trưởng và thay thế nhiều tế bào",
        "Tạo ra ánh sáng",
        "Tiêu hóa thức ăn trong dạ dày",
        "Tạo nước từ không khí",
      ],
      correctAnswer:
        "Tăng trưởng và thay thế nhiều tế bào",
      explanation:
        "Đáp án đúng: Tăng trưởng và thay thế nhiều tế bào. Nguyên phân tạo ra các tế bào con có bộ nhiễm sắc thể về cơ bản giống tế bào mẹ, hỗ trợ sự tăng trưởng và sửa chữa mô.",
    },

    {
      id: "biology-b01-033",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Một tế bào mẹ trải qua một lần nguyên phân thông thường tạo ra bao nhiêu tế bào con?",
      answers: [
        "2",
        "1",
        "3",
        "4",
      ],
      correctAnswer: "2",
      explanation:
        "Đáp án đúng: 2. Một lần nguyên phân kết hợp với phân chia tế bào chất thông thường tạo ra hai tế bào con.",
    },

    {
      id: "biology-b01-034",
      category: "biology",
      topic: "cell",
      difficulty: "hard",
      question:
        "Loại phân bào nào có vai trò quan trọng trong việc tạo giao tử ở người?",
      answers: [
        "Giảm phân",
        "Nguyên phân",
        "Phân đôi ở vi khuẩn",
        "Nảy chồi",
      ],
      correctAnswer: "Giảm phân",
      explanation:
        "Đáp án đúng: Giảm phân. Giảm phân làm giảm số lượng nhiễm sắc thể xuống một nửa để tạo các tế bào sinh dục đơn bội phục vụ sinh sản hữu tính.",
    },

    {
      id: "biology-b01-035",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Tế bào sinh dục đực ở người được gọi là gì?",
      answers: [
        "Tinh trùng",
        "Hồng cầu",
        "Bạch cầu",
        "Neuron",
      ],
      correctAnswer: "Tinh trùng",
      explanation:
        "Đáp án đúng: Tinh trùng. Tinh trùng là giao tử đực của người và mang một nửa số nhiễm sắc thể so với phần lớn tế bào cơ thể.",
    },

    {
      id: "biology-b01-036",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Tế bào sinh dục cái ở người được gọi là gì?",
      answers: [
        "Trứng",
        "Tiểu cầu",
        "Neuron",
        "Tế bào cơ",
      ],
      correctAnswer: "Trứng",
      explanation:
        "Đáp án đúng: Trứng. Trứng là giao tử cái ở người và kết hợp với tinh trùng trong quá trình thụ tinh.",
    },

    /* =====================================================
       TỔ CHỨC CƠ THỂ ĐA BÀO
    ===================================================== */

    {
      id: "biology-b01-037",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Nhiều tế bào có cấu tạo và chức năng tương tự phối hợp với nhau tạo thành gì?",
      answers: [
        "Mô",
        "Nguyên tử",
        "Quần thể",
        "Hệ sinh thái",
      ],
      correctAnswer: "Mô",
      explanation:
        "Đáp án đúng: Mô. Trong cơ thể đa bào, nhiều tế bào có đặc điểm và chức năng liên quan có thể tổ chức thành mô.",
    },

    {
      id: "biology-b01-038",
      category: "biology",
      topic: "cell",
      difficulty: "easy",
      question:
        "Nhiều loại mô phối hợp thực hiện một chức năng nhất định tạo thành cấp tổ chức nào?",
      answers: [
        "Cơ quan",
        "Tế bào",
        "Phân tử",
        "Quần thể",
      ],
      correctAnswer: "Cơ quan",
      explanation:
        "Đáp án đúng: Cơ quan. Một cơ quan thường được cấu tạo từ nhiều loại mô phối hợp để thực hiện một hoặc nhiều chức năng cụ thể.",
    },

    {
      id: "biology-b01-039",
      category: "biology",
      topic: "cell",
      difficulty: "medium",
      question:
        "Thứ tự nào đúng từ cấp tổ chức nhỏ đến lớn trong cơ thể người?",
      answers: [
        "Tế bào → mô → cơ quan → hệ cơ quan → cơ thể",
        "Mô → tế bào → cơ thể → cơ quan → hệ cơ quan",
        "Cơ quan → tế bào → mô → cơ thể → hệ cơ quan",
        "Cơ thể → cơ quan → mô → tế bào → hệ cơ quan",
      ],
      correctAnswer:
        "Tế bào → mô → cơ quan → hệ cơ quan → cơ thể",
      explanation:
        "Đáp án đúng: Tế bào → mô → cơ quan → hệ cơ quan → cơ thể. Đây là các cấp tổ chức cơ bản từ nhỏ đến lớn trong cơ thể đa bào như con người.",
    },

    {
      id: "biology-b01-040",
      category: "biology",
      topic: "cell",
      difficulty: "hard",
      question:
        "Nhận định nào mô tả đúng nhất mối quan hệ giữa cấu trúc và chức năng của tế bào?",
      answers: [
        "Cấu trúc của tế bào và các bào quan có liên hệ chặt chẽ với chức năng chúng thực hiện",
        "Mọi loại tế bào đều có cấu trúc hoàn toàn giống nhau",
        "Cấu trúc tế bào không liên quan tới chức năng",
        "Mọi bào quan đều thực hiện chính xác cùng một nhiệm vụ",
      ],
      correctAnswer:
        "Cấu trúc của tế bào và các bào quan có liên hệ chặt chẽ với chức năng chúng thực hiện",
      explanation:
        "Đáp án đúng: Cấu trúc của tế bào và các bào quan có liên hệ chặt chẽ với chức năng chúng thực hiện. Sự chuyên hóa về cấu trúc giúp các loại tế bào và bào quan thực hiện hiệu quả những nhiệm vụ sinh học khác nhau.",
    },
  ];
}
/* =========================================================
   SINH HỌC - BLOCK 2
   CƠ THỂ NGƯỜI

   TIM & TUẦN HOÀN
   → MÁU
   → HÔ HẤP
   → TIÊU HÓA
   → GAN
   → THẬN & BÀI TIẾT
   → NÃO & THẦN KINH
   → GIÁC QUAN
   → XƯƠNG & CƠ
   → DA
   → NỘI TIẾT
   → SINH SẢN
========================================================= */

function generateBiologyBlock2Questions(): QuizQuestion[] {
  return [

    /* =====================================================
       TIM & HỆ TUẦN HOÀN
    ===================================================== */

    {
      id: "biology-b02-001",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan nào có nhiệm vụ bơm máu đi khắp cơ thể người?",
      answers: [
        "Tim",
        "Gan",
        "Phổi",
        "Thận",
      ],
      correctAnswer: "Tim",
      explanation:
        "Đáp án đúng: Tim. Tim là cơ quan trung tâm của hệ tuần hoàn, hoạt động như một máy bơm giúp duy trì dòng máu lưu thông tới các cơ quan và mô trong cơ thể.",
    },

    {
      id: "biology-b02-002",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Tim người bình thường có bao nhiêu ngăn?",
      answers: [
        "4",
        "2",
        "3",
        "5",
      ],
      correctAnswer: "4",
      explanation:
        "Đáp án đúng: 4. Tim người có bốn ngăn gồm tâm nhĩ phải, tâm nhĩ trái, tâm thất phải và tâm thất trái.",
    },

    {
      id: "biology-b02-003",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Ngăn nào của tim bơm máu giàu oxy vào vòng tuần hoàn lớn?",
      answers: [
        "Tâm thất trái",
        "Tâm thất phải",
        "Tâm nhĩ phải",
        "Tâm nhĩ trái",
      ],
      correctAnswer: "Tâm thất trái",
      explanation:
        "Đáp án đúng: Tâm thất trái. Tâm thất trái co bóp đẩy máu giàu oxy vào động mạch chủ để phân phối tới các mô và cơ quan của cơ thể.",
    },

    {
      id: "biology-b02-004",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Ngăn nào của tim bơm máu tới phổi?",
      answers: [
        "Tâm thất phải",
        "Tâm thất trái",
        "Tâm nhĩ trái",
        "Tâm nhĩ phải",
      ],
      correctAnswer: "Tâm thất phải",
      explanation:
        "Đáp án đúng: Tâm thất phải. Tâm thất phải đẩy máu qua động mạch phổi tới phổi để thực hiện quá trình trao đổi khí.",
    },

    {
      id: "biology-b02-005",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Loại mạch máu nào nói chung đưa máu từ tim đi?",
      answers: [
        "Động mạch",
        "Tĩnh mạch",
        "Mao mạch",
        "Ống bạch huyết",
      ],
      correctAnswer: "Động mạch",
      explanation:
        "Đáp án đúng: Động mạch. Động mạch là các mạch dẫn máu từ tim tới các mô hoặc cơ quan, không phải lúc nào cũng chứa máu giàu oxy.",
    },

    {
      id: "biology-b02-006",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Loại mạch máu nào nói chung đưa máu trở về tim?",
      answers: [
        "Tĩnh mạch",
        "Động mạch",
        "Mao mạch",
        "Khí quản",
      ],
      correctAnswer: "Tĩnh mạch",
      explanation:
        "Đáp án đúng: Tĩnh mạch. Tĩnh mạch có chức năng đưa máu từ các mô và cơ quan trở về tim.",
    },

    {
      id: "biology-b02-007",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Mạch máu rất nhỏ, nơi diễn ra phần lớn sự trao đổi chất giữa máu và mô là gì?",
      answers: [
        "Mao mạch",
        "Động mạch chủ",
        "Tĩnh mạch chủ",
        "Động mạch phổi",
      ],
      correctAnswer: "Mao mạch",
      explanation:
        "Đáp án đúng: Mao mạch. Thành mao mạch rất mỏng, tạo điều kiện cho oxy, carbon dioxide, chất dinh dưỡng và nhiều chất khác trao đổi giữa máu và các mô.",
    },

    {
      id: "biology-b02-008",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Động mạch lớn nhất trong cơ thể người là gì?",
      answers: [
        "Động mạch chủ",
        "Động mạch phổi",
        "Động mạch cảnh",
        "Động mạch vành",
      ],
      correctAnswer: "Động mạch chủ",
      explanation:
        "Đáp án đúng: Động mạch chủ. Động mạch chủ nhận máu từ tâm thất trái và phân phối máu vào hệ thống động mạch của vòng tuần hoàn lớn.",
    },

    /* =====================================================
       MÁU
    ===================================================== */

    {
      id: "biology-b02-009",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Thành phần nào của máu có vai trò chính trong vận chuyển oxy?",
      answers: [
        "Hồng cầu",
        "Bạch cầu",
        "Tiểu cầu",
        "Tế bào xương",
      ],
      correctAnswer: "Hồng cầu",
      explanation:
        "Đáp án đúng: Hồng cầu. Hồng cầu chứa hemoglobin, một protein có khả năng liên kết và vận chuyển oxy từ phổi tới các mô.",
    },

    {
      id: "biology-b02-010",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Sắc tố protein giúp hồng cầu vận chuyển oxy có tên là gì?",
      answers: [
        "Hemoglobin",
        "Melanin",
        "Keratin",
        "Insulin",
      ],
      correctAnswer: "Hemoglobin",
      explanation:
        "Đáp án đúng: Hemoglobin. Hemoglobin chứa sắt và có khả năng liên kết thuận nghịch với oxy, nhờ đó hồng cầu thực hiện hiệu quả chức năng vận chuyển khí.",
    },

    {
      id: "biology-b02-011",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Thành phần nào của máu đóng vai trò quan trọng trong hệ miễn dịch?",
      answers: [
        "Bạch cầu",
        "Hồng cầu",
        "Tiểu cầu",
        "Men răng",
      ],
      correctAnswer: "Bạch cầu",
      explanation:
        "Đáp án đúng: Bạch cầu. Bạch cầu gồm nhiều loại tế bào khác nhau tham gia nhận diện, tiêu diệt hoặc kiểm soát các tác nhân có khả năng gây bệnh.",
    },

    {
      id: "biology-b02-012",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Tiểu cầu có vai trò đặc biệt quan trọng trong quá trình nào?",
      answers: [
        "Đông máu",
        "Tiêu hóa",
        "Trao đổi khí",
        "Nhìn",
      ],
      correctAnswer: "Đông máu",
      explanation:
        "Đáp án đúng: Đông máu. Tiểu cầu tham gia hình thành nút tiểu cầu và hỗ trợ các phản ứng đông máu nhằm hạn chế mất máu khi mạch máu bị tổn thương.",
    },

    {
      id: "biology-b02-013",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Phần chất lỏng chiếm tỷ lệ lớn trong máu được gọi là gì?",
      answers: [
        "Huyết tương",
        "Hemoglobin",
        "Tủy xương",
        "Bạch huyết cầu",
      ],
      correctAnswer: "Huyết tương",
      explanation:
        "Đáp án đúng: Huyết tương. Huyết tương chủ yếu là nước và chứa nhiều chất hòa tan như protein, ion, chất dinh dưỡng, hormone và các sản phẩm chuyển hóa.",
    },

    {
      id: "biology-b02-014",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Ở người trưởng thành, phần lớn tế bào máu được tạo ra tại đâu?",
      answers: [
        "Tủy xương đỏ",
        "Dạ dày",
        "Tuyến giáp",
        "Túi mật",
      ],
      correctAnswer: "Tủy xương đỏ",
      explanation:
        "Đáp án đúng: Tủy xương đỏ. Tủy xương đỏ chứa các tế bào gốc tạo máu, từ đó hình thành hồng cầu, nhiều loại bạch cầu và tế bào tiền thân tạo tiểu cầu.",
    },

    /* =====================================================
       HỆ HÔ HẤP
    ===================================================== */

    {
      id: "biology-b02-015",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan chính thực hiện trao đổi khí với môi trường ở người là gì?",
      answers: [
        "Phổi",
        "Tim",
        "Gan",
        "Thận",
      ],
      correctAnswer: "Phổi",
      explanation:
        "Đáp án đúng: Phổi. Phổi là cơ quan chính của hệ hô hấp, nơi oxy từ không khí được đưa vào máu và carbon dioxide được loại khỏi máu.",
    },

    {
      id: "biology-b02-016",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Cấu trúc nhỏ trong phổi, nơi diễn ra trao đổi khí trực tiếp với mao mạch là gì?",
      answers: [
        "Phế nang",
        "Khí quản",
        "Thanh quản",
        "Khoang mũi",
      ],
      correctAnswer: "Phế nang",
      explanation:
        "Đáp án đúng: Phế nang. Các phế nang có thành rất mỏng và được bao quanh bởi mạng lưới mao mạch dày đặc, tạo diện tích lớn cho quá trình trao đổi khí.",
    },

    {
      id: "biology-b02-017",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Khí nào cần thiết cho phần lớn quá trình hô hấp tế bào hiếu khí ở người?",
      answers: [
        "Oxy",
        "Nitơ",
        "Heli",
        "Hydro",
      ],
      correctAnswer: "Oxy",
      explanation:
        "Đáp án đúng: Oxy. Oxy được tế bào sử dụng trong hô hấp hiếu khí để khai thác năng lượng từ các chất dinh dưỡng và tạo ATP.",
    },

    {
      id: "biology-b02-018",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Khí thải quan trọng được cơ thể đưa từ máu tới phổi để thở ra là gì?",
      answers: [
        "Carbon dioxide",
        "Oxy",
        "Heli",
        "Hydro",
      ],
      correctAnswer: "Carbon dioxide",
      explanation:
        "Đáp án đúng: Carbon dioxide. CO₂ được tạo ra trong quá trình chuyển hóa của tế bào, được máu vận chuyển tới phổi và thải ra ngoài qua hô hấp.",
    },

    {
      id: "biology-b02-019",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Cơ nào đóng vai trò đặc biệt quan trọng trong hoạt động hít vào và thở ra?",
      answers: [
        "Cơ hoành",
        "Cơ nhị đầu",
        "Cơ tam đầu",
        "Cơ mông",
      ],
      correctAnswer: "Cơ hoành",
      explanation:
        "Đáp án đúng: Cơ hoành. Cơ hoành thay đổi hình dạng và vị trí, làm thay đổi thể tích lồng ngực và góp phần tạo chênh lệch áp suất giúp không khí đi vào hoặc ra khỏi phổi.",
    },

    /* =====================================================
       HỆ TIÊU HÓA
    ===================================================== */

    {
      id: "biology-b02-020",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Quá trình biến đổi thức ăn thành các chất cơ thể có thể hấp thu và sử dụng được gọi là gì?",
      answers: [
        "Tiêu hóa",
        "Tuần hoàn",
        "Bài tiết",
        "Thụ tinh",
      ],
      correctAnswer: "Tiêu hóa",
      explanation:
        "Đáp án đúng: Tiêu hóa. Quá trình tiêu hóa gồm các biến đổi cơ học và hóa học giúp phân giải thức ăn thành những thành phần có thể được cơ thể hấp thu.",
    },

    {
      id: "biology-b02-021",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Quá trình tiêu hóa thức ăn ở người bắt đầu chủ yếu tại đâu?",
      answers: [
        "Miệng",
        "Dạ dày",
        "Ruột già",
        "Gan",
      ],
      correctAnswer: "Miệng",
      explanation:
        "Đáp án đúng: Miệng. Tại miệng, thức ăn được răng nghiền nhỏ và trộn với nước bọt; enzyme amylase nước bọt cũng bắt đầu tiêu hóa một phần tinh bột.",
    },

    {
      id: "biology-b02-022",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Enzyme amylase trong nước bọt tham gia tiêu hóa chủ yếu chất nào?",
      answers: [
        "Tinh bột",
        "Protein",
        "DNA",
        "Khoáng chất",
      ],
      correctAnswer: "Tinh bột",
      explanation:
        "Đáp án đúng: Tinh bột. Amylase nước bọt bắt đầu quá trình thủy phân tinh bột thành các carbohydrate có kích thước nhỏ hơn.",
    },

    {
      id: "biology-b02-023",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan nào chứa thức ăn sau khi thức ăn đi qua thực quản?",
      answers: [
        "Dạ dày",
        "Phổi",
        "Thận",
        "Khí quản",
      ],
      correctAnswer: "Dạ dày",
      explanation:
        "Đáp án đúng: Dạ dày. Thức ăn từ thực quản đi vào dạ dày, nơi nó được nhào trộn và tiếp tục tiêu hóa trong môi trường có tính acid.",
    },

    {
      id: "biology-b02-024",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Phần lớn quá trình hấp thu các chất dinh dưỡng diễn ra tại cơ quan nào?",
      answers: [
        "Ruột non",
        "Dạ dày",
        "Thực quản",
        "Ruột già",
      ],
      correctAnswer: "Ruột non",
      explanation:
        "Đáp án đúng: Ruột non. Ruột non có diện tích hấp thu rất lớn nhờ các nếp gấp, lông ruột và vi nhung mao, giúp hấp thu hiệu quả các chất dinh dưỡng.",
    },

    {
      id: "biology-b02-025",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Ruột già có vai trò quan trọng nào?",
      answers: [
        "Hấp thu nước và điện giải còn lại",
        "Bơm máu",
        "Trao đổi oxy",
        "Tạo nước tiểu",
      ],
      correctAnswer:
        "Hấp thu nước và điện giải còn lại",
      explanation:
        "Đáp án đúng: Hấp thu nước và điện giải còn lại. Ruột già tiếp tục hấp thu nước và một số chất điện giải, đồng thời góp phần hình thành và lưu giữ phân.",
    },

    /* =====================================================
       GAN - TỤY - MẬT
    ===================================================== */

    {
      id: "biology-b02-026",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan nội tạng lớn nhất trong cơ thể người là gì?",
      answers: [
        "Gan",
        "Tim",
        "Thận",
        "Tụy",
      ],
      correctAnswer: "Gan",
      explanation:
        "Đáp án đúng: Gan. Gan là cơ quan nội tạng lớn nhất của cơ thể người và thực hiện rất nhiều chức năng quan trọng liên quan đến chuyển hóa, dự trữ và xử lý các chất.",
    },

    {
      id: "biology-b02-027",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Gan sản xuất chất nào hỗ trợ quá trình tiêu hóa chất béo?",
      answers: [
        "Mật",
        "Insulin",
        "Nước tiểu",
        "Nước mắt",
      ],
      correctAnswer: "Mật",
      explanation:
        "Đáp án đúng: Mật. Gan sản xuất dịch mật chứa muối mật giúp nhũ tương hóa chất béo, tạo điều kiện thuận lợi cho quá trình tiêu hóa và hấp thu lipid.",
    },

    {
      id: "biology-b02-028",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Túi mật có chức năng chính nào?",
      answers: [
        "Dự trữ và cô đặc dịch mật",
        "Sản xuất hồng cầu ở người trưởng thành",
        "Bơm máu",
        "Lọc không khí",
      ],
      correctAnswer: "Dự trữ và cô đặc dịch mật",
      explanation:
        "Đáp án đúng: Dự trữ và cô đặc dịch mật. Mật được gan sản xuất, sau đó có thể được lưu trữ và cô đặc trong túi mật trước khi được giải phóng vào ruột non.",
    },

    {
      id: "biology-b02-029",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Cơ quan nào vừa tiết enzyme tiêu hóa vừa sản xuất các hormone như insulin?",
      answers: [
        "Tụy",
        "Tim",
        "Lách",
        "Khí quản",
      ],
      correctAnswer: "Tụy",
      explanation:
        "Đáp án đúng: Tụy. Tụy vừa có chức năng ngoại tiết, sản xuất dịch chứa enzyme tiêu hóa, vừa có chức năng nội tiết với các hormone quan trọng như insulin và glucagon.",
    },

    /* =====================================================
       THẬN & HỆ BÀI TIẾT
    ===================================================== */

    {
      id: "biology-b02-030",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan nào có vai trò chính trong việc tạo nước tiểu?",
      answers: [
        "Thận",
        "Phổi",
        "Tim",
        "Dạ dày",
      ],
      correctAnswer: "Thận",
      explanation:
        "Đáp án đúng: Thận. Thận lọc máu, điều chỉnh thành phần dịch cơ thể và tạo nước tiểu để loại bỏ nhiều sản phẩm chuyển hóa.",
    },

    {
      id: "biology-b02-031",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Người bình thường thường có bao nhiêu quả thận?",
      answers: [
        "2",
        "1",
        "3",
        "4",
      ],
      correctAnswer: "2",
      explanation:
        "Đáp án đúng: 2. Phần lớn con người có hai quả thận nằm ở phía sau khoang bụng, hai bên cột sống.",
    },

    {
      id: "biology-b02-032",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Đơn vị cấu tạo và chức năng cơ bản của thận được gọi là gì?",
      answers: [
        "Nephron",
        "Neuron",
        "Phế nang",
        "Nhung mao",
      ],
      correctAnswer: "Nephron",
      explanation:
        "Đáp án đúng: Nephron. Mỗi quả thận chứa rất nhiều nephron thực hiện các quá trình lọc, tái hấp thu và bài tiết để góp phần hình thành nước tiểu.",
    },

    {
      id: "biology-b02-033",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Nước tiểu từ thận được dẫn xuống bàng quang qua cấu trúc nào?",
      answers: [
        "Niệu quản",
        "Niệu đạo",
        "Thực quản",
        "Khí quản",
      ],
      correctAnswer: "Niệu quản",
      explanation:
        "Đáp án đúng: Niệu quản. Hai niệu quản dẫn nước tiểu từ hai quả thận xuống bàng quang để lưu trữ.",
    },

    {
      id: "biology-b02-034",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan nào lưu trữ nước tiểu trước khi được thải ra ngoài?",
      answers: [
        "Bàng quang",
        "Thận",
        "Gan",
        "Ruột non",
      ],
      correctAnswer: "Bàng quang",
      explanation:
        "Đáp án đúng: Bàng quang. Bàng quang là một cơ quan rỗng có khả năng giãn để chứa nước tiểu trước khi cơ thể bài xuất ra ngoài.",
    },

    /* =====================================================
       NÃO & HỆ THẦN KINH
    ===================================================== */

    {
      id: "biology-b02-035",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan trung tâm quan trọng nhất của hệ thần kinh người là gì?",
      answers: [
        "Não",
        "Gan",
        "Thận",
        "Dạ dày",
      ],
      correctAnswer: "Não",
      explanation:
        "Đáp án đúng: Não. Não tiếp nhận và xử lý lượng lớn thông tin, đồng thời tham gia điều khiển nhiều hoạt động của cơ thể.",
    },

    {
      id: "biology-b02-036",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Tế bào chuyên hóa quan trọng trong việc tiếp nhận và truyền tín hiệu thần kinh được gọi là gì?",
      answers: [
        "Neuron",
        "Hồng cầu",
        "Tế bào mỡ",
        "Tế bào xương",
      ],
      correctAnswer: "Neuron",
      explanation:
        "Đáp án đúng: Neuron. Neuron hay tế bào thần kinh có cấu trúc chuyên hóa để tiếp nhận, xử lý và truyền tín hiệu trong hệ thần kinh.",
    },

    {
      id: "biology-b02-037",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Não và tủy sống tạo thành bộ phận nào của hệ thần kinh?",
      answers: [
        "Hệ thần kinh trung ương",
        "Hệ tiêu hóa",
        "Hệ tuần hoàn",
        "Hệ nội tiết",
      ],
      correctAnswer: "Hệ thần kinh trung ương",
      explanation:
        "Đáp án đúng: Hệ thần kinh trung ương. Não và tủy sống là hai thành phần chính của hệ thần kinh trung ương.",
    },

    {
      id: "biology-b02-038",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Phần nào của não đặc biệt quan trọng đối với khả năng phối hợp vận động và giữ thăng bằng?",
      answers: [
        "Tiểu não",
        "Tuyến yên",
        "Tuyến giáp",
        "Hành tá tràng",
      ],
      correctAnswer: "Tiểu não",
      explanation:
        "Đáp án đúng: Tiểu não. Tiểu não đóng vai trò quan trọng trong phối hợp các động tác, điều chỉnh tư thế và duy trì thăng bằng.",
    },

    {
      id: "biology-b02-039",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Phần lớn hoạt động tư duy, trí nhớ và xử lý thông tin phức tạp liên quan mạnh đến phần nào của não?",
      answers: [
        "Đại não",
        "Tủy xương",
        "Tuyến giáp",
        "Tủy thận",
      ],
      correctAnswer: "Đại não",
      explanation:
        "Đáp án đúng: Đại não. Đặc biệt, vỏ đại não tham gia nhiều chức năng cấp cao như nhận thức, ngôn ngữ, lập kế hoạch, học tập và trí nhớ.",
    },

    {
      id: "biology-b02-040",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Phản xạ giúp cơ thể có đặc điểm quan trọng nào?",
      answers: [
        "Phản ứng nhanh trước một số kích thích",
        "Ngừng hoàn toàn hoạt động thần kinh",
        "Không bao giờ phản ứng với môi trường",
        "Thay đổi nhóm máu",
      ],
      correctAnswer:
        "Phản ứng nhanh trước một số kích thích",
      explanation:
        "Đáp án đúng: Phản ứng nhanh trước một số kích thích. Phản xạ là đáp ứng của cơ thể thông qua hệ thần kinh và có thể giúp cơ thể phản ứng nhanh trước những thay đổi của môi trường.",
    },

    /* =====================================================
       GIÁC QUAN
    ===================================================== */

    {
      id: "biology-b02-041",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan cảm giác chủ yếu giúp con người nhìn là gì?",
      answers: [
        "Mắt",
        "Tai",
        "Mũi",
        "Lưỡi",
      ],
      correctAnswer: "Mắt",
      explanation:
        "Đáp án đúng: Mắt. Mắt tiếp nhận ánh sáng và biến đổi thông tin ánh sáng thành tín hiệu thần kinh để não xử lý thành hình ảnh.",
    },

    {
      id: "biology-b02-042",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Cấu trúc nào trong mắt chứa các tế bào cảm thụ ánh sáng?",
      answers: [
        "Võng mạc",
        "Giác mạc",
        "Mống mắt",
        "Thủy dịch",
      ],
      correctAnswer: "Võng mạc",
      explanation:
        "Đáp án đúng: Võng mạc. Võng mạc chứa các tế bào que và tế bào nón có khả năng tiếp nhận ánh sáng và chuyển nó thành tín hiệu thần kinh.",
    },

    {
      id: "biology-b02-043",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan nào đảm nhiệm chức năng nghe?",
      answers: [
        "Tai",
        "Mắt",
        "Da",
        "Lưỡi",
      ],
      correctAnswer: "Tai",
      explanation:
        "Đáp án đúng: Tai. Tai tiếp nhận sóng âm và thông qua các cấu trúc chuyên hóa chuyển dao động âm thanh thành tín hiệu thần kinh.",
    },

    {
      id: "biology-b02-044",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Ngoài chức năng nghe, tai trong còn đóng vai trò quan trọng trong chức năng nào?",
      answers: [
        "Giữ thăng bằng",
        "Tiêu hóa protein",
        "Tạo hồng cầu",
        "Lọc máu",
      ],
      correctAnswer: "Giữ thăng bằng",
      explanation:
        "Đáp án đúng: Giữ thăng bằng. Hệ tiền đình trong tai trong cung cấp thông tin về chuyển động và vị trí của đầu, góp phần duy trì thăng bằng.",
    },

    {
      id: "biology-b02-045",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan cảm giác chủ yếu giúp nhận biết mùi là gì?",
      answers: [
        "Mũi",
        "Tai",
        "Mắt",
        "Tim",
      ],
      correctAnswer: "Mũi",
      explanation:
        "Đáp án đúng: Mũi. Các thụ thể khứu giác trong khoang mũi nhận biết nhiều phân tử hóa học trong không khí và truyền tín hiệu tới não.",
    },

    /* =====================================================
       HỆ XƯƠNG
    ===================================================== */

    {
      id: "biology-b02-046",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Một người trưởng thành điển hình có khoảng bao nhiêu xương?",
      answers: [
        "206",
        "106",
        "306",
        "406",
      ],
      correctAnswer: "206",
      explanation:
        "Đáp án đúng: 206. Bộ xương của người trưởng thành điển hình thường được tính gồm 206 xương, mặc dù số lượng có thể có một số biến thể giữa các cá nhân.",
    },

    {
      id: "biology-b02-047",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Xương sọ có chức năng bảo vệ chủ yếu cơ quan nào?",
      answers: [
        "Não",
        "Tim",
        "Gan",
        "Thận",
      ],
      correctAnswer: "Não",
      explanation:
        "Đáp án đúng: Não. Hộp sọ tạo thành cấu trúc cứng bao quanh và bảo vệ não trước nhiều tác động cơ học từ bên ngoài.",
    },

    {
      id: "biology-b02-048",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Lồng ngực giúp bảo vệ chủ yếu những cơ quan nào?",
      answers: [
        "Tim và phổi",
        "Não và mắt",
        "Thận và bàng quang",
        "Dạ dày và ruột già בלבד",
      ],
      correctAnswer: "Tim và phổi",
      explanation:
        "Đáp án đúng: Tim và phổi. Xương sườn, xương ức và các cấu trúc liên quan tạo thành lồng ngực giúp bảo vệ các cơ quan quan trọng, đặc biệt là tim và phổi.",
    },

    {
      id: "biology-b02-049",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Nơi hai hay nhiều xương gặp nhau được gọi là gì?",
      answers: [
        "Khớp",
        "Gân",
        "Cơ",
        "Neuron",
      ],
      correctAnswer: "Khớp",
      explanation:
        "Đáp án đúng: Khớp. Khớp là vị trí tiếp nối giữa các xương và tùy loại khớp có thể cho phép mức độ vận động khác nhau.",
    },

    {
      id: "biology-b02-050",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Dây chằng thường có chức năng nối cấu trúc nào với cấu trúc nào?",
      answers: [
        "Xương với xương",
        "Cơ với xương",
        "Da với tóc",
        "Neuron với hồng cầu",
      ],
      correctAnswer: "Xương với xương",
      explanation:
        "Đáp án đúng: Xương với xương. Dây chằng là mô liên kết bền chắc giúp liên kết các xương tại khớp và góp phần ổn định khớp.",
    },

    /* =====================================================
       HỆ CƠ
    ===================================================== */

    {
      id: "biology-b02-051",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Loại mô nào tạo lực giúp nhiều bộ phận cơ thể chuyển động?",
      answers: [
        "Mô cơ",
        "Mô thần kinh",
        "Mô biểu bì",
        "Mô máu",
      ],
      correctAnswer: "Mô cơ",
      explanation:
        "Đáp án đúng: Mô cơ. Các tế bào cơ có khả năng co, tạo lực để thực hiện nhiều dạng vận động của cơ thể và các cơ quan.",
    },

    {
      id: "biology-b02-052",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Gân thường có chức năng nối gì với xương?",
      answers: [
        "Cơ",
        "Hồng cầu",
        "Dây thần kinh",
        "Mạch máu",
      ],
      correctAnswer: "Cơ",
      explanation:
        "Đáp án đúng: Cơ. Gân là mô liên kết chắc giúp truyền lực từ cơ tới xương, nhờ đó sự co cơ có thể làm xương chuyển động.",
    },

    {
      id: "biology-b02-053",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Cơ tim được tìm thấy chủ yếu ở đâu?",
      answers: [
        "Thành tim",
        "Da",
        "Xương sọ",
        "Gan",
      ],
      correctAnswer: "Thành tim",
      explanation:
        "Đáp án đúng: Thành tim. Cơ tim là loại mô cơ chuyên hóa tạo nên phần lớn thành tim và co bóp nhịp nhàng để bơm máu.",
    },

    {
      id: "biology-b02-054",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Loại cơ nào chủ yếu tạo ra các chuyển động có ý thức của tay và chân?",
      answers: [
        "Cơ xương",
        "Cơ tim",
        "Cơ trơn",
        "Cơ mống mắt בלבד",
      ],
      correctAnswer: "Cơ xương",
      explanation:
        "Đáp án đúng: Cơ xương. Cơ xương thường gắn với xương qua gân và chịu sự điều khiển có ý thức trong nhiều hoạt động vận động.",
    },

    /* =====================================================
       DA
    ===================================================== */

    {
      id: "biology-b02-055",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan lớn nhất của cơ thể người xét theo diện tích bề mặt là gì?",
      answers: [
        "Da",
        "Gan",
        "Phổi",
        "Não",
      ],
      correctAnswer: "Da",
      explanation:
        "Đáp án đúng: Da. Da bao phủ bề mặt cơ thể và được xem là cơ quan lớn nhất của con người, đảm nhiệm nhiều chức năng bảo vệ và điều hòa.",
    },

    {
      id: "biology-b02-056",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Một chức năng quan trọng của da là gì?",
      answers: [
        "Tạo hàng rào bảo vệ cơ thể",
        "Bơm máu tới phổi",
        "Sản xuất nước tiểu",
        "Tiêu hóa toàn bộ thức ăn",
      ],
      correctAnswer: "Tạo hàng rào bảo vệ cơ thể",
      explanation:
        "Đáp án đúng: Tạo hàng rào bảo vệ cơ thể. Da giúp hạn chế mất nước và bảo vệ các mô bên trong trước nhiều tác động vật lý, hóa học và sinh học.",
    },

    {
      id: "biology-b02-057",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Việc tiết mồ hôi có thể giúp cơ thể thực hiện chức năng nào?",
      answers: [
        "Điều hòa nhiệt độ",
        "Tạo hồng cầu",
        "Bơm máu",
        "Tạo mật",
      ],
      correctAnswer: "Điều hòa nhiệt độ",
      explanation:
        "Đáp án đúng: Điều hòa nhiệt độ. Khi mồ hôi bay hơi khỏi bề mặt da, nhiệt được lấy khỏi cơ thể, góp phần làm mát cơ thể.",
    },

    {
      id: "biology-b02-058",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Sắc tố đóng vai trò quan trọng trong màu da, tóc và mắt của con người là gì?",
      answers: [
        "Melanin",
        "Hemoglobin",
        "Insulin",
        "Cellulose",
      ],
      correctAnswer: "Melanin",
      explanation:
        "Đáp án đúng: Melanin. Melanin là nhóm sắc tố được tạo bởi các tế bào chuyên hóa và đóng vai trò quan trọng trong màu sắc của da, tóc và mắt.",
    },

    /* =====================================================
       RĂNG
    ===================================================== */

    {
      id: "biology-b02-059",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Một người trưởng thành có đầy đủ răng, bao gồm cả răng khôn, thường có bao nhiêu chiếc răng?",
      answers: [
        "32",
        "20",
        "24",
        "28",
      ],
      correctAnswer: "32",
      explanation:
        "Đáp án đúng: 32. Bộ răng vĩnh viễn đầy đủ của người trưởng thành thường gồm 32 răng khi tính cả bốn răng khôn.",
    },

    {
      id: "biology-b02-060",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Răng cửa có chức năng chính nào khi ăn?",
      answers: [
        "Cắn và cắt thức ăn",
        "Bơm máu",
        "Trao đổi khí",
        "Lọc máu",
      ],
      correctAnswer: "Cắn và cắt thức ăn",
      explanation:
        "Đáp án đúng: Cắn và cắt thức ăn. Hình dạng tương đối sắc của răng cửa phù hợp với chức năng cắn và cắt thức ăn thành các phần nhỏ hơn.",
    },

    /* =====================================================
       HỆ NỘI TIẾT
    ===================================================== */

    {
      id: "biology-b02-061",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Các chất truyền tin hóa học do tuyến nội tiết tiết vào máu được gọi là gì?",
      answers: [
        "Hormone",
        "Kháng nguyên",
        "Vitamin",
        "Khoáng chất",
      ],
      correctAnswer: "Hormone",
      explanation:
        "Đáp án đúng: Hormone. Hormone là các chất truyền tin hóa học được tiết ra với lượng nhỏ và tác động tới các tế bào hoặc cơ quan đích có thụ thể phù hợp.",
    },

    {
      id: "biology-b02-062",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Hormone insulin được sản xuất chủ yếu bởi cơ quan nào?",
      answers: [
        "Tụy",
        "Tim",
        "Phổi",
        "Lách",
      ],
      correctAnswer: "Tụy",
      explanation:
        "Đáp án đúng: Tụy. Các tế bào beta trong đảo tụy sản xuất insulin, hormone có vai trò quan trọng trong điều hòa nồng độ glucose trong máu.",
    },

    {
      id: "biology-b02-063",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Insulin có tác dụng quan trọng nào đối với đường huyết?",
      answers: [
        "Góp phần làm giảm nồng độ glucose trong máu",
        "Luôn làm glucose máu tăng mạnh",
        "Ngăn tế bào sử dụng glucose",
        "Biến toàn bộ glucose thành protein ngay lập tức",
      ],
      correctAnswer:
        "Góp phần làm giảm nồng độ glucose trong máu",
      explanation:
        "Đáp án đúng: Góp phần làm giảm nồng độ glucose trong máu. Insulin thúc đẩy nhiều tế bào thu nhận glucose và hỗ trợ quá trình dự trữ glucose dưới các dạng thích hợp.",
    },

    {
      id: "biology-b02-064",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Tuyến giáp nằm chủ yếu ở khu vực nào của cơ thể?",
      answers: [
        "Phía trước vùng cổ",
        "Trong hộp sọ",
        "Trong bàn chân",
        "Trong cánh tay",
      ],
      correctAnswer: "Phía trước vùng cổ",
      explanation:
        "Đáp án đúng: Phía trước vùng cổ. Tuyến giáp nằm ở vùng cổ phía trước khí quản và sản xuất các hormone có vai trò quan trọng trong điều hòa chuyển hóa.",
    },

    {
      id: "biology-b02-065",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Tuyến nội tiết nhỏ nằm ở đáy não và có vai trò điều hòa hoạt động của nhiều tuyến nội tiết khác là gì?",
      answers: [
        "Tuyến yên",
        "Tuyến nước bọt",
        "Tuyến lệ",
        "Tuyến mồ hôi",
      ],
      correctAnswer: "Tuyến yên",
      explanation:
        "Đáp án đúng: Tuyến yên. Tuyến yên sản xuất nhiều hormone điều hòa tăng trưởng, sinh sản và hoạt động của một số tuyến nội tiết khác.",
    },

    /* =====================================================
       SINH SẢN
    ===================================================== */

    {
      id: "biology-b02-066",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Giao tử đực của người được gọi là gì?",
      answers: [
        "Tinh trùng",
        "Trứng",
        "Hợp tử",
        "Phôi",
      ],
      correctAnswer: "Tinh trùng",
      explanation:
        "Đáp án đúng: Tinh trùng. Tinh trùng là tế bào sinh dục đực và mang một bộ nhiễm sắc thể đơn bội.",
    },

    {
      id: "biology-b02-067",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Giao tử cái của người được gọi là gì?",
      answers: [
        "Trứng",
        "Tinh trùng",
        "Hồng cầu",
        "Neuron",
      ],
      correctAnswer: "Trứng",
      explanation:
        "Đáp án đúng: Trứng. Trứng là giao tử cái và mang một bộ nhiễm sắc thể đơn bội.",
    },

    {
      id: "biology-b02-068",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Sự kết hợp giữa tinh trùng và trứng được gọi là gì?",
      answers: [
        "Thụ tinh",
        "Nguyên phân",
        "Hô hấp",
        "Bài tiết",
      ],
      correctAnswer: "Thụ tinh",
      explanation:
        "Đáp án đúng: Thụ tinh. Trong quá trình thụ tinh, vật chất di truyền từ tinh trùng và trứng kết hợp, tạo nên hợp tử.",
    },

    {
      id: "biology-b02-069",
      category: "biology",
      topic: "human",
      difficulty: "medium",
      question:
        "Tế bào đầu tiên hình thành sau khi tinh trùng kết hợp với trứng được gọi là gì?",
      answers: [
        "Hợp tử",
        "Hồng cầu",
        "Neuron",
        "Tiểu cầu",
      ],
      correctAnswer: "Hợp tử",
      explanation:
        "Đáp án đúng: Hợp tử. Hợp tử là tế bào lưỡng bội hình thành sau thụ tinh và sau đó trải qua nhiều lần phân chia trong quá trình phát triển phôi.",
    },

    {
      id: "biology-b02-070",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan nào trong hệ sinh sản nữ là nơi thai nhi phát triển trong thai kỳ?",
      answers: [
        "Tử cung",
        "Buồng trứng",
        "Thận",
        "Tụy",
      ],
      correctAnswer: "Tử cung",
      explanation:
        "Đáp án đúng: Tử cung. Sau khi phôi làm tổ thành công, tử cung cung cấp môi trường để phôi và thai tiếp tục phát triển trong thai kỳ.",
    },

    {
      id: "biology-b02-071",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan nào trong hệ sinh sản nữ sản xuất tế bào trứng?",
      answers: [
        "Buồng trứng",
        "Tử cung",
        "Bàng quang",
        "Tuyến giáp",
      ],
      correctAnswer: "Buồng trứng",
      explanation:
        "Đáp án đúng: Buồng trứng. Buồng trứng chứa các nang noãn và có vai trò trong sự phát triển của tế bào trứng, đồng thời sản xuất nhiều hormone sinh dục.",
    },

    {
      id: "biology-b02-072",
      category: "biology",
      topic: "human",
      difficulty: "easy",
      question:
        "Cơ quan sinh sản nam nào sản xuất tinh trùng?",
      answers: [
        "Tinh hoàn",
        "Tuyến giáp",
        "Thận",
        "Tuyến yên",
      ],
      correctAnswer: "Tinh hoàn",
      explanation:
        "Đáp án đúng: Tinh hoàn. Tinh hoàn là cơ quan sinh sản nam có chức năng tạo tinh trùng và sản xuất các hormone sinh dục, đặc biệt là testosterone.",
    },

    /* =====================================================
       CÂU TỔNG HỢP
    ===================================================== */

    {
      id: "biology-b02-073",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Thứ tự nào mô tả đúng đường đi cơ bản của không khí khi hít vào?",
      answers: [
        "Mũi/miệng → khí quản → phế quản → phế nang",
        "Phế nang → mũi → khí quản → phế quản",
        "Khí quản → tim → phế nang → dạ dày",
        "Mũi → thực quản → dạ dày → phổi",
      ],
      correctAnswer:
        "Mũi/miệng → khí quản → phế quản → phế nang",
      explanation:
        "Đáp án đúng: Mũi/miệng → khí quản → phế quản → phế nang. Không khí đi qua hệ thống đường dẫn khí trước khi tới các phế nang, nơi diễn ra trao đổi khí với máu.",
    },

    {
      id: "biology-b02-074",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Thứ tự nào mô tả đúng đường đi của nước tiểu sau khi được tạo thành ở thận?",
      answers: [
        "Thận → niệu quản → bàng quang → niệu đạo",
        "Thận → niệu đạo → niệu quản → bàng quang",
        "Bàng quang → thận → niệu quản → niệu đạo",
        "Thận → thực quản → bàng quang → niệu đạo",
      ],
      correctAnswer:
        "Thận → niệu quản → bàng quang → niệu đạo",
      explanation:
        "Đáp án đúng: Thận → niệu quản → bàng quang → niệu đạo. Nước tiểu được tạo tại thận, đi qua niệu quản, được chứa tạm thời trong bàng quang rồi thải ra ngoài qua niệu đạo.",
    },

    {
      id: "biology-b02-075",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Thứ tự nào mô tả đúng một phần đường đi của thức ăn qua hệ tiêu hóa?",
      answers: [
        "Miệng → thực quản → dạ dày → ruột non → ruột già",
        "Miệng → khí quản → dạ dày → ruột già",
        "Dạ dày → miệng → ruột non → thực quản",
        "Miệng → phổi → dạ dày → ruột non",
      ],
      correctAnswer:
        "Miệng → thực quản → dạ dày → ruột non → ruột già",
      explanation:
        "Đáp án đúng: Miệng → thực quản → dạ dày → ruột non → ruột già. Đây là trình tự cơ bản của đường tiêu hóa mà thức ăn đi qua.",
    },

    {
      id: "biology-b02-076",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Hệ cơ quan nào vận chuyển oxy, chất dinh dưỡng, hormone và nhiều chất khác giữa các phần của cơ thể?",
      answers: [
        "Hệ tuần hoàn",
        "Hệ xương",
        "Hệ tiêu hóa בלבד",
        "Hệ sinh sản בלבד",
      ],
      correctAnswer: "Hệ tuần hoàn",
      explanation:
        "Đáp án đúng: Hệ tuần hoàn. Máu lưu thông trong hệ tim mạch tạo nên mạng lưới vận chuyển giúp các hệ cơ quan khác nhau trao đổi vật chất với nhau.",
    },

    {
      id: "biology-b02-077",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Hệ hô hấp và hệ tuần hoàn phối hợp chủ yếu để thực hiện nhiệm vụ nào?",
      answers: [
        "Đưa oxy tới mô và vận chuyển carbon dioxide về phổi",
        "Tạo xương mới duy nhất",
        "Sản xuất toàn bộ hormone",
        "Tiêu hóa toàn bộ thức ăn",
      ],
      correctAnswer:
        "Đưa oxy tới mô và vận chuyển carbon dioxide về phổi",
      explanation:
        "Đáp án đúng: Đưa oxy tới mô và vận chuyển carbon dioxide về phổi. Hệ hô hấp trao đổi khí với môi trường còn hệ tuần hoàn vận chuyển các khí này giữa phổi và các mô.",
    },

    {
      id: "biology-b02-078",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Khái niệm duy trì môi trường bên trong cơ thể tương đối ổn định được gọi là gì?",
      answers: [
        "Cân bằng nội môi",
        "Quang hợp",
        "Tiến hóa",
        "Thụ tinh",
      ],
      correctAnswer: "Cân bằng nội môi",
      explanation:
        "Đáp án đúng: Cân bằng nội môi. Cơ thể liên tục điều chỉnh nhiều yếu tố như nhiệt độ, glucose máu, nước, ion và pH để duy trì điều kiện thích hợp cho hoạt động của tế bào.",
    },

    {
      id: "biology-b02-079",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Hệ thần kinh và hệ nội tiết có điểm chung quan trọng nào?",
      answers: [
        "Đều tham gia điều hòa và phối hợp hoạt động của cơ thể",
        "Đều chỉ có chức năng tiêu hóa",
        "Đều chỉ tạo tế bào máu",
        "Đều chỉ hoạt động ở phổi",
      ],
      correctAnswer:
        "Đều tham gia điều hòa và phối hợp hoạt động của cơ thể",
      explanation:
        "Đáp án đúng: Đều tham gia điều hòa và phối hợp hoạt động của cơ thể. Hệ thần kinh chủ yếu sử dụng tín hiệu điện và chất dẫn truyền thần kinh, còn hệ nội tiết sử dụng hormone để điều hòa nhiều hoạt động sinh lý.",
    },

    {
      id: "biology-b02-080",
      category: "biology",
      topic: "human",
      difficulty: "hard",
      question:
        "Nhận định nào mô tả chính xác nhất hoạt động của cơ thể người?",
      answers: [
        "Các hệ cơ quan phối hợp chặt chẽ để duy trì sự sống và cân bằng nội môi",
        "Mỗi cơ quan hoạt động hoàn toàn độc lập",
        "Chỉ hệ thần kinh cần thiết cho sự sống",
        "Chỉ tim và não tham gia duy trì cơ thể",
      ],
      correctAnswer:
        "Các hệ cơ quan phối hợp chặt chẽ để duy trì sự sống và cân bằng nội môi",
      explanation:
        "Đáp án đúng: Các hệ cơ quan phối hợp chặt chẽ để duy trì sự sống và cân bằng nội môi. Cơ thể người là một hệ thống thống nhất; tuần hoàn, hô hấp, tiêu hóa, bài tiết, thần kinh, nội tiết và các hệ khác liên tục tương tác với nhau.",
    },
  ];
}
/* =========================================================
   SINH HỌC - BLOCK 3
   THỰC VẬT

   CẤU TẠO CÂY
   → RỄ
   → THÂN
   → LÁ
   → QUANG HỢP
   → HÔ HẤP
   → KHÍ KHỔNG
   → MẠCH GỖ & MẠCH RÂY
   → THOÁT HƠI NƯỚC
   → HOA
   → THỤ PHẤN
   → THỤ TINH
   → QUẢ & HẠT
   → NẢY MẦM
   → SINH SẢN SINH DƯỠNG
   → HƯỚNG ĐỘNG
   → HORMONE THỰC VẬT
========================================================= */

function generateBiologyBlock3Questions(): QuizQuestion[] {
  return [

    /* =====================================================
       CẤU TẠO CƠ BẢN CỦA THỰC VẬT
    ===================================================== */

    {
      id: "biology-b03-001",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Ở thực vật có hoa, cơ thể thường gồm những cơ quan chính nào?",
      answers: [
        "Rễ, thân, lá, hoa, quả và hạt",
        "Tim, phổi, gan và thận",
        "Đầu, ngực và bụng",
        "Não, tủy sống và dây thần kinh",
      ],
      correctAnswer: "Rễ, thân, lá, hoa, quả và hạt",
      explanation:
        "Đáp án đúng: Rễ, thân, lá, hoa, quả và hạt. Các cơ quan này đảm nhiệm những chức năng khác nhau như hấp thu nước, vận chuyển chất, quang hợp và sinh sản.",
    },

    {
      id: "biology-b03-002",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Cơ quan nào của cây thường nằm dưới đất và hấp thu nước cùng muối khoáng?",
      answers: [
        "Rễ",
        "Hoa",
        "Quả",
        "Lá",
      ],
      correctAnswer: "Rễ",
      explanation:
        "Đáp án đúng: Rễ. Rễ giúp cây bám vào đất đồng thời hấp thu nước và các ion khoáng cần thiết cho hoạt động sống.",
    },

    {
      id: "biology-b03-003",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Cơ quan nào thường nâng đỡ lá, hoa và quả của cây?",
      answers: [
        "Thân",
        "Rễ",
        "Hạt",
        "Khí khổng",
      ],
      correctAnswer: "Thân",
      explanation:
        "Đáp án đúng: Thân. Thân giúp nâng đỡ các cơ quan phía trên mặt đất và chứa hệ thống mô dẫn vận chuyển các chất trong cây.",
    },

    {
      id: "biology-b03-004",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Cơ quan nào của cây thường là nơi diễn ra phần lớn quá trình quang hợp?",
      answers: [
        "Lá",
        "Rễ",
        "Hoa",
        "Hạt",
      ],
      correctAnswer: "Lá",
      explanation:
        "Đáp án đúng: Lá. Lá thường có diện tích bề mặt lớn và chứa nhiều tế bào giàu lục lạp, rất phù hợp cho việc hấp thụ ánh sáng và quang hợp.",
    },

    /* =====================================================
       RỄ
    ===================================================== */

    {
      id: "biology-b03-005",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Ngoài hấp thu nước và khoáng chất, rễ còn có chức năng quan trọng nào?",
      answers: [
        "Giữ cây bám vào đất",
        "Tạo âm thanh",
        "Bơm máu",
        "Điều khiển thần kinh",
      ],
      correctAnswer: "Giữ cây bám vào đất",
      explanation:
        "Đáp án đúng: Giữ cây bám vào đất. Hệ rễ giúp cố định cây trong đất, góp phần giúp cây đứng vững trước tác động của môi trường.",
    },

    {
      id: "biology-b03-006",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Cấu trúc nhỏ mọc từ tế bào biểu bì rễ giúp tăng diện tích hấp thu được gọi là gì?",
      answers: [
        "Lông hút",
        "Khí khổng",
        "Nhị hoa",
        "Bao phấn",
      ],
      correctAnswer: "Lông hút",
      explanation:
        "Đáp án đúng: Lông hút. Lông hút làm tăng đáng kể diện tích tiếp xúc giữa rễ với đất, hỗ trợ quá trình hấp thu nước và các ion khoáng.",
    },

    {
      id: "biology-b03-007",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Nước từ đất đi vào tế bào lông hút chủ yếu nhờ quá trình nào?",
      answers: [
        "Thẩm thấu",
        "Quang hợp",
        "Thụ phấn",
        "Nguyên phân",
      ],
      correctAnswer: "Thẩm thấu",
      explanation:
        "Đáp án đúng: Thẩm thấu. Nước có thể di chuyển qua màng tế bào lông hút theo chênh lệch thế nước giữa đất và tế bào rễ.",
    },

    {
      id: "biology-b03-008",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Một số loại rễ như củ cà rốt còn có chức năng đặc biệt nào?",
      answers: [
        "Dự trữ chất dinh dưỡng",
        "Nghe âm thanh",
        "Bắt ánh sáng cho mắt",
        "Bơm máu",
      ],
      correctAnswer: "Dự trữ chất dinh dưỡng",
      explanation:
        "Đáp án đúng: Dự trữ chất dinh dưỡng. Ở một số loài, rễ biến đổi thành cơ quan dự trữ carbohydrate và nhiều chất cần thiết cho cây.",
    },

    /* =====================================================
       THÂN
    ===================================================== */

    {
      id: "biology-b03-009",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Thân cây có vai trò quan trọng nào đối với việc vận chuyển vật chất?",
      answers: [
        "Vận chuyển nước, khoáng và chất hữu cơ giữa các cơ quan",
        "Chỉ hấp thu ánh sáng",
        "Chỉ tạo hạt",
        "Chỉ hấp thu nước trực tiếp từ không khí",
      ],
      correctAnswer:
        "Vận chuyển nước, khoáng và chất hữu cơ giữa các cơ quan",
      explanation:
        "Đáp án đúng: Vận chuyển nước, khoáng và chất hữu cơ giữa các cơ quan. Trong thân có hệ thống mạch dẫn giúp kết nối rễ, lá và các bộ phận khác.",
    },

    {
      id: "biology-b03-010",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Mô dẫn nào chủ yếu vận chuyển nước và ion khoáng từ rễ lên các phần phía trên của cây?",
      answers: [
        "Mạch gỗ",
        "Mạch rây",
        "Biểu bì",
        "Mô phân sinh",
      ],
      correctAnswer: "Mạch gỗ",
      explanation:
        "Đáp án đúng: Mạch gỗ. Mạch gỗ chủ yếu vận chuyển nước và các ion khoáng từ hệ rễ tới thân, lá và các bộ phận khác.",
    },

    {
      id: "biology-b03-011",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Mô dẫn nào chủ yếu vận chuyển các sản phẩm hữu cơ của quang hợp?",
      answers: [
        "Mạch rây",
        "Mạch gỗ",
        "Biểu bì",
        "Lông hút",
      ],
      correctAnswer: "Mạch rây",
      explanation:
        "Đáp án đúng: Mạch rây. Mạch rây vận chuyển các chất hữu cơ, đặc biệt là đường, từ cơ quan nguồn tới những bộ phận đang sử dụng hoặc dự trữ chúng.",
    },

    {
      id: "biology-b03-012",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Điểm khác biệt cơ bản giữa chức năng của mạch gỗ và mạch rây là gì?",
      answers: [
        "Mạch gỗ chủ yếu dẫn nước và khoáng, mạch rây chủ yếu dẫn chất hữu cơ",
        "Cả hai chỉ vận chuyển oxy",
        "Mạch gỗ chỉ có ở hoa, mạch rây chỉ có ở quả",
        "Cả hai đều không tham gia vận chuyển",
      ],
      correctAnswer:
        "Mạch gỗ chủ yếu dẫn nước và khoáng, mạch rây chủ yếu dẫn chất hữu cơ",
      explanation:
        "Đáp án đúng: Mạch gỗ chủ yếu dẫn nước và khoáng, mạch rây chủ yếu dẫn chất hữu cơ. Đây là hai hệ thống mô dẫn quan trọng giúp các bộ phận của cây trao đổi vật chất.",
    },

    /* =====================================================
       LÁ
    ===================================================== */

    {
      id: "biology-b03-013",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Sắc tố khiến phần lớn lá cây có màu xanh là gì?",
      answers: [
        "Diệp lục",
        "Melanin",
        "Hemoglobin",
        "Keratin",
      ],
      correctAnswer: "Diệp lục",
      explanation:
        "Đáp án đúng: Diệp lục. Diệp lục là sắc tố quang hợp quan trọng, hấp thụ mạnh ánh sáng ở một số vùng bước sóng và phản xạ nhiều ánh sáng xanh lục.",
    },

    {
      id: "biology-b03-014",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Diệp lục nằm chủ yếu trong bào quan nào của tế bào thực vật?",
      answers: [
        "Lục lạp",
        "Ty thể",
        "Nhân",
        "Ribosome",
      ],
      correctAnswer: "Lục lạp",
      explanation:
        "Đáp án đúng: Lục lạp. Trong lục lạp có hệ thống màng chứa các sắc tố quang hợp, bao gồm diệp lục.",
    },

    {
      id: "biology-b03-015",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Bề mặt lá thường rộng và tương đối mỏng mang lại lợi ích chủ yếu nào?",
      answers: [
        "Thu nhận ánh sáng và trao đổi khí hiệu quả",
        "Giúp lá không bao giờ mất nước",
        "Loại bỏ hoàn toàn nhu cầu quang hợp",
        "Ngăn mọi khí đi vào lá",
      ],
      correctAnswer:
        "Thu nhận ánh sáng và trao đổi khí hiệu quả",
      explanation:
        "Đáp án đúng: Thu nhận ánh sáng và trao đổi khí hiệu quả. Hình dạng của nhiều loại lá giúp tăng khả năng tiếp nhận ánh sáng và rút ngắn khoảng cách khuếch tán khí.",
    },

    /* =====================================================
       QUANG HỢP
    ===================================================== */

    {
      id: "biology-b03-016",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Quá trình thực vật sử dụng năng lượng ánh sáng để tổng hợp chất hữu cơ được gọi là gì?",
      answers: [
        "Quang hợp",
        "Hô hấp",
        "Thoát hơi nước",
        "Thụ phấn",
      ],
      correctAnswer: "Quang hợp",
      explanation:
        "Đáp án đúng: Quang hợp. Thực vật sử dụng năng lượng ánh sáng để chuyển đổi carbon dioxide và nước thành các chất hữu cơ, đồng thời giải phóng oxy.",
    },

    {
      id: "biology-b03-017",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Khí nào từ không khí được thực vật sử dụng làm nguyên liệu cho quá trình quang hợp?",
      answers: [
        "Carbon dioxide",
        "Oxy",
        "Heli",
        "Hydro",
      ],
      correctAnswer: "Carbon dioxide",
      explanation:
        "Đáp án đúng: Carbon dioxide. Carbon dioxide đi vào lá và cung cấp nguồn carbon để cây tổng hợp các hợp chất hữu cơ.",
    },

    {
      id: "biology-b03-018",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Ngoài carbon dioxide, nguyên liệu quan trọng khác của quang hợp là gì?",
      answers: [
        "Nước",
        "Protein",
        "Oxy nguyên chất",
        "Cellulose",
      ],
      correctAnswer: "Nước",
      explanation:
        "Đáp án đúng: Nước. Nước được rễ hấp thu và vận chuyển tới lá, nơi nó tham gia các phản ứng của quá trình quang hợp.",
    },

    {
      id: "biology-b03-019",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Nguồn năng lượng chủ yếu cung cấp cho quá trình quang hợp của cây xanh ngoài tự nhiên là gì?",
      answers: [
        "Ánh sáng Mặt Trời",
        "Âm thanh",
        "Trọng lực",
        "Từ trường Trái Đất",
      ],
      correctAnswer: "Ánh sáng Mặt Trời",
      explanation:
        "Đáp án đúng: Ánh sáng Mặt Trời. Các sắc tố quang hợp hấp thụ năng lượng ánh sáng và chuyển đổi nó thành dạng năng lượng hóa học.",
    },

    {
      id: "biology-b03-020",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Khí nào được giải phóng như một sản phẩm của quang hợp tạo oxy?",
      answers: [
        "Oxy",
        "Nitơ",
        "Methane",
        "Heli",
      ],
      correctAnswer: "Oxy",
      explanation:
        "Đáp án đúng: Oxy. Trong quang hợp tạo oxy, sự phân tách nước giải phóng oxy phân tử ra môi trường.",
    },

    {
      id: "biology-b03-021",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Phương trình tổng quát đơn giản hóa nào mô tả đúng quá trình quang hợp?",
      answers: [
        "CO₂ + H₂O + ánh sáng → chất hữu cơ + O₂",
        "O₂ + ánh sáng → CO₂ + nước",
        "Protein + O₂ → ánh sáng",
        "N₂ + O₂ → glucose",
      ],
      correctAnswer:
        "CO₂ + H₂O + ánh sáng → chất hữu cơ + O₂",
      explanation:
        "Đáp án đúng: CO₂ + H₂O + ánh sáng → chất hữu cơ + O₂. Đây là cách biểu diễn khái quát quá trình thực vật sử dụng năng lượng ánh sáng để tổng hợp chất hữu cơ.",
    },

    {
      id: "biology-b03-022",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Vai trò quan trọng của quang hợp đối với sinh giới là gì?",
      answers: [
        "Tạo chất hữu cơ và góp phần cung cấp oxy",
        "Loại bỏ toàn bộ oxy khỏi khí quyển",
        "Ngăn thực vật tạo năng lượng",
        "Chỉ tạo nhiệt mà không tạo chất hữu cơ",
      ],
      correctAnswer:
        "Tạo chất hữu cơ và góp phần cung cấp oxy",
      explanation:
        "Đáp án đúng: Tạo chất hữu cơ và góp phần cung cấp oxy. Quang hợp là nền tảng của phần lớn chuỗi thức ăn và đóng vai trò rất lớn trong chu trình carbon cũng như oxy của Trái Đất.",
    },

    /* =====================================================
       HÔ HẤP Ở THỰC VẬT
    ===================================================== */

    {
      id: "biology-b03-023",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Thực vật có thực hiện hô hấp tế bào hay không?",
      answers: [
        "Có, thực vật cũng thực hiện hô hấp tế bào",
        "Không, thực vật chỉ quang hợp",
        "Chỉ rễ cây mới hô hấp",
        "Chỉ hoa mới hô hấp",
      ],
      correctAnswer:
        "Có, thực vật cũng thực hiện hô hấp tế bào",
      explanation:
        "Đáp án đúng: Có, thực vật cũng thực hiện hô hấp tế bào. Các tế bào thực vật cần ATP để hoạt động nên chúng cũng phân giải các chất hữu cơ thông qua hô hấp tế bào.",
    },

    {
      id: "biology-b03-024",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Quang hợp và hô hấp tế bào ở thực vật có phải là cùng một quá trình không?",
      answers: [
        "Không, đây là hai quá trình khác nhau",
        "Có, hoàn toàn giống nhau",
        "Chỉ khác tên gọi",
        "Cả hai đều chỉ diễn ra ở rễ",
      ],
      correctAnswer:
        "Không, đây là hai quá trình khác nhau",
      explanation:
        "Đáp án đúng: Không, đây là hai quá trình khác nhau. Quang hợp tích lũy năng lượng vào chất hữu cơ, trong khi hô hấp tế bào khai thác năng lượng hóa học để tạo ATP.",
    },

    /* =====================================================
       KHÍ KHỔNG
    ===================================================== */

    {
      id: "biology-b03-025",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Các lỗ nhỏ trên biểu bì lá giúp trao đổi khí được gọi là gì?",
      answers: [
        "Khí khổng",
        "Lông hút",
        "Mạch gỗ",
        "Bao phấn",
      ],
      correctAnswer: "Khí khổng",
      explanation:
        "Đáp án đúng: Khí khổng. Khí khổng là các lỗ nhỏ trên biểu bì, cho phép carbon dioxide đi vào và oxy cùng hơi nước có thể đi ra khỏi lá.",
    },

    {
      id: "biology-b03-026",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Hai tế bào chuyên hóa điều khiển độ mở của một khí khổng được gọi là gì?",
      answers: [
        "Tế bào khí khổng",
        "Tế bào hồng cầu",
        "Tế bào thần kinh",
        "Tế bào lông hút",
      ],
      correctAnswer: "Tế bào khí khổng",
      explanation:
        "Đáp án đúng: Tế bào khí khổng. Hai tế bào khí khổng thay đổi trạng thái trương nước để điều chỉnh độ mở của lỗ khí khổng.",
    },

    {
      id: "biology-b03-027",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Việc đóng khí khổng trong điều kiện khô hạn có lợi ích quan trọng nào?",
      answers: [
        "Giảm mất nước",
        "Làm cây hấp thu vô hạn CO₂",
        "Ngăn hoàn toàn hô hấp tế bào",
        "Làm rễ biến mất",
      ],
      correctAnswer: "Giảm mất nước",
      explanation:
        "Đáp án đúng: Giảm mất nước. Khi khí khổng đóng, lượng hơi nước thoát khỏi lá giảm, giúp cây hạn chế mất nước trong điều kiện bất lợi.",
    },

    /* =====================================================
       THOÁT HƠI NƯỚC
    ===================================================== */

    {
      id: "biology-b03-028",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Quá trình nước mất khỏi các bộ phận trên mặt đất của cây dưới dạng hơi được gọi là gì?",
      answers: [
        "Thoát hơi nước",
        "Thụ phấn",
        "Thụ tinh",
        "Nảy mầm",
      ],
      correctAnswer: "Thoát hơi nước",
      explanation:
        "Đáp án đúng: Thoát hơi nước. Phần lớn sự thoát hơi nước ở nhiều loài thực vật diễn ra qua khí khổng trên lá.",
    },

    {
      id: "biology-b03-029",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Thoát hơi nước ở lá góp phần quan trọng vào quá trình nào?",
      answers: [
        "Tạo lực kéo hỗ trợ vận chuyển nước từ rễ lên lá",
        "Biến toàn bộ lá thành hoa",
        "Ngăn rễ hấp thu khoáng",
        "Tạo hạt mà không cần hoa",
      ],
      correctAnswer:
        "Tạo lực kéo hỗ trợ vận chuyển nước từ rễ lên lá",
      explanation:
        "Đáp án đúng: Tạo lực kéo hỗ trợ vận chuyển nước từ rễ lên lá. Sự bay hơi nước ở lá tạo sức căng trong cột nước của mạch gỗ, góp phần kéo nước lên phía trên.",
    },

    /* =====================================================
       HOA
    ===================================================== */

    {
      id: "biology-b03-030",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Ở thực vật có hoa, hoa có chức năng chính liên quan đến quá trình nào?",
      answers: [
        "Sinh sản",
        "Hô hấp duy nhất",
        "Hấp thu nước từ đất",
        "Giữ cây đứng thẳng",
      ],
      correctAnswer: "Sinh sản",
      explanation:
        "Đáp án đúng: Sinh sản. Hoa chứa các cấu trúc sinh sản giúp thực vật thực hiện thụ phấn, thụ tinh và sau đó hình thành hạt.",
    },

    {
      id: "biology-b03-031",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Bộ phận sinh sản đực của hoa được gọi là gì?",
      answers: [
        "Nhị",
        "Nhụy",
        "Đài hoa",
        "Cánh hoa",
      ],
      correctAnswer: "Nhị",
      explanation:
        "Đáp án đúng: Nhị. Nhị là cơ quan sinh sản đực của hoa, thường gồm chỉ nhị và bao phấn.",
    },

    {
      id: "biology-b03-032",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Bao phấn của hoa có vai trò tạo ra cấu trúc nào?",
      answers: [
        "Hạt phấn",
        "Quả",
        "Rễ",
        "Lá",
      ],
      correctAnswer: "Hạt phấn",
      explanation:
        "Đáp án đúng: Hạt phấn. Bao phấn là phần của nhị, nơi hình thành các hạt phấn mang thể giao tử đực ở thực vật có hoa.",
    },

    {
      id: "biology-b03-033",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Bộ phận sinh sản cái của hoa thường được gọi là gì?",
      answers: [
        "Nhụy",
        "Nhị",
        "Cánh hoa",
        "Đài hoa",
      ],
      correctAnswer: "Nhụy",
      explanation:
        "Đáp án đúng: Nhụy. Nhụy thường gồm đầu nhụy, vòi nhụy và bầu nhụy; bên trong bầu nhụy chứa các noãn.",
    },

    {
      id: "biology-b03-034",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Noãn của thực vật có hoa nằm trong bộ phận nào?",
      answers: [
        "Bầu nhụy",
        "Bao phấn",
        "Cánh hoa",
        "Đài hoa",
      ],
      correctAnswer: "Bầu nhụy",
      explanation:
        "Đáp án đúng: Bầu nhụy. Bầu nhụy chứa một hoặc nhiều noãn; sau thụ tinh, noãn có thể phát triển thành hạt.",
    },

    /* =====================================================
       THỤ PHẤN
    ===================================================== */

    {
      id: "biology-b03-035",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Sự chuyển hạt phấn từ bao phấn tới đầu nhụy được gọi là gì?",
      answers: [
        "Thụ phấn",
        "Thụ tinh",
        "Nảy mầm",
        "Thoát hơi nước",
      ],
      correctAnswer: "Thụ phấn",
      explanation:
        "Đáp án đúng: Thụ phấn. Đây là bước quan trọng trong sinh sản hữu tính của thực vật có hoa, đưa hạt phấn tới vị trí thích hợp để tiếp tục quá trình sinh sản.",
    },

    {
      id: "biology-b03-036",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Tác nhân nào có thể giúp vận chuyển hạt phấn giữa các hoa?",
      answers: [
        "Gió hoặc động vật",
        "Chỉ có đất",
        "Chỉ có đá",
        "Chỉ có trọng lực",
      ],
      correctAnswer: "Gió hoặc động vật",
      explanation:
        "Đáp án đúng: Gió hoặc động vật. Nhiều loài thực vật nhờ gió, côn trùng, chim hoặc các động vật khác để vận chuyển hạt phấn.",
    },

    {
      id: "biology-b03-037",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Hoa được thụ phấn nhờ côn trùng thường có đặc điểm nào giúp thu hút chúng?",
      answers: [
        "Có thể có màu sắc, mùi hoặc mật hoa hấp dẫn",
        "Luôn hoàn toàn không có cánh",
        "Luôn sống dưới lòng đất",
        "Không bao giờ tạo hạt phấn",
      ],
      correctAnswer:
        "Có thể có màu sắc, mùi hoặc mật hoa hấp dẫn",
      explanation:
        "Đáp án đúng: Có thể có màu sắc, mùi hoặc mật hoa hấp dẫn. Những đặc điểm này có thể thu hút các loài thụ phấn tới hoa và hỗ trợ vận chuyển hạt phấn.",
    },

    {
      id: "biology-b03-038",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Ong có vai trò sinh thái quan trọng nào đối với nhiều loài thực vật có hoa?",
      answers: [
        "Giúp thụ phấn",
        "Tạo mạch gỗ",
        "Tạo rễ cho cây",
        "Sản xuất diệp lục",
      ],
      correctAnswer: "Giúp thụ phấn",
      explanation:
        "Đáp án đúng: Giúp thụ phấn. Khi ong tìm mật hoặc phấn hoa, hạt phấn có thể bám vào cơ thể chúng và được chuyển tới những hoa khác.",
    },

    /* =====================================================
       THỤ TINH - QUẢ - HẠT
    ===================================================== */

    {
      id: "biology-b03-039",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Sau khi hạt phấn thích hợp nảy mầm trên đầu nhụy, cấu trúc nào phát triển hướng về phía noãn?",
      answers: [
        "Ống phấn",
        "Rễ chính",
        "Mạch gỗ",
        "Khí khổng",
      ],
      correctAnswer: "Ống phấn",
      explanation:
        "Đáp án đúng: Ống phấn. Ống phấn phát triển qua vòi nhụy và tạo con đường để các tế bào tinh đi tới túi phôi trong noãn.",
    },

    {
      id: "biology-b03-040",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Sau quá trình thụ tinh ở thực vật có hoa, noãn thường phát triển thành gì?",
      answers: [
        "Hạt",
        "Rễ",
        "Thân",
        "Khí khổng",
      ],
      correctAnswer: "Hạt",
      explanation:
        "Đáp án đúng: Hạt. Sau thụ tinh, noãn phát triển thành hạt chứa phôi và các cấu trúc hỗ trợ cho sự phát triển của cây thế hệ mới.",
    },

    {
      id: "biology-b03-041",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Sau thụ tinh, bầu nhụy của nhiều loài thực vật có hoa phát triển thành gì?",
      answers: [
        "Quả",
        "Rễ",
        "Lông hút",
        "Khí khổng",
      ],
      correctAnswer: "Quả",
      explanation:
        "Đáp án đúng: Quả. Ở nhiều loài thực vật có hoa, bầu nhụy phát triển thành quả, trong khi các noãn bên trong phát triển thành hạt.",
    },

    {
      id: "biology-b03-042",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Chức năng quan trọng của hạt là gì?",
      answers: [
        "Chứa và bảo vệ phôi của cây thế hệ mới",
        "Bơm nước lên lá",
        "Hấp thu ánh sáng thay cho lá",
        "Tạo khí khổng",
      ],
      correctAnswer:
        "Chứa và bảo vệ phôi của cây thế hệ mới",
      explanation:
        "Đáp án đúng: Chứa và bảo vệ phôi của cây thế hệ mới. Hạt còn có thể chứa hoặc đi kèm nguồn dinh dưỡng giúp phôi phát triển trong giai đoạn đầu.",
    },

    {
      id: "biology-b03-043",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Một chức năng quan trọng của quả đối với nhiều loài thực vật là gì?",
      answers: [
        "Bảo vệ và hỗ trợ phát tán hạt",
        "Tạo toàn bộ nước cho cây",
        "Thay thế hoàn toàn rễ",
        "Thực hiện chức năng của mạch gỗ",
      ],
      correctAnswer:
        "Bảo vệ và hỗ trợ phát tán hạt",
      explanation:
        "Đáp án đúng: Bảo vệ và hỗ trợ phát tán hạt. Quả bao quanh hạt và ở nhiều loài còn giúp hạt được phát tán nhờ động vật, gió, nước hoặc các cơ chế khác.",
    },

    /* =====================================================
       PHÁT TÁN HẠT
    ===================================================== */

    {
      id: "biology-b03-044",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Hạt và quả có thể được phát tán nhờ những tác nhân nào?",
      answers: [
        "Gió, nước và động vật",
        "Chỉ ánh sáng",
        "Chỉ đất",
        "Chỉ nhiệt độ",
      ],
      correctAnswer: "Gió, nước và động vật",
      explanation:
        "Đáp án đúng: Gió, nước và động vật. Thực vật có nhiều cơ chế phát tán khác nhau giúp hạt rời khỏi cây mẹ và mở rộng khu vực sinh sống.",
    },

    {
      id: "biology-b03-045",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Hạt có cấu trúc nhẹ hoặc dạng cánh thường thích nghi với hình thức phát tán nào?",
      answers: [
        "Nhờ gió",
        "Nhờ động đất",
        "Nhờ ánh sáng",
        "Nhờ mạch gỗ",
      ],
      correctAnswer: "Nhờ gió",
      explanation:
        "Đáp án đúng: Nhờ gió. Khối lượng nhỏ và các cấu trúc giúp tăng lực cản không khí có thể khiến hạt được gió mang đi xa.",
    },

    {
      id: "biology-b03-046",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Quả có thịt ngọt thường có thể hỗ trợ phát tán hạt theo cách nào?",
      answers: [
        "Thu hút động vật ăn quả và mang hạt đi nơi khác",
        "Làm hạt biến thành rễ ngay lập tức",
        "Ngăn mọi động vật tới gần",
        "Biến hạt thành khí",
      ],
      correctAnswer:
        "Thu hút động vật ăn quả và mang hạt đi nơi khác",
      explanation:
        "Đáp án đúng: Thu hút động vật ăn quả và mang hạt đi nơi khác. Đây là một chiến lược phát tán phổ biến ở nhiều loài thực vật.",
    },

    /* =====================================================
       NẢY MẦM
    ===================================================== */

    {
      id: "biology-b03-047",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Quá trình phôi trong hạt bắt đầu phát triển thành cây con được gọi là gì?",
      answers: [
        "Nảy mầm",
        "Thụ phấn",
        "Thoát hơi nước",
        "Quang hợp",
      ],
      correctAnswer: "Nảy mầm",
      explanation:
        "Đáp án đúng: Nảy mầm. Khi gặp điều kiện thích hợp, phôi trong hạt tiếp tục phát triển và hình thành cây con.",
    },

    {
      id: "biology-b03-048",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Điều kiện nào thường cần thiết để nhiều loại hạt nảy mầm?",
      answers: [
        "Nước, oxy và nhiệt độ thích hợp",
        "Chỉ ánh sáng cực mạnh",
        "Không cần nước",
        "Không cần oxy",
      ],
      correctAnswer:
        "Nước, oxy và nhiệt độ thích hợp",
      explanation:
        "Đáp án đúng: Nước, oxy và nhiệt độ thích hợp. Nước kích hoạt nhiều quá trình chuyển hóa, oxy phục vụ hô hấp và nhiệt độ thích hợp giúp enzyme hoạt động hiệu quả.",
    },

    {
      id: "biology-b03-049",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Trong giai đoạn đầu nảy mầm, cây con lấy phần lớn năng lượng từ đâu trước khi quang hợp mạnh?",
      answers: [
        "Chất dự trữ trong hạt",
        "Đất tạo ATP trực tiếp",
        "Không khí tạo glucose trực tiếp",
        "Mạch gỗ của cây khác",
      ],
      correctAnswer: "Chất dự trữ trong hạt",
      explanation:
        "Đáp án đúng: Chất dự trữ trong hạt. Trước khi lá phát triển đầy đủ và quang hợp hiệu quả, cây con sử dụng nguồn chất dinh dưỡng dự trữ trong hạt.",
    },

    /* =====================================================
       SINH SẢN SINH DƯỠNG
    ===================================================== */

    {
      id: "biology-b03-050",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Cây mới hình thành từ thân, rễ hoặc lá của cây mẹ mà không qua sự kết hợp giao tử thuộc hình thức sinh sản nào?",
      answers: [
        "Sinh sản sinh dưỡng",
        "Sinh sản hữu tính",
        "Thụ phấn chéo",
        "Giảm phân בלבד",
      ],
      correctAnswer: "Sinh sản sinh dưỡng",
      explanation:
        "Đáp án đúng: Sinh sản sinh dưỡng. Đây là một dạng sinh sản vô tính ở thực vật, trong đó cây mới phát triển từ các cơ quan sinh dưỡng của cây mẹ.",
    },

    {
      id: "biology-b03-051",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Khoai tây có thể sinh sản sinh dưỡng tự nhiên thông qua bộ phận nào?",
      answers: [
        "Củ thân",
        "Hoa בלבד",
        "Hạt phấn בלבד",
        "Khí khổng",
      ],
      correctAnswer: "Củ thân",
      explanation:
        "Đáp án đúng: Củ thân. Củ khoai tây là thân biến đổi có các mắt chứa chồi, từ đó có thể phát triển thành cây mới.",
    },

    {
      id: "biology-b03-052",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Phương pháp nhân giống bằng cách cắt một phần thân cây rồi cho hình thành rễ mới được gọi là gì?",
      answers: [
        "Giâm cành",
        "Thụ phấn",
        "Thụ tinh",
        "Nảy mầm",
      ],
      correctAnswer: "Giâm cành",
      explanation:
        "Đáp án đúng: Giâm cành. Người trồng lấy một đoạn thân hoặc cành thích hợp và tạo điều kiện để nó hình thành rễ, từ đó phát triển thành cây mới.",
    },

    /* =====================================================
       HƯỚNG ĐỘNG
    ===================================================== */

    {
      id: "biology-b03-053",
      category: "biology",
      topic: "plants",
      difficulty: "easy",
      question:
        "Hiện tượng thân cây có xu hướng sinh trưởng về phía ánh sáng được gọi là gì?",
      answers: [
        "Hướng sáng",
        "Hướng trọng lực",
        "Thoát hơi nước",
        "Thụ tinh",
      ],
      correctAnswer: "Hướng sáng",
      explanation:
        "Đáp án đúng: Hướng sáng. Hướng sáng là phản ứng sinh trưởng định hướng của thực vật trước tác nhân ánh sáng.",
    },

    {
      id: "biology-b03-054",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Rễ cây thường sinh trưởng theo hướng của trọng lực. Hiện tượng này được gọi là gì?",
      answers: [
        "Hướng trọng lực dương",
        "Hướng sáng dương",
        "Thụ phấn chéo",
        "Quang hợp âm",
      ],
      correctAnswer: "Hướng trọng lực dương",
      explanation:
        "Đáp án đúng: Hướng trọng lực dương. Rễ chính của nhiều loài có xu hướng sinh trưởng theo chiều tác dụng của trọng lực.",
    },

    {
      id: "biology-b03-055",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Thân cây thường có xu hướng sinh trưởng ngược chiều trọng lực, được gọi là gì?",
      answers: [
        "Hướng trọng lực âm",
        "Hướng trọng lực dương",
        "Hướng nước dương",
        "Thụ phấn",
      ],
      correctAnswer: "Hướng trọng lực âm",
      explanation:
        "Đáp án đúng: Hướng trọng lực âm. Chồi và thân của nhiều loài thường phát triển ngược chiều tác dụng của trọng lực, giúp cây vươn lên phía trên.",
    },

    {
      id: "biology-b03-056",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Rễ cây có xu hướng sinh trưởng về vùng đất có độ ẩm thích hợp thể hiện dạng hướng động nào?",
      answers: [
        "Hướng nước",
        "Hướng sáng",
        "Hướng tiếp xúc",
        "Hướng âm thanh",
      ],
      correctAnswer: "Hướng nước",
      explanation:
        "Đáp án đúng: Hướng nước. Hướng nước giúp hệ rễ điều chỉnh sinh trưởng theo sự phân bố của nước trong môi trường đất.",
    },

    {
      id: "biology-b03-057",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Tua cuốn của một số cây quấn quanh giá đỡ khi tiếp xúc là ví dụ của hiện tượng nào?",
      answers: [
        "Hướng tiếp xúc",
        "Hướng sáng",
        "Hướng nước",
        "Thụ phấn",
      ],
      correctAnswer: "Hướng tiếp xúc",
      explanation:
        "Đáp án đúng: Hướng tiếp xúc. Kích thích cơ học do tiếp xúc với vật thể có thể làm thay đổi tốc độ sinh trưởng ở các phía của tua cuốn, khiến nó quấn quanh giá đỡ.",
    },

    /* =====================================================
       HORMONE THỰC VẬT
    ===================================================== */

    {
      id: "biology-b03-058",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Nhóm hormone thực vật nào nổi tiếng với vai trò điều hòa sự kéo dài tế bào và hướng sáng?",
      answers: [
        "Auxin",
        "Insulin",
        "Adrenaline",
        "Testosterone",
      ],
      correctAnswer: "Auxin",
      explanation:
        "Đáp án đúng: Auxin. Auxin là nhóm hormone thực vật quan trọng tham gia điều hòa sinh trưởng, kéo dài tế bào và nhiều phản ứng hướng động.",
    },

    {
      id: "biology-b03-059",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Hormone thực vật nào thường liên quan mạnh đến quá trình chín của nhiều loại quả?",
      answers: [
        "Ethylene",
        "Insulin",
        "Thyroxine",
        "Adrenaline",
      ],
      correctAnswer: "Ethylene",
      explanation:
        "Đáp án đúng: Ethylene. Ethylene là hormone thực vật dạng khí có vai trò quan trọng trong quá trình chín của nhiều loại quả và nhiều phản ứng phát triển khác.",
    },

    {
      id: "biology-b03-060",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Hormone abscisic acid (ABA) có vai trò nổi bật nào khi cây gặp điều kiện thiếu nước?",
      answers: [
        "Thúc đẩy đóng khí khổng để hạn chế mất nước",
        "Làm khí khổng luôn mở tối đa",
        "Ngăn rễ hấp thu nước",
        "Biến lá thành rễ",
      ],
      correctAnswer:
        "Thúc đẩy đóng khí khổng để hạn chế mất nước",
      explanation:
        "Đáp án đúng: Thúc đẩy đóng khí khổng để hạn chế mất nước. ABA là hormone quan trọng trong phản ứng của cây trước stress thiếu nước.",
    },

    /* =====================================================
       KIẾN THỨC TỔNG HỢP
    ===================================================== */

    {
      id: "biology-b03-061",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Thứ tự nào mô tả hợp lý đường vận chuyển nước từ đất tới không khí qua cây?",
      answers: [
        "Đất → rễ → mạch gỗ → lá → khí khổng → không khí",
        "Đất → hoa → mạch rây → rễ → không khí",
        "Không khí → rễ → quả → đất",
        "Đất → hạt → bao phấn → không khí",
      ],
      correctAnswer:
        "Đất → rễ → mạch gỗ → lá → khí khổng → không khí",
      explanation:
        "Đáp án đúng: Đất → rễ → mạch gỗ → lá → khí khổng → không khí. Nước được rễ hấp thu, vận chuyển chủ yếu qua mạch gỗ tới lá rồi phần lớn thoát ra ngoài dưới dạng hơi nước.",
    },

    {
      id: "biology-b03-062",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Nếu một cây không thể hấp thu đủ nước từ đất trong thời gian dài, hiện tượng nào dễ xảy ra?",
      answers: [
        "Cây mất sức trương và có thể héo",
        "Cây tạo ra nước vô hạn",
        "Quang hợp tăng vô hạn",
        "Rễ biến thành hoa ngay lập tức",
      ],
      correctAnswer:
        "Cây mất sức trương và có thể héo",
      explanation:
        "Đáp án đúng: Cây mất sức trương và có thể héo. Thiếu nước làm giảm sức trương của tế bào và ảnh hưởng đến quang hợp, vận chuyển chất cùng nhiều hoạt động sinh lý khác.",
    },

    {
      id: "biology-b03-063",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Tại sao cây cần ánh sáng nhưng cũng cần nước và carbon dioxide để quang hợp?",
      answers: [
        "Ánh sáng cung cấp năng lượng còn nước và CO₂ cung cấp nguyên liệu cho quá trình",
        "Ánh sáng tự biến hoàn toàn thành glucose mà không cần nguyên liệu",
        "Nước chỉ dùng để làm mát và không liên quan quang hợp",
        "CO₂ chỉ dùng để tạo rễ",
      ],
      correctAnswer:
        "Ánh sáng cung cấp năng lượng còn nước và CO₂ cung cấp nguyên liệu cho quá trình",
      explanation:
        "Đáp án đúng: Ánh sáng cung cấp năng lượng còn nước và CO₂ cung cấp nguyên liệu cho quá trình. Quang hợp cần đồng thời nguồn năng lượng và các nguyên liệu hóa học để tổng hợp chất hữu cơ.",
    },

    {
      id: "biology-b03-064",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Nếu khí khổng đóng trong thời gian dài, quá trình quang hợp có thể giảm chủ yếu vì nguyên nhân nào?",
      answers: [
        "Lượng CO₂ đi vào lá bị hạn chế",
        "Cây mất toàn bộ DNA",
        "Mạch gỗ lập tức biến mất",
        "Lục lạp biến thành ty thể",
      ],
      correctAnswer:
        "Lượng CO₂ đi vào lá bị hạn chế",
      explanation:
        "Đáp án đúng: Lượng CO₂ đi vào lá bị hạn chế. Đóng khí khổng giúp giảm mất nước nhưng đồng thời hạn chế sự khuếch tán carbon dioxide vào lá, từ đó có thể làm giảm tốc độ quang hợp.",
    },

    {
      id: "biology-b03-065",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Sự phối hợp nào giúp cây vận chuyển sản phẩm quang hợp từ lá tới các cơ quan cần sử dụng hoặc dự trữ?",
      answers: [
        "Lá tạo chất hữu cơ và mạch rây vận chuyển chúng",
        "Rễ tạo ánh sáng và mạch gỗ vận chuyển ánh sáng",
        "Hoa tạo nước và khí khổng vận chuyển nước",
        "Hạt tạo CO₂ và lông hút vận chuyển CO₂",
      ],
      correctAnswer:
        "Lá tạo chất hữu cơ và mạch rây vận chuyển chúng",
      explanation:
        "Đáp án đúng: Lá tạo chất hữu cơ và mạch rây vận chuyển chúng. Các cơ quan quang hợp như lá có thể đóng vai trò nguồn, còn mạch rây phân phối đường tới rễ, quả, hạt và các mô đang sinh trưởng.",
    },

    {
      id: "biology-b03-066",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Thứ tự cơ bản nào đúng trong quá trình sinh sản hữu tính của nhiều thực vật có hoa?",
      answers: [
        "Ra hoa → thụ phấn → thụ tinh → hình thành hạt và quả",
        "Thụ tinh → ra hoa → tạo rễ → thụ phấn",
        "Nảy mầm → thụ tinh → ra hoa → thụ phấn",
        "Tạo quả → tạo hoa → thụ phấn → tạo rễ",
      ],
      correctAnswer:
        "Ra hoa → thụ phấn → thụ tinh → hình thành hạt và quả",
      explanation:
        "Đáp án đúng: Ra hoa → thụ phấn → thụ tinh → hình thành hạt và quả. Sau khi hoa hình thành, quá trình thụ phấn đưa hạt phấn tới đầu nhụy, tiếp theo là thụ tinh và sự phát triển của hạt cùng quả.",
    },

    {
      id: "biology-b03-067",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Vì sao hệ rễ phát triển rộng có thể mang lại lợi thế cho cây?",
      answers: [
        "Tăng khả năng khai thác nước và khoáng trong đất",
        "Giúp cây không cần lá",
        "Loại bỏ nhu cầu quang hợp",
        "Giúp cây không cần hô hấp",
      ],
      correctAnswer:
        "Tăng khả năng khai thác nước và khoáng trong đất",
      explanation:
        "Đáp án đúng: Tăng khả năng khai thác nước và khoáng trong đất. Hệ rễ phân nhánh rộng tạo diện tích tiếp xúc lớn với đất và giúp cây tiếp cận nguồn tài nguyên ở nhiều vị trí.",
    },

    {
      id: "biology-b03-068",
      category: "biology",
      topic: "plants",
      difficulty: "medium",
      question:
        "Tại sao cây xanh có vai trò quan trọng trong nhiều hệ sinh thái?",
      answers: [
        "Chúng tạo chất hữu cơ từ năng lượng ánh sáng và là nguồn thức ăn cho nhiều sinh vật",
        "Chúng không tham gia chuỗi thức ăn",
        "Chúng chỉ tiêu thụ chất hữu cơ từ động vật",
        "Chúng không trao đổi vật chất với môi trường",
      ],
      correctAnswer:
        "Chúng tạo chất hữu cơ từ năng lượng ánh sáng và là nguồn thức ăn cho nhiều sinh vật",
      explanation:
        "Đáp án đúng: Chúng tạo chất hữu cơ từ năng lượng ánh sáng và là nguồn thức ăn cho nhiều sinh vật. Thực vật là nhóm sinh vật sản xuất quan trọng, tạo nền tảng năng lượng cho rất nhiều chuỗi và lưới thức ăn.",
    },

    {
      id: "biology-b03-069",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Nguồn carbon tạo nên phần lớn chất hữu cơ của cây xanh ban đầu đến chủ yếu từ đâu?",
      answers: [
        "Carbon dioxide trong môi trường",
        "Khoáng chất trong đất",
        "Oxy trong đất",
        "Ánh sáng Mặt Trời",
      ],
      correctAnswer: "Carbon dioxide trong môi trường",
      explanation:
        "Đáp án đúng: Carbon dioxide trong môi trường. Carbon trong CO₂ được cố định trong quá trình quang hợp và trở thành thành phần của carbohydrate cùng nhiều hợp chất hữu cơ khác của cây.",
    },

    {
      id: "biology-b03-070",
      category: "biology",
      topic: "plants",
      difficulty: "hard",
      question:
        "Nhận định nào mô tả đầy đủ nhất sự phối hợp giữa rễ, thân và lá?",
      answers: [
        "Rễ hấp thu nước và khoáng, thân chứa hệ dẫn, lá quang hợp và trao đổi khí",
        "Rễ chỉ giữ cây, thân không vận chuyển chất, lá chỉ chứa nước",
        "Rễ quang hợp thay lá, thân tạo hạt, lá hút khoáng từ đất",
        "Ba cơ quan hoạt động hoàn toàn độc lập",
      ],
      correctAnswer:
        "Rễ hấp thu nước và khoáng, thân chứa hệ dẫn, lá quang hợp và trao đổi khí",
      explanation:
        "Đáp án đúng: Rễ hấp thu nước và khoáng, thân chứa hệ dẫn, lá quang hợp và trao đổi khí. Các cơ quan sinh dưỡng của thực vật phối hợp thành một hệ thống thống nhất giúp cây thu nhận tài nguyên, vận chuyển vật chất, tạo chất hữu cơ và duy trì sự sống.",
    },
  ];
}
/* =========================================================
   SINH HỌC - BLOCK 4
   ĐỘNG VẬT
   200 CÂU

   001-020: Đại cương động vật
   021-050: Động vật không xương sống
   051-075: Cá
   076-095: Lưỡng cư
   096-115: Bò sát
   116-140: Chim
   141-170: Thú
   171-185: Sinh sản & phát triển
   186-200: Tập tính, thích nghi & tổng hợp
========================================================= */

function generateBiologyBlock4Questions(): QuizQuestion[] {
  return [

    /* =====================================================
       ĐẠI CƯƠNG ĐỘNG VẬT
    ===================================================== */

    {
      id: "biology-b04-001",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Động vật thuộc nhóm sinh vật nhân sơ hay nhân thực?",
      answers: [
        "Sinh vật nhân thực",
        "Sinh vật nhân sơ",
        "Virus",
        "Không có tế bào",
      ],
      correctAnswer: "Sinh vật nhân thực",
      explanation:
        "Đáp án đúng: Sinh vật nhân thực. Tế bào động vật có nhân được bao bọc bởi màng nhân và chứa nhiều bào quan có màng.",
    },

    {
      id: "biology-b04-002",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Động vật lấy chất hữu cơ chủ yếu bằng cách nào?",
      answers: [
        "Tiêu thụ các sinh vật hoặc chất hữu cơ khác",
        "Tự quang hợp như cây xanh",
        "Chỉ hấp thu ánh sáng",
        "Tự tạo vật chất từ đá",
      ],
      correctAnswer: "Tiêu thụ các sinh vật hoặc chất hữu cơ khác",
      explanation:
        "Đáp án đúng: Tiêu thụ các sinh vật hoặc chất hữu cơ khác. Động vật là sinh vật dị dưỡng và phải thu nhận chất hữu cơ từ môi trường.",
    },

    {
      id: "biology-b04-003",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Phần lớn động vật có khả năng đặc trưng nào trong ít nhất một giai đoạn của vòng đời?",
      answers: [
        "Di chuyển chủ động",
        "Quang hợp",
        "Tạo thành đá",
        "Không phản ứng với môi trường",
      ],
      correctAnswer: "Di chuyển chủ động",
      explanation:
        "Đáp án đúng: Di chuyển chủ động. Khả năng vận động giúp nhiều loài động vật tìm thức ăn, tìm bạn tình và tránh kẻ săn mồi.",
    },

    {
      id: "biology-b04-004",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tế bào động vật khác tế bào thực vật điển hình ở điểm nào?",
      answers: [
        "Không có thành tế bào cellulose",
        "Không có màng tế bào",
        "Không có DNA",
        "Không có ribosome",
      ],
      correctAnswer: "Không có thành tế bào cellulose",
      explanation:
        "Đáp án đúng: Không có thành tế bào cellulose. Tế bào động vật có màng sinh chất nhưng không có thành cellulose như tế bào thực vật.",
    },

    {
      id: "biology-b04-005",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Động vật có xương sống được gọi như vậy vì chúng có cấu trúc nào?",
      answers: [
        "Cột sống",
        "Vỏ cellulose",
        "Lục lạp",
        "Rễ",
      ],
      correctAnswer: "Cột sống",
      explanation:
        "Đáp án đúng: Cột sống. Động vật có xương sống có cột sống thuộc bộ xương trong, giúp nâng đỡ cơ thể và bảo vệ tủy sống.",
    },

    {
      id: "biology-b04-006",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Nhóm nào sau đây là động vật có xương sống?",
      answers: [
        "Cá",
        "Giun đất",
        "Sứa",
        "Ốc sên",
      ],
      correctAnswer: "Cá",
      explanation:
        "Đáp án đúng: Cá. Cá thuộc động vật có xương sống, trong khi giun đất, sứa và ốc sên đều thuộc các nhóm động vật không xương sống.",
    },

    {
      id: "biology-b04-007",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Nhóm nào sau đây là động vật không xương sống?",
      answers: [
        "Côn trùng",
        "Chim",
        "Thú",
        "Bò sát",
      ],
      correctAnswer: "Côn trùng",
      explanation:
        "Đáp án đúng: Côn trùng. Côn trùng thuộc ngành Chân khớp và không có cột sống.",
    },

    {
      id: "biology-b04-008",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Hệ cơ quan nào tiếp nhận thông tin và phối hợp nhanh hoạt động của cơ thể động vật?",
      answers: [
        "Hệ thần kinh",
        "Hệ tiêu hóa",
        "Hệ bài tiết",
        "Hệ sinh dục",
      ],
      correctAnswer: "Hệ thần kinh",
      explanation:
        "Đáp án đúng: Hệ thần kinh. Hệ thần kinh tiếp nhận kích thích, xử lý thông tin và điều khiển nhiều phản ứng của cơ thể.",
    },

    {
      id: "biology-b04-009",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Hệ cơ quan nào có chức năng phân giải thức ăn và hấp thu chất dinh dưỡng?",
      answers: [
        "Hệ tiêu hóa",
        "Hệ thần kinh",
        "Hệ sinh dục",
        "Hệ vận động",
      ],
      correctAnswer: "Hệ tiêu hóa",
      explanation:
        "Đáp án đúng: Hệ tiêu hóa. Hệ tiêu hóa biến đổi thức ăn thành những chất cơ thể có thể hấp thu và sử dụng.",
    },

    {
      id: "biology-b04-010",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Hô hấp ở động vật có mục đích quan trọng nào?",
      answers: [
        "Trao đổi khí với môi trường",
        "Tạo ánh sáng",
        "Tạo diệp lục",
        "Tạo thành tế bào cellulose",
      ],
      correctAnswer: "Trao đổi khí với môi trường",
      explanation:
        "Đáp án đúng: Trao đổi khí với môi trường. Động vật thường lấy oxy phục vụ hô hấp tế bào và thải carbon dioxide ra môi trường.",
    },

    {
      id: "biology-b04-011",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Bề mặt trao đổi khí hiệu quả thường có đặc điểm nào?",
      answers: [
        "Mỏng và có diện tích bề mặt lớn",
        "Rất dày và hoàn toàn khô",
        "Không tiếp xúc môi trường",
        "Không cho khí khuếch tán",
      ],
      correctAnswer: "Mỏng và có diện tích bề mặt lớn",
      explanation:
        "Đáp án đúng: Mỏng và có diện tích bề mặt lớn. Những đặc điểm này giúp tăng tốc độ khuếch tán khí qua bề mặt trao đổi.",
    },

    {
      id: "biology-b04-012",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cơ quan hô hấp đặc trưng của phần lớn cá là gì?",
      answers: [
        "Mang",
        "Phổi",
        "Khí quản",
        "Da khô",
      ],
      correctAnswer: "Mang",
      explanation:
        "Đáp án đúng: Mang. Mang giúp cá lấy oxy hòa tan trong nước và thải carbon dioxide.",
    },

    {
      id: "biology-b04-013",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Phần lớn thú trưởng thành trao đổi khí chủ yếu bằng cơ quan nào?",
      answers: [
        "Phổi",
        "Mang",
        "Khí quản côn trùng",
        "Lục lạp",
      ],
      correctAnswer: "Phổi",
      explanation:
        "Đáp án đúng: Phổi. Phổi có bề mặt trao đổi khí lớn và liên hệ chặt chẽ với hệ tuần hoàn.",
    },

    {
      id: "biology-b04-014",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Hệ tuần hoàn có chức năng cơ bản nào?",
      answers: [
        "Vận chuyển các chất trong cơ thể",
        "Tạo DNA",
        "Quang hợp",
        "Tạo thành tế bào",
      ],
      correctAnswer: "Vận chuyển các chất trong cơ thể",
      explanation:
        "Đáp án đúng: Vận chuyển các chất trong cơ thể. Hệ tuần hoàn phân phối khí, chất dinh dưỡng, hormone và vận chuyển nhiều sản phẩm chuyển hóa.",
    },

    {
      id: "biology-b04-015",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Trong hệ tuần hoàn kín, máu có đặc điểm nào?",
      answers: [
        "Lưu thông trong hệ thống mạch",
        "Luôn chảy tự do trong khoang cơ thể",
        "Không được tim bơm",
        "Không vận chuyển chất",
      ],
      correctAnswer: "Lưu thông trong hệ thống mạch",
      explanation:
        "Đáp án đúng: Lưu thông trong hệ thống mạch. Trong hệ tuần hoàn kín, máu được duy trì trong tim và hệ mạch.",
    },

    {
      id: "biology-b04-016",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Hệ bài tiết có vai trò quan trọng nào?",
      answers: [
        "Loại bỏ các sản phẩm chuyển hóa không cần thiết",
        "Tạo ánh sáng",
        "Tạo thức ăn bằng quang hợp",
        "Tạo thành tế bào",
      ],
      correctAnswer: "Loại bỏ các sản phẩm chuyển hóa không cần thiết",
      explanation:
        "Đáp án đúng: Loại bỏ các sản phẩm chuyển hóa không cần thiết. Bài tiết đồng thời góp phần duy trì cân bằng môi trường bên trong cơ thể.",
    },

    {
      id: "biology-b04-017",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Khả năng giữ môi trường bên trong cơ thể tương đối ổn định được gọi là gì?",
      answers: [
        "Cân bằng nội môi",
        "Quang hợp",
        "Biến thái",
        "Thụ phấn",
      ],
      correctAnswer: "Cân bằng nội môi",
      explanation:
        "Đáp án đúng: Cân bằng nội môi. Đây là khả năng điều chỉnh các điều kiện bên trong như nhiệt độ, pH và nồng độ các chất trong giới hạn phù hợp.",
    },

    {
      id: "biology-b04-018",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Sinh sản hữu tính ở động vật thường có sự kết hợp của hai loại tế bào nào?",
      answers: [
        "Giao tử đực và giao tử cái",
        "Hai tế bào da",
        "Hai tế bào cơ",
        "Hai tế bào thần kinh",
      ],
      correctAnswer: "Giao tử đực và giao tử cái",
      explanation:
        "Đáp án đúng: Giao tử đực và giao tử cái. Sự kết hợp giữa các giao tử trong thụ tinh tạo thành hợp tử.",
    },

    {
      id: "biology-b04-019",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tế bào sinh dục đực ở phần lớn động vật được gọi là gì?",
      answers: [
        "Tinh trùng",
        "Trứng",
        "Hồng cầu",
        "Neuron",
      ],
      correctAnswer: "Tinh trùng",
      explanation:
        "Đáp án đúng: Tinh trùng. Tinh trùng là giao tử đực và thường mang một bộ nhiễm sắc thể đơn bội.",
    },

    {
      id: "biology-b04-020",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tế bào sinh dục cái ở động vật được gọi là gì?",
      answers: [
        "Trứng",
        "Tinh trùng",
        "Tiểu cầu",
        "Neuron",
      ],
      correctAnswer: "Trứng",
      explanation:
        "Đáp án đúng: Trứng. Trứng là giao tử cái và khi kết hợp với giao tử đực thích hợp có thể tạo thành hợp tử.",
    },

    /* =====================================================
       ĐỘNG VẬT KHÔNG XƯƠNG SỐNG
    ===================================================== */

    {
      id: "biology-b04-021",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Đặc điểm chung nhất của động vật không xương sống là gì?",
      answers: [
        "Không có cột sống",
        "Không có tế bào",
        "Không có DNA",
        "Không thể sinh sản",
      ],
      correctAnswer: "Không có cột sống",
      explanation:
        "Đáp án đúng: Không có cột sống. Động vật không xương sống bao gồm rất nhiều nhóm với cấu tạo và lối sống đa dạng.",
    },

    {
      id: "biology-b04-022",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Sứa thuộc ngành động vật nào?",
      answers: [
        "Ruột khoang",
        "Chân khớp",
        "Thân mềm",
        "Động vật có dây sống",
      ],
      correctAnswer: "Ruột khoang",
      explanation:
        "Đáp án đúng: Ruột khoang. Sứa thuộc ngành Cnidaria, nhóm có các tế bào gai chuyên hóa hỗ trợ bắt mồi và tự vệ.",
    },

    {
      id: "biology-b04-023",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Đặc điểm nổi bật của ngành Ruột khoang là sự hiện diện của loại tế bào nào?",
      answers: [
        "Tế bào gai",
        "Hồng cầu",
        "Tế bào lông hút",
        "Tế bào khí khổng",
      ],
      correctAnswer: "Tế bào gai",
      explanation:
        "Đáp án đúng: Tế bào gai. Các tế bào chuyên hóa này chứa cấu trúc có thể phóng ra để bắt mồi hoặc phòng vệ.",
    },

    {
      id: "biology-b04-024",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "San hô thuộc nhóm động vật nào?",
      answers: [
        "Ruột khoang",
        "Cá",
        "Thân mềm",
        "Bò sát",
      ],
      correctAnswer: "Ruột khoang",
      explanation:
        "Đáp án đúng: Ruột khoang. San hô là động vật thuộc ngành Cnidaria và nhiều loài sống thành tập đoàn.",
    },

    {
      id: "biology-b04-025",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Rạn san hô có ý nghĩa sinh thái quan trọng nào?",
      answers: [
        "Cung cấp môi trường sống cho rất nhiều sinh vật biển",
        "Làm đại dương không còn oxy",
        "Ngăn mọi loài cá sinh sản",
        "Chỉ tồn tại ở nước ngọt",
      ],
      correctAnswer: "Cung cấp môi trường sống cho rất nhiều sinh vật biển",
      explanation:
        "Đáp án đúng: Cung cấp môi trường sống cho rất nhiều sinh vật biển. Rạn san hô là hệ sinh thái có mức đa dạng sinh học rất cao.",
    },

    {
      id: "biology-b04-026",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Giun đất thuộc ngành nào?",
      answers: [
        "Giun đốt",
        "Thân mềm",
        "Ruột khoang",
        "Da gai",
      ],
      correctAnswer: "Giun đốt",
      explanation:
        "Đáp án đúng: Giun đốt. Cơ thể giun đất được chia thành nhiều đốt nối tiếp nhau.",
    },

    {
      id: "biology-b04-027",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Giun đất hô hấp chủ yếu qua đâu?",
      answers: [
        "Bề mặt da ẩm",
        "Phổi",
        "Mang",
        "Khí quản",
      ],
      correctAnswer: "Bề mặt da ẩm",
      explanation:
        "Đáp án đúng: Bề mặt da ẩm. Oxy và carbon dioxide khuếch tán qua bề mặt cơ thể ẩm của giun đất.",
    },

    {
      id: "biology-b04-028",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Giun đất có vai trò có lợi nào đối với đất?",
      answers: [
        "Góp phần làm đất tơi xốp và phân giải vật chất hữu cơ",
        "Làm đất mất toàn bộ khoáng chất",
        "Ngăn mọi cây phát triển",
        "Biến đất thành đá",
      ],
      correctAnswer:
        "Góp phần làm đất tơi xốp và phân giải vật chất hữu cơ",
      explanation:
        "Đáp án đúng: Góp phần làm đất tơi xốp và phân giải vật chất hữu cơ. Hoạt động đào hang và ăn vật chất hữu cơ của giun đất có ảnh hưởng tích cực tới cấu trúc đất.",
    },

    {
      id: "biology-b04-029",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Ốc sên thuộc ngành động vật nào?",
      answers: [
        "Thân mềm",
        "Chân khớp",
        "Giun đốt",
        "Da gai",
      ],
      correctAnswer: "Thân mềm",
      explanation:
        "Đáp án đúng: Thân mềm. Ốc sên thuộc ngành Mollusca, một ngành động vật không xương sống rất đa dạng.",
    },

    {
      id: "biology-b04-030",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Mực và bạch tuộc thuộc ngành nào?",
      answers: [
        "Thân mềm",
        "Chân khớp",
        "Ruột khoang",
        "Giun tròn",
      ],
      correctAnswer: "Thân mềm",
      explanation:
        "Đáp án đúng: Thân mềm. Mực và bạch tuộc thuộc lớp Chân đầu của ngành Thân mềm.",
    },

    {
      id: "biology-b04-031",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Bạch tuộc có bao nhiêu tay?",
      answers: [
        "8",
        "6",
        "10",
        "12",
      ],
      correctAnswer: "8",
      explanation:
        "Đáp án đúng: 8. Bạch tuộc có tám tay linh hoạt với nhiều giác hút hỗ trợ vận động, cảm nhận và bắt giữ thức ăn.",
    },

    {
      id: "biology-b04-032",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Mực ống thường có tổng cộng bao nhiêu phần phụ dạng tay và xúc tu quanh miệng?",
      answers: [
        "10",
        "8",
        "6",
        "12",
      ],
      correctAnswer: "10",
      explanation:
        "Đáp án đúng: 10. Mực ống điển hình có tám tay ngắn và hai xúc tu dài hơn dùng để hỗ trợ bắt mồi.",
    },

    {
      id: "biology-b04-033",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Đặc điểm nào giúp nhiều loài thân mềm như trai bảo vệ cơ thể?",
      answers: [
        "Vỏ cứng",
        "Lông vũ",
        "Xương sống",
        "Vảy sừng",
      ],
      correctAnswer: "Vỏ cứng",
      explanation:
        "Đáp án đúng: Vỏ cứng. Ở nhiều loài thân mềm, lớp vỏ giàu calcium carbonate giúp bảo vệ phần cơ thể mềm bên trong.",
    },

    /* =====================================================
       CHÂN KHỚP
    ===================================================== */

    {
      id: "biology-b04-034",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Côn trùng thuộc ngành động vật nào?",
      answers: [
        "Chân khớp",
        "Thân mềm",
        "Ruột khoang",
        "Giun đốt",
      ],
      correctAnswer: "Chân khớp",
      explanation:
        "Đáp án đúng: Chân khớp. Côn trùng thuộc ngành Arthropoda, ngành động vật có số lượng loài được mô tả rất lớn.",
    },

    {
      id: "biology-b04-035",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Đặc điểm nổi bật của động vật chân khớp là gì?",
      answers: [
        "Có các phần phụ phân đốt với khớp động",
        "Có lông vũ",
        "Có tuyến sữa",
        "Có cột sống",
      ],
      correctAnswer: "Có các phần phụ phân đốt với khớp động",
      explanation:
        "Đáp án đúng: Có các phần phụ phân đốt với khớp động. Các chân và phần phụ có khớp giúp động vật chân khớp vận động rất linh hoạt.",
    },

    {
      id: "biology-b04-036",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Bộ xương ngoài của động vật chân khớp chủ yếu chứa chất nào?",
      answers: [
        "Chitin",
        "Cellulose",
        "Hemoglobin",
        "Tinh bột",
      ],
      correctAnswer: "Chitin",
      explanation:
        "Đáp án đúng: Chitin. Chitin là polysaccharide cấu trúc quan trọng trong bộ xương ngoài của nhiều động vật chân khớp.",
    },

    {
      id: "biology-b04-037",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Vì bộ xương ngoài không lớn lên liên tục cùng cơ thể, động vật chân khớp phải thực hiện quá trình nào để tăng kích thước?",
      answers: [
        "Lột xác",
        "Quang hợp",
        "Thụ phấn",
        "Nảy mầm",
      ],
      correctAnswer: "Lột xác",
      explanation:
        "Đáp án đúng: Lột xác. Động vật chân khớp định kỳ loại bỏ lớp vỏ cũ và hình thành bộ xương ngoài mới lớn hơn.",
    },

    /* =====================================================
       CÔN TRÙNG
    ===================================================== */

    {
      id: "biology-b04-038",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cơ thể côn trùng trưởng thành điển hình được chia thành mấy phần chính?",
      answers: [
        "3",
        "2",
        "4",
        "5",
      ],
      correctAnswer: "3",
      explanation:
        "Đáp án đúng: 3. Cơ thể côn trùng điển hình gồm đầu, ngực và bụng.",
    },

    {
      id: "biology-b04-039",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Ba phần chính của cơ thể côn trùng là gì?",
      answers: [
        "Đầu, ngực và bụng",
        "Đầu, cổ và đuôi",
        "Đầu, thân và chân",
        "Ngực, bụng và đuôi",
      ],
      correctAnswer: "Đầu, ngực và bụng",
      explanation:
        "Đáp án đúng: Đầu, ngực và bụng. Đây là cách phân chia cơ thể đặc trưng của côn trùng trưởng thành.",
    },

    {
      id: "biology-b04-040",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Côn trùng trưởng thành điển hình có bao nhiêu chân?",
      answers: [
        "6",
        "8",
        "10",
        "4",
      ],
      correctAnswer: "6",
      explanation:
        "Đáp án đúng: 6. Côn trùng có ba đôi chân gắn với phần ngực.",
    },

    {
      id: "biology-b04-041",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Nhện trưởng thành thường có bao nhiêu chân?",
      answers: [
        "8",
        "6",
        "10",
        "12",
      ],
      correctAnswer: "8",
      explanation:
        "Đáp án đúng: 8. Nhện thuộc lớp Hình nhện và có bốn đôi chân, khác với ba đôi chân của côn trùng.",
    },

    {
      id: "biology-b04-042",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Nhện có phải là côn trùng không?",
      answers: [
        "Không, nhện thuộc lớp Hình nhện",
        "Có, mọi động vật nhỏ đều là côn trùng",
        "Có, vì nhện có tám chân",
        "Có, vì nhện không có xương sống",
      ],
      correctAnswer: "Không, nhện thuộc lớp Hình nhện",
      explanation:
        "Đáp án đúng: Không, nhện thuộc lớp Hình nhện. Nhện và côn trùng đều thuộc ngành Chân khớp nhưng thuộc những lớp khác nhau.",
    },

    {
      id: "biology-b04-043",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Côn trùng trao đổi khí chủ yếu thông qua hệ thống nào?",
      answers: [
        "Hệ thống khí quản",
        "Phổi giống người",
        "Mang giống cá",
        "Mạch gỗ",
      ],
      correctAnswer: "Hệ thống khí quản",
      explanation:
        "Đáp án đúng: Hệ thống khí quản. Không khí đi qua các lỗ thở rồi vào mạng lưới ống khí phân nhánh trong cơ thể.",
    },

    {
      id: "biology-b04-044",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Ong mật thuộc nhóm động vật nào?",
      answers: [
        "Côn trùng",
        "Chim",
        "Thú",
        "Bò sát",
      ],
      correctAnswer: "Côn trùng",
      explanation:
        "Đáp án đúng: Côn trùng. Ong mật có ba phần cơ thể và ba đôi chân, mang những đặc điểm điển hình của côn trùng.",
    },

    {
      id: "biology-b04-045",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Vai trò sinh thái đặc biệt quan trọng của nhiều loài ong là gì?",
      answers: [
        "Thụ phấn cho thực vật",
        "Tạo oxy bằng quang hợp",
        "Tạo đất đá",
        "Tạo mạch gỗ cho cây",
      ],
      correctAnswer: "Thụ phấn cho thực vật",
      explanation:
        "Đáp án đúng: Thụ phấn cho thực vật. Khi ong thu thập mật và phấn hoa, chúng có thể vận chuyển hạt phấn giữa các hoa.",
    },

    {
      id: "biology-b04-046",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Bướm trải qua kiểu phát triển nào?",
      answers: [
        "Biến thái hoàn toàn",
        "Không biến thái",
        "Chỉ lớn về kích thước",
        "Phân đôi",
      ],
      correctAnswer: "Biến thái hoàn toàn",
      explanation:
        "Đáp án đúng: Biến thái hoàn toàn. Vòng đời của bướm trải qua các giai đoạn trứng, ấu trùng, nhộng và trưởng thành.",
    },

    {
      id: "biology-b04-047",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Thứ tự đúng trong vòng đời của bướm là gì?",
      answers: [
        "Trứng → sâu bướm → nhộng → bướm trưởng thành",
        "Trứng → nhộng → sâu bướm → trưởng thành",
        "Nhộng → trứng → trưởng thành → sâu bướm",
        "Sâu bướm → trưởng thành → trứng → nhộng",
      ],
      correctAnswer:
        "Trứng → sâu bướm → nhộng → bướm trưởng thành",
      explanation:
        "Đáp án đúng: Trứng → sâu bướm → nhộng → bướm trưởng thành. Đây là vòng đời biến thái hoàn toàn điển hình của bướm.",
    },

    {
      id: "biology-b04-048",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Châu chấu phát triển theo kiểu biến thái nào?",
      answers: [
        "Biến thái không hoàn toàn",
        "Biến thái hoàn toàn",
        "Không trải qua bất kỳ thay đổi nào",
        "Phân đôi",
      ],
      correctAnswer: "Biến thái không hoàn toàn",
      explanation:
        "Đáp án đúng: Biến thái không hoàn toàn. Châu chấu phát triển từ trứng thành con non rồi thành con trưởng thành mà không có giai đoạn nhộng.",
    },

    /* =====================================================
       GIÁP XÁC
    ===================================================== */

    {
      id: "biology-b04-049",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tôm và cua thuộc nhóm động vật chân khớp nào?",
      answers: [
        "Giáp xác",
        "Côn trùng",
        "Hình nhện",
        "Chim",
      ],
      correctAnswer: "Giáp xác",
      explanation:
        "Đáp án đúng: Giáp xác. Tôm và cua là những đại diện quen thuộc của nhóm giáp xác thuộc ngành Chân khớp.",
    },

    {
      id: "biology-b04-050",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Phần lớn giáp xác sống dưới nước như tôm và cua trao đổi khí chủ yếu bằng gì?",
      answers: [
        "Mang",
        "Phổi",
        "Khí quản côn trùng",
        "Lục lạp",
      ],
      correctAnswer: "Mang",
      explanation:
        "Đáp án đúng: Mang. Mang tạo bề mặt trao đổi khí với nước, cho phép nhiều loài giáp xác hấp thu oxy hòa tan.",
    },

        /* =====================================================
       CÁ
       biology-b04-051 → biology-b04-075
    ===================================================== */

    {
      id: "biology-b04-051",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cá sống chủ yếu trong môi trường nào?",
      answers: ["Nước", "Không khí", "Đất khô", "Sa mạc"],
      correctAnswer: "Nước",
      explanation:
        "Đáp án đúng: Nước. Cá là nhóm động vật có xương sống thích nghi chủ yếu với đời sống trong môi trường nước.",
    },

    {
      id: "biology-b04-052",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cơ quan hô hấp chủ yếu của cá là gì?",
      answers: ["Mang", "Phổi", "Da", "Khí quản"],
      correctAnswer: "Mang",
      explanation:
        "Đáp án đúng: Mang. Mang có diện tích trao đổi khí lớn, giúp cá hấp thu oxy hòa tan trong nước và thải carbon dioxide.",
    },

    {
      id: "biology-b04-053",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cá sử dụng bộ phận nào chủ yếu để tạo lực đẩy và điều khiển chuyển động trong nước?",
      answers: ["Vây và thân", "Cánh", "Chân", "Lông vũ"],
      correctAnswer: "Vây và thân",
      explanation:
        "Đáp án đúng: Vây và thân. Sự phối hợp giữa chuyển động của thân, đuôi và các vây giúp cá tiến lên, đổi hướng và giữ thăng bằng.",
    },

    {
      id: "biology-b04-054",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Hình dạng thuôn của cơ thể nhiều loài cá mang lại lợi ích nào?",
      answers: [
        "Giảm lực cản của nước",
        "Tăng lực cản tối đa",
        "Giúp cá bay",
        "Giúp cá sống không cần oxy",
      ],
      correctAnswer: "Giảm lực cản của nước",
      explanation:
        "Đáp án đúng: Giảm lực cản của nước. Cơ thể thuôn giúp nước đi qua thuận lợi hơn và hỗ trợ cá bơi hiệu quả.",
    },

    {
      id: "biology-b04-055",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cá mập thuộc nhóm cá nào?",
      answers: ["Cá sụn", "Cá xương", "Lưỡng cư", "Bò sát"],
      correctAnswer: "Cá sụn",
      explanation:
        "Đáp án đúng: Cá sụn. Bộ xương của cá mập được cấu tạo chủ yếu từ sụn thay vì xương cứng.",
    },

    {
      id: "biology-b04-056",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cá đuối thuộc nhóm nào?",
      answers: ["Cá sụn", "Cá xương", "Thú", "Lưỡng cư"],
      correctAnswer: "Cá sụn",
      explanation:
        "Đáp án đúng: Cá sụn. Cá đuối cùng cá mập thuộc nhóm cá sụn và có bộ xương chủ yếu bằng sụn.",
    },

    {
      id: "biology-b04-057",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Đặc điểm cơ bản phân biệt cá sụn với cá xương là gì?",
      answers: [
        "Bộ xương cá sụn chủ yếu bằng sụn",
        "Cá sụn không có tế bào",
        "Cá sụn không cần oxy",
        "Cá sụn luôn sống trên cạn",
      ],
      correctAnswer: "Bộ xương cá sụn chủ yếu bằng sụn",
      explanation:
        "Đáp án đúng: Bộ xương cá sụn chủ yếu bằng sụn. Đây là một trong những đặc điểm quan trọng phân biệt cá sụn với cá xương.",
    },

    {
      id: "biology-b04-058",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Cơ quan đường bên của cá giúp cá chủ yếu cảm nhận điều gì?",
      answers: [
        "Dao động và chuyển động của nước",
        "Ánh sáng Mặt Trời từ không gian",
        "Mùi trong không khí trên cao",
        "Từ trường của mọi hành tinh",
      ],
      correctAnswer: "Dao động và chuyển động của nước",
      explanation:
        "Đáp án đúng: Dao động và chuyển động của nước. Hệ đường bên giúp cá phát hiện những thay đổi cơ học trong môi trường nước.",
    },

    {
      id: "biology-b04-059",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Bóng hơi ở nhiều loài cá xương có chức năng quan trọng nào?",
      answers: [
        "Điều chỉnh độ nổi",
        "Tạo thức ăn",
        "Bơm máu",
        "Tạo xương",
      ],
      correctAnswer: "Điều chỉnh độ nổi",
      explanation:
        "Đáp án đúng: Điều chỉnh độ nổi. Bằng cách điều chỉnh lượng khí trong bóng hơi, nhiều loài cá xương có thể duy trì độ sâu với ít năng lượng hơn.",
    },

    {
      id: "biology-b04-060",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Cá mập thường không có cấu trúc điều chỉnh độ nổi nào phổ biến ở nhiều cá xương?",
      answers: ["Bóng hơi", "Mang", "Tim", "Não"],
      correctAnswer: "Bóng hơi",
      explanation:
        "Đáp án đúng: Bóng hơi. Cá mập không có bóng hơi điển hình như nhiều loài cá xương và sử dụng các cơ chế khác để hỗ trợ độ nổi.",
    },

    {
      id: "biology-b04-061",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Tim của cá điển hình có bao nhiêu ngăn chính?",
      answers: ["2", "3", "4", "5"],
      correctAnswer: "2",
      explanation:
        "Đáp án đúng: 2. Tim cá điển hình gồm một tâm nhĩ và một tâm thất chính.",
    },

    {
      id: "biology-b04-062",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Hệ tuần hoàn của cá thuộc dạng nào?",
      answers: [
        "Tuần hoàn kín",
        "Không có tuần hoàn",
        "Chỉ tuần hoàn hở",
        "Máu không đi qua mạch",
      ],
      correctAnswer: "Tuần hoàn kín",
      explanation:
        "Đáp án đúng: Tuần hoàn kín. Máu của cá lưu thông trong hệ thống tim và mạch máu.",
    },

    {
      id: "biology-b04-063",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Trong một vòng tuần hoàn điển hình của cá, máu từ tim được đưa tới cơ quan nào trước để trao đổi khí?",
      answers: ["Mang", "Dạ dày", "Thận", "Não"],
      correctAnswer: "Mang",
      explanation:
        "Đáp án đúng: Mang. Máu được tim bơm tới mang để nhận oxy trước khi tiếp tục phân phối tới các mô của cơ thể.",
    },

    {
      id: "biology-b04-064",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Phần lớn cá là động vật biến nhiệt. Điều này có nghĩa là gì?",
      answers: [
        "Nhiệt độ cơ thể chịu ảnh hưởng mạnh của môi trường",
        "Nhiệt độ cơ thể luôn đúng 37°C",
        "Cá không có nhiệt độ",
        "Cá tự tạo nhiệt vô hạn",
      ],
      correctAnswer: "Nhiệt độ cơ thể chịu ảnh hưởng mạnh của môi trường",
      explanation:
        "Đáp án đúng: Nhiệt độ cơ thể chịu ảnh hưởng mạnh của môi trường. Nhiệt độ cơ thể của phần lớn cá thay đổi theo điều kiện nhiệt của môi trường xung quanh.",
    },

    {
      id: "biology-b04-065",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Phần lớn cá di chuyển về phía trước nhờ chuyển động chính của bộ phận nào?",
      answers: ["Thân và đuôi", "Mang", "Mắt", "Miệng"],
      correctAnswer: "Thân và đuôi",
      explanation:
        "Đáp án đúng: Thân và đuôi. Các chuyển động uốn của thân và đuôi tạo lực đẩy giúp cá tiến về phía trước.",
    },

    {
      id: "biology-b04-066",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Vây ngực và vây bụng của nhiều loài cá có vai trò nào?",
      answers: [
        "Điều khiển hướng và giữ thăng bằng",
        "Tạo máu",
        "Tiêu hóa thức ăn",
        "Tạo trứng",
      ],
      correctAnswer: "Điều khiển hướng và giữ thăng bằng",
      explanation:
        "Đáp án đúng: Điều khiển hướng và giữ thăng bằng. Các vây phối hợp giúp cá điều chỉnh tư thế và chuyển động trong môi trường ba chiều.",
    },

    {
      id: "biology-b04-067",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Vảy và lớp chất nhầy trên da nhiều loài cá có tác dụng nào?",
      answers: [
        "Bảo vệ cơ thể và góp phần giảm ma sát",
        "Tạo xương sống",
        "Thay thế hoàn toàn mang",
        "Tạo ánh sáng",
      ],
      correctAnswer: "Bảo vệ cơ thể và góp phần giảm ma sát",
      explanation:
        "Đáp án đúng: Bảo vệ cơ thể và góp phần giảm ma sát. Lớp phủ ngoài vừa bảo vệ bề mặt vừa giúp cá di chuyển thuận lợi trong nước.",
    },

    {
      id: "biology-b04-068",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Cá nước ngọt phải đối mặt với xu hướng nào do thẩm thấu?",
      answers: [
        "Nước có xu hướng đi vào cơ thể",
        "Nước luôn bị hút hết khỏi cơ thể",
        "Không có trao đổi nước",
        "Nước biến thành glucose",
      ],
      correctAnswer: "Nước có xu hướng đi vào cơ thể",
      explanation:
        "Đáp án đúng: Nước có xu hướng đi vào cơ thể. Dịch cơ thể của cá nước ngọt thường có nồng độ chất tan cao hơn môi trường nước xung quanh.",
    },

    {
      id: "biology-b04-069",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Cá biển xương thường phải đối mặt với vấn đề sinh lý nào?",
      answers: [
        "Có xu hướng mất nước ra môi trường",
        "Luôn nhận quá nhiều nước bằng thẩm thấu",
        "Không cần điều hòa muối",
        "Không có trao đổi nước",
      ],
      correctAnswer: "Có xu hướng mất nước ra môi trường",
      explanation:
        "Đáp án đúng: Có xu hướng mất nước ra môi trường. Môi trường nước biển có nồng độ muối cao nên nhiều cá biển xương cần những cơ chế điều hòa nước và ion thích hợp.",
    },

    {
      id: "biology-b04-070",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Cá hồi nổi tiếng với tập tính di cư nào?",
      answers: [
        "Nhiều loài từ biển trở về nước ngọt để sinh sản",
        "Từ đất liền bay ra biển",
        "Chỉ sống trong sa mạc",
        "Không bao giờ di chuyển",
      ],
      correctAnswer: "Nhiều loài từ biển trở về nước ngọt để sinh sản",
      explanation:
        "Đáp án đúng: Nhiều loài từ biển trở về nước ngọt để sinh sản. Cá hồi là ví dụ nổi tiếng về hiện tượng di cư giữa môi trường biển và nước ngọt.",
    },

    {
      id: "biology-b04-071",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Cá ngựa đực nổi bật với đặc điểm sinh sản nào?",
      answers: [
        "Mang phôi trong túi ấp",
        "Đẻ trứng trên cây",
        "Không tham gia sinh sản",
        "Nuôi con bằng sữa",
      ],
      correctAnswer: "Mang phôi trong túi ấp",
      explanation:
        "Đáp án đúng: Mang phôi trong túi ấp. Ở cá ngựa, con cái chuyển trứng vào túi ấp của con đực và con đực mang phôi trong quá trình phát triển.",
    },

    {
      id: "biology-b04-072",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cá voi có phải là cá không?",
      answers: [
        "Không, cá voi là động vật có vú",
        "Có, vì sống dưới nước",
        "Có, vì có vây",
        "Có, vì cơ thể lớn",
      ],
      correctAnswer: "Không, cá voi là động vật có vú",
      explanation:
        "Đáp án đúng: Không, cá voi là động vật có vú. Cá voi hô hấp bằng phổi, sinh con và con non được nuôi bằng sữa.",
    },

    {
      id: "biology-b04-073",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cá heo thuộc lớp động vật nào?",
      answers: ["Thú", "Cá", "Bò sát", "Lưỡng cư"],
      correctAnswer: "Thú",
      explanation:
        "Đáp án đúng: Thú. Mặc dù sống hoàn toàn dưới nước, cá heo là động vật có vú và hô hấp bằng phổi.",
    },

    {
      id: "biology-b04-074",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Vì sao cá không thể lấy oxy trực tiếp từ phân tử H₂O bằng mang?",
      answers: [
        "Mang lấy oxy hòa tan trong nước chứ không phân tách phân tử nước",
        "Cá không cần oxy",
        "Mang chỉ hấp thu hydro",
        "Cá tự tạo oxy bằng quang hợp",
      ],
      correctAnswer:
        "Mang lấy oxy hòa tan trong nước chứ không phân tách phân tử nước",
      explanation:
        "Đáp án đúng: Mang lấy oxy hòa tan trong nước chứ không phân tách phân tử nước. Oxy mà cá sử dụng tồn tại dưới dạng khí oxy hòa tan trong môi trường nước.",
    },

    {
      id: "biology-b04-075",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Đặc điểm nào kết hợp tốt nhất giúp cá thích nghi với đời sống dưới nước?",
      answers: [
        "Cơ thể thuôn, vây và mang",
        "Lông vũ, cánh và phổi",
        "Da khô, chân dài và khí quản",
        "Tuyến sữa và lông mao",
      ],
      correctAnswer: "Cơ thể thuôn, vây và mang",
      explanation:
        "Đáp án đúng: Cơ thể thuôn, vây và mang. Những đặc điểm này lần lượt hỗ trợ giảm lực cản, vận động và trao đổi khí trong môi trường nước.",
    },

    /* =====================================================
       LƯỠNG CƯ
       biology-b04-076 → biology-b04-095
    ===================================================== */

    {
      id: "biology-b04-076",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Ếch thuộc lớp động vật nào?",
      answers: ["Lưỡng cư", "Bò sát", "Thú", "Chim"],
      correctAnswer: "Lưỡng cư",
      explanation:
        "Đáp án đúng: Lưỡng cư. Ếch là đại diện quen thuộc của nhóm động vật có xương sống có vòng đời liên hệ chặt chẽ với cả môi trường nước và trên cạn.",
    },

    {
      id: "biology-b04-077",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tên gọi 'lưỡng cư' phản ánh đặc điểm chung nào của nhiều loài trong nhóm?",
      answers: [
        "Vòng đời gắn với cả môi trường nước và trên cạn",
        "Chỉ sống ở biển sâu",
        "Chỉ sống trên cây",
        "Có hai trái tim",
      ],
      correctAnswer: "Vòng đời gắn với cả môi trường nước và trên cạn",
      explanation:
        "Đáp án đúng: Vòng đời gắn với cả môi trường nước và trên cạn. Nhiều loài lưỡng cư sinh sản trong nước nhưng con trưởng thành có thể sống phần lớn thời gian trên cạn.",
    },

    {
      id: "biology-b04-078",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Ấu trùng của ếch thường được gọi là gì?",
      answers: ["Nòng nọc", "Nhộng", "Sâu non", "Ấu trùng cá"],
      correctAnswer: "Nòng nọc",
      explanation:
        "Đáp án đúng: Nòng nọc. Nòng nọc là giai đoạn ấu trùng sống trong nước của ếch và nhiều loài lưỡng cư không đuôi.",
    },

    {
      id: "biology-b04-079",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Nòng nọc hô hấp chủ yếu bằng cơ quan nào trong giai đoạn đầu?",
      answers: ["Mang", "Phổi", "Khí quản", "Túi khí"],
      correctAnswer: "Mang",
      explanation:
        "Đáp án đúng: Mang. Trong giai đoạn sống dưới nước, nòng nọc sử dụng mang để trao đổi khí.",
    },

    {
      id: "biology-b04-080",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Ếch trưởng thành hô hấp chủ yếu nhờ những cơ quan nào?",
      answers: [
        "Phổi và da",
        "Chỉ mang",
        "Chỉ khí quản",
        "Chỉ túi khí",
      ],
      correctAnswer: "Phổi và da",
      explanation:
        "Đáp án đúng: Phổi và da. Ếch trưởng thành sử dụng phổi đồng thời bề mặt da ẩm cũng đóng vai trò quan trọng trong trao đổi khí.",
    },

    {
      id: "biology-b04-081",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Tại sao da của nhiều loài lưỡng cư cần được giữ ẩm?",
      answers: [
        "Hỗ trợ trao đổi khí qua da",
        "Để tạo lông vũ",
        "Để tạo vảy cứng",
        "Để quang hợp",
      ],
      correctAnswer: "Hỗ trợ trao đổi khí qua da",
      explanation:
        "Đáp án đúng: Hỗ trợ trao đổi khí qua da. Bề mặt ẩm tạo điều kiện cho oxy và carbon dioxide hòa tan rồi khuếch tán qua da.",
    },

    {
      id: "biology-b04-082",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Lưỡng cư thuộc nhóm động vật biến nhiệt hay hằng nhiệt?",
      answers: ["Biến nhiệt", "Hằng nhiệt", "Không có nhiệt độ", "Luôn 37°C"],
      correctAnswer: "Biến nhiệt",
      explanation:
        "Đáp án đúng: Biến nhiệt. Nhiệt độ cơ thể của lưỡng cư phụ thuộc đáng kể vào nhiệt độ môi trường.",
    },

    {
      id: "biology-b04-083",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Tim của phần lớn lưỡng cư trưởng thành có bao nhiêu ngăn?",
      answers: ["3", "2", "4", "5"],
      correctAnswer: "3",
      explanation:
        "Đáp án đúng: 3. Tim của phần lớn lưỡng cư trưởng thành gồm hai tâm nhĩ và một tâm thất.",
    },

    {
      id: "biology-b04-084",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Ếch thường sinh sản ở đâu?",
      answers: [
        "Trong hoặc gần môi trường nước",
        "Chỉ trong sa mạc",
        "Chỉ trên đỉnh núi tuyết",
        "Trong tổ chim",
      ],
      correctAnswer: "Trong hoặc gần môi trường nước",
      explanation:
        "Đáp án đúng: Trong hoặc gần môi trường nước. Trứng của nhiều loài lưỡng cư không có lớp vỏ cứng chống mất nước nên sự sinh sản thường phụ thuộc môi trường ẩm hoặc nước.",
    },

    {
      id: "biology-b04-085",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Ở nhiều loài ếch, thụ tinh thường diễn ra theo hình thức nào?",
      answers: [
        "Thụ tinh ngoài",
        "Luôn thụ tinh trong",
        "Không có thụ tinh",
        "Nảy chồi",
      ],
      correctAnswer: "Thụ tinh ngoài",
      explanation:
        "Đáp án đúng: Thụ tinh ngoài. Ở nhiều loài ếch, trứng và tinh trùng được giải phóng vào môi trường nước và sự thụ tinh diễn ra bên ngoài cơ thể con cái.",
    },

    {
      id: "biology-b04-086",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Quá trình nòng nọc phát triển thành ếch trưởng thành được gọi là gì?",
      answers: ["Biến thái", "Quang hợp", "Nảy mầm", "Thụ phấn"],
      correctAnswer: "Biến thái",
      explanation:
        "Đáp án đúng: Biến thái. Trong quá trình này, cơ thể nòng nọc thay đổi mạnh về hình thái và sinh lý để trở thành ếch trưởng thành.",
    },

    {
      id: "biology-b04-087",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Trong quá trình biến thái của ếch, bộ phận nào phát triển để thích nghi với vận động trên cạn?",
      answers: ["Các chi", "Mang ngoài", "Vây cá", "Lông vũ"],
      correctAnswer: "Các chi",
      explanation:
        "Đáp án đúng: Các chi. Chân sau và chân trước phát triển giúp ếch chuyển từ kiểu vận động của nòng nọc sang bơi, nhảy và di chuyển trên cạn.",
    },

    {
      id: "biology-b04-088",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Điều gì thường xảy ra với đuôi của nòng nọc khi biến thái thành ếch?",
      answers: [
        "Dần được hấp thu",
        "Phát triển thành cánh",
        "Biến thành mang",
        "Biến thành vỏ cứng",
      ],
      correctAnswer: "Dần được hấp thu",
      explanation:
        "Đáp án đúng: Dần được hấp thu. Các mô của đuôi được phân giải và tái sử dụng trong quá trình biến thái.",
    },

    {
      id: "biology-b04-089",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Kỳ giông thuộc nhóm nào?",
      answers: ["Lưỡng cư", "Bò sát", "Thú", "Cá"],
      correctAnswer: "Lưỡng cư",
      explanation:
        "Đáp án đúng: Lưỡng cư. Kỳ giông là một nhóm lưỡng cư có đuôi, khác với ếch và cóc trưởng thành thuộc nhóm không đuôi.",
    },

    {
      id: "biology-b04-090",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cóc thuộc nhóm động vật nào?",
      answers: ["Lưỡng cư", "Bò sát", "Cá", "Chim"],
      correctAnswer: "Lưỡng cư",
      explanation:
        "Đáp án đúng: Lưỡng cư. Cóc cùng với ếch thuộc bộ lưỡng cư không đuôi.",
    },

    {
      id: "biology-b04-091",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Da thấm nước khiến lưỡng cư đặc biệt nhạy cảm với yếu tố nào?",
      answers: [
        "Ô nhiễm môi trường",
        "Từ trường Mặt Trời",
        "Ánh sáng từ các ngôi sao",
        "Trọng lực bằng không",
      ],
      correctAnswer: "Ô nhiễm môi trường",
      explanation:
        "Đáp án đúng: Ô nhiễm môi trường. Da lưỡng cư tương đối thấm nên nhiều chất ô nhiễm trong nước và đất có thể ảnh hưởng trực tiếp đến cơ thể chúng.",
    },

    {
      id: "biology-b04-092",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Vì sao lưỡng cư thường được sử dụng như sinh vật chỉ thị môi trường?",
      answers: [
        "Chúng nhạy cảm với nhiều thay đổi của môi trường",
        "Chúng không chịu ảnh hưởng bởi ô nhiễm",
        "Chúng sống được ở mọi nơi",
        "Chúng không cần nước",
      ],
      correctAnswer: "Chúng nhạy cảm với nhiều thay đổi của môi trường",
      explanation:
        "Đáp án đúng: Chúng nhạy cảm với nhiều thay đổi của môi trường. Đặc điểm da, vòng đời và sự phụ thuộc vào cả môi trường nước lẫn trên cạn khiến nhiều quần thể lưỡng cư phản ứng rõ với biến đổi môi trường.",
    },

    {
      id: "biology-b04-093",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Ếch có vai trò nào trong lưới thức ăn?",
      answers: [
        "Vừa là động vật săn mồi vừa là thức ăn của nhiều loài khác",
        "Không tham gia lưới thức ăn",
        "Chỉ là sinh vật sản xuất",
        "Tự tạo thức ăn bằng quang hợp",
      ],
      correctAnswer:
        "Vừa là động vật săn mồi vừa là thức ăn của nhiều loài khác",
      explanation:
        "Đáp án đúng: Vừa là động vật săn mồi vừa là thức ăn của nhiều loài khác. Ếch có thể ăn côn trùng và đồng thời trở thành thức ăn cho rắn, chim, cá cùng nhiều động vật khác.",
    },

    {
      id: "biology-b04-094",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Một lợi ích sinh thái của nhiều loài ếch và cóc là gì?",
      answers: [
        "Kiểm soát số lượng nhiều loài côn trùng",
        "Tạo oxy bằng quang hợp",
        "Tạo khoáng chất từ ánh sáng",
        "Làm nước biển biến thành nước ngọt",
      ],
      correctAnswer: "Kiểm soát số lượng nhiều loài côn trùng",
      explanation:
        "Đáp án đúng: Kiểm soát số lượng nhiều loài côn trùng. Nhiều loài lưỡng cư ăn lượng lớn côn trùng và góp phần duy trì cân bằng sinh thái.",
    },

    {
      id: "biology-b04-095",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Đặc điểm nào khiến lưỡng cư chưa hoàn toàn độc lập với môi trường nước?",
      answers: [
        "Sinh sản và phát triển ban đầu của nhiều loài vẫn phụ thuộc nước",
        "Tất cả lưỡng cư đều có mang suốt đời",
        "Lưỡng cư không có phổi",
        "Lưỡng cư không thể sống trên cạn",
      ],
      correctAnswer:
        "Sinh sản và phát triển ban đầu của nhiều loài vẫn phụ thuộc nước",
      explanation:
        "Đáp án đúng: Sinh sản và phát triển ban đầu của nhiều loài vẫn phụ thuộc nước. Trứng thiếu lớp vỏ chống mất nước hiệu quả và ấu trùng của nhiều loài phát triển trong môi trường nước.",
    },

    /* =====================================================
       BÒ SÁT
       biology-b04-096 → biology-b04-115
    ===================================================== */

    {
      id: "biology-b04-096",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Rắn thuộc lớp động vật nào?",
      answers: ["Bò sát", "Lưỡng cư", "Thú", "Cá"],
      correctAnswer: "Bò sát",
      explanation:
        "Đáp án đúng: Bò sát. Rắn thuộc lớp Reptilia và có nhiều đặc điểm thích nghi với đời sống trên cạn.",
    },

    {
      id: "biology-b04-097",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Thằn lằn thuộc nhóm động vật nào?",
      answers: ["Bò sát", "Lưỡng cư", "Chim", "Thú"],
      correctAnswer: "Bò sát",
      explanation:
        "Đáp án đúng: Bò sát. Thằn lằn là một trong những nhóm bò sát phổ biến và phân bố rộng.",
    },

    {
      id: "biology-b04-098",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cá sấu thuộc lớp nào?",
      answers: ["Bò sát", "Cá", "Lưỡng cư", "Thú"],
      correctAnswer: "Bò sát",
      explanation:
        "Đáp án đúng: Bò sát. Dù dành nhiều thời gian trong nước, cá sấu là bò sát và hô hấp bằng phổi.",
    },

    {
      id: "biology-b04-099",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Rùa thuộc nhóm nào?",
      answers: ["Bò sát", "Lưỡng cư", "Thú", "Cá"],
      correctAnswer: "Bò sát",
      explanation:
        "Đáp án đúng: Bò sát. Rùa là bò sát có cơ thể được bảo vệ đặc biệt bởi mai và yếm.",
    },

    {
      id: "biology-b04-100",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Bò sát hô hấp chủ yếu bằng gì?",
      answers: ["Phổi", "Mang", "Da", "Khí quản côn trùng"],
      correctAnswer: "Phổi",
      explanation:
        "Đáp án đúng: Phổi. Bò sát hô hấp bằng phổi trong suốt giai đoạn sống sau khi nở.",
    },

    {
      id: "biology-b04-101",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Da của phần lớn bò sát có đặc điểm nào?",
      answers: [
        "Khô và có lớp vảy sừng",
        "Luôn ẩm và trơn như ếch",
        "Phủ lông vũ",
        "Phủ lông mao dày",
      ],
      correctAnswer: "Khô và có lớp vảy sừng",
      explanation:
        "Đáp án đúng: Khô và có lớp vảy sừng. Lớp phủ giàu keratin giúp bảo vệ cơ thể và hạn chế mất nước.",
    },

    {
      id: "biology-b04-102",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Lớp vảy sừng của bò sát có lợi ích quan trọng nào khi sống trên cạn?",
      answers: [
        "Hạn chế mất nước",
        "Giúp quang hợp",
        "Hấp thu oxy thay phổi",
        "Tạo sữa",
      ],
      correctAnswer: "Hạn chế mất nước",
      explanation:
        "Đáp án đúng: Hạn chế mất nước. Lớp da sừng hóa là một thích nghi quan trọng giúp bò sát sống hiệu quả hơn trong môi trường trên cạn.",
    },

    {
      id: "biology-b04-103",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Bò sát là động vật biến nhiệt hay hằng nhiệt?",
      answers: ["Biến nhiệt", "Hằng nhiệt", "Không có nhiệt độ", "Luôn 37°C"],
      correctAnswer: "Biến nhiệt",
      explanation:
        "Đáp án đúng: Biến nhiệt. Nhiệt độ cơ thể của bò sát chịu ảnh hưởng đáng kể từ nhiệt độ môi trường.",
    },

    {
      id: "biology-b04-104",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Tại sao nhiều loài bò sát thường phơi nắng vào buổi sáng?",
      answers: [
        "Để tăng nhiệt độ cơ thể",
        "Để quang hợp",
        "Để tạo lông",
        "Để hấp thu nước qua vảy",
      ],
      correctAnswer: "Để tăng nhiệt độ cơ thể",
      explanation:
        "Đáp án đúng: Để tăng nhiệt độ cơ thể. Là động vật biến nhiệt, bò sát thường sử dụng nguồn nhiệt từ môi trường để điều chỉnh nhiệt độ cơ thể.",
    },

    {
      id: "biology-b04-105",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Thụ tinh ở bò sát chủ yếu diễn ra theo hình thức nào?",
      answers: [
        "Thụ tinh trong",
        "Thụ tinh ngoài",
        "Không cần giao tử",
        "Nảy chồi",
      ],
      correctAnswer: "Thụ tinh trong",
      explanation:
        "Đáp án đúng: Thụ tinh trong. Đây là một đặc điểm quan trọng giúp quá trình sinh sản của bò sát ít phụ thuộc vào môi trường nước hơn lưỡng cư.",
    },

    {
      id: "biology-b04-106",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Trứng có màng ối của bò sát mang lại lợi thế tiến hóa quan trọng nào?",
      answers: [
        "Cho phép phôi phát triển trên cạn tốt hơn",
        "Cho phép phôi quang hợp",
        "Giúp trứng không cần oxy",
        "Biến trứng thành hạt",
      ],
      correctAnswer: "Cho phép phôi phát triển trên cạn tốt hơn",
      explanation:
        "Đáp án đúng: Cho phép phôi phát triển trên cạn tốt hơn. Các màng phôi và lớp vỏ bảo vệ tạo môi trường thích hợp cho phôi phát triển mà không phải nằm trực tiếp trong nước.",
    },

    {
      id: "biology-b04-107",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Đặc điểm sinh sản nào giúp bò sát độc lập với môi trường nước hơn lưỡng cư?",
      answers: [
        "Thụ tinh trong và trứng có màng phôi bảo vệ",
        "Thụ tinh ngoài và trứng không có vỏ",
        "Ấu trùng có mang",
        "Trứng phải phát triển hoàn toàn trong nước",
      ],
      correctAnswer:
        "Thụ tinh trong và trứng có màng phôi bảo vệ",
      explanation:
        "Đáp án đúng: Thụ tinh trong và trứng có màng phôi bảo vệ. Những đặc điểm này là bước thích nghi quan trọng của động vật có xương sống với sinh sản trên cạn.",
    },

    {
      id: "biology-b04-108",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Tim của phần lớn bò sát có cấu tạo như thế nào?",
      answers: [
        "3 ngăn với tâm thất chưa ngăn hoàn toàn",
        "2 ngăn",
        "4 ngăn hoàn toàn ở mọi loài",
        "1 ngăn",
      ],
      correctAnswer: "3 ngăn với tâm thất chưa ngăn hoàn toàn",
      explanation:
        "Đáp án đúng: 3 ngăn với tâm thất chưa ngăn hoàn toàn. Phần lớn bò sát có hai tâm nhĩ và một tâm thất có vách ngăn chưa hoàn chỉnh.",
    },

    {
      id: "biology-b04-109",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Nhóm bò sát hiện đại nào có tim 4 ngăn hoàn chỉnh?",
      answers: ["Cá sấu", "Rắn", "Thằn lằn", "Rùa"],
      correctAnswer: "Cá sấu",
      explanation:
        "Đáp án đúng: Cá sấu. Cá sấu có tim bốn ngăn hoàn chỉnh, khác với cấu tạo tim điển hình ba ngăn của phần lớn bò sát khác.",
    },

    {
      id: "biology-b04-110",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Rắn sử dụng bộ phận nào để thu nhận các phân tử mùi trong môi trường rồi đưa tới cơ quan cảm giác chuyên hóa?",
      answers: ["Lưỡi chẻ", "Đuôi", "Vảy bụng", "Răng"],
      correctAnswer: "Lưỡi chẻ",
      explanation:
        "Đáp án đúng: Lưỡi chẻ. Rắn liên tục đưa lưỡi ra ngoài để thu nhận các phân tử hóa học rồi chuyển chúng tới cơ quan Jacobson trong khoang miệng.",
    },

    {
      id: "biology-b04-111",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Nọc độc của rắn độc chủ yếu có vai trò nào?",
      answers: [
        "Hỗ trợ bắt mồi và tự vệ",
        "Giúp rắn quang hợp",
        "Giúp rắn tạo lông",
        "Giúp rắn thở dưới nước bằng mang",
      ],
      correctAnswer: "Hỗ trợ bắt mồi và tự vệ",
      explanation:
        "Đáp án đúng: Hỗ trợ bắt mồi và tự vệ. Nọc độc là hỗn hợp nhiều chất sinh học có thể tác động tới hệ thần kinh, máu hoặc mô của con mồi tùy loài.",
    },

    {
      id: "biology-b04-112",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Rắn thay lớp da ngoài định kỳ thông qua quá trình nào?",
      answers: ["Lột xác", "Biến thái", "Quang hợp", "Thụ phấn"],
      correctAnswer: "Lột xác",
      explanation:
        "Đáp án đúng: Lột xác. Khi cơ thể phát triển, lớp biểu bì ngoài cũ được thay thế bằng lớp mới.",
    },

    {
      id: "biology-b04-113",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Mai rùa có chức năng chính nào?",
      answers: [
        "Bảo vệ cơ thể",
        "Giúp rùa quang hợp",
        "Tạo oxy",
        "Tạo sữa",
      ],
      correctAnswer: "Bảo vệ cơ thể",
      explanation:
        "Đáp án đúng: Bảo vệ cơ thể. Mai rùa là cấu trúc xương đặc biệt liên kết với bộ xương và tạo lớp bảo vệ rất hiệu quả.",
    },

    {
      id: "biology-b04-114",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Rùa biển hô hấp bằng gì?",
      answers: ["Phổi", "Mang", "Khí quản", "Lông"],
      correctAnswer: "Phổi",
      explanation:
        "Đáp án đúng: Phổi. Dù dành phần lớn cuộc đời trong đại dương, rùa biển vẫn phải nổi lên mặt nước để hít không khí.",
    },

    {
      id: "biology-b04-115",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "So với lưỡng cư, đặc điểm nào giúp bò sát thích nghi tốt hơn với môi trường khô trên cạn?",
      answers: [
        "Da sừng hóa hạn chế mất nước, phổi phát triển và sinh sản ít phụ thuộc nước",
        "Da luôn ẩm và trứng không có màng bảo vệ",
        "Hô hấp chủ yếu bằng mang",
        "Ấu trùng bắt buộc sống trong nước",
      ],
      correctAnswer:
        "Da sừng hóa hạn chế mất nước, phổi phát triển và sinh sản ít phụ thuộc nước",
      explanation:
        "Đáp án đúng: Da sừng hóa hạn chế mất nước, phổi phát triển và sinh sản ít phụ thuộc nước. Sự kết hợp các đặc điểm này giúp bò sát mở rộng mạnh khả năng sinh sống trong môi trường trên cạn.",
    },

    // =====================================================
    // TIẾP THEO: biology-b04-116 → biology-b04-200
    // 116-140: CHIM
    // 141-170: THÚ
    // 171-185: SINH SẢN & PHÁT TRIỂN
    // 186-200: TẬP TÍNH, THÍCH NGHI & TỔNG HỢP
    // =====================================================

    /* =====================================================
       CHIM
       biology-b04-116 → biology-b04-140
    ===================================================== */

    {
      id: "biology-b04-116",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Đặc điểm bao phủ cơ thể đặc trưng của chim là gì?",
      answers: ["Lông vũ", "Vảy cá", "Lông mao", "Da trần"],
      correctAnswer: "Lông vũ",
      explanation:
        "Đáp án đúng: Lông vũ. Lông vũ là đặc điểm đặc trưng của chim, có vai trò bảo vệ cơ thể, giữ nhiệt và ở nhiều loài còn hỗ trợ hoạt động bay.",
    },

    {
      id: "biology-b04-117",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Chi trước của phần lớn các loài chim đã biến đổi thành cấu trúc nào?",
      answers: ["Cánh", "Vây", "Mang", "Xúc tu"],
      correctAnswer: "Cánh",
      explanation:
        "Đáp án đúng: Cánh. Chi trước của chim biến đổi thành cánh, một thích nghi quan trọng liên quan đến khả năng bay.",
    },

    {
      id: "biology-b04-118",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Chim hô hấp chủ yếu bằng cơ quan nào?",
      answers: ["Phổi", "Mang", "Da", "Khí quản côn trùng"],
      correctAnswer: "Phổi",
      explanation:
        "Đáp án đúng: Phổi. Chim có hệ hô hấp bằng phổi phát triển cao và được hỗ trợ bởi hệ thống túi khí.",
    },

    {
      id: "biology-b04-119",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Hệ thống nào hỗ trợ hoạt động hô hấp rất hiệu quả của chim?",
      answers: ["Túi khí", "Bóng hơi", "Mang", "Tuyến mồ hôi"],
      correctAnswer: "Túi khí",
      explanation:
        "Đáp án đúng: Túi khí. Hệ thống túi khí giúp duy trì dòng không khí qua phổi và góp phần đáp ứng nhu cầu trao đổi khí cao của chim.",
    },

    {
      id: "biology-b04-120",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Tim của chim có bao nhiêu ngăn?",
      answers: ["4", "3", "2", "5"],
      correctAnswer: "4",
      explanation:
        "Đáp án đúng: 4. Tim chim gồm hai tâm nhĩ và hai tâm thất, giúp phân tách hoàn toàn máu giàu oxy và máu nghèo oxy.",
    },

    {
      id: "biology-b04-121",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Chim thuộc nhóm động vật hằng nhiệt hay biến nhiệt?",
      answers: ["Hằng nhiệt", "Biến nhiệt", "Không có nhiệt độ", "Luôn bằng nhiệt độ môi trường"],
      correctAnswer: "Hằng nhiệt",
      explanation:
        "Đáp án đúng: Hằng nhiệt. Chim có khả năng duy trì nhiệt độ cơ thể tương đối ổn định dù nhiệt độ môi trường thay đổi.",
    },

    {
      id: "biology-b04-122",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Lông vũ giúp chim duy trì nhiệt độ cơ thể bằng cách nào?",
      answers: [
        "Giữ một lớp không khí cách nhiệt quanh cơ thể",
        "Làm cơ thể hoàn toàn mất nhiệt",
        "Biến ánh sáng thành máu",
        "Thay thế hoạt động của tim",
      ],
      correctAnswer: "Giữ một lớp không khí cách nhiệt quanh cơ thể",
      explanation:
        "Đáp án đúng: Giữ một lớp không khí cách nhiệt quanh cơ thể. Lớp không khí giữa các lông làm giảm sự mất nhiệt ra môi trường.",
    },

    {
      id: "biology-b04-123",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Chim sinh sản chủ yếu bằng hình thức nào?",
      answers: ["Đẻ trứng", "Phân đôi", "Nảy chồi", "Tạo bào tử"],
      correctAnswer: "Đẻ trứng",
      explanation:
        "Đáp án đúng: Đẻ trứng. Chim thụ tinh trong và phôi tiếp tục phát triển bên trong trứng sau khi được đẻ ra.",
    },

    {
      id: "biology-b04-124",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Vỏ trứng chim có chức năng quan trọng nào?",
      answers: [
        "Bảo vệ phôi đồng thời vẫn cho phép trao đổi khí",
        "Ngăn hoàn toàn mọi khí đi qua",
        "Tạo thức ăn bằng quang hợp",
        "Giúp trứng tự di chuyển",
      ],
      correctAnswer: "Bảo vệ phôi đồng thời vẫn cho phép trao đổi khí",
      explanation:
        "Đáp án đúng: Bảo vệ phôi đồng thời vẫn cho phép trao đổi khí. Vỏ trứng có các lỗ rất nhỏ cho phép khí trao đổi giữa phôi và môi trường.",
    },

    {
      id: "biology-b04-125",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Lòng đỏ của trứng chim có vai trò chủ yếu nào?",
      answers: [
        "Cung cấp chất dinh dưỡng cho phôi",
        "Tạo cánh cho chim mẹ",
        "Hấp thu ánh sáng để quang hợp",
        "Tạo lông cho chim bố",
      ],
      correctAnswer: "Cung cấp chất dinh dưỡng cho phôi",
      explanation:
        "Đáp án đúng: Cung cấp chất dinh dưỡng cho phôi. Lòng đỏ chứa nguồn dinh dưỡng quan trọng phục vụ sự phát triển của phôi.",
    },

    {
      id: "biology-b04-126",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Chim cánh cụt có phải là chim không?",
      answers: [
        "Có, nhưng chúng không bay bằng cánh trong không khí",
        "Không, chúng là cá",
        "Không, chúng là thú",
        "Không, chúng là bò sát",
      ],
      correctAnswer: "Có, nhưng chúng không bay bằng cánh trong không khí",
      explanation:
        "Đáp án đúng: Có, nhưng chúng không bay bằng cánh trong không khí. Chim cánh cụt là chim có cánh biến đổi mạnh để bơi dưới nước.",
    },

    {
      id: "biology-b04-127",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Đà điểu có khả năng bay không?",
      answers: ["Không", "Có thể bay rất cao", "Chỉ bay dưới nước", "Chỉ bay ban đêm"],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Đà điểu là chim không biết bay nhưng có đôi chân khỏe và khả năng chạy nhanh.",
    },

    {
      id: "biology-b04-128",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Xương của nhiều loài chim bay có đặc điểm nào hỗ trợ giảm khối lượng cơ thể?",
      answers: [
        "Nhiều xương có khoang chứa khí",
        "Toàn bộ xương đặc hoàn toàn",
        "Không có bộ xương",
        "Xương được cấu tạo từ cellulose",
      ],
      correctAnswer: "Nhiều xương có khoang chứa khí",
      explanation:
        "Đáp án đúng: Nhiều xương có khoang chứa khí. Cấu trúc này góp phần tạo bộ xương vừa nhẹ vừa thích hợp với hoạt động bay.",
    },

    {
      id: "biology-b04-129",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Cơ ngực phát triển mạnh ở nhiều loài chim bay có vai trò gì?",
      answers: [
        "Tạo lực vận động cánh",
        "Tiêu hóa thức ăn",
        "Lọc máu",
        "Sản xuất trứng",
      ],
      correctAnswer: "Tạo lực vận động cánh",
      explanation:
        "Đáp án đúng: Tạo lực vận động cánh. Các cơ ngực lớn tạo lực mạnh cho những chuyển động của cánh khi bay.",
    },

    {
      id: "biology-b04-130",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Hình dạng cơ thể thuôn của nhiều loài chim bay giúp ích gì?",
      answers: [
        "Giảm lực cản không khí",
        "Tăng tối đa lực cản",
        "Ngăn chim hô hấp",
        "Làm chim nặng hơn",
      ],
      correctAnswer: "Giảm lực cản không khí",
      explanation:
        "Đáp án đúng: Giảm lực cản không khí. Hình dạng khí động học giúp chim di chuyển qua không khí hiệu quả hơn.",
    },

    {
      id: "biology-b04-131",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Mỏ chim có đặc điểm nào đáng chú ý?",
      answers: [
        "Hình dạng thường thích nghi với loại thức ăn và cách kiếm ăn",
        "Mọi loài chim đều có mỏ giống hệt nhau",
        "Mỏ chỉ có chức năng hô hấp",
        "Mỏ được cấu tạo từ xương sống",
      ],
      correctAnswer: "Hình dạng thường thích nghi với loại thức ăn và cách kiếm ăn",
      explanation:
        "Đáp án đúng: Hình dạng thường thích nghi với loại thức ăn và cách kiếm ăn. Sự đa dạng của mỏ phản ánh nhiều kiểu khai thác nguồn thức ăn khác nhau.",
    },

    {
      id: "biology-b04-132",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Mỏ dài và nhọn của chim hút mật thích nghi chủ yếu với việc gì?",
      answers: [
        "Lấy mật từ hoa",
        "Nghiền xương lớn",
        "Đào hang sâu dưới đất",
        "Lọc máu",
      ],
      correctAnswer: "Lấy mật từ hoa",
      explanation:
        "Đáp án đúng: Lấy mật từ hoa. Cấu tạo mỏ giúp nhiều loài chim tiếp cận nguồn mật nằm sâu bên trong hoa.",
    },

    {
      id: "biology-b04-133",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Đại bàng có kiểu mỏ nào thích hợp với việc xé thịt?",
      answers: ["Mỏ khỏe và cong", "Mỏ dẹt rất rộng", "Không có mỏ", "Mỏ dạng ống mềm"],
      correctAnswer: "Mỏ khỏe và cong",
      explanation:
        "Đáp án đúng: Mỏ khỏe và cong. Mỏ của nhiều loài chim săn mồi thích nghi với việc giữ và xé thức ăn.",
    },

    {
      id: "biology-b04-134",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Chân có màng bơi của vịt là một thích nghi chủ yếu với hoạt động nào?",
      answers: ["Bơi", "Bay cao", "Đào đá", "Leo vách đứng"],
      correctAnswer: "Bơi",
      explanation:
        "Đáp án đúng: Bơi. Màng giữa các ngón chân làm tăng diện tích tiếp xúc với nước và giúp tạo lực đẩy hiệu quả.",
    },

    {
      id: "biology-b04-135",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Hiện tượng nhiều loài chim di chuyển theo mùa giữa các khu vực được gọi là gì?",
      answers: ["Di cư", "Biến thái", "Lột xác", "Phân đôi"],
      correctAnswer: "Di cư",
      explanation:
        "Đáp án đúng: Di cư. Chim có thể di chuyển quãng đường rất lớn theo mùa để tìm thức ăn, nơi sinh sản hoặc điều kiện khí hậu phù hợp.",
    },

    {
      id: "biology-b04-136",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Khả năng định hướng khi di cư của chim có thể dựa vào những tín hiệu nào?",
      answers: [
        "Mặt Trời, các ngôi sao, địa hình và từ trường Trái Đất",
        "Chỉ màu sắc của lông",
        "Chỉ kích thước cơ thể",
        "Không sử dụng bất kỳ tín hiệu nào",
      ],
      correctAnswer: "Mặt Trời, các ngôi sao, địa hình và từ trường Trái Đất",
      explanation:
        "Đáp án đúng: Mặt Trời, các ngôi sao, địa hình và từ trường Trái Đất. Tùy loài, chim có thể kết hợp nhiều nguồn thông tin để định hướng.",
    },

    {
      id: "biology-b04-137",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Tại sao chim cần lượng năng lượng lớn khi bay?",
      answers: [
        "Hoạt động của cơ bay và trao đổi chất diễn ra rất mạnh",
        "Vì chim không hô hấp",
        "Vì chim không có tim",
        "Vì chim không sử dụng oxy",
      ],
      correctAnswer: "Hoạt động của cơ bay và trao đổi chất diễn ra rất mạnh",
      explanation:
        "Đáp án đúng: Hoạt động của cơ bay và trao đổi chất diễn ra rất mạnh. Bay là hoạt động tiêu tốn nhiều năng lượng và đòi hỏi hệ hô hấp, tuần hoàn hoạt động hiệu quả.",
    },

    {
      id: "biology-b04-138",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Chim có vai trò sinh thái nào sau đây?",
      answers: [
        "Phát tán hạt, thụ phấn và kiểm soát sinh vật khác",
        "Không tham gia hệ sinh thái",
        "Chỉ làm giảm oxy",
        "Luôn phá hủy thực vật",
      ],
      correctAnswer: "Phát tán hạt, thụ phấn và kiểm soát sinh vật khác",
      explanation:
        "Đáp án đúng: Phát tán hạt, thụ phấn và kiểm soát sinh vật khác. Các loài chim đảm nhiệm nhiều vai trò khác nhau trong hệ sinh thái.",
    },

    {
      id: "biology-b04-139",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Loài chim nào nổi tiếng với khả năng hoạt động săn mồi vào ban đêm?",
      answers: ["Cú", "Đà điểu", "Chim cánh cụt", "Gà"],
      correctAnswer: "Cú",
      explanation:
        "Đáp án đúng: Cú. Nhiều loài cú có thị giác và thính giác thích nghi tốt với hoạt động săn mồi trong điều kiện ánh sáng yếu.",
    },

    {
      id: "biology-b04-140",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Tổ hợp đặc điểm nào hỗ trợ mạnh khả năng bay ở chim?",
      answers: [
        "Cánh, lông vũ, cơ ngực phát triển và hệ hô hấp hiệu quả",
        "Mang, vây và bóng hơi",
        "Da ẩm và thụ tinh ngoài",
        "Vảy sừng và cơ thể sát đất",
      ],
      correctAnswer:
        "Cánh, lông vũ, cơ ngực phát triển và hệ hô hấp hiệu quả",
      explanation:
        "Đáp án đúng: Cánh, lông vũ, cơ ngực phát triển và hệ hô hấp hiệu quả. Khả năng bay là kết quả phối hợp của nhiều đặc điểm giải phẫu và sinh lý.",
    },

    /* =====================================================
       THÚ
       biology-b04-141 → biology-b04-170
    ===================================================== */

    {
      id: "biology-b04-141",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Đặc điểm nổi bật nhất dùng để nhận biết động vật có vú là gì?",
      answers: [
        "Con cái có tuyến sữa",
        "Có vảy",
        "Có mang",
        "Có sáu chân",
      ],
      correctAnswer: "Con cái có tuyến sữa",
      explanation:
        "Đáp án đúng: Con cái có tuyến sữa. Tuyến sữa tạo sữa để nuôi con non và là đặc điểm đặc trưng của lớp Thú.",
    },

    {
      id: "biology-b04-142",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Lớp phủ cơ thể đặc trưng của động vật có vú là gì?",
      answers: ["Lông", "Lông vũ", "Vảy cá", "Chitin"],
      correctAnswer: "Lông",
      explanation:
        "Đáp án đúng: Lông. Lông là đặc điểm đặc trưng của thú và có nhiều chức năng như giữ nhiệt, bảo vệ và cảm giác.",
    },

    {
      id: "biology-b04-143",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Động vật có vú hô hấp bằng gì?",
      answers: ["Phổi", "Mang", "Khí quản côn trùng", "Da là chủ yếu"],
      correctAnswer: "Phổi",
      explanation:
        "Đáp án đúng: Phổi. Tất cả các loài thú, kể cả cá voi và cá heo sống dưới nước, đều hô hấp bằng phổi.",
    },

    {
      id: "biology-b04-144",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tim của động vật có vú có bao nhiêu ngăn?",
      answers: ["4", "3", "2", "1"],
      correctAnswer: "4",
      explanation:
        "Đáp án đúng: 4. Tim thú có hai tâm nhĩ và hai tâm thất, giúp phân tách hoàn toàn hai dòng máu.",
    },

    {
      id: "biology-b04-145",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Động vật có vú thuộc nhóm nào về điều hòa nhiệt độ?",
      answers: ["Hằng nhiệt", "Biến nhiệt", "Không điều hòa nhiệt", "Luôn bằng nhiệt độ nước"],
      correctAnswer: "Hằng nhiệt",
      explanation:
        "Đáp án đúng: Hằng nhiệt. Thú duy trì nhiệt độ cơ thể tương đối ổn định nhờ các cơ chế sinh lý và hành vi.",
    },

    {
      id: "biology-b04-146",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Cơ hoành ở thú có vai trò quan trọng nhất trong hoạt động nào?",
      answers: ["Hô hấp", "Tiêu hóa hóa học", "Lọc máu", "Tạo tế bào máu"],
      correctAnswer: "Hô hấp",
      explanation:
        "Đáp án đúng: Hô hấp. Sự co và giãn của cơ hoành làm thay đổi thể tích lồng ngực và hỗ trợ quá trình thông khí phổi.",
    },

    {
      id: "biology-b04-147",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Cá voi thuộc lớp động vật nào?",
      answers: ["Thú", "Cá", "Bò sát", "Lưỡng cư"],
      correctAnswer: "Thú",
      explanation:
        "Đáp án đúng: Thú. Cá voi hô hấp bằng phổi, sinh con và nuôi con bằng sữa.",
    },

    {
      id: "biology-b04-148",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Dơi thuộc lớp nào?",
      answers: ["Thú", "Chim", "Bò sát", "Côn trùng"],
      correctAnswer: "Thú",
      explanation:
        "Đáp án đúng: Thú. Dơi có lông, tuyến sữa và các đặc điểm cơ bản của động vật có vú.",
    },

    {
      id: "biology-b04-149",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Dơi nổi bật vì là nhóm thú có khả năng nào?",
      answers: [
        "Bay chủ động thực sự",
        "Quang hợp",
        "Thở bằng mang",
        "Sống không cần oxy",
      ],
      correctAnswer: "Bay chủ động thực sự",
      explanation:
        "Đáp án đúng: Bay chủ động thực sự. Dơi là nhóm động vật có vú duy nhất có khả năng bay chủ động thực sự bằng cánh.",
    },

    {
      id: "biology-b04-150",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Nhiều loài dơi định hướng và săn mồi trong bóng tối bằng cơ chế nào?",
      answers: [
        "Định vị bằng tiếng vang",
        "Quang hợp",
        "Đường bên",
        "Tạo ánh sáng Mặt Trời",
      ],
      correctAnswer: "Định vị bằng tiếng vang",
      explanation:
        "Đáp án đúng: Định vị bằng tiếng vang. Dơi phát ra âm thanh và phân tích tiếng vọng phản xạ để xác định vị trí vật thể.",
    },

    {
      id: "biology-b04-151",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Cá heo có thể sử dụng cơ chế nào để xác định vật thể dưới nước?",
      answers: [
        "Định vị bằng tiếng vang",
        "Quang hợp",
        "Tạo điện như pin",
        "Đọc ánh sáng bằng da",
      ],
      correctAnswer: "Định vị bằng tiếng vang",
      explanation:
        "Đáp án đúng: Định vị bằng tiếng vang. Cá heo phát âm và phân tích tiếng vọng để nhận biết môi trường xung quanh.",
    },

    {
      id: "biology-b04-152",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Voi thuộc nhóm động vật nào?",
      answers: ["Thú", "Bò sát", "Lưỡng cư", "Chim"],
      correctAnswer: "Thú",
      explanation:
        "Đáp án đúng: Thú. Voi là động vật có vú lớn sống trên cạn và con non được nuôi bằng sữa mẹ.",
    },

    {
      id: "biology-b04-153",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Hổ thuộc nhóm thức ăn nào?",
      answers: ["Động vật ăn thịt", "Động vật ăn cỏ", "Sinh vật sản xuất", "Sinh vật quang hợp"],
      correctAnswer: "Động vật ăn thịt",
      explanation:
        "Đáp án đúng: Động vật ăn thịt. Hổ là động vật săn mồi lớn với hệ răng và cơ thể thích nghi với việc săn bắt con mồi.",
    },

    {
      id: "biology-b04-154",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Bò thuộc nhóm động vật nào theo chế độ ăn chủ yếu?",
      answers: ["Ăn thực vật", "Ăn thịt", "Chỉ ăn khoáng chất", "Tự dưỡng"],
      correctAnswer: "Ăn thực vật",
      explanation:
        "Đáp án đúng: Ăn thực vật. Thức ăn của bò chủ yếu là các loại thực vật như cỏ.",
    },

    {
      id: "biology-b04-155",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Bò thuộc nhóm động vật nhai lại. Đặc điểm này hỗ trợ tiêu hóa loại thức ăn nào?",
      answers: [
        "Thực vật giàu cellulose",
        "Đá",
        "Kim loại",
        "Ánh sáng",
      ],
      correctAnswer: "Thực vật giàu cellulose",
      explanation:
        "Đáp án đúng: Thực vật giàu cellulose. Hệ tiêu hóa của động vật nhai lại chứa vi sinh vật cộng sinh giúp phân giải cellulose.",
    },

    {
      id: "biology-b04-156",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Dạ dày của bò thường được mô tả gồm bao nhiêu ngăn?",
      answers: ["4", "2", "3", "6"],
      correctAnswer: "4",
      explanation:
        "Đáp án đúng: 4. Dạ dày bò gồm dạ cỏ, dạ tổ ong, dạ lá sách và dạ múi khế.",
    },

    {
      id: "biology-b04-157",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Động vật ăn thịt thường có răng nanh phát triển để làm gì?",
      answers: [
        "Giữ và xé con mồi",
        "Nghiền hạt như cối xay",
        "Quang hợp",
        "Lọc nước qua mang",
      ],
      correctAnswer: "Giữ và xé con mồi",
      explanation:
        "Đáp án đúng: Giữ và xé con mồi. Răng nanh dài và sắc là một thích nghi phổ biến ở nhiều thú săn mồi.",
    },

    {
      id: "biology-b04-158",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Răng hàm rộng của nhiều động vật ăn cỏ thích nghi với chức năng nào?",
      answers: [
        "Nghiền thức ăn thực vật",
        "Tiêm nọc độc",
        "Hút máu",
        "Trao đổi khí",
      ],
      correctAnswer: "Nghiền thức ăn thực vật",
      explanation:
        "Đáp án đúng: Nghiền thức ăn thực vật. Bề mặt răng hàm rộng giúp nghiền nhỏ vật liệu thực vật trước khi tiêu hóa.",
    },

    {
      id: "biology-b04-159",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Kangaroo thuộc nhóm thú nào?",
      answers: ["Thú có túi", "Thú đẻ trứng", "Chim", "Bò sát"],
      correctAnswer: "Thú có túi",
      explanation:
        "Đáp án đúng: Thú có túi. Con non kangaroo sinh ra ở giai đoạn phát triển rất sớm và tiếp tục phát triển gắn với túi của mẹ.",
    },

    {
      id: "biology-b04-160",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Thú mỏ vịt có đặc điểm sinh sản đặc biệt nào?",
      answers: [
        "Đẻ trứng",
        "Sinh sản bằng bào tử",
        "Phân đôi",
        "Không có sinh sản hữu tính",
      ],
      correctAnswer: "Đẻ trứng",
      explanation:
        "Đáp án đúng: Đẻ trứng. Thú mỏ vịt thuộc nhóm thú đơn huyệt, một nhóm thú hiện đại vẫn sinh sản bằng cách đẻ trứng.",
    },

    {
      id: "biology-b04-161",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Thú có nhau thai có đặc điểm nào?",
      answers: [
        "Phôi phát triển trong tử cung và trao đổi chất với mẹ qua nhau thai",
        "Tất cả đều đẻ trứng",
        "Không có phôi",
        "Phôi luôn phát triển ngoài nước",
      ],
      correctAnswer:
        "Phôi phát triển trong tử cung và trao đổi chất với mẹ qua nhau thai",
      explanation:
        "Đáp án đúng: Phôi phát triển trong tử cung và trao đổi chất với mẹ qua nhau thai. Nhau thai hỗ trợ trao đổi khí, chất dinh dưỡng và chất thải giữa mẹ và phôi.",
    },

    {
      id: "biology-b04-162",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Con người thuộc lớp động vật nào?",
      answers: ["Thú", "Chim", "Bò sát", "Lưỡng cư"],
      correctAnswer: "Thú",
      explanation:
        "Đáp án đúng: Thú. Con người có những đặc điểm của động vật có vú như lông, tuyến sữa, phổi và tim bốn ngăn.",
    },

    {
      id: "biology-b04-163",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Con người thuộc bộ động vật nào?",
      answers: ["Linh trưởng", "Gặm nhấm", "Ăn thịt", "Guốc chẵn"],
      correctAnswer: "Linh trưởng",
      explanation:
        "Đáp án đúng: Linh trưởng. Con người thuộc bộ Linh trưởng cùng với các nhóm như khỉ và vượn.",
    },

    {
      id: "biology-b04-164",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Một đặc điểm nổi bật của nhiều loài linh trưởng là gì?",
      answers: [
        "Bàn tay có khả năng cầm nắm tốt",
        "Có mang",
        "Có sáu chân",
        "Có lông vũ",
      ],
      correctAnswer: "Bàn tay có khả năng cầm nắm tốt",
      explanation:
        "Đáp án đúng: Bàn tay có khả năng cầm nắm tốt. Chi trước linh hoạt hỗ trợ nhiều loài linh trưởng leo trèo và thao tác với vật thể.",
    },

    {
      id: "biology-b04-165",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Lớp mỡ dưới da dày ở nhiều thú biển như cá voi có tác dụng quan trọng nào?",
      answers: [
        "Giữ nhiệt",
        "Quang hợp",
        "Thay thế phổi",
        "Tạo mang",
      ],
      correctAnswer: "Giữ nhiệt",
      explanation:
        "Đáp án đúng: Giữ nhiệt. Lớp mỡ dày làm giảm sự mất nhiệt trong môi trường nước lạnh.",
    },

    {
      id: "biology-b04-166",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Gấu Bắc Cực có nhiều đặc điểm thích nghi với môi trường lạnh. Đặc điểm nào hỗ trợ giữ nhiệt?",
      answers: [
        "Lông dày và lớp mỡ dưới da",
        "Mang lớn",
        "Da luôn ẩm",
        "Vây cá",
      ],
      correctAnswer: "Lông dày và lớp mỡ dưới da",
      explanation:
        "Đáp án đúng: Lông dày và lớp mỡ dưới da. Các lớp cách nhiệt này giúp hạn chế mất nhiệt trong môi trường rất lạnh.",
    },

    {
      id: "biology-b04-167",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Ngủ đông ở một số loài thú giúp chúng chủ yếu đối phó với điều kiện nào?",
      answers: [
        "Thời tiết lạnh và nguồn thức ăn khan hiếm",
        "Nguồn thức ăn vô hạn",
        "Nhiệt độ luôn tối ưu",
        "Không có thay đổi môi trường",
      ],
      correctAnswer: "Thời tiết lạnh và nguồn thức ăn khan hiếm",
      explanation:
        "Đáp án đúng: Thời tiết lạnh và nguồn thức ăn khan hiếm. Trong trạng thái ngủ đông, hoạt động trao đổi chất giảm mạnh giúp tiết kiệm năng lượng.",
    },

    {
      id: "biology-b04-168",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Tại sao thú cần lượng năng lượng tương đối lớn để duy trì cơ thể?",
      answers: [
        "Phải duy trì nhiệt độ cơ thể tương đối ổn định",
        "Vì thú không hô hấp",
        "Vì thú không có hệ tuần hoàn",
        "Vì thú không tiêu hóa thức ăn",
      ],
      correctAnswer: "Phải duy trì nhiệt độ cơ thể tương đối ổn định",
      explanation:
        "Đáp án đúng: Phải duy trì nhiệt độ cơ thể tương đối ổn định. Quá trình sinh nhiệt và điều hòa thân nhiệt đòi hỏi nguồn năng lượng đáng kể.",
    },

    {
      id: "biology-b04-169",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Chăm sóc con non phát triển ở nhiều loài thú mang lại lợi ích nào?",
      answers: [
        "Tăng khả năng sống sót của con non",
        "Làm con non không cần thức ăn",
        "Loại bỏ hoàn toàn chọn lọc tự nhiên",
        "Làm con non không cần hô hấp",
      ],
      correctAnswer: "Tăng khả năng sống sót của con non",
      explanation:
        "Đáp án đúng: Tăng khả năng sống sót của con non. Việc cung cấp thức ăn, bảo vệ và truyền đạt hành vi giúp con non có cơ hội sống sót cao hơn.",
    },

    {
      id: "biology-b04-170",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Tổ hợp đặc điểm nào đặc trưng nhất cho lớp Thú?",
      answers: [
        "Có lông, tuyến sữa, phổi và hằng nhiệt",
        "Có lông vũ, túi khí và mỏ",
        "Có mang, vây và đường bên",
        "Da trần ẩm và biến thái qua nòng nọc",
      ],
      correctAnswer: "Có lông, tuyến sữa, phổi và hằng nhiệt",
      explanation:
        "Đáp án đúng: Có lông, tuyến sữa, phổi và hằng nhiệt. Đây là tổ hợp những đặc điểm quan trọng giúp phân biệt thú với các nhóm động vật có xương sống khác.",
    },

    /* =====================================================
       SINH SẢN & PHÁT TRIỂN
       biology-b04-171 → biology-b04-185
    ===================================================== */

    {
      id: "biology-b04-171",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Sự kết hợp giữa giao tử đực và giao tử cái được gọi là gì?",
      answers: ["Thụ tinh", "Quang hợp", "Hô hấp", "Lột xác"],
      correctAnswer: "Thụ tinh",
      explanation:
        "Đáp án đúng: Thụ tinh. Thụ tinh là quá trình kết hợp giữa giao tử đực và giao tử cái để hình thành hợp tử.",
    },

    {
      id: "biology-b04-172",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tế bào đầu tiên hình thành sau thụ tinh được gọi là gì?",
      answers: ["Hợp tử", "Neuron", "Hồng cầu", "Tinh trùng"],
      correctAnswer: "Hợp tử",
      explanation:
        "Đáp án đúng: Hợp tử. Hợp tử hình thành từ sự kết hợp của hai giao tử và là điểm bắt đầu của một cơ thể mới trong sinh sản hữu tính.",
    },

    {
      id: "biology-b04-173",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Thụ tinh ngoài thường gặp ở nhiều động vật sống trong môi trường nào?",
      answers: ["Nước", "Sa mạc khô", "Không gian", "Hang không có nước"],
      correctAnswer: "Nước",
      explanation:
        "Đáp án đúng: Nước. Môi trường nước giúp giao tử không bị khô và tạo điều kiện để tinh trùng tiếp cận trứng.",
    },

    {
      id: "biology-b04-174",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Thụ tinh trong có ưu điểm quan trọng nào đối với động vật sống trên cạn?",
      answers: [
        "Giảm sự phụ thuộc của quá trình thụ tinh vào nước bên ngoài",
        "Loại bỏ hoàn toàn nhu cầu sinh sản",
        "Làm giao tử không cần DNA",
        "Cho phép phôi quang hợp",
      ],
      correctAnswer:
        "Giảm sự phụ thuộc của quá trình thụ tinh vào nước bên ngoài",
      explanation:
        "Đáp án đúng: Giảm sự phụ thuộc của quá trình thụ tinh vào nước bên ngoài. Giao tử gặp nhau bên trong cơ thể con cái nên được bảo vệ tốt hơn khỏi môi trường khô.",
    },

    {
      id: "biology-b04-175",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Động vật đẻ trứng được gọi là gì?",
      answers: ["Động vật noãn sinh", "Sinh vật tự dưỡng", "Sinh vật phân giải", "Sinh vật nhân sơ"],
      correctAnswer: "Động vật noãn sinh",
      explanation:
        "Đáp án đúng: Động vật noãn sinh. Ở nhóm này, con non phát triển trong trứng được đẻ ra ngoài cơ thể mẹ.",
    },

    {
      id: "biology-b04-176",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Ở động vật đẻ con, phôi thường phát triển ở đâu trước khi được sinh ra?",
      answers: [
        "Bên trong cơ thể mẹ",
        "Trên lá cây",
        "Trong đất bắt buộc",
        "Trong không khí",
      ],
      correctAnswer: "Bên trong cơ thể mẹ",
      explanation:
        "Đáp án đúng: Bên trong cơ thể mẹ. Ở nhiều động vật đẻ con, phôi được bảo vệ và phát triển trong hệ sinh sản của con mẹ.",
    },

    {
      id: "biology-b04-177",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Biến thái là quá trình nào?",
      answers: [
        "Con non thay đổi rõ rệt về hình thái và cấu tạo khi phát triển thành trưởng thành",
        "Con vật chỉ tăng khối lượng mà không thay đổi",
        "Sinh vật tạo thức ăn",
        "Tế bào phân giải glucose",
      ],
      correctAnswer:
        "Con non thay đổi rõ rệt về hình thái và cấu tạo khi phát triển thành trưởng thành",
      explanation:
        "Đáp án đúng: Con non thay đổi rõ rệt về hình thái và cấu tạo khi phát triển thành trưởng thành. Biến thái xuất hiện ở nhiều nhóm như côn trùng và lưỡng cư.",
    },

    {
      id: "biology-b04-178",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Biến thái hoàn toàn ở côn trùng có giai đoạn nào mà biến thái không hoàn toàn không có?",
      answers: ["Nhộng", "Trứng", "Con trưởng thành", "Giao tử"],
      correctAnswer: "Nhộng",
      explanation:
        "Đáp án đúng: Nhộng. Côn trùng biến thái hoàn toàn trải qua trứng, ấu trùng, nhộng và trưởng thành.",
    },

    {
      id: "biology-b04-179",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Ấu trùng và con trưởng thành có chế độ ăn khác nhau có thể mang lại lợi ích gì?",
      answers: [
        "Giảm cạnh tranh thức ăn giữa các giai đoạn",
        "Làm cả hai không cần thức ăn",
        "Ngăn quá trình sinh sản",
        "Loại bỏ hoàn toàn kẻ săn mồi",
      ],
      correctAnswer: "Giảm cạnh tranh thức ăn giữa các giai đoạn",
      explanation:
        "Đáp án đúng: Giảm cạnh tranh thức ăn giữa các giai đoạn. Khi sử dụng các nguồn tài nguyên khác nhau, ấu trùng và con trưởng thành ít cạnh tranh trực tiếp với nhau hơn.",
    },

    {
      id: "biology-b04-180",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Sinh sản hữu tính tạo ra con non có đặc điểm di truyền như thế nào?",
      answers: [
        "Có sự kết hợp vật chất di truyền từ bố và mẹ",
        "Luôn giống hệt một bố hoặc mẹ",
        "Không có DNA",
        "Không nhận vật chất di truyền",
      ],
      correctAnswer: "Có sự kết hợp vật chất di truyền từ bố và mẹ",
      explanation:
        "Đáp án đúng: Có sự kết hợp vật chất di truyền từ bố và mẹ. Điều này góp phần tạo ra biến dị di truyền giữa các cá thể.",
    },

    {
      id: "biology-b04-181",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Một lợi thế quan trọng của sinh sản hữu tính là gì?",
      answers: [
        "Tạo ra đa dạng di truyền",
        "Mọi con non giống hệt nhau",
        "Không cần giao tử",
        "Không xảy ra di truyền",
      ],
      correctAnswer: "Tạo ra đa dạng di truyền",
      explanation:
        "Đáp án đúng: Tạo ra đa dạng di truyền. Sự tái tổ hợp vật chất di truyền tạo nên nhiều tổ hợp gene khác nhau ở thế hệ sau.",
    },

    {
      id: "biology-b04-182",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Sinh sản vô tính thường tạo ra con non có đặc điểm nào?",
      answers: [
        "Có kiểu gene rất giống cơ thể mẹ nếu không có đột biến",
        "Luôn có hai bố mẹ",
        "Không có DNA",
        "Luôn khác hoàn toàn cơ thể mẹ",
      ],
      correctAnswer:
        "Có kiểu gene rất giống cơ thể mẹ nếu không có đột biến",
      explanation:
        "Đáp án đúng: Có kiểu gene rất giống cơ thể mẹ nếu không có đột biến. Sinh sản vô tính không có sự kết hợp giao tử từ hai cá thể.",
    },

    {
      id: "biology-b04-183",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Thủy tức có thể sinh sản vô tính bằng hình thức nào?",
      answers: ["Nảy chồi", "Thụ phấn", "Tạo hạt", "Quang hợp"],
      correctAnswer: "Nảy chồi",
      explanation:
        "Đáp án đúng: Nảy chồi. Một chồi nhỏ hình thành trên cơ thể thủy tức, phát triển rồi có thể tách ra thành cá thể mới.",
    },

    {
      id: "biology-b04-184",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Chăm sóc trứng và con non thường có tác động nào?",
      answers: [
        "Tăng khả năng sống sót của thế hệ sau",
        "Ngăn hoàn toàn con non trưởng thành",
        "Làm con non không cần năng lượng",
        "Loại bỏ nhu cầu sinh sản",
      ],
      correctAnswer: "Tăng khả năng sống sót của thế hệ sau",
      explanation:
        "Đáp án đúng: Tăng khả năng sống sót của thế hệ sau. Bảo vệ, giữ ấm và cung cấp thức ăn có thể làm giảm nguy cơ tử vong ở con non.",
    },

    {
      id: "biology-b04-185",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Loài sinh rất nhiều con nhưng chăm sóc ít thường theo chiến lược nào?",
      answers: [
        "Dựa vào số lượng lớn để một phần con non sống sót",
        "Đảm bảo mọi con non đều sống",
        "Không chịu tác động của môi trường",
        "Không có chọn lọc tự nhiên",
      ],
      correctAnswer:
        "Dựa vào số lượng lớn để một phần con non sống sót",
      explanation:
        "Đáp án đúng: Dựa vào số lượng lớn để một phần con non sống sót. Nhiều loài tạo số lượng lớn trứng hoặc con non nhưng đầu tư ít vào từng cá thể.",
    },

    /* =====================================================
       TẬP TÍNH - THÍCH NGHI - TỔNG HỢP
       biology-b04-186 → biology-b04-200
    ===================================================== */

    {
      id: "biology-b04-186",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tập tính động vật là gì?",
      answers: [
        "Chuỗi phản ứng của động vật trước các kích thích",
        "Quá trình quang hợp",
        "Quá trình tạo cellulose",
        "Quá trình hình thành đá",
      ],
      correctAnswer: "Chuỗi phản ứng của động vật trước các kích thích",
      explanation:
        "Đáp án đúng: Chuỗi phản ứng của động vật trước các kích thích. Tập tính giúp động vật thích nghi với môi trường và tăng khả năng sống sót, sinh sản.",
    },

    {
      id: "biology-b04-187",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tập tính bẩm sinh có đặc điểm nào?",
      answers: [
        "Có cơ sở di truyền và xuất hiện mà không cần học đầy đủ trước đó",
        "Chỉ xuất hiện sau nhiều năm huấn luyện",
        "Không liên quan hệ thần kinh",
        "Chỉ có ở con người",
      ],
      correctAnswer:
        "Có cơ sở di truyền và xuất hiện mà không cần học đầy đủ trước đó",
      explanation:
        "Đáp án đúng: Có cơ sở di truyền và xuất hiện mà không cần học đầy đủ trước đó. Nhiều hành vi bản năng có thể xuất hiện ngay khi động vật đạt giai đoạn phát triển phù hợp.",
    },

    {
      id: "biology-b04-188",
      category: "biology",
      topic: "animals",
      difficulty: "easy",
      question: "Tập tính học được hình thành chủ yếu nhờ yếu tố nào?",
      answers: [
        "Kinh nghiệm và quá trình học tập",
        "Quang hợp",
        "Thụ phấn",
        "Tạo thành tế bào",
      ],
      correctAnswer: "Kinh nghiệm và quá trình học tập",
      explanation:
        "Đáp án đúng: Kinh nghiệm và quá trình học tập. Động vật có thể thay đổi hành vi dựa trên những trải nghiệm trong quá trình sống.",
    },

    {
      id: "biology-b04-189",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Chó tiết nước bọt khi nghe âm thanh đã được liên kết nhiều lần với thức ăn là ví dụ của hiện tượng nào?",
      answers: [
        "Điều kiện hóa",
        "Quang hợp",
        "Biến thái",
        "Thụ tinh",
      ],
      correctAnswer: "Điều kiện hóa",
      explanation:
        "Đáp án đúng: Điều kiện hóa. Động vật hình thành mối liên hệ giữa một tín hiệu và một sự kiện thông qua quá trình học tập.",
    },

    {
      id: "biology-b04-190",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Động vật bảo vệ một khu vực khỏi các cá thể khác thường đang thể hiện tập tính gì?",
      answers: [
        "Bảo vệ lãnh thổ",
        "Quang hợp",
        "Lột xác",
        "Biến thái",
      ],
      correctAnswer: "Bảo vệ lãnh thổ",
      explanation:
        "Đáp án đúng: Bảo vệ lãnh thổ. Lãnh thổ có thể chứa nguồn thức ăn, nơi ở hoặc địa điểm sinh sản quan trọng.",
    },

    {
      id: "biology-b04-191",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Sống thành đàn có thể mang lại lợi ích nào cho động vật?",
      answers: [
        "Hỗ trợ tìm thức ăn và giảm nguy cơ bị săn mồi",
        "Loại bỏ hoàn toàn cạnh tranh",
        "Làm mọi cá thể bất tử",
        "Không cần sinh sản",
      ],
      correctAnswer: "Hỗ trợ tìm thức ăn và giảm nguy cơ bị săn mồi",
      explanation:
        "Đáp án đúng: Hỗ trợ tìm thức ăn và giảm nguy cơ bị săn mồi. Sống theo nhóm có thể giúp phát hiện nguy hiểm, phòng vệ và phối hợp kiếm ăn.",
    },

    {
      id: "biology-b04-192",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Màu sắc giúp động vật hòa lẫn với môi trường được gọi là gì?",
      answers: ["Ngụy trang", "Quang hợp", "Biến thái", "Lên men"],
      correctAnswer: "Ngụy trang",
      explanation:
        "Đáp án đúng: Ngụy trang. Màu sắc, hoa văn hoặc hình dạng giống môi trường có thể giúp động vật tránh bị phát hiện.",
    },

    {
      id: "biology-b04-193",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Ngụy trang có thể giúp động vật săn mồi bằng cách nào?",
      answers: [
        "Giúp tiếp cận con mồi mà khó bị phát hiện",
        "Tạo thêm oxy",
        "Làm con mồi mất DNA",
        "Tăng nhiệt độ Mặt Trời",
      ],
      correctAnswer: "Giúp tiếp cận con mồi mà khó bị phát hiện",
      explanation:
        "Đáp án đúng: Giúp tiếp cận con mồi mà khó bị phát hiện. Ngụy trang không chỉ giúp tránh kẻ săn mồi mà còn hỗ trợ nhiều loài săn mồi phục kích.",
    },

    {
      id: "biology-b04-194",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Màu sắc cảnh báo nổi bật ở một số động vật thường có ý nghĩa gì?",
      answers: [
        "Cảnh báo kẻ săn mồi về độc tính hoặc khả năng phòng vệ",
        "Giúp động vật quang hợp",
        "Cho biết động vật không có DNA",
        "Làm động vật vô hình hoàn toàn",
      ],
      correctAnswer:
        "Cảnh báo kẻ săn mồi về độc tính hoặc khả năng phòng vệ",
      explanation:
        "Đáp án đúng: Cảnh báo kẻ săn mồi về độc tính hoặc khả năng phòng vệ. Màu sắc nổi bật có thể giúp kẻ săn mồi học cách tránh những con mồi nguy hiểm.",
    },

    {
      id: "biology-b04-195",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Hiện tượng một loài có hình dạng hoặc màu sắc giống loài khác để tăng khả năng sống sót được gọi là gì?",
      answers: ["Bắt chước", "Hô hấp", "Tiêu hóa", "Thụ tinh"],
      correctAnswer: "Bắt chước",
      explanation:
        "Đáp án đúng: Bắt chước. Sự giống nhau với một loài nguy hiểm hoặc không hấp dẫn có thể giúp một số động vật giảm nguy cơ bị săn mồi.",
    },

    {
      id: "biology-b04-196",
      category: "biology",
      topic: "animals",
      difficulty: "medium",
      question: "Di cư ở động vật thường liên quan đến mục đích nào?",
      answers: [
        "Tìm thức ăn, nơi sinh sản hoặc điều kiện môi trường phù hợp",
        "Quang hợp",
        "Tạo cellulose",
        "Ngừng sinh sản vĩnh viễn",
      ],
      correctAnswer:
        "Tìm thức ăn, nơi sinh sản hoặc điều kiện môi trường phù hợp",
      explanation:
        "Đáp án đúng: Tìm thức ăn, nơi sinh sản hoặc điều kiện môi trường phù hợp. Di cư giúp động vật khai thác những môi trường thuận lợi vào các thời điểm khác nhau.",
    },

    {
      id: "biology-b04-197",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Trong sinh học tiến hóa, thích nghi được hiểu là gì?",
      answers: [
        "Đặc điểm giúp sinh vật tăng khả năng sống sót hoặc sinh sản trong môi trường nhất định",
        "Mọi thay đổi xảy ra trong đời cá thể đều được di truyền",
        "Khả năng thay đổi gene theo ý muốn",
        "Một đặc điểm luôn có lợi trong mọi môi trường",
      ],
      correctAnswer:
        "Đặc điểm giúp sinh vật tăng khả năng sống sót hoặc sinh sản trong môi trường nhất định",
      explanation:
        "Đáp án đúng: Đặc điểm giúp sinh vật tăng khả năng sống sót hoặc sinh sản trong môi trường nhất định. Giá trị của một đặc điểm thích nghi phụ thuộc vào điều kiện môi trường.",
    },

    {
      id: "biology-b04-198",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Chọn lọc tự nhiên tác động trực tiếp lên yếu tố nào?",
      answers: [
        "Các khác biệt về khả năng sống sót và sinh sản giữa các cá thể",
        "Mong muốn tiến hóa của sinh vật",
        "Màu sắc của môi trường mà không liên quan sinh vật",
        "Mọi cá thể theo cách hoàn toàn giống nhau",
      ],
      correctAnswer:
        "Các khác biệt về khả năng sống sót và sinh sản giữa các cá thể",
      explanation:
        "Đáp án đúng: Các khác biệt về khả năng sống sót và sinh sản giữa các cá thể. Những biến dị di truyền có lợi trong một môi trường có thể trở nên phổ biến hơn qua nhiều thế hệ.",
    },

    {
      id: "biology-b04-199",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Vì sao đa dạng sinh học động vật có ý nghĩa quan trọng đối với hệ sinh thái?",
      answers: [
        "Các loài đảm nhiệm nhiều vai trò khác nhau và tạo nên mạng lưới tương tác sinh thái",
        "Mọi loài có chức năng hoàn toàn giống nhau",
        "Hệ sinh thái chỉ cần một loài",
        "Động vật không ảnh hưởng đến hệ sinh thái",
      ],
      correctAnswer:
        "Các loài đảm nhiệm nhiều vai trò khác nhau và tạo nên mạng lưới tương tác sinh thái",
      explanation:
        "Đáp án đúng: Các loài đảm nhiệm nhiều vai trò khác nhau và tạo nên mạng lưới tương tác sinh thái. Động vật có thể là sinh vật tiêu thụ, thụ phấn, phát tán hạt, săn mồi và thực hiện nhiều chức năng sinh thái khác.",
    },

    {
      id: "biology-b04-200",
      category: "biology",
      topic: "animals",
      difficulty: "hard",
      question: "Nhận định nào mô tả đúng nhất sự đa dạng của giới Động vật?",
      answers: [
        "Động vật đã tiến hóa nhiều cấu tạo, cách sống và hình thức thích nghi khác nhau",
        "Tất cả động vật có cấu tạo và cách sống giống nhau",
        "Tất cả động vật đều sống trên cạn",
        "Tất cả động vật đều có xương sống",
      ],
      correctAnswer:
        "Động vật đã tiến hóa nhiều cấu tạo, cách sống và hình thức thích nghi khác nhau",
      explanation:
        "Đáp án đúng: Động vật đã tiến hóa nhiều cấu tạo, cách sống và hình thức thích nghi khác nhau. Từ các động vật không xương sống nhỏ bé đến cá, lưỡng cư, bò sát, chim và thú, giới Động vật thể hiện mức độ đa dạng sinh học rất lớn.",
    },
    

  ];
  
}

function generateBiologyBlock5Questions(): QuizQuestion[] {
  return [

    /* =====================================================
       BLOCK 5 - DI TRUYỀN HỌC
       PHẦN 1: DNA - GENE - RNA - PROTEIN - NST
       biology-b05-001 → biology-b05-050
    ===================================================== */

    {
      id: "biology-b05-001",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "DNA là vật chất mang thông tin gì của sinh vật?",
      answers: [
        "Thông tin di truyền",
        "Năng lượng ánh sáng",
        "Nhiệt năng",
        "Âm thanh",
      ],
      correctAnswer: "Thông tin di truyền",
      explanation:
        "Đáp án đúng: Thông tin di truyền. DNA lưu giữ thông tin cần thiết cho sự hình thành, hoạt động và truyền các đặc điểm di truyền của sinh vật qua các thế hệ.",
    },

    {
      id: "biology-b05-002",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Đơn phân cấu tạo nên DNA được gọi là gì?",
      answers: [
        "Nucleotide",
        "Amino acid",
        "Glucose",
        "Acid béo",
      ],
      correctAnswer: "Nucleotide",
      explanation:
        "Đáp án đúng: Nucleotide. Phân tử DNA được cấu tạo từ rất nhiều nucleotide liên kết với nhau thành các chuỗi dài.",
    },

    {
      id: "biology-b05-003",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "DNA thường có cấu trúc gồm bao nhiêu mạch polynucleotide?",
      answers: [
        "Hai mạch",
        "Một mạch",
        "Ba mạch",
        "Bốn mạch",
      ],
      correctAnswer: "Hai mạch",
      explanation:
        "Đáp án đúng: Hai mạch. Phân tử DNA điển hình gồm hai mạch polynucleotide chạy ngược chiều và xoắn quanh nhau tạo thành cấu trúc xoắn kép.",
    },

    {
      id: "biology-b05-004",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Bốn loại base nitơ chính trong DNA là gì?",
      answers: [
        "A, T, G, C",
        "A, U, G, C",
        "A, T, U, G",
        "T, U, C, G",
      ],
      correctAnswer: "A, T, G, C",
      explanation:
        "Đáp án đúng: A, T, G, C. DNA chứa bốn loại base nitơ là adenine, thymine, guanine và cytosine.",
    },

    {
      id: "biology-b05-005",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Trong DNA, adenine (A) thường liên kết bổ sung với base nào?",
      answers: [
        "Thymine (T)",
        "Guanine (G)",
        "Cytosine (C)",
        "Uracil (U)",
      ],
      correctAnswer: "Thymine (T)",
      explanation:
        "Đáp án đúng: Thymine (T). Trong DNA, adenine bắt cặp bổ sung với thymine.",
    },

    {
      id: "biology-b05-006",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Trong DNA, guanine (G) liên kết bổ sung với base nào?",
      answers: [
        "Cytosine (C)",
        "Thymine (T)",
        "Adenine (A)",
        "Uracil (U)",
      ],
      correctAnswer: "Cytosine (C)",
      explanation:
        "Đáp án đúng: Cytosine (C). Trong cấu trúc DNA, guanine bắt cặp bổ sung với cytosine.",
    },

    {
      id: "biology-b05-007",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Liên kết giữa hai base A và T trong DNA gồm bao nhiêu liên kết hydro?",
      answers: [
        "2",
        "3",
        "1",
        "4",
      ],
      correctAnswer: "2",
      explanation:
        "Đáp án đúng: 2. Một cặp adenine-thymine trong DNA được ổn định bởi hai liên kết hydro.",
    },

    {
      id: "biology-b05-008",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Liên kết giữa hai base G và C trong DNA gồm bao nhiêu liên kết hydro?",
      answers: [
        "3",
        "2",
        "1",
        "4",
      ],
      correctAnswer: "3",
      explanation:
        "Đáp án đúng: 3. Một cặp guanine-cytosine được ổn định bởi ba liên kết hydro.",
    },

    {
      id: "biology-b05-009",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Mỗi nucleotide của DNA gồm những thành phần cơ bản nào?",
      answers: [
        "Đường deoxyribose, phosphate và base nitơ",
        "Glucose, protein và lipid",
        "Amino acid, phosphate và glucose",
        "Acid béo, glycerol và base nitơ",
      ],
      correctAnswer:
        "Đường deoxyribose, phosphate và base nitơ",
      explanation:
        "Đáp án đúng: Đường deoxyribose, phosphate và base nitơ. Đây là ba thành phần cấu tạo cơ bản của một nucleotide DNA.",
    },

    {
      id: "biology-b05-010",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Cấu trúc không gian đặc trưng của DNA thường được gọi là gì?",
      answers: [
        "Xoắn kép",
        "Xoắn đơn",
        "Màng kép",
        "Khối cầu đặc",
      ],
      correctAnswer: "Xoắn kép",
      explanation:
        "Đáp án đúng: Xoắn kép. Hai mạch DNA xoắn quanh một trục chung tạo nên cấu trúc xoắn kép đặc trưng.",
    },

    {
      id: "biology-b05-011",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Gene là gì?",
      answers: [
        "Một đoạn DNA mang thông tin chức năng nhất định",
        "Một loại tế bào",
        "Một loại lipid",
        "Một bào quan",
      ],
      correctAnswer:
        "Một đoạn DNA mang thông tin chức năng nhất định",
      explanation:
        "Đáp án đúng: Một đoạn DNA mang thông tin chức năng nhất định. Gene là đơn vị thông tin di truyền có thể tạo ra một sản phẩm chức năng như RNA hoặc protein.",
    },

    {
      id: "biology-b05-012",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Các gene nằm chủ yếu trên cấu trúc nào trong nhân tế bào nhân thực?",
      answers: [
        "Nhiễm sắc thể",
        "Lysosome",
        "Không bào",
        "Màng tế bào",
      ],
      correctAnswer: "Nhiễm sắc thể",
      explanation:
        "Đáp án đúng: Nhiễm sắc thể. Phần lớn DNA trong tế bào nhân thực được tổ chức thành các nhiễm sắc thể nằm trong nhân.",
    },

    {
      id: "biology-b05-013",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Các dạng khác nhau của cùng một gene được gọi là gì?",
      answers: [
        "Allele",
        "Organelle",
        "Enzyme",
        "Hormone",
      ],
      correctAnswer: "Allele",
      explanation:
        "Đáp án đúng: Allele. Allele là các phiên bản khác nhau của cùng một gene và có thể góp phần tạo ra sự khác biệt về tính trạng.",
    },

    {
      id: "biology-b05-014",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Vị trí xác định của một gene trên nhiễm sắc thể được gọi là gì?",
      answers: [
        "Locus",
        "Codon",
        "Ribosome",
        "Centromere",
      ],
      correctAnswer: "Locus",
      explanation:
        "Đáp án đúng: Locus. Locus là vị trí cụ thể của một gene hoặc trình tự DNA trên nhiễm sắc thể.",
    },

    {
      id: "biology-b05-015",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Thông tin di truyền trong DNA phụ thuộc chủ yếu vào yếu tố nào?",
      answers: [
        "Trình tự các nucleotide",
        "Màu sắc của DNA",
        "Nhiệt độ cơ thể",
        "Kích thước tế bào",
      ],
      correctAnswer: "Trình tự các nucleotide",
      explanation:
        "Đáp án đúng: Trình tự các nucleotide. Thứ tự của A, T, G và C tạo nên thông tin được mã hóa trong DNA.",
    },

    {
      id: "biology-b05-016",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Quá trình DNA tạo ra một bản sao của chính nó được gọi là gì?",
      answers: [
        "Nhân đôi DNA",
        "Dịch mã",
        "Hô hấp",
        "Quang hợp",
      ],
      correctAnswer: "Nhân đôi DNA",
      explanation:
        "Đáp án đúng: Nhân đôi DNA. Trước khi tế bào phân chia, DNA thường được sao chép để các tế bào con có thể nhận được thông tin di truyền.",
    },

    {
      id: "biology-b05-017",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Nguyên tắc bổ sung có vai trò quan trọng nào trong quá trình nhân đôi DNA?",
      answers: [
        "Giúp xác định nucleotide được thêm vào mạch mới",
        "Làm DNA biến thành lipid",
        "Phá hủy toàn bộ gene",
        "Ngăn tế bào phân chia",
      ],
      correctAnswer:
        "Giúp xác định nucleotide được thêm vào mạch mới",
      explanation:
        "Đáp án đúng: Giúp xác định nucleotide được thêm vào mạch mới. Mỗi mạch DNA cũ có thể đóng vai trò khuôn để tổng hợp mạch bổ sung.",
    },

    {
      id: "biology-b05-018",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Nhân đôi DNA được gọi là bán bảo tồn vì lý do nào?",
      answers: [
        "Mỗi DNA con chứa một mạch cũ và một mạch mới",
        "Một nửa DNA bị phá hủy hoàn toàn",
        "Chỉ một nửa gene được sao chép",
        "DNA con chỉ chứa nucleotide cũ",
      ],
      correctAnswer:
        "Mỗi DNA con chứa một mạch cũ và một mạch mới",
      explanation:
        "Đáp án đúng: Mỗi DNA con chứa một mạch cũ và một mạch mới. Đây là đặc điểm của cơ chế nhân đôi DNA theo nguyên tắc bán bảo tồn.",
    },

    {
      id: "biology-b05-019",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Enzyme nào có vai trò chính trong việc tổng hợp mạch DNA mới?",
      answers: [
        "DNA polymerase",
        "Amylase",
        "Pepsin",
        "Lipase",
      ],
      correctAnswer: "DNA polymerase",
      explanation:
        "Đáp án đúng: DNA polymerase. Enzyme này xúc tác việc gắn các nucleotide vào mạch DNA đang được tổng hợp.",
    },

    {
      id: "biology-b05-020",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Enzyme helicase có vai trò gì trong nhân đôi DNA?",
      answers: [
        "Tách hai mạch DNA",
        "Tổng hợp protein",
        "Phân giải glucose",
        "Tạo ATP trong ty thể",
      ],
      correctAnswer: "Tách hai mạch DNA",
      explanation:
        "Đáp án đúng: Tách hai mạch DNA. Helicase phá vỡ các liên kết hydro giữa các base bổ sung, giúp hai mạch DNA tách ra.",
    },

    {
      id: "biology-b05-021",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "RNA khác DNA ở chỗ RNA thường chứa base nào thay cho thymine?",
      answers: [
        "Uracil",
        "Guanine",
        "Cytosine",
        "Adenine",
      ],
      correctAnswer: "Uracil",
      explanation:
        "Đáp án đúng: Uracil. RNA sử dụng uracil, ký hiệu U, thay cho thymine thường gặp trong DNA.",
    },

    {
      id: "biology-b05-022",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Đường có trong nucleotide RNA là gì?",
      answers: [
        "Ribose",
        "Deoxyribose",
        "Glucose",
        "Fructose",
      ],
      correctAnswer: "Ribose",
      explanation:
        "Đáp án đúng: Ribose. RNA chứa đường ribose, trong khi DNA chứa đường deoxyribose.",
    },

    {
      id: "biology-b05-023",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "RNA thường có cấu trúc như thế nào?",
      answers: [
        "Một mạch",
        "Luôn hai mạch xoắn kép",
        "Bốn mạch",
        "Không chứa nucleotide",
      ],
      correctAnswer: "Một mạch",
      explanation:
        "Đáp án đúng: Một mạch. Phần lớn RNA tồn tại dưới dạng một chuỗi nucleotide, mặc dù chuỗi này có thể tự gấp tạo cấu trúc phức tạp.",
    },

    {
      id: "biology-b05-024",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "mRNA là viết tắt của loại RNA nào?",
      answers: [
        "RNA thông tin",
        "RNA vận chuyển",
        "RNA ribosome",
        "DNA thông tin",
      ],
      correctAnswer: "RNA thông tin",
      explanation:
        "Đáp án đúng: RNA thông tin. mRNA mang thông tin được phiên mã từ DNA tới bộ máy tổng hợp protein.",
    },

    {
      id: "biology-b05-025",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Vai trò chính của tRNA trong quá trình tổng hợp protein là gì?",
      answers: [
        "Vận chuyển amino acid đến ribosome",
        "Mang oxy trong máu",
        "Sao chép toàn bộ DNA",
        "Phân giải lipid",
      ],
      correctAnswer:
        "Vận chuyển amino acid đến ribosome",
      explanation:
        "Đáp án đúng: Vận chuyển amino acid đến ribosome. tRNA giúp đưa đúng amino acid tương ứng với thông tin codon trên mRNA.",
    },

    {
      id: "biology-b05-026",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "rRNA là thành phần quan trọng của cấu trúc nào?",
      answers: [
        "Ribosome",
        "Lysosome",
        "Màng tế bào",
        "Trung thể",
      ],
      correctAnswer: "Ribosome",
      explanation:
        "Đáp án đúng: Ribosome. rRNA kết hợp với protein tạo nên ribosome, nơi diễn ra quá trình dịch mã.",
    },

    {
      id: "biology-b05-027",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Quá trình tạo RNA dựa trên khuôn DNA được gọi là gì?",
      answers: [
        "Phiên mã",
        "Dịch mã",
        "Nhân đôi tế bào",
        "Thụ tinh",
      ],
      correctAnswer: "Phiên mã",
      explanation:
        "Đáp án đúng: Phiên mã. Trong quá trình này, thông tin của một vùng DNA được sử dụng để tổng hợp phân tử RNA.",
    },

    {
      id: "biology-b05-028",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Enzyme chủ yếu tham gia tổng hợp RNA trong phiên mã là gì?",
      answers: [
        "RNA polymerase",
        "DNA ligase",
        "Pepsin",
        "Catalase",
      ],
      correctAnswer: "RNA polymerase",
      explanation:
        "Đáp án đúng: RNA polymerase. Enzyme này sử dụng một mạch DNA làm khuôn để tổng hợp phân tử RNA.",
    },

    {
      id: "biology-b05-029",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Quá trình sử dụng thông tin trên mRNA để tổng hợp protein được gọi là gì?",
      answers: [
        "Dịch mã",
        "Phiên mã",
        "Nhân đôi",
        "Nguyên phân",
      ],
      correctAnswer: "Dịch mã",
      explanation:
        "Đáp án đúng: Dịch mã. Ribosome đọc thông tin trên mRNA và liên kết các amino acid theo đúng trình tự để tạo chuỗi polypeptide.",
    },

    {
      id: "biology-b05-030",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Dịch mã diễn ra chủ yếu tại cấu trúc nào?",
      answers: [
        "Ribosome",
        "Lysosome",
        "Nhân con",
        "Không bào",
      ],
      correctAnswer: "Ribosome",
      explanation:
        "Đáp án đúng: Ribosome. Ribosome là bộ máy phân tử trực tiếp thực hiện quá trình tổng hợp protein dựa trên thông tin của mRNA.",
    },

    {
      id: "biology-b05-031",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Một codon trên mRNA gồm bao nhiêu nucleotide?",
      answers: [
        "3",
        "2",
        "4",
        "5",
      ],
      correctAnswer: "3",
      explanation:
        "Đáp án đúng: 3. Mỗi codon là một bộ ba nucleotide trên mRNA, thường quy định một amino acid hoặc tín hiệu kết thúc dịch mã.",
    },

    {
      id: "biology-b05-032",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Codon mở đầu phổ biến trong quá trình dịch mã là gì?",
      answers: [
        "AUG",
        "UAA",
        "UAG",
        "UGA",
      ],
      correctAnswer: "AUG",
      explanation:
        "Đáp án đúng: AUG. AUG thường đóng vai trò codon mở đầu và mã hóa amino acid methionine.",
    },

    {
      id: "biology-b05-033",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Nhóm nào gồm các codon kết thúc phổ biến?",
      answers: [
        "UAA, UAG, UGA",
        "AUG, UGG, AAA",
        "AAA, CCC, GGG",
        "AUG, AUG, AUG",
      ],
      correctAnswer: "UAA, UAG, UGA",
      explanation:
        "Đáp án đúng: UAA, UAG, UGA. Đây là ba codon kết thúc chuẩn, báo hiệu cho bộ máy dịch mã dừng quá trình tổng hợp chuỗi polypeptide.",
    },

    {
      id: "biology-b05-034",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Protein được cấu tạo từ các đơn phân nào?",
      answers: [
        "Amino acid",
        "Nucleotide",
        "Acid béo",
        "Monosaccharide",
      ],
      correctAnswer: "Amino acid",
      explanation:
        "Đáp án đúng: Amino acid. Protein là các polymer được hình thành từ những amino acid liên kết với nhau.",
    },

    {
      id: "biology-b05-035",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Liên kết nối các amino acid trong chuỗi protein được gọi là gì?",
      answers: [
        "Liên kết peptide",
        "Liên kết phosphodiester",
        "Liên kết glycosidic",
        "Liên kết ion bắt buộc",
      ],
      correctAnswer: "Liên kết peptide",
      explanation:
        "Đáp án đúng: Liên kết peptide. Các amino acid liên kết với nhau bằng liên kết peptide để tạo nên chuỗi polypeptide.",
    },

    {
      id: "biology-b05-036",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Trình tự amino acid của một protein được quyết định trực tiếp bởi yếu tố nào?",
      answers: [
        "Trình tự codon trên mRNA",
        "Màu sắc tế bào",
        "Kích thước nhân",
        "Lượng nước bên ngoài tế bào",
      ],
      correctAnswer: "Trình tự codon trên mRNA",
      explanation:
        "Đáp án đúng: Trình tự codon trên mRNA. Ribosome đọc các codon theo thứ tự và tRNA đưa các amino acid tương ứng đến để hình thành protein.",
    },

    {
      id: "biology-b05-037",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Mối quan hệ truyền đạt thông tin di truyền cơ bản thường được mô tả như thế nào?",
      answers: [
        "DNA → RNA → protein",
        "Protein → lipid → DNA",
        "RNA → glucose → DNA",
        "Lipid → DNA → nước",
      ],
      correctAnswer: "DNA → RNA → protein",
      explanation:
        "Đáp án đúng: DNA → RNA → protein. Thông tin trong DNA có thể được phiên mã thành RNA và thông tin trên mRNA được dịch mã thành protein.",
    },

    {
      id: "biology-b05-038",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Protein có thể ảnh hưởng đến tính trạng của sinh vật vì lý do nào?",
      answers: [
        "Protein tham gia cấu trúc và nhiều hoạt động sinh hóa của tế bào",
        "Protein thay thế hoàn toàn DNA",
        "Protein không có chức năng trong tế bào",
        "Mọi protein đều chỉ dùng để dự trữ nước",
      ],
      correctAnswer:
        "Protein tham gia cấu trúc và nhiều hoạt động sinh hóa của tế bào",
      explanation:
        "Đáp án đúng: Protein tham gia cấu trúc và nhiều hoạt động sinh hóa của tế bào. Vì vậy sự biểu hiện của gene thông qua protein có thể góp phần tạo nên tính trạng.",
    },

    {
      id: "biology-b05-039",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Nhiễm sắc thể được cấu tạo chủ yếu từ DNA và thành phần nào?",
      answers: [
        "Protein",
        "Cellulose",
        "Tinh bột",
        "Glycogen",
      ],
      correctAnswer: "Protein",
      explanation:
        "Đáp án đúng: Protein. Ở sinh vật nhân thực, DNA kết hợp với các protein, đặc biệt là histone, để tổ chức thành nhiễm sắc thể.",
    },

    {
      id: "biology-b05-040",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Protein histone có vai trò quan trọng nào?",
      answers: [
        "Giúp đóng gói và tổ chức DNA",
        "Vận chuyển oxy trong máu",
        "Tiêu hóa tinh bột",
        "Tạo thành thành tế bào thực vật",
      ],
      correctAnswer: "Giúp đóng gói và tổ chức DNA",
      explanation:
        "Đáp án đúng: Giúp đóng gói và tổ chức DNA. DNA quấn quanh các protein histone, giúp lượng DNA rất dài có thể được sắp xếp trong nhân tế bào.",
    },

    {
      id: "biology-b05-041",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Tế bào cơ thể bình thường của người có bao nhiêu nhiễm sắc thể?",
      answers: [
        "46",
        "23",
        "44",
        "48",
      ],
      correctAnswer: "46",
      explanation:
        "Đáp án đúng: 46. Phần lớn tế bào soma của người có 46 nhiễm sắc thể, được tổ chức thành 23 cặp.",
    },

    {
      id: "biology-b05-042",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "46 nhiễm sắc thể trong tế bào soma của người được tổ chức thành bao nhiêu cặp?",
      answers: [
        "23 cặp",
        "46 cặp",
        "22 cặp",
        "24 cặp",
      ],
      correctAnswer: "23 cặp",
      explanation:
        "Đáp án đúng: 23 cặp. Mỗi tế bào soma người bình thường có 23 cặp nhiễm sắc thể, trong đó một bộ có nguồn gốc từ mẹ và một bộ từ bố.",
    },

    {
      id: "biology-b05-043",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Giao tử bình thường của người chứa bao nhiêu nhiễm sắc thể?",
      answers: [
        "23",
        "46",
        "44",
        "92",
      ],
      correctAnswer: "23",
      explanation:
        "Đáp án đúng: 23. Trứng và tinh trùng bình thường của người là tế bào đơn bội, mỗi giao tử mang 23 nhiễm sắc thể.",
    },

    {
      id: "biology-b05-044",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Trong 23 cặp nhiễm sắc thể của người, có bao nhiêu cặp nhiễm sắc thể thường?",
      answers: [
        "22 cặp",
        "23 cặp",
        "21 cặp",
        "1 cặp",
      ],
      correctAnswer: "22 cặp",
      explanation:
        "Đáp án đúng: 22 cặp. Người có 22 cặp nhiễm sắc thể thường và một cặp nhiễm sắc thể giới tính.",
    },

    {
      id: "biology-b05-045",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Cặp nhiễm sắc thể giới tính phổ biến ở nữ giới người là gì?",
      answers: [
        "XX",
        "XY",
        "YY",
        "XO bắt buộc",
      ],
      correctAnswer: "XX",
      explanation:
        "Đáp án đúng: XX. Trong hệ xác định giới tính điển hình ở người, nữ giới thường có cặp nhiễm sắc thể giới tính XX.",
    },

    {
      id: "biology-b05-046",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Cặp nhiễm sắc thể giới tính phổ biến ở nam giới người là gì?",
      answers: [
        "XY",
        "XX",
        "YY",
        "XXX",
      ],
      correctAnswer: "XY",
      explanation:
        "Đáp án đúng: XY. Trong hệ xác định giới tính điển hình ở người, nam giới thường có một nhiễm sắc thể X và một nhiễm sắc thể Y.",
    },

    {
      id: "biology-b05-047",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Nhiễm sắc thể tương đồng là hai nhiễm sắc thể có đặc điểm cơ bản nào?",
      answers: [
        "Mang các gene tương ứng tại những locus tương ứng",
        "Luôn có trình tự DNA giống nhau hoàn toàn",
        "Luôn đến từ cùng một bố hoặc mẹ",
        "Không chứa gene",
      ],
      correctAnswer:
        "Mang các gene tương ứng tại những locus tương ứng",
      explanation:
        "Đáp án đúng: Mang các gene tương ứng tại những locus tương ứng. Một nhiễm sắc thể của cặp thường có nguồn gốc từ bố và chiếc còn lại từ mẹ.",
    },

    {
      id: "biology-b05-048",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Hai chromatid chị em của một nhiễm sắc thể hình thành sau quá trình nào?",
      answers: [
        "Nhân đôi DNA",
        "Dịch mã",
        "Thụ tinh",
        "Hô hấp tế bào",
      ],
      correctAnswer: "Nhân đôi DNA",
      explanation:
        "Đáp án đúng: Nhân đôi DNA. Sau khi DNA được sao chép, một nhiễm sắc thể đã nhân đôi gồm hai chromatid chị em gắn với nhau.",
    },

    {
      id: "biology-b05-049",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Hai chromatid chị em thường được gắn với nhau rõ nhất tại vùng nào của nhiễm sắc thể?",
      answers: [
        "Tâm động",
        "Ribosome",
        "Màng nhân",
        "Lysosome",
      ],
      correctAnswer: "Tâm động",
      explanation:
        "Đáp án đúng: Tâm động. Tâm động là vùng quan trọng giữ hai chromatid chị em và tham gia vào quá trình phân li nhiễm sắc thể.",
    },

    {
      id: "biology-b05-050",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Trình tự nào mô tả hợp lý dòng thông tin từ gene đến biểu hiện của nhiều tính trạng?",
      answers: [
        "Gene trên DNA → RNA → protein → ảnh hưởng tính trạng",
        "Protein → gene → RNA → DNA",
        "Tính trạng → protein → DNA → gene",
        "RNA → lipid → gene → nhiễm sắc thể",
      ],
      correctAnswer:
        "Gene trên DNA → RNA → protein → ảnh hưởng tính trạng",
      explanation:
        "Đáp án đúng: Gene trên DNA → RNA → protein → ảnh hưởng tính trạng. Nhiều gene biểu hiện thông qua việc tạo RNA và protein; các sản phẩm này tham gia cấu trúc hoặc hoạt động của tế bào, từ đó góp phần hình thành tính trạng.",
    },
        /* =====================================================
       NGUYÊN PHÂN - GIẢM PHÂN - GIAO TỬ
       biology-b05-051 → biology-b05-075
    ===================================================== */

    {
      id: "biology-b05-051",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Nguyên phân tạo ra bao nhiêu tế bào con từ một tế bào mẹ?",
      answers: ["2", "4", "1", "8"],
      correctAnswer: "2",
      explanation:
        "Đáp án đúng: 2. Sau một lần nguyên phân, một tế bào mẹ tạo thành hai tế bào con.",
    },

    {
      id: "biology-b05-052",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Trong điều kiện bình thường, hai tế bào con được tạo ra từ nguyên phân có đặc điểm di truyền như thế nào?",
      answers: [
        "Có bộ nhiễm sắc thể cơ bản giống tế bào mẹ",
        "Chỉ có một nửa số nhiễm sắc thể của tế bào mẹ",
        "Luôn có số nhiễm sắc thể gấp đôi tế bào mẹ",
        "Hoàn toàn không chứa DNA",
      ],
      correctAnswer:
        "Có bộ nhiễm sắc thể cơ bản giống tế bào mẹ",
      explanation:
        "Đáp án đúng: Có bộ nhiễm sắc thể cơ bản giống tế bào mẹ. Nguyên phân giúp duy trì tương đối ổn định bộ nhiễm sắc thể qua các thế hệ tế bào.",
    },

    {
      id: "biology-b05-053",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Nguyên phân có vai trò quan trọng nào đối với cơ thể đa bào?",
      answers: [
        "Giúp cơ thể sinh trưởng và thay thế tế bào",
        "Luôn tạo giao tử",
        "Làm giảm một nửa số nhiễm sắc thể",
        "Chỉ tạo ra tế bào thần kinh",
      ],
      correctAnswer:
        "Giúp cơ thể sinh trưởng và thay thế tế bào",
      explanation:
        "Đáp án đúng: Giúp cơ thể sinh trưởng và thay thế tế bào. Nguyên phân làm tăng số lượng tế bào và hỗ trợ sửa chữa các mô bị tổn thương.",
    },

    {
      id: "biology-b05-054",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Trước khi một tế bào bước vào nguyên phân, DNA thường trải qua quá trình nào?",
      answers: [
        "Nhân đôi",
        "Dịch mã thành toàn bộ protein",
        "Bị phá hủy hoàn toàn",
        "Biến thành RNA",
      ],
      correctAnswer: "Nhân đôi",
      explanation:
        "Đáp án đúng: Nhân đôi. DNA được sao chép trước khi tế bào phân chia để mỗi tế bào con có thể nhận được một bộ thông tin di truyền.",
    },

    {
      id: "biology-b05-055",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Trong nguyên phân, các chromatid chị em tách nhau rõ rệt ở kỳ nào?",
      answers: [
        "Kỳ sau",
        "Kỳ đầu",
        "Kỳ giữa",
        "Kỳ trung gian",
      ],
      correctAnswer: "Kỳ sau",
      explanation:
        "Đáp án đúng: Kỳ sau. Trong kỳ sau của nguyên phân, các chromatid chị em phân li và di chuyển về hai cực đối diện của tế bào.",
    },

    {
      id: "biology-b05-056",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Ở kỳ giữa của nguyên phân, các nhiễm sắc thể thường tập trung ở đâu?",
      answers: [
        "Mặt phẳng xích đạo của tế bào",
        "Bên ngoài màng tế bào",
        "Chỉ tại một cực tế bào",
        "Trong lysosome",
      ],
      correctAnswer: "Mặt phẳng xích đạo của tế bào",
      explanation:
        "Đáp án đúng: Mặt phẳng xích đạo của tế bào. Sự sắp xếp này tạo điều kiện cho các chromatid được phân li tương đối đồng đều về hai tế bào con.",
    },

    {
      id: "biology-b05-057",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Thoi phân bào có vai trò quan trọng nào?",
      answers: [
        "Tham gia di chuyển và phân li nhiễm sắc thể",
        "Tổng hợp glucose",
        "Tiêu hóa protein",
        "Tạo thành thành tế bào",
      ],
      correctAnswer:
        "Tham gia di chuyển và phân li nhiễm sắc thể",
      explanation:
        "Đáp án đúng: Tham gia di chuyển và phân li nhiễm sắc thể. Các vi ống của thoi phân bào tương tác với nhiễm sắc thể để đảm bảo sự phân chia vật chất di truyền.",
    },

    {
      id: "biology-b05-058",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Giảm phân có vai trò chủ yếu trong quá trình hình thành loại tế bào nào ở động vật?",
      answers: [
        "Giao tử",
        "Tế bào da",
        "Tế bào cơ",
        "Hồng cầu trưởng thành",
      ],
      correctAnswer: "Giao tử",
      explanation:
        "Đáp án đúng: Giao tử. Giảm phân tạo ra các tế bào đơn bội phục vụ sinh sản hữu tính.",
    },

    {
      id: "biology-b05-059",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Một tế bào lưỡng bội trải qua giảm phân hoàn chỉnh thường tạo tối đa bao nhiêu tế bào đơn bội?",
      answers: ["4", "2", "8", "1"],
      correctAnswer: "4",
      explanation:
        "Đáp án đúng: 4. Một tế bào mẹ trải qua hai lần phân chia của giảm phân thường tạo ra bốn tế bào đơn bội.",
    },

    {
      id: "biology-b05-060",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Giảm phân làm số lượng nhiễm sắc thể trong tế bào con thay đổi như thế nào so với tế bào mẹ lưỡng bội?",
      answers: [
        "Giảm còn một nửa",
        "Tăng gấp đôi",
        "Không thay đổi trong mọi trường hợp",
        "Giảm về 0",
      ],
      correctAnswer: "Giảm còn một nửa",
      explanation:
        "Đáp án đúng: Giảm còn một nửa. Đây là cơ chế quan trọng tạo ra giao tử đơn bội từ tế bào lưỡng bội.",
    },

    {
      id: "biology-b05-061",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Giảm phân gồm bao nhiêu lần phân chia tế bào liên tiếp?",
      answers: ["2", "1", "3", "4"],
      correctAnswer: "2",
      explanation:
        "Đáp án đúng: 2. Giảm phân gồm giảm phân I và giảm phân II, nhưng DNA chỉ nhân đôi một lần trước khi bắt đầu quá trình.",
    },

    {
      id: "biology-b05-062",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Trong giảm phân I, thành phần nào phân li về hai tế bào con?",
      answers: [
        "Các nhiễm sắc thể tương đồng",
        "Các amino acid",
        "Các ribosome",
        "Các phân tử glucose",
      ],
      correctAnswer: "Các nhiễm sắc thể tương đồng",
      explanation:
        "Đáp án đúng: Các nhiễm sắc thể tương đồng. Giảm phân I làm các cặp nhiễm sắc thể tương đồng phân li về hai tế bào khác nhau.",
    },

    {
      id: "biology-b05-063",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Trong giảm phân II, quá trình phân li nào xảy ra tương tự nguyên phân?",
      answers: [
        "Các chromatid chị em phân li",
        "Các nhiễm sắc thể tương đồng tiếp hợp",
        "DNA nhân đôi lần thứ hai",
        "Các gene biến mất",
      ],
      correctAnswer: "Các chromatid chị em phân li",
      explanation:
        "Đáp án đúng: Các chromatid chị em phân li. Trong giảm phân II, các chromatid của mỗi nhiễm sắc thể được tách về các tế bào con.",
    },

    {
      id: "biology-b05-064",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Trao đổi chéo giữa các nhiễm sắc thể tương đồng thường xảy ra trong giai đoạn nào?",
      answers: [
        "Kỳ đầu I của giảm phân",
        "Kỳ cuối của nguyên phân",
        "Sau khi thụ tinh",
        "Trong dịch mã",
      ],
      correctAnswer: "Kỳ đầu I của giảm phân",
      explanation:
        "Đáp án đúng: Kỳ đầu I của giảm phân. Các nhiễm sắc thể tương đồng tiếp hợp và có thể trao đổi những đoạn DNA tương ứng, tạo ra các tổ hợp allele mới.",
    },

    {
      id: "biology-b05-065",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Trao đổi chéo trong giảm phân góp phần chủ yếu vào hiện tượng nào?",
      answers: [
        "Tăng biến dị tổ hợp",
        "Làm mọi giao tử giống nhau",
        "Loại bỏ toàn bộ gene",
        "Ngăn sinh sản hữu tính",
      ],
      correctAnswer: "Tăng biến dị tổ hợp",
      explanation:
        "Đáp án đúng: Tăng biến dị tổ hợp. Trao đổi các đoạn DNA giữa nhiễm sắc thể tương đồng tạo ra những tổ hợp allele mới trong giao tử.",
    },

    {
      id: "biology-b05-066",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Sự phân li độc lập của các cặp nhiễm sắc thể trong giảm phân có ý nghĩa gì?",
      answers: [
        "Tạo nhiều tổ hợp nhiễm sắc thể khác nhau trong giao tử",
        "Làm tất cả giao tử giống hệt nhau",
        "Làm mất toàn bộ DNA",
        "Ngăn sự hình thành giao tử",
      ],
      correctAnswer:
        "Tạo nhiều tổ hợp nhiễm sắc thể khác nhau trong giao tử",
      explanation:
        "Đáp án đúng: Tạo nhiều tổ hợp nhiễm sắc thể khác nhau trong giao tử. Đây là một nguồn quan trọng tạo nên đa dạng di truyền trong sinh sản hữu tính.",
    },

    {
      id: "biology-b05-067",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Tế bào có hai bộ nhiễm sắc thể tương đồng được gọi là gì?",
      answers: [
        "Tế bào lưỡng bội",
        "Tế bào đơn bội",
        "Tế bào không nhân",
        "Giao tử bắt buộc",
      ],
      correctAnswer: "Tế bào lưỡng bội",
      explanation:
        "Đáp án đúng: Tế bào lưỡng bội. Ký hiệu thường dùng là 2n, biểu thị tế bào có hai bộ nhiễm sắc thể.",
    },

    {
      id: "biology-b05-068",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Tế bào chỉ có một bộ nhiễm sắc thể được gọi là gì?",
      answers: [
        "Tế bào đơn bội",
        "Tế bào lưỡng bội",
        "Tế bào tứ bội bắt buộc",
        "Tế bào không DNA",
      ],
      correctAnswer: "Tế bào đơn bội",
      explanation:
        "Đáp án đúng: Tế bào đơn bội. Tế bào đơn bội được ký hiệu là n và ở nhiều động vật, giao tử là các tế bào đơn bội.",
    },

    {
      id: "biology-b05-069",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Tinh trùng của người bình thường chứa bao nhiêu nhiễm sắc thể?",
      answers: ["23", "46", "92", "44"],
      correctAnswer: "23",
      explanation:
        "Đáp án đúng: 23. Tinh trùng là giao tử đơn bội và mang một bộ gồm 23 nhiễm sắc thể.",
    },

    {
      id: "biology-b05-070",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Trứng của người bình thường chứa bao nhiêu nhiễm sắc thể?",
      answers: ["23", "46", "22", "92"],
      correctAnswer: "23",
      explanation:
        "Đáp án đúng: 23. Trứng người là giao tử đơn bội và mang 23 nhiễm sắc thể.",
    },

    {
      id: "biology-b05-071",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Khi một tinh trùng bình thường kết hợp với một trứng bình thường ở người, hợp tử thường có bao nhiêu nhiễm sắc thể?",
      answers: ["46", "23", "92", "22"],
      correctAnswer: "46",
      explanation:
        "Đáp án đúng: 46. Hai giao tử đơn bội, mỗi giao tử có 23 nhiễm sắc thể, kết hợp trong thụ tinh để khôi phục bộ nhiễm sắc thể lưỡng bội.",
    },

    {
      id: "biology-b05-072",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Giảm phân và thụ tinh phối hợp giúp duy trì điều gì qua các thế hệ của loài sinh sản hữu tính?",
      answers: [
        "Số lượng nhiễm sắc thể đặc trưng của loài",
        "Mọi cá thể có DNA giống hệt nhau",
        "Mọi gene luôn ở trạng thái đồng hợp",
        "Không xuất hiện biến dị",
      ],
      correctAnswer:
        "Số lượng nhiễm sắc thể đặc trưng của loài",
      explanation:
        "Đáp án đúng: Số lượng nhiễm sắc thể đặc trưng của loài. Giảm phân làm giảm số nhiễm sắc thể xuống một nửa, còn thụ tinh khôi phục trạng thái lưỡng bội.",
    },

    {
      id: "biology-b05-073",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Một nguyên nhân khiến anh chị em ruột thường không có kiểu gene hoàn toàn giống nhau là gì?",
      answers: [
        "Giảm phân và thụ tinh tạo ra nhiều tổ hợp allele khác nhau",
        "Mọi giao tử của bố mẹ đều giống nhau",
        "Con chỉ nhận DNA từ mẹ",
        "Con chỉ nhận DNA từ bố",
      ],
      correctAnswer:
        "Giảm phân và thụ tinh tạo ra nhiều tổ hợp allele khác nhau",
      explanation:
        "Đáp án đúng: Giảm phân và thụ tinh tạo ra nhiều tổ hợp allele khác nhau. Phân li độc lập, trao đổi chéo và sự kết hợp ngẫu nhiên của giao tử góp phần tạo nên sự khác biệt di truyền.",
    },

    {
      id: "biology-b05-074",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Nếu một loài có 2n = 8, giao tử bình thường của loài đó có bao nhiêu nhiễm sắc thể?",
      answers: ["4", "8", "16", "2"],
      correctAnswer: "4",
      explanation:
        "Đáp án đúng: 4. Vì tế bào lưỡng bội có 2n = 8 nên giao tử đơn bội có n = 4 nhiễm sắc thể.",
    },

    {
      id: "biology-b05-075",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Nếu giao tử của một loài có n = 12, tế bào soma lưỡng bội bình thường của loài đó có bao nhiêu nhiễm sắc thể?",
      answers: ["24", "12", "6", "48"],
      correctAnswer: "24",
      explanation:
        "Đáp án đúng: 24. Tế bào soma lưỡng bội có hai bộ nhiễm sắc thể nên 2n = 2 × 12 = 24.",
    },

    /* =====================================================
       MENDEL - ALLELE - KIỂU GENE - KIỂU HÌNH
       biology-b05-076 → biology-b05-100
    ===================================================== */

    {
      id: "biology-b05-076",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Nhà khoa học nào nổi tiếng với các thí nghiệm trên cây đậu Hà Lan đặt nền móng cho di truyền học cổ điển?",
      answers: [
        "Gregor Mendel",
        "Charles Darwin",
        "Louis Pasteur",
        "Robert Hooke",
      ],
      correctAnswer: "Gregor Mendel",
      explanation:
        "Đáp án đúng: Gregor Mendel. Thông qua các thí nghiệm lai cây đậu Hà Lan, Mendel phát hiện những quy luật cơ bản về sự di truyền của tính trạng.",
    },

    {
      id: "biology-b05-077",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Mendel sử dụng sinh vật nào nổi tiếng nhất trong các thí nghiệm di truyền của mình?",
      answers: [
        "Đậu Hà Lan",
        "Ruồi giấm",
        "Chuột",
        "Vi khuẩn",
      ],
      correctAnswer: "Đậu Hà Lan",
      explanation:
        "Đáp án đúng: Đậu Hà Lan. Loài cây này có nhiều tính trạng dễ phân biệt và có thể kiểm soát quá trình thụ phấn tương đối thuận lợi.",
    },

    {
      id: "biology-b05-078",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Allele là gì?",
      answers: [
        "Một dạng khác nhau của cùng một gene",
        "Một loại tế bào",
        "Một nhiễm sắc thể hoàn chỉnh",
        "Một loại protein duy nhất",
      ],
      correctAnswer: "Một dạng khác nhau của cùng một gene",
      explanation:
        "Đáp án đúng: Một dạng khác nhau của cùng một gene. Các allele có thể tạo ra những biểu hiện khác nhau của một tính trạng.",
    },

    {
      id: "biology-b05-079",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Kiểu gene là gì?",
      answers: [
        "Tổ hợp allele của một cá thể đối với gene hoặc các gene đang xét",
        "Chỉ hình dạng bên ngoài của cơ thể",
        "Môi trường sống của sinh vật",
        "Tuổi của sinh vật",
      ],
      correctAnswer:
        "Tổ hợp allele của một cá thể đối với gene hoặc các gene đang xét",
      explanation:
        "Đáp án đúng: Tổ hợp allele của một cá thể đối với gene hoặc các gene đang xét. Ví dụ AA, Aa và aa là các kiểu gene khác nhau của một locus có hai allele.",
    },

    {
      id: "biology-b05-080",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Kiểu hình là gì?",
      answers: [
        "Đặc điểm có thể quan sát hoặc đo được của sinh vật",
        "Chỉ trình tự DNA",
        "Chỉ số lượng nhiễm sắc thể",
        "Chỉ allele nhận từ bố",
      ],
      correctAnswer:
        "Đặc điểm có thể quan sát hoặc đo được của sinh vật",
      explanation:
        "Đáp án đúng: Đặc điểm có thể quan sát hoặc đo được của sinh vật. Kiểu hình hình thành từ sự tương tác giữa kiểu gene và môi trường.",
    },

    {
      id: "biology-b05-081",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Cá thể có hai allele giống nhau của một gene được gọi là gì?",
      answers: [
        "Đồng hợp",
        "Dị hợp",
        "Đơn bội",
        "Đa bội",
      ],
      correctAnswer: "Đồng hợp",
      explanation:
        "Đáp án đúng: Đồng hợp. Ví dụ AA hoặc aa là các kiểu gene đồng hợp vì hai allele tại locus đang xét giống nhau.",
    },

    {
      id: "biology-b05-082",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Cá thể có hai allele khác nhau của cùng một gene được gọi là gì?",
      answers: [
        "Dị hợp",
        "Đồng hợp",
        "Đơn bội",
        "Không có gene",
      ],
      correctAnswer: "Dị hợp",
      explanation:
        "Đáp án đúng: Dị hợp. Ví dụ kiểu gene Aa chứa hai allele khác nhau tại cùng một locus.",
    },

    {
      id: "biology-b05-083",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Trong mô hình trội hoàn toàn, allele trội được biểu hiện khi kiểu gene nào xuất hiện?",
      answers: [
        "AA hoặc Aa",
        "Chỉ aa",
        "Chỉ khi không có allele",
        "Chỉ trong giao tử",
      ],
      correctAnswer: "AA hoặc Aa",
      explanation:
        "Đáp án đúng: AA hoặc Aa. Với trội hoàn toàn, chỉ cần có một bản sao của allele trội thì kiểu hình trội có thể được biểu hiện.",
    },

    {
      id: "biology-b05-084",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question: "Trong mô hình trội hoàn toàn, kiểu hình lặn thường xuất hiện ở kiểu gene nào?",
      answers: [
        "aa",
        "AA",
        "Aa",
        "AA hoặc Aa",
      ],
      correctAnswer: "aa",
      explanation:
        "Đáp án đúng: aa. Khi allele lặn chỉ biểu hiện ở trạng thái đồng hợp, cá thể cần mang hai allele lặn để có kiểu hình lặn.",
    },

    {
      id: "biology-b05-085",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Một cá thể có kiểu gene Aa có thể tạo những loại giao tử nào đối với gene đang xét?",
      answers: [
        "A và a",
        "Chỉ A",
        "Chỉ a",
        "AA và aa",
      ],
      correctAnswer: "A và a",
      explanation:
        "Đáp án đúng: A và a. Hai allele của cặp gene phân li trong giảm phân nên các giao tử có thể nhận allele A hoặc allele a.",
    },

    {
      id: "biology-b05-086",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Một cá thể có kiểu gene AA tạo loại giao tử nào đối với gene A/a?",
      answers: [
        "Chỉ A",
        "Chỉ a",
        "A và a với tỷ lệ bằng nhau",
        "AA",
      ],
      correctAnswer: "Chỉ A",
      explanation:
        "Đáp án đúng: Chỉ A. Vì cá thể đồng hợp AA chỉ có allele A tại locus đang xét nên các giao tử đều nhận allele A.",
    },

    {
      id: "biology-b05-087",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Một cá thể có kiểu gene aa tạo loại giao tử nào đối với gene A/a?",
      answers: [
        "Chỉ a",
        "Chỉ A",
        "A và a",
        "Aa",
      ],
      correctAnswer: "Chỉ a",
      explanation:
        "Đáp án đúng: Chỉ a. Cá thể đồng hợp aa chỉ có allele a nên tất cả giao tử xét tại locus này đều mang allele a.",
    },

    {
      id: "biology-b05-088",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Theo quy luật phân li của Mendel, hai allele của một gene trong cơ thể lưỡng bội phân li khi nào?",
      answers: [
        "Khi hình thành giao tử",
        "Khi cơ thể ăn thức ăn",
        "Khi protein bị tiêu hóa",
        "Chỉ sau khi cơ thể chết",
      ],
      correctAnswer: "Khi hình thành giao tử",
      explanation:
        "Đáp án đúng: Khi hình thành giao tử. Hai allele của một cặp phân li vào các giao tử khác nhau trong quá trình giảm phân.",
    },

    {
      id: "biology-b05-089",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Phép lai AA × aa tạo thế hệ con F1 có kiểu gene nào nếu xét một gene?",
      answers: [
        "100% Aa",
        "100% AA",
        "100% aa",
        "50% AA và 50% aa",
      ],
      correctAnswer: "100% Aa",
      explanation:
        "Đáp án đúng: 100% Aa. Cơ thể AA chỉ tạo giao tử A còn cơ thể aa chỉ tạo giao tử a, vì vậy tất cả hợp tử đều có kiểu gene Aa.",
    },

    {
      id: "biology-b05-090",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Trong phép lai Aa × Aa, tỷ lệ kiểu gene dự kiến theo Mendel là gì?",
      answers: [
        "1 AA : 2 Aa : 1 aa",
        "3 AA : 1 aa",
        "1 AA : 1 aa",
        "100% Aa",
      ],
      correctAnswer: "1 AA : 2 Aa : 1 aa",
      explanation:
        "Đáp án đúng: 1 AA : 2 Aa : 1 aa. Mỗi bố mẹ Aa tạo giao tử A và a, tạo bốn tổ hợp AA, Aa, Aa và aa.",
    },

    {
      id: "biology-b05-091",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Nếu A trội hoàn toàn so với a, phép lai Aa × Aa cho tỷ lệ kiểu hình dự kiến nào?",
      answers: [
        "3 trội : 1 lặn",
        "1 trội : 1 lặn",
        "1 trội : 3 lặn",
        "100% lặn",
      ],
      correctAnswer: "3 trội : 1 lặn",
      explanation:
        "Đáp án đúng: 3 trội : 1 lặn. Các kiểu gene AA và Aa biểu hiện kiểu hình trội, còn aa biểu hiện kiểu hình lặn.",
    },

    {
      id: "biology-b05-092",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Phép lai Aa × aa cho tỷ lệ kiểu gene dự kiến nào?",
      answers: [
        "1 Aa : 1 aa",
        "1 AA : 1 aa",
        "3 Aa : 1 aa",
        "100% Aa",
      ],
      correctAnswer: "1 Aa : 1 aa",
      explanation:
        "Đáp án đúng: 1 Aa : 1 aa. Cá thể Aa tạo hai loại giao tử A và a, còn cá thể aa chỉ tạo giao tử a.",
    },

    {
      id: "biology-b05-093",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Nếu A trội hoàn toàn, phép lai Aa × aa cho tỷ lệ kiểu hình dự kiến nào?",
      answers: [
        "1 trội : 1 lặn",
        "3 trội : 1 lặn",
        "100% trội",
        "100% lặn",
      ],
      correctAnswer: "1 trội : 1 lặn",
      explanation:
        "Đáp án đúng: 1 trội : 1 lặn. Một nửa con dự kiến có kiểu gene Aa biểu hiện tính trạng trội và một nửa có kiểu gene aa biểu hiện tính trạng lặn.",
    },

    {
      id: "biology-b05-094",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Phép lai phân tích thường dùng cá thể cần xác định kiểu gene lai với cá thể nào?",
      answers: [
        "Đồng hợp lặn",
        "Đồng hợp trội",
        "Bất kỳ cá thể trội nào",
        "Cá thể không có DNA",
      ],
      correctAnswer: "Đồng hợp lặn",
      explanation:
        "Đáp án đúng: Đồng hợp lặn. Phép lai với cá thể đồng hợp lặn có thể giúp xác định cá thể mang kiểu hình trội là đồng hợp trội hay dị hợp.",
    },

    {
      id: "biology-b05-095",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Một cá thể có kiểu hình trội chưa biết là AA hay Aa được lai với aa. Nếu xuất hiện con có kiểu hình lặn, kiểu gene của cá thể trội ban đầu phải là gì?",
      answers: [
        "Aa",
        "AA",
        "aa",
        "Không thể mang allele a",
      ],
      correctAnswer: "Aa",
      explanation:
        "Đáp án đúng: Aa. Con có kiểu hình lặn phải nhận allele a từ cả bố và mẹ, chứng tỏ cá thể có kiểu hình trội ban đầu mang allele a.",
    },

    {
      id: "biology-b05-096",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Trong phép lai Aa × Aa, xác suất sinh một cá thể có kiểu gene aa là bao nhiêu?",
      answers: [
        "25%",
        "50%",
        "75%",
        "100%",
      ],
      correctAnswer: "25%",
      explanation:
        "Đáp án đúng: 25%. Bốn tổ hợp có khả năng như nhau là AA, Aa, Aa và aa, trong đó một tổ hợp là aa.",
    },

    {
      id: "biology-b05-097",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Trong phép lai Aa × Aa với trội hoàn toàn, xác suất một cá thể con có kiểu hình trội là bao nhiêu?",
      answers: [
        "75%",
        "25%",
        "50%",
        "100%",
      ],
      correctAnswer: "75%",
      explanation:
        "Đáp án đúng: 75%. Các kiểu gene AA, Aa và Aa đều biểu hiện kiểu hình trội, chiếm ba trong bốn khả năng.",
    },

    {
      id: "biology-b05-098",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Trong phép lai Aa × Aa, xác suất cá thể con là dị hợp Aa bằng bao nhiêu?",
      answers: [
        "50%",
        "25%",
        "75%",
        "100%",
      ],
      correctAnswer: "50%",
      explanation:
        "Đáp án đúng: 50%. Tỷ lệ kiểu gene là 1 AA : 2 Aa : 1 aa nên hai trong bốn tổ hợp là Aa.",
    },

    {
      id: "biology-b05-099",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Sơ đồ Punnett được sử dụng chủ yếu để làm gì?",
      answers: [
        "Dự đoán các tổ hợp allele có thể xuất hiện ở đời con",
        "Quan sát trực tiếp cấu trúc nguyên tử",
        "Đo huyết áp",
        "Đo tốc độ quang hợp",
      ],
      correctAnswer:
        "Dự đoán các tổ hợp allele có thể xuất hiện ở đời con",
      explanation:
        "Đáp án đúng: Dự đoán các tổ hợp allele có thể xuất hiện ở đời con. Sơ đồ Punnett kết hợp các loại giao tử của bố mẹ để biểu diễn các kiểu gene có thể hình thành.",
    },

    {
      id: "biology-b05-100",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question: "Tại sao tỷ lệ 3 : 1 trong phép lai Aa × Aa không có nghĩa cứ sinh đúng bốn cá thể thì chắc chắn có ba cá thể trội và một cá thể lặn?",
      answers: [
        "Tỷ lệ di truyền biểu thị xác suất và thường rõ hơn khi số lượng con đủ lớn",
        "Vì các quy luật di truyền không liên quan xác suất",
        "Vì tất cả con thực tế đều phải có kiểu hình trội",
        "Vì allele lặn không thể truyền cho đời sau",
      ],
      correctAnswer:
        "Tỷ lệ di truyền biểu thị xác suất và thường rõ hơn khi số lượng con đủ lớn",
      explanation:
        "Đáp án đúng: Tỷ lệ di truyền biểu thị xác suất và thường rõ hơn khi số lượng con đủ lớn. Mỗi lần thụ tinh là một sự kiện xác suất nên một nhóm nhỏ con sinh ra có thể lệch đáng kể so với tỷ lệ lý thuyết.",
    },

    // biology-b05-101 → biology-b05-200 tiếp tục phía dưới.
        /* =====================================================
       LAI HAI CẶP TÍNH TRẠNG - PHÂN LI ĐỘC LẬP
       TRỘI KHÔNG HOÀN TOÀN - ĐỒNG TRỘI
       NHÓM MÁU ABO - LIÊN KẾT GIỚI TÍNH - PHẢ HỆ
       biology-b05-101 → biology-b05-150
    ===================================================== */

    {
      id: "biology-b05-101",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một cá thể có kiểu gene AaBb có thể tạo tối đa bao nhiêu loại giao tử nếu hai cặp gene phân li độc lập?",
      answers: ["4", "2", "8", "16"],
      correctAnswer: "4",
      explanation:
        "Đáp án đúng: 4. Cá thể AaBb có thể tạo bốn loại giao tử là AB, Ab, aB và ab khi hai cặp gene phân li độc lập.",
    },

    {
      id: "biology-b05-102",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Bốn loại giao tử của cá thể AaBb khi hai cặp gene phân li độc lập là gì?",
      answers: [
        "AB, Ab, aB, ab",
        "AA, Aa, BB, Bb",
        "AB, AA, BB, ab",
        "Aa, Bb, AB, ab",
      ],
      correctAnswer: "AB, Ab, aB, ab",
      explanation:
        "Đáp án đúng: AB, Ab, aB, ab. Mỗi giao tử nhận một allele từ cặp A/a và một allele từ cặp B/b.",
    },

    {
      id: "biology-b05-103",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Nếu hai cặp gene phân li độc lập và trội hoàn toàn, phép lai AaBb × AaBb có tỷ lệ kiểu hình kinh điển nào?",
      answers: [
        "9 : 3 : 3 : 1",
        "3 : 1",
        "1 : 2 : 1",
        "1 : 1 : 1 : 1",
      ],
      correctAnswer: "9 : 3 : 3 : 1",
      explanation:
        "Đáp án đúng: 9 : 3 : 3 : 1. Đây là tỷ lệ kiểu hình kinh điển của phép lai hai cặp tính trạng dị hợp khi các gene phân li độc lập và trội hoàn toàn.",
    },

    {
      id: "biology-b05-104",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Quy luật phân li độc lập của Mendel mô tả hiện tượng nào?",
      answers: [
        "Các cặp allele của các gene khác nhau có thể phân li độc lập khi hình thành giao tử",
        "Mọi gene luôn nằm trên cùng một nhiễm sắc thể",
        "Mọi allele đều di truyền cùng nhau",
        "Tất cả giao tử đều có kiểu gene giống nhau",
      ],
      correctAnswer:
        "Các cặp allele của các gene khác nhau có thể phân li độc lập khi hình thành giao tử",
      explanation:
        "Đáp án đúng: Các cặp allele của các gene khác nhau có thể phân li độc lập khi hình thành giao tử. Điều này tạo ra nhiều tổ hợp allele khác nhau ở đời con.",
    },

    {
      id: "biology-b05-105",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Cơ sở tế bào học quan trọng của quy luật phân li độc lập là gì?",
      answers: [
        "Sự sắp xếp và phân li độc lập của các cặp nhiễm sắc thể tương đồng trong giảm phân",
        "Sự nhân đôi của ribosome",
        "Quá trình dịch mã",
        "Sự phân giải glucose",
      ],
      correctAnswer:
        "Sự sắp xếp và phân li độc lập của các cặp nhiễm sắc thể tương đồng trong giảm phân",
      explanation:
        "Đáp án đúng: Sự sắp xếp và phân li độc lập của các cặp nhiễm sắc thể tương đồng trong giảm phân. Đây là cơ sở tạo nên nhiều tổ hợp nhiễm sắc thể trong giao tử.",
    },

    {
      id: "biology-b05-106",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một cá thể có kiểu gene AABB tạo được bao nhiêu loại giao tử đối với hai gene đang xét?",
      answers: ["1", "2", "4", "8"],
      correctAnswer: "1",
      explanation:
        "Đáp án đúng: 1. Cá thể AABB chỉ có thể tạo giao tử AB đối với hai locus đang xét.",
    },

    {
      id: "biology-b05-107",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một cá thể có kiểu gene Aabb có thể tạo những loại giao tử nào nếu các gene phân li độc lập?",
      answers: [
        "Ab và ab",
        "AB và ab",
        "Ab và aB",
        "AA và bb",
      ],
      correctAnswer: "Ab và ab",
      explanation:
        "Đáp án đúng: Ab và ab. Locus B ở trạng thái bb nên mọi giao tử đều mang b, còn locus A/a có thể cung cấp A hoặc a.",
    },

    {
      id: "biology-b05-108",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Một cá thể dị hợp về 3 cặp gene AaBbCc có thể tạo tối đa bao nhiêu loại giao tử nếu các gene phân li độc lập?",
      answers: ["8", "4", "6", "16"],
      correctAnswer: "8",
      explanation:
        "Đáp án đúng: 8. Với ba cặp gene dị hợp phân li độc lập, số loại giao tử tối đa là 2³ = 8.",
    },

    {
      id: "biology-b05-109",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Cá thể dị hợp về n cặp gene phân li độc lập có thể tạo tối đa bao nhiêu loại giao tử?",
      answers: [
        "2^n",
        "n²",
        "2n",
        "n + 2",
      ],
      correctAnswer: "2^n",
      explanation:
        "Đáp án đúng: 2^n. Mỗi cặp gene dị hợp tạo hai khả năng allele trong giao tử nên n cặp gene dị hợp tạo tối đa 2^n tổ hợp.",
    },

    {
      id: "biology-b05-110",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Trong phép lai AaBb × AaBb, nếu hai gene phân li độc lập, xác suất đời con có kiểu gene aabb là bao nhiêu?",
      answers: [
        "1/16",
        "1/4",
        "1/8",
        "3/16",
      ],
      correctAnswer: "1/16",
      explanation:
        "Đáp án đúng: 1/16. Xác suất aa từ Aa × Aa là 1/4 và xác suất bb cũng là 1/4; hai sự kiện độc lập cho xác suất 1/4 × 1/4 = 1/16.",
    },

    {
      id: "biology-b05-111",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Trong phép lai AaBb × AaBb với trội hoàn toàn và phân li độc lập, xác suất có kiểu hình trội ở cả hai tính trạng là bao nhiêu?",
      answers: [
        "9/16",
        "3/16",
        "1/16",
        "12/16",
      ],
      correctAnswer: "9/16",
      explanation:
        "Đáp án đúng: 9/16. Xác suất biểu hiện kiểu hình trội tại mỗi locus là 3/4 nên xác suất trội ở cả hai tính trạng là 3/4 × 3/4 = 9/16.",
    },

    {
      id: "biology-b05-112",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Biến dị tổ hợp chủ yếu hình thành do nguyên nhân nào trong sinh sản hữu tính?",
      answers: [
        "Sự tổ hợp lại các allele của bố và mẹ",
        "Mọi gene đều biến mất",
        "DNA không được truyền cho đời con",
        "Mọi giao tử đều giống nhau",
      ],
      correctAnswer:
        "Sự tổ hợp lại các allele của bố và mẹ",
      explanation:
        "Đáp án đúng: Sự tổ hợp lại các allele của bố và mẹ. Giảm phân và thụ tinh tạo ra những tổ hợp gene mới ở đời con.",
    },

    /* =====================================================
       TRỘI KHÔNG HOÀN TOÀN - ĐỒNG TRỘI
    ===================================================== */

    {
      id: "biology-b05-113",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Trội không hoàn toàn là hiện tượng nào?",
      answers: [
        "Kiểu hình dị hợp nằm trung gian giữa hai kiểu hình đồng hợp",
        "Allele trội làm allele lặn biến mất khỏi DNA",
        "Hai allele không bao giờ cùng tồn tại",
        "Chỉ allele lặn được biểu hiện",
      ],
      correctAnswer:
        "Kiểu hình dị hợp nằm trung gian giữa hai kiểu hình đồng hợp",
      explanation:
        "Đáp án đúng: Kiểu hình dị hợp nằm trung gian giữa hai kiểu hình đồng hợp. Đây là đặc điểm điển hình của trội không hoàn toàn.",
    },

    {
      id: "biology-b05-114",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Ở một loài hoa, RR cho hoa đỏ, rr cho hoa trắng và Rr cho hoa hồng. Đây là ví dụ của hiện tượng nào?",
      answers: [
        "Trội không hoàn toàn",
        "Trội hoàn toàn",
        "Liên kết giới tính",
        "Đột biến nhiễm sắc thể",
      ],
      correctAnswer: "Trội không hoàn toàn",
      explanation:
        "Đáp án đúng: Trội không hoàn toàn. Kiểu gene dị hợp Rr tạo kiểu hình trung gian là hoa hồng giữa hoa đỏ và hoa trắng.",
    },

    {
      id: "biology-b05-115",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Trong trường hợp trội không hoàn toàn, phép lai Rr × Rr thường cho tỷ lệ kiểu hình nào?",
      answers: [
        "1 : 2 : 1",
        "3 : 1",
        "9 : 3 : 3 : 1",
        "1 : 1",
      ],
      correctAnswer: "1 : 2 : 1",
      explanation:
        "Đáp án đúng: 1 : 2 : 1. Vì mỗi kiểu gene RR, Rr và rr tạo một kiểu hình phân biệt nên tỷ lệ kiểu hình trùng với tỷ lệ kiểu gene.",
    },

    {
      id: "biology-b05-116",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question: "Đồng trội là hiện tượng nào?",
      answers: [
        "Hai allele khác nhau đều được biểu hiện rõ ở cá thể dị hợp",
        "Một allele hoàn toàn che lấp allele còn lại",
        "Cả hai allele đều bị mất",
        "Chỉ allele lặn hoạt động",
      ],
      correctAnswer:
        "Hai allele khác nhau đều được biểu hiện rõ ở cá thể dị hợp",
      explanation:
        "Đáp án đúng: Hai allele khác nhau đều được biểu hiện rõ ở cá thể dị hợp. Không allele nào hoàn toàn che lấp allele còn lại.",
    },

    {
      id: "biology-b05-117",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Hệ nhóm máu ABO ở người là ví dụ quen thuộc có hiện tượng nào giữa allele IA và IB?",
      answers: [
        "Đồng trội",
        "Trội không hoàn toàn",
        "Cả hai đều lặn",
        "Không di truyền",
      ],
      correctAnswer: "Đồng trội",
      explanation:
        "Đáp án đúng: Đồng trội. Ở kiểu gene IAIB, cả allele IA và IB đều được biểu hiện, tạo nên nhóm máu AB.",
    },

    /* =====================================================
       NHÓM MÁU ABO
    ===================================================== */

    {
      id: "biology-b05-118",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Hệ nhóm máu ABO ở người được quy định chủ yếu bởi bao nhiêu allele phổ biến?",
      answers: ["3", "2", "4", "1"],
      correctAnswer: "3",
      explanation:
        "Đáp án đúng: 3. Ba allele phổ biến của hệ ABO là IA, IB và i.",
    },

    {
      id: "biology-b05-119",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Người có kiểu gene IAIA hoặc IAi thuộc nhóm máu nào?",
      answers: [
        "A",
        "B",
        "AB",
        "O",
      ],
      correctAnswer: "A",
      explanation:
        "Đáp án đúng: A. Allele IA trội so với allele i nên cả IAIA và IAi đều tạo kiểu hình nhóm máu A.",
    },

    {
      id: "biology-b05-120",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Người có kiểu gene IBIB hoặc IBi thuộc nhóm máu nào?",
      answers: [
        "B",
        "A",
        "AB",
        "O",
      ],
      correctAnswer: "B",
      explanation:
        "Đáp án đúng: B. Allele IB trội so với allele i nên hai kiểu gene IBIB và IBi đều biểu hiện nhóm máu B.",
    },

    {
      id: "biology-b05-121",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Kiểu gene nào quy định nhóm máu AB?",
      answers: [
        "IAIB",
        "IAi",
        "IBi",
        "ii",
      ],
      correctAnswer: "IAIB",
      explanation:
        "Đáp án đúng: IAIB. Hai allele IA và IB đồng trội nên cả kháng nguyên A và B đều được biểu hiện.",
    },

    {
      id: "biology-b05-122",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Kiểu gene nào quy định nhóm máu O trong hệ ABO?",
      answers: [
        "ii",
        "IAIB",
        "IAi",
        "IBi",
      ],
      correctAnswer: "ii",
      explanation:
        "Đáp án đúng: ii. Nhóm máu O trong hệ ABO xuất hiện khi cá thể mang hai allele i.",
    },

    {
      id: "biology-b05-123",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Một người nhóm máu A có thể có những kiểu gene nào trong hệ ABO?",
      answers: [
        "IAIA hoặc IAi",
        "Chỉ IAIA",
        "IAIB hoặc ii",
        "IBIB hoặc IBi",
      ],
      correctAnswer: "IAIA hoặc IAi",
      explanation:
        "Đáp án đúng: IAIA hoặc IAi. Vì IA trội so với i nên người nhóm máu A có thể đồng hợp IAIA hoặc dị hợp IAi.",
    },

    {
      id: "biology-b05-124",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Một người nhóm máu B có thể có những kiểu gene nào trong hệ ABO?",
      answers: [
        "IBIB hoặc IBi",
        "Chỉ IBIB",
        "IAIB hoặc ii",
        "IAIA hoặc IAi",
      ],
      correctAnswer: "IBIB hoặc IBi",
      explanation:
        "Đáp án đúng: IBIB hoặc IBi. Allele IB trội so với i nên cả hai kiểu gene đều tạo nhóm máu B.",
    },

    {
      id: "biology-b05-125",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Cha có kiểu gene IAi và mẹ có kiểu gene IBi. Con của họ có thể thuộc những nhóm máu ABO nào?",
      answers: [
        "A, B, AB hoặc O",
        "Chỉ A và B",
        "Chỉ AB",
        "Chỉ O",
      ],
      correctAnswer: "A, B, AB hoặc O",
      explanation:
        "Đáp án đúng: A, B, AB hoặc O. Các tổ hợp có thể hình thành là IAIB, IAi, IBi và ii, tương ứng với bốn nhóm máu AB, A, B và O.",
    },

    {
      id: "biology-b05-126",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một người có nhóm máu AB mang bao nhiêu allele i trong kiểu gene ABO?",
      answers: [
        "0",
        "1",
        "2",
        "3",
      ],
      correctAnswer: "0",
      explanation:
        "Đáp án đúng: 0. Người nhóm máu AB có kiểu gene IAIB nên không mang allele i tại locus ABO.",
    },

    {
      id: "biology-b05-127",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Người nhóm máu O có thể truyền allele ABO nào cho con?",
      answers: [
        "Chỉ i",
        "Chỉ IA",
        "Chỉ IB",
        "IA hoặc IB",
      ],
      correctAnswer: "Chỉ i",
      explanation:
        "Đáp án đúng: Chỉ i. Người nhóm máu O có kiểu gene ii nên mọi giao tử đều mang allele i.",
    },

    /* =====================================================
       DI TRUYỀN LIÊN KẾT GIỚI TÍNH
    ===================================================== */

    {
      id: "biology-b05-128",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Gene nằm trên nhiễm sắc thể giới tính được gọi là gene gì?",
      answers: [
        "Gene liên kết giới tính",
        "Gene tế bào chất bắt buộc",
        "Gene không di truyền",
        "Gene ribosome",
      ],
      correctAnswer: "Gene liên kết giới tính",
      explanation:
        "Đáp án đúng: Gene liên kết giới tính. Đây là những gene nằm trên các nhiễm sắc thể giới tính như X hoặc Y.",
    },

    {
      id: "biology-b05-129",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Ở người, nhiều gene liên kết giới tính được nghiên cứu nằm trên nhiễm sắc thể nào?",
      answers: [
        "X",
        "Y",
        "Chỉ nhiễm sắc thể 21",
        "Chỉ nhiễm sắc thể 1",
      ],
      correctAnswer: "X",
      explanation:
        "Đáp án đúng: X. Nhiễm sắc thể X lớn và chứa nhiều gene hơn nhiễm sắc thể Y, vì vậy có nhiều tính trạng liên kết X được biết đến.",
    },

    {
      id: "biology-b05-130",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Nam giới điển hình có bao nhiêu bản sao của phần lớn gene nằm trên vùng không tương đồng của nhiễm sắc thể X?",
      answers: [
        "1",
        "2",
        "3",
        "4",
      ],
      correctAnswer: "1",
      explanation:
        "Đáp án đúng: 1. Nam giới XY chỉ có một nhiễm sắc thể X nên phần lớn gene thuộc vùng đặc hiệu của X chỉ có một bản sao.",
    },

    {
      id: "biology-b05-131",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Vì sao một allele lặn liên kết X có thể dễ biểu hiện ở nam giới XY hơn?",
      answers: [
        "Nam giới thường chỉ có một bản sao của gene đó trên nhiễm sắc thể X",
        "Nam giới không có DNA",
        "Nhiễm sắc thể Y luôn làm allele lặn thành trội",
        "Nam giới có hai nhiễm sắc thể X",
      ],
      correctAnswer:
        "Nam giới thường chỉ có một bản sao của gene đó trên nhiễm sắc thể X",
      explanation:
        "Đáp án đúng: Nam giới thường chỉ có một bản sao của gene đó trên nhiễm sắc thể X. Vì không có allele tương ứng trên X thứ hai để che lấp, allele lặn có thể được biểu hiện.",
    },

    {
      id: "biology-b05-132",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Bệnh mù màu đỏ - xanh lá thường được dùng làm ví dụ cho dạng di truyền nào?",
      answers: [
        "Lặn liên kết nhiễm sắc thể X",
        "Trội hoàn toàn trên Y",
        "Di truyền qua ty thể bắt buộc",
        "Không liên quan gene",
      ],
      correctAnswer: "Lặn liên kết nhiễm sắc thể X",
      explanation:
        "Đáp án đúng: Lặn liên kết nhiễm sắc thể X. Một số dạng mù màu đỏ - xanh lá phổ biến liên quan đến các gene nằm trên nhiễm sắc thể X.",
    },

    {
      id: "biology-b05-133",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Bệnh máu khó đông A ở người thường được dùng làm ví dụ của kiểu di truyền nào?",
      answers: [
        "Lặn liên kết X",
        "Trội liên kết Y",
        "Trội không hoàn toàn",
        "Đồng trội ABO",
      ],
      correctAnswer: "Lặn liên kết X",
      explanation:
        "Đáp án đúng: Lặn liên kết X. Hemophilia A thường liên quan đến biến thể của gene F8 trên nhiễm sắc thể X.",
    },

    {
      id: "biology-b05-134",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Người cha truyền nhiễm sắc thể X của mình cho đối tượng nào trong hệ XY điển hình?",
      answers: [
        "Các con gái",
        "Các con trai",
        "Tất cả con đều nhận cả X và Y từ cha",
        "Không truyền cho người con nào",
      ],
      correctAnswer: "Các con gái",
      explanation:
        "Đáp án đúng: Các con gái. Trong hệ XY điển hình, con gái nhận nhiễm sắc thể X từ cha, còn con trai nhận nhiễm sắc thể Y từ cha.",
    },

    {
      id: "biology-b05-135",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Trong hệ XY điển hình, người cha truyền nhiễm sắc thể Y của mình cho ai?",
      answers: [
        "Các con trai",
        "Các con gái",
        "Tất cả các con",
        "Không truyền cho con",
      ],
      correctAnswer: "Các con trai",
      explanation:
        "Đáp án đúng: Các con trai. Con trai nhận nhiễm sắc thể Y từ cha và nhiễm sắc thể X từ mẹ.",
    },

    {
      id: "biology-b05-136",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Một tính trạng do gene nằm trên vùng đặc hiệu của nhiễm sắc thể Y thường có kiểu truyền nào?",
      answers: [
        "Từ cha sang con trai",
        "Từ cha sang mọi con gái",
        "Từ mẹ sang mọi con trai",
        "Từ mẹ sang mọi con gái",
      ],
      correctAnswer: "Từ cha sang con trai",
      explanation:
        "Đáp án đúng: Từ cha sang con trai. Nhiễm sắc thể Y trong hệ XY được truyền theo dòng cha cho con trai.",
    },

    {
      id: "biology-b05-137",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Một người mẹ mang allele lặn liên kết X nhưng không biểu hiện tính trạng thường được gọi là gì?",
      answers: [
        "Người mang allele",
        "Người không có gene",
        "Người đồng hợp trội bắt buộc",
        "Người chỉ có nhiễm sắc thể Y",
      ],
      correctAnswer: "Người mang allele",
      explanation:
        "Đáp án đúng: Người mang allele. Cá thể dị hợp có thể mang allele lặn liên kết X mà không biểu hiện tính trạng nếu allele bình thường còn lại đủ tạo kiểu hình bình thường.",
    },

    {
      id: "biology-b05-138",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Nếu mẹ mang allele lặn liên kết X và cha không mang allele bệnh trên X, mỗi con trai có xác suất bao nhiêu nhận allele lặn từ mẹ?",
      answers: [
        "50%",
        "25%",
        "75%",
        "100%",
      ],
      correctAnswer: "50%",
      explanation:
        "Đáp án đúng: 50%. Mỗi con trai nhận Y từ cha và một trong hai nhiễm sắc thể X của mẹ, nên có xác suất 1/2 nhận X mang allele lặn.",
    },

    /* =====================================================
       PHẢ HỆ - DI TRUYỀN NGƯỜI
    ===================================================== */

    {
      id: "biology-b05-139",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Sơ đồ dùng để theo dõi sự xuất hiện của một tính trạng qua nhiều thế hệ trong một gia đình được gọi là gì?",
      answers: [
        "Phả hệ",
        "Lưới thức ăn",
        "Đồ thị sinh trưởng",
        "Bản đồ địa hình",
      ],
      correctAnswer: "Phả hệ",
      explanation:
        "Đáp án đúng: Phả hệ. Phả hệ giúp các nhà di truyền học nghiên cứu cách một tính trạng hoặc bệnh di truyền xuất hiện qua nhiều thế hệ.",
    },

    {
      id: "biology-b05-140",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Trong sơ đồ phả hệ chuẩn, hình vuông thường đại diện cho ai?",
      answers: [
        "Nam giới",
        "Nữ giới",
        "Mọi người mắc bệnh",
        "Mọi người đã tử vong",
      ],
      correctAnswer: "Nam giới",
      explanation:
        "Đáp án đúng: Nam giới. Trong ký hiệu phả hệ phổ biến, hình vuông biểu thị nam và hình tròn biểu thị nữ.",
    },

    {
      id: "biology-b05-141",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Trong sơ đồ phả hệ chuẩn, hình tròn thường đại diện cho ai?",
      answers: [
        "Nữ giới",
        "Nam giới",
        "Chỉ người mang allele lặn",
        "Chỉ trẻ em",
      ],
      correctAnswer: "Nữ giới",
      explanation:
        "Đáp án đúng: Nữ giới. Hình tròn là ký hiệu thường dùng để biểu thị nữ trong sơ đồ phả hệ.",
    },

    {
      id: "biology-b05-142",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Trong phả hệ, ký hiệu được tô kín thường biểu thị điều gì?",
      answers: [
        "Cá thể biểu hiện tính trạng đang nghiên cứu",
        "Cá thể chắc chắn không có gene",
        "Cá thể luôn là nam",
        "Cá thể luôn là nữ",
      ],
      correctAnswer:
        "Cá thể biểu hiện tính trạng đang nghiên cứu",
      explanation:
        "Đáp án đúng: Cá thể biểu hiện tính trạng đang nghiên cứu. Quy ước này giúp dễ dàng theo dõi sự xuất hiện của tính trạng qua các thế hệ.",
    },

    {
      id: "biology-b05-143",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Nếu hai bố mẹ đều không biểu hiện một tính trạng nhưng sinh con biểu hiện tính trạng đó, mô hình nào có thể phù hợp trong trường hợp gene trên nhiễm sắc thể thường?",
      answers: [
        "Tính trạng lặn",
        "Tính trạng trội bắt buộc",
        "Không thể liên quan di truyền",
        "Gene chắc chắn nằm trên Y",
      ],
      correctAnswer: "Tính trạng lặn",
      explanation:
        "Đáp án đúng: Tính trạng lặn. Hai bố mẹ có kiểu hình bình thường có thể đều là người mang allele lặn và sinh con đồng hợp lặn biểu hiện tính trạng.",
    },

    {
      id: "biology-b05-144",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một tính trạng trội trên nhiễm sắc thể thường thường có xu hướng nào trong phả hệ?",
      answers: [
        "Có thể xuất hiện liên tiếp qua nhiều thế hệ",
        "Chỉ xuất hiện ở nam",
        "Chỉ truyền từ mẹ",
        "Luôn bỏ qua chính xác hai thế hệ",
      ],
      correctAnswer:
        "Có thể xuất hiện liên tiếp qua nhiều thế hệ",
      explanation:
        "Đáp án đúng: Có thể xuất hiện liên tiếp qua nhiều thế hệ. Tính trạng trội thường biểu hiện khi cá thể mang ít nhất một allele gây tính trạng.",
    },

    {
      id: "biology-b05-145",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Tính trạng do gene trên nhiễm sắc thể thường có thể xuất hiện ở đối tượng nào?",
      answers: [
        "Cả nam và nữ",
        "Chỉ nam",
        "Chỉ nữ",
        "Chỉ trẻ sơ sinh",
      ],
      correctAnswer: "Cả nam và nữ",
      explanation:
        "Đáp án đúng: Cả nam và nữ. Nhiễm sắc thể thường có mặt ở cả hai giới nên các gene trên đó có thể ảnh hưởng đến cả nam và nữ.",
    },

    {
      id: "biology-b05-146",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Hai bố mẹ dị hợp Aa đối với một bệnh lặn trên nhiễm sắc thể thường có xác suất sinh một người con aa là bao nhiêu trong mỗi lần sinh?",
      answers: [
        "25%",
        "50%",
        "75%",
        "100%",
      ],
      correctAnswer: "25%",
      explanation:
        "Đáp án đúng: 25%. Phép lai Aa × Aa tạo tỷ lệ kiểu gene 1 AA : 2 Aa : 1 aa nên xác suất aa là 1/4.",
    },

    {
      id: "biology-b05-147",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Nếu hai bố mẹ đều mang allele bệnh lặn Aa nhưng đã sinh một người con khỏe mạnh, xác suất người con tiếp theo có kiểu gene aa thay đổi thế nào?",
      answers: [
        "Vẫn là 25%",
        "Giảm về 0%",
        "Tăng thành 50%",
        "Chắc chắn là 100%",
      ],
      correctAnswer: "Vẫn là 25%",
      explanation:
        "Đáp án đúng: Vẫn là 25%. Mỗi lần thụ tinh là một sự kiện xác suất mới; kết quả của lần sinh trước không làm thay đổi xác suất di truyền cơ bản của lần tiếp theo.",
    },

    {
      id: "biology-b05-148",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một tính trạng của con người thường được quyết định bởi yếu tố nào?",
      answers: [
        "Gene, môi trường hoặc sự tương tác giữa cả hai",
        "Chỉ môi trường trong mọi trường hợp",
        "Chỉ một gene duy nhất trong mọi trường hợp",
        "Chỉ tuổi của bố",
      ],
      correctAnswer:
        "Gene, môi trường hoặc sự tương tác giữa cả hai",
      explanation:
        "Đáp án đúng: Gene, môi trường hoặc sự tương tác giữa cả hai. Nhiều tính trạng của con người là kết quả phức tạp của yếu tố di truyền và điều kiện môi trường.",
    },

    {
      id: "biology-b05-149",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Chiều cao của con người là ví dụ điển hình của loại tính trạng nào?",
      answers: [
        "Tính trạng chịu ảnh hưởng của nhiều gene và môi trường",
        "Chỉ do một allele lặn duy nhất quyết định",
        "Hoàn toàn không liên quan gene",
        "Chỉ do nhóm máu quyết định",
      ],
      correctAnswer:
        "Tính trạng chịu ảnh hưởng của nhiều gene và môi trường",
      explanation:
        "Đáp án đúng: Tính trạng chịu ảnh hưởng của nhiều gene và môi trường. Chiều cao chịu tác động của nhiều biến thể di truyền đồng thời với dinh dưỡng, sức khỏe và các yếu tố môi trường khác.",
    },

    {
      id: "biology-b05-150",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Vì sao hai người có cùng kiểu gene tại một locus vẫn có thể biểu hiện tính trạng không hoàn toàn giống nhau?",
      answers: [
        "Kiểu hình còn có thể chịu ảnh hưởng của môi trường và các gene khác",
        "Kiểu gene không liên quan đến kiểu hình",
        "DNA của mọi tế bào luôn biến mất sau khi sinh",
        "Allele không được truyền qua các thế hệ",
      ],
      correctAnswer:
        "Kiểu hình còn có thể chịu ảnh hưởng của môi trường và các gene khác",
      explanation:
        "Đáp án đúng: Kiểu hình còn có thể chịu ảnh hưởng của môi trường và các gene khác. Sự biểu hiện của nhiều tính trạng là kết quả của tương tác phức tạp giữa nhiều yếu tố di truyền và môi trường.",
    },

    // biology-b05-151 → biology-b05-200 tiếp tục phía dưới.
        /* =====================================================
       ĐỘT BIẾN GENE - ĐỘT BIẾN NST - DI TRUYỀN TY THỂ
       GENOME - CÔNG NGHỆ DNA - PCR - GIẢI TRÌNH TỰ - CRISPR
       biology-b05-151 → biology-b05-200
    ===================================================== */

    {
      id: "biology-b05-151",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Đột biến gene là gì?",
      answers: [
        "Sự thay đổi trong trình tự nucleotide của gene",
        "Sự tăng nhiệt độ cơ thể",
        "Sự thay đổi số lượng tế bào",
        "Sự thay đổi màu sắc môi trường",
      ],
      correctAnswer:
        "Sự thay đổi trong trình tự nucleotide của gene",
      explanation:
        "Đáp án đúng: Sự thay đổi trong trình tự nucleotide của gene. Đột biến gene có thể làm thay đổi thông tin di truyền và đôi khi ảnh hưởng tới sản phẩm protein hoặc RNA.",
    },

    {
      id: "biology-b05-152",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Một đột biến thay một nucleotide bằng nucleotide khác được gọi là gì?",
      answers: [
        "Đột biến thay thế",
        "Đột biến mất đoạn nhiễm sắc thể",
        "Đa bội hóa",
        "Trao đổi chéo",
      ],
      correctAnswer: "Đột biến thay thế",
      explanation:
        "Đáp án đúng: Đột biến thay thế. Đây là dạng đột biến điểm trong đó một nucleotide được thay bằng nucleotide khác.",
    },

    {
      id: "biology-b05-153",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Đột biến thêm hoặc mất một số nucleotide không phải bội số của 3 trong vùng mã hóa có thể gây hiện tượng nào?",
      answers: [
        "Dịch khung đọc",
        "Không ảnh hưởng gì trong mọi trường hợp",
        "Nhân đôi toàn bộ genome",
        "Tạo thêm nhiễm sắc thể giới tính",
      ],
      correctAnswer: "Dịch khung đọc",
      explanation:
        "Đáp án đúng: Dịch khung đọc. Việc thêm hoặc mất nucleotide không theo bội số của ba có thể làm thay đổi cách các codon được đọc từ vị trí đột biến trở về sau.",
    },

    {
      id: "biology-b05-154",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Đột biến làm một codon mã hóa amino acid biến thành codon kết thúc được gọi là gì?",
      answers: [
        "Đột biến vô nghĩa",
        "Đột biến đồng nghĩa",
        "Đột biến im lặng bắt buộc",
        "Đột biến đảo đoạn nhiễm sắc thể",
      ],
      correctAnswer: "Đột biến vô nghĩa",
      explanation:
        "Đáp án đúng: Đột biến vô nghĩa. Loại đột biến này có thể làm quá trình dịch mã dừng sớm và tạo protein ngắn hơn bình thường.",
    },

    {
      id: "biology-b05-155",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Đột biến làm thay đổi codon nhưng không làm thay đổi amino acid được mã hóa thường được gọi là gì?",
      answers: [
        "Đột biến đồng nghĩa",
        "Đột biến vô nghĩa",
        "Đột biến dịch khung",
        "Đột biến mất đoạn lớn",
      ],
      correctAnswer: "Đột biến đồng nghĩa",
      explanation:
        "Đáp án đúng: Đột biến đồng nghĩa. Do mã di truyền có tính thoái hóa, nhiều codon khác nhau có thể mã hóa cùng một amino acid.",
    },

    {
      id: "biology-b05-156",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Đột biến làm một codon mã hóa amino acid này thành codon mã hóa amino acid khác được gọi là gì?",
      answers: [
        "Đột biến sai nghĩa",
        "Đột biến vô nghĩa",
        "Đột biến đồng nghĩa",
        "Đột biến mất nhiễm sắc thể",
      ],
      correctAnswer: "Đột biến sai nghĩa",
      explanation:
        "Đáp án đúng: Đột biến sai nghĩa. Loại đột biến này làm thay đổi một amino acid trong chuỗi protein và mức độ ảnh hưởng tùy vị trí cũng như tính chất của amino acid thay thế.",
    },

    {
      id: "biology-b05-157",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Đột biến có phải lúc nào cũng có hại không?",
      answers: [
        "Không",
        "Có, luôn luôn có hại",
        "Có, luôn gây chết",
        "Có, luôn gây bệnh",
      ],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Đột biến có thể có hại, trung tính hoặc đôi khi có lợi tùy loại đột biến và điều kiện môi trường.",
    },

    {
      id: "biology-b05-158",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Vai trò quan trọng của đột biến đối với tiến hóa là gì?",
      answers: [
        "Tạo nguồn biến dị di truyền mới",
        "Làm mọi cá thể giống hệt nhau",
        "Ngăn chọn lọc tự nhiên",
        "Loại bỏ hoàn toàn allele mới",
      ],
      correctAnswer:
        "Tạo nguồn biến dị di truyền mới",
      explanation:
        "Đáp án đúng: Tạo nguồn biến dị di truyền mới. Đột biến tạo ra các allele mới, cung cấp nguyên liệu cho chọn lọc tự nhiên và các quá trình tiến hóa.",
    },

    {
      id: "biology-b05-159",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Tác nhân vật lý nào có thể làm tăng nguy cơ phát sinh đột biến DNA?",
      answers: [
        "Tia cực tím hoặc bức xạ ion hóa",
        "Âm thanh bình thường",
        "Trọng lực",
        "Áp suất khí quyển bình thường",
      ],
      correctAnswer:
        "Tia cực tím hoặc bức xạ ion hóa",
      explanation:
        "Đáp án đúng: Tia cực tím hoặc bức xạ ion hóa. Một số dạng bức xạ có thể gây tổn thương DNA và làm tăng tần số đột biến nếu tổn thương không được sửa chữa chính xác.",
    },

    {
      id: "biology-b05-160",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một số hóa chất làm tăng tần số đột biến được gọi chung là gì?",
      answers: [
        "Tác nhân gây đột biến",
        "Enzyme tiêu hóa",
        "Hormone",
        "Kháng thể",
      ],
      correctAnswer: "Tác nhân gây đột biến",
      explanation:
        "Đáp án đúng: Tác nhân gây đột biến. Đây là các yếu tố vật lý, hóa học hoặc sinh học có thể làm tăng xác suất xuất hiện biến đổi trong DNA.",
    },

    /* =====================================================
       ĐỘT BIẾN NHIỄM SẮC THỂ
    ===================================================== */

    {
      id: "biology-b05-161",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Đột biến nhiễm sắc thể có thể liên quan đến điều gì?",
      answers: [
        "Thay đổi cấu trúc hoặc số lượng nhiễm sắc thể",
        "Chỉ thay đổi màu mắt",
        "Chỉ thay đổi protein mà không liên quan DNA",
        "Chỉ thay đổi lượng nước trong tế bào",
      ],
      correctAnswer:
        "Thay đổi cấu trúc hoặc số lượng nhiễm sắc thể",
      explanation:
        "Đáp án đúng: Thay đổi cấu trúc hoặc số lượng nhiễm sắc thể. Đây là nhóm biến đổi lớn hơn so với nhiều đột biến điểm ở gene.",
    },

    {
      id: "biology-b05-162",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Mất một đoạn của nhiễm sắc thể được gọi là dạng đột biến nào?",
      answers: [
        "Mất đoạn",
        "Lặp đoạn",
        "Đảo đoạn",
        "Chuyển đoạn",
      ],
      correctAnswer: "Mất đoạn",
      explanation:
        "Đáp án đúng: Mất đoạn. Một phần nhiễm sắc thể bị mất, có thể làm mất một hoặc nhiều gene.",
    },

    {
      id: "biology-b05-163",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một đoạn nhiễm sắc thể xuất hiện thêm một bản sao được gọi là gì?",
      answers: [
        "Lặp đoạn",
        "Mất đoạn",
        "Đảo đoạn",
        "Không phân li",
      ],
      correctAnswer: "Lặp đoạn",
      explanation:
        "Đáp án đúng: Lặp đoạn. Một vùng của nhiễm sắc thể được sao chép thêm, làm tăng số bản sao của các gene nằm trong vùng đó.",
    },

    {
      id: "biology-b05-164",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một đoạn nhiễm sắc thể bị đứt rồi gắn trở lại theo chiều ngược được gọi là gì?",
      answers: [
        "Đảo đoạn",
        "Mất đoạn",
        "Lặp đoạn",
        "Đa bội",
      ],
      correctAnswer: "Đảo đoạn",
      explanation:
        "Đáp án đúng: Đảo đoạn. Trình tự gene trong đoạn bị đảo ngược so với cấu trúc ban đầu.",
    },

    {
      id: "biology-b05-165",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Sự trao đổi đoạn giữa các nhiễm sắc thể không tương đồng được gọi là gì?",
      answers: [
        "Chuyển đoạn",
        "Nguyên phân",
        "Phiên mã",
        "Dịch mã",
      ],
      correctAnswer: "Chuyển đoạn",
      explanation:
        "Đáp án đúng: Chuyển đoạn. Một đoạn nhiễm sắc thể có thể chuyển sang nhiễm sắc thể khác, đôi khi làm thay đổi vị trí hoặc hoạt động của gene.",
    },

    {
      id: "biology-b05-166",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Hiện tượng các nhiễm sắc thể không phân li đúng trong giảm phân được gọi là gì?",
      answers: [
        "Không phân li",
        "Trao đổi chéo",
        "Nhân đôi bán bảo tồn",
        "Phiên mã",
      ],
      correctAnswer: "Không phân li",
      explanation:
        "Đáp án đúng: Không phân li. Khi nhiễm sắc thể tương đồng hoặc chromatid chị em không tách đúng, giao tử có thể nhận thừa hoặc thiếu nhiễm sắc thể.",
    },

    {
      id: "biology-b05-167",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Tình trạng tế bào có thừa hoặc thiếu một hay một số nhiễm sắc thể riêng lẻ được gọi chung là gì?",
      answers: [
        "Lệch bội",
        "Đa bội",
        "Đồng hợp",
        "Dị hợp",
      ],
      correctAnswer: "Lệch bội",
      explanation:
        "Đáp án đúng: Lệch bội. Ví dụ thể ba có thêm một nhiễm sắc thể còn thể một thiếu một nhiễm sắc thể so với bộ bình thường.",
    },

    {
      id: "biology-b05-168",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Thể ba nhiễm có nghĩa là gì?",
      answers: [
        "Có ba bản sao của một nhiễm sắc thể thay vì hai",
        "Có ba bộ nhiễm sắc thể hoàn chỉnh",
        "Chỉ có ba gene",
        "Có ba tế bào",
      ],
      correctAnswer:
        "Có ba bản sao của một nhiễm sắc thể thay vì hai",
      explanation:
        "Đáp án đúng: Có ba bản sao của một nhiễm sắc thể thay vì hai. Đây là một dạng lệch bội.",
    },

    {
      id: "biology-b05-169",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Hội chứng Down thường liên quan đến việc có thêm một bản sao của nhiễm sắc thể nào?",
      answers: [
        "Nhiễm sắc thể 21",
        "Nhiễm sắc thể 1",
        "Nhiễm sắc thể X trong mọi trường hợp",
        "Nhiễm sắc thể Y trong mọi trường hợp",
      ],
      correctAnswer: "Nhiễm sắc thể 21",
      explanation:
        "Đáp án đúng: Nhiễm sắc thể 21. Phần lớn trường hợp hội chứng Down liên quan đến thể ba nhiễm sắc thể 21.",
    },

    {
      id: "biology-b05-170",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Nguyên nhân phổ biến dẫn tới thể ba nhiễm sắc thể 21 là gì?",
      answers: [
        "Không phân li nhiễm sắc thể trong quá trình tạo giao tử",
        "Protein bị tiêu hóa",
        "Quang hợp giảm",
        "Thiếu glucose trong máu",
      ],
      correctAnswer:
        "Không phân li nhiễm sắc thể trong quá trình tạo giao tử",
      explanation:
        "Đáp án đúng: Không phân li nhiễm sắc thể trong quá trình tạo giao tử. Giao tử bất thường có thể mang hai bản sao nhiễm sắc thể 21 và sau thụ tinh tạo hợp tử có ba bản sao.",
    },

    /* =====================================================
       ĐA BỘI
    ===================================================== */

    {
      id: "biology-b05-171",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Đa bội là hiện tượng nào?",
      answers: [
        "Có nhiều hơn hai bộ nhiễm sắc thể hoàn chỉnh",
        "Chỉ có thêm một gene",
        "Thiếu một nucleotide",
        "Có một nhiễm sắc thể duy nhất",
      ],
      correctAnswer:
        "Có nhiều hơn hai bộ nhiễm sắc thể hoàn chỉnh",
      explanation:
        "Đáp án đúng: Có nhiều hơn hai bộ nhiễm sắc thể hoàn chỉnh. Ví dụ thể tam bội có ba bộ nhiễm sắc thể và thể tứ bội có bốn bộ.",
    },

    {
      id: "biology-b05-172",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Đa bội thường gặp phổ biến hơn ở nhóm sinh vật nào?",
      answers: [
        "Thực vật",
        "Động vật có vú",
        "Chim",
        "Con người",
      ],
      correctAnswer: "Thực vật",
      explanation:
        "Đáp án đúng: Thực vật. Đa bội tương đối phổ biến trong tiến hóa và chọn giống thực vật.",
    },

    {
      id: "biology-b05-173",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Một lợi ích tiềm năng của đa bội ở thực vật là gì?",
      answers: [
        "Có thể tạo kích thước tế bào và cơ quan lớn hơn",
        "Luôn làm thực vật chết ngay",
        "Loại bỏ toàn bộ DNA",
        "Ngăn mọi hình thức sinh sản",
      ],
      correctAnswer:
        "Có thể tạo kích thước tế bào và cơ quan lớn hơn",
      explanation:
        "Đáp án đúng: Có thể tạo kích thước tế bào và cơ quan lớn hơn. Một số cây đa bội có kích thước tế bào, lá, hoa hoặc quả lớn hơn dạng lưỡng bội.",
    },

    /* =====================================================
       DI TRUYỀN TY THỂ - GENOME
    ===================================================== */

    {
      id: "biology-b05-174",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Ty thể có chứa DNA riêng hay không?",
      answers: [
        "Có",
        "Không",
        "Chỉ có ở vi khuẩn",
        "Chỉ có ở thực vật",
      ],
      correctAnswer: "Có",
      explanation:
        "Đáp án đúng: Có. Ty thể có genome riêng, mặc dù phần lớn protein của ty thể vẫn được mã hóa bởi DNA trong nhân.",
    },

    {
      id: "biology-b05-175",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Ở người, DNA ty thể thường được truyền chủ yếu từ ai?",
      answers: [
        "Mẹ",
        "Cha",
        "Cả bố và mẹ với tỷ lệ luôn bằng nhau",
        "Không được di truyền",
      ],
      correctAnswer: "Mẹ",
      explanation:
        "Đáp án đúng: Mẹ. Phần lớn ty thể của hợp tử có nguồn gốc từ tế bào trứng nên DNA ty thể thường được di truyền theo dòng mẹ.",
    },

    {
      id: "biology-b05-176",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Genome là gì?",
      answers: [
        "Toàn bộ vật chất di truyền của một sinh vật hoặc tế bào",
        "Chỉ một gene duy nhất",
        "Chỉ một protein",
        "Chỉ một nhiễm sắc thể",
      ],
      correctAnswer:
        "Toàn bộ vật chất di truyền của một sinh vật hoặc tế bào",
      explanation:
        "Đáp án đúng: Toàn bộ vật chất di truyền của một sinh vật hoặc tế bào. Genome bao gồm các gene cùng nhiều vùng DNA không mã hóa protein.",
    },

    {
      id: "biology-b05-177",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Dự án Genome Người có mục tiêu lớn nào?",
      answers: [
        "Xác định trình tự DNA và lập bản đồ gene của người",
        "Tạo ra loài người mới",
        "Loại bỏ mọi đột biến",
        "Làm con người không cần sinh sản",
      ],
      correctAnswer:
        "Xác định trình tự DNA và lập bản đồ gene của người",
      explanation:
        "Đáp án đúng: Xác định trình tự DNA và lập bản đồ gene của người. Dự án Genome Người tạo ra nguồn dữ liệu nền tảng lớn cho nghiên cứu di truyền và y sinh.",
    },

    /* =====================================================
       CÔNG NGHỆ DNA - PCR
    ===================================================== */

    {
      id: "biology-b05-178",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "PCR là kỹ thuật dùng chủ yếu để làm gì?",
      answers: [
        "Khuếch đại một vùng DNA",
        "Tạo protein trực tiếp từ lipid",
        "Đo huyết áp",
        "Quan sát hành tinh",
      ],
      correctAnswer: "Khuếch đại một vùng DNA",
      explanation:
        "Đáp án đúng: Khuếch đại một vùng DNA. PCR có thể tạo ra số lượng rất lớn bản sao của một đoạn DNA mục tiêu từ lượng DNA ban đầu nhỏ.",
    },

    {
      id: "biology-b05-179",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "PCR là viết tắt của cụm từ nào?",
      answers: [
        "Polymerase Chain Reaction",
        "Protein Cell Reaction",
        "Primary Chromosome Replication",
        "Peptide Chain Regulation",
      ],
      correctAnswer: "Polymerase Chain Reaction",
      explanation:
        "Đáp án đúng: Polymerase Chain Reaction. Tiếng Việt thường gọi là phản ứng chuỗi polymerase.",
    },

    {
      id: "biology-b05-180",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Enzyme quan trọng nhất dùng để tổng hợp DNA mới trong PCR là gì?",
      answers: [
        "DNA polymerase chịu nhiệt",
        "Pepsin",
        "Amylase",
        "Lipase",
      ],
      correctAnswer: "DNA polymerase chịu nhiệt",
      explanation:
        "Đáp án đúng: DNA polymerase chịu nhiệt. PCR cần enzyme có thể hoạt động qua nhiều chu kỳ nhiệt độ cao, điển hình là Taq polymerase.",
    },

    {
      id: "biology-b05-181",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Primer trong PCR có vai trò gì?",
      answers: [
        "Xác định vùng DNA cần khuếch đại và cung cấp điểm bắt đầu cho polymerase",
        "Phá hủy toàn bộ DNA",
        "Tạo amino acid",
        "Thay thế hoàn toàn enzyme",
      ],
      correctAnswer:
        "Xác định vùng DNA cần khuếch đại và cung cấp điểm bắt đầu cho polymerase",
      explanation:
        "Đáp án đúng: Xác định vùng DNA cần khuếch đại và cung cấp điểm bắt đầu cho polymerase. Hai primer thường được thiết kế bổ sung với các trình tự ở hai đầu vùng DNA mục tiêu.",
    },

    {
      id: "biology-b05-182",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Ba bước cơ bản lặp lại trong một chu kỳ PCR thường là gì?",
      answers: [
        "Biến tính → bắt cặp primer → kéo dài",
        "Phiên mã → dịch mã → nguyên phân",
        "Thụ tinh → giảm phân → nguyên phân",
        "Hô hấp → quang hợp → tiêu hóa",
      ],
      correctAnswer:
        "Biến tính → bắt cặp primer → kéo dài",
      explanation:
        "Đáp án đúng: Biến tính → bắt cặp primer → kéo dài. Chu kỳ nhiệt này được lặp lại nhiều lần để tăng nhanh số bản sao của đoạn DNA mục tiêu.",
    },

    /* =====================================================
       GIẢI TRÌNH TỰ DNA
    ===================================================== */

    {
      id: "biology-b05-183",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Giải trình tự DNA nhằm xác định điều gì?",
      answers: [
        "Thứ tự các nucleotide trong DNA",
        "Khối lượng cơ thể",
        "Nhịp tim",
        "Nhiệt độ môi trường",
      ],
      correctAnswer:
        "Thứ tự các nucleotide trong DNA",
      explanation:
        "Đáp án đúng: Thứ tự các nucleotide trong DNA. Kết quả giải trình tự cho biết cách các base A, T, G và C được sắp xếp trong mẫu DNA.",
    },

    {
      id: "biology-b05-184",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Thông tin từ giải trình tự DNA có thể được sử dụng trong lĩnh vực nào?",
      answers: [
        "Nghiên cứu bệnh di truyền và sinh học tiến hóa",
        "Chỉ đo chiều cao",
        "Chỉ đo nhiệt độ",
        "Chỉ đo áp suất",
      ],
      correctAnswer:
        "Nghiên cứu bệnh di truyền và sinh học tiến hóa",
      explanation:
        "Đáp án đúng: Nghiên cứu bệnh di truyền và sinh học tiến hóa. Trình tự DNA có thể giúp xác định biến thể, so sánh các cá thể và nghiên cứu quan hệ tiến hóa.",
    },

    /* =====================================================
       DNA TÁI TỔ HỢP
    ===================================================== */

    {
      id: "biology-b05-185",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "DNA tái tổ hợp là DNA có đặc điểm nào?",
      answers: [
        "Được tạo bằng cách kết hợp các đoạn DNA từ những nguồn khác nhau",
        "Không chứa nucleotide",
        "Chỉ tồn tại tự nhiên trong người",
        "Luôn là RNA",
      ],
      correctAnswer:
        "Được tạo bằng cách kết hợp các đoạn DNA từ những nguồn khác nhau",
      explanation:
        "Đáp án đúng: Được tạo bằng cách kết hợp các đoạn DNA từ những nguồn khác nhau. Công nghệ DNA tái tổ hợp là nền tảng của nhiều ứng dụng công nghệ sinh học.",
    },

    {
      id: "biology-b05-186",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Plasmid vi khuẩn thường được sử dụng trong công nghệ gene với vai trò gì?",
      answers: [
        "Vector mang DNA",
        "Hormone",
        "Protein cấu trúc",
        "Tế bào miễn dịch",
      ],
      correctAnswer: "Vector mang DNA",
      explanation:
        "Đáp án đúng: Vector mang DNA. Plasmid có thể được thiết kế để mang gene mục tiêu vào tế bào vi khuẩn hoặc các hệ thống khác.",
    },

    {
      id: "biology-b05-187",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Enzyme cắt giới hạn có chức năng gì trong công nghệ DNA?",
      answers: [
        "Cắt DNA tại các trình tự đặc hiệu",
        "Tổng hợp protein",
        "Tạo ATP",
        "Tiêu hóa tinh bột",
      ],
      correctAnswer:
        "Cắt DNA tại các trình tự đặc hiệu",
      explanation:
        "Đáp án đúng: Cắt DNA tại các trình tự đặc hiệu. Restriction enzyme nhận biết các trình tự DNA nhất định và cắt tại hoặc gần các vị trí đó.",
    },

    {
      id: "biology-b05-188",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "DNA ligase có vai trò gì?",
      answers: [
        "Nối các đoạn DNA",
        "Cắt protein",
        "Tạo glucose",
        "Phân giải RNA thành amino acid",
      ],
      correctAnswer: "Nối các đoạn DNA",
      explanation:
        "Đáp án đúng: Nối các đoạn DNA. DNA ligase xúc tác hình thành liên kết phosphodiester giúp nối các đoạn DNA lại với nhau.",
    },

    {
      id: "biology-b05-189",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Insulin người hiện nay có thể được sản xuất bằng công nghệ nào?",
      answers: [
        "Công nghệ DNA tái tổ hợp",
        "Quang hợp nhân tạo đơn giản",
        "Tách trực tiếp từ thực vật bắt buộc",
        "Không thể sản xuất bằng sinh học",
      ],
      correctAnswer:
        "Công nghệ DNA tái tổ hợp",
      explanation:
        "Đáp án đúng: Công nghệ DNA tái tổ hợp. Gene liên quan đến insulin người có thể được biểu hiện trong các hệ thống sinh học thích hợp để sản xuất insulin dùng trong y học.",
    },

    /* =====================================================
       CRISPR
    ===================================================== */

    {
      id: "biology-b05-190",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "CRISPR-Cas9 được biết đến rộng rãi với vai trò nào?",
      answers: [
        "Công cụ chỉnh sửa gene",
        "Hormone điều hòa đường huyết",
        "Enzyme tiêu hóa",
        "Một loại tế bào máu",
      ],
      correctAnswer: "Công cụ chỉnh sửa gene",
      explanation:
        "Đáp án đúng: Công cụ chỉnh sửa gene. Hệ CRISPR-Cas có thể được thiết kế để nhận biết và cắt DNA tại những vị trí mục tiêu.",
    },

    {
      id: "biology-b05-191",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Trong hệ CRISPR-Cas9, RNA dẫn đường có chức năng chính nào?",
      answers: [
        "Hướng Cas9 tới trình tự DNA mục tiêu",
        "Tạo ATP",
        "Vận chuyển oxy",
        "Tạo thành màng tế bào",
      ],
      correctAnswer:
        "Hướng Cas9 tới trình tự DNA mục tiêu",
      explanation:
        "Đáp án đúng: Hướng Cas9 tới trình tự DNA mục tiêu. Trình tự của RNA dẫn đường được thiết kế bổ sung với vùng DNA cần nhận biết.",
    },

    {
      id: "biology-b05-192",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Cas9 trong hệ CRISPR-Cas9 hoạt động chủ yếu như loại enzyme nào?",
      answers: [
        "Enzyme cắt DNA",
        "Enzyme tiêu hóa protein",
        "Enzyme tạo glucose",
        "Enzyme tạo lipid",
      ],
      correctAnswer: "Enzyme cắt DNA",
      explanation:
        "Đáp án đúng: Enzyme cắt DNA. Cas9 có thể tạo đứt gãy DNA tại vị trí được RNA dẫn đường xác định.",
    },

    {
      id: "biology-b05-193",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Sau khi CRISPR-Cas9 cắt DNA, tế bào thường sử dụng hệ thống nào để xử lý vị trí đứt gãy?",
      answers: [
        "Các cơ chế sửa chữa DNA của tế bào",
        "Hệ tiêu hóa",
        "Hệ tuần hoàn",
        "Quang hợp",
      ],
      correctAnswer:
        "Các cơ chế sửa chữa DNA của tế bào",
      explanation:
        "Đáp án đúng: Các cơ chế sửa chữa DNA của tế bào. Nhà nghiên cứu có thể tận dụng các con đường sửa chữa này để bất hoạt, thay đổi hoặc chèn trình tự tại vị trí mục tiêu.",
    },

    {
      id: "biology-b05-194",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Một ứng dụng tiềm năng của chỉnh sửa gene là gì?",
      answers: [
        "Nghiên cứu chức năng gene và phát triển một số liệu pháp",
        "Làm mọi sinh vật giống hệt nhau",
        "Loại bỏ hoàn toàn tiến hóa",
        "Thay thế mọi loại thuốc ngay lập tức",
      ],
      correctAnswer:
        "Nghiên cứu chức năng gene và phát triển một số liệu pháp",
      explanation:
        "Đáp án đúng: Nghiên cứu chức năng gene và phát triển một số liệu pháp. Chỉnh sửa gene là công cụ mạnh nhưng cần đánh giá nghiêm ngặt về độ chính xác, an toàn và đạo đức.",
    },

    /* =====================================================
       XÉT NGHIỆM DNA - PHÁP Y
    ===================================================== */

    {
      id: "biology-b05-195",
      category: "biology",
      topic: "genetics",
      difficulty: "easy",
      question:
        "Phân tích DNA có thể được sử dụng trong lĩnh vực pháp y để làm gì?",
      answers: [
        "So sánh mẫu sinh học và hỗ trợ nhận dạng",
        "Đo nhiệt độ cơ thể",
        "Đo độ cao địa hình",
        "Tính vận tốc ánh sáng",
      ],
      correctAnswer:
        "So sánh mẫu sinh học và hỗ trợ nhận dạng",
      explanation:
        "Đáp án đúng: So sánh mẫu sinh học và hỗ trợ nhận dạng. Một số vùng DNA có mức biến đổi cao giữa các cá thể nên có thể dùng để so sánh mẫu trong điều tra pháp y.",
    },

    {
      id: "biology-b05-196",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Xét nghiệm quan hệ huyết thống bằng DNA dựa trên nguyên tắc cơ bản nào?",
      answers: [
        "Con nhận vật chất di truyền từ bố và mẹ",
        "Con chỉ nhận DNA từ mẹ",
        "Con không nhận DNA từ bố mẹ",
        "Mọi người có DNA hoàn toàn giống nhau",
      ],
      correctAnswer:
        "Con nhận vật chất di truyền từ bố và mẹ",
      explanation:
        "Đáp án đúng: Con nhận vật chất di truyền từ bố và mẹ. Việc so sánh nhiều marker di truyền có thể đánh giá mức độ phù hợp với một quan hệ sinh học.",
    },

    /* =====================================================
       DI TRUYỀN HỌC HIỆN ĐẠI
    ===================================================== */

    {
      id: "biology-b05-197",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Biểu sinh học nghiên cứu chủ yếu điều gì?",
      answers: [
        "Những thay đổi trong hoạt động gene không nhất thiết làm thay đổi trình tự DNA",
        "Chỉ sự thay đổi số lượng nhiễm sắc thể",
        "Chỉ cấu tạo lipid",
        "Chỉ phản ứng quang hợp",
      ],
      correctAnswer:
        "Những thay đổi trong hoạt động gene không nhất thiết làm thay đổi trình tự DNA",
      explanation:
        "Đáp án đúng: Những thay đổi trong hoạt động gene không nhất thiết làm thay đổi trình tự DNA. Các cơ chế biểu sinh có thể ảnh hưởng tới mức độ gene được bật hoặc tắt.",
    },

    {
      id: "biology-b05-198",
      category: "biology",
      topic: "genetics",
      difficulty: "medium",
      question:
        "Methyl hóa DNA có thể ảnh hưởng tới điều gì?",
      answers: [
        "Mức độ biểu hiện của gene",
        "Chỉ số lượng amino acid trong thức ăn",
        "Chỉ nhiệt độ cơ thể",
        "Chỉ nhịp tim",
      ],
      correctAnswer: "Mức độ biểu hiện của gene",
      explanation:
        "Đáp án đúng: Mức độ biểu hiện của gene. Methyl hóa DNA là một trong những cơ chế biểu sinh có thể góp phần điều hòa hoạt động của gene.",
    },

    {
      id: "biology-b05-199",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Vì sao hiểu biết về di truyền học có ý nghĩa lớn trong y học?",
      answers: [
        "Giúp nghiên cứu nguyên nhân di truyền của bệnh và phát triển phương pháp chẩn đoán, điều trị",
        "Giúp loại bỏ mọi bệnh ngay lập tức",
        "Làm con người không cần bác sĩ",
        "Chỉ dùng để xác định màu mắt",
      ],
      correctAnswer:
        "Giúp nghiên cứu nguyên nhân di truyền của bệnh và phát triển phương pháp chẩn đoán, điều trị",
      explanation:
        "Đáp án đúng: Giúp nghiên cứu nguyên nhân di truyền của bệnh và phát triển phương pháp chẩn đoán, điều trị. Di truyền học hiện đại đóng vai trò lớn trong y học chính xác, chẩn đoán phân tử và nghiên cứu thuốc.",
    },

    {
      id: "biology-b05-200",
      category: "biology",
      topic: "genetics",
      difficulty: "hard",
      question:
        "Nhận định nào mô tả đầy đủ nhất vai trò của di truyền học?",
      answers: [
        "Nghiên cứu cách thông tin di truyền được lưu giữ, truyền lại, biến đổi và biểu hiện",
        "Chỉ nghiên cứu màu sắc của sinh vật",
        "Chỉ nghiên cứu tế bào máu",
        "Chỉ nghiên cứu môi trường không liên quan gene",
      ],
      correctAnswer:
        "Nghiên cứu cách thông tin di truyền được lưu giữ, truyền lại, biến đổi và biểu hiện",
      explanation:
        "Đáp án đúng: Nghiên cứu cách thông tin di truyền được lưu giữ, truyền lại, biến đổi và biểu hiện. Di truyền học kết nối kiến thức từ DNA, gene, nhiễm sắc thể và phân bào tới biến dị, tiến hóa, y học và công nghệ sinh học.",
    },
  ];
}
  
export function generateBiologyBlock6Questions(): QuizQuestion[] {
  return [
    /* =====================================================
       BLOCK 6 - TIẾN HÓA & ĐA DẠNG SINH HỌC
       PHẦN 1: CƠ SỞ TIẾN HÓA - DARWIN - CHỌN LỌC TỰ NHIÊN
       biology-b06-001 → biology-b06-050
    ===================================================== */

    {
      id: "biology-b06-001",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Tiến hóa sinh học được hiểu là gì?",
      answers: [
        "Sự thay đổi các đặc điểm di truyền của quần thể qua nhiều thế hệ",
        "Sự lớn lên của một cá thể",
        "Sự thay đổi nhiệt độ cơ thể",
        "Sự di chuyển của một sinh vật",
      ],
      correctAnswer:
        "Sự thay đổi các đặc điểm di truyền của quần thể qua nhiều thế hệ",
      explanation:
        "Đáp án đúng: Sự thay đổi các đặc điểm di truyền của quần thể qua nhiều thế hệ. Tiến hóa xảy ra ở cấp độ quần thể và có thể dẫn tới sự thích nghi, phân hóa quần thể và hình thành loài mới.",
    },

    {
      id: "biology-b06-002",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Nhà tự nhiên học nào nổi tiếng với học thuyết tiến hóa bằng chọn lọc tự nhiên?",
      answers: [
        "Charles Darwin",
        "Gregor Mendel",
        "Louis Pasteur",
        "Robert Hooke",
      ],
      correctAnswer: "Charles Darwin",
      explanation:
        "Đáp án đúng: Charles Darwin. Ông đã xây dựng một trong những nền tảng quan trọng nhất của sinh học tiến hóa khi giải thích sự thích nghi và biến đổi của sinh vật thông qua chọn lọc tự nhiên.",
    },

    {
      id: "biology-b06-003",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Tác phẩm nổi tiếng được Charles Darwin xuất bản năm 1859 là gì?",
      answers: [
        "Nguồn gốc các loài",
        "Nguyên lý di truyền",
        "Cấu trúc DNA",
        "Lý thuyết tế bào",
      ],
      correctAnswer: "Nguồn gốc các loài",
      explanation:
        "Đáp án đúng: Nguồn gốc các loài. Tác phẩm năm 1859 của Charles Darwin trình bày hệ thống lập luận về sự tiến hóa và vai trò của chọn lọc tự nhiên.",
    },

    {
      id: "biology-b06-004",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Theo Darwin, trong tự nhiên các cá thể thuộc cùng một loài có hoàn toàn giống nhau không?",
      answers: [
        "Không, giữa các cá thể tồn tại biến dị",
        "Có, chúng luôn giống hệt nhau",
        "Chỉ con đực có biến dị",
        "Chỉ con cái có biến dị",
      ],
      correctAnswer:
        "Không, giữa các cá thể tồn tại biến dị",
      explanation:
        "Đáp án đúng: Không, giữa các cá thể tồn tại biến dị. Sự khác biệt giữa các cá thể là một điều kiện quan trọng để chọn lọc tự nhiên có thể tác động.",
    },

    {
      id: "biology-b06-005",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Chọn lọc tự nhiên tác động trực tiếp lên đặc điểm nào của cá thể?",
      answers: [
        "Kiểu hình",
        "Tên khoa học",
        "Số thứ tự của cá thể",
        "Tên của quần thể",
      ],
      correctAnswer: "Kiểu hình",
      explanation:
        "Đáp án đúng: Kiểu hình. Môi trường tác động đến những đặc điểm được biểu hiện của cá thể; qua sự khác biệt về sống sót và sinh sản, tần số allele trong quần thể có thể thay đổi.",
    },

    {
      id: "biology-b06-006",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Để một đặc điểm có thể đáp ứng với chọn lọc tự nhiên qua các thế hệ, điều kiện quan trọng là gì?",
      answers: [
        "Đặc điểm phải có thành phần có thể di truyền",
        "Đặc điểm phải xuất hiện do luyện tập",
        "Đặc điểm phải luôn có lợi tuyệt đối",
        "Đặc điểm phải giống nhau ở mọi cá thể",
      ],
      correctAnswer:
        "Đặc điểm phải có thành phần có thể di truyền",
      explanation:
        "Đáp án đúng: Đặc điểm phải có thành phần có thể di truyền. Nếu sự khác biệt có cơ sở di truyền, những cá thể sinh sản thành công hơn có thể truyền các biến thể liên quan cho thế hệ sau.",
    },

    {
      id: "biology-b06-007",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Trong sinh học tiến hóa, 'fitness' thường liên quan nhất đến điều gì?",
      answers: [
        "Khả năng đóng góp gene cho thế hệ sau",
        "Sức mạnh cơ bắp tuyệt đối",
        "Kích thước cơ thể lớn nhất",
        "Tuổi thọ dài nhất trong mọi trường hợp",
      ],
      correctAnswer:
        "Khả năng đóng góp gene cho thế hệ sau",
      explanation:
        "Đáp án đúng: Khả năng đóng góp gene cho thế hệ sau. Fitness tiến hóa phản ánh thành công sinh sản tương đối chứ không đơn thuần là sức mạnh hoặc tuổi thọ.",
    },

    {
      id: "biology-b06-008",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Chọn lọc tự nhiên có tạo ra biến dị di truyền mới một cách có chủ đích không?",
      answers: [
        "Không",
        "Có, luôn tạo đúng biến dị sinh vật cần",
        "Có, môi trường trực tiếp thiết kế gene",
        "Có, mọi biến dị đều do chọn lọc tạo ra",
      ],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Đột biến và các quá trình di truyền tạo ra biến dị; chọn lọc tự nhiên làm thay đổi mức độ phổ biến của các biến thể dựa trên ảnh hưởng của chúng tới khả năng sống sót và sinh sản.",
    },

    {
      id: "biology-b06-009",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Nguồn cơ bản tạo ra allele mới trong quần thể là gì?",
      answers: [
        "Đột biến",
        "Chọn lọc tự nhiên",
        "Hô hấp",
        "Tiêu hóa",
      ],
      correctAnswer: "Đột biến",
      explanation:
        "Đáp án đúng: Đột biến. Những thay đổi trong DNA có thể tạo ra allele mới, cung cấp nguồn nguyên liệu di truyền cho tiến hóa.",
    },

    {
      id: "biology-b06-010",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sinh sản hữu tính góp phần tạo biến dị tổ hợp thông qua quá trình nào?",
      answers: [
        "Giảm phân và thụ tinh",
        "Chỉ hô hấp",
        "Chỉ tiêu hóa",
        "Chỉ nguyên phân",
      ],
      correctAnswer:
        "Giảm phân và thụ tinh",
      explanation:
        "Đáp án đúng: Giảm phân và thụ tinh. Sự phân li độc lập, tái tổ hợp và kết hợp ngẫu nhiên của giao tử tạo nên nhiều tổ hợp allele khác nhau.",
    },

    /* =====================================================
       CHỌN LỌC TỰ NHIÊN
    ===================================================== */

    {
      id: "biology-b06-011",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Nếu một đặc điểm di truyền giúp cá thể sinh sản thành công hơn trong một môi trường nhất định, điều gì có thể xảy ra qua nhiều thế hệ?",
      answers: [
        "Đặc điểm đó có xu hướng trở nên phổ biến hơn",
        "Đặc điểm đó chắc chắn biến mất",
        "Mọi cá thể lập tức có đặc điểm đó",
        "DNA của quần thể ngừng biến đổi",
      ],
      correctAnswer:
        "Đặc điểm đó có xu hướng trở nên phổ biến hơn",
      explanation:
        "Đáp án đúng: Đặc điểm đó có xu hướng trở nên phổ biến hơn. Cá thể mang biến thể có lợi có thể để lại nhiều hậu duệ hơn, khiến các allele liên quan tăng tần số.",
    },

    {
      id: "biology-b06-012",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Chọn lọc tự nhiên xảy ra ở đâu?",
      answers: [
        "Trong các quần thể sinh vật",
        "Chỉ trong phòng thí nghiệm",
        "Chỉ ở động vật",
        "Chỉ ở thực vật",
      ],
      correctAnswer:
        "Trong các quần thể sinh vật",
      explanation:
        "Đáp án đúng: Trong các quần thể sinh vật. Chọn lọc tự nhiên có thể xảy ra ở nhiều nhóm sinh vật, từ vi sinh vật đến thực vật và động vật.",
    },

    {
      id: "biology-b06-013",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Môi trường thay đổi có thể ảnh hưởng thế nào đến giá trị thích nghi của một đặc điểm?",
      answers: [
        "Một đặc điểm từng có lợi có thể trở nên bất lợi hoặc ngược lại",
        "Không bao giờ ảnh hưởng",
        "Mọi đặc điểm đều luôn có lợi",
        "Mọi đặc điểm đều lập tức biến mất",
      ],
      correctAnswer:
        "Một đặc điểm từng có lợi có thể trở nên bất lợi hoặc ngược lại",
      explanation:
        "Đáp án đúng: Một đặc điểm từng có lợi có thể trở nên bất lợi hoặc ngược lại. Giá trị thích nghi phụ thuộc vào điều kiện môi trường và bối cảnh sinh thái.",
    },

    {
      id: "biology-b06-014",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Chọn lọc định hướng thường làm thay đổi quần thể theo cách nào?",
      answers: [
        "Ưu thế một phía của phân bố kiểu hình",
        "Luôn loại bỏ mọi biến dị",
        "Chỉ giữ chính xác kiểu hình trung gian",
        "Không làm thay đổi tần số allele",
      ],
      correctAnswer:
        "Ưu thế một phía của phân bố kiểu hình",
      explanation:
        "Đáp án đúng: Ưu thế một phía của phân bố kiểu hình. Chọn lọc định hướng ưu tiên các cá thể ở một phía của phổ biến dị, khiến giá trị trung bình có thể dịch chuyển.",
    },

    {
      id: "biology-b06-015",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Chọn lọc ổn định thường ưu tiên nhóm cá thể nào?",
      answers: [
        "Cá thể có kiểu hình trung gian",
        "Chỉ cá thể có kiểu hình cực đại",
        "Chỉ cá thể có kiểu hình cực tiểu",
        "Mọi cá thể đều bị loại",
      ],
      correctAnswer:
        "Cá thể có kiểu hình trung gian",
      explanation:
        "Đáp án đúng: Cá thể có kiểu hình trung gian. Chọn lọc ổn định thường chống lại các kiểu hình cực đoan và duy trì giá trị trung bình tương đối ổn định.",
    },

    {
      id: "biology-b06-016",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Chọn lọc phân hóa có xu hướng ưu tiên kiểu hình nào?",
      answers: [
        "Các kiểu hình ở hai phía cực đoan hơn kiểu hình trung gian",
        "Chỉ kiểu hình trung gian",
        "Mọi kiểu hình hoàn toàn như nhau",
        "Chỉ cá thể không sinh sản",
      ],
      correctAnswer:
        "Các kiểu hình ở hai phía cực đoan hơn kiểu hình trung gian",
      explanation:
        "Đáp án đúng: Các kiểu hình ở hai phía cực đoan hơn kiểu hình trung gian. Trong một số điều kiện, kiểu hình trung gian có fitness thấp hơn hai dạng ở hai phía.",
    },

    {
      id: "biology-b06-017",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Kháng thuốc kháng sinh ở vi khuẩn là ví dụ rõ ràng về quá trình nào?",
      answers: [
        "Tiến hóa bằng chọn lọc tự nhiên",
        "Quang hợp",
        "Nguyên phân của người",
        "Tiêu hóa ngoại bào",
      ],
      correctAnswer:
        "Tiến hóa bằng chọn lọc tự nhiên",
      explanation:
        "Đáp án đúng: Tiến hóa bằng chọn lọc tự nhiên. Khi kháng sinh tạo áp lực chọn lọc, những vi khuẩn có biến thể giúp kháng thuốc có thể sống sót và sinh sản tốt hơn.",
    },

    {
      id: "biology-b06-018",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Kháng sinh có chủ động làm vi khuẩn tạo đúng đột biến kháng thuốc mà chúng cần không?",
      answers: [
        "Không",
        "Có, luôn luôn",
        "Có, nhưng chỉ ở virus",
        "Có, vì kháng sinh thiết kế DNA mới",
      ],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Các biến thể kháng thuốc có thể đã tồn tại hoặc phát sinh do quá trình biến đổi di truyền; kháng sinh tạo áp lực chọn lọc làm các biến thể kháng thuốc tăng tỷ lệ.",
    },

    {
      id: "biology-b06-019",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Việc sử dụng kháng sinh không hợp lý có thể góp phần vào vấn đề nào?",
      answers: [
        "Gia tăng chọn lọc vi khuẩn kháng thuốc",
        "Loại bỏ hoàn toàn mọi đột biến",
        "Ngăn vi khuẩn tiến hóa vĩnh viễn",
        "Biến mọi vi khuẩn thành virus",
      ],
      correctAnswer:
        "Gia tăng chọn lọc vi khuẩn kháng thuốc",
      explanation:
        "Đáp án đúng: Gia tăng chọn lọc vi khuẩn kháng thuốc. Việc sử dụng kháng sinh không phù hợp tạo áp lực chọn lọc, giúp những dòng kháng thuốc có lợi thế tương đối.",
    },

    {
      id: "biology-b06-020",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sự kháng thuốc trừ sâu ở quần thể côn trùng có thể hình thành theo cơ chế tương tự hiện tượng nào?",
      answers: [
        "Kháng kháng sinh ở vi khuẩn",
        "Quang hợp ở cây",
        "Đông máu ở người",
        "Tiêu hóa thức ăn",
      ],
      correctAnswer:
        "Kháng kháng sinh ở vi khuẩn",
      explanation:
        "Đáp án đúng: Kháng kháng sinh ở vi khuẩn. Thuốc trừ sâu tạo áp lực chọn lọc, khiến các cá thể mang biến thể kháng thuốc có khả năng sống sót và truyền các allele liên quan.",
    },

    /* =====================================================
       THÍCH NGHI
    ===================================================== */

    {
      id: "biology-b06-021",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Thích nghi trong sinh học tiến hóa là gì?",
      answers: [
        "Đặc điểm di truyền làm tăng khả năng sống sót hoặc sinh sản trong môi trường nhất định",
        "Mọi thay đổi xảy ra trong đời cá thể",
        "Mọi hành vi học được",
        "Mọi đặc điểm của sinh vật đều hoàn hảo",
      ],
      correctAnswer:
        "Đặc điểm di truyền làm tăng khả năng sống sót hoặc sinh sản trong môi trường nhất định",
      explanation:
        "Đáp án đúng: Đặc điểm di truyền làm tăng khả năng sống sót hoặc sinh sản trong môi trường nhất định. Thích nghi là kết quả quan trọng của quá trình chọn lọc tự nhiên.",
    },

    {
      id: "biology-b06-022",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Bộ lông trắng của nhiều động vật sống trong môi trường tuyết có thể mang lại lợi ích nào?",
      answers: [
        "Giúp ngụy trang",
        "Làm mất toàn bộ nhiệt cơ thể",
        "Loại bỏ nhu cầu thức ăn",
        "Làm chúng không cần sinh sản",
      ],
      correctAnswer: "Giúp ngụy trang",
      explanation:
        "Đáp án đúng: Giúp ngụy trang. Màu sắc gần với môi trường có thể làm giảm khả năng bị phát hiện bởi kẻ săn mồi hoặc con mồi.",
    },

    {
      id: "biology-b06-023",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Lớp mỡ dày dưới da của nhiều động vật vùng lạnh có thể có vai trò thích nghi nào?",
      answers: [
        "Giảm mất nhiệt",
        "Tăng mất nhiệt tối đa",
        "Ngăn hoàn toàn hô hấp",
        "Thay thế hệ tuần hoàn",
      ],
      correctAnswer: "Giảm mất nhiệt",
      explanation:
        "Đáp án đúng: Giảm mất nhiệt. Lớp mỡ dưới da có khả năng cách nhiệt, giúp nhiều loài động vật duy trì nhiệt độ cơ thể trong môi trường lạnh.",
    },

    {
      id: "biology-b06-024",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Gai của nhiều loài xương rồng có thể giúp cây thích nghi với môi trường khô hạn bằng cách nào?",
      answers: [
        "Giảm diện tích bề mặt và hạn chế mất nước",
        "Tăng diện tích lá rất lớn",
        "Làm cây không cần nước",
        "Ngăn hoàn toàn quang hợp",
      ],
      correctAnswer:
        "Giảm diện tích bề mặt và hạn chế mất nước",
      explanation:
        "Đáp án đúng: Giảm diện tích bề mặt và hạn chế mất nước. Lá biến đổi thành gai là một trong nhiều đặc điểm giúp xương rồng thích nghi với điều kiện khô hạn.",
    },

    {
      id: "biology-b06-025",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Thân mọng nước của xương rồng có lợi ích quan trọng nào?",
      answers: [
        "Dự trữ nước",
        "Loại bỏ hoàn toàn quang hợp",
        "Tạo máu",
        "Thay thế rễ",
      ],
      correctAnswer: "Dự trữ nước",
      explanation:
        "Đáp án đúng: Dự trữ nước. Mô mọng nước giúp nhiều loài thực vật sống ở vùng khô hạn tích trữ nước trong thời gian có nguồn cung.",
    },

    {
      id: "biology-b06-026",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hình dạng cơ thể thuôn của cá là một thích nghi giúp ích chủ yếu cho hoạt động nào?",
      answers: [
        "Di chuyển trong nước",
        "Bay trong không khí",
        "Sống trên sa mạc",
        "Leo cây",
      ],
      correctAnswer:
        "Di chuyển trong nước",
      explanation:
        "Đáp án đúng: Di chuyển trong nước. Hình dạng thuôn giúp giảm lực cản của nước và hỗ trợ khả năng bơi.",
    },

    {
      id: "biology-b06-027",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Bàn chân có màng của vịt hỗ trợ chủ yếu cho hoạt động nào?",
      answers: [
        "Bơi",
        "Đào đá",
        "Bay bằng chân",
        "Quang hợp",
      ],
      correctAnswer: "Bơi",
      explanation:
        "Đáp án đúng: Bơi. Màng giữa các ngón làm tăng diện tích chân tác động lên nước, hỗ trợ vịt di chuyển hiệu quả hơn khi bơi.",
    },

    {
      id: "biology-b06-028",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Mỏ của các loài chim khác nhau có thể có hình dạng khác nhau chủ yếu liên quan tới yếu tố nào?",
      answers: [
        "Nguồn thức ăn và cách kiếm ăn",
        "Tên của loài",
        "Số lượng nhiễm sắc thể trong mọi trường hợp",
        "Màu của bầu trời",
      ],
      correctAnswer:
        "Nguồn thức ăn và cách kiếm ăn",
      explanation:
        "Đáp án đúng: Nguồn thức ăn và cách kiếm ăn. Hình dạng mỏ có thể chịu tác động của chọn lọc tự nhiên tùy theo loại thức ăn và phương thức khai thác thức ăn.",
    },

    {
      id: "biology-b06-029",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Một đặc điểm thích nghi có nhất thiết phải hoàn hảo tuyệt đối không?",
      answers: [
        "Không",
        "Có",
        "Có, nếu do chọn lọc tự nhiên",
        "Có, mọi sinh vật đều thích nghi hoàn hảo",
      ],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Tiến hóa hoạt động trên biến dị sẵn có và chịu nhiều ràng buộc lịch sử, di truyền và sinh thái; thích nghi không đồng nghĩa với sự hoàn hảo tuyệt đối.",
    },

    {
      id: "biology-b06-030",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Tại sao một đặc điểm thích nghi tốt trong môi trường này có thể không có lợi trong môi trường khác?",
      answers: [
        "Giá trị thích nghi phụ thuộc điều kiện môi trường",
        "Gene ngừng tồn tại khi đổi môi trường",
        "Chọn lọc tự nhiên chỉ hoạt động ở một nơi",
        "Mọi môi trường đều hoàn toàn giống nhau",
      ],
      correctAnswer:
        "Giá trị thích nghi phụ thuộc điều kiện môi trường",
      explanation:
        "Đáp án đúng: Giá trị thích nghi phụ thuộc điều kiện môi trường. Một đặc điểm mang lại lợi thế trong hoàn cảnh này có thể trung tính hoặc bất lợi khi điều kiện sinh thái thay đổi.",
    },

    /* =====================================================
       CHỌN LỌC NHÂN TẠO
    ===================================================== */

    {
      id: "biology-b06-031",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Chọn lọc nhân tạo là quá trình nào?",
      answers: [
        "Con người lựa chọn cá thể có đặc điểm mong muốn để sinh sản",
        "Thiên nhiên lựa chọn mà không có tác động của con người",
        "Mọi sinh vật tự thay đổi gene theo ý muốn",
        "Loại bỏ hoàn toàn sinh sản hữu tính",
      ],
      correctAnswer:
        "Con người lựa chọn cá thể có đặc điểm mong muốn để sinh sản",
      explanation:
        "Đáp án đúng: Con người lựa chọn cá thể có đặc điểm mong muốn để sinh sản. Qua nhiều thế hệ, phương pháp này có thể tạo ra giống cây trồng và vật nuôi với những đặc điểm nổi bật.",
    },

    {
      id: "biology-b06-032",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Việc con người chọn những con bò cho nhiều sữa để làm giống là ví dụ của gì?",
      answers: [
        "Chọn lọc nhân tạo",
        "Chọn lọc tự nhiên thuần túy",
        "Quang hợp",
        "Cộng sinh",
      ],
      correctAnswer: "Chọn lọc nhân tạo",
      explanation:
        "Đáp án đúng: Chọn lọc nhân tạo. Con người chủ động lựa chọn cá thể mang đặc điểm mong muốn để tăng khả năng đặc điểm đó xuất hiện ở thế hệ sau.",
    },

    {
      id: "biology-b06-033",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sự đa dạng rất lớn giữa các giống chó nhà là bằng chứng rõ về sức mạnh của quá trình nào?",
      answers: [
        "Chọn lọc nhân tạo",
        "Quang hợp",
        "Hô hấp tế bào",
        "Phân giải protein",
      ],
      correctAnswer: "Chọn lọc nhân tạo",
      explanation:
        "Đáp án đúng: Chọn lọc nhân tạo. Qua nhiều thế hệ, con người đã chọn các đặc điểm khác nhau về kích thước, hình dạng, hành vi và chức năng để tạo nên nhiều giống chó.",
    },

    {
      id: "biology-b06-034",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Điểm khác biệt quan trọng giữa chọn lọc nhân tạo và chọn lọc tự nhiên là gì?",
      answers: [
        "Chọn lọc nhân tạo do con người định hướng đặc điểm được lựa chọn",
        "Chọn lọc tự nhiên không liên quan đến sinh sản",
        "Chọn lọc nhân tạo không liên quan di truyền",
        "Chọn lọc tự nhiên chỉ xảy ra trong phòng thí nghiệm",
      ],
      correctAnswer:
        "Chọn lọc nhân tạo do con người định hướng đặc điểm được lựa chọn",
      explanation:
        "Đáp án đúng: Chọn lọc nhân tạo do con người định hướng đặc điểm được lựa chọn. Trong chọn lọc tự nhiên, sự khác biệt về thành công sinh sản xuất phát từ tương tác giữa sinh vật và môi trường.",
    },

    /* =====================================================
       QUẦN THỂ VÀ TẦN SỐ ALLELE
    ===================================================== */

    {
      id: "biology-b06-035",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Trong sinh học tiến hóa, đơn vị thường được xem là trực tiếp tiến hóa qua các thế hệ là gì?",
      answers: [
        "Quần thể",
        "Một tế bào đơn lẻ của cơ thể",
        "Một protein",
        "Một cơ quan",
      ],
      correctAnswer: "Quần thể",
      explanation:
        "Đáp án đúng: Quần thể. Cá thể có thể sống sót hoặc sinh sản khác nhau, nhưng tiến hóa được nhận biết qua sự thay đổi thành phần di truyền của quần thể qua các thế hệ.",
    },

    {
      id: "biology-b06-036",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Tần số allele mô tả điều gì?",
      answers: [
        "Tỷ lệ của một allele trong vốn gene của quần thể",
        "Số cơ quan trong cơ thể",
        "Tuổi trung bình của cá thể",
        "Khối lượng trung bình của tế bào",
      ],
      correctAnswer:
        "Tỷ lệ của một allele trong vốn gene của quần thể",
      explanation:
        "Đáp án đúng: Tỷ lệ của một allele trong vốn gene của quần thể. Sự thay đổi tần số allele qua các thế hệ là một cách quan trọng để mô tả tiến hóa.",
    },

    {
      id: "biology-b06-037",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Vốn gene của một quần thể là gì?",
      answers: [
        "Toàn bộ các allele có trong quần thể",
        "Chỉ các allele trội",
        "Chỉ các allele lặn",
        "Chỉ DNA của cá thể lớn nhất",
      ],
      correctAnswer:
        "Toàn bộ các allele có trong quần thể",
      explanation:
        "Đáp án đúng: Toàn bộ các allele có trong quần thể. Vốn gene phản ánh nguồn biến dị di truyền mà quần thể đang sở hữu.",
    },

    {
      id: "biology-b06-038",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Nếu tần số của một allele thay đổi từ thế hệ này sang thế hệ khác, điều đó có thể được xem là gì?",
      answers: [
        "Một biểu hiện của tiến hóa ở cấp quần thể",
        "Bằng chứng quần thể không thay đổi",
        "Sự biến mất của DNA",
        "Quá trình tiêu hóa",
      ],
      correctAnswer:
        "Một biểu hiện của tiến hóa ở cấp quần thể",
      explanation:
        "Đáp án đúng: Một biểu hiện của tiến hóa ở cấp quần thể. Tiến hóa vi mô thường được mô tả bằng sự thay đổi tần số allele qua thời gian.",
    },

    /* =====================================================
       PHIÊU BẠT DI TRUYỀN
    ===================================================== */

    {
      id: "biology-b06-039",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Phiêu bạt di truyền là sự thay đổi tần số allele chủ yếu do yếu tố nào?",
      answers: [
        "Ngẫu nhiên",
        "Chọn lọc có chủ đích của sinh vật",
        "Quang hợp",
        "Mọi allele đều có fitness bằng 0",
      ],
      correctAnswer: "Ngẫu nhiên",
      explanation:
        "Đáp án đúng: Ngẫu nhiên. Phiêu bạt di truyền là sự dao động tần số allele do các sự kiện ngẫu nhiên trong quá trình sinh sản và tồn tại của quần thể.",
    },

    {
      id: "biology-b06-040",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Phiêu bạt di truyền thường có tác động mạnh hơn ở quần thể nào?",
      answers: [
        "Quần thể nhỏ",
        "Quần thể cực lớn",
        "Chỉ quần thể thực vật",
        "Chỉ quần thể vi khuẩn",
      ],
      correctAnswer: "Quần thể nhỏ",
      explanation:
        "Đáp án đúng: Quần thể nhỏ. Trong quần thể nhỏ, các sự kiện ngẫu nhiên có thể làm tần số allele thay đổi mạnh hơn từ thế hệ này sang thế hệ khác.",
    },

    {
      id: "biology-b06-041",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Hiệu ứng thắt cổ chai xảy ra khi nào?",
      answers: [
        "Kích thước quần thể giảm mạnh trong thời gian ngắn",
        "Quần thể tăng kích thước vô hạn",
        "Mọi cá thể di cư vào quần thể",
        "Không có cá thể nào chết",
      ],
      correctAnswer:
        "Kích thước quần thể giảm mạnh trong thời gian ngắn",
      explanation:
        "Đáp án đúng: Kích thước quần thể giảm mạnh trong thời gian ngắn. Những cá thể sống sót có thể chỉ mang một phần biến dị di truyền của quần thể ban đầu.",
    },

    {
      id: "biology-b06-042",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Một hậu quả thường gặp của hiệu ứng thắt cổ chai là gì?",
      answers: [
        "Giảm đa dạng di truyền",
        "Luôn tăng gấp đôi mọi allele",
        "Tạo ra tất cả allele mới",
        "Ngăn hoàn toàn phiêu bạt di truyền",
      ],
      correctAnswer:
        "Giảm đa dạng di truyền",
      explanation:
        "Đáp án đúng: Giảm đa dạng di truyền. Khi chỉ một phần nhỏ quần thể sống sót, nhiều allele hiếm có thể bị mất hoàn toàn do ngẫu nhiên.",
    },

    {
      id: "biology-b06-043",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Hiệu ứng người sáng lập xảy ra khi nào?",
      answers: [
        "Một nhóm nhỏ cá thể thiết lập quần thể mới",
        "Mọi quần thể trên thế giới hợp nhất",
        "Một cá thể biến thành loài mới ngay lập tức",
        "Toàn bộ quần thể ngừng sinh sản",
      ],
      correctAnswer:
        "Một nhóm nhỏ cá thể thiết lập quần thể mới",
      explanation:
        "Đáp án đúng: Một nhóm nhỏ cá thể thiết lập quần thể mới. Tần số allele của nhóm sáng lập có thể khác đáng kể so với quần thể nguồn chỉ do lấy mẫu ngẫu nhiên.",
    },

    /* =====================================================
       DÒNG GENE
    ===================================================== */

    {
      id: "biology-b06-044",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Dòng gene là gì?",
      answers: [
        "Sự di chuyển allele giữa các quần thể",
        "Sự chuyển glucose vào tế bào",
        "Sự truyền xung thần kinh",
        "Sự lưu thông của máu",
      ],
      correctAnswer:
        "Sự di chuyển allele giữa các quần thể",
      explanation:
        "Đáp án đúng: Sự di chuyển allele giữa các quần thể. Dòng gene thường xảy ra khi cá thể hoặc giao tử di chuyển giữa các quần thể và tham gia sinh sản.",
    },

    {
      id: "biology-b06-045",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Dòng gene giữa hai quần thể thường có xu hướng nào?",
      answers: [
        "Làm giảm sự khác biệt di truyền giữa chúng",
        "Luôn làm chúng khác nhau hơn",
        "Xóa toàn bộ DNA",
        "Ngăn mọi sinh sản",
      ],
      correctAnswer:
        "Làm giảm sự khác biệt di truyền giữa chúng",
      explanation:
        "Đáp án đúng: Làm giảm sự khác biệt di truyền giữa chúng. Việc trao đổi allele có thể khiến thành phần di truyền của các quần thể trở nên giống nhau hơn.",
    },

    {
      id: "biology-b06-046",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hạt phấn được gió mang từ quần thể cây này sang quần thể cây khác và tham gia thụ tinh là ví dụ của gì?",
      answers: [
        "Dòng gene",
        "Phiêu bạt di truyền bắt buộc",
        "Đột biến điểm",
        "Đa bội hóa",
      ],
      correctAnswer: "Dòng gene",
      explanation:
        "Đáp án đúng: Dòng gene. Giao tử mang allele từ một quần thể sang quần thể khác có thể làm thay đổi thành phần di truyền của quần thể nhận.",
    },

    /* =====================================================
       GIAO PHỐI KHÔNG NGẪU NHIÊN
    ===================================================== */

    {
      id: "biology-b06-047",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Giao phối không ngẫu nhiên xảy ra khi nào?",
      answers: [
        "Khả năng giao phối giữa các cá thể phụ thuộc vào đặc điểm của chúng",
        "Mọi cá thể có xác suất giao phối hoàn toàn như nhau",
        "Không có cá thể nào sinh sản",
        "Mọi giao tử đều giống nhau",
      ],
      correctAnswer:
        "Khả năng giao phối giữa các cá thể phụ thuộc vào đặc điểm của chúng",
      explanation:
        "Đáp án đúng: Khả năng giao phối giữa các cá thể phụ thuộc vào đặc điểm của chúng. Việc lựa chọn bạn tình có thể làm thay đổi tần số kiểu gene và ảnh hưởng tới quá trình tiến hóa.",
    },

    {
      id: "biology-b06-048",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Chọn lọc giới tính liên quan trực tiếp nhất tới yếu tố nào?",
      answers: [
        "Khả năng giành được bạn tình và sinh sản",
        "Khả năng quang hợp",
        "Khả năng tạo glucose của động vật",
        "Số lượng ribosome",
      ],
      correctAnswer:
        "Khả năng giành được bạn tình và sinh sản",
      explanation:
        "Đáp án đúng: Khả năng giành được bạn tình và sinh sản. Những đặc điểm giúp cá thể cạnh tranh bạn tình hoặc hấp dẫn bạn tình có thể được chọn lọc qua nhiều thế hệ.",
    },

    {
      id: "biology-b06-049",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Bộ lông sặc sỡ của chim công đực thường được dùng làm ví dụ cho quá trình nào?",
      answers: [
        "Chọn lọc giới tính",
        "Phiêu bạt di truyền duy nhất",
        "Sinh sản vô tính",
        "Đa bội hóa",
      ],
      correctAnswer: "Chọn lọc giới tính",
      explanation:
        "Đáp án đúng: Chọn lọc giới tính. Những đặc điểm nổi bật có thể được duy trì nếu chúng làm tăng khả năng thu hút bạn tình và thành công sinh sản.",
    },

    {
      id: "biology-b06-050",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Bốn cơ chế quan trọng có thể trực tiếp làm thay đổi tần số allele của quần thể gồm những cơ chế nào?",
      answers: [
        "Đột biến, chọn lọc tự nhiên, phiêu bạt di truyền và dòng gene",
        "Hô hấp, tiêu hóa, bài tiết và tuần hoàn",
        "Nguyên phân, quang hợp, tiêu hóa và bài tiết",
        "Dịch mã, hô hấp, tuần hoàn và vận động",
      ],
      correctAnswer:
        "Đột biến, chọn lọc tự nhiên, phiêu bạt di truyền và dòng gene",
      explanation:
        "Đáp án đúng: Đột biến, chọn lọc tự nhiên, phiêu bạt di truyền và dòng gene. Đây là những cơ chế nền tảng làm thay đổi thành phần di truyền của quần thể và thúc đẩy quá trình tiến hóa.",
    },

        /* =====================================================
       BẰNG CHỨNG TIẾN HÓA - HÓA THẠCH - ĐỊA TẦNG
       GIẢI PHẪU SO SÁNH - PHÔI SINH HỌC
       SINH HỌC PHÂN TỬ - TỔ TIÊN CHUNG
       biology-b06-051 → biology-b06-100
    ===================================================== */

    {
      id: "biology-b06-051",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question: "Hóa thạch là gì?",
      answers: [
        "Di tích hoặc dấu vết của sinh vật sống trong quá khứ được bảo tồn",
        "Chỉ là đá có hình dạng đặc biệt",
        "Sinh vật đang sống",
        "Một dạng tế bào",
      ],
      correctAnswer:
        "Di tích hoặc dấu vết của sinh vật sống trong quá khứ được bảo tồn",
      explanation:
        "Đáp án đúng: Di tích hoặc dấu vết của sinh vật sống trong quá khứ được bảo tồn. Hóa thạch cung cấp bằng chứng trực tiếp quan trọng về lịch sử sự sống trên Trái Đất.",
    },

    {
      id: "biology-b06-052",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Hóa thạch thường được tìm thấy nhiều trong loại đá nào?",
      answers: [
        "Đá trầm tích",
        "Đá magma nóng chảy",
        "Kim cương tinh khiết",
        "Magma trong lòng đất",
      ],
      correctAnswer: "Đá trầm tích",
      explanation:
        "Đáp án đúng: Đá trầm tích. Trầm tích có thể chôn vùi xác hoặc dấu vết sinh vật và bảo tồn chúng trong thời gian rất dài.",
    },

    {
      id: "biology-b06-053",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hóa thạch giúp các nhà khoa học nghiên cứu điều gì?",
      answers: [
        "Các dạng sống từng tồn tại và sự thay đổi của chúng qua thời gian",
        "Chỉ thời tiết hiện tại",
        "Chỉ cấu tạo nguyên tử",
        "Chỉ chuyển động của hành tinh",
      ],
      correctAnswer:
        "Các dạng sống từng tồn tại và sự thay đổi của chúng qua thời gian",
      explanation:
        "Đáp án đúng: Các dạng sống từng tồn tại và sự thay đổi của chúng qua thời gian. Hồ sơ hóa thạch cho thấy nhiều nhóm sinh vật xuất hiện, biến đổi và tuyệt chủng trong lịch sử Trái Đất.",
    },

    {
      id: "biology-b06-054",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Theo nguyên tắc chồng lớp trong một chuỗi địa tầng không bị đảo lộn, lớp đá nằm sâu hơn thường có đặc điểm nào?",
      answers: [
        "Cổ hơn lớp nằm phía trên",
        "Trẻ hơn mọi lớp phía trên",
        "Luôn có cùng tuổi với lớp trên",
        "Không thể chứa hóa thạch",
      ],
      correctAnswer:
        "Cổ hơn lớp nằm phía trên",
      explanation:
        "Đáp án đúng: Cổ hơn lớp nằm phía trên. Trong điều kiện địa tầng không bị xáo trộn, các lớp trầm tích thường được hình thành tuần tự từ dưới lên trên.",
    },

    {
      id: "biology-b06-055",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Phương pháp xác định tuổi tương đối của hóa thạch chủ yếu cho biết điều gì?",
      answers: [
        "Hóa thạch nào cổ hơn hoặc trẻ hơn hóa thạch khác",
        "Tuổi chính xác đến từng giây",
        "Trình tự DNA hoàn chỉnh",
        "Khối lượng của sinh vật khi còn sống",
      ],
      correctAnswer:
        "Hóa thạch nào cổ hơn hoặc trẻ hơn hóa thạch khác",
      explanation:
        "Đáp án đúng: Hóa thạch nào cổ hơn hoặc trẻ hơn hóa thạch khác. Tuổi tương đối thường được suy ra từ vị trí địa tầng và mối quan hệ giữa các lớp đá.",
    },

    {
      id: "biology-b06-056",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Phương pháp định tuổi bằng đồng vị phóng xạ dựa trên đặc điểm nào?",
      answers: [
        "Tốc độ phân rã đặc trưng của các đồng vị phóng xạ",
        "Màu sắc của hóa thạch",
        "Kích thước của sinh vật",
        "Số lượng tế bào còn lại",
      ],
      correctAnswer:
        "Tốc độ phân rã đặc trưng của các đồng vị phóng xạ",
      explanation:
        "Đáp án đúng: Tốc độ phân rã đặc trưng của các đồng vị phóng xạ. Tỷ lệ giữa đồng vị mẹ và sản phẩm phân rã có thể được dùng để ước tính tuổi của mẫu thích hợp.",
    },

    {
      id: "biology-b06-057",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Chu kỳ bán rã của một đồng vị phóng xạ là gì?",
      answers: [
        "Thời gian để một nửa lượng đồng vị phóng xạ ban đầu phân rã",
        "Thời gian để toàn bộ nguyên tử biến mất",
        "Tuổi tối đa của mọi hóa thạch",
        "Thời gian một tế bào nguyên phân",
      ],
      correctAnswer:
        "Thời gian để một nửa lượng đồng vị phóng xạ ban đầu phân rã",
      explanation:
        "Đáp án đúng: Thời gian để một nửa lượng đồng vị phóng xạ ban đầu phân rã. Chu kỳ bán rã là đại lượng quan trọng trong nhiều phương pháp định tuổi phóng xạ.",
    },

    {
      id: "biology-b06-058",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Carbon-14 đặc biệt hữu ích để định tuổi loại mẫu nào?",
      answers: [
        "Vật chất hữu cơ tương đối trẻ",
        "Đá cổ hàng tỷ năm trong mọi trường hợp",
        "Lõi kim loại của Trái Đất",
        "Mọi hóa thạch bất kể tuổi",
      ],
      correctAnswer:
        "Vật chất hữu cơ tương đối trẻ",
      explanation:
        "Đáp án đúng: Vật chất hữu cơ tương đối trẻ. Carbon-14 có chu kỳ bán rã khoảng 5.730 năm nên thường phù hợp với các mẫu hữu cơ có tuổi đến khoảng vài chục nghìn năm.",
    },

    {
      id: "biology-b06-059",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hồ sơ hóa thạch có hoàn chỉnh tuyệt đối về mọi sinh vật từng sống không?",
      answers: [
        "Không",
        "Có",
        "Chỉ hoàn chỉnh với động vật",
        "Chỉ hoàn chỉnh với thực vật",
      ],
      correctAnswer: "Không",
      explanation:
        "Đáp án đúng: Không. Quá trình hình thành hóa thạch đòi hỏi những điều kiện nhất định nên phần lớn sinh vật chết đi không trở thành hóa thạch.",
    },

    {
      id: "biology-b06-060",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sinh vật có bộ phận cứng như xương, răng hoặc vỏ thường có khả năng để lại hóa thạch thế nào so với sinh vật hoàn toàn mềm?",
      answers: [
        "Cao hơn",
        "Thấp hơn trong mọi trường hợp",
        "Hoàn toàn bằng nhau",
        "Không bao giờ hóa thạch",
      ],
      correctAnswer: "Cao hơn",
      explanation:
        "Đáp án đúng: Cao hơn. Các cấu trúc cứng thường chống phân hủy tốt hơn và dễ được bảo tồn trong trầm tích.",
    },

    /* =====================================================
       HÓA THẠCH CHUYỂN TIẾP
    ===================================================== */

    {
      id: "biology-b06-061",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hóa thạch chuyển tiếp có ý nghĩa gì đối với nghiên cứu tiến hóa?",
      answers: [
        "Có thể mang tổ hợp đặc điểm của các nhóm tổ tiên và nhóm hậu duệ",
        "Chứng minh sinh vật không bao giờ thay đổi",
        "Luôn là tổ tiên trực tiếp của mọi loài hiện đại",
        "Không cung cấp thông tin tiến hóa",
      ],
      correctAnswer:
        "Có thể mang tổ hợp đặc điểm của các nhóm tổ tiên và nhóm hậu duệ",
      explanation:
        "Đáp án đúng: Có thể mang tổ hợp đặc điểm của các nhóm tổ tiên và nhóm hậu duệ. Những hóa thạch này giúp tái dựng các giai đoạn chuyển đổi trong lịch sử tiến hóa.",
    },

    {
      id: "biology-b06-062",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Archaeopteryx nổi tiếng vì hóa thạch của nó có sự kết hợp đặc điểm của những nhóm nào?",
      answers: [
        "Khủng long chân thú và chim",
        "Cá và động vật có vú",
        "Lưỡng cư và côn trùng",
        "Thực vật và động vật",
      ],
      correctAnswer:
        "Khủng long chân thú và chim",
      explanation:
        "Đáp án đúng: Khủng long chân thú và chim. Archaeopteryx có lông vũ và cánh nhưng đồng thời mang nhiều đặc điểm xương giống các khủng long chân thú.",
    },

    {
      id: "biology-b06-063",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Tiktaalik thường được nhắc tới trong nghiên cứu quá trình chuyển đổi tiến hóa nào?",
      answers: [
        "Từ cá có vây thùy tới các động vật có xương sống bốn chi đầu tiên",
        "Từ chim thành côn trùng",
        "Từ thực vật thành động vật",
        "Từ động vật có vú thành cá",
      ],
      correctAnswer:
        "Từ cá có vây thùy tới các động vật có xương sống bốn chi đầu tiên",
      explanation:
        "Đáp án đúng: Từ cá có vây thùy tới các động vật có xương sống bốn chi đầu tiên. Tiktaalik mang cả nhiều đặc điểm giống cá và các đặc điểm liên quan đến tổ tiên của động vật bốn chi.",
    },

    {
      id: "biology-b06-064",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Các hóa thạch cá voi cổ đại có chân sau phát triển hơn cá voi hiện đại cung cấp bằng chứng cho điều gì?",
      answers: [
        "Tổ tiên cá voi từng là động vật có vú sống trên cạn",
        "Cá voi có nguồn gốc trực tiếp từ cá hiện đại",
        "Cá voi không phải động vật có vú",
        "Cá voi chưa từng tiến hóa",
      ],
      correctAnswer:
        "Tổ tiên cá voi từng là động vật có vú sống trên cạn",
      explanation:
        "Đáp án đúng: Tổ tiên cá voi từng là động vật có vú sống trên cạn. Hồ sơ hóa thạch cho thấy nhiều giai đoạn chuyển đổi từ động vật có vú trên cạn sang các dạng ngày càng thích nghi với môi trường nước.",
    },

    /* =====================================================
       GIẢI PHẪU SO SÁNH
    ===================================================== */

    {
      id: "biology-b06-065",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Cơ quan tương đồng là những cơ quan có đặc điểm cơ bản nào?",
      answers: [
        "Có nguồn gốc cấu trúc chung nhưng có thể thực hiện chức năng khác nhau",
        "Có chức năng giống nhau nhưng chắc chắn không có quan hệ nguồn gốc",
        "Luôn giống hệt nhau về hình dạng",
        "Chỉ tồn tại ở một loài",
      ],
      correctAnswer:
        "Có nguồn gốc cấu trúc chung nhưng có thể thực hiện chức năng khác nhau",
      explanation:
        "Đáp án đúng: Có nguồn gốc cấu trúc chung nhưng có thể thực hiện chức năng khác nhau. Cơ quan tương đồng là bằng chứng quan trọng về tổ tiên chung.",
    },

    {
      id: "biology-b06-066",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Chi trước của người, cánh dơi và vây trước của cá voi là ví dụ điển hình của gì?",
      answers: [
        "Cơ quan tương đồng",
        "Cơ quan tương tự hoàn toàn",
        "Đột biến gene",
        "Đa bội",
      ],
      correctAnswer: "Cơ quan tương đồng",
      explanation:
        "Đáp án đúng: Cơ quan tương đồng. Chúng có cùng mô hình xương cơ bản của chi trước động vật bốn chi nhưng đã được biến đổi để thực hiện những chức năng khác nhau.",
    },

    {
      id: "biology-b06-067",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sự tồn tại của cơ quan tương đồng ở nhiều loài khác nhau ủng hộ mạnh nhất cho nhận định nào?",
      answers: [
        "Các loài có thể có tổ tiên chung",
        "Các loài được hình thành hoàn toàn độc lập",
        "Mọi loài có chức năng giống nhau",
        "Mọi sinh vật có kích thước giống nhau",
      ],
      correctAnswer:
        "Các loài có thể có tổ tiên chung",
      explanation:
        "Đáp án đúng: Các loài có thể có tổ tiên chung. Cùng một cấu trúc nền tảng được biến đổi theo các hướng khác nhau là dấu hiệu của sự kế thừa từ tổ tiên.",
    },

    {
      id: "biology-b06-068",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Cơ quan tương tự là những cơ quan có đặc điểm nào?",
      answers: [
        "Có chức năng tương tự nhưng nguồn gốc tiến hóa khác nhau",
        "Luôn có nguồn gốc hoàn toàn giống nhau",
        "Chỉ xuất hiện ở cùng một loài",
        "Không có chức năng",
      ],
      correctAnswer:
        "Có chức năng tương tự nhưng nguồn gốc tiến hóa khác nhau",
      explanation:
        "Đáp án đúng: Có chức năng tương tự nhưng nguồn gốc tiến hóa khác nhau. Những cấu trúc này thường hình thành khi các nhóm sinh vật khác nhau thích nghi với những áp lực môi trường tương tự.",
    },

    {
      id: "biology-b06-069",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Cánh chim và cánh côn trùng xét như cơ quan dùng để bay là ví dụ điển hình của gì?",
      answers: [
        "Cơ quan tương tự",
        "Cơ quan tương đồng hoàn toàn về nguồn gốc",
        "Cơ quan thoái hóa",
        "Đột biến lệch bội",
      ],
      correctAnswer: "Cơ quan tương tự",
      explanation:
        "Đáp án đúng: Cơ quan tương tự. Cả hai đều phục vụ hoạt động bay nhưng có nguồn gốc cấu trúc và lịch sử tiến hóa khác nhau.",
    },

    {
      id: "biology-b06-070",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sự xuất hiện độc lập của những đặc điểm tương tự ở các nhóm sinh vật không gần nhau được gọi là gì?",
      answers: [
        "Tiến hóa hội tụ",
        "Tiến hóa phân kỳ",
        "Phiên mã",
        "Giảm phân",
      ],
      correctAnswer: "Tiến hóa hội tụ",
      explanation:
        "Đáp án đúng: Tiến hóa hội tụ. Các áp lực chọn lọc tương tự có thể làm những nhóm không gần nhau tiến hóa các giải pháp chức năng giống nhau.",
    },

    {
      id: "biology-b06-071",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hình dạng cơ thể thuôn tương tự giữa cá mập và cá heo là ví dụ của hiện tượng nào?",
      answers: [
        "Tiến hóa hội tụ",
        "Đồng trội",
        "Đa bội",
        "Phiêu bạt di truyền duy nhất",
      ],
      correctAnswer: "Tiến hóa hội tụ",
      explanation:
        "Đáp án đúng: Tiến hóa hội tụ. Cá mập là cá còn cá heo là động vật có vú, nhưng cả hai đã tiến hóa hình dạng cơ thể phù hợp với việc di chuyển hiệu quả trong nước.",
    },

    {
      id: "biology-b06-072",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Tiến hóa phân kỳ xảy ra khi nào?",
      answers: [
        "Các nhóm có chung tổ tiên tích lũy những đặc điểm khác nhau",
        "Các loài không họ hàng trở nên giống nhau do môi trường",
        "Hai cá thể trở thành một cá thể",
        "DNA ngừng biến đổi",
      ],
      correctAnswer:
        "Các nhóm có chung tổ tiên tích lũy những đặc điểm khác nhau",
      explanation:
        "Đáp án đúng: Các nhóm có chung tổ tiên tích lũy những đặc điểm khác nhau. Những áp lực chọn lọc và môi trường khác nhau có thể làm các dòng tiến hóa ngày càng phân hóa.",
    },

    {
      id: "biology-b06-073",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Cơ quan tương đồng thường gắn chặt với kiểu tiến hóa nào?",
      answers: [
        "Tiến hóa phân kỳ",
        "Tiến hóa hội tụ duy nhất",
        "Không liên quan tiến hóa",
        "Đa bội hóa bắt buộc",
      ],
      correctAnswer: "Tiến hóa phân kỳ",
      explanation:
        "Đáp án đúng: Tiến hóa phân kỳ. Các cấu trúc có nguồn gốc chung được biến đổi theo những hướng khác nhau khi các dòng tiến hóa thích nghi với các chức năng hoặc môi trường khác nhau.",
    },

    /* =====================================================
       CƠ QUAN THOÁI HÓA
    ===================================================== */

    {
      id: "biology-b06-074",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Cơ quan thoái hóa là gì?",
      answers: [
        "Cấu trúc còn lại từ tổ tiên nhưng đã giảm hoặc thay đổi chức năng",
        "Cơ quan mới xuất hiện trong một ngày",
        "Cơ quan luôn không chứa tế bào",
        "Cơ quan chỉ tồn tại ở thực vật",
      ],
      correctAnswer:
        "Cấu trúc còn lại từ tổ tiên nhưng đã giảm hoặc thay đổi chức năng",
      explanation:
        "Đáp án đúng: Cấu trúc còn lại từ tổ tiên nhưng đã giảm hoặc thay đổi chức năng. Cơ quan thoái hóa có thể cung cấp thông tin về lịch sử tiến hóa của một loài.",
    },

    {
      id: "biology-b06-075",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Xương chậu nhỏ còn lại ở cá voi hiện đại là bằng chứng liên quan đến điều gì?",
      answers: [
        "Tổ tiên cá voi từng có chi sau phát triển hơn",
        "Cá voi có nguồn gốc từ chim",
        "Cá voi không có tổ tiên",
        "Cá voi là cá thật sự",
      ],
      correctAnswer:
        "Tổ tiên cá voi từng có chi sau phát triển hơn",
      explanation:
        "Đáp án đúng: Tổ tiên cá voi từng có chi sau phát triển hơn. Các xương chậu và cấu trúc chi sau giảm mạnh ở cá voi hiện đại phản ánh nguồn gốc từ tổ tiên động vật có vú sống trên cạn.",
    },

    {
      id: "biology-b06-076",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Một số loài rắn còn giữ các xương nhỏ liên quan đến chi sau của tổ tiên. Đây là ví dụ của gì?",
      answers: [
        "Cấu trúc thoái hóa",
        "Cơ quan tương tự dùng để bay",
        "Đa bội",
        "Gene trội",
      ],
      correctAnswer: "Cấu trúc thoái hóa",
      explanation:
        "Đáp án đúng: Cấu trúc thoái hóa. Những phần xương còn lại là dấu vết của tổ tiên từng có chi phát triển hơn.",
    },

    /* =====================================================
       PHÔI SINH HỌC SO SÁNH
    ===================================================== */

    {
      id: "biology-b06-077",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Phôi sinh học so sánh có thể cung cấp bằng chứng cho điều gì?",
      answers: [
        "Quan hệ tiến hóa giữa các nhóm sinh vật",
        "Chỉ tuổi của một cá thể",
        "Chỉ lượng thức ăn sinh vật cần",
        "Chỉ tốc độ chạy",
      ],
      correctAnswer:
        "Quan hệ tiến hóa giữa các nhóm sinh vật",
      explanation:
        "Đáp án đúng: Quan hệ tiến hóa giữa các nhóm sinh vật. Những điểm tương đồng trong quá trình phát triển phôi có thể phản ánh các chương trình phát triển được kế thừa từ tổ tiên chung.",
    },

    {
      id: "biology-b06-078",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Phôi của nhiều động vật có xương sống có một số đặc điểm phát triển tương đồng ở giai đoạn sớm. Điều này gợi ý điều gì?",
      answers: [
        "Chúng chia sẻ một phần lịch sử tiến hóa chung",
        "Mọi loài trưởng thành đều giống nhau",
        "Mọi phôi đều trở thành cùng một loài",
        "Tiến hóa không xảy ra",
      ],
      correctAnswer:
        "Chúng chia sẻ một phần lịch sử tiến hóa chung",
      explanation:
        "Đáp án đúng: Chúng chia sẻ một phần lịch sử tiến hóa chung. Các cơ chế phát triển tương đồng có thể được bảo tồn từ tổ tiên chung dù cơ thể trưởng thành rất khác nhau.",
    },

    /* =====================================================
       SINH HỌC PHÂN TỬ
    ===================================================== */

    {
      id: "biology-b06-079",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Việc hầu hết sinh vật sử dụng DNA làm vật chất di truyền cung cấp bằng chứng cho điều gì?",
      answers: [
        "Nguồn gốc chung sâu xa của sự sống",
        "Mọi sinh vật là cùng một loài",
        "Mọi sinh vật có cùng số nhiễm sắc thể",
        "DNA không thay đổi",
      ],
      correctAnswer:
        "Nguồn gốc chung sâu xa của sự sống",
      explanation:
        "Đáp án đúng: Nguồn gốc chung sâu xa của sự sống. Sự thống nhất trong cơ chế lưu trữ và truyền thông tin di truyền là một bằng chứng mạnh về quan hệ tiến hóa giữa các sinh vật.",
    },

    {
      id: "biology-b06-080",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Mã di truyền gần như thống nhất ở phần lớn sinh vật cho thấy điều gì?",
      answers: [
        "Các dạng sống có quan hệ nguồn gốc chung",
        "Mọi sinh vật có gene giống hệt nhau",
        "Mọi sinh vật tạo cùng một protein",
        "Mọi sinh vật có cùng kiểu hình",
      ],
      correctAnswer:
        "Các dạng sống có quan hệ nguồn gốc chung",
      explanation:
        "Đáp án đúng: Các dạng sống có quan hệ nguồn gốc chung. Việc các codon có ý nghĩa tương tự trong phần lớn sinh vật phản ánh sự bảo tồn sâu sắc của hệ thống di truyền.",
    },

    {
      id: "biology-b06-081",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Khi so sánh hai loài, trình tự DNA càng giống nhau thường gợi ý điều gì?",
      answers: [
        "Quan hệ tiến hóa có xu hướng gần hơn",
        "Hai loài chắc chắn là cùng một cá thể",
        "Hai loài có cùng môi trường sống",
        "Hai loài có cùng kích thước",
      ],
      correctAnswer:
        "Quan hệ tiến hóa có xu hướng gần hơn",
      explanation:
        "Đáp án đúng: Quan hệ tiến hóa có xu hướng gần hơn. Các loài có tổ tiên chung gần đây thường tích lũy ít khác biệt trình tự hơn so với các loài đã phân tách từ lâu.",
    },

    {
      id: "biology-b06-082",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Ngoài DNA, các nhà khoa học có thể so sánh đại phân tử nào để nghiên cứu quan hệ tiến hóa?",
      answers: [
        "Protein",
        "Nước",
        "Muối ăn",
        "Oxy phân tử duy nhất",
      ],
      correctAnswer: "Protein",
      explanation:
        "Đáp án đúng: Protein. Trình tự amino acid của các protein tương đồng có thể được so sánh để suy luận mức độ quan hệ giữa các loài.",
    },

    {
      id: "biology-b06-083",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Cytochrome c từng được sử dụng rộng rãi trong nghiên cứu tiến hóa vì lý do nào?",
      answers: [
        "Protein này hiện diện ở nhiều sinh vật và trình tự có thể được so sánh",
        "Nó chỉ tồn tại ở người",
        "Nó không chứa amino acid",
        "Nó là một nhiễm sắc thể",
      ],
      correctAnswer:
        "Protein này hiện diện ở nhiều sinh vật và trình tự có thể được so sánh",
      explanation:
        "Đáp án đúng: Protein này hiện diện ở nhiều sinh vật và trình tự có thể được so sánh. Mức độ khác biệt trong trình tự protein có thể cung cấp thông tin về khoảng cách tiến hóa.",
    },

    {
      id: "biology-b06-084",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Gene tương đồng ở các loài khác nhau thường được sử dụng để làm gì?",
      answers: [
        "Tái dựng quan hệ phát sinh chủng loại",
        "Đo huyết áp",
        "Xác định khối lượng cơ thể trực tiếp",
        "Tạo hóa thạch",
      ],
      correctAnswer:
        "Tái dựng quan hệ phát sinh chủng loại",
      explanation:
        "Đáp án đúng: Tái dựng quan hệ phát sinh chủng loại. So sánh trình tự của các gene tương đồng giúp các nhà khoa học ước tính mức độ quan hệ giữa các dòng tiến hóa.",
    },

    /* =====================================================
       TỔ TIÊN CHUNG
    ===================================================== */

    {
      id: "biology-b06-085",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Khái niệm tổ tiên chung có nghĩa là gì?",
      answers: [
        "Hai hay nhiều dòng sinh vật bắt nguồn từ một quần thể tổ tiên trong quá khứ",
        "Hai loài hiện đại sinh trực tiếp ra nhau",
        "Mọi cá thể có cùng bố mẹ",
        "Mọi loài xuất hiện cùng lúc",
      ],
      correctAnswer:
        "Hai hay nhiều dòng sinh vật bắt nguồn từ một quần thể tổ tiên trong quá khứ",
      explanation:
        "Đáp án đúng: Hai hay nhiều dòng sinh vật bắt nguồn từ một quần thể tổ tiên trong quá khứ. Tổ tiên chung không nhất thiết giống hoàn toàn với bất kỳ loài hiện đại nào.",
    },

    {
      id: "biology-b06-086",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Con người hiện đại có tiến hóa từ những loài khỉ hiện đại đang sống ngày nay không?",
      answers: [
        "Không, con người và các loài linh trưởng hiện đại có các tổ tiên chung trong quá khứ",
        "Có, trực tiếp từ tinh tinh hiện đại",
        "Có, trực tiếp từ khỉ đột hiện đại",
        "Có, mọi loài khỉ đều biến thành người",
      ],
      correctAnswer:
        "Không, con người và các loài linh trưởng hiện đại có các tổ tiên chung trong quá khứ",
      explanation:
        "Đáp án đúng: Không, con người và các loài linh trưởng hiện đại có các tổ tiên chung trong quá khứ. Các dòng tiến hóa đã phân nhánh và tiếp tục tiến hóa độc lập sau khi tách khỏi tổ tiên chung.",
    },

    {
      id: "biology-b06-087",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Con người có quan hệ tiến hóa gần nhất với nhóm linh trưởng hiện đại nào?",
      answers: [
        "Tinh tinh và bonobo",
        "Vượn cáo",
        "Khỉ đuôi sóc",
        "Khỉ đầu chó",
      ],
      correctAnswer: "Tinh tinh và bonobo",
      explanation:
        "Đáp án đúng: Tinh tinh và bonobo. Dữ liệu phân tử và giải phẫu cho thấy người, tinh tinh và bonobo chia sẻ tổ tiên chung gần hơn so với các nhóm linh trưởng hiện đại khác.",
    },

    {
      id: "biology-b06-088",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Khi nói người và tinh tinh có tổ tiên chung, điều đó có nghĩa gì?",
      answers: [
        "Hai dòng tiến hóa tách ra từ một quần thể tổ tiên trong quá khứ",
        "Tinh tinh hiện đại biến thành người hiện đại",
        "Người hiện đại sinh ra tinh tinh",
        "Hai loài có DNA hoàn toàn giống nhau",
      ],
      correctAnswer:
        "Hai dòng tiến hóa tách ra từ một quần thể tổ tiên trong quá khứ",
      explanation:
        "Đáp án đúng: Hai dòng tiến hóa tách ra từ một quần thể tổ tiên trong quá khứ. Sau sự phân tách, mỗi dòng tiếp tục tích lũy những thay đổi tiến hóa riêng.",
    },

    /* =====================================================
       CÂY PHÁT SINH CHỦNG LOẠI
    ===================================================== */

    {
      id: "biology-b06-089",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Cây phát sinh chủng loại được sử dụng để biểu diễn điều gì?",
      answers: [
        "Quan hệ tiến hóa giữa các nhóm sinh vật",
        "Chiều cao của cây",
        "Lượng thức ăn của động vật",
        "Số tế bào của một cơ thể",
      ],
      correctAnswer:
        "Quan hệ tiến hóa giữa các nhóm sinh vật",
      explanation:
        "Đáp án đúng: Quan hệ tiến hóa giữa các nhóm sinh vật. Cây phát sinh chủng loại là mô hình biểu diễn giả thuyết về lịch sử phân nhánh của các dòng tiến hóa.",
    },

    {
      id: "biology-b06-090",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Một điểm phân nhánh trên cây phát sinh chủng loại thường đại diện cho điều gì?",
      answers: [
        "Tổ tiên chung của các dòng phân nhánh từ điểm đó",
        "Một cá thể duy nhất đang sống",
        "Một đột biến chắc chắn duy nhất",
        "Một lần tuyệt chủng bắt buộc",
      ],
      correctAnswer:
        "Tổ tiên chung của các dòng phân nhánh từ điểm đó",
      explanation:
        "Đáp án đúng: Tổ tiên chung của các dòng phân nhánh từ điểm đó. Điểm phân nhánh biểu thị sự phân tách của một dòng tổ tiên thành các dòng hậu duệ.",
    },

    {
      id: "biology-b06-091",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hai nhóm chia sẻ tổ tiên chung gần đây hơn thường có quan hệ như thế nào?",
      answers: [
        "Gần nhau hơn về mặt tiến hóa",
        "Xa nhau hơn trong mọi trường hợp",
        "Không có quan hệ",
        "Chắc chắn giống hệt nhau",
      ],
      correctAnswer:
        "Gần nhau hơn về mặt tiến hóa",
      explanation:
        "Đáp án đúng: Gần nhau hơn về mặt tiến hóa. Mức độ họ hàng trên cây phát sinh được xác định chủ yếu bởi mức độ gần của tổ tiên chung.",
    },

    {
      id: "biology-b06-092",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Trên cây phát sinh chủng loại, vị trí hai loài nằm gần nhau trên trang giấy có luôn chứng minh chúng gần nhau về tiến hóa không?",
      answers: [
        "Không, phải xét các điểm phân nhánh và tổ tiên chung",
        "Có, luôn luôn",
        "Có, chỉ cần đo khoảng cách bằng thước",
        "Có, nếu tên hai loài gần nhau",
      ],
      correctAnswer:
        "Không, phải xét các điểm phân nhánh và tổ tiên chung",
      explanation:
        "Đáp án đúng: Không, phải xét các điểm phân nhánh và tổ tiên chung. Các nhánh có thể được xoay quanh nút mà không làm thay đổi quan hệ tiến hóa được biểu diễn.",
    },

    {
      id: "biology-b06-093",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Nhóm gồm một tổ tiên chung và tất cả hậu duệ của tổ tiên đó được gọi là gì?",
      answers: [
        "Nhóm đơn ngành",
        "Nhóm không có quan hệ",
        "Một cá thể",
        "Một allele",
      ],
      correctAnswer: "Nhóm đơn ngành",
      explanation:
        "Đáp án đúng: Nhóm đơn ngành. Trong phân loại phát sinh, một clade hay nhóm đơn ngành bao gồm tổ tiên chung và toàn bộ các dòng hậu duệ của nó.",
    },

    {
      id: "biology-b06-094",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Cladistics chủ yếu phân nhóm sinh vật dựa trên yếu tố nào?",
      answers: [
        "Các đặc điểm dẫn xuất chung và quan hệ tổ tiên",
        "Chỉ kích thước cơ thể",
        "Chỉ nơi sinh sống",
        "Chỉ màu sắc",
      ],
      correctAnswer:
        "Các đặc điểm dẫn xuất chung và quan hệ tổ tiên",
      explanation:
        "Đáp án đúng: Các đặc điểm dẫn xuất chung và quan hệ tổ tiên. Phương pháp cladistics tìm cách xây dựng các nhóm phản ánh lịch sử phân nhánh tiến hóa.",
    },

    {
      id: "biology-b06-095",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Đặc điểm dẫn xuất chung có giá trị trong xây dựng cây phát sinh vì sao?",
      answers: [
        "Nó có thể cho thấy các nhóm cùng thừa hưởng đặc điểm từ một tổ tiên chung gần hơn",
        "Nó chứng minh mọi loài giống hệt nhau",
        "Nó không liên quan tới lịch sử tiến hóa",
        "Nó chỉ cho biết tuổi cá thể",
      ],
      correctAnswer:
        "Nó có thể cho thấy các nhóm cùng thừa hưởng đặc điểm từ một tổ tiên chung gần hơn",
      explanation:
        "Đáp án đúng: Nó có thể cho thấy các nhóm cùng thừa hưởng đặc điểm từ một tổ tiên chung gần hơn. Các đặc điểm dẫn xuất chung giúp nhận diện những nhánh tiến hóa có quan hệ gần.",
    },

    /* =====================================================
       DỮ LIỆU PHÂN TỬ & CÂY TIẾN HÓA
    ===================================================== */

    {
      id: "biology-b06-096",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Ngày nay, dữ liệu nào thường được kết hợp với giải phẫu và hóa thạch để xây dựng cây tiến hóa?",
      answers: [
        "Trình tự DNA và protein",
        "Chỉ màu sắc môi trường",
        "Chỉ nhiệt độ cơ thể",
        "Chỉ cân nặng",
      ],
      correctAnswer:
        "Trình tự DNA và protein",
      explanation:
        "Đáp án đúng: Trình tự DNA và protein. Dữ liệu phân tử cung cấp lượng thông tin rất lớn để so sánh quan hệ giữa các sinh vật.",
    },

    {
      id: "biology-b06-097",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Nếu dữ liệu DNA mới cho thấy một giả thuyết quan hệ tiến hóa cũ không phù hợp, các nhà khoa học nên làm gì?",
      answers: [
        "Đánh giá lại và có thể chỉnh sửa cây phát sinh",
        "Bỏ qua dữ liệu mới",
        "Giữ nguyên giả thuyết cũ trong mọi trường hợp",
        "Kết luận DNA không liên quan tiến hóa",
      ],
      correctAnswer:
        "Đánh giá lại và có thể chỉnh sửa cây phát sinh",
      explanation:
        "Đáp án đúng: Đánh giá lại và có thể chỉnh sửa cây phát sinh. Cây phát sinh là giả thuyết khoa học và có thể được cập nhật khi xuất hiện bằng chứng tốt hơn.",
    },

    {
      id: "biology-b06-098",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Đồng hồ phân tử dựa trên ý tưởng cơ bản nào?",
      answers: [
        "Một số thay đổi phân tử có thể tích lũy theo thời gian với tốc độ có thể ước tính",
        "Mọi gene biến đổi với tốc độ hoàn toàn giống nhau",
        "DNA không bao giờ đột biến",
        "Protein luôn giữ nguyên tuyệt đối",
      ],
      correctAnswer:
        "Một số thay đổi phân tử có thể tích lũy theo thời gian với tốc độ có thể ước tính",
      explanation:
        "Đáp án đúng: Một số thay đổi phân tử có thể tích lũy theo thời gian với tốc độ có thể ước tính. Khi được hiệu chỉnh bằng hóa thạch hoặc các mốc độc lập, dữ liệu này có thể hỗ trợ ước tính thời điểm phân tách giữa các dòng tiến hóa.",
    },

    {
      id: "biology-b06-099",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Tại sao không nên dựa vào duy nhất một đặc điểm hình thái để xác định quan hệ tiến hóa?",
      answers: [
        "Tiến hóa hội tụ có thể làm các loài không gần nhau xuất hiện đặc điểm giống nhau",
        "Hình thái không bao giờ di truyền",
        "Mọi loài đều có hình thái giống nhau",
        "DNA không liên quan đến tiến hóa",
      ],
      correctAnswer:
        "Tiến hóa hội tụ có thể làm các loài không gần nhau xuất hiện đặc điểm giống nhau",
      explanation:
        "Đáp án đúng: Tiến hóa hội tụ có thể làm các loài không gần nhau xuất hiện đặc điểm giống nhau. Vì vậy, các nhà khoa học thường kết hợp nhiều nguồn bằng chứng như giải phẫu, hóa thạch và dữ liệu phân tử.",
    },

    {
      id: "biology-b06-100",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Nguồn bằng chứng nào cung cấp cái nhìn toàn diện nhất khi nghiên cứu lịch sử tiến hóa của sinh vật?",
      answers: [
        "Kết hợp hóa thạch, giải phẫu, phôi sinh học, địa sinh học và dữ liệu phân tử",
        "Chỉ quan sát màu sắc",
        "Chỉ sử dụng một hóa thạch",
        "Chỉ dựa vào kích thước cơ thể",
      ],
      correctAnswer:
        "Kết hợp hóa thạch, giải phẫu, phôi sinh học, địa sinh học và dữ liệu phân tử",
      explanation:
        "Đáp án đúng: Kết hợp hóa thạch, giải phẫu, phôi sinh học, địa sinh học và dữ liệu phân tử. Nhiều nguồn bằng chứng độc lập cùng hội tụ giúp xây dựng các giả thuyết tiến hóa đáng tin cậy hơn.",
    },

        /* =====================================================
       HÌNH THÀNH LOÀI - CÁCH LY SINH SẢN
       LỊCH SỬ SỰ SỐNG TRÊN TRÁI ĐẤT
       biology-b06-101 → biology-b06-150
    ===================================================== */

    {
      id: "biology-b06-101",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Theo khái niệm loài sinh học, các cá thể thuộc cùng một loài thường có khả năng nào?",
      answers: [
        "Giao phối với nhau và sinh ra con có khả năng sinh sản",
        "Luôn có hình dạng hoàn toàn giống nhau",
        "Luôn sống ở cùng một địa điểm",
        "Không bao giờ có biến dị",
      ],
      correctAnswer:
        "Giao phối với nhau và sinh ra con có khả năng sinh sản",
      explanation:
        "Đáp án đúng: Giao phối với nhau và sinh ra con có khả năng sinh sản. Khái niệm loài sinh học nhấn mạnh khả năng trao đổi gene trong quần thể và sự cách ly sinh sản với các nhóm khác.",
    },

    {
      id: "biology-b06-102",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Cách ly sinh sản giữa hai quần thể có ý nghĩa tiến hóa quan trọng nào?",
      answers: [
        "Hạn chế hoặc ngăn cản dòng gene giữa hai quần thể",
        "Làm hai quần thể lập tức tuyệt chủng",
        "Làm mọi cá thể trở nên giống nhau",
        "Ngăn hoàn toàn đột biến",
      ],
      correctAnswer:
        "Hạn chế hoặc ngăn cản dòng gene giữa hai quần thể",
      explanation:
        "Đáp án đúng: Hạn chế hoặc ngăn cản dòng gene giữa hai quần thể. Khi trao đổi gene bị hạn chế lâu dài, các quần thể có thể tích lũy khác biệt và tiến tới hình thành các loài riêng biệt.",
    },

    {
      id: "biology-b06-103",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hình thành loài là quá trình nào?",
      answers: [
        "Một dòng tiến hóa phân tách thành hai hoặc nhiều loài riêng biệt",
        "Một cá thể lớn lên thành cá thể trưởng thành",
        "Một tế bào phân chia thành hai tế bào",
        "Một sinh vật thay đổi màu sắc tạm thời",
      ],
      correctAnswer:
        "Một dòng tiến hóa phân tách thành hai hoặc nhiều loài riêng biệt",
      explanation:
        "Đáp án đúng: Một dòng tiến hóa phân tách thành hai hoặc nhiều loài riêng biệt. Quá trình này thường liên quan đến sự phân hóa di truyền và sự hình thành cách ly sinh sản.",
    },

    {
      id: "biology-b06-104",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Cách ly địa lý xảy ra khi nào?",
      answers: [
        "Các quần thể bị ngăn cách bởi những rào cản địa lý",
        "Hai quần thể sống hoàn toàn cùng một nơi",
        "Mọi cá thể đều giao phối với nhau",
        "Không có rào cản nào tồn tại",
      ],
      correctAnswer:
        "Các quần thể bị ngăn cách bởi những rào cản địa lý",
      explanation:
        "Đáp án đúng: Các quần thể bị ngăn cách bởi những rào cản địa lý. Núi, sông, biển, sa mạc hoặc khoảng cách lớn có thể hạn chế sự di chuyển và trao đổi gene.",
    },

    {
      id: "biology-b06-105",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Một dãy núi mới hình thành chia một quần thể động vật thành hai nhóm biệt lập. Đây là ví dụ của gì?",
      answers: [
        "Cách ly địa lý",
        "Chọn lọc nhân tạo",
        "Sinh sản vô tính",
        "Đồng trội",
      ],
      correctAnswer: "Cách ly địa lý",
      explanation:
        "Đáp án đúng: Cách ly địa lý. Rào cản vật lý làm giảm dòng gene giữa hai nhóm, tạo điều kiện để chúng tiến hóa theo những hướng khác nhau.",
    },

    {
      id: "biology-b06-106",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hình thành loài khác khu vực thường bắt đầu bằng yếu tố nào?",
      answers: [
        "Sự cách ly địa lý giữa các quần thể",
        "Mọi cá thể sống cùng một nơi và giao phối tự do",
        "Sự biến mất hoàn toàn của DNA",
        "Mọi allele trở nên giống nhau",
      ],
      correctAnswer:
        "Sự cách ly địa lý giữa các quần thể",
      explanation:
        "Đáp án đúng: Sự cách ly địa lý giữa các quần thể. Sau khi dòng gene bị hạn chế, đột biến, chọn lọc tự nhiên và phiêu bạt di truyền có thể làm các quần thể ngày càng khác nhau.",
    },

    {
      id: "biology-b06-107",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Hình thành loài cùng khu vực khác hình thành loài khác khu vực ở điểm cơ bản nào?",
      answers: [
        "Có thể xảy ra mà không cần một rào cản địa lý hoàn toàn",
        "Không liên quan đến cách ly sinh sản",
        "Không có biến đổi di truyền",
        "Chỉ xảy ra ở động vật có vú",
      ],
      correctAnswer:
        "Có thể xảy ra mà không cần một rào cản địa lý hoàn toàn",
      explanation:
        "Đáp án đúng: Có thể xảy ra mà không cần một rào cản địa lý hoàn toàn. Các nhóm sống trong cùng khu vực vẫn có thể bị cách ly sinh sản do sinh thái, hành vi hoặc biến đổi nhiễm sắc thể.",
    },

    {
      id: "biology-b06-108",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Đa bội hóa có thể góp phần hình thành loài mới nhanh chóng đặc biệt phổ biến ở nhóm nào?",
      answers: [
        "Thực vật",
        "Chim",
        "Động vật có vú",
        "Cá voi",
      ],
      correctAnswer: "Thực vật",
      explanation:
        "Đáp án đúng: Thực vật. Sự thay đổi số bộ nhiễm sắc thể có thể tạo ra cách ly sinh sản gần như ngay lập tức giữa nhóm đa bội và quần thể ban đầu.",
    },

    {
      id: "biology-b06-109",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Cách ly trước hợp tử ngăn cản điều gì?",
      answers: [
        "Sự hình thành hợp tử",
        "Hợp tử đã hình thành phát triển",
        "DNA được nhân đôi",
        "Tế bào thực hiện hô hấp",
      ],
      correctAnswer:
        "Sự hình thành hợp tử",
      explanation:
        "Đáp án đúng: Sự hình thành hợp tử. Các cơ chế trước hợp tử ngăn cản giao phối hoặc ngăn giao tử của hai nhóm kết hợp thành công.",
    },

    {
      id: "biology-b06-110",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hai loài động vật sinh sản vào hai mùa khác nhau là ví dụ của dạng cách ly nào?",
      answers: [
        "Cách ly thời gian",
        "Cách ly địa lý bắt buộc",
        "Cách ly sau hợp tử",
        "Phiêu bạt di truyền",
      ],
      correctAnswer: "Cách ly thời gian",
      explanation:
        "Đáp án đúng: Cách ly thời gian. Dù sống trong cùng khu vực, khác biệt về thời điểm sinh sản có thể ngăn hai nhóm giao phối với nhau.",
    },

    {
      id: "biology-b06-111",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hai loài chim có nghi thức ve vãn hoàn toàn khác nhau nên không nhận nhau là bạn tình. Đây là dạng cách ly nào?",
      answers: [
        "Cách ly tập tính",
        "Cách ly cơ học",
        "Cách ly địa lý",
        "Cách ly do hóa thạch",
      ],
      correctAnswer: "Cách ly tập tính",
      explanation:
        "Đáp án đúng: Cách ly tập tính. Sự khác biệt trong tín hiệu, tiếng gọi, điệu múa hoặc hành vi ve vãn có thể ngăn giao phối giữa các nhóm.",
    },

    {
      id: "biology-b06-112",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hai loài sống trong cùng vùng nhưng sử dụng những sinh cảnh khác nhau và hiếm khi gặp nhau để sinh sản là ví dụ của gì?",
      answers: [
        "Cách ly sinh thái",
        "Đột biến điểm",
        "Đa bội bắt buộc",
        "Nguyên phân",
      ],
      correctAnswer: "Cách ly sinh thái",
      explanation:
        "Đáp án đúng: Cách ly sinh thái. Việc sử dụng môi trường hoặc ổ sinh thái khác nhau có thể hạn chế cơ hội gặp gỡ và giao phối.",
    },

    {
      id: "biology-b06-113",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Cách ly sau hợp tử xảy ra ở giai đoạn nào?",
      answers: [
        "Sau khi hợp tử đã được hình thành",
        "Trước khi hai cá thể gặp nhau",
        "Trước khi giao tử được tạo ra trong mọi trường hợp",
        "Trước khi sinh vật trưởng thành",
      ],
      correctAnswer:
        "Sau khi hợp tử đã được hình thành",
      explanation:
        "Đáp án đúng: Sau khi hợp tử đã được hình thành. Con lai có thể không sống được, yếu hoặc bất thụ, từ đó hạn chế dòng gene giữa các loài.",
    },

    {
      id: "biology-b06-114",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Con la thường được sinh ra từ phép lai giữa những động vật nào?",
      answers: [
        "Ngựa và lừa",
        "Ngựa và bò",
        "Lừa và dê",
        "Bò và trâu",
      ],
      correctAnswer: "Ngựa và lừa",
      explanation:
        "Đáp án đúng: Ngựa và lừa. Con la là ví dụ quen thuộc về con lai giữa hai loài gần nhau.",
    },

    {
      id: "biology-b06-115",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Việc phần lớn con la không có khả năng sinh sản là ví dụ của cơ chế nào?",
      answers: [
        "Cách ly sau hợp tử",
        "Cách ly thời gian",
        "Cách ly tập tính",
        "Dòng gene mạnh",
      ],
      correctAnswer: "Cách ly sau hợp tử",
      explanation:
        "Đáp án đúng: Cách ly sau hợp tử. Con lai được hình thành nhưng khả năng sinh sản bị suy giảm hoặc mất, hạn chế việc trao đổi gene giữa hai loài bố mẹ.",
    },

    /* =====================================================
       TUYỆT CHỦNG
    ===================================================== */

    {
      id: "biology-b06-116",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Một loài được xem là tuyệt chủng khi nào?",
      answers: [
        "Không còn cá thể sống nào của loài đó",
        "Số lượng cá thể giảm một nửa",
        "Loài di chuyển sang nơi khác",
        "Loài thay đổi thức ăn",
      ],
      correctAnswer:
        "Không còn cá thể sống nào của loài đó",
      explanation:
        "Đáp án đúng: Không còn cá thể sống nào của loài đó. Tuyệt chủng đánh dấu sự kết thúc hoàn toàn của một dòng loài.",
    },

    {
      id: "biology-b06-117",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Tuyệt chủng có phải là hiện tượng chỉ xảy ra trong thời hiện đại không?",
      answers: [
        "Không, tuyệt chủng đã xảy ra xuyên suốt lịch sử sự sống",
        "Có",
        "Chỉ xảy ra sau khi con người xuất hiện",
        "Chỉ xảy ra với động vật",
      ],
      correctAnswer:
        "Không, tuyệt chủng đã xảy ra xuyên suốt lịch sử sự sống",
      explanation:
        "Đáp án đúng: Không, tuyệt chủng đã xảy ra xuyên suốt lịch sử sự sống. Phần lớn các loài từng tồn tại trên Trái Đất đã tuyệt chủng.",
    },

    {
      id: "biology-b06-118",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Tuyệt chủng hàng loạt khác tuyệt chủng thông thường chủ yếu ở điểm nào?",
      answers: [
        "Một tỷ lệ rất lớn các loài biến mất trong khoảng thời gian địa chất tương đối ngắn",
        "Chỉ một cá thể chết",
        "Chỉ xảy ra với thực vật",
        "Không ảnh hưởng hệ sinh thái",
      ],
      correctAnswer:
        "Một tỷ lệ rất lớn các loài biến mất trong khoảng thời gian địa chất tương đối ngắn",
      explanation:
        "Đáp án đúng: Một tỷ lệ rất lớn các loài biến mất trong khoảng thời gian địa chất tương đối ngắn. Những sự kiện này có thể làm thay đổi sâu sắc cấu trúc sinh giới.",
    },

    {
      id: "biology-b06-119",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Lịch sử địa chất ghi nhận bao nhiêu sự kiện tuyệt chủng hàng loạt lớn thường được gọi là 'Big Five'?",
      answers: [
        "5",
        "2",
        "10",
        "20",
      ],
      correctAnswer: "5",
      explanation:
        "Đáp án đúng: 5. Năm sự kiện tuyệt chủng hàng loạt lớn được nhận diện trong hồ sơ hóa thạch của Đại Hiển sinh.",
    },

    {
      id: "biology-b06-120",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Sự kiện tuyệt chủng lớn nhất được biết đến trong Đại Hiển sinh xảy ra vào cuối kỷ nào?",
      answers: [
        "Permi",
        "Jura",
        "Phấn Trắng",
        "Cambri",
      ],
      correctAnswer: "Permi",
      explanation:
        "Đáp án đúng: Permi. Sự kiện tuyệt chủng Permi - Trias khoảng 252 triệu năm trước là sự kiện tuyệt chủng hàng loạt nghiêm trọng nhất được biết đến trong Đại Hiển sinh.",
    },

    {
      id: "biology-b06-121",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Sự kiện tuyệt chủng cuối kỷ Phấn Trắng nổi tiếng vì làm biến mất nhóm động vật nào?",
      answers: [
        "Khủng long không phải chim",
        "Toàn bộ động vật có vú",
        "Toàn bộ chim",
        "Toàn bộ cá",
      ],
      correctAnswer:
        "Khủng long không phải chim",
      explanation:
        "Đáp án đúng: Khủng long không phải chim. Sự kiện tuyệt chủng khoảng 66 triệu năm trước đã kết thúc sự thống trị của các khủng long không phải chim.",
    },

    {
      id: "biology-b06-122",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Bằng chứng mạnh cho thấy sự kiện tuyệt chủng cuối kỷ Phấn Trắng liên quan đến yếu tố nào?",
      answers: [
        "Một thiên thạch lớn va chạm với Trái Đất",
        "Mặt Trăng biến mất",
        "Trái Đất ngừng quay",
        "Mặt Trời tắt hoàn toàn",
      ],
      correctAnswer:
        "Một thiên thạch lớn va chạm với Trái Đất",
      explanation:
        "Đáp án đúng: Một thiên thạch lớn va chạm với Trái Đất. Hố va chạm Chicxulub và lớp trầm tích giàu iridium là những bằng chứng quan trọng liên hệ vụ va chạm với sự kiện tuyệt chủng cuối kỷ Phấn Trắng.",
    },

    {
      id: "biology-b06-123",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Hố va chạm Chicxulub liên quan đến sự kiện tuyệt chủng cuối kỷ Phấn Trắng nằm ở khu vực nào ngày nay?",
      answers: [
        "Bán đảo Yucatán của Mexico",
        "Sa mạc Sahara",
        "Nam Cực",
        "Dãy Himalaya",
      ],
      correctAnswer:
        "Bán đảo Yucatán của Mexico",
      explanation:
        "Đáp án đúng: Bán đảo Yucatán của Mexico. Hố Chicxulub là dấu tích của vụ va chạm thiên thạch khổng lồ xảy ra khoảng 66 triệu năm trước.",
    },

    {
      id: "biology-b06-124",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sau một sự kiện tuyệt chủng lớn, các nhóm sinh vật sống sót có thể trải qua quá trình nào?",
      answers: [
        "Bức xạ thích nghi",
        "Ngừng tiến hóa vĩnh viễn",
        "Mất toàn bộ DNA",
        "Biến thành cùng một loài",
      ],
      correctAnswer: "Bức xạ thích nghi",
      explanation:
        "Đáp án đúng: Bức xạ thích nghi. Khi nhiều ổ sinh thái trở nên trống, các nhóm sống sót có thể phân hóa nhanh chóng để khai thác những nguồn tài nguyên và môi trường khác nhau.",
    },

    /* =====================================================
       LỊCH SỬ TRÁI ĐẤT VÀ SỰ SỐNG
    ===================================================== */

    {
      id: "biology-b06-125",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Trái Đất được hình thành cách đây khoảng bao lâu?",
      answers: [
        "4,54 tỷ năm",
        "540 triệu năm",
        "66 triệu năm",
        "10 triệu năm",
      ],
      correctAnswer: "4,54 tỷ năm",
      explanation:
        "Đáp án đúng: 4,54 tỷ năm. Các phương pháp định tuổi phóng xạ cho thấy Trái Đất hình thành cách đây khoảng 4,54 tỷ năm.",
    },

    {
      id: "biology-b06-126",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sự sống trên Trái Đất xuất hiện trước hay sau khi Trái Đất hình thành?",
      answers: [
        "Sau khi Trái Đất hình thành",
        "Trước Trái Đất hàng tỷ năm trên chính Trái Đất",
        "Đúng cùng một thời điểm",
        "Chỉ xuất hiện vài nghìn năm trước",
      ],
      correctAnswer:
        "Sau khi Trái Đất hình thành",
      explanation:
        "Đáp án đúng: Sau khi Trái Đất hình thành. Trái Đất phải trải qua quá trình nguội đi và hình thành các môi trường thích hợp trước khi những dạng sống đầu tiên xuất hiện.",
    },

    {
      id: "biology-b06-127",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Những dạng sống cổ xưa nhất được biết đến chủ yếu là sinh vật dạng nào?",
      answers: [
        "Đơn bào",
        "Động vật có vú",
        "Chim",
        "Thực vật có hoa",
      ],
      correctAnswer: "Đơn bào",
      explanation:
        "Đáp án đúng: Đơn bào. Trong phần lớn lịch sử ban đầu của sự sống, sinh giới chủ yếu gồm các vi sinh vật đơn giản.",
    },

    {
      id: "biology-b06-128",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sinh vật nhân sơ có đặc điểm cơ bản nào?",
      answers: [
        "Không có nhân được bao bởi màng",
        "Luôn có nhân hoàn chỉnh",
        "Luôn là sinh vật đa bào",
        "Không chứa DNA",
      ],
      correctAnswer:
        "Không có nhân được bao bởi màng",
      explanation:
        "Đáp án đúng: Không có nhân được bao bởi màng. Vi khuẩn và cổ khuẩn là hai nhóm sinh vật nhân sơ hiện đại.",
    },

    {
      id: "biology-b06-129",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Stromatolite là cấu trúc thường gắn với hoạt động của nhóm sinh vật cổ đại nào?",
      answers: [
        "Vi sinh vật, đặc biệt là vi khuẩn lam",
        "Khủng long",
        "Động vật có vú",
        "Chim",
      ],
      correctAnswer:
        "Vi sinh vật, đặc biệt là vi khuẩn lam",
      explanation:
        "Đáp án đúng: Vi sinh vật, đặc biệt là vi khuẩn lam. Các thảm vi sinh vật có thể giữ và kết tủa vật liệu, tạo nên những cấu trúc phân lớp gọi là stromatolite.",
    },

    {
      id: "biology-b06-130",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Vi khuẩn lam có vai trò đặc biệt quan trọng trong lịch sử Trái Đất vì khả năng nào?",
      answers: [
        "Quang hợp giải phóng oxy",
        "Tạo ra khủng long",
        "Tiêu thụ toàn bộ oxy",
        "Biến đá thành động vật",
      ],
      correctAnswer:
        "Quang hợp giải phóng oxy",
      explanation:
        "Đáp án đúng: Quang hợp giải phóng oxy. Hoạt động quang hợp của các vi sinh vật như vi khuẩn lam đã góp phần quan trọng vào sự gia tăng oxy trong khí quyển và đại dương.",
    },

    {
      id: "biology-b06-131",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Sự kiện Oxy hóa Lớn xảy ra khoảng thời gian nào?",
      answers: [
        "Khoảng 2,4 tỷ năm trước",
        "Khoảng 66 triệu năm trước",
        "Khoảng 10.000 năm trước",
        "Khoảng 500 năm trước",
      ],
      correctAnswer:
        "Khoảng 2,4 tỷ năm trước",
      explanation:
        "Đáp án đúng: Khoảng 2,4 tỷ năm trước. Sự kiện Oxy hóa Lớn đánh dấu sự gia tăng đáng kể của oxy tự do trong khí quyển Trái Đất.",
    },

    {
      id: "biology-b06-132",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sự gia tăng oxy trong khí quyển tạo điều kiện quan trọng cho quá trình nào?",
      answers: [
        "Hô hấp hiếu khí hiệu quả",
        "Loại bỏ hoàn toàn trao đổi chất",
        "Ngăn sự sống phát triển",
        "Ngăn tế bào sử dụng năng lượng",
      ],
      correctAnswer:
        "Hô hấp hiếu khí hiệu quả",
      explanation:
        "Đáp án đúng: Hô hấp hiếu khí hiệu quả. Oxy cho phép nhiều sinh vật khai thác năng lượng từ chất hữu cơ với hiệu suất cao hơn thông qua hô hấp hiếu khí.",
    },

    /* =====================================================
       TẾ BÀO NHÂN THỰC
    ===================================================== */

    {
      id: "biology-b06-133",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Tế bào nhân thực khác tế bào nhân sơ ở đặc điểm nổi bật nào?",
      answers: [
        "Có nhân được bao bởi màng",
        "Không có DNA",
        "Không có màng tế bào",
        "Không thực hiện trao đổi chất",
      ],
      correctAnswer:
        "Có nhân được bao bởi màng",
      explanation:
        "Đáp án đúng: Có nhân được bao bởi màng. Tế bào nhân thực còn có nhiều bào quan có màng như ty thể và ở thực vật có lục lạp.",
    },

    {
      id: "biology-b06-134",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Thuyết nội cộng sinh giải thích nguồn gốc của những bào quan nào?",
      answers: [
        "Ty thể và lục lạp",
        "Ribosome và nhiễm sắc thể",
        "Màng tế bào và thành tế bào",
        "Không bào và nhân con",
      ],
      correctAnswer:
        "Ty thể và lục lạp",
      explanation:
        "Đáp án đúng: Ty thể và lục lạp. Thuyết nội cộng sinh cho rằng tổ tiên của các bào quan này từng là vi khuẩn sống tự do và sau đó sống cộng sinh bên trong tế bào chủ.",
    },

    {
      id: "biology-b06-135",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Đặc điểm nào của ty thể hỗ trợ thuyết nội cộng sinh?",
      answers: [
        "Có DNA riêng và ribosome riêng",
        "Không có màng",
        "Không chứa bất kỳ gene nào",
        "Chỉ xuất hiện ngoài tế bào",
      ],
      correctAnswer:
        "Có DNA riêng và ribosome riêng",
      explanation:
        "Đáp án đúng: Có DNA riêng và ribosome riêng. Ty thể còn phân chia theo cơ chế tương tự phân đôi và có nhiều đặc điểm liên hệ với tổ tiên vi khuẩn.",
    },

    {
      id: "biology-b06-136",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Theo thuyết nội cộng sinh, lục lạp có nguồn gốc gần nhất từ nhóm nào?",
      answers: [
        "Vi khuẩn lam cổ đại",
        "Nấm",
        "Virus",
        "Động vật nguyên sinh ăn thịt",
      ],
      correctAnswer:
        "Vi khuẩn lam cổ đại",
      explanation:
        "Đáp án đúng: Vi khuẩn lam cổ đại. Tổ tiên của lục lạp được cho là các vi khuẩn quang hợp được tế bào nhân thực tổ tiên tiếp nhận và duy trì trong mối quan hệ nội cộng sinh.",
    },

    /* =====================================================
       ĐA BÀO VÀ BÙNG NỔ CAMBRI
    ===================================================== */

    {
      id: "biology-b06-137",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sinh vật đa bào có lợi thế quan trọng nào so với một tế bào đơn lẻ?",
      answers: [
        "Các tế bào có thể chuyên hóa để thực hiện những chức năng khác nhau",
        "Không cần năng lượng",
        "Không cần sinh sản",
        "Không cần DNA",
      ],
      correctAnswer:
        "Các tế bào có thể chuyên hóa để thực hiện những chức năng khác nhau",
      explanation:
        "Đáp án đúng: Các tế bào có thể chuyên hóa để thực hiện những chức năng khác nhau. Sự phân công chức năng giữa các tế bào cho phép hình thành mô, cơ quan và cơ thể phức tạp.",
    },

    {
      id: "biology-b06-138",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Bùng nổ Cambri bắt đầu khoảng bao nhiêu triệu năm trước?",
      answers: [
        "Khoảng 541 triệu năm trước",
        "Khoảng 66 triệu năm trước",
        "Khoảng 10 triệu năm trước",
        "Khoảng 4 triệu năm trước",
      ],
      correctAnswer:
        "Khoảng 541 triệu năm trước",
      explanation:
        "Đáp án đúng: Khoảng 541 triệu năm trước. Giai đoạn đầu kỷ Cambri chứng kiến sự đa dạng hóa mạnh của nhiều nhóm động vật trong hồ sơ hóa thạch.",
    },

    {
      id: "biology-b06-139",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Bùng nổ Cambri nổi bật bởi hiện tượng nào?",
      answers: [
        "Sự đa dạng hóa nhanh của nhiều nhóm động vật",
        "Sự xuất hiện đầu tiên của Trái Đất",
        "Sự tuyệt chủng của mọi sinh vật biển",
        "Sự xuất hiện đầu tiên của con người",
      ],
      correctAnswer:
        "Sự đa dạng hóa nhanh của nhiều nhóm động vật",
      explanation:
        "Đáp án đúng: Sự đa dạng hóa nhanh của nhiều nhóm động vật. Trong khoảng thời gian địa chất tương đối ngắn, nhiều dạng cơ thể động vật trở nên rõ ràng trong hồ sơ hóa thạch.",
    },

    {
      id: "biology-b06-140",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Trong phần lớn giai đoạn đầu của lịch sử sự sống, sinh vật chủ yếu sống ở đâu?",
      answers: [
        "Trong môi trường nước",
        "Trên đỉnh núi",
        "Trong sa mạc",
        "Trong không khí",
      ],
      correctAnswer:
        "Trong môi trường nước",
      explanation:
        "Đáp án đúng: Trong môi trường nước. Các đại dương là môi trường chính của sự sống trong phần lớn lịch sử ban đầu trước khi sinh vật mở rộng mạnh lên đất liền.",
    },

    /* =====================================================
       CHINH PHỤC ĐẤT LIỀN
    ===================================================== */

    {
      id: "biology-b06-141",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Nhóm sinh vật nào đóng vai trò quan trọng trong việc tạo nên các hệ sinh thái trên cạn ban đầu?",
      answers: [
        "Thực vật",
        "Cá voi",
        "Cá mập",
        "Sứa",
      ],
      correctAnswer: "Thực vật",
      explanation:
        "Đáp án đúng: Thực vật. Sự phát triển của thực vật trên cạn góp phần tạo nguồn thức ăn, nơi sống và làm thay đổi đất cũng như khí quyển.",
    },

    {
      id: "biology-b06-142",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Một thách thức lớn đối với thực vật khi chuyển từ môi trường nước lên cạn là gì?",
      answers: [
        "Hạn chế mất nước",
        "Không còn ánh sáng",
        "Không còn carbon dioxide",
        "Không còn trọng lực",
      ],
      correctAnswer:
        "Hạn chế mất nước",
      explanation:
        "Đáp án đúng: Hạn chế mất nước. Thực vật trên cạn đã tiến hóa nhiều đặc điểm như lớp cutin, khí khổng và hệ thống dẫn để thích nghi với môi trường mới.",
    },

    {
      id: "biology-b06-143",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Động vật có xương sống đầu tiên tiến hóa khả năng di chuyển bằng các chi trên cạn có nguồn gốc từ nhóm nào?",
      answers: [
        "Cá có vây thùy",
        "Chim",
        "Động vật có vú",
        "Côn trùng",
      ],
      correctAnswer:
        "Cá có vây thùy",
      explanation:
        "Đáp án đúng: Cá có vây thùy. Một nhánh cá vây thùy cổ đại đã tiến hóa các cấu trúc chi và nhiều đặc điểm khác dẫn tới những động vật bốn chi đầu tiên.",
    },

    {
      id: "biology-b06-144",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Lưỡng cư hiện đại thường vẫn phụ thuộc vào nước đặc biệt trong hoạt động nào?",
      answers: [
        "Sinh sản",
        "Tạo xương",
        "Tuần hoàn máu",
        "Tạo tế bào",
      ],
      correctAnswer: "Sinh sản",
      explanation:
        "Đáp án đúng: Sinh sản. Nhiều loài lưỡng cư đẻ trứng trong nước và có giai đoạn ấu trùng sống dưới nước.",
    },

    {
      id: "biology-b06-145",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Trứng có màng ối là một đổi mới tiến hóa quan trọng vì giúp động vật có xương sống làm gì?",
      answers: [
        "Sinh sản ít phụ thuộc trực tiếp vào môi trường nước",
        "Không cần hô hấp",
        "Không cần thức ăn",
        "Sống vĩnh viễn",
      ],
      correctAnswer:
        "Sinh sản ít phụ thuộc trực tiếp vào môi trường nước",
      explanation:
        "Đáp án đúng: Sinh sản ít phụ thuộc trực tiếp vào môi trường nước. Trứng có màng ối tạo môi trường bảo vệ phôi và là một đổi mới quan trọng trong quá trình thích nghi với đời sống trên cạn.",
    },

    /* =====================================================
       BÒ SÁT - KHỦNG LONG - CHIM - THÚ
    ===================================================== */

    {
      id: "biology-b06-146",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Khủng long thuộc nhóm động vật có xương sống nào?",
      answers: [
        "Bò sát thuộc nhóm archosaur",
        "Lưỡng cư",
        "Cá",
        "Động vật có vú",
      ],
      correctAnswer:
        "Bò sát thuộc nhóm archosaur",
      explanation:
        "Đáp án đúng: Bò sát thuộc nhóm archosaur. Khủng long thuộc một nhánh của Archosauria, nhóm cũng bao gồm cá sấu và chim trong cây tiến hóa rộng hơn.",
    },

    {
      id: "biology-b06-147",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Khủng long xuất hiện lần đầu trong đại địa chất nào?",
      answers: [
        "Đại Trung Sinh",
        "Đại Tân Sinh",
        "Đại Thái Cổ",
        "Đại Nguyên Sinh",
      ],
      correctAnswer: "Đại Trung Sinh",
      explanation:
        "Đáp án đúng: Đại Trung Sinh. Những khủng long đầu tiên xuất hiện trong kỷ Trias và sau đó trở nên rất đa dạng trong kỷ Jura và Phấn Trắng.",
    },

    {
      id: "biology-b06-148",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Theo bằng chứng tiến hóa hiện đại, chim có nguồn gốc từ nhóm nào?",
      answers: [
        "Khủng long chân thú",
        "Thằn lằn hiện đại",
        "Cá mập",
        "Lưỡng cư",
      ],
      correctAnswer:
        "Khủng long chân thú",
      explanation:
        "Đáp án đúng: Khủng long chân thú. Nhiều bằng chứng hóa thạch và giải phẫu cho thấy chim là hậu duệ của một nhánh khủng long theropod có lông vũ.",
    },

    {
      id: "biology-b06-149",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Nhận định nào chính xác nhất về mối quan hệ giữa chim hiện đại và khủng long?",
      answers: [
        "Chim là một nhánh khủng long còn tồn tại đến ngày nay",
        "Chim không có quan hệ với khủng long",
        "Khủng long tiến hóa từ chim hiện đại",
        "Mọi loài khủng long đều biến thành chim",
      ],
      correctAnswer:
        "Chim là một nhánh khủng long còn tồn tại đến ngày nay",
      explanation:
        "Đáp án đúng: Chim là một nhánh khủng long còn tồn tại đến ngày nay. Trong phân loại phát sinh hiện đại, chim nằm bên trong nhánh Dinosauria và là hậu duệ sống sót của khủng long chân thú.",
    },

    {
      id: "biology-b06-150",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sau sự tuyệt chủng của khủng long không phải chim khoảng 66 triệu năm trước, nhóm động vật nào đã đa dạng hóa mạnh trong Đại Tân Sinh?",
      answers: [
        "Động vật có vú",
        "Trilobite",
        "Khủng long không phải chim",
        "Ammonite",
      ],
      correctAnswer:
        "Động vật có vú",
      explanation:
        "Đáp án đúng: Động vật có vú. Sau sự kiện tuyệt chủng cuối kỷ Phấn Trắng, nhiều ổ sinh thái được giải phóng, tạo điều kiện để động vật có vú đa dạng hóa mạnh về kích thước, hình dạng và lối sống.",
    },

        /* =====================================================
       TIẾN HÓA ĐỘNG VẬT CÓ VÚ - LINH TRƯỞNG
       TIẾN HÓA LOÀI NGƯỜI - HOMO SAPIENS
       ĐỊA SINH HỌC - BỨC XẠ THÍCH NGHI
       ĐA DẠNG SINH HỌC - BẢO TỒN
       biology-b06-151 → biology-b06-200
    ===================================================== */

    {
      id: "biology-b06-151",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Đặc điểm nổi bật nào được dùng để nhận biết động vật có vú?",
      answers: [
        "Con cái có tuyến sữa",
        "Tất cả đều đẻ trứng",
        "Tất cả đều sống trên cạn",
        "Tất cả đều biết bay",
      ],
      correctAnswer: "Con cái có tuyến sữa",
      explanation:
        "Đáp án đúng: Con cái có tuyến sữa. Tuyến sữa tạo sữa để nuôi con là một trong những đặc điểm đặc trưng quan trọng của lớp Thú.",
    },

    {
      id: "biology-b06-152",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Động vật có vú đầu tiên xuất hiện từ thời kỳ nào?",
      answers: [
        "Đại Trung Sinh",
        "Đại Tân Sinh",
        "Kỷ Cambri",
        "Thời hiện đại",
      ],
      correctAnswer: "Đại Trung Sinh",
      explanation:
        "Đáp án đúng: Đại Trung Sinh. Những động vật có vú đầu tiên xuất hiện từ hơn 200 triệu năm trước và sống cùng thời với khủng long.",
    },

    {
      id: "biology-b06-153",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Động vật có vú đã tồn tại trước hay sau sự tuyệt chủng của khủng long không phải chim?",
      answers: [
        "Đã tồn tại từ trước",
        "Chỉ xuất hiện sau đó",
        "Xuất hiện đúng ngày xảy ra tuyệt chủng",
        "Không sống cùng thời với bất kỳ khủng long nào",
      ],
      correctAnswer: "Đã tồn tại từ trước",
      explanation:
        "Đáp án đúng: Đã tồn tại từ trước. Động vật có vú đã xuất hiện từ Đại Trung Sinh nhưng đa dạng hóa mạnh sau sự tuyệt chủng cuối kỷ Phấn Trắng.",
    },

    {
      id: "biology-b06-154",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sự đa dạng hóa mạnh của động vật có vú sau khoảng 66 triệu năm trước có liên quan đến điều gì?",
      answers: [
        "Nhiều ổ sinh thái được giải phóng sau sự tuyệt chủng lớn",
        "Mọi loài thực vật biến mất",
        "Trái Đất mất trọng lực",
        "Động vật có vú ngừng cạnh tranh",
      ],
      correctAnswer:
        "Nhiều ổ sinh thái được giải phóng sau sự tuyệt chủng lớn",
      explanation:
        "Đáp án đúng: Nhiều ổ sinh thái được giải phóng sau sự tuyệt chủng lớn. Điều này tạo cơ hội để nhiều dòng động vật có vú mở rộng và thích nghi với các lối sống khác nhau.",
    },

    {
      id: "biology-b06-155",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Cá voi được xếp vào nhóm động vật nào?",
      answers: [
        "Động vật có vú",
        "Cá",
        "Lưỡng cư",
        "Bò sát",
      ],
      correctAnswer: "Động vật có vú",
      explanation:
        "Đáp án đúng: Động vật có vú. Cá voi hô hấp bằng phổi, con cái tiết sữa nuôi con và có nhiều đặc điểm giải phẫu đặc trưng của động vật có vú.",
    },

    {
      id: "biology-b06-156",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Dơi là nhóm động vật có vú đặc biệt vì khả năng nào?",
      answers: [
        "Bay chủ động",
        "Quang hợp",
        "Hô hấp bằng mang",
        "Không có xương",
      ],
      correctAnswer: "Bay chủ động",
      explanation:
        "Đáp án đúng: Bay chủ động. Dơi là nhóm động vật có vú duy nhất có khả năng bay chủ động thực sự bằng đôi cánh được biến đổi từ chi trước.",
    },

    {
      id: "biology-b06-157",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Thú mỏ vịt có đặc điểm sinh sản đặc biệt nào?",
      answers: [
        "Đẻ trứng",
        "Sinh sản bằng bào tử",
        "Phân đôi cơ thể",
        "Không sinh sản hữu tính",
      ],
      correctAnswer: "Đẻ trứng",
      explanation:
        "Đáp án đúng: Đẻ trứng. Thú mỏ vịt thuộc nhóm thú đơn huyệt, một nhánh động vật có vú vẫn duy trì hình thức sinh sản bằng trứng.",
    },

    {
      id: "biology-b06-158",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Kangaroo thuộc nhóm động vật có vú nào?",
      answers: [
        "Thú có túi",
        "Thú đơn huyệt",
        "Linh trưởng",
        "Thú biển",
      ],
      correctAnswer: "Thú có túi",
      explanation:
        "Đáp án đúng: Thú có túi. Con non của nhiều loài thú có túi sinh ra ở giai đoạn phát triển sớm và tiếp tục phát triển trong túi của con mẹ.",
    },

    /* =====================================================
       LINH TRƯỞNG
    ===================================================== */

    {
      id: "biology-b06-159",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Con người thuộc bộ động vật nào?",
      answers: [
        "Linh trưởng",
        "Gặm nhấm",
        "Ăn thịt",
        "Guốc chẵn",
      ],
      correctAnswer: "Linh trưởng",
      explanation:
        "Đáp án đúng: Linh trưởng. Con người thuộc bộ Primates cùng với các loài vượn, khỉ, vượn cáo và nhiều nhóm linh trưởng khác.",
    },

    {
      id: "biology-b06-160",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Đặc điểm nào phổ biến ở nhiều loài linh trưởng?",
      answers: [
        "Bàn tay có khả năng cầm nắm",
        "Có mang để hô hấp",
        "Không có não",
        "Có sáu chân",
      ],
      correctAnswer:
        "Bàn tay có khả năng cầm nắm",
      explanation:
        "Đáp án đúng: Bàn tay có khả năng cầm nắm. Nhiều linh trưởng có bàn tay linh hoạt, móng thay cho vuốt ở nhiều ngón và thị giác phát triển.",
    },

    {
      id: "biology-b06-161",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Mắt hướng về phía trước ở nhiều linh trưởng giúp tăng khả năng nào?",
      answers: [
        "Nhận biết chiều sâu",
        "Hô hấp dưới nước",
        "Quang hợp",
        "Nghe siêu âm",
      ],
      correctAnswer: "Nhận biết chiều sâu",
      explanation:
        "Đáp án đúng: Nhận biết chiều sâu. Trường nhìn chồng lấp của hai mắt hỗ trợ thị giác lập thể và giúp ước lượng khoảng cách.",
    },

    {
      id: "biology-b06-162",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Con người thuộc họ nào trong phân loại sinh học?",
      answers: [
        "Hominidae",
        "Felidae",
        "Canidae",
        "Bovidae",
      ],
      correctAnswer: "Hominidae",
      explanation:
        "Đáp án đúng: Hominidae. Họ Người bao gồm người hiện đại và các loài vượn lớn như tinh tinh, bonobo, gorilla và orangutan.",
    },

    {
      id: "biology-b06-163",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Loài linh trưởng hiện đại nào có quan hệ tiến hóa gần nhất với con người?",
      answers: [
        "Tinh tinh và bonobo",
        "Vượn cáo",
        "Khỉ đuôi sóc",
        "Khỉ đầu chó",
      ],
      correctAnswer: "Tinh tinh và bonobo",
      explanation:
        "Đáp án đúng: Tinh tinh và bonobo. Các bằng chứng di truyền cho thấy người chia sẻ tổ tiên chung gần đây nhất với nhánh bao gồm tinh tinh và bonobo.",
    },

    {
      id: "biology-b06-164",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Con người có tiến hóa trực tiếp từ tinh tinh hiện đại không?",
      answers: [
        "Không, hai dòng có tổ tiên chung trong quá khứ",
        "Có, tinh tinh hiện đại trực tiếp biến thành người",
        "Có, nhưng chỉ trong vài nghìn năm",
        "Không, vì hai nhóm hoàn toàn không liên quan",
      ],
      correctAnswer:
        "Không, hai dòng có tổ tiên chung trong quá khứ",
      explanation:
        "Đáp án đúng: Không, hai dòng có tổ tiên chung trong quá khứ. Người và tinh tinh hiện đại là các nhánh tiến hóa riêng biệt phát sinh từ một tổ tiên chung.",
    },

    /* =====================================================
       TIẾN HÓA LOÀI NGƯỜI
    ===================================================== */

    {
      id: "biology-b06-165",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Đặc điểm vận động nổi bật của dòng tiến hóa người là gì?",
      answers: [
        "Đi bằng hai chân",
        "Bay bằng cánh",
        "Bơi bằng mang",
        "Di chuyển bằng sáu chân",
      ],
      correctAnswer: "Đi bằng hai chân",
      explanation:
        "Đáp án đúng: Đi bằng hai chân. Khả năng đi thẳng thường xuyên bằng hai chân là một trong những đặc điểm quan trọng xuất hiện sớm trong dòng tiến hóa dẫn tới con người.",
    },

    {
      id: "biology-b06-166",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Việc đi bằng hai chân có thể mang lại lợi thế nào cho tổ tiên loài người?",
      answers: [
        "Giải phóng hai tay cho nhiều hoạt động khác",
        "Làm mất hoàn toàn nhu cầu ăn uống",
        "Cho phép bay",
        "Cho phép hô hấp dưới nước",
      ],
      correctAnswer:
        "Giải phóng hai tay cho nhiều hoạt động khác",
      explanation:
        "Đáp án đúng: Giải phóng hai tay cho nhiều hoạt động khác. Hai tay có thể được sử dụng để mang thức ăn, chăm sóc con non và về sau thao tác công cụ ngày càng hiệu quả.",
    },

    {
      id: "biology-b06-167",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Australopithecus là tên của nhóm nào?",
      answers: [
        "Một nhóm hominin cổ đại",
        "Một nhóm khủng long",
        "Một nhóm cá cổ",
        "Một nhóm thực vật",
      ],
      correctAnswer:
        "Một nhóm hominin cổ đại",
      explanation:
        "Đáp án đúng: Một nhóm hominin cổ đại. Các loài Australopithecus sống ở châu Phi và có nhiều đặc điểm liên quan đến khả năng đi bằng hai chân.",
    },

    {
      id: "biology-b06-168",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hóa thạch nổi tiếng có biệt danh 'Lucy' thuộc loài nào?",
      answers: [
        "Australopithecus afarensis",
        "Homo sapiens",
        "Homo neanderthalensis",
        "Tyrannosaurus rex",
      ],
      correctAnswer:
        "Australopithecus afarensis",
      explanation:
        "Đáp án đúng: Australopithecus afarensis. Lucy là bộ xương hóa thạch nổi tiếng được phát hiện tại Ethiopia và có niên đại khoảng 3,2 triệu năm.",
    },

    {
      id: "biology-b06-169",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Chi của người hiện đại có tên khoa học là gì?",
      answers: [
        "Homo",
        "Pan",
        "Gorilla",
        "Pongo",
      ],
      correctAnswer: "Homo",
      explanation:
        "Đáp án đúng: Homo. Người hiện đại thuộc chi Homo, một dòng hominin bao gồm nhiều loài đã tuyệt chủng trong quá khứ.",
    },

    {
      id: "biology-b06-170",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Homo habilis thường được biết đến với mối liên hệ nào?",
      answers: [
        "Các công cụ đá cổ",
        "Xây kim tự tháp",
        "Phát minh chữ viết",
        "Thuần hóa ngựa",
      ],
      correctAnswer:
        "Các công cụ đá cổ",
      explanation:
        "Đáp án đúng: Các công cụ đá cổ. Homo habilis thường được liên hệ với các công cụ đá Oldowan, dù việc chế tạo công cụ không nhất thiết chỉ giới hạn ở loài này.",
    },

    {
      id: "biology-b06-171",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Homo erectus nổi bật trong lịch sử tiến hóa người bởi đặc điểm nào?",
      answers: [
        "Là một trong những hominin đầu tiên mở rộng mạnh ra ngoài châu Phi",
        "Là loài người đầu tiên biết viết",
        "Là tổ tiên của khủng long",
        "Chỉ sống ở Nam Mỹ",
      ],
      correctAnswer:
        "Là một trong những hominin đầu tiên mở rộng mạnh ra ngoài châu Phi",
      explanation:
        "Đáp án đúng: Là một trong những hominin đầu tiên mở rộng mạnh ra ngoài châu Phi. Hóa thạch Homo erectus và các dạng gần gũi đã được tìm thấy ở nhiều khu vực của châu Phi và Á-Âu.",
    },

    {
      id: "biology-b06-172",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Việc kiểm soát và sử dụng lửa mang lại lợi ích quan trọng nào cho người cổ?",
      answers: [
        "Nấu thức ăn, sưởi ấm và bảo vệ",
        "Loại bỏ hoàn toàn nhu cầu ngủ",
        "Tạo ra oxy vô hạn",
        "Ngăn mọi bệnh tật",
      ],
      correctAnswer:
        "Nấu thức ăn, sưởi ấm và bảo vệ",
      explanation:
        "Đáp án đúng: Nấu thức ăn, sưởi ấm và bảo vệ. Việc sử dụng lửa là một bước tiến quan trọng trong đời sống của các quần thể người cổ.",
    },

    {
      id: "biology-b06-173",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Tên khoa học của người hiện đại là gì?",
      answers: [
        "Homo sapiens",
        "Homo erectus",
        "Australopithecus afarensis",
        "Pan troglodytes",
      ],
      correctAnswer: "Homo sapiens",
      explanation:
        "Đáp án đúng: Homo sapiens. Đây là loài người duy nhất còn tồn tại đến ngày nay.",
    },

    {
      id: "biology-b06-174",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Bằng chứng hóa thạch và di truyền hiện nay cho thấy Homo sapiens có nguồn gốc ban đầu chủ yếu ở đâu?",
      answers: [
        "Châu Phi",
        "Nam Cực",
        "Bắc Mỹ",
        "Australia",
      ],
      correctAnswer: "Châu Phi",
      explanation:
        "Đáp án đúng: Châu Phi. Các bằng chứng hiện có cho thấy Homo sapiens xuất hiện ở châu Phi trước khi các quần thể mở rộng ra nhiều khu vực khác trên thế giới.",
    },

    {
      id: "biology-b06-175",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Homo sapiens xuất hiện cách đây khoảng bao lâu?",
      answers: [
        "Khoảng 300.000 năm",
        "Khoảng 3 triệu năm",
        "Khoảng 66 triệu năm",
        "Khoảng 500 triệu năm",
      ],
      correctAnswer:
        "Khoảng 300.000 năm",
      explanation:
        "Đáp án đúng: Khoảng 300.000 năm. Những hóa thạch Homo sapiens cổ được biết đến có niên đại vào khoảng vài trăm nghìn năm.",
    },

    {
      id: "biology-b06-176",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Người Neanderthal chủ yếu từng sinh sống ở khu vực nào?",
      answers: [
        "Châu Âu và Tây Á",
        "Nam Cực",
        "Australia",
        "Nam Mỹ",
      ],
      correctAnswer:
        "Châu Âu và Tây Á",
      explanation:
        "Đáp án đúng: Châu Âu và Tây Á. Người Neanderthal thích nghi với nhiều môi trường tại khu vực Á-Âu trong thời kỳ Pleistocene.",
    },

    {
      id: "biology-b06-177",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Dữ liệu DNA cho thấy Homo sapiens và người Neanderthal từng có hiện tượng nào?",
      answers: [
        "Giao phối và trao đổi gene",
        "Không bao giờ tiếp xúc",
        "Thuộc hai giới sinh vật khác nhau",
        "Không có bất kỳ tổ tiên chung nào",
      ],
      correctAnswer:
        "Giao phối và trao đổi gene",
      explanation:
        "Đáp án đúng: Giao phối và trao đổi gene. Nhiều người hiện đại có nguồn gốc ngoài châu Phi mang một tỷ lệ nhỏ DNA có nguồn gốc từ người Neanderthal.",
    },

    {
      id: "biology-b06-178",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Denisovan được biết đến chủ yếu nhờ loại bằng chứng nào?",
      answers: [
        "Hóa thạch hạn chế kết hợp với dữ liệu DNA cổ",
        "Các văn bản do họ viết",
        "Kim tự tháp của họ",
        "Các thành phố hiện đại",
      ],
      correctAnswer:
        "Hóa thạch hạn chế kết hợp với dữ liệu DNA cổ",
      explanation:
        "Đáp án đúng: Hóa thạch hạn chế kết hợp với dữ liệu DNA cổ. Phân tích di truyền từ các di cốt đã giúp nhận diện Denisovan như một nhóm người cổ riêng biệt.",
    },

    {
      id: "biology-b06-179",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Tiến hóa của loài người được mô tả chính xác nhất theo mô hình nào?",
      answers: [
        "Một cây phân nhánh gồm nhiều dòng hominin",
        "Một đường thẳng đơn giản từ khỉ hiện đại đến người",
        "Mọi loài người cổ xuất hiện cùng lúc",
        "Chỉ có Homo sapiens từng tồn tại",
      ],
      correctAnswer:
        "Một cây phân nhánh gồm nhiều dòng hominin",
      explanation:
        "Đáp án đúng: Một cây phân nhánh gồm nhiều dòng hominin. Nhiều loài người cổ từng cùng tồn tại và lịch sử tiến hóa người phức tạp hơn một chuỗi tuyến tính đơn giản.",
    },

    {
      id: "biology-b06-180",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hiện nay còn bao nhiêu loài thuộc chi Homo tồn tại?",
      answers: [
        "Một loài",
        "Hai loài",
        "Năm loài",
        "Mười loài",
      ],
      correctAnswer: "Một loài",
      explanation:
        "Đáp án đúng: Một loài. Homo sapiens là loài duy nhất thuộc chi Homo còn tồn tại hiện nay.",
    },

    /* =====================================================
       ĐỊA SINH HỌC - DARWIN - BỨC XẠ THÍCH NGHI
    ===================================================== */

    {
      id: "biology-b06-181",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Địa sinh học nghiên cứu chủ yếu điều gì?",
      answers: [
        "Sự phân bố của sinh vật theo không gian và thời gian",
        "Chỉ cấu tạo tế bào",
        "Chỉ phản ứng hóa học",
        "Chỉ chuyển động hành tinh",
      ],
      correctAnswer:
        "Sự phân bố của sinh vật theo không gian và thời gian",
      explanation:
        "Đáp án đúng: Sự phân bố của sinh vật theo không gian và thời gian. Địa sinh học giúp giải thích cách lịch sử địa chất, tiến hóa và môi trường ảnh hưởng đến sự phân bố của các loài.",
    },

    {
      id: "biology-b06-182",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sự phân bố của các loài trên các đảo thường cung cấp bằng chứng quan trọng cho quá trình nào?",
      answers: [
        "Tiến hóa và hình thành loài",
        "Quang hợp duy nhất",
        "Nguyên phân duy nhất",
        "Hô hấp tế bào duy nhất",
      ],
      correctAnswer:
        "Tiến hóa và hình thành loài",
      explanation:
        "Đáp án đúng: Tiến hóa và hình thành loài. Quần thể bị cô lập trên đảo có thể tiến hóa độc lập và hình thành các đặc điểm khác với quần thể tổ tiên.",
    },

    {
      id: "biology-b06-183",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Quần đảo nào gắn liền với những quan sát nổi tiếng của Charles Darwin?",
      answers: [
        "Galápagos",
        "Hawaii",
        "Maldives",
        "Canary",
      ],
      correctAnswer: "Galápagos",
      explanation:
        "Đáp án đúng: Galápagos. Những quan sát của Charles Darwin về sinh vật tại quần đảo Galápagos góp phần quan trọng vào sự phát triển tư tưởng của ông về tiến hóa bằng chọn lọc tự nhiên.",
    },

    {
      id: "biology-b06-184",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Các loài chim sẻ Darwin ở Galápagos nổi tiếng vì sự khác biệt rõ rệt ở đặc điểm nào?",
      answers: [
        "Hình dạng và kích thước mỏ",
        "Số lượng cánh",
        "Số lượng mắt",
        "Có hoặc không có DNA",
      ],
      correctAnswer:
        "Hình dạng và kích thước mỏ",
      explanation:
        "Đáp án đúng: Hình dạng và kích thước mỏ. Các dạng mỏ khác nhau liên quan đến việc khai thác những nguồn thức ăn khác nhau.",
    },

    {
      id: "biology-b06-185",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Một loài tổ tiên phân hóa thành nhiều loài thích nghi với các ổ sinh thái khác nhau là hiện tượng gì?",
      answers: [
        "Bức xạ thích nghi",
        "Nguyên phân",
        "Phiên mã",
        "Thụ tinh",
      ],
      correctAnswer: "Bức xạ thích nghi",
      explanation:
        "Đáp án đúng: Bức xạ thích nghi. Quá trình này tạo ra nhiều dòng hậu duệ từ một tổ tiên chung khi chúng thích nghi với các điều kiện sinh thái khác nhau.",
    },

    {
      id: "biology-b06-186",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Bức xạ thích nghi thường được thúc đẩy khi nào?",
      answers: [
        "Xuất hiện nhiều ổ sinh thái chưa được khai thác",
        "Mọi môi trường trở nên hoàn toàn giống nhau",
        "Không còn biến dị di truyền",
        "Sinh sản ngừng hoàn toàn",
      ],
      correctAnswer:
        "Xuất hiện nhiều ổ sinh thái chưa được khai thác",
      explanation:
        "Đáp án đúng: Xuất hiện nhiều ổ sinh thái chưa được khai thác. Các quần thể có thể phân hóa để khai thác những nguồn tài nguyên và điều kiện sống khác nhau.",
    },

    {
      id: "biology-b06-187",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Sự tồn tại của nhiều loài đặc hữu trên các đảo xa thường liên quan mạnh đến yếu tố nào?",
      answers: [
        "Cách ly địa lý lâu dài",
        "Dòng gene liên tục rất mạnh",
        "Không có chọn lọc tự nhiên",
        "Không có sinh sản",
      ],
      correctAnswer:
        "Cách ly địa lý lâu dài",
      explanation:
        "Đáp án đúng: Cách ly địa lý lâu dài. Sự cô lập hạn chế dòng gene và tạo điều kiện cho các quần thể trên đảo tiến hóa theo hướng riêng.",
    },

    {
      id: "biology-b06-188",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Loài đặc hữu là loài có đặc điểm nào?",
      answers: [
        "Chỉ phân bố tự nhiên trong một khu vực địa lý nhất định",
        "Có mặt tự nhiên ở mọi nơi trên Trái Đất",
        "Luôn là loài đã tuyệt chủng",
        "Không có môi trường sống",
      ],
      correctAnswer:
        "Chỉ phân bố tự nhiên trong một khu vực địa lý nhất định",
      explanation:
        "Đáp án đúng: Chỉ phân bố tự nhiên trong một khu vực địa lý nhất định. Các đảo và khu vực bị cô lập thường có tỷ lệ loài đặc hữu cao.",
    },

    /* =====================================================
       ĐA DẠNG SINH HỌC
    ===================================================== */

    {
      id: "biology-b06-189",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Đa dạng sinh học thường được xem xét ở những cấp độ chính nào?",
      answers: [
        "Di truyền, loài và hệ sinh thái",
        "Chỉ cá thể",
        "Chỉ tế bào và mô",
        "Chỉ động vật và thực vật",
      ],
      correctAnswer:
        "Di truyền, loài và hệ sinh thái",
      explanation:
        "Đáp án đúng: Di truyền, loài và hệ sinh thái. Ba cấp độ này phản ánh sự phong phú của gene, số lượng và thành phần loài cũng như sự đa dạng của các hệ sinh thái.",
    },

    {
      id: "biology-b06-190",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Đa dạng di truyền là sự đa dạng của yếu tố nào?",
      answers: [
        "Các gene và allele trong quần thể hoặc loài",
        "Các hành tinh",
        "Các loại đá",
        "Các tầng khí quyển",
      ],
      correctAnswer:
        "Các gene và allele trong quần thể hoặc loài",
      explanation:
        "Đáp án đúng: Các gene và allele trong quần thể hoặc loài. Đa dạng di truyền tạo nguồn biến dị giúp quần thể có khả năng thích nghi với những thay đổi của môi trường.",
    },

    {
      id: "biology-b06-191",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Đa dạng loài phản ánh chủ yếu điều gì?",
      answers: [
        "Sự phong phú và thành phần các loài trong một khu vực",
        "Chỉ số lượng gene của một cá thể",
        "Chỉ số lượng tế bào",
        "Chỉ nhiệt độ môi trường",
      ],
      correctAnswer:
        "Sự phong phú và thành phần các loài trong một khu vực",
      explanation:
        "Đáp án đúng: Sự phong phú và thành phần các loài trong một khu vực. Đây là một trong những cấp độ quan trọng của đa dạng sinh học.",
    },

    {
      id: "biology-b06-192",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Đa dạng hệ sinh thái đề cập đến điều gì?",
      answers: [
        "Sự phong phú của các kiểu hệ sinh thái và môi trường sống",
        "Chỉ sự khác nhau giữa các gene",
        "Chỉ số lượng động vật",
        "Chỉ số lượng thực vật",
      ],
      correctAnswer:
        "Sự phong phú của các kiểu hệ sinh thái và môi trường sống",
      explanation:
        "Đáp án đúng: Sự phong phú của các kiểu hệ sinh thái và môi trường sống. Rừng, đồng cỏ, đất ngập nước, rạn san hô và nhiều hệ sinh thái khác tạo nên sự đa dạng ở cấp độ này.",
    },

    {
      id: "biology-b06-193",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Đa dạng di truyền thấp có thể khiến một quần thể gặp nguy cơ nào?",
      answers: [
        "Khả năng thích nghi với thay đổi môi trường có thể giảm",
        "Luôn tiến hóa nhanh hơn",
        "Không bao giờ mắc bệnh",
        "Trở thành loài mới ngay lập tức",
      ],
      correctAnswer:
        "Khả năng thích nghi với thay đổi môi trường có thể giảm",
      explanation:
        "Đáp án đúng: Khả năng thích nghi với thay đổi môi trường có thể giảm. Quần thể có ít biến dị di truyền thường có ít lựa chọn hơn khi đối mặt với dịch bệnh hoặc biến đổi môi trường.",
    },

    /* =====================================================
       BẢO TỒN SINH HỌC
    ===================================================== */

    {
      id: "biology-b06-194",
      category: "biology",
      topic: "ecology",
      difficulty: "easy",
      question:
        "Một trong những nguyên nhân lớn nhất làm suy giảm đa dạng sinh học hiện nay là gì?",
      answers: [
        "Mất và suy thoái môi trường sống",
        "Nguyên phân",
        "Quang hợp",
        "Hô hấp tế bào",
      ],
      correctAnswer:
        "Mất và suy thoái môi trường sống",
      explanation:
        "Đáp án đúng: Mất và suy thoái môi trường sống. Phá rừng, chuyển đổi đất, đô thị hóa và nhiều hoạt động khác có thể làm mất nơi cư trú của sinh vật.",
    },

    {
      id: "biology-b06-195",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Loài ngoại lai xâm hại có thể gây tác động nào đến hệ sinh thái bản địa?",
      answers: [
        "Cạnh tranh, săn mồi hoặc làm thay đổi hệ sinh thái",
        "Luôn làm tăng số lượng mọi loài bản địa",
        "Không bao giờ gây ảnh hưởng",
        "Luôn biến thành loài bản địa",
      ],
      correctAnswer:
        "Cạnh tranh, săn mồi hoặc làm thay đổi hệ sinh thái",
      explanation:
        "Đáp án đúng: Cạnh tranh, săn mồi hoặc làm thay đổi hệ sinh thái. Một số loài ngoại lai khi phát triển mạnh có thể gây suy giảm các quần thể bản địa.",
    },

    {
      id: "biology-b06-196",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Khai thác quá mức có thể dẫn tới hậu quả nào?",
      answers: [
        "Quần thể suy giảm nhanh và tăng nguy cơ tuyệt chủng",
        "Mọi quần thể đều tăng",
        "Tăng đa dạng di truyền ngay lập tức",
        "Loài không còn cần sinh sản",
      ],
      correctAnswer:
        "Quần thể suy giảm nhanh và tăng nguy cơ tuyệt chủng",
      explanation:
        "Đáp án đúng: Quần thể suy giảm nhanh và tăng nguy cơ tuyệt chủng. Khi tốc độ khai thác vượt quá khả năng phục hồi, số lượng cá thể có thể giảm nghiêm trọng.",
    },

    {
      id: "biology-b06-197",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Bảo tồn tại chỗ là hình thức bảo tồn nào?",
      answers: [
        "Bảo vệ sinh vật ngay trong môi trường sống tự nhiên",
        "Chỉ nuôi sinh vật trong phòng thí nghiệm",
        "Chỉ lưu DNA trong máy tính",
        "Đưa mọi sinh vật ra khỏi tự nhiên",
      ],
      correctAnswer:
        "Bảo vệ sinh vật ngay trong môi trường sống tự nhiên",
      explanation:
        "Đáp án đúng: Bảo vệ sinh vật ngay trong môi trường sống tự nhiên. Vườn quốc gia, khu bảo tồn thiên nhiên và khu bảo vệ biển là những công cụ quan trọng của bảo tồn tại chỗ.",
    },

    {
      id: "biology-b06-198",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Bảo tồn chuyển chỗ là hình thức nào?",
      answers: [
        "Bảo tồn sinh vật hoặc vật liệu di truyền bên ngoài môi trường sống tự nhiên",
        "Chỉ bảo vệ rừng nguyên sinh",
        "Không có sự can thiệp của con người",
        "Chỉ bảo vệ nguồn nước",
      ],
      correctAnswer:
        "Bảo tồn sinh vật hoặc vật liệu di truyền bên ngoài môi trường sống tự nhiên",
      explanation:
        "Đáp án đúng: Bảo tồn sinh vật hoặc vật liệu di truyền bên ngoài môi trường sống tự nhiên. Vườn thực vật, ngân hàng hạt giống và các chương trình nhân giống bảo tồn là những ví dụ.",
    },

    {
      id: "biology-b06-199",
      category: "biology",
      topic: "ecology",
      difficulty: "medium",
      question:
        "Hành lang sinh thái có vai trò quan trọng nào?",
      answers: [
        "Kết nối các vùng sinh cảnh bị chia cắt và hỗ trợ sinh vật di chuyển",
        "Ngăn hoàn toàn mọi sinh vật di chuyển",
        "Thay thế toàn bộ khu bảo tồn",
        "Làm mất dòng gene giữa các quần thể",
      ],
      correctAnswer:
        "Kết nối các vùng sinh cảnh bị chia cắt và hỗ trợ sinh vật di chuyển",
      explanation:
        "Đáp án đúng: Kết nối các vùng sinh cảnh bị chia cắt và hỗ trợ sinh vật di chuyển. Hành lang sinh thái có thể duy trì dòng gene và giảm tác động của sự phân mảnh môi trường sống.",
    },

    {
      id: "biology-b06-200",
      category: "biology",
      topic: "ecology",
      difficulty: "hard",
      question:
        "Biện pháp nào có ý nghĩa toàn diện nhất đối với việc bảo vệ đa dạng sinh học lâu dài?",
      answers: [
        "Kết hợp bảo vệ sinh cảnh, sử dụng tài nguyên bền vững, phục hồi hệ sinh thái và bảo vệ các loài",
        "Chỉ bảo vệ một loài duy nhất",
        "Chỉ lưu giữ mẫu vật trong bảo tàng",
        "Loại bỏ toàn bộ hoạt động của con người khỏi mọi khu vực",
      ],
      correctAnswer:
        "Kết hợp bảo vệ sinh cảnh, sử dụng tài nguyên bền vững, phục hồi hệ sinh thái và bảo vệ các loài",
      explanation:
        "Đáp án đúng: Kết hợp bảo vệ sinh cảnh, sử dụng tài nguyên bền vững, phục hồi hệ sinh thái và bảo vệ các loài. Bảo tồn hiệu quả cần tiếp cận đồng thời ở cấp độ gene, loài và hệ sinh thái.",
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
export const biologyQuestions: QuizQuestion[] = [
  ...generateBiologyBlock1Questions(),
  ...generateBiologyBlock2Questions(),
  ...generateBiologyBlock3Questions(),
  ...generateBiologyBlock4Questions(),
  ...generateBiologyBlock5Questions(),
  ...generateBiologyBlock6Questions(),
].map(shuffleHistoryAnswers);