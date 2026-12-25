# Tiếng Trung Hà Sơn

App học tiếng Trung từ mầm non đến cấp 3 của Trung tâm Tiếng Trung Hà Sơn: thẻ từ có hình, nghe chọn, lật cặp, bắt thanh điệu, tập viết, xếp câu, đọc hiểu, luyện nói.

**Mở app:** https://hocvienagi-hub.github.io/tieng-trung-ha-son/

## Cài lên máy
- **Android, máy tính (Chrome, Edge):** mở link, bấm **Cài app**.
- **iPhone, iPad:** mở link bằng Safari, bấm Chia sẻ, chọn **Thêm vào MH chính**.

Lần đầu cần có mạng để đăng ký bằng số điện thoại và mã khóa do trung tâm cấp. Sau đó học được cả khi mất mạng. Tiến độ, lịch sử học và bài tự tạo lưu theo tài khoản, đổi máy hay cài lại máy chỉ cần đăng nhập lại.

## Dành cho người chỉnh sửa
- `hason.js`, `hs/`: kho 572 từ có hình. `data.js`: cách chia bài theo cấp độ, bài đọc, ghi nhớ ngữ pháp. `app.js`: trò chơi và phần tải tài liệu.
- `account.js`: đăng ký, đăng nhập, lưu dữ liệu lên tài khoản. `quan-tri.html`: trang quản lý mã khóa. `may-chu/schema.sql`: cơ sở dữ liệu. `config.js`: địa chỉ máy chủ.
- Không đưa mã khóa thật vào kho mã nguồn này, vì kho đang công khai.
- Web tĩnh, không cần build. Mỗi lần cập nhật, tăng số `N` trong `sw.js`, `HS_V` và các `?v=` trong `index.html` để máy người dùng nhận bản mới.

Nội dung từ vựng, logo và linh vật thuộc Trung tâm Tiếng Trung Hà Sơn.
Thư viện dùng kèm: Hanzi Writer (MIT), hanzi-writer-data (Arphic Public License), pdf.js (Apache 2.0), JSZip (MIT).
