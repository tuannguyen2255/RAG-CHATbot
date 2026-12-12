# Pipeline OCR và Truy xuất tài liệu

## Xử lý PDF & OCR nội bộ (`rag/loader.py`, `rag/ocr_quality.py`)

Pipeline đọc PDF ưu tiên trích xuất văn bản native trước, chỉ kích hoạt OCR khi cần thiết:

1. **Trích xuất native:** Dùng `pdfplumber` đọc từng trang và giải phóng tài nguyên layout ngay sau mỗi trang để tránh tích tụ RAM trên file lớn.
2. **Phát hiện trang cần OCR:** Trang có ít hơn `OCR_MIN_TEXT_CHARS` (mặc định 40 ký tự) hoặc chứa ảnh nội dung lớn (ví dụ slide chỉ có tiêu đề/footer native) sẽ được đưa qua OCR.
3. **Engine OCR:**
   - `OCR_ENGINE=easyocr` (mặc định): Hỗ trợ CPU và CUDA (`OCR_GPU=true`, `OCR_BATCH_SIZE=4`). Khi thiếu VRAM, hệ thống tự giảm batch size rồi thu nhỏ canvas trước khi thử lại.
   - `OCR_ENGINE=paddle` (cài thêm `requirements-ocr-quality.txt`): Dùng PP-OCRv5 chạy CPU cho tài liệu tiếng Anh/Việt nhiều cột hoặc chứa slide/code; tách ảnh nội dung nhúng, bỏ nền trang trí, chia cột theo khoảng trắng và đọc từng dòng.
4. **Retry & bảo toàn dữ liệu:** Trang OCR rỗng được thử lại ở DPI cao hơn và giữ lại text native nếu có. `OCR_PAGE_TIMEOUT` (mặc định 120s) áp dụng cho từng trang riêng lẻ. API trả về `total_pages` và `empty_pages` để giao diện hiển thị chính xác độ phủ trang.
5. **Cache theo trang:** Kết quả OCR lưu trong `.ocr-cache/` của từng workspace theo mã engine, ngôn ngữ và phiên bản thuật toán (`OCR_CACHE_VERSION`). Khi xóa PDF hoặc thư viện, cache tương ứng được dọn theo.

## Chia đoạn, Truy xuất & Ngân sách ngữ cảnh

- **Chunking (`rag/chunking.py`):** Mặc định chia theo token của tokenizer embedding (`CHUNK_UNIT=tokens`, `CHUNK_TOKENS=480`, `CHUNK_OVERLAP_TOKENS=72`).
- **Câu hỏi chi tiết:** Truy xuất `RETRIEVAL_K` (mặc định 4) đoạn bằng MMR trên ChromaDB, tùy chọn bật `RERANK_ENABLED=true` (`BAAI/bge-reranker-v2-m3`).
- **Câu hỏi tổng quan (`rag/retriever.py`):** Khi người dùng hỏi tóm tắt toàn bộ thư viện, retriever lấy đại diện từ từng file PDF trong thư viện (tối đa `MAX_CONTEXT_CHUNKS=12`) và phân bổ ngân sách token (`CONTEXT_TOKEN_BUDGET=1800`) để một file dài không lấn át các file còn lại.
- **Lọc theo tên file & tìm kiếm mã nguồn (`rag/code_search.py`):** Khi câu hỏi nhắc tên PDF cụ thể, phạm vi tìm kiếm được khoanh vào file đó. Với truy vấn liên quan đến tên hàm hoặc câu lệnh, tìm kiếm literal bổ sung tối đa 2 đoạn code khớp chính xác bên cạnh kết quả ngữ nghĩa.

## Công cụ kiểm tra & tái dựng chỉ mục

- `python -m scripts.check_ocr_sample <path.pdf> --page <n>`: Kiểm tra nhanh chất lượng OCR trên một trang cụ thể.
- `python -m scripts.check_ocr_quality <path.pdf> --page <n>`: Kiểm tra hồi quy nhận diện mã nguồn trên trang mật độ cao.
- `python -m scripts.check_retrieval_coverage --user-id <id> --topic <slug> --source <pdf_dir>`: Đối chiếu SHA-256, số trang và vector giữa thư mục nguồn, MySQL và ChromaDB.
- `python -m scripts.repair_ocr_index`: Dựng lại chỉ mục cho các PDF khớp SHA-256 khi thay đổi engine OCR (có sao lưu bản ghi cũ, giữ nguyên lịch sử chat).
