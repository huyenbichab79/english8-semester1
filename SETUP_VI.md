# HƯỚNG DẪN MỞ DỰ ÁN ENGLISH 8 – SEMESTER I

## 1. Tạo thư mục mới

Giải nén gói dự án vào đúng thư mục:

```text
D:\PROJECTS\english8-semester1
```

Mở thư mục **english8-semester1** bằng VS Code. Không chép đè lên dự án lớp 9.

## 2. Cài thư viện

Mở Terminal trong VS Code và chạy:

```powershell
npm.cmd install
```

Chỉ cần chạy lại khi mới giải nén dự án hoặc khi đã xóa `node_modules`.

## 3. Chạy thử trên máy

```powershell
npm.cmd run dev -- --port 5177 --strictPort
```

Mở địa chỉ:

```text
http://localhost:5177/
```

Sau mỗi lần thay file, nhấn `Ctrl + Shift + R` để tải lại mạnh.

## 4. Kiểm tra bản xuất

```powershell
npm.cmd run build
```

Nếu thành công, Vite sẽ tạo thư mục:

```text
dist
```

Đây là thư mục dùng để tải lên Netlify dành riêng cho **Lớp 8 – Học kỳ I**.

## 5. Firebase dùng chung với lớp 9

Dự án này giữ Firebase của lớp 9 để giáo viên dùng chung tài khoản. Dữ liệu lớp 8 được tách bằng:

```text
gradeLevel: 8
semester: 1
courseId: english8-semester1
```

Hồ sơ lớp 8 được lưu trong `courseProfiles`, không ghi đè hồ sơ lớp 9 trong `users`.

### Tài khoản giáo viên

Tài khoản giáo viên vẫn được xác định bởi tài liệu:

```text
teachers/{uid}
```

với trường:

```text
active: true
```

## 6. Firestore Rules

File `firestore.rules` trong gói đã bổ sung quyền cho `courseProfiles` và vẫn giữ quyền đọc hồ sơ lớp 9 trong `users`.

Vì lớp 8 và lớp 9 dùng chung Firebase, hãy sao lưu rules hiện tại trước khi triển khai rules mới. Không triển khai rules một cách riêng lẻ khi chưa kiểm tra bản lớp 9.

## 7. Netlify

Tạo một Netlify site mới, ví dụ:

```text
english8-semester1.netlify.app
```

Không tải thư mục `dist` lớp 8 lên Netlify site của lớp 9. Sau khi có tên miền Netlify, thêm tên miền đó vào:

```text
Firebase Console
→ Authentication
→ Settings
→ Authorized domains
```

## 8. Chính sách âm thanh

Âm thanh chỉ có trong:

- Vocabulary
- Reading
- Pronunciation nằm trong Vocabulary nếu có

Không có âm thanh trong Grammar, Writing, Games hoặc Quiz.

Ứng dụng ưu tiên giọng tự nhiên, đặc biệt giọng nữ `en-US`. Danh sách giọng phụ thuộc vào trình duyệt và hệ điều hành của máy học sinh.
