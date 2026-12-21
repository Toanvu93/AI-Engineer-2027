window.WEEKDETAIL = window.WEEKDETAIL || {};
Object.assign(window.WEEKDETAIL, {
  45: {
    goal: "Biến pipeline dữ liệu hiện có thành DAG chạy theo lịch với retry, backfill và cảnh báo khi lỗi, bằng Airflow hoặc Dagster (chọn một).",
    learn: [
      { t: "DAG, task và dependency", b: "DAG là đồ thị có hướng không chu trình: mỗi nút là một task (extract, load, dbt run), mỗi cạnh là thứ tự phụ thuộc. Orchestrator chỉ chạy task khi các task phía trước đã thành công. Ví dụ: extract >> load >> dbt_build >> notify." },
      { t: "Task idempotent và partition theo ngày", b: "Task idempotent là task chạy lại nhiều lần vẫn cho cùng kết quả, không nhân đôi dữ liệu. Cách làm phổ biến: mỗi lần chạy xử lý đúng một partition ngày (ví dụ ngày 2025-01-05) và ghi đè hoặc upsert partition đó thay vì append mù quáng." },
      { t: "Retry, sensor và backfill", b: "Retry xử lý lỗi tạm thời (mạng, API quá tải) với số lần và độ trễ cấu hình được. Sensor chờ một điều kiện như file xuất hiện. Backfill là chạy lại DAG cho một khoảng ngày cũ; chỉ an toàn khi task idempotent và theo partition." },
      { t: "Cảnh báo khi job lỗi", b: "Gắn callback hoặc hook gửi thông báo (email, Slack webhook) khi task thất bại sau hết retry. Cảnh báo phải nói rõ DAG nào, task nào, ngày nào để xử lý nhanh." }
    ],
    refs: ["k5-0"],
    steps: [
      "Cài Airflow hoặc Dagster bằng Docker hoặc uv (chọn một) và chạy được giao diện web cục bộ.",
      "Viết một DAG 3 task: extract từ API hoặc file, load vào Postgres/SQLite, chạy dbt build; đặt lịch hằng ngày.",
      "Sửa task load thành idempotent: xóa rồi ghi lại đúng partition ngày đang chạy.",
      "Cấu hình retries=2 và gửi cảnh báo (log hoặc webhook) khi task fail; cố ý làm hỏng một task để kiểm tra.",
      "Backfill 7 ngày cũ, kiểm tra không có dòng trùng bằng một câu SQL COUNT theo ngày."
    ],
    out: "Một DAG chạy theo lịch trong repo, ảnh chụp hoặc log backfill 7 ngày thành công và một lần cảnh báo lỗi đã được kích hoạt thử."
  },
  46: {
    goal: "(Tùy chọn) Nâng chất lượng dữ liệu bằng test dbt nâng cao và hiểu khái niệm Spark cùng các vấn đề quản trị dữ liệu cơ bản.",
    learn: [
      { t: "Test dbt nâng cao và freshness", b: "Ngoài unique và not_null, dbt có accepted_values, relationships và test tự viết bằng SQL (singular test, trả về dòng vi phạm thì fail). Khai báo `freshness` trên source cho phép `dbt source freshness` báo khi dữ liệu quá cũ." },
      { t: "Dữ liệu đến muộn", b: "Bản ghi của ngày D có thể đến sau ngày D. Cách xử lý: model incremental tính lại cửa sổ vài ngày gần nhất (lookback), thay vì chỉ lấy dữ liệu mới nhất, để bắt các dòng đến muộn." },
      { t: "Spark ở mức khái niệm", b: "Spark chia dữ liệu thành partition xử lý song song trên nhiều máy; thao tác như join hoặc groupBy gây shuffle (chuyển dữ liệu giữa các nút) rất tốn kém. Lazy evaluation: transformation chỉ chạy khi gọi action như count. Dữ liệu vài GB thường SQL trên warehouse hoặc DuckDB là đủ." },
      { t: "Quản trị dữ liệu", b: "Lineage cho biết cột đi từ đâu tới đâu (dbt docs có đồ thị này). PII là dữ liệu cá nhân như email, cần che hoặc hạn chế quyền xem và có thời gian lưu trữ rõ ràng." }
    ],
    refs: ["k5-1", "k5-3"],
    steps: [
      "Thêm accepted_values và relationships test cho ít nhất 2 model dbt hiện có.",
      "Viết một singular test trong thư mục tests/ kiểm tra một quy tắc nghiệp vụ (ví dụ doanh thu không âm).",
      "Khai báo freshness cho một source và chạy `dbt source freshness`.",
      "Đọc phần giới thiệu Spark (partition, shuffle, lazy) và tự trả lời: dữ liệu 5 GB có cần Spark không?",
      "Chạy `dbt docs generate` và xem lineage; liệt kê các cột PII trong dự án và đề xuất ai được xem."
    ],
    out: "Bộ test dbt mở rộng chạy xanh (hoặc fail có chủ đích và được sửa) cùng một ghi chú ngắn về Spark và danh sách cột PII."
  },
  47: {
    goal: "(Tùy chọn) Hiểu và chạy thử mô hình streaming với Kafka hoặc Redpanda: producer, consumer, consumer group, cửa sổ thời gian.",
    learn: [
      { t: "Topic, partition, offset", b: "Topic là luồng thông điệp có tên, chia thành partition để song song hóa; thứ tự chỉ được bảo đảm trong một partition. Mỗi thông điệp có offset, là vị trí của nó, consumer dùng offset để nhớ đã đọc tới đâu." },
      { t: "Consumer group và cách giao nhận", b: "Các consumer cùng group chia nhau partition của topic, nên thêm consumer thì tăng thông lượng. At-least-once: thông điệp có thể được xử lý lặp khi lỗi, nên xử lý phải idempotent. Exactly-once khó và tốn kém hơn nhiều." },
      { t: "Cửa sổ thời gian và watermark", b: "Tính toán trên luồng thường gom theo cửa sổ (ví dụ mỗi 5 phút). Event time là lúc sự kiện xảy ra, khác lúc nhận. Watermark là ngưỡng hệ thống cho rằng dữ liệu cũ hơn đã đủ, sự kiện đến sau đó là dữ liệu muộn." },
      { t: "Khi nào chọn streaming", b: "Streaming đáng công khi cần phản ứng trong vài giây (phát hiện gian lận, cảnh báo). Nếu báo cáo hằng ngày là đủ, batch rẻ và đơn giản hơn." }
    ],
    refs: ["k5-2"],
    steps: [
      "Chạy Redpanda hoặc Kafka bằng Docker Compose, tạo topic `events` với 3 partition.",
      "Viết producer Python gửi mỗi giây một sự kiện JSON (kèm user_id và thời gian).",
      "Viết consumer đọc topic trong một consumer group, in ra partition và offset.",
      "Chạy 2 consumer cùng group và quan sát partition được chia ra; tắt một cái để thấy rebalance.",
      "Viết 5 dòng ghi chú: bài toán nào của bạn đáng làm streaming, bài toán nào để batch."
    ],
    out: "Một repo nhỏ có docker-compose, producer và consumer chạy được, cùng ghi chú so sánh streaming với batch."
  },
  48: {
    goal: "Xây một agent đơn giản có vòng lặp tool-calling và phân biệt được khi nào nên dùng agent, khi nào dùng pipeline cố định.",
    learn: [
      { t: "Vòng lặp tool-calling", b: "Agent là vòng lặp: gửi hội thoại và danh sách tool cho LLM; nếu mô hình yêu cầu gọi tool, chạy tool đó, thêm kết quả vào hội thoại rồi gọi lại; dừng khi mô hình trả lời cuối cùng. Mã vòng lặp thường chỉ vài chục dòng." },
      { t: "Thiết kế tool", b: "Mỗi tool nên làm một việc, tên và mô tả rõ, tham số có kiểu (JSON schema), trả về lỗi dễ hiểu để mô hình tự sửa. Ví dụ: `run_sql(query)` chỉ cho phép SELECT trên bảng đọc-only." },
      { t: "Workflow so với agent", b: "Workflow là chuỗi bước cố định do bạn viết (trích xuất, phân loại, tóm tắt), dễ đoán, rẻ, dễ test. Agent để mô hình tự chọn bước, linh hoạt nhưng đắt, chậm, khó tái lập. Nếu các bước đã biết trước thì dùng pipeline cố định." },
      { t: "Trạng thái, người duyệt và MCP", b: "Agent cần giữ trạng thái (lịch sử tool, kết quả trung gian). Hành động rủi ro như xóa dữ liệu nên có người duyệt. MCP là giao thức chuẩn để phơi bày tool cho agent; ở mức khái niệm là cách cắm tool dùng chung." }
    ],
    refs: ["k5-4"],
    steps: [
      "Định nghĩa 2-3 tool bằng hàm Python (ví dụ query SQLite, đọc file ghi chú, tính toán) kèm schema.",
      "Viết vòng lặp agent bằng SDK của nhà cung cấp LLM mà bạn đang dùng: gọi mô hình, chạy tool, nối kết quả, lặp.",
      "Thử 5 câu hỏi cần nhiều bước và in ra từng lượt gọi tool.",
      "Viết lại một câu hỏi thành pipeline cố định (không agent) và so sánh số lần gọi LLM, thời gian, chi phí.",
      "Ghi vào README mục 'Khi nào dùng agent' với 3 ví dụ của riêng bạn."
    ],
    out: "Một script agent chạy được kèm bảng so sánh agent và pipeline cố định cho cùng một bài toán."
  },
  49: {
    goal: "Làm agent đáng tin hơn bằng giới hạn bước, retry có điều kiện, guardrails, log từng bước và thêm tình huống agent vào bộ eval.",
    learn: [
      { t: "Giới hạn và dừng an toàn", b: "Đặt max_steps (ví dụ 8) và ngân sách token cho mỗi lượt chạy để tránh vòng lặp vô hạn tốn tiền. Khi chạm giới hạn, trả về thông báo rõ ràng thay vì treo. Phát hiện lặp: cùng tool với cùng tham số gọi nhiều lần liên tiếp thì dừng." },
      { t: "Retry có điều kiện", b: "Chỉ retry lỗi tạm thời (timeout, 429, 5xx) với backoff tăng dần; không retry lỗi tham số sai. Với lỗi tool, trả thông điệp lỗi cho mô hình để nó sửa tham số, tối đa một hai lần." },
      { t: "Guardrails và log từng bước", b: "Kiểm tra đầu vào và đầu ra: allowlist tool, chặn câu SQL không phải SELECT, kiểm tra định dạng đầu ra bằng schema. Log mỗi bước (tool, tham số, kết quả, độ trễ, token) dạng JSON để debug và làm dữ liệu eval." },
      { t: "Các kiểu lỗi thường gặp", b: "Gọi sai tool, bịa tham số, lặp vô tận, quên mục tiêu ở hội thoại dài, tin kết quả tool sai. Mỗi kiểu lỗi nên có một test case trong bộ eval." }
    ],
    refs: ["k5-4"],
    steps: [
      "Thêm max_steps và ngân sách token vào vòng lặp agent tuần trước.",
      "Thêm retry với backoff cho lỗi tạm thời và allowlist cho tool nguy hiểm.",
      "Ghi log JSON mỗi bước vào file jsonl (step, tool, args, kết quả cắt ngắn, token).",
      "Viết 5-8 tình huống eval cho agent: câu hỏi bình thường, tool lỗi, đầu vào độc hại, câu hỏi không trả lời được.",
      "Chạy bộ eval, ghi tỉ lệ đạt và 2 lỗi thất bại phổ biến nhất."
    ],
    out: "Agent có giới hạn bước, log từng bước và bộ eval agent chạy được với tỉ lệ đạt được ghi lại."
  },
  50: {
    goal: "Thiết kế kiến trúc AI/data có cân nhắc cache, queue, rate limit, chi phí token và bảo mật, rồi vẽ sơ đồ cho dự án đỉnh.",
    learn: [
      { t: "Đánh đổi chi phí, độ trễ, độ chính xác", b: "Mô hình lớn chính xác hơn nhưng chậm và đắt; mô hình nhỏ rẻ hơn. Cách thường dùng: mô hình nhỏ cho tác vụ dễ, mô hình lớn cho tác vụ khó. Mỗi lựa chọn cần có số liệu từ eval, không chỉ cảm tính." },
      { t: "Cache, queue, rate limit", b: "Cache kết quả theo hash của câu hỏi hoặc embedding để giảm gọi LLM lặp lại. Queue (ví dụ Redis hoặc bảng Postgres) tách việc nặng khỏi request của người dùng. Rate limit bảo vệ khỏi vượt hạn mức API và lạm dụng." },
      { t: "Ước lượng tải và chi phí", b: "Chi phí ước tính = số request x (token vào x giá vào + token ra x giá ra). Ví dụ 10.000 request/ngày x 2.000 token vào: tính ra token mỗi ngày rồi nhân giá. Từ đó biết thành phần nào vỡ trước: thường là hạn mức API, DB connection, hoặc hàng đợi." },
      { t: "Bảo mật dữ liệu", b: "Không đưa PII vào prompt khi không cần; che dữ liệu nhạy cảm trước khi gửi; khóa API để trong biến môi trường, không commit; phân quyền theo dòng/cột cho dữ liệu người dùng." }
    ],
    refs: ["k5-5"],
    steps: [
      "Liệt kê các thành phần của dự án đỉnh (nguồn dữ liệu, pipeline, kho dữ liệu, RAG/agent, API, dashboard).",
      "Vẽ sơ đồ kiến trúc (bằng công cụ vẽ hoặc Mermaid) và lưu vào repo.",
      "Ước lượng tải ở 100 và 10.000 người dùng/ngày: số request, token, chi phí/ngày.",
      "Xác định thành phần vỡ trước và đề xuất cache hoặc queue cho nó.",
      "Viết một ADR ngắn cho một quyết định chính, nêu phương án bị loại và đánh đổi."
    ],
    out: "Sơ đồ kiến trúc, bảng ước lượng chi phí và một ADR đã commit vào repo dự án."
  },
  51: {
    goal: "Ghép các thành phần thành dự án đỉnh chạy end-to-end: pipeline theo lịch, RAG hoặc agent, CI/CD, rồi chạy eval và ghi lại số liệu.",
    learn: [
      { t: "Tích hợp end-to-end", b: "Dự án đỉnh nối: nguồn dữ liệu -> orchestrator -> kho dữ liệu (dbt) -> ứng dụng RAG/agent -> dashboard. Ưu tiên chạy được cả chuỗi trước, tối ưu từng khâu sau. Dùng một lệnh hoặc docker compose để dựng cả hệ thống." },
      { t: "CI/CD cho dự án dữ liệu và AI", b: "CI chạy lint, test, `dbt build` trên dữ liệu mẫu và bộ eval nhỏ ở mỗi pull request; CD triển khai khi merge vào main. Đặt ngưỡng eval làm điều kiện: điểm giảm quá mức thì CI fail." },
      { t: "Ghi số liệu để chứng minh", b: "Ghi lại các số đo: điểm eval, độ trễ trung bình/p95, chi phí mỗi 100 request, thời gian chạy pipeline. Số liệu cụ thể thuyết phục hơn mô tả chung chung khi phỏng vấn." }
    ],
    refs: ["k5-0", "k5-5"],
    steps: [
      "Kiểm tra cả chuỗi chạy từ đầu bằng một lệnh (docker compose up hoặc script) trên máy sạch.",
      "Thêm workflow CI chạy test, dbt build và eval nhanh mỗi pull request.",
      "Chạy bộ eval đầy đủ, ghi điểm, độ trễ và chi phí vào file docs/metrics.md.",
      "Thêm dashboard (hoặc bảng SQL) theo dõi chi phí token theo ngày.",
      "Sửa ít nhất một lỗi tìm thấy khi chạy end-to-end và ghi vào changelog."
    ],
    out: "Dự án chạy tự động theo lịch với CI xanh và file số liệu eval/chi phí được commit."
  },
  52: {
    goal: "Hoàn thiện sản phẩm để gửi nhà tuyển dụng: README rõ ràng, bài viết về quyết định thiết kế, CV/LinkedIn cập nhật và trả lời được câu hỏi system design.",
    learn: [
      { t: "README và bài viết thiết kế", b: "README tốt có: vấn đề giải quyết, sơ đồ kiến trúc, cách chạy trong vài lệnh, kết quả eval và chi phí, hạn chế còn lại. Bài viết tập trung vào các quyết định và đánh đổi (vì sao chọn dbt, vì sao không dùng agent ở bước X), không chỉ liệt kê công nghệ." },
      { t: "Kể chuyện dự án trên CV", b: "Mỗi gạch đầu dòng nên theo dạng hành động + công nghệ + kết quả đo được. Ví dụ: xây pipeline hằng ngày với Airflow và dbt, giảm thời gian cập nhật báo cáo từ 2 giờ xuống 10 phút." },
      { t: "Luyện system design về AI và data", b: "Khung trả lời: làm rõ yêu cầu, ước lượng tải, vẽ luồng dữ liệu, chọn thành phần, nêu đánh đổi chi phí/độ trễ/độ chính xác, nêu cách đo và giám sát. Luyện nói to trong 10 phút." }
    ],
    refs: ["k5-3", "k5-4"],
    steps: [
      "Viết lại README theo khung trên và thêm sơ đồ kiến trúc cùng số liệu từ tuần 51.",
      "Viết bài 600-800 từ về 3 quyết định thiết kế quan trọng nhất và xuất bản (blog hoặc README dài).",
      "Cập nhật CV và LinkedIn với dự án đỉnh, mỗi mục có một số liệu.",
      "Chuẩn bị và nói thử 3 câu system design: pipeline dữ liệu hằng ngày, ứng dụng RAG cho tài liệu nội bộ, agent hỗ trợ truy vấn dữ liệu.",
      "Viết một postmortem ngắn cho một sự cố bạn gặp trong dự án."
    ],
    out: "Repo công khai với README hoàn chỉnh, một bài viết đã đăng, CV/LinkedIn cập nhật và ghi chú trả lời 3 câu system design."
  }
});
