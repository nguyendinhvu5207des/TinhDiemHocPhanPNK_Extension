# Chuyển website thành Extension (Unpacked)

Hướng dẫn này cho biết cách chuyển project hiện tại thành extension cho trình duyệt (Chrome/Edge/Firefox).

Tính chất của extension này:
- Không yêu cầu quyền truy cập dữ liệu người dùng (không có trường `permissions` trong `manifest.json`).
- Chạy hoàn toàn tách biệt khỏi trang web gốc và không cần hosting — tất cả file đều local trong extension.

Files chính:
- `manifest.json` — manifest v3, mở `index.html` làm popup.
- `index.html`, `script.js`, `style.css` — UI và logic hiện có.

Load extension (Chrome / Edge):
1. Mở Chrome/Edge.
2. Vào chrome://extensions/ (hoặc edge://extensions/).
3. Bật "Developer mode" (góc trên bên phải).
4. Nhấn "Load unpacked" và chọn thư mục project (thư mục chứa `manifest.json`).
5. Extension sẽ xuất hiện trên thanh công cụ; click icon sẽ mở `index.html` trong một tab mới (extension bây giờ hoạt động ở chế độ 'website' — trang độc lập chứ không phải popup).

Load extension (Firefox):
- Firefox hiện hỗ trợ Manifest V3 nhưng có thể có khác biệt. Nếu gặp lỗi, ta có thể tạo phiên bản manifest V2 đơn giản cho Firefox.
- Để cài thử, vào `about:debugging#/runtime/this-firefox` -> "Load Temporary Add-on" -> chọn `manifest.json` hoặc một file trong thư mục extension.

Lưu ý về icon:
- `manifest.json` tham chiếu tới `icons/icon16.png`, `icons/icon48.png` và `icons/icon128.png`. Nếu chưa có thư mục `icons/`, bạn có thể tạo một thư mục `icons` và đặt các ảnh tương ứng vào đó, hoặc chỉnh `manifest.json` để dùng kích thước có sẵn.

Kiểm tra hoạt động:
1. Mở popup từ toolbar; giao diện nên giống như mở `index.html` trực tiếp.
2. Test các tính năng tương tác trong extension.

Bảo mật & quyền riêng tư:
- Manifest hiện không yêu cầu quyền đặc biệt. Extension chạy offline, không giao tiếp mạng (trừ khi `script.js` gọi fetch). Nếu muốn tuyệt đối đảm bảo không có network, kiểm tra `script.js` để loại bỏ mọi fetch/ajax.

Tùy chọn tiếp theo (tùy bạn):
- Tạo một `icons` nhỏ và thêm vào repo.
- Đóng gói extension dưới dạng .zip (cho Chrome "Pack extension") hoặc build .xpi cho Firefox.
- Nếu muốn, mình có thể: kiểm tra `script.js` để chắc không gọi resource online; thêm service worker để cache; hoặc tạo manifest dành riêng cho Firefox.

---

Các tuỳ chọn (A, B, C) đã yêu cầu:

A) Chạy hoàn toàn offline (loại bỏ CDN Tailwind & Google Fonts):
- Bước 1: Cài Node.js nếu chưa có (https://nodejs.org/). Mở PowerShell trong thư mục project.
- Bước 2: Cài phụ thuộc và build Tailwind bằng các lệnh sau:

```powershell
npm install
npm run build:tailwind
```

- Lệnh trên sẽ tạo file `dist/tailwind.css`. Sau đó sửa `index.html`: thay

```html
<script src="https://cdn.tailwindcss.com"></script>
```

thành

```html
<link rel="stylesheet" href="dist/tailwind.css">
```

và loại bỏ/hoặc thay các reference tới Google Fonts, hoặc tải file font `Inter` dạng `.woff2` vào dự án và tham chiếu cục bộ.

B) Thêm icons và chỉnh manifest cho đẹp:
- Tạo thư mục `icons/` trong project và đặt các ảnh `icon16.png`, `icon48.png`, `icon128.png` (cũng có thể dùng file logo hiện có). Manifest hiện đã trỏ tới `Logo PHENIKAA-UNI final-01.png`, nhưng bạn có thể đổi sang `icons/...` để làm gọn.

C) Chạy dưới dạng ứng dụng desktop (Electron):
- Trong thư mục `electron`, cài dependencies và chạy electron:

```powershell
cd electron
npm install
npm start
```

- Electron sẽ mở một cửa sổ load `index.html` local — ứng dụng chạy độc lập, offline.

Popup size & CSS notes:
- Trình duyệt đặt kích thước popup dựa vào nội dung HTML/CSS; manifest không có thuộc tính trực tiếp để set kích thước popup. Đã thêm các quy tắc fallback vào `style.css` để ép chiều rộng mặc định của popup (380px) khi Tailwind CDN không nạp.
- Lý do bạn thấy giao diện "bị to" hoặc khác so với trang: khi chạy extension, Content Security Policy (CSP) của extension đôi khi chặn script remote (ví dụ `https://cdn.tailwindcss.com`) hoặc Google Fonts; trong trường hợp đó, Tailwind không load nên CSS tiện ích thiếu và layout bị lệch.

Fix nhanh (tạm thời):
- Mở `style.css` và chỉnh `body { width: ... }` để thay đổi chiều rộng popup (ví dụ 300px, 380px, 420px) tùy ý.

Fix bền vững (khuyên dùng):
- Build Tailwind cục bộ theo phần A rồi đổi `index.html` để dùng `dist/tailwind.css`. Điều này đảm bảo extension không phụ thuộc CDN và giao diện sẽ chính xác.


Nếu bạn muốn, mình có thể:
- Tự thêm file icon placeholders vào `icons/`.
- Thêm script build nhỏ để tự động thay thế CDN bằng file cục bộ trong `index.html`.
- Tạo tệp zip đã đóng gói cho Chrome hoặc build .exe cho Electron.

