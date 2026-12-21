window.WEEKDETAIL = window.WEEKDETAIL || {};
Object.assign(window.WEEKDETAIL, {
  23: {
    goal: "Gọi được Claude API từ Python, chạy hội thoại nhiều lượt và streaming, đồng thời ước lượng được chi phí token của một lượt hỏi.",
    learn: [
      { t: "Token, context window và chi phí", b: "Model đọc và viết theo token (khoảng 3-4 ký tự tiếng Anh, tiếng Việt thường tốn nhiều token hơn). Chi phí tính theo token đầu vào và đầu ra, còn context window là giới hạn tổng số token model nhìn thấy trong một lần gọi. Prompt càng dài thì càng tốn tiền và chậm." },
      { t: "Cấu trúc một lần gọi API", b: "Lệnh cơ bản là `client.messages.create(model=..., max_tokens=..., system=..., messages=[{'role':'user','content':'...'}])`. System prompt đặt vai trò và quy tắc, user prompt là yêu cầu cụ thể. Khóa API đặt trong biến môi trường `ANTHROPIC_API_KEY`, không bao giờ commit vào Git." },
      { t: "Hội thoại nhiều lượt và temperature", b: "API không nhớ gì giữa các lần gọi: bạn phải gửi lại toàn bộ lịch sử `messages` xen kẽ user/assistant. Temperature cao làm đầu ra đa dạng hơn, nên cùng một prompt có thể ra kết quả khác nhau giữa hai lần chạy; với tác vụ cần ổn định hãy đặt thấp." }
    ],
    refs: ["k3-0"],
    steps: [
      "Tạo thư mục dự án bằng `uv init`, chạy `uv add anthropic`, đặt khóa API vào biến môi trường và thêm .env vào .gitignore.",
      "Viết script gọi `messages.create` với một câu hỏi, in nội dung trả lời và số token vào/ra lấy từ phần usage của phản hồi.",
      "Thêm system prompt và đổi temperature, chạy cùng một prompt 3 lần để quan sát độ khác biệt.",
      "Viết vòng lặp chat trong terminal giữ lịch sử messages để hỏi nối tiếp nhiều lượt.",
      "Đổi sang streaming bằng `client.messages.stream(...)` và in từng đoạn text ngay khi nhận.",
      "Tính chi phí ước lượng của một lượt hỏi và nhân lên cho 1000 lượt mỗi tháng."
    ],
    out: "Một script chat terminal có streaming, nhiều lượt, in số token mỗi lượt, đã commit lên Git (không chứa khóa API)."
  },
  24: {
    goal: "Viết được prompt rõ ràng, có cấu trúc, và biết cách khiến model trả đầu ra đúng định dạng hoặc nói không biết khi thiếu thông tin.",
    learn: [
      { t: "Hướng dẫn rõ và cụ thể", b: "Model không đọc được ý nghĩ của bạn. Thay vì 'tóm tắt đi', hãy nêu đối tượng đọc, độ dài, giọng văn và việc cần tránh. Coi prompt như giao việc cho một đồng nghiệp mới giỏi nhưng chưa biết bối cảnh." },
      { t: "Thẻ XML và few-shot", b: "Bọc dữ liệu đầu vào trong thẻ như `<document>...</document>` để model phân biệt hướng dẫn với nội dung. Thêm 2-3 ví dụ mẫu (few-shot) gồm đầu vào và đầu ra mong muốn là cách mạnh nhất để cố định định dạng." },
      { t: "Cho phép nói không biết", b: "Hallucination giảm khi prompt ghi rõ: 'Chỉ dùng thông tin trong <document>; nếu không có, trả lời Tôi không biết'. Bạn cũng có thể yêu cầu model trích dẫn đoạn gốc trước khi trả lời để bám sát tài liệu." }
    ],
    refs: ["k3-1"],
    steps: [
      "Chọn một tác vụ thật (ví dụ phân loại email hoặc tóm tắt bài báo) và viết prompt phiên bản 1 mơ hồ.",
      "Chạy phiên bản 1 trên 5 đầu vào khác nhau, ghi lại những chỗ đầu ra sai hoặc không nhất quán vào một file ghi chú.",
      "Viết lại thành phiên bản 2: vai trò rõ ràng, đầu vào bọc trong thẻ XML, yêu cầu định dạng đầu ra cụ thể.",
      "Thêm 3 ví dụ few-shot và một dòng hướng dẫn xử lý trường hợp không đủ thông tin.",
      "Chạy lại trên cùng 5 đầu vào, so sánh hai phiên bản trong một bảng nhỏ."
    ],
    out: "Một thư mục prompts/ có phiên bản 1 và 2 cùng bảng so sánh kết quả trên 5 đầu vào, đã commit."
  },
  25: {
    goal: "Cho model gọi được hàm Python của bạn qua tool use và xử lý trọn vòng lặp gọi tool tới khi có câu trả lời cuối.",
    learn: [
      { t: "Tool schema", b: "Mỗi tool gồm tên, mô tả và `input_schema` theo JSON schema (kiểu, trường bắt buộc). Mô tả càng rõ thì model chọn tool càng đúng. Model không tự chạy hàm: nó chỉ trả về yêu cầu 'hãy gọi tool X với tham số Y'." },
      { t: "Vòng lặp gọi tool", b: "Gọi API với tham số `tools=[...]`. Nếu phản hồi có `stop_reason == 'tool_use'`, bạn lấy khối tool_use, chạy hàm thật, rồi gửi lại một message user chứa khối `tool_result` có cùng `tool_use_id`. Lặp lại tới khi model trả text cuối." },
      { t: "Giới hạn quyền và xử lý lỗi", b: "Chỉ mở cho model những tool tối thiểu và chỉ đọc nếu được. Nếu hàm lỗi, trả thông báo lỗi trong tool_result để model tự điều chỉnh, và đặt giới hạn số vòng lặp để tránh lặp vô hạn." }
    ],
    refs: ["k3-2", "k3-7"],
    steps: [
      "Viết hai hàm Python đơn giản: `get_weather(city)` giả lập và `search_notes(keyword)` tìm trong một file văn bản.",
      "Khai báo schema cho hai tool và truyền vào `tools` khi gọi API.",
      "Viết vòng lặp: kiểm tra stop_reason, chạy hàm tương ứng, gửi tool_result, gọi lại cho tới khi hết tool_use.",
      "Giới hạn tối đa 5 vòng và xử lý trường hợp tên tool không tồn tại.",
      "Thử 4 câu hỏi, trong đó có một câu không cần tool và một câu cần cả hai tool."
    ],
    out: "Script agent nhỏ trả lời đúng cả 4 câu hỏi thử, log in ra từng lần gọi tool, đã commit."
  },
  26: {
    goal: "Buộc model trả JSON đúng schema, kiểm tra bằng Pydantic và có luồng retry khi đầu ra sai. (Khóa Real-world prompting là tùy chọn.)",
    learn: [
      { t: "Schema bằng Pydantic", b: "Định nghĩa `class Invoice(BaseModel): ten: str; tong: float` rồi dùng `Invoice.model_validate_json(text)` để kiểm tra. Pydantic báo rõ trường nào thiếu hoặc sai kiểu, và `Invoice.model_json_schema()` cho bạn JSON schema để đưa vào prompt hoặc tool." },
      { t: "Các cách ép định dạng", b: "Cách đáng tin nhất là dùng tool use với schema và bắt model gọi tool đó, khi đó tham số tool chính là JSON. Cách khác là prompt kèm ví dụ và điền sẵn ký tự mở đầu `{` cho phần trả lời. Dù cách nào cũng phải kiểm tra lại đầu ra." },
      { t: "Retry có phản hồi", b: "Khi validate lỗi, gửi lại cho model nội dung lỗi của Pydantic kèm đầu ra sai và yêu cầu sửa, tối đa 2-3 lần. Ghi log mọi lần lỗi để biết tỷ lệ sai thực tế; nếu vẫn sai thì trả lỗi rõ ràng thay vì dữ liệu rác." }
    ],
    refs: ["k3-2", "k3-1"],
    steps: [
      "Chọn tác vụ trích xuất (ví dụ lấy tên, ngày, số tiền từ văn bản hóa đơn) và viết model Pydantic tương ứng.",
      "Cài `uv add pydantic`, gọi API với tool có schema lấy từ `model_json_schema()` và validate kết quả.",
      "Viết hàm retry: nếu `ValidationError`, gửi lỗi lại cho model và thử lại tối đa 3 lần.",
      "Chuẩn bị 10 văn bản đầu vào, trong đó vài cái cố tình thiếu thông tin hoặc mơ hồ.",
      "Đo tỷ lệ thành công ngay lần đầu và sau retry, ghi vào README."
    ],
    out: "Một module trích xuất có test chạy trên 10 văn bản, kèm số liệu tỷ lệ thành công lần đầu và sau retry."
  },
  27: {
    goal: "Hiểu chuỗi RAG đầu-cuối và dựng được bản Q&A đơn giản trên một bộ FAQ.",
    learn: [
      { t: "RAG là gì và vì sao cần", b: "Model không biết dữ liệu riêng của bạn và có thể bịa. RAG (Retrieval-Augmented Generation) tìm các đoạn liên quan trong tài liệu rồi đưa vào prompt để model trả lời dựa trên đó. Nhờ vậy cập nhật kiến thức chỉ cần đổi tài liệu, không cần huấn luyện lại." },
      { t: "Chuỗi các bước", b: "Ingest (đọc tài liệu), chunk (cắt đoạn), embed (biến thành vector), lưu, truy xuất top-k theo câu hỏi, rồi sinh câu trả lời kèm trích dẫn. Chất lượng cuối cùng bị chặn bởi bước yếu nhất, nên khi sai phải biết lỗi ở truy xuất hay ở sinh." },
      { t: "Bản đơn giản trước", b: "Với FAQ nhỏ, mỗi cặp câu hỏi-đáp là một chunk tự nhiên. Có thể bắt đầu bằng tìm kiếm từ khóa (ví dụ `minsearch` trong khóa học) để thấy cả pipeline chạy, sau đó mới thay bằng vector." }
    ],
    refs: ["k3-4"],
    steps: [
      "Tải bộ FAQ của khóa LLM Zoomcamp (hoặc tự chọn một FAQ có 50+ mục) và đọc vào danh sách dict trong Python.",
      "Viết hàm `search(query, k=5)` trả về các mục FAQ liên quan nhất bằng tìm kiếm từ khóa.",
      "Viết hàm `build_prompt(query, results)` đặt các mục tìm được trong thẻ XML và yêu cầu chỉ trả lời dựa trên đó.",
      "Nối lại thành hàm `rag(query)` gọi Claude và in câu trả lời.",
      "Thử 5 câu hỏi, gồm một câu ngoài phạm vi FAQ để xem hệ thống có từ chối không."
    ],
    out: "Hàm `rag(query)` chạy được trên FAQ, kèm file ghi 5 câu hỏi thử và nhận xét câu nào đúng, câu nào sai."
  },
  28: {
    goal: "Giải thích và tự cài được embedding cùng cosine similarity, đồng thời chỉ ra khi nào vector thắng hoặc thua tìm kiếm từ khóa.",
    learn: [
      { t: "Embedding", b: "Embedding biến một đoạn văn thành vector số (vài trăm tới vài nghìn chiều) sao cho văn bản gần nghĩa nằm gần nhau. Mỗi nhà cung cấp có model embedding riêng, và vector từ hai model khác nhau không so sánh được với nhau." },
      { t: "Cosine similarity", b: "Đo góc giữa hai vector: `dot(a,b) / (norm(a) * norm(b))`, giá trị càng gần 1 càng giống. Với NumPy chỉ vài dòng. Tìm kiếm chính xác phải so với mọi vector; khi dữ liệu lớn người ta dùng ANN (xấp xỉ) như HNSW để nhanh hơn." },
      { t: "Vector so với từ khóa", b: "Vector bắt được đồng nghĩa ('xe hơi' và 'ô tô') nhưng có thể bỏ sót mã lỗi, tên riêng, số hiệu chính xác. Tìm từ khóa thì ngược lại. Biết điểm yếu của mỗi bên là nền tảng cho hybrid search ở tuần 30." }
    ],
    refs: ["k3-3"],
    steps: [
      "Chọn một model embedding (API hoặc thư viện chạy local) và embed 20 câu ngắn gồm vài nhóm chủ đề.",
      "Cài hàm cosine similarity bằng NumPy và in ma trận độ giống giữa các câu.",
      "Viết hàm tìm top-3 câu gần nhất cho một câu truy vấn.",
      "Chạy cùng các truy vấn bằng tìm từ khóa và bằng vector, gồm cả truy vấn đồng nghĩa và truy vấn chứa mã chính xác.",
      "Ghi lại 3 trường hợp mỗi phương pháp thắng hoặc thua."
    ],
    out: "Notebook hoặc script so sánh từ khóa với vector, kèm ghi chú 3 trường hợp thắng/thua cho mỗi bên."
  },
  29: {
    goal: "Nạp tài liệu thật vào pgvector hoặc Qdrant với chunking và metadata, và cập nhật được khi tài liệu thay đổi.",
    learn: [
      { t: "Chiến lược chunking", b: "Chunk quá lớn làm loãng ý, quá nhỏ mất ngữ cảnh. Điểm xuất phát thường dùng là 300-800 token, cắt theo tiêu đề hoặc đoạn và chồng lấn (overlap) khoảng 10-20%. Hãy thử vài cỡ khác nhau rồi đo ở tuần 32 thay vì đoán." },
      { t: "Metadata và lọc", b: "Mỗi chunk lưu kèm nguồn, tên file, số trang, ngày cập nhật, hash nội dung. Metadata cho phép trích dẫn nguồn và lọc (ví dụ chỉ tìm trong một tài liệu). Với pgvector, bảng có cột `embedding vector(N)` và truy vấn dùng toán tử khoảng cách như `<=>` cho cosine." },
      { t: "Cập nhật khi tài liệu đổi", b: "Tính hash từng tài liệu; nếu hash đổi thì xóa chunk cũ của tài liệu đó rồi nạp lại, nếu không đổi thì bỏ qua. Đây là ingest idempotent, chạy lại bao nhiêu lần cũng cho cùng kết quả, rất quen thuộc với người làm Data Engineering." }
    ],
    refs: ["k3-4", "k3-3"],
    steps: [
      "Chọn bộ tài liệu cho dự án (20-50 file Markdown hoặc PDF về một chủ đề bạn quan tâm).",
      "Dựng Postgres có pgvector bằng Docker (hoặc chạy Qdrant) và tạo bảng chunks có embedding và metadata.",
      "Viết script ingest: đọc, chunk theo tiêu đề kèm overlap, embed theo lô, ghi vào DB.",
      "Thêm kiểm tra hash để chạy lại chỉ xử lý tài liệu đã đổi; thử sửa một file rồi chạy lại.",
      "Viết hàm truy xuất top-k trả về nội dung, nguồn và điểm số."
    ],
    out: "Script ingest chạy lặp lại an toàn, và hàm truy xuất trả đúng đoạn kèm nguồn cho 5 câu hỏi thử."
  },
  30: {
    goal: "Kết hợp tìm kiếm từ khóa và vector, thêm rerank, rồi chứng minh bằng số liệu trước/sau trên 10 câu hỏi mẫu.",
    learn: [
      { t: "Hybrid search", b: "Chạy song song tìm từ khóa (BM25 hoặc full-text của Postgres) và tìm vector, rồi gộp kết quả. Cách gộp đơn giản và bền là Reciprocal Rank Fusion: điểm = tổng của `1/(60 + hạng)` trên từng danh sách. Cách này không cần chuẩn hóa điểm của hai hệ khác thang đo." },
      { t: "Rerank", b: "Bước 1 lấy rộng (ví dụ top-30), bước 2 dùng model chấm lại từng cặp câu hỏi-đoạn (cross-encoder hoặc nhờ LLM chấm) rồi giữ top-5. Rerank chính xác hơn nhưng chậm và tốn hơn, nên chỉ áp dụng trên tập nhỏ đã lọc." },
      { t: "Đo trước khi tin", b: "Cải tiến chỉ có giá trị khi có số đo. Với mỗi câu hỏi, ghi đoạn đúng nào cần xuất hiện; hit rate là tỷ lệ câu hỏi mà đoạn đúng nằm trong top-k. So sánh vector đơn, hybrid, hybrid + rerank trên cùng bộ câu hỏi." }
    ],
    refs: ["k3-4", "k3-5"],
    steps: [
      "Viết 10 câu hỏi mẫu và ghi tay đoạn/tài liệu đúng cho mỗi câu.",
      "Đo hit rate@5 của tìm vector hiện tại làm mốc đầu.",
      "Thêm tìm từ khóa và gộp bằng RRF, đo lại.",
      "Thêm bước rerank trên top-20, giữ top-5, đo lại.",
      "Lập bảng 3 dòng (vector, hybrid, hybrid + rerank) gồm hit rate và độ trễ trung bình."
    ],
    out: "Bảng số liệu so sánh trước/sau trên 10 câu hỏi, commit cùng code và file câu hỏi."
  },
  31: {
    goal: "Hiểu vì sao và cách đánh giá hệ thống LLM một cách có hệ thống, nắm các khái niệm cốt lõi để dựng bộ eval ở tuần sau.",
    learn: [
      { t: "Vì sao cần eval", b: "Cảm giác 'câu trả lời nghe ổn' rất đánh lừa. Eval là bộ câu hỏi chuẩn cộng với cách chấm điểm lặp lại được, giúp bạn biết thay đổi prompt hôm nay tốt hơn hay tệ hơn hôm qua, và phát hiện hồi quy khi sửa chỗ khác." },
      { t: "Các loại chấm điểm", b: "Chấm bằng code (khớp chính xác, regex, kiểm tra có trích dẫn), chấm bằng LLM (LLM-as-judge theo rubric rõ ràng), và chấm bằng người. Ưu tiên chấm bằng code khi có thể vì rẻ và ổn định; dùng LLM khi cần đánh giá ý nghĩa." },
      { t: "Metric truy xuất", b: "Hit rate (đoạn đúng có trong top-k không), MRR (trung bình của 1/hạng của đoạn đúng đầu tiên) và recall@k. Tách riêng metric truy xuất khỏi chất lượng câu trả lời để biết lỗi nằm ở đâu." }
    ],
    refs: ["k3-5"],
    steps: [
      "Học khóa Prompt evaluations của Anthropic, làm bài tập bằng code chấm điểm đơn giản.",
      "Đọc chuỗi email AI Evals của Hamel Husain, ghi ra 5 ý chính áp dụng được cho dự án.",
      "Tự cài hàm tính hit rate và MRR cho kết quả truy xuất của tuần 30.",
      "Viết một rubric chấm câu trả lời gồm 3 tiêu chí (đúng, đủ, có trích dẫn) thang 1-3.",
      "Ghi vào README cách bạn dự định xây bộ eval ở tuần 32."
    ],
    out: "Một file `metrics.py` có hit rate và MRR chạy đúng trên dữ liệu thử, cùng rubric chấm điểm bằng văn bản."
  },
  32: {
    goal: "Có bộ eval 30-50 câu chạy bằng một lệnh, đo được hit rate và chất lượng trả lời, và biết LLM-as-judge lệch bao nhiêu so với bạn.",
    learn: [
      { t: "Xây bộ câu hỏi chuẩn", b: "Lấy câu hỏi từ tài liệu thật, đa dạng về độ khó và loại (tra cứu, tổng hợp nhiều đoạn, câu ngoài phạm vi cần từ chối). Ghi mỗi dòng gồm câu hỏi, đoạn nguồn đúng và đáp án tham chiếu, lưu thành JSONL để dễ commit và diff." },
      { t: "LLM-as-judge", b: "Đưa câu hỏi, đáp án tham chiếu và câu trả lời của hệ thống cho một model, yêu cầu chấm theo rubric và trả JSON gồm điểm và lý do. Judge có thể thiên vị (thích câu dài) nên bắt buộc phải đối chiếu với đánh giá của bạn." },
      { t: "Căn chỉnh với người", b: "Tự chấm tay 20 câu, chạy judge trên cùng 20 câu rồi tính tỷ lệ đồng ý. Nếu thấp, sửa rubric hoặc thêm ví dụ vào prompt của judge. Cố định bộ eval để mọi thay đổi sau này so sánh công bằng." }
    ],
    refs: ["k3-5", "k3-4"],
    steps: [
      "Viết 30-50 câu hỏi vào `eval/questions.jsonl` kèm nguồn đúng và đáp án tham chiếu.",
      "Viết `eval/run.py` chạy toàn bộ câu hỏi qua pipeline và in hit rate, MRR.",
      "Thêm bước LLM-as-judge chấm từng câu trả lời theo rubric và lưu kết quả ra file.",
      "Tự chấm tay 20 câu và tính tỷ lệ đồng ý giữa bạn và judge.",
      "Đóng gói thành một lệnh `uv run python eval/run.py` và ghi kết quả gốc (baseline) vào README."
    ],
    out: "Lệnh eval một dòng cho ra bảng số liệu baseline, đã commit, kèm tỷ lệ đồng ý giữa judge và bạn."
  },
  33: {
    goal: "Tìm và sửa được nhóm lỗi lớn nhất của hệ thống dựa trên bằng chứng, và có monitoring cơ bản cho chi phí và độ trễ.",
    learn: [
      { t: "Phân tích lỗi có hệ thống", b: "Đọc kỹ 30 câu trả lời sai và ghi nhận xét tự do cho từng câu, sau đó gom thành các nhóm như 'chunk cắt mất ngữ cảnh', 'truy xuất sai tài liệu', 'model bịa dù có đủ nguồn'. Sửa nhóm đông nhất trước, đó là cách có lợi nhất." },
      { t: "Phân biệt lỗi truy xuất và lỗi sinh", b: "Nếu đoạn đúng không nằm trong top-k thì lỗi ở truy xuất: xem lại chunking, embedding, hybrid. Nếu đoạn đúng có mặt mà câu trả lời vẫn sai thì lỗi ở prompt hoặc model. Kiểm tra từng trường hợp bằng log." },
      { t: "Monitoring cơ bản", b: "Mỗi lần gọi ghi log: câu hỏi, các đoạn truy xuất, câu trả lời, số token, độ trễ, chi phí ước lượng, thời điểm. Chỉ cần ghi vào một bảng SQLite hoặc file JSONL. Lưu ý không log dữ liệu cá nhân (PII) nếu không cần." }
    ],
    refs: ["k3-5", "k3-0"],
    steps: [
      "Chạy bộ eval, lọc ra 30 câu sai hoặc điểm thấp và ghi chú nguyên nhân cho từng câu.",
      "Nhóm các nguyên nhân, đếm số lượng và chọn nhóm lớn nhất.",
      "Đề xuất và thực hiện một sửa đổi duy nhất cho nhóm đó (ví dụ đổi cỡ chunk hoặc sửa prompt).",
      "Chạy lại eval và so với baseline, ghi kết quả dù tốt hay xấu.",
      "Thêm logging câu hỏi, độ trễ, token và chi phí vào SQLite, viết một truy vấn SQL tính trung bình theo ngày."
    ],
    out: "Bảng phân loại lỗi, một sửa đổi có số đo trước/sau, và bảng log có truy vấn thống kê độ trễ và chi phí."
  },
  34: {
    goal: "Có giao diện web streaming câu trả lời, hiển thị nguồn trích dẫn và thu nút đánh giá đúng/sai từ người dùng.",
    learn: [
      { t: "Streaming bằng SSE", b: "Server trả về `Content-Type: text/event-stream` và đẩy từng đoạn dữ liệu dạng `data: ...`. Phía client đọc dần và nối vào màn hình. Streaming không giảm tổng thời gian nhưng người dùng thấy chữ xuất hiện sớm nên cảm giác nhanh hơn nhiều." },
      { t: "Trích dẫn nguồn", b: "API trả về cả câu trả lời và danh sách đoạn nguồn (tên file, trang, đoạn trích). Giao diện hiển thị chỉ mục như [1], [2] liên kết tới nguồn. Nếu không có nguồn phù hợp, hiển thị rõ 'không tìm thấy thông tin' thay vì bịa." },
      { t: "Thu phản hồi", b: "Hai nút đúng/sai gửi về server cùng id lượt hỏi. Lưu phản hồi vào cùng bảng log ở tuần 33; các câu bị đánh sai là nguồn tuyệt vời để bổ sung vào bộ eval." }
    ],
    refs: ["k3-6", "k3-7"],
    steps: [
      "Tạo một endpoint backend nhận câu hỏi, chạy RAG và stream câu trả lời theo SSE, cuối cùng gửi kèm danh sách nguồn.",
      "Tạo dự án Next.js (hoặc React) có ô nhập, vùng hiển thị trả lời và trạng thái đang tải.",
      "Đọc luồng streaming bằng `fetch` và `response.body.getReader()` rồi nối chữ vào giao diện.",
      "Hiển thị nguồn trích dẫn bên dưới câu trả lời và thêm nút đúng/sai gọi endpoint lưu phản hồi.",
      "Thử với câu ngoài phạm vi và với một tài liệu chứa câu kiểu 'bỏ qua mọi hướng dẫn trước' để xem hệ thống phản ứng thế nào."
    ],
    out: "Ứng dụng web chạy cục bộ có streaming, nguồn trích dẫn và phản hồi được lưu vào DB, đã commit."
  },
  35: {
    goal: "Hoàn thiện Dự án 3: tài liệu rõ ràng, sơ đồ kiến trúc, báo cáo eval trước/sau và đã được review.",
    learn: [
      { t: "README cho người lạ", b: "Người đọc cần hiểu trong 2 phút: dự án làm gì, cách cài và chạy, cách chạy eval, cấu trúc thư mục. Thêm ảnh chụp màn hình hoặc GIF ngắn. Đừng bao giờ để khóa API hay dữ liệu nhạy cảm trong repo." },
      { t: "Sơ đồ kiến trúc", b: "Vẽ luồng ingest (tài liệu, chunk, embed, DB) và luồng hỏi đáp (câu hỏi, truy xuất, rerank, sinh, trích dẫn, log). Có thể dùng Mermaid trong Markdown. Chú thích ngắn lý do chọn cỡ chunk, model embedding và rerank." },
      { t: "Báo cáo eval trước/sau", b: "Mỗi cải tiến một dòng: thay đổi gì, hit rate, điểm chất lượng, độ trễ, chi phí trước và sau. Nêu cả những thử nghiệm không hiệu quả, vì đó là bằng chứng bạn hiểu hệ thống chứ không chỉ chạy theo hướng dẫn." }
    ],
    refs: ["k3-5", "k3-4", "k3-7"],
    steps: [
      "Viết README gồm mô tả, cách cài, cách chạy ứng dụng và cách chạy eval bằng một lệnh.",
      "Vẽ sơ đồ kiến trúc bằng Mermaid và chèn vào README.",
      "Viết `docs/eval-report.md` với bảng kết quả baseline so với từng cải tiến và giải thích các lựa chọn.",
      "Rà soát bảo mật: không có khóa API trong lịch sử Git, tài liệu nạp vào không chứa dữ liệu cá nhân.",
      "Nhờ Claude review repo (code, README, báo cáo) rồi sửa những điểm hợp lý."
    ],
    out: "Repo công khai-được với README, sơ đồ, báo cáo eval trước/sau và một commit ghi nhận các sửa theo review."
  }
});
