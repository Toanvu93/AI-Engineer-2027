// Chuyển từ data.js / weeks-p*.js. Chỉ đổi định dạng, không sửa nội dung.
import type { Know } from "../types";

export const KNOW: Know = {
  "1": {
    topics: [
      {
        n: "Python cơ bản",
        c: "list, dict, set, tuple; hàm; comprehension; class và dataclass; generator; exception; context manager; module và package; type hints",
        q: "Khi nào dùng set thay vì list? Vì sao nên dùng generator khi đọc file lớn?",
      },
      {
        n: "Môi trường Python",
        c: "venv/uv, pyproject.toml, khóa phiên bản dependency, biến môi trường, file .env",
        q: "Vì sao không commit file .env lên Git?",
      },
      {
        n: "Testing",
        c: "pytest, assert, fixture, mock, test đơn vị so với test tích hợp, độ phủ test",
        q: "Làm sao test một hàm gọi API ngoài mà không gọi thật?",
      },
      {
        n: "Git",
        c: "working tree, staging, commit, branch, merge so với rebase, Pull Request, giải quyết conflict, .gitignore",
        q: "Khác biệt giữa merge và rebase? Làm sao hoàn tác một commit đã push?",
      },
      {
        n: "Dòng lệnh",
        c: "cd, ls, grep, curl, pipe, biến môi trường, quyền file, SSH cơ bản",
        q: "Dùng pipe để lọc dòng lỗi trong file log như thế nào?",
      },
      {
        n: "HTTP và API",
        c: "REST, method, status code, header, xác thực (API key, bearer token), phân trang, rate limit, JSON",
        q: "API trả mã 429 thì bạn xử lý thế nào?",
      },
      {
        n: "SQL",
        c: "mô hình quan hệ, khóa chính/ngoại, JOIN, GROUP BY, CTE, window function, index, transaction (ACID), EXPLAIN",
        q: "Viết truy vấn lấy 3 đơn hàng gần nhất của mỗi khách. Index giúp gì và đánh đổi gì?",
      },
    ],
    skills: [
      "Đọc traceback và tự tìm được dòng gây lỗi trước khi hỏi ai.",
      "Chia một bài toán thành các hàm nhỏ, mỗi hàm một việc.",
      "Viết commit message rõ ràng và PR có mô tả thay đổi.",
      "Đọc tài liệu chính thức của thư viện, không chỉ dựa vào ví dụ trên mạng.",
      "Viết README để người khác chạy được dự án.",
    ],
  },
  "2": {
    topics: [
      {
        n: "Xử lý dữ liệu bảng",
        c: "DataFrame, kiểu dữ liệu, vector hóa so với vòng lặp, giá trị thiếu, groupby, merge; CSV so với Parquet",
        q: "Vì sao Parquet thường nhanh và nhẹ hơn CSV cho phân tích?",
      },
      {
        n: "Data modeling",
        c: "OLTP so với OLAP, chuẩn hóa, star schema, fact và dimension, độ chi tiết (grain), surrogate key, slowly changing dimension",
        q: "Grain của bảng fact đơn hàng là gì và vì sao phải xác định trước?",
      },
      {
        n: "ETL và ELT",
        c: "extract-load-transform, batch so với streaming, nạp tăng dần (incremental), backfill, thay đổi schema nguồn",
        q: "Pipeline chạy 2 lần liên tiếp có sinh dữ liệu trùng không? Vì sao?",
      },
      {
        n: "Kho dữ liệu",
        c: "lưu trữ cột, partition, clustering, data lake so với warehouse, mô hình tính phí theo lượng dữ liệu quét",
        q: "Partition theo cột nào để giảm chi phí truy vấn theo ngày?",
      },
      {
        n: "dbt",
        c: "model, ref, source, materialization (view, table, incremental), test, tài liệu, DAG phụ thuộc, phân lớp staging và marts",
        q: "Khi nào dùng incremental model thay vì table?",
      },
      {
        n: "Orchestration",
        c: "DAG, lịch chạy, retry, chạy lại an toàn, cảnh báo",
        q: "Nếu task thứ 3 lỗi, bạn chạy lại từ đâu và cần đảm bảo gì?",
      },
      {
        n: "Chất lượng dữ liệu",
        c: "null, trùng lặp, độ mới (freshness), kiểm tra ràng buộc, khái niệm data contract",
        q: "Bạn phát hiện bảng hôm nay thiếu dữ liệu bằng cách nào?",
      },
      {
        n: "Trực quan hóa",
        c: "chọn loại biểu đồ, trục và đơn vị, Streamlit",
        q: "Biểu đồ nào phù hợp để so sánh doanh thu theo tháng?",
      },
    ],
    skills: [
      "Viết SQL dễ đọc: CTE đặt tên rõ, không lồng quá 2 tầng.",
      "Thiết kế pipeline chạy lại được mà không làm hỏng dữ liệu.",
      "Đối chiếu số liệu giữa nguồn và đích để phát hiện sai lệch.",
      "Ước lượng chi phí cloud trước khi chạy truy vấn lớn.",
      "Ghi lại lý do các quyết định thiết kế trong README.",
    ],
  },
  "3": {
    topics: [
      {
        n: "Nền tảng LLM",
        c: "token, context window, temperature, system prompt so với user prompt, hallucination, đánh đổi giữa model lớn và nhỏ về chi phí và độ trễ",
        q: "Vì sao cùng một prompt có thể cho kết quả khác nhau giữa 2 lần chạy?",
      },
      {
        n: "Prompting",
        c: "hướng dẫn rõ và cụ thể, cấu trúc bằng thẻ XML, ví dụ mẫu (few-shot), định dạng đầu ra, xử lý trường hợp không biết",
        q: "Viết lại một prompt mơ hồ để đầu ra luôn là JSON hợp lệ.",
      },
      {
        n: "Structured output và tool use",
        c: "JSON schema, Pydantic, tool schema, vòng lặp gọi tool, kiểm tra đầu ra, retry khi sai",
        q: "Model trả JSON sai định dạng, luồng xử lý của bạn là gì?",
      },
      {
        n: "Embedding và vector search",
        c: "embedding là gì, cosine similarity, tìm kiếm gần đúng (ANN), index vector, lọc theo metadata",
        q: "Vì sao tìm kiếm vector bắt được câu đồng nghĩa nhưng đôi khi bỏ sót từ khóa chính xác?",
      },
      {
        n: "RAG",
        c: "chuỗi ingest, chunk, embed, lưu, truy xuất, rerank, sinh câu trả lời, trích dẫn; chiến lược chunking; hybrid search; viết lại câu hỏi",
        q: "Lỗi nằm ở truy xuất hay ở sinh câu trả lời? Bạn phân biệt bằng cách nào?",
      },
      {
        n: "Evaluation",
        c: "bộ câu hỏi chuẩn, hit rate, MRR, recall@k, LLM-as-judge, căn chỉnh với đánh giá của người, phân tích lỗi, kiểm tra hồi quy",
        q: "Làm sao biết thay đổi prompt hôm nay tốt hơn hôm qua?",
      },
      {
        n: "Giao diện cho LLM",
        c: "streaming (SSE), trạng thái đang tải, hiển thị trích dẫn, thu phản hồi của người dùng",
        q: "Vì sao streaming làm người dùng cảm thấy nhanh hơn dù tổng thời gian không đổi?",
      },
      {
        n: "An toàn cơ bản",
        c: "prompt injection, dữ liệu cá nhân (PII), rò rỉ dữ liệu, giới hạn quyền của tool",
        q: 'Tài liệu chứa câu "bỏ qua mọi hướng dẫn trước" thì hệ thống của bạn đề phòng thế nào?',
      },
    ],
    skills: [
      "Xây bộ dữ liệu đánh giá từ dữ liệu thật và tự chấm điểm để hiểu lỗi.",
      "Thử nghiệm có kỷ luật: mỗi lần chỉ đổi một biến, ghi lại kết quả.",
      "Đọc log từng lần gọi LLM để tìm nguyên nhân câu trả lời sai.",
      "Ước lượng chi phí token cho một lượt hỏi và cho một tháng.",
      "Dùng kỹ năng frontend để làm giao diện streaming và thu phản hồi.",
    ],
  },
  "4": {
    topics: [
      {
        n: "Container",
        c: "image so với container, layer, Dockerfile, multi-stage build, .dockerignore, chạy không dùng quyền root, volume, mạng, Compose",
        q: "Vì sao thứ tự các dòng trong Dockerfile ảnh hưởng tốc độ build?",
      },
      {
        n: "CI/CD",
        c: "CI so với CD, trigger, job, step, runner, matrix, cache, artifact, secret, environment, bảo vệ branch",
        q: "Một PR lỗi test thì điều gì ngăn nó được merge?",
      },
      {
        n: "Chiến lược test",
        c: "test đơn vị, tích hợp, end-to-end; mock lời gọi LLM; dùng eval làm cổng chặn chất lượng",
        q: "Làm sao test ứng dụng LLM khi đầu ra không cố định?",
      },
      {
        n: "Triển khai",
        c: "rolling, blue/green (khái niệm), rollback, health check, biến cấu hình theo môi trường",
        q: "Bản mới lỗi sau khi deploy, bạn quay về bản cũ trong bao lâu và bằng cách nào?",
      },
      {
        n: "Cloud",
        c: "quyền tối thiểu (IAM), dịch vụ container serverless, secret manager, cảnh báo chi phí",
        q: "Vì sao không đặt API key thẳng trong image?",
      },
      {
        n: "Infrastructure as Code",
        c: "Terraform, state, plan so với apply, module (khái niệm)",
        q: "Vì sao phải xem plan trước khi apply?",
      },
      {
        n: "Observability",
        c: "log có cấu trúc, metric, trace, correlation ID, tracing lời gọi LLM, độ trễ, token, chi phí, cảnh báo",
        q: "Người dùng báo câu trả lời sai lúc 3 giờ chiều, bạn truy ra request đó thế nào?",
      },
    ],
    skills: [
      "Đọc log CI và tìm đúng bước gây lỗi trong dưới 10 phút.",
      "Viết workflow YAML từ đầu, không chỉ sao chép mẫu.",
      "Viết runbook ngắn: cách deploy, rollback, xử lý khi hết quota API.",
      "Quản lý secret đúng cách (không commit, không in ra log).",
      "Đặt ngưỡng chi phí và cảnh báo cho dịch vụ bạn triển khai.",
    ],
  },
  "5": {
    topics: [
      {
        n: "Orchestration nâng cao",
        c: "phụ thuộc giữa task, sensor, backfill, task idempotent, chạy theo partition ngày",
        q: "Backfill 30 ngày dữ liệu cũ mà không đụng dữ liệu hiện tại như thế nào?",
      },
      {
        n: "Xử lý dữ liệu phân tán",
        c: "Spark: partition, shuffle, lazy evaluation; khi nào dùng Spark so với SQL trên warehouse",
        q: "Dữ liệu 5 GB có cần Spark không? Vì sao?",
      },
      {
        n: "Streaming",
        c: "topic, partition, offset, consumer group, at-least-once so với exactly-once, cửa sổ thời gian, watermark, dữ liệu đến muộn",
        q: "Khi nào streaming đáng công hơn batch?",
      },
      {
        n: "Quản trị dữ liệu",
        c: "lineage, catalog, PII, phân quyền, thời gian lưu trữ",
        q: "Ai được xem cột email khách hàng và được kiểm soát thế nào?",
      },
      {
        n: "Agent",
        c: "vòng lặp suy luận và gọi tool, thiết kế tool, trạng thái, workflow so với agent, có người duyệt, MCP (khái niệm), các kiểu lỗi thường gặp",
        q: "Bài toán nào nên dùng pipeline cố định thay vì agent?",
      },
      {
        n: "System design cho AI",
        c: "đánh đổi chi phí, độ trễ, độ chính xác; cache; queue; rate limit; mở rộng; ước lượng tải",
        q: "Đến 10.000 người dùng mỗi ngày, thành phần nào vỡ trước và chi phí tăng bao nhiêu?",
      },
    ],
    skills: [
      "Viết một design doc hoặc ADR nêu lựa chọn, phương án bị loại và đánh đổi.",
      "Review code của người khác và góp ý về thiết kế, không chỉ cú pháp.",
      "Trình bày kiến trúc cho người không chuyên kỹ thuật trong 5 phút.",
      "Ước lượng thời gian và chi phí cho một tính năng dữ liệu hoặc AI.",
      "Viết postmortem ngắn sau một sự cố, kể cả sự cố trong dự án cá nhân.",
    ],
  },
  x: {
    topics: [],
    skills: [
      "Debug có hệ thống: tái hiện lỗi, thu hẹp phạm vi, tìm nguyên nhân rồi mới sửa.",
      "Đọc tài liệu chính thức và mã nguồn khi tài liệu không đủ.",
      "Dùng AI như người kèm: tự thử trước, hỏi để hiểu, kiểm chứng đầu ra thay vì chép nguyên.",
      "Ghi chú học tập ngắn mỗi tuần: đã làm gì, điều gì còn mơ hồ, câu hỏi nào chưa trả lời được.",
      "Trình bày bằng số liệu: nêu số đo trước và sau khi cải tiến.",
    ],
  },
};
