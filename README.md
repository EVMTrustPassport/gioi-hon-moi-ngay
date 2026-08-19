# Giỏi Hơn Mỗi Ngày

Website học tập và luyện kiến thức qua các câu hỏi trắc nghiệm. Dự án cung cấp nhiều chủ đề, thử thách hằng ngày và trò chơi nhận diện quốc kỳ.

## Tính năng

- Câu hỏi theo môn học và chủ đề
- Nhiều mức độ khó
- Daily Challenge gồm 10 câu hỏi mỗi ngày
- Trò chơi nhận diện quốc kỳ
- Tính điểm, XP, cấp độ và chuỗi ngày học
- Lưu tiến trình trực tiếp trên trình duyệt
- Giao diện tương thích máy tính và điện thoại

## Công nghệ

- Next.js 15
- React 18
- TypeScript
- Tailwind CSS
- ESLint

## Chạy dự án

Cài đặt thư viện:


npm install


Chạy môi trường phát triển:

 
npm run dev
 

Mở [http://localhost:3000](http://localhost:3000).

## Kiểm tra và build

Kiểm tra mã nguồn:

 
npm run lint
 

Tạo bản production:

 
npm run build
 

Chạy bản production:

 
npm start
 

Nếu cổng 3000 đang được sử dụng:

 
npm start -- -p 3001
 

## Cấu trúc chính

 text
app/
├── daily/                         # Thử thách hằng ngày
├── play/flag/                     # Trò chơi nhận diện quốc kỳ
├── quiz/[category]/[topic]/       # Trang làm bài
├── subjects/[category]/           # Danh sách chủ đề
├── layout.tsx
└── page.tsx

data/
├── countries.ts                   # Dữ liệu quốc gia
├── playerProfile.ts               # Quản lý tiến trình người chơi
└── questions/                     # Ngân hàng câu hỏi
 

## Triển khai

Dự án được triển khai bằng Vercel. Mỗi lần có commit mới được đẩy lên nhánh `main`, Vercel sẽ tự động build và cập nhật website.

## Lưu ý

Thông tin người chơi hiện được lưu bằng `localStorage`. Dữ liệu chỉ tồn tại trên trình duyệt và thiết bị đang sử dụng, chưa được đồng bộ với tài khoản hoặc máy chủ.

## Repository
