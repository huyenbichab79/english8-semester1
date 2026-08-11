# Cập nhật ảnh đại diện học sinh

- Giữ nguyên lời chào động: `Hello, [Tên học sinh]!`.
- Ảnh đại diện không còn cố định một học sinh nam.
- Khi tạo hồ sơ, học sinh chọn avatar **Boy** hoặc **Girl**.
- Lựa chọn được lưu trong trường `avatarGender` của hồ sơ `courseProfiles` trên Firestore.
- Học sinh có thể đổi lại avatar trực tiếp tại thẻ thông tin trên trang Home.
- Hồ sơ cũ chưa có `avatarGender` sẽ hiện hình gợi ý nam/nữ và yêu cầu chọn một avatar.

## Các file đã chỉnh sửa

- `src/pages/StudentStartPage.jsx`
- `src/pages/Grade8HomePage.jsx`
- `src/App.jsx`

## Các file hình mới

- `src/assets/home/student-avatar-male.svg`
- `src/assets/home/student-avatar-female.svg`
- `src/assets/home/student-avatar-choice.svg`
