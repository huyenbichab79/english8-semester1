# CẬP NHẬT TỰ ĐỘNG LƯU TIẾN ĐỘ

Phiên bản này đã bỏ thao tác đánh dấu hoàn thành thủ công.

## Cách hoạt động

- Khi học sinh làm xong một bài có chấm điểm và bấm nút kiểm tra kết quả, điểm và trạng thái hoàn thành được lưu tự động.
- Trong Learn Words, hệ thống theo dõi số thẻ từ đã xem và tự lưu hoàn thành khi học sinh xem đủ toàn bộ thẻ.
- Learning Tracker chỉ dùng để thông báo trạng thái lưu; không còn nút `Mark Activity Completed`.
- Nếu Firebase chưa lưu được, Learning Tracker sẽ hiển thị cảnh báo để giáo viên kiểm tra kết nối hoặc Firestore Rules.

## Lưu ý Firebase

File `firestore.rules` đã được cập nhật trong dự án. Nếu Rules trên Firebase Console chưa giống file này, cần sao chép nội dung file lên Firebase Console và bấm Publish.
