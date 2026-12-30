# Bằng chứng trao đổi với AI (AI Chat Log)

- **Dự án**: `demo-dat-phong` (`https://github.com/AinDriven/demo_TDD`)
- **Trợ lý AI**: Antigravity
- **Conversation ID**: `55f599fb-a70f-4755-bddc-b1adb40b6f8e`
- **Ngày thực hiện**: `30/12/2026` (múi giờ `UTC+7`)
- **Ảnh chụp tóm tắt phiên chat**: [04-ai-chat-evidence.png](./04-ai-chat-evidence.png)

---

## Lượt 1 — `15:02:30`

### Người dùng
> có liên quan tới TDD ko

### AI (Antigravity)
> **Có liên quan ở mức là nền tảng/bài mẫu rất phù hợp để thực hành TDD**, nhưng bản thân mã nguồn hiện tại chỉ cho thấy dự án có **kiểm thử tự động (automated testing)** chứ chưa hẳn đã được viết chặt theo TDD.
>
> Cụ thể từ mã nguồn trong dự án:
> 1. **Những điểm được chuẩn bị rất sát với việc thực hành TDD:**
>    - **Chạy test nhanh, không cần cài thư viện**: `package.json` cấu hình sẵn `"test": "node --test"`.
>    - **Thiết kế dễ test (Dependency Injection cho đồng hồ)**: `src/app.js` nhận sẵn tham số `{ now }` nhưng **hiện chưa dùng tới** — rất phù hợp để viết test trước rồi thêm các quy tắc theo thời gian.
>    - **Test cô lập theo hành vi nghiệp vụ**: `tests/helper.js` khởi tạo server riêng cho mỗi test (`listen(0)`), cố định `now = '2030-01-15T10:00'` và bọc thành `book`, `cancel`, `list`. `tests/booking.test.js` viết test theo hành vi người dùng.
> 2. **Điểm cho thấy hiện tại chưa phải TDD hoàn chỉnh:**
>    - TDD là quy trình làm việc (*Red → Green → Refactor*), không thể chỉ nhìn cấu trúc file để kết luận.
>    - Chức năng hủy lịch (`POST /bookings/:id/cancel`) đã có trong `src/app.js` nhưng chưa có test trong `tests/booking.test.js`.
>
> Tóm lại: đây là **project mẫu kiểm thử tự động** được dựng sẵn để dễ áp dụng TDD khi phát triển tính năng mới.

---

## Lượt 2 — `15:05:22`

### Người dùng
> làm demo cái TDD bằng dự án này có chụp hình bằng chứng

### AI (Antigravity)
Đã thực hiện trọn vẹn 1 vòng **TDD (Baseline → RED → GREEN → REFACTOR)** bằng cách tận dụng tham số `now` chưa dùng trong `src/app.js` để thêm 3 quy tắc đặt phòng:
1. Không cho đặt phòng trong quá khứ (so với `now()`).
2. Không cho đặt khi giờ kết thúc không sau giờ bắt đầu (`end <= start`).
3. Cho phép đặt phòng từ đúng thời điểm hiện tại trở đi (kiểm thử giá trị biên).

**Kết quả thực tế và ảnh bằng chứng:**
- **Bước 0 — Baseline**: Giữ nguyên mã nguồn gốc, chạy `node --test --test-reporter=spec` → `tests 2`, `pass 2`, `fail 0`, `exit code 0`. Ảnh: [00-baseline.png](./00-baseline.png)
- **Bước 1 — RED**: Chỉ thêm 3 test mới vào `tests/booking.test.js`, chưa sửa `src/app.js` → `tests 5`, `pass 3`, `fail 2` (`201 !== 400`), `exit code 1`. Ảnh: [01-red.png](./01-red.png)
- **Bước 2 — GREEN**: Thêm 2 kiểm tra tối giản (`end <= start` và quá khứ dùng `now()`) vào `src/app.js` → `tests 5`, `pass 5`, `fail 0`, `exit code 0`. Ảnh: [02-green.png](./02-green.png)
- **Bước 3 — REFACTOR**: Tách `readJsonBody`, `isOverlapping`, `validateBooking` khỏi HTTP handler, giữ nguyên hành vi → `tests 5`, `pass 5`, `fail 0`, `exit code 0`. Ảnh: [03-refactor.png](./03-refactor.png)

Tệp đã sửa:
- `../tests/booking.test.js`
- `../src/app.js`

---

## Lượt 3 — `15:30:14`

### Người dùng
> thêm bằng chứng chat với AI rồi push lên

### AI (Antigravity)
- Lưu biên bản hội thoại thực tế vào [ai-chat-log.md](./ai-chat-log.md).
- Chụp ảnh bằng chứng hội thoại với AI vào [04-ai-chat-evidence.png](./04-ai-chat-evidence.png).
- Tạo `../README.md` tổng hợp dự án, bảng TDD và nhúng đầy đủ các ảnh bằng chứng để hiển thị trực tiếp trên GitHub.
- Chạy lại `npm test` (5/5 pass), commit các tệp tài liệu bằng chứng và đẩy lên nhánh `master` của `origin` (`AinDriven/demo_TDD`).
