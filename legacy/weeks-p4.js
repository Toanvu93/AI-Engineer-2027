window.WEEKDETAIL = window.WEEKDETAIL || {};
Object.assign(window.WEEKDETAIL, {
  36: {
    goal: "Đóng gói được backend dự án 3 thành một Docker image và chạy nó thành container trên máy mình, truyền cấu hình qua biến môi trường.",
    learn: [
      { t: "Image, container và layer", b: "Image là bản đóng gói chỉ đọc gồm code, thư viện và môi trường chạy; container là một tiến trình đang chạy từ image đó. Mỗi dòng lệnh trong Dockerfile tạo một layer và Docker cache layer này. Vì vậy hãy COPY file khai báo dependency (ví dụ `pyproject.toml`, `uv.lock`) và cài thư viện trước, rồi mới COPY code: sửa code không làm cài lại thư viện." },
      { t: "Dockerfile tối thiểu cho app Python", b: "Một Dockerfile gồm `FROM python:3.12-slim`, `WORKDIR /app`, các dòng COPY, `RUN` để cài thư viện và `CMD` để khởi động app. Tạo `.dockerignore` để loại `.git`, `.venv`, `.env` khỏi context build, vừa nhẹ vừa tránh lộ bí mật." },
      { t: "Biến môi trường, volume và cổng", b: "Không ghi API key vào image. Truyền lúc chạy: `docker run --env-file .env -p 8000:8000 tenimage`. Dữ liệu cần giữ lại (như file SQLite) phải gắn volume: `-v mydata:/app/data`, nếu không sẽ mất khi container bị xóa. Nên thêm `USER` không phải root trong image." }
    ],
    refs: ["k4-0"],
    steps: [
      "Cài Docker Desktop, chạy `docker run hello-world` và `docker ps -a` để làm quen image và container.",
      "Tạo `.dockerignore` cho backend dự án 3 (loại .git, .venv, .env, __pycache__).",
      "Viết Dockerfile: base slim, COPY file dependency, cài thư viện, rồi COPY code và đặt CMD chạy server.",
      "Build bằng `docker build -t lotrinh-api .`, sau đó build lại sau khi sửa một dòng code và quan sát layer nào được lấy từ cache.",
      "Chạy `docker run --env-file .env -p 8000:8000 lotrinh-api` và gọi thử endpoint từ trình duyệt hoặc curl."
    ],
    out: "Một Dockerfile và .dockerignore được commit vào repo, backend chạy được trong container và trả lời request đúng."
  },
  37: {
    goal: "Chạy cùng lúc app, Postgres và vector DB bằng một lệnh Compose, và giảm dung lượng image bằng multi-stage build.",
    learn: [
      { t: "Docker Compose", b: "File `compose.yaml` mô tả nhiều service (app, db, vector DB) cùng mạng và volume. Các service gọi nhau bằng tên service, ví dụ app kết nối tới host `db` chứ không phải `localhost`. Lệnh chính: `docker compose up -d`, `docker compose logs -f app`, `docker compose down`." },
      { t: "Volume và healthcheck", b: "Gắn volume có tên cho Postgres (`pgdata:/var/lib/postgresql/data`) để dữ liệu sống sau khi `down`. Dùng `healthcheck` cho db và `depends_on` với điều kiện `service_healthy` để app chỉ khởi động khi db đã sẵn sàng, tránh lỗi kết nối lúc khởi động." },
      { t: "Multi-stage build", b: "Dùng nhiều `FROM` trong một Dockerfile: stage đầu cài và build (có compiler, cache), stage cuối chỉ COPY kết quả cần chạy từ stage đầu bằng `COPY --from=builder`. Image cuối nhỏ hơn và ít bề mặt tấn công hơn. So sánh bằng `docker images`." }
    ],
    refs: ["k4-0"],
    steps: [
      "Viết `compose.yaml` với service app (build từ Dockerfile), db (image postgres) và vector DB bạn dùng ở dự án 3.",
      "Đặt biến môi trường qua `env_file`, khai báo volume có tên cho dữ liệu Postgres và vector DB.",
      "Thêm healthcheck cho Postgres (dùng `pg_isready`) và cho app `depends_on` điều kiện service_healthy.",
      "Chạy `docker compose up -d`, kiểm tra app kết nối được db, rồi `docker compose down` và `up` lại để xác nhận dữ liệu còn nguyên.",
      "Chuyển Dockerfile sang multi-stage, ghi lại dung lượng image trước và sau bằng `docker images`."
    ],
    out: "Một lệnh `docker compose up` dựng toàn bộ stack chạy được, kèm ghi chú dung lượng image trước/sau multi-stage trong commit hoặc README."
  },
  38: {
    goal: "Mỗi PR tự động chạy lint (ruff) và test (pytest) trên GitHub Actions, đồng thời có pre-commit hook chạy ở máy local.",
    learn: [
      { t: "Cấu trúc workflow", b: "File YAML đặt trong `.github/workflows/`. Gồm `on:` (trigger như `pull_request`, `push`), `jobs:` chạy trên một runner (`runs-on: ubuntu-latest`), mỗi job có nhiều `steps:`. Step là `uses:` (action dựng sẵn, ví dụ `actions/checkout`) hoặc `run:` (lệnh shell). Các job mặc định chạy song song." },
      { t: "Lint và test là hai cổng khác nhau", b: "`ruff check .` bắt lỗi phong cách và lỗi tiềm ẩn, `ruff format --check .` kiểm tra định dạng, còn `pytest` kiểm tra hành vi. Tách thành hai job để thấy ngay cái nào đỏ. Test phải mock lời gọi LLM để chạy nhanh, không tốn tiền, không phụ thuộc mạng." },
      { t: "Pre-commit hook", b: "`pre-commit` chạy kiểm tra trước mỗi commit theo file `.pre-commit-config.yaml`. Cài bằng `pre-commit install`. Hook bắt lỗi sớm ở máy bạn, CI là chốt chặn cuối cho những ai bỏ qua hook." }
    ],
    refs: ["k4-1", "k4-2"],
    steps: [
      "Cấu hình ruff trong `pyproject.toml` và chạy `ruff check .` ở local cho tới khi sạch.",
      "Tạo `.github/workflows/ci.yml` với trigger pull_request, job lint (checkout, cài uv, ruff) và job test (pytest).",
      "Đảm bảo test không gọi API thật: mock hàm gọi LLM bằng đầu ra cố định.",
      "Tạo nhánh mới, cố ý làm hỏng một test, mở PR và xem job đỏ trong tab Checks; sau đó sửa lại cho xanh.",
      "Thêm `.pre-commit-config.yaml` (ruff) và chạy `pre-commit install`."
    ],
    out: "PR có hai check lint và test chạy tự động, một lần đỏ rồi xanh được ghi nhận trong lịch sử PR."
  },
  39: {
    goal: "Workflow tự build và push Docker image lên registry, dùng cache và secret đúng cách, và nhánh main được bảo vệ.",
    learn: [
      { t: "Registry và tag image", b: "Registry là nơi lưu image (ví dụ GitHub Container Registry). Mỗi image nên gắn tag theo commit (`sha`) để truy ngược được bản nào đang chạy, thay vì chỉ dùng `latest`. Workflow đăng nhập registry bằng `docker/login-action` rồi build và push bằng `docker/build-push-action`." },
      { t: "Cache và secret", b: "Cache dependency (cache của uv/pip, hoặc cache layer Docker) giảm thời gian CI từ vài phút xuống vài chục giây. Secret lưu ở Settings > Secrets and variables, đọc trong workflow bằng `${{ secrets.TEN }}`. GitHub che giá trị secret trong log, nhưng đừng bao giờ `echo` hay in ra chúng." },
      { t: "Bảo vệ branch main", b: "Branch protection (hoặc ruleset) yêu cầu PR, yêu cầu các status check (lint, test) phải xanh trước khi merge và chặn push thẳng vào main. Đây là câu trả lời cho việc PR lỗi test không thể merge." }
    ],
    refs: ["k4-1", "k4-4"],
    steps: [
      "Thêm job build-and-push chạy khi push vào main, đăng nhập registry và build image gắn tag theo commit sha.",
      "Thêm cache cho dependency hoặc cache layer Docker, so sánh thời gian chạy lần 1 và lần 2.",
      "Tạo secret (ví dụ API key cho môi trường test) trong Settings và dùng nó trong workflow, kiểm tra log không lộ giá trị.",
      "Bật branch protection cho main: yêu cầu PR và các check lint, test phải pass.",
      "Thử push thẳng vào main và mở PR đỏ để xác nhận cả hai đều bị chặn."
    ],
    out: "Merge vào main sinh ra một image có tag trong registry; main không thể bị push trực tiếp hay merge khi check đỏ."
  },
  40: {
    goal: "Triển khai backend lên một dịch vụ cloud chạy container và tự động deploy mỗi khi merge vào main.",
    learn: [
      { t: "Dịch vụ container serverless", b: "Cloud Run, Fly.io hay Railway nhận một image (hoặc Dockerfile), chạy nó trên hạ tầng của họ và cấp URL HTTPS. Bạn chọn một nền tảng, đọc kỹ gói miễn phí và đặt giới hạn chi phí trước khi deploy. App phải lắng nghe đúng cổng mà nền tảng cung cấp, thường qua biến môi trường `PORT`." },
      { t: "Secret và cấu hình theo môi trường", b: "API key đặt trong secret manager hoặc phần biến môi trường của nền tảng, không nằm trong image hay repo. Cùng một image chạy ở staging và production, chỉ khác biến cấu hình. Dùng quyền tối thiểu: token deploy chỉ được cấp đúng quyền cần thiết." },
      { t: "Health check và rollback", b: "Thêm endpoint `/health` trả 200 để nền tảng biết app đã sẵn sàng; deploy lỗi sẽ không nhận traffic. Biết cách quay về bản trước (chọn lại revision hoặc image tag cũ) trước khi cần dùng nó." }
    ],
    refs: ["k4-3", "k4-4"],
    steps: [
      "Chọn một nền tảng, tạo tài khoản và đặt cảnh báo ngân sách hoặc giới hạn chi tiêu.",
      "Thêm endpoint `/health` vào backend và đảm bảo app đọc cổng từ biến `PORT`.",
      "Deploy thủ công lần đầu (CLI của nền tảng), nạp API key qua secret và gọi thử URL công khai.",
      "Thêm job deploy vào workflow chạy sau khi build image thành công trên main; lưu token deploy trong GitHub secret.",
      "Merge một thay đổi nhỏ và xem bản mới tự lên; thử rollback về bản trước."
    ],
    out: "Một URL công khai chạy backend; merge vào main tự động deploy bản mới và bạn đã thử rollback thành công."
  },
  41: {
    goal: "Truy ra được từng request LLM trong log: ai gọi, mất bao lâu, tốn bao nhiêu token và chi phí.",
    learn: [
      { t: "Log có cấu trúc và correlation ID", b: "Thay vì in chuỗi tự do, ghi mỗi sự kiện thành JSON một dòng: `{\"level\":\"info\",\"request_id\":\"abc\",\"event\":\"llm_call\",\"latency_ms\":820}`. Sinh một `request_id` khi request vào và gắn vào mọi log của request đó; nhờ vậy lọc một ID là thấy trọn hành trình." },
      { t: "Chỉ số của một lời gọi LLM", b: "Với mỗi lời gọi, ghi model, độ trễ, số token vào và ra (có trong phản hồi của API) và chi phí ước tính = token x đơn giá. Cộng dồn theo ngày để thấy xu hướng và đặt cảnh báo khi vượt ngân sách." },
      { t: "Tracing", b: "Trace là chuỗi các span lồng nhau: request > truy xuất tài liệu > gọi LLM. Công cụ như Langfuse hoặc OpenTelemetry cho bạn xem prompt, câu trả lời và thời gian từng bước. Có thể bắt đầu đơn giản bằng log JSON rồi thêm công cụ tracing sau." }
    ],
    refs: ["k4-6"],
    steps: [
      "Cấu hình logging của Python xuất JSON một dòng cho backend (có thể dùng thư viện structlog hoặc formatter tự viết).",
      "Thêm middleware sinh `request_id` cho mỗi request và đưa vào mọi dòng log.",
      "Bọc hàm gọi LLM để ghi model, latency, token vào/ra và chi phí ước tính từ bảng giá bạn tự khai báo.",
      "Gửi vài request, dùng `grep` hoặc `jq` theo request_id để dựng lại một request từ đầu đến cuối.",
      "Viết 3-4 dòng ghi chú: cách tìm request lúc 3 giờ chiều mà người dùng báo sai."
    ],
    out: "Mỗi request LLM để lại một dòng log JSON có request_id, độ trễ, token và chi phí; bạn lọc ra được một request cụ thể."
  },
  42: {
    goal: "CI tự chạy bộ eval trên mỗi PR và báo đỏ khi điểm eval tụt dưới ngưỡng bạn đặt.",
    learn: [
      { t: "Eval là test cho đầu ra không cố định", b: "Test thường so sánh bằng nhau, còn LLM trả lời khác nhau mỗi lần. Eval chạy một bộ câu hỏi cố định (golden set) và chấm điểm bằng quy tắc (có chứa từ khóa, đúng định dạng JSON) hoặc bằng một LLM làm giám khảo. Kết quả là một con số như 0.85, không phải đúng/sai." },
      { t: "Ngưỡng làm cổng chặn", b: "Chạy eval, so điểm với ngưỡng (ví dụ 0.8) và thoát với mã khác 0 khi thấp hơn: `sys.exit(1)`. GitHub Actions coi step có mã thoát khác 0 là thất bại, nên PR bị chặn. Chọn ngưỡng dựa trên điểm hiện tại trừ một biên an toàn nhỏ." },
      { t: "Kiểm soát chi phí và độ ổn định", b: "Eval gọi LLM thật nên tốn tiền: giữ bộ eval nhỏ (20-50 ca), đặt nhiệt độ thấp, và chỉ chạy khi PR đụng tới prompt hoặc code LLM (dùng `paths:` trong trigger). Test đơn vị vẫn mock LLM; eval là lớp kiểm tra chất lượng riêng." }
    ],
    refs: ["k4-2"],
    steps: [
      "Tách bộ eval của dự án 3 thành một lệnh duy nhất, ví dụ `uv run python -m evals.run`, in ra điểm tổng.",
      "Thêm vào script: so điểm với ngưỡng và `sys.exit(1)` nếu thấp hơn.",
      "Tạo job eval trong workflow, nạp API key qua secret và giới hạn trigger theo đường dẫn prompt.",
      "Cố ý phá một prompt (ví dụ xóa hướng dẫn quan trọng), mở PR và xác nhận CI báo đỏ.",
      "Hoàn tác thay đổi, xác nhận CI xanh trở lại và ghi ngưỡng cùng lý do chọn vào README."
    ],
    out: "Một PR cố ý phá prompt bị CI báo đỏ vì điểm eval dưới ngưỡng, và PR sửa lại thì xanh."
  },
  43: {
    goal: "(Tùy chọn) Khai báo một phần hạ tầng bằng Terraform và hiểu chu trình plan rồi apply.",
    learn: [
      { t: "Infrastructure as Code", b: "Thay vì bấm chuột trên giao diện cloud, bạn mô tả hạ tầng trong file `.tf` bằng cú pháp HCL. Lợi ích: hạ tầng nằm trong Git, có review, dựng lại được trên môi trường khác. Mỗi tài nguyên là một khối `resource \"loại\" \"tên\" { ... }`." },
      { t: "Plan, apply và state", b: "`terraform init` tải provider, `terraform plan` cho biết sẽ tạo, sửa hay xóa gì, `terraform apply` mới thực thi. Luôn đọc plan trước khi apply vì một thay đổi nhỏ có thể xóa và tạo lại tài nguyên. Terraform ghi lại tình trạng thực tế trong file state; không commit state có chứa bí mật lên Git." },
      { t: "Biến và module (khái niệm)", b: "`variable` giúp tái sử dụng cấu hình, `output` xuất ra giá trị như URL dịch vụ. Module gom nhiều tài nguyên thành một khối dùng lại. Ở mức cơ bản, bạn chỉ cần hiểu khái niệm và viết được một cấu hình nhỏ." }
    ],
    refs: ["k4-5"],
    steps: [
      "Cài Terraform và chạy `terraform version`.",
      "Chọn một tài nguyên nhỏ, an toàn và rẻ (ví dụ một dịch vụ hoặc bucket trên nền tảng bạn dùng) rồi viết file `main.tf` với provider tương ứng.",
      "Chạy `terraform init` và `terraform plan`, đọc kỹ từng dòng của plan.",
      "Chạy `terraform apply`, kiểm tra tài nguyên xuất hiện, rồi sửa một thuộc tính và xem plan thay đổi ra sao.",
      "Chạy `terraform destroy` để dọn dẹp và thêm `.terraform/` cùng file state vào `.gitignore`."
    ],
    out: "Thư mục terraform trong repo với `main.tf`, kèm ghi chú vài dòng giải thích vì sao luôn xem plan trước khi apply."
  },
  44: {
    goal: "Hoàn thiện dự án 4: README có sơ đồ pipeline, runbook rollback và ước tính chi phí mỗi tháng.",
    learn: [
      { t: "Runbook", b: "Runbook là tài liệu ngắn để người khác (hoặc bạn sáu tháng sau) làm theo lúc có sự cố. Gồm: cách deploy, cách rollback (lệnh cụ thể), việc cần làm khi hết quota API hoặc dịch vụ ngừng trả lời, và nơi xem log. Viết bằng câu lệnh thật, không viết chung chung." },
      { t: "Sơ đồ pipeline", b: "Vẽ luồng PR > lint > test > eval > merge > build image > push > deploy bằng Mermaid ngay trong README (khối mã đánh dấu `mermaid`, GitHub tự hiển thị). Sơ đồ giúp người xem hiểu cổng chặn nằm ở đâu." },
      { t: "Chi phí hằng tháng", b: "Cộng các khoản: tiền chạy container, database, registry, và chi phí LLM (số request x token trung bình x đơn giá). Dùng số liệu từ log tuần 41 để ước tính, rồi đặt cảnh báo ngân sách ở cloud và ở nhà cung cấp LLM." }
    ],
    refs: ["k4-3"],
    steps: [
      "Vẽ sơ đồ pipeline bằng Mermaid trong README và kiểm tra nó hiển thị đúng trên GitHub.",
      "Viết `RUNBOOK.md`: các bước deploy, rollback (đã thử ở tuần 40), xử lý khi hết quota API.",
      "Dùng log để tính chi phí LLM trung bình mỗi request, ước tính tổng chi phí hằng tháng cho mức dùng dự kiến.",
      "Xác nhận cảnh báo ngân sách đã được đặt ở cloud và nhà cung cấp LLM.",
      "Đối chiếu ba tiêu chí của phase (merge tự deploy, xem được log và chi phí, phá prompt thì CI đỏ) và ghi kết quả vào README."
    ],
    out: "README có sơ đồ pipeline, bảng chi phí hằng tháng và liên kết tới runbook; cả ba tiêu chí của phase được kiểm chứng."
  }
});
