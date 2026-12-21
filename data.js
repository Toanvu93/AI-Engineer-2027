/* Nội dung lộ trình: 5 giai đoạn, 52 tuần, kiến thức, kỹ năng, tài nguyên. */
window.ROADMAP = {
  start: "2027-01-04",
  phases: [
    { id: 1, name: "Nền tảng", sub: "Python, Git, SQL", weeks: [1, 12],
      project: "CLI Python gọi một API công khai, lưu kết quả vào SQLite hoặc Postgres, có pytest, README và lịch sử commit rõ ràng.",
      criteria: [
        "Repo chạy được từ đầu bằng lệnh trong README trên máy sạch.",
        "Tự viết được truy vấn có JOIN, GROUP BY và window function mà không cần tra cú pháp.",
        "Có ít nhất 5 Pull Request đã merge trong repo."
      ] },
    { id: 2, name: "Data fundamentals", sub: "ETL/ELT, dbt, warehouse", weeks: [13, 22],
      project: "Pipeline lấy bộ dữ liệu lớn (ví dụ NYC Taxi), nạp vào Postgres hoặc BigQuery, biến đổi bằng dbt, có test chất lượng dữ liệu và dashboard.",
      criteria: [
        "Pipeline chạy từ dữ liệu thô đến dashboard, chạy lại được mà không tạo dữ liệu trùng.",
        "Có ít nhất 5 test dbt và tài liệu model sinh tự động.",
        "Giải thích được vì sao chọn ELT thay vì ETL cho dự án này."
      ] },
    { id: 3, name: "LLM Engineering", sub: "RAG, evaluation", weeks: [23, 35],
      project: "Chatbot RAG trên bộ tài liệu bạn chọn, giao diện React/Next.js có streaming và trích dẫn nguồn, kèm báo cáo eval trước và sau cải tiến.",
      criteria: [
        "Bộ eval chạy bằng một lệnh và nêu được số đo cụ thể trước/sau mỗi cải tiến.",
        "Ứng dụng trả lời kèm nguồn trích dẫn và biết từ chối khi không có thông tin.",
        "Giải thích được lựa chọn chunking, embedding và reranking của mình."
      ] },
    { id: 4, name: "Production và CI/CD", sub: "Docker, deploy, observability", weeks: [36, 44],
      project: "Nâng dự án 3 thành dịch vụ chạy trên cloud với pipeline CI/CD: lint, test, build image, chạy eval, deploy.",
      criteria: [
        "Merge vào main tự động deploy; PR có lint, test và eval chạy tự động.",
        "Xem được log và chi phí của từng request LLM.",
        "Thử phá cố ý một prompt: CI phải báo đỏ."
      ] },
    { id: 5, name: "Hướng senior", sub: "Orchestration, agents, system design", weeks: [45, 52],
      project: "Một sản phẩm end-to-end bạn dùng hằng ngày: pipeline có lịch, kho dữ liệu, ứng dụng RAG hoặc agent, CI/CD, eval và dashboard chi phí.",
      criteria: [
        "Dự án đỉnh chạy tự động theo lịch, có CI/CD, eval và dashboard chi phí.",
        "Trình bày được kiến trúc và các đánh đổi (chi phí, độ trễ, độ chính xác) trong 10 phút.",
        "Có bài viết hoặc demo công khai để gửi nhà tuyển dụng."
      ] }
  ],
  weeks: [
    { w: 1, t: "Chuẩn bị môi trường", d: "Cài Python bằng uv và VS Code; tạo GitHub và repo de-ai-phase1. Xem CS50P bài 0 (hàm, biến)." },
    { w: 2, t: "Điều kiện và vòng lặp", d: "CS50P bài 1 và 2. Làm 1–2 problem set; bỏ qua phần đã quen từ JavaScript." },
    { w: 3, t: "Exception và thư viện", d: "CS50P bài 3 và 4. Tập đọc traceback và dùng venv." },
    { w: 4, t: "Unit test và file I/O", d: "CS50P bài 5 và 6. Viết pytest đầu tiên cho code của bạn." },
    { w: 5, t: "Git và Pull Request", d: "Commit, branch, merge, PR trên GitHub. Từ giờ mọi thay đổi đi qua branch và PR, kể cả khi làm một mình." },
    { w: 6, t: "Python gọi API", d: "requests hoặc httpx, JSON, type hints, đọc biến môi trường cho API key." },
    { w: 7, t: "SQL cơ bản", d: "SELECT, WHERE, ORDER BY, LIMIT (SQLBolt hoặc bài tập tương đương)." },
    { w: 8, t: "JOIN và GROUP BY", d: "Các loại JOIN, GROUP BY, HAVING, hàm tổng hợp." },
    { w: 9, t: "SQL nâng cao", d: "CTE, subquery, window function (ROW_NUMBER, LAG, SUM OVER)." },
    { w: 10, t: "Thiết kế bảng", d: "Cài Postgres hoặc dùng SQLite; khóa chính, khóa ngoại, index cơ bản cho dự án 1." },
    { w: 11, t: "Dự án 1: viết CLI", d: "Lấy dữ liệu từ API và ghi vào DB; tách hàm, xử lý lỗi, thêm retry." },
    { w: 12, t: "Dự án 1: hoàn thiện", d: "Test, README, tag v0.1. Nhờ Claude review code và ghi lại 3 điều rút ra." },

    { w: 13, t: "pandas cơ bản", d: "Đọc CSV/Parquet, lọc, xử lý giá trị thiếu, đổi kiểu dữ liệu trên một file dữ liệu thật." },
    { w: 14, t: "pandas nâng cao", d: "groupby, merge, pivot; so sánh cùng một phép tính viết bằng SQL và bằng pandas." },
    { w: 15, t: "Data modeling", d: "Normalization, fact table, dimension table, star schema; vẽ schema cho bộ dữ liệu của bạn." },
    { w: 16, t: "Docker và Postgres", d: "Zoomcamp: chạy Postgres bằng Docker, viết script nạp dữ liệu (ingestion)." },
    { w: 17, t: "Orchestration", d: "Zoomcamp: workflow, lịch chạy, retry, backfill. Lập lịch cho script nạp dữ liệu." },
    { w: 18, t: "Data warehouse", d: "Zoomcamp 03-data-warehouse: BigQuery, partitioning, clustering, OLTP so với OLAP. Nếu không muốn dùng GCP, thay bằng Postgres hoặc DuckDB.", opt: false },
    { w: 19, t: "dbt, phần 1", d: "dbt Learn Fundamentals: cài dbt, viết model, dùng ref, chạy dbt run." },
    { w: 20, t: "dbt, phần 2", d: "Test (unique, not_null), tài liệu tự sinh, source freshness." },
    { w: 21, t: "Dashboard", d: "Streamlit hoặc Metabase đọc từ bảng đã biến đổi. Dùng kỹ năng frontend để làm giao diện gọn." },
    { w: 22, t: "Dự án 2: hoàn thiện", d: "Nối các phần thành pipeline chạy một lệnh; README có sơ đồ luồng dữ liệu và lý do các lựa chọn thiết kế." },

    { w: 23, t: "Claude API cơ bản", d: "anthropics/courses: API key, tham số model, hội thoại nhiều lượt, streaming. Gọi API từ Python." },
    { w: 24, t: "Prompt engineering", d: "Tutorial tương tác: cấu trúc prompt, thẻ XML, ví dụ mẫu, định dạng đầu ra." },
    { w: 25, t: "Tool use", d: "Tool schema, xử lý tool call, trả kết quả tool, hội thoại nhiều lượt." },
    { w: 26, t: "Structured output", d: "JSON schema và Pydantic; xử lý khi model trả sai định dạng. Tùy chọn: khóa Real-world prompting." },
    { w: 27, t: "RAG nhập môn", d: "LLM Zoomcamp module 1: RAG là gì, dựng Q&A đơn giản trên FAQ." },
    { w: 28, t: "Vector search", d: "Embedding, cosine similarity, tìm kiếm văn bản so với tìm kiếm vector." },
    { w: 29, t: "Nạp tài liệu thật", d: "pgvector hoặc Qdrant: chunking, metadata, cập nhật khi tài liệu thay đổi." },
    { w: 30, t: "Hybrid search và rerank", d: "Hybrid search, reranking; so sánh kết quả trước và sau trên 10 câu hỏi mẫu." },
    { w: 31, t: "Evaluation nhập môn", d: "Khóa Prompt evaluations của Anthropic và chuỗi email 17 phần về AI Evals của Hamel Husain." },
    { w: 32, t: "Bộ eval của bạn", d: "30–50 câu hỏi chuẩn; đo hit rate và chất lượng câu trả lời; thử LLM-as-judge và đối chiếu với đánh giá của bạn." },
    { w: 33, t: "Phân tích lỗi", d: "Đọc 30 câu trả lời sai, nhóm nguyên nhân, sửa nhóm lớn nhất. Thêm monitoring cơ bản: log câu hỏi, độ trễ, chi phí." },
    { w: 34, t: "Giao diện web", d: "React/Next.js có streaming, hiển thị nguồn trích dẫn, nút đánh giá đúng/sai." },
    { w: 35, t: "Dự án 3: hoàn thiện", d: "README, sơ đồ kiến trúc, báo cáo eval trước và sau cải tiến. Nhờ Claude review." },

    { w: 36, t: "Docker cơ bản", d: "Image, container, Dockerfile, volume, biến môi trường. Đóng gói backend của dự án 3." },
    { w: 37, t: "Docker Compose", d: "Chạy app, vector DB và Postgres cùng lúc; multi-stage build để giảm dung lượng image." },
    { w: 38, t: "GitHub Actions: CI", d: "Workflow, job, step, trigger. Job lint (ruff) và test (pytest) cho mỗi PR; thêm pre-commit hook." },
    { w: 39, t: "GitHub Actions nâng cao", d: "Build và push image lên registry, cache dependency, quản lý secret, bảo vệ branch main." },
    { w: 40, t: "Deploy lên cloud", d: "Cloud Run, Fly.io hoặc Railway; tự động deploy khi merge vào main." },
    { w: 41, t: "Observability", d: "Log có cấu trúc, tracing từng lời gọi LLM, đo độ trễ, token và chi phí." },
    { w: 42, t: "Eval trong CI", d: "Chạy bộ eval trên mỗi PR; làm build thất bại khi điểm eval tụt dưới ngưỡng bạn đặt." },
    { w: 43, t: "Terraform", d: "Khai báo hạ tầng của dự án bằng code. Tùy chọn nếu hạn chế thời gian.", opt: true },
    { w: 44, t: "Dự án 4: hoàn thiện", d: "Sơ đồ pipeline CI/CD trong README, hướng dẫn rollback, ghi lại chi phí chạy mỗi tháng." },

    { w: 45, t: "Orchestration nâng cao", d: "Airflow hoặc Dagster (chọn một): DAG, dependency, retry, backfill, cảnh báo khi job lỗi." },
    { w: 46, t: "Chất lượng dữ liệu và Spark", d: "Test dbt nâng cao, kiểm tra schema và freshness, dữ liệu đến muộn. Spark (module 06-batch) ở mức khái niệm. Tùy chọn: làm bài tập.", opt: true },
    { w: 47, t: "Streaming", d: "Kafka/Redpanda, producer và consumer, windowing (module 07-streaming), mức khái niệm.", opt: true },
    { w: 48, t: "Agent", d: "Vòng lặp tool-calling, workflow nhiều bước; khi nào dùng agent và khi nào dùng pipeline cố định." },
    { w: 49, t: "Độ tin cậy của agent", d: "Giới hạn số bước, retry có điều kiện, guardrails, log từng bước; thêm tình huống agent vào bộ eval." },
    { w: 50, t: "System design cho AI", d: "Cache, queue, rate limit, quản lý chi phí token, bảo mật dữ liệu. Vẽ sơ đồ kiến trúc cho dự án đỉnh." },
    { w: 51, t: "Dự án đỉnh", d: "Ghép pipeline, RAG hoặc agent và CI/CD; chạy eval và ghi lại số liệu." },
    { w: 52, t: "Hoàn thiện và portfolio", d: "README, bài viết về các quyết định thiết kế, cập nhật CV/LinkedIn, luyện 3 câu system design về AI và data." }
  ]
};

