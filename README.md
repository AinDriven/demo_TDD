# `demo-dat-phong` — Demo TDD (Test-Driven Development)

Dự án mẫu API đặt phòng đơn giản viết bằng Node.js (ESM, không dùng thư viện ngoài), kiểm thử bằng `node --test` tích hợp sẵn.

## Cách chạy kiểm thử

```bash
npm test
# hoặc xem chi tiết dạng spec:
node --test --test-reporter=spec
```

## Vòng TDD đã thực hiện

Tận dụng tham số tiêm phụ thuộc `now` trong `src/app.js` (ban đầu chưa dùng) để bổ sung 3 quy tắc nghiệp vụ:
1. Không cho đặt phòng trong **quá khứ** (so với `now()`).
2. Không cho đặt khi **giờ kết thúc không sau giờ bắt đầu** (`end <= start`).
3. Cho phép đặt phòng từ **đúng thời điểm hiện tại trở đi** (kiểm thử giá trị biên).

| Bước | Thay đổi chính | Tests | Pass | Fail | Exit code | Ảnh bằng chứng |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **0. Baseline** | Giữ nguyên mã gốc (`now` chưa dùng) | 2 | 2 | 0 | `0` | [`00-baseline.png`](./tdd-evidence/00-baseline.png) |
| **1. RED** | Chỉ thêm 3 test vào `tests/booking.test.js` | 5 | 3 | 2 | `1` | [`01-red.png`](./tdd-evidence/01-red.png) |
| **2. GREEN** | Thêm kiểm tra tối giản dùng `now()` trong `src/app.js` | 5 | 5 | 0 | `0` | [`02-green.png`](./tdd-evidence/02-green.png) |
| **3. REFACTOR** | Tách `readJsonBody`, `isOverlapping`, `validateBooking` | 5 | 5 | 0 | `0` | [`03-refactor.png`](./tdd-evidence/03-refactor.png) |

---

## Ảnh chụp bằng chứng TDD

### Bước 0 — Baseline (Trước TDD)
![Bước 0 - Baseline](./tdd-evidence/00-baseline.png)

### Bước 1 — RED (Viết test trước, test phải FAIL)
![Bước 1 - RED](./tdd-evidence/01-red.png)

### Bước 2 — GREEN (Viết code tối giản để PASS toàn bộ test)
![Bước 2 - GREEN](./tdd-evidence/02-green.png)

### Bước 3 — REFACTOR (Tái cấu trúc code, giữ test vẫn GREEN)
![Bước 3 - REFACTOR](./tdd-evidence/03-refactor.png)

---

## Bằng chứng trao đổi với AI (AI Chat Evidence)

Toàn bộ nội dung trao đổi nguyên văn giữa người dùng và AI (Antigravity) được lưu tại [`tdd-evidence/ai-chat-log.md`](./tdd-evidence/ai-chat-log.md).

![Bằng chứng trao đổi với AI](./tdd-evidence/04-ai-chat-evidence.png)
