# Ghi chú thiết kế lại trang Home

## Phạm vi chỉnh sửa

Chỉ thay đổi trang Home và tạo các component giao diện liên quan. Các trang Unit, Review, đăng nhập, Firebase và dịch vụ lưu tiến độ được giữ nguyên.

## File đã thay đổi

- `src/pages/Grade8HomePage.jsx`
  - Thay giao diện Home cũ bằng bố cục mới.
  - Vẫn đọc dữ liệu học sinh từ `studentInformation`.
  - Vẫn đọc dữ liệu tiến độ thật từ Firebase qua `getStudentCourseProgress()`.
  - Nút của 6 Unit và 2 Review vẫn gọi `onOpenPage(id)` để mở đúng trang hiện có.
  - Nút `Keep going!` mở phần học đầu tiên chưa hoàn thành theo thứ tự: Unit 1 → Unit 2 → Unit 3 → Review 1 → Unit 4 → Unit 5 → Unit 6 → Review 2.
  - Điểm và chuỗi ngày học được tính từ bản ghi tiến độ hiện có.

## File tạo mới

- `src/components/home/HomeIcons.jsx`
- `src/components/home/HomeIllustrations.jsx`
- `src/components/home/TopNavigation.jsx`
- `src/components/home/StudentProfileCard.jsx`
- `src/components/home/HeroBanner.jsx`
- `src/components/home/ProgressOverview.jsx`
- `src/components/home/UnitCard.jsx`
- `src/components/home/ReviewCard.jsx`
- `src/components/home/TeacherCard.jsx`
- `src/components/home/StudyTip.jsx`
- `src/styles/home.css`

## Trạng thái chức năng

- Cả 6 Unit và 2 Review hiện đều có component trong `App.jsx`, vì vậy các thẻ đều được giữ ở trạng thái có thể mở.
- Thông tin tên và lớp lấy từ `studentInformation`.
- Tiến độ lấy từ Firebase, không dùng số mẫu cố định.
- Điểm trên Home là điểm quy đổi từ các hoạt động đã hoàn thành và điểm tốt nhất đã lưu.
- Listening chỉ tính các bản ghi có loại/tên hoạt động chứa `listening`, `audio`, `pronunciation`, `speech` hoặc từ tương đương. Khi chưa có bản ghi phù hợp, tiến độ hiển thị 0%.
- Nút dành cho giáo viên đăng xuất tài khoản học sinh và đưa về màn hình đăng nhập để giáo viên đăng nhập bằng tài khoản giáo viên.
- Menu Home, My Progress, Library và Achievements cuộn đến đúng khu vực trên trang Home.
- Giao diện dùng CSS thường kết hợp hệ thống Tailwind hiện có; không thêm thư viện giao diện mới.
- Toàn bộ hình minh họa được dựng bằng SVG/JSX, không dùng ảnh giao diện mẫu làm ảnh nền.

## Chạy dự án

```bash
npm install
npm run dev
```

Kiểm tra bản build:

```bash
npm run build
```

Lưu ý: môi trường tạo file không tải được một gói phụ thuộc từ registry nội bộ nên chưa thể chạy `npm install` tại đây. Mã JSX và CSS đã được kiểm tra cú pháp độc lập.

## Cập nhật tiêu đề Unit – 02/08/2026

- Làm tiêu đề của 6 Unit đậm và lớn hơn.
- Đặt tiêu đề trong khối nền pastel riêng, có viền màu và bóng nhẹ.
- Mỗi Unit dùng một màu nhấn khác nhau trong bảng màu mint, sky blue, peach, champagne và lavender.
- Tối ưu lại kích thước tiêu đề trên máy tính, máy tính bảng và điện thoại.
- Không thay đổi đường dẫn, dữ liệu hay chức năng của các Unit.

## Cập nhật V3 – StudentProfileCard và hình minh họa Unit

- Đã bỏ hoàn toàn avatar học sinh khỏi `StudentProfileCard`; không thêm trường giới tính.
- Nội dung thẻ học sinh được căn trái và loại bỏ khoảng trống dành cho avatar.
- Lời chào sử dụng trực tiếp `studentInformation.fullName`, không ghi cố định tên “Nam”.
- Giữ nguyên Class, Points, Streak, nút đăng xuất và nguồn dữ liệu hiện có.
- Tiêu đề 6 Unit được giữ nổi bật bằng chữ đậm, nền pastel và thanh màu nhấn.
- Thay hình SVG đơn giản bằng 6 ảnh minh họa pastel mới, gần phong cách ảnh mẫu và đúng chủ đề từng Unit.
- Các ảnh mới nằm trong `public/images/home/units/`.