/* Kiến thức theo giai đoạn: n = chủ đề, c = khái niệm, q = câu tự kiểm tra. s = kỹ năng. */
window.KNOW = {
  1: {
    topics: [
      { n: "Python cơ bản", c: "list, dict, set, tuple; hàm; comprehension; class và dataclass; generator; exception; context manager; module và package; type hints", q: "Khi nào dùng set thay vì list? Vì sao nên dùng generator khi đọc file lớn?" },
      { n: "Môi trường Python", c: "venv/uv, pyproject.toml, khóa phiên bản dependency, biến môi trường, file .env", q: "Vì sao không commit file .env lên Git?" },
      { n: "Testing", c: "pytest, assert, fixture, mock, test đơn vị so với test tích hợp, độ phủ test", q: "Làm sao test một hàm gọi API ngoài mà không gọi thật?" },
      { n: "Git", c: "working tree, staging, commit, branch, merge so với rebase, Pull Request, giải quyết conflict, .gitignore", q: "Khác biệt giữa merge và rebase? Làm sao hoàn tác một commit đã push?" },
      { n: "Dòng lệnh", c: "cd, ls, grep, curl, pipe, biến môi trường, quyền file, SSH cơ bản", q: "Dùng pipe để lọc dòng lỗi trong file log như thế nào?" },
      { n: "HTTP và API", c: "REST, method, status code, header, xác thực (API key, bearer token), phân trang, rate limit, JSON", q: "API trả mã 429 thì bạn xử lý thế nào?" },
      { n: "SQL", c: "mô hình quan hệ, khóa chính/ngoại, JOIN, GROUP BY, CTE, window function, index, transaction (ACID), EXPLAIN", q: "Viết truy vấn lấy 3 đơn hàng gần nhất của mỗi khách. Index giúp gì và đánh đổi gì?" }
    ],
    skills: [
      "Đọc traceback và tự tìm được dòng gây lỗi trước khi hỏi ai.",
      "Chia một bài toán thành các hàm nhỏ, mỗi hàm một việc.",
      "Viết commit message rõ ràng và PR có mô tả thay đổi.",
      "Đọc tài liệu chính thức của thư viện, không chỉ dựa vào ví dụ trên mạng.",
      "Viết README để người khác chạy được dự án."
    ]
  },
  2: {
    topics: [
      { n: "Xử lý dữ liệu bảng", c: "DataFrame, kiểu dữ liệu, vector hóa so với vòng lặp, giá trị thiếu, groupby, merge; CSV so với Parquet", q: "Vì sao Parquet thường nhanh và nhẹ hơn CSV cho phân tích?" },
      { n: "Data modeling", c: "OLTP so với OLAP, chuẩn hóa, star schema, fact và dimension, độ chi tiết (grain), surrogate key, slowly changing dimension", q: "Grain của bảng fact đơn hàng là gì và vì sao phải xác định trước?" },
      { n: "ETL và ELT", c: "extract-load-transform, batch so với streaming, nạp tăng dần (incremental), backfill, thay đổi schema nguồn", q: "Pipeline chạy 2 lần liên tiếp có sinh dữ liệu trùng không? Vì sao?" },
      { n: "Kho dữ liệu", c: "lưu trữ cột, partition, clustering, data lake so với warehouse, mô hình tính phí theo lượng dữ liệu quét", q: "Partition theo cột nào để giảm chi phí truy vấn theo ngày?" },
      { n: "dbt", c: "model, ref, source, materialization (view, table, incremental), test, tài liệu, DAG phụ thuộc, phân lớp staging và marts", q: "Khi nào dùng incremental model thay vì table?" },
      { n: "Orchestration", c: "DAG, lịch chạy, retry, chạy lại an toàn, cảnh báo", q: "Nếu task thứ 3 lỗi, bạn chạy lại từ đâu và cần đảm bảo gì?" },
      { n: "Chất lượng dữ liệu", c: "null, trùng lặp, độ mới (freshness), kiểm tra ràng buộc, khái niệm data contract", q: "Bạn phát hiện bảng hôm nay thiếu dữ liệu bằng cách nào?" },
      { n: "Trực quan hóa", c: "chọn loại biểu đồ, trục và đơn vị, Streamlit", q: "Biểu đồ nào phù hợp để so sánh doanh thu theo tháng?" }
    ],
    skills: [
      "Viết SQL dễ đọc: CTE đặt tên rõ, không lồng quá 2 tầng.",
      "Thiết kế pipeline chạy lại được mà không làm hỏng dữ liệu.",
      "Đối chiếu số liệu giữa nguồn và đích để phát hiện sai lệch.",
      "Ước lượng chi phí cloud trước khi chạy truy vấn lớn.",
      "Ghi lại lý do các quyết định thiết kế trong README."
    ]
  },
  3: {
    topics: [
      { n: "Nền tảng LLM", c: "token, context window, temperature, system prompt so với user prompt, hallucination, đánh đổi giữa model lớn và nhỏ về chi phí và độ trễ", q: "Vì sao cùng một prompt có thể cho kết quả khác nhau giữa 2 lần chạy?" },
      { n: "Prompting", c: "hướng dẫn rõ và cụ thể, cấu trúc bằng thẻ XML, ví dụ mẫu (few-shot), định dạng đầu ra, xử lý trường hợp không biết", q: "Viết lại một prompt mơ hồ để đầu ra luôn là JSON hợp lệ." },
      { n: "Structured output và tool use", c: "JSON schema, Pydantic, tool schema, vòng lặp gọi tool, kiểm tra đầu ra, retry khi sai", q: "Model trả JSON sai định dạng, luồng xử lý của bạn là gì?" },
      { n: "Embedding và vector search", c: "embedding là gì, cosine similarity, tìm kiếm gần đúng (ANN), index vector, lọc theo metadata", q: "Vì sao tìm kiếm vector bắt được câu đồng nghĩa nhưng đôi khi bỏ sót từ khóa chính xác?" },
      { n: "RAG", c: "chuỗi ingest, chunk, embed, lưu, truy xuất, rerank, sinh câu trả lời, trích dẫn; chiến lược chunking; hybrid search; viết lại câu hỏi", q: "Lỗi nằm ở truy xuất hay ở sinh câu trả lời? Bạn phân biệt bằng cách nào?" },
      { n: "Evaluation", c: "bộ câu hỏi chuẩn, hit rate, MRR, recall@k, LLM-as-judge, căn chỉnh với đánh giá của người, phân tích lỗi, kiểm tra hồi quy", q: "Làm sao biết thay đổi prompt hôm nay tốt hơn hôm qua?" },
      { n: "Giao diện cho LLM", c: "streaming (SSE), trạng thái đang tải, hiển thị trích dẫn, thu phản hồi của người dùng", q: "Vì sao streaming làm người dùng cảm thấy nhanh hơn dù tổng thời gian không đổi?" },
      { n: "An toàn cơ bản", c: "prompt injection, dữ liệu cá nhân (PII), rò rỉ dữ liệu, giới hạn quyền của tool", q: "Tài liệu chứa câu \"bỏ qua mọi hướng dẫn trước\" thì hệ thống của bạn đề phòng thế nào?" }
    ],
    skills: [
      "Xây bộ dữ liệu đánh giá từ dữ liệu thật và tự chấm điểm để hiểu lỗi.",
      "Thử nghiệm có kỷ luật: mỗi lần chỉ đổi một biến, ghi lại kết quả.",
      "Đọc log từng lần gọi LLM để tìm nguyên nhân câu trả lời sai.",
      "Ước lượng chi phí token cho một lượt hỏi và cho một tháng.",
      "Dùng kỹ năng frontend để làm giao diện streaming và thu phản hồi."
    ]
  },
  4: {
    topics: [
      { n: "Container", c: "image so với container, layer, Dockerfile, multi-stage build, .dockerignore, chạy không dùng quyền root, volume, mạng, Compose", q: "Vì sao thứ tự các dòng trong Dockerfile ảnh hưởng tốc độ build?" },
      { n: "CI/CD", c: "CI so với CD, trigger, job, step, runner, matrix, cache, artifact, secret, environment, bảo vệ branch", q: "Một PR lỗi test thì điều gì ngăn nó được merge?" },
      { n: "Chiến lược test", c: "test đơn vị, tích hợp, end-to-end; mock lời gọi LLM; dùng eval làm cổng chặn chất lượng", q: "Làm sao test ứng dụng LLM khi đầu ra không cố định?" },
      { n: "Triển khai", c: "rolling, blue/green (khái niệm), rollback, health check, biến cấu hình theo môi trường", q: "Bản mới lỗi sau khi deploy, bạn quay về bản cũ trong bao lâu và bằng cách nào?" },
      { n: "Cloud", c: "quyền tối thiểu (IAM), dịch vụ container serverless, secret manager, cảnh báo chi phí", q: "Vì sao không đặt API key thẳng trong image?" },
      { n: "Infrastructure as Code", c: "Terraform, state, plan so với apply, module (khái niệm)", q: "Vì sao phải xem plan trước khi apply?" },
      { n: "Observability", c: "log có cấu trúc, metric, trace, correlation ID, tracing lời gọi LLM, độ trễ, token, chi phí, cảnh báo", q: "Người dùng báo câu trả lời sai lúc 3 giờ chiều, bạn truy ra request đó thế nào?" }
    ],
    skills: [
      "Đọc log CI và tìm đúng bước gây lỗi trong dưới 10 phút.",
      "Viết workflow YAML từ đầu, không chỉ sao chép mẫu.",
      "Viết runbook ngắn: cách deploy, rollback, xử lý khi hết quota API.",
      "Quản lý secret đúng cách (không commit, không in ra log).",
      "Đặt ngưỡng chi phí và cảnh báo cho dịch vụ bạn triển khai."
    ]
  },
  5: {
    topics: [
      { n: "Orchestration nâng cao", c: "phụ thuộc giữa task, sensor, backfill, task idempotent, chạy theo partition ngày", q: "Backfill 30 ngày dữ liệu cũ mà không đụng dữ liệu hiện tại như thế nào?" },
      { n: "Xử lý dữ liệu phân tán", c: "Spark: partition, shuffle, lazy evaluation; khi nào dùng Spark so với SQL trên warehouse", q: "Dữ liệu 5 GB có cần Spark không? Vì sao?" },
      { n: "Streaming", c: "topic, partition, offset, consumer group, at-least-once so với exactly-once, cửa sổ thời gian, watermark, dữ liệu đến muộn", q: "Khi nào streaming đáng công hơn batch?" },
      { n: "Quản trị dữ liệu", c: "lineage, catalog, PII, phân quyền, thời gian lưu trữ", q: "Ai được xem cột email khách hàng và được kiểm soát thế nào?" },
      { n: "Agent", c: "vòng lặp suy luận và gọi tool, thiết kế tool, trạng thái, workflow so với agent, có người duyệt, MCP (khái niệm), các kiểu lỗi thường gặp", q: "Bài toán nào nên dùng pipeline cố định thay vì agent?" },
      { n: "System design cho AI", c: "đánh đổi chi phí, độ trễ, độ chính xác; cache; queue; rate limit; mở rộng; ước lượng tải", q: "Đến 10.000 người dùng mỗi ngày, thành phần nào vỡ trước và chi phí tăng bao nhiêu?" }
    ],
    skills: [
      "Viết một design doc hoặc ADR nêu lựa chọn, phương án bị loại và đánh đổi.",
      "Review code của người khác và góp ý về thiết kế, không chỉ cú pháp.",
      "Trình bày kiến trúc cho người không chuyên kỹ thuật trong 5 phút.",
      "Ước lượng thời gian và chi phí cho một tính năng dữ liệu hoặc AI.",
      "Viết postmortem ngắn sau một sự cố, kể cả sự cố trong dự án cá nhân."
    ]
  },
  x: {
    topics: [],
    skills: [
      "Debug có hệ thống: tái hiện lỗi, thu hẹp phạm vi, tìm nguyên nhân rồi mới sửa.",
      "Đọc tài liệu chính thức và mã nguồn khi tài liệu không đủ.",
      "Dùng AI như người kèm: tự thử trước, hỏi để hiểu, kiểm chứng đầu ra thay vì chép nguyên.",
      "Ghi chú học tập ngắn mỗi tuần: đã làm gì, điều gì còn mơ hồ, câu hỏi nào chưa trả lời được.",
      "Trình bày bằng số liệu: nêu số đo trước và sau khi cải tiến."
    ]
  }
};

