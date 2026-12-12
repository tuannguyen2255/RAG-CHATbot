# Kiến trúc hệ thống

## Tổng quan thành phần

BIGRAG 3.0 chạy gọn trong một tiến trình Python (FastAPI + in-process RAG engine) kết hợp frontend React/Vite:

- **Frontend (`src/`):** SPA viết bằng React 19 + Vite, gồm nhóm trang giới thiệu (`/`, `/features`, `/how-it-works`, `/personalization`, `/privacy`) và workspace hỏi đáp/quản lý tài liệu (`/workspace`). Trong môi trường dev, Vite proxy `/api/*` tới backend FastAPI và giữ nguyên header `Host` để kiểm tra CSRF.
- **Public API (`api/web.py`):** Xử lý đăng ký/đăng nhập, quản lý thư viện (topic), upload PDF theo tiến trình, xem trước PDF, hội thoại RAG, dịch văn bản, cá nhân hóa giao diện và avatar.
- **RAG Engine (`api/main.py`, `rag/`):** Chạy cùng tiến trình với FastAPI thông qua `api/rag_service.py` (xác thực nội bộ bằng `RAG_SERVICE_TOKEN`, không mở public qua `/api`).
- **Lưu trữ bền vững (`api/db.py`, `api/schema.sql`):** MySQL/TiDB lưu người dùng, phiên đăng nhập, chủ đề, tài liệu PDF gốc (`LONGBLOB`), chunks, embeddings, tin nhắn, trích dẫn, bản dịch và avatar.
- **Chỉ mục vector cục bộ (`rag/vectorstore.py`):** ChromaDB và thư mục `data/.users/<user_id>` phục vụ truy xuất nhanh và preview PDF; có thể tái dựng từ MySQL khi cần.

## Mô hình bảo mật & phiên đăng nhập

- **Mật khẩu:** Hash bằng `bcrypt` (cost 12), yêu cầu tối thiểu 8 ký tự và từ chối mật khẩu vượt quá 72 byte UTF-8 trước khi hash.
- **Phiên làm việc:** Cookie `HttpOnly`, `SameSite=Lax`, thời hạn 7 ngày. Database chỉ lưu `SHA-256` của session token; đăng xuất thu hồi ngay phiên trong MySQL. Không lưu token hay thông tin xác thực trong `localStorage`.
- **Chống lạm dụng & CSRF:** Giới hạn 5 lần đăng nhập sai trong 15 phút; kiểm tra `Origin`/`Referer` cho các request thay đổi trạng thái; mọi thao tác đọc/ghi tài liệu, preview, avatar và hội thoại đều kiểm tra `user_id` sở hữu.
- **Avatar:** Validate nội dung ảnh thật bằng Pillow, giới hạn dung lượng (5 MB) và số pixel, từ chối SVG/file hỏng, chuẩn hóa về JPEG `384x384` và loại bỏ metadata EXIF.
- **Triển khai sau reverse proxy:** Cấu hình `COOKIE_SECURE=true` và `PUBLIC_ORIGIN` theo domain HTTPS công khai.

## Logging & Observability (`api/observability.py`)

Mỗi request được gắn `rid` kèm HTTP method, path, status code và thời gian xử lý. Log được xoay vòng tự động (5 MB, giữ 3 bản cũ) trong `storage/logs/` (hoặc `BIGRAG_LOG_DIR`):

- `api.log`: Luồng xử lý API, RAG và OCR.
- `api-error.log`: Lỗi kèm traceback.
- `dev.log`: Log của dev launcher và Vite proxy.

Các biến nhạy cảm (API key, mật khẩu, token) được lọc trước khi ghi log; nội dung PDF, câu hỏi, cookie và request body không bị log.
