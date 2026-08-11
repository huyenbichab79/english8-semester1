# DANH SÁCH FILE HỌC KỲ II

## File chính đã thay đổi

- `src/App.jsx`
- `src/config/courseConfig.js`
- `src/pages/Grade8HomePage.jsx`
- `src/pages/Grade8UnitShell.jsx`
- `src/pages/StudentStartPage.jsx`
- `src/pages/TeacherDashboard.jsx`
- `src/components/home/HomeIcon.jsx`
- `src/index.css`
- `index.html`
- `package.json`
- `package-lock.json`
- `firestore.rules`
- `README.md`
- `SETUP_VI.md`

## File được tạo mới

- `src/data/semester2Units.js`
- `src/hooks/useScoredActivity.js`
- `src/components/Semester2ActivityFrame.jsx`
- `src/pages/Semester2UnitPage.jsx`
- `src/pages/Semester2VocabularyStudio.jsx`
- `src/pages/Semester2GrammarPage.jsx`
- `src/pages/Semester2ListeningPage.jsx`
- `src/pages/Semester2ReadingPage.jsx`
- `src/pages/Semester2SpeakingPage.jsx`
- `src/pages/Semester2WritingPage.jsx`
- `src/pages/Semester2ReviewPage.jsx`
- `src/pages/Unit7Page.jsx` đến `src/pages/Unit12Page.jsx`
- `src/pages/Review3Page.jsx`
- `src/pages/Review4Page.jsx`
- `public/images/home/semester2/hero-semester2.svg`
- `public/images/home/semester2/unit-7.svg` đến `unit-12.svg` (bản cũ, được giữ để dự phòng)
- `public/images/home/semester2/realistic/unit-7.webp` đến `unit-12.webp` (bộ minh họa chân thực mới)
- `public/images/home/semester2/review-3.svg`
- `public/images/home/semester2/review-4.svg`

## Nội dung không bị thay đổi

- Cấu hình kết nối Firebase hiện có.
- Dịch vụ đăng nhập và cơ chế xác định tài khoản giáo viên.
- Cấu trúc lưu `courseProfiles`, `progress` và `attempts`.
- Các file HKI cũ vẫn được giữ trong mã nguồn tham khảo nhưng không còn nằm trong luồng điều hướng HKII.

## Kiểm tra kỹ thuật đã thực hiện

- Kiểm tra cú pháp toàn bộ file JS/JSX.
- Biên dịch thử toàn bộ JS/JSX bằng TypeScript transpiler.
- Kiểm tra tất cả import tương đối.
- Kiểm tra các đường dẫn hình ảnh.
- Kiểm tra đủ 6 Unit, mỗi Unit có 18 từ trọng tâm và Reading có đúng 10 câu.


## Cập nhật cổng chạy

- Học kỳ I: `http://localhost:5173`
- Học kỳ II: `http://localhost:5176`
- Đã bật `strictPort` để Vite không tự đổi cổng ngoài ý muốn.


## Cập nhật giao diện minh họa chân thực

- Thay hình SVG đơn giản trên Unit Card bằng 6 ảnh WebP chân thực, đúng chủ đề Unit 7–12.
- Chuyển khu Unit thành bố cục 3 cột trên màn hình lớn, 2 cột trên máy tính bảng và 1 cột trên điện thoại để hình ảnh rõ hơn.
- Tiêu đề Unit được giữ nổi bật trong khung màu riêng của từng Unit.
- Hero Banner sử dụng bố cục ảnh ghép từ Unit 7, Unit 10 và Unit 12.
- Giữ nguyên điều hướng, dữ liệu, Firebase, điểm số và Progress Tracking.

## Cập nhật tự động lưu tiến độ

- Xóa nút `Mark Activity Completed` khỏi Learning Tracker.
- Learning Tracker chỉ hiển thị trạng thái: đang học, đang lưu, đã lưu hoặc lỗi.
- Các bài Grammar, Listening, Reading, Speaking, Guided Writing và các bài Vocabulary có điểm tự lưu ngay khi học sinh hoàn thành và kiểm tra kết quả.
- Learn Words tự ghi nhận hoàn thành sau khi học sinh đã xem đủ toàn bộ thẻ từ.
- Học sinh không cần tự bấm nút đánh dấu hoàn thành.
- Đồng bộ lại `firestore.rules` trong dự án với cấu trúc tiến độ Semester I và Semester II.