/* Tài nguyên. kind: repo | course | video | doc | book. url rỗng = chỉ hiện tên miền để tự kiểm tra. */
window.RESOURCES = [
  { kind: "repo", t: "DataTalksClub/data-engineering-zoomcamp", u: "https://github.com/datatalksclub/data-engineering-zoomcamp", n: "Giáo trình Data Engineering: Docker, orchestration, warehouse, dbt, batch, streaming, dự án cuối.", p: [2, 5] },
  { kind: "repo", t: "DataTalksClub/llm-zoomcamp", u: "https://github.com/DataTalksClub/llm-zoomcamp", n: "RAG, vector search, agent, evaluation, monitoring; có dự án cuối khóa làm mẫu.", p: [3, 5] },
  { kind: "repo", t: "anthropics/courses", u: "https://github.com/anthropics/courses", n: "5 khóa: API fundamentals, prompt engineering, real-world prompting, prompt evaluations, tool use.", p: [3] },
  { kind: "repo", t: "anthropics/prompt-eng-interactive-tutorial", u: "https://github.com/anthropics/prompt-eng-interactive-tutorial", n: "Bài học prompt tương tác bằng notebook.", p: [3] },
  { kind: "repo", t: "DataTalksClub/notes", u: "https://github.com/DataTalksClub/notes", n: "Ghi chú, FAQ và tài nguyên của cộng đồng cho các Zoomcamp.", p: [2, 3, 4] },
  { kind: "repo", t: "DataTalksClub (tổ chức)", u: "https://github.com/DataTalksClub", n: "Danh mục các khóa miễn phí khác, gồm Machine Learning Zoomcamp nếu muốn học thêm ML cơ bản.", p: [4] },

  { kind: "course", t: "CS50P: Introduction to Programming with Python", u: "https://cs50.harvard.edu/python", n: "Học miễn phí qua OpenCourseWare, 10 tuần.", p: [1] },
  { kind: "course", t: "Data Engineering Zoomcamp", u: "https://datatalks.club/courses/de-zoomcamp", n: "7 module, miễn phí, học tự do. Theo KDNuggets, cohort tiếp theo dự kiến tháng 1/2027.", p: [2, 5] },
  { kind: "course", t: "dbt Learn", u: "https://getdbt.com/dbt-learn", n: "Khóa on-demand miễn phí; dbt Fundamentals khoảng 5 giờ.", p: [2] },
  { kind: "course", t: "LLM Zoomcamp", u: "https://datatalks.club/courses/llm-zoomcamp", n: "11 tuần, hiện học tự do không cần cohort.", p: [3, 5] },
  { kind: "course", t: "MLOps Zoomcamp", u: "https://datatalks.club/courses/mlops-zoomcamp", n: "6 module; lấy phần CI/CD, testing, Terraform, monitoring.", p: [4] },
  { kind: "course", t: "Anthropic Academy: Building with the Claude API", u: "https://anthropic.skilljar.com/claude-with-the-anthropic-api/287747", n: "Prompt eval, tool use, RAG, agent, MCP. Cần đăng ký tài khoản.", p: [3, 5] },
  { kind: "course", t: "Chuỗi email AI Evals (Hamel Husain, Shreya Shankar)", u: "https://ai.hamel.dev/eval-course", n: "17 phần miễn phí kèm 2 ebook về evals.", p: [3] },
  { kind: "course", t: "Khóa mở về LLM do chuyên gia thực chiến dẫn", u: "https://hamel.dev/blog/posts/course/", n: "Hơn 40 giờ nội dung về evals, RAG, fine-tuning, xây ứng dụng.", p: [3] },

  { kind: "video", t: "Playlist Data Engineering Zoomcamp", u: "https://www.youtube.com/playlist?list=PL3MmuxUbc_hJed7dXYoJw8DoCuVHhGEQb", n: "Kênh DataTalksClub.", p: [2, 5] },
  { kind: "video", t: "Playlist LLM Zoomcamp", u: "https://www.youtube.com/playlist?list=PL3MmuxUbc_hLZFNgSad56pDBKK8KO0XIv", n: "Kênh DataTalksClub; còn có workshop về RAG, evaluation, monitoring.", p: [3, 5] },
  { kind: "video", t: "CS50P: khóa đầy đủ (freeCodeCamp)", u: "https://www.youtube.com/watch?v=nLRL_NcnK-4", n: "Toàn bộ khóa Harvard CS50P trong một video; dùng cho các tuần Python ở giai đoạn 1, có thể tua theo từng bài.", p: [1] },
  { kind: "video", t: "CS50P trên freeCodeCamp", u: "https://www.freecodecamp.org/news/learn-python-from-harvard-university/", n: "10 bài giảng video.", p: [1] },

  { kind: "doc", t: "Simon Willison's Weblog", u: "https://simonwillison.net/", n: "Theo dõi thực hành LLM.", p: [3, 5] },
  { kind: "doc", t: "docs.python.org", u: "", n: "Python.", p: [1] },
  { kind: "doc", t: "docs.pytest.org", u: "", n: "pytest.", p: [1] },
  { kind: "doc", t: "git-scm.com/book", u: "", n: "Pro Git, sách miễn phí.", p: [1] },
  { kind: "doc", t: "sqlbolt.com", u: "", n: "Bài tập SQL tương tác.", p: [1] },
  { kind: "doc", t: "postgresql.org/docs", u: "", n: "PostgreSQL.", p: [1, 2] },
  { kind: "doc", t: "pandas.pydata.org", u: "", n: "pandas, có bài 10 minutes to pandas.", p: [2] },
  { kind: "doc", t: "docs.getdbt.com", u: "", n: "dbt.", p: [2] },
  { kind: "doc", t: "docs.claude.com", u: "", n: "Claude API: tham số, tool use, streaming.", p: [3, 5] },
  { kind: "doc", t: "docs.docker.com", u: "", n: "Get started và Compose.", p: [4] },
  { kind: "doc", t: "docs.github.com/actions", u: "", n: "Quickstart và Secrets.", p: [4] },
  { kind: "doc", t: "developer.hashicorp.com/terraform", u: "", n: "Terraform.", p: [4] },
  { kind: "doc", t: "airflow.apache.org", u: "", n: "Airflow (hoặc docs.dagster.io nếu chọn Dagster).", p: [5] },

  { kind: "book", t: "Fundamentals of Data Engineering", u: "", n: "Joe Reis, Matt Housley. Trả phí; đọc sau giai đoạn 3.", p: [5] },
  { kind: "book", t: "Designing Data-Intensive Applications", u: "", n: "Martin Kleppmann. Trả phí; nền tảng hướng senior.", p: [5] },
  { kind: "book", t: "Evals for AI Engineers", u: "https://www.oreilly.com/library/view/evals-for-ai/9798341660717/ch02.html", n: "Shreya Shankar, Hamel Husain, O'Reilly. Trả phí.", p: [3] }
];

