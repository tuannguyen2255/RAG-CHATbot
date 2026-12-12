# BIGRAG 3.0

Ứng dụng hỏi đáp, tra cứu và dịch tài liệu PDF theo từng thư viện riêng biệt, xây dựng trên React, FastAPI, MySQL/TiDB, ChromaDB, OCR nội bộ và Groq LLM.

## Kiến trúc

```text
React + Vite (src/)
        │  HTTP / Cookie Session (CSRF checked)
        ▼
FastAPI Public API (api/web.py)
   ├── Auth, Library, Chat, Avatars ──► MySQL / TiDB (api/db.py, api/schema.sql)
   └── In-process RAG Engine (api/main.py, rag/)
          ├── PDF Parser + Local OCR (pdfplumber / EasyOCR / PaddleOCR)
          ├── Local Embeddings + Vector Store (multilingual-e5-small + ChromaDB)
          └── LLM Inference & Translation (Groq API)
```

Chi tiết kiến trúc và pipeline OCR nằm tại [docs/architecture.md](docs/architecture.md) và [docs/ocr-pipeline.md](docs/ocr-pipeline.md).

## Tính năng chính

- **Quản lý thư viện tài liệu độc lập:** Mỗi người dùng có nhiều chủ đề (thư viện) tách biệt hoàn toàn về tài liệu, vector index, lịch sử hội thoại, giao diện và tên trợ lý.
- **Đọc PDF & OCR nội bộ:** Trích xuất văn bản trực tiếp bằng `pdfplumber` và tự động OCR cho trang scan/ảnh lớn bằng EasyOCR hoặc PaddleOCR (PP-OCRv5), có cache theo trang.
- **Hỏi đáp có trích dẫn nguồn:** Tìm kiếm ngữ nghĩa kết hợp MMR (tùy chọn BGE reranker) và tìm kiếm literal cho đoạn mã; mỗi câu trả lời đính kèm tên file, số trang và đoạn trích dẫn.
- **Dịch tài liệu & xem trước:** Hỗ trợ dịch đoạn văn hoặc tài liệu PDF qua Groq hoặc Google Cloud Translation, xem trước trang PDF ngay trong workspace.
- **Tài khoản & bảo mật:** Xác thực bằng bcrypt (cost 12), cookie `HttpOnly` (`SameSite=Lax`), giới hạn đăng nhập sai, kiểm tra nguồn chống CSRF và cô lập dữ liệu theo `user_id`.
- **Cá nhân hóa workspace:** 7 bộ giao diện sáng/tối, đổi tên trợ lý và tùy chỉnh avatar người dùng/bot theo từng thư viện.

## Yêu cầu hệ thống

- Python 3.11+
- Node.js 20+
- MySQL 8+ hoặc TiDB tương thích MySQL
- Poppler (`pdftoppm` trong `PATH` hoặc khai báo `POPPLER_PATH` trong `.env`) để chuyển trang PDF sang ảnh khi OCR
- Groq API key (`GROQ_API_KEY`)

## Cài đặt

1. Tạo file cấu hình môi trường:

```bash
cp .env.example .env
```

Điền `GROQ_API_KEY` và thông tin kết nối MySQL vào `.env`.

2. Cài đặt môi trường Python và dependencies:

```bash
python -m venv .ragvenv
```

Kích hoạt `.ragvenv`, sau đó cài gói:

```bash
# CPU (mặc định)
pip install -r requirements.txt

# Tùy chọn: PyTorch CUDA cho GPU NVIDIA
pip install -r requirements-gpu.txt

# Tùy chọn: PaddleOCR (PP-OCRv5) cải thiện chất lượng OCR cho slide/code
pip install -r requirements-ocr-quality.txt

# Tùy chọn: công cụ test
pip install -r requirements-dev.txt
```

3. Cài đặt dependencies frontend:

```bash
npm install
```

4. Khởi tạo schema MySQL và tài khoản CRUD cho ứng dụng:

```bash
npm run db:setup
```

> Nếu dùng MySQL/TiDB managed, đặt `MYSQL_MANAGED=true` và `MYSQL_SSL=true` trong `.env` trước khi chạy `npm run db:setup` để giữ nguyên credential có sẵn.

## Chạy ứng dụng

### Môi trường phát triển

Khởi động đồng thời FastAPI backend (`WEB_PORT`, mặc định `8501`) và Vite dev server (`http://127.0.0.1:5173`):

```bash
npm run dev
```

Hoặc chạy tách riêng trên hai terminal:

```bash
npm run dev:api
npm run dev:ui
```

Kiểm tra nhanh trạng thái hệ thống tại `http://127.0.0.1:5173/api/health`.

### Build & Production

```bash
npm run build
npm start
```

FastAPI phục vụ trực tiếp bản build tĩnh từ `dist/` tại `http://127.0.0.1:8501`.

### Theo dõi log

```bash
npm run logs         # storage/logs/api.log
npm run logs:errors  # storage/logs/api-error.log
npm run logs:dev     # storage/logs/dev.log
```

## Kiểm thử

```bash
# Frontend build & UI unit checks
npm run build
npm run test:ui
npm run test:client
npm run test:import

# Backend & RAG tests (không gọi Groq API)
pytest -q
```

Để chạy thêm bộ kiểm thử tích hợp MySQL thật (tự tạo database tạm `big_rag_tests_<hex>` và dọn sạch sau mỗi test):

```bash
BIGRAG_RUN_DB_TESTS=1 pytest tests/test_web.py -q
```

Trên Windows PowerShell:

```powershell
$env:BIGRAG_RUN_DB_TESTS = '1'
.\.ragvenv\Scripts\python.exe -m pytest tests/test_web.py -q
```

## Cấu trúc thư mục

```text
api/        FastAPI public routes, auth, MySQL access, observability
rag/        PDF loader, OCR, chunking, embeddings, ChromaDB retriever, LLM chain
src/        React UI (marketing pages, workspace chat, document manager, themes)
shared/     Định nghĩa theme và preset avatar dùng chung
scripts/    Dev runner, DB setup, OCR/retrieval verification và UI test scripts
tests/      Pytest suite cho RAG, OCR, API và MySQL integration
docs/       Tài liệu kiến trúc và pipeline OCR
```
