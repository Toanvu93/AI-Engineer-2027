// Chuyển từ data.js / weeks-p*.js. Chỉ đổi định dạng, không sửa nội dung.
import type { Roadmap } from "../types";

export const ROADMAP: Roadmap = {
  start: "2027-01-04",
  phases: [
    {
      id: 1,
      name: "Nền tảng",
      sub: "Python, Git, SQL",
      weeks: [1, 12],
      project:
        "CLI Python gọi một API công khai, lưu kết quả vào SQLite hoặc Postgres, có pytest, README và lịch sử commit rõ ràng.",
      criteria: [
        "Repo chạy được từ đầu bằng lệnh trong README trên máy sạch.",
        "Tự viết được truy vấn có JOIN, GROUP BY và window function mà không cần tra cú pháp.",
        "Có ít nhất 5 Pull Request đã merge trong repo.",
      ],
    },
    {
      id: 2,
      name: "Data fundamentals",
      sub: "ETL/ELT, dbt, warehouse",
      weeks: [13, 22],
      project:
        "Pipeline lấy bộ dữ liệu lớn (ví dụ NYC Taxi), nạp vào Postgres hoặc BigQuery, biến đổi bằng dbt, có test chất lượng dữ liệu và dashboard.",
      criteria: [
        "Pipeline chạy từ dữ liệu thô đến dashboard, chạy lại được mà không tạo dữ liệu trùng.",
        "Có ít nhất 5 test dbt và tài liệu model sinh tự động.",
        "Giải thích được vì sao chọn ELT thay vì ETL cho dự án này.",
      ],
    },
    {
      id: 3,
      name: "LLM Engineering",
      sub: "RAG, evaluation",
      weeks: [23, 35],
      project:
        "Chatbot RAG trên bộ tài liệu bạn chọn, giao diện React/Next.js có streaming và trích dẫn nguồn, kèm báo cáo eval trước và sau cải tiến.",
      criteria: [
        "Bộ eval chạy bằng một lệnh và nêu được số đo cụ thể trước/sau mỗi cải tiến.",
        "Ứng dụng trả lời kèm nguồn trích dẫn và biết từ chối khi không có thông tin.",
        "Giải thích được lựa chọn chunking, embedding và reranking của mình.",
      ],
    },
    {
      id: 4,
      name: "Production và CI/CD",
      sub: "Docker, deploy, observability",
      weeks: [36, 44],
      project:
        "Nâng dự án 3 thành dịch vụ chạy trên cloud với pipeline CI/CD: lint, test, build image, chạy eval, deploy.",
      criteria: [
        "Merge vào main tự động deploy; PR có lint, test và eval chạy tự động.",
        "Xem được log và chi phí của từng request LLM.",
        "Thử phá cố ý một prompt: CI phải báo đỏ.",
      ],
    },
    {
      id: 5,
      name: "Hướng senior",
      sub: "Orchestration, agents, system design",
      weeks: [45, 52],
      project:
        "Một sản phẩm end-to-end bạn dùng hằng ngày: pipeline có lịch, kho dữ liệu, ứng dụng RAG hoặc agent, CI/CD, eval và dashboard chi phí.",
      criteria: [
        "Dự án đỉnh chạy tự động theo lịch, có CI/CD, eval và dashboard chi phí.",
        "Trình bày được kiến trúc và các đánh đổi (chi phí, độ trễ, độ chính xác) trong 10 phút.",
        "Có bài viết hoặc demo công khai để gửi nhà tuyển dụng.",
      ],
    },
  ],
  weeks: [
    {
      w: 1,
      t: "Chuẩn bị môi trường",
      d: "Cài Python bằng uv và VS Code; tạo GitHub và repo de-ai-phase1. Xem CS50P bài 0 (hàm, biến).",
    },
    {
      w: 2,
      t: "Điều kiện và vòng lặp",
      d: "CS50P bài 1 và 2. Làm 1–2 problem set; bỏ qua phần đã quen từ JavaScript.",
    },
    {
      w: 3,
      t: "Exception và thư viện",
      d: "CS50P bài 3 và 4. Tập đọc traceback và dùng venv.",
    },
    {
      w: 4,
      t: "Unit test và file I/O",
      d: "CS50P bài 5 và 6. Viết pytest đầu tiên cho code của bạn.",
    },
    {
      w: 5,
      t: "Git và Pull Request",
      d: "Commit, branch, merge, PR trên GitHub. Từ giờ mọi thay đổi đi qua branch và PR, kể cả khi làm một mình.",
    },
    {
      w: 6,
      t: "Python gọi API",
      d: "requests hoặc httpx, JSON, type hints, đọc biến môi trường cho API key.",
    },
    {
      w: 7,
      t: "SQL cơ bản",
      d: "SELECT, WHERE, ORDER BY, LIMIT (SQLBolt hoặc bài tập tương đương).",
    },
    {
      w: 8,
      t: "JOIN và GROUP BY",
      d: "Các loại JOIN, GROUP BY, HAVING, hàm tổng hợp.",
    },
    {
      w: 9,
      t: "SQL nâng cao",
      d: "CTE, subquery, window function (ROW_NUMBER, LAG, SUM OVER).",
    },
    {
      w: 10,
      t: "Thiết kế bảng",
      d: "Cài Postgres hoặc dùng SQLite; khóa chính, khóa ngoại, index cơ bản cho dự án 1.",
    },
    {
      w: 11,
      t: "Dự án 1: viết CLI",
      d: "Lấy dữ liệu từ API và ghi vào DB; tách hàm, xử lý lỗi, thêm retry.",
    },
    {
      w: 12,
      t: "Dự án 1: hoàn thiện",
      d: "Test, README, tag v0.1. Nhờ Claude review code và ghi lại 3 điều rút ra.",
    },
    {
      w: 13,
      t: "pandas cơ bản",
      d: "Đọc CSV/Parquet, lọc, xử lý giá trị thiếu, đổi kiểu dữ liệu trên một file dữ liệu thật.",
    },
    {
      w: 14,
      t: "pandas nâng cao",
      d: "groupby, merge, pivot; so sánh cùng một phép tính viết bằng SQL và bằng pandas.",
    },
    {
      w: 15,
      t: "Data modeling",
      d: "Normalization, fact table, dimension table, star schema; vẽ schema cho bộ dữ liệu của bạn.",
    },
    {
      w: 16,
      t: "Docker và Postgres",
      d: "Zoomcamp: chạy Postgres bằng Docker, viết script nạp dữ liệu (ingestion).",
    },
    {
      w: 17,
      t: "Orchestration",
      d: "Zoomcamp: workflow, lịch chạy, retry, backfill. Lập lịch cho script nạp dữ liệu.",
    },
    {
      w: 18,
      t: "Data warehouse",
      d: "Zoomcamp 03-data-warehouse: BigQuery, partitioning, clustering, OLTP so với OLAP. Nếu không muốn dùng GCP, thay bằng Postgres hoặc DuckDB.",
      opt: false,
    },
    {
      w: 19,
      t: "dbt, phần 1",
      d: "dbt Learn Fundamentals: cài dbt, viết model, dùng ref, chạy dbt run.",
    },
    {
      w: 20,
      t: "dbt, phần 2",
      d: "Test (unique, not_null), tài liệu tự sinh, source freshness.",
    },
    {
      w: 21,
      t: "Dashboard",
      d: "Streamlit hoặc Metabase đọc từ bảng đã biến đổi. Dùng kỹ năng frontend để làm giao diện gọn.",
    },
    {
      w: 22,
      t: "Dự án 2: hoàn thiện",
      d: "Nối các phần thành pipeline chạy một lệnh; README có sơ đồ luồng dữ liệu và lý do các lựa chọn thiết kế.",
    },
    {
      w: 23,
      t: "Claude API cơ bản",
      d: "anthropics/courses: API key, tham số model, hội thoại nhiều lượt, streaming. Gọi API từ Python.",
    },
    {
      w: 24,
      t: "Prompt engineering",
      d: "Tutorial tương tác: cấu trúc prompt, thẻ XML, ví dụ mẫu, định dạng đầu ra.",
    },
    {
      w: 25,
      t: "Tool use",
      d: "Tool schema, xử lý tool call, trả kết quả tool, hội thoại nhiều lượt.",
    },
    {
      w: 26,
      t: "Structured output",
      d: "JSON schema và Pydantic; xử lý khi model trả sai định dạng. Tùy chọn: khóa Real-world prompting.",
    },
    {
      w: 27,
      t: "RAG nhập môn",
      d: "LLM Zoomcamp module 1: RAG là gì, dựng Q&A đơn giản trên FAQ.",
    },
    {
      w: 28,
      t: "Vector search",
      d: "Embedding, cosine similarity, tìm kiếm văn bản so với tìm kiếm vector.",
    },
    {
      w: 29,
      t: "Nạp tài liệu thật",
      d: "pgvector hoặc Qdrant: chunking, metadata, cập nhật khi tài liệu thay đổi.",
    },
    {
      w: 30,
      t: "Hybrid search và rerank",
      d: "Hybrid search, reranking; so sánh kết quả trước và sau trên 10 câu hỏi mẫu.",
    },
    {
      w: 31,
      t: "Evaluation nhập môn",
      d: "Khóa Prompt evaluations của Anthropic và chuỗi email 17 phần về AI Evals của Hamel Husain.",
    },
    {
      w: 32,
      t: "Bộ eval của bạn",
      d: "30–50 câu hỏi chuẩn; đo hit rate và chất lượng câu trả lời; thử LLM-as-judge và đối chiếu với đánh giá của bạn.",
    },
    {
      w: 33,
      t: "Phân tích lỗi",
      d: "Đọc 30 câu trả lời sai, nhóm nguyên nhân, sửa nhóm lớn nhất. Thêm monitoring cơ bản: log câu hỏi, độ trễ, chi phí.",
    },
    {
      w: 34,
      t: "Giao diện web",
      d: "React/Next.js có streaming, hiển thị nguồn trích dẫn, nút đánh giá đúng/sai.",
    },
    {
      w: 35,
      t: "Dự án 3: hoàn thiện",
      d: "README, sơ đồ kiến trúc, báo cáo eval trước và sau cải tiến. Nhờ Claude review.",
    },
    {
      w: 36,
      t: "Docker cơ bản",
      d: "Image, container, Dockerfile, volume, biến môi trường. Đóng gói backend của dự án 3.",
    },
    {
      w: 37,
      t: "Docker Compose",
      d: "Chạy app, vector DB và Postgres cùng lúc; multi-stage build để giảm dung lượng image.",
    },
    {
      w: 38,
      t: "GitHub Actions: CI",
      d: "Workflow, job, step, trigger. Job lint (ruff) và test (pytest) cho mỗi PR; thêm pre-commit hook.",
    },
    {
      w: 39,
      t: "GitHub Actions nâng cao",
      d: "Build và push image lên registry, cache dependency, quản lý secret, bảo vệ branch main.",
    },
    {
      w: 40,
      t: "Deploy lên cloud",
      d: "Cloud Run, Fly.io hoặc Railway; tự động deploy khi merge vào main.",
    },
    {
      w: 41,
      t: "Observability",
      d: "Log có cấu trúc, tracing từng lời gọi LLM, đo độ trễ, token và chi phí.",
    },
    {
      w: 42,
      t: "Eval trong CI",
      d: "Chạy bộ eval trên mỗi PR; làm build thất bại khi điểm eval tụt dưới ngưỡng bạn đặt.",
    },
    {
      w: 43,
      t: "Terraform",
      d: "Khai báo hạ tầng của dự án bằng code. Tùy chọn nếu hạn chế thời gian.",
      opt: true,
    },
    {
      w: 44,
      t: "Dự án 4: hoàn thiện",
      d: "Sơ đồ pipeline CI/CD trong README, hướng dẫn rollback, ghi lại chi phí chạy mỗi tháng.",
    },
    {
      w: 45,
      t: "Orchestration nâng cao",
      d: "Airflow hoặc Dagster (chọn một): DAG, dependency, retry, backfill, cảnh báo khi job lỗi.",
    },
    {
      w: 46,
      t: "Chất lượng dữ liệu và Spark",
      d: "Test dbt nâng cao, kiểm tra schema và freshness, dữ liệu đến muộn. Spark (module 06-batch) ở mức khái niệm. Tùy chọn: làm bài tập.",
      opt: true,
    },
    {
      w: 47,
      t: "Streaming",
      d: "Kafka/Redpanda, producer và consumer, windowing (module 07-streaming), mức khái niệm.",
      opt: true,
    },
    {
      w: 48,
      t: "Agent",
      d: "Vòng lặp tool-calling, workflow nhiều bước; khi nào dùng agent và khi nào dùng pipeline cố định.",
    },
    {
      w: 49,
      t: "Độ tin cậy của agent",
      d: "Giới hạn số bước, retry có điều kiện, guardrails, log từng bước; thêm tình huống agent vào bộ eval.",
    },
    {
      w: 50,
      t: "System design cho AI",
      d: "Cache, queue, rate limit, quản lý chi phí token, bảo mật dữ liệu. Vẽ sơ đồ kiến trúc cho dự án đỉnh.",
    },
    {
      w: 51,
      t: "Dự án đỉnh",
      d: "Ghép pipeline, RAG hoặc agent và CI/CD; chạy eval và ghi lại số liệu.",
    },
    {
      w: 52,
      t: "Hoàn thiện và portfolio",
      d: "README, bài viết về các quyết định thiết kế, cập nhật CV/LinkedIn, luyện 3 câu system design về AI và data.",
    },
  ],
};