/* Mốc thời gian (giây) trong video CS50P đầy đủ của freeCodeCamp, lấy từ mục lục trong mô tả video. */
window.VIDEO_CHAPTERS = {
  1: { spec: "v:nLRL_NcnK-4", title: "CS50P: khóa đầy đủ (freeCodeCamp)", chapters: [
    { t: "Giới thiệu", s: 0 },
    { t: "Lecture 0 · Hàm, biến", s: 288 }
  ] },
  2: { spec: "v:nLRL_NcnK-4", title: "CS50P: khóa đầy đủ (freeCodeCamp)", chapters: [
    { t: "Lecture 1 · Điều kiện", s: 6624 },
    { t: "Lecture 2 · Vòng lặp", s: 9983 }
  ] },
  3: { spec: "v:nLRL_NcnK-4", title: "CS50P: khóa đầy đủ (freeCodeCamp)", chapters: [
    { t: "Lecture 3 · Exception", s: 14830 },
    { t: "Lecture 4 · Thư viện", s: 17505 }
  ] },
  4: { spec: "v:nLRL_NcnK-4", title: "CS50P: khóa đầy đủ (freeCodeCamp)", chapters: [
    { t: "Lecture 5 · Unit test", s: 22155 },
    { t: "Lecture 6 · File I/O", s: 25222 }
  ] },
  6: { spec: "v:nLRL_NcnK-4", title: "CS50P: khóa đầy đủ (freeCodeCamp)", chapters: [
    { t: "Lecture 9 · Et Cetera (có type hints)", s: 48527 }
  ] }
};
