window.WEEKDETAIL = window.WEEKDETAIL || {};
Object.assign(window.WEEKDETAIL, {
  1: {
    goal: "Có môi trường làm việc hoàn chỉnh (Python, uv, VS Code, Git, GitHub) và chạy được script Python đầu tiên từ terminal.",
    learn: [
      { t: "uv quản lý Python và dependency", b: "uv là công cụ cài Python, tạo môi trường ảo và cài thư viện trong một lệnh. `uv init de-ai-phase1` tạo dự án với file pyproject.toml, `uv add requests` thêm thư viện, `uv run main.py` chạy code trong đúng môi trường của dự án. Nhờ vậy máy nào cũng chạy giống nhau." },
      { t: "Dòng lệnh tối thiểu", b: "Bạn sẽ dùng terminal hằng ngày: `pwd` xem đang ở đâu, `ls` liệt kê file, `cd thu-muc` đi vào thư mục, `mkdir` tạo thư mục, `cat file` xem nội dung. Biến môi trường như PATH quyết định lệnh nào tìm thấy được." },
      { t: "Biến, kiểu dữ liệu và hàm", b: "Python gán biến không cần khai báo kiểu: `ten = 'An'`, `tuoi = 30`. Hàm định nghĩa bằng `def chao(ten): return 'Xin chào ' + ten`. Thụt lề (4 dấu cách) thay cho dấu ngoặc nhọn của JavaScript." }
    ],
    refs: ["k1-0", "k1-1", "k1-4"],
    steps: [
      "Cài uv theo hướng dẫn chính thức, rồi chạy `uv --version` để kiểm tra.",
      "Cài VS Code và extension Python; tạo tài khoản GitHub và repo de-ai-phase1.",
      "Chạy `uv init` trong thư mục dự án, mở bằng VS Code, chạy `uv run main.py`.",
      "Xem CS50P bài 0, viết 3 hàm nhỏ (chào, cộng, đổi đơn vị) trong một file.",
      "Làm quen `cd`, `ls`, `mkdir` trong terminal tích hợp của VS Code."
    ],
    out: "Repo de-ai-phase1 trên GitHub có code chạy được bằng `uv run`, kèm commit đầu tiên."
  },
  2: {
    goal: "Viết được chương trình dùng điều kiện, vòng lặp và các cấu trúc dữ liệu cơ bản của Python.",
    learn: [
      { t: "Điều kiện và so sánh", b: "Dùng `if`, `elif`, `else` với các toán tử `==`, `!=`, `<`, `and`, `or`, `not`. Python coi chuỗi rỗng, 0, `None` và danh sách rỗng là sai (falsy), nên `if danh_sach:` nghĩa là danh sách có phần tử." },
      { t: "Vòng lặp for và while", b: "`for x in danh_sach:` lặp qua từng phần tử, `for i in range(5)` lặp 0 đến 4. `while dieu_kien:` lặp đến khi điều kiện sai; dùng `break` để thoát, `continue` để bỏ qua lượt." },
      { t: "list, dict, set, tuple", b: "list `[1, 2]` có thứ tự và sửa được; dict `{'ten': 'An'}` tra theo khóa; set loại trùng; tuple không đổi được. List comprehension viết gọn vòng lặp: `[x * 2 for x in nums if x > 0]`." }
    ],
    refs: ["k1-0"],
    steps: [
      "Xem CS50P bài 1 (điều kiện) và bài 2 (vòng lặp).",
      "Làm 1-2 problem set, bỏ qua phần đã quen từ JavaScript.",
      "Viết chương trình đếm tần suất từ trong một câu bằng dict.",
      "Viết lại một vòng for thành list comprehension và so sánh.",
      "Commit lời giải vào repo với message rõ ràng."
    ],
    out: "Hai problem set có lời giải chạy đúng, đã commit trong repo."
  },
  3: {
    goal: "Đọc hiểu traceback, bắt và xử lý lỗi bằng exception, và dùng thư viện ngoài trong môi trường ảo.",
    learn: [
      { t: "Đọc traceback", b: "Traceback đọc từ dưới lên: dòng cuối cho biết loại lỗi (ví dụ `KeyError: 'ten'`), các dòng trên cho biết chuỗi hàm đã gọi và dòng gây lỗi trong code của bạn. Đừng bỏ qua, nó thường chỉ thẳng vị trí lỗi." },
      { t: "try/except", b: "`try:` chạy code dễ lỗi, `except ValueError:` bắt đúng loại lỗi cần xử lý. Chỉ bắt exception cụ thể, tránh `except:` trống vì nó che mất lỗi thật. `raise` để ném lỗi, `finally` luôn chạy dù có lỗi." },
      { t: "Module và thư viện", b: "`import random` dùng thư viện chuẩn; thư viện ngoài cài bằng `uv add`. Môi trường ảo giữ thư viện riêng cho từng dự án, tránh xung đột phiên bản. Danh sách dependency nằm trong pyproject.toml." }
    ],
    refs: ["k1-0", "k1-1"],
    steps: [
      "Xem CS50P bài 3 (exception) và bài 4 (thư viện).",
      "Cố tình gây ba lỗi (chia cho 0, sai khóa dict, sai kiểu) và đọc traceback của từng lỗi.",
      "Viết hàm nhận số từ người dùng, lặp lại cho đến khi nhập hợp lệ bằng try/except.",
      "Chạy `uv add` một thư viện nhỏ (ví dụ cowsay), dùng thử và xem pyproject.toml thay đổi.",
      "Commit kèm pyproject.toml và file khóa phiên bản."
    ],
    out: "Một script xử lý input sai mà không crash, cùng pyproject.toml có dependency được ghi lại."
  },
  4: {
    goal: "Viết được pytest đầu tiên và đọc, ghi file bằng Python.",
    learn: [
      { t: "pytest cơ bản", b: "Đặt test trong thư mục tests, tên file `test_*.py`, tên hàm bắt đầu bằng `test_`. Dùng `assert tinh_tong(2, 3) == 5`. Chạy bằng `uv run pytest`; test fail sẽ in giá trị thực tế và giá trị mong đợi." },
      { t: "Kiểm tra lỗi và nhiều trường hợp", b: "`with pytest.raises(ValueError):` kiểm tra hàm ném đúng lỗi. `@pytest.mark.parametrize` chạy cùng một test với nhiều cặp input/kết quả. Luôn test cả trường hợp biên như chuỗi rỗng, số 0." },
      { t: "File I/O và context manager", b: "`with open('a.txt', 'r', encoding='utf-8') as f:` tự đóng file khi xong khối lệnh. `f.read()` đọc hết, lặp `for dong in f` đọc từng dòng. Module `csv` và `json` giúp đọc ghi định dạng phổ biến." }
    ],
    refs: ["k1-0", "k1-2"],
    steps: [
      "Xem CS50P bài 5 (unit test) và bài 6 (file I/O).",
      "Chọn một hàm đã viết ở tuần 2-3, tách thành module và import vào file test.",
      "Viết ít nhất 4 test gồm trường hợp thường, biên và lỗi; chạy `uv run pytest`.",
      "Viết script đọc file CSV nhỏ và ghi kết quả thống kê ra file khác.",
      "Commit cả code và tests."
    ],
    out: "Thư mục tests có ít nhất 4 test đều pass khi chạy `uv run pytest`."
  },
  5: {
    goal: "Làm việc với Git theo quy trình branch, commit, Pull Request, kể cả khi làm một mình.",
    learn: [
      { t: "Ba vùng của Git", b: "Working tree là file bạn sửa, staging là nơi chọn thay đổi sẽ lưu, repository là lịch sử commit. `git add file` đưa vào staging, `git commit -m 'thêm hàm X'` ghi lại. `git status` và `git diff` cho biết hiện trạng." },
      { t: "Branch và Pull Request", b: "`git switch -c feature/ten` tạo nhánh mới để làm việc riêng. Đẩy lên bằng `git push -u origin feature/ten`, rồi mở Pull Request trên GitHub để xem lại diff trước khi merge vào main. Thói quen này giúp lịch sử sạch và dễ hoàn tác." },
      { t: "Conflict và .gitignore", b: "Conflict xảy ra khi hai nhánh sửa cùng dòng; Git đánh dấu `<<<<<<<` trong file để bạn chọn nội dung đúng rồi commit lại. `.gitignore` liệt kê file không theo dõi như `.venv/`, `.env`, `__pycache__/`." }
    ],
    refs: ["k1-3", "k1-4"],
    steps: [
      "Thêm .gitignore cho Python (.venv, __pycache__, .env) và commit trực tiếp lần cuối lên main.",
      "Tạo nhánh `docs/readme`, sửa README, commit và push.",
      "Mở Pull Request trên GitHub, đọc lại diff rồi merge.",
      "Tạo hai nhánh cùng sửa một dòng, merge cả hai để gặp conflict và tự giải quyết.",
      "Xóa nhánh đã merge và chạy `git log --oneline` xem lịch sử."
    ],
    out: "Có ít nhất 2 Pull Request đã merge trong repo và một conflict đã tự giải quyết."
  },
  6: {
    goal: "Gọi một API công khai từ Python, xử lý JSON, dùng type hints và đọc API key từ biến môi trường.",
    learn: [
      { t: "HTTP và REST", b: "Client gửi request gồm method (GET lấy dữ liệu, POST tạo mới), URL, header, rồi nhận response có status code. 200 là thành công, 404 không tìm thấy, 429 gọi quá nhanh (rate limit), 5xx lỗi phía server. API lớn thường phân trang bằng tham số như `page` hoặc `cursor`." },
      { t: "requests/httpx và JSON", b: "`r = httpx.get(url, params={'q': 'x'}, timeout=10)`, sau đó `r.raise_for_status()` để báo lỗi khi status xấu và `r.json()` trả về dict/list Python. Luôn đặt timeout để chương trình không treo." },
      { t: "Bí mật và type hints", b: "API key không được ghi vào code. Đặt trong file .env (đã nằm trong .gitignore) và đọc bằng `os.environ['API_KEY']`. Type hints như `def lay(url: str) -> dict:` giúp editor bắt lỗi sớm và làm code dễ đọc." }
    ],
    refs: ["k1-5", "k1-1", "k1-0"],
    steps: [
      "Chọn một API công khai không cần đăng ký hoặc có key miễn phí; đọc tài liệu endpoint.",
      "Chạy thử bằng `curl` trong terminal để xem response thô.",
      "Dùng `uv add httpx`, viết hàm `fetch(...)` có timeout, raise_for_status và type hints.",
      "Đưa key (nếu có) vào .env, đọc bằng biến môi trường; xác nhận .env bị git bỏ qua.",
      "In ra vài trường chọn lọc từ JSON, commit trên nhánh mới và mở PR."
    ],
    out: "Script gọi API thật và in dữ liệu đã trích, không có bí mật nào trong lịch sử commit."
  },
  7: {
    goal: "Viết được truy vấn SELECT có lọc, sắp xếp và giới hạn trên một bảng.",
    learn: [
      { t: "Mô hình quan hệ", b: "Dữ liệu nằm trong các bảng gồm hàng (bản ghi) và cột (thuộc tính). Mỗi bảng có khóa chính định danh duy nhất từng hàng. SQLite là lựa chọn nhẹ nhất để học vì chỉ là một file." },
      { t: "SELECT, WHERE, ORDER BY, LIMIT", b: "`SELECT ten, gia FROM sanpham WHERE gia > 100 AND loai = 'sach' ORDER BY gia DESC LIMIT 5;` Thứ tự viết: SELECT, FROM, WHERE, ORDER BY, LIMIT. Dùng `LIKE 'A%'`, `IN (...)`, `BETWEEN`, `IS NULL` để lọc linh hoạt." },
      { t: "NULL và DISTINCT", b: "NULL nghĩa là không có giá trị nên `= NULL` luôn sai, phải viết `IS NULL`. `SELECT DISTINCT loai FROM sanpham` loại bỏ giá trị trùng." }
    ],
    refs: ["k1-6"],
    steps: [
      "Làm các bài SQLBolt hoặc tương đương đến phần lọc và sắp xếp.",
      "Cài SQLite (hoặc dùng module sqlite3 của Python) và tạo file test.db.",
      "Tạo bảng mẫu với `CREATE TABLE` và nạp 10-20 dòng bằng `INSERT`.",
      "Viết 8 truy vấn dùng WHERE, LIKE, IN, ORDER BY, LIMIT, DISTINCT.",
      "Lưu các truy vấn vào file queries.sql trong repo."
    ],
    out: "File queries.sql có 8 truy vấn chạy đúng trên dữ liệu mẫu, đã commit."
  },
  8: {
    goal: "Kết hợp nhiều bảng bằng JOIN và tổng hợp dữ liệu bằng GROUP BY.",
    learn: [
      { t: "Các loại JOIN", b: "INNER JOIN chỉ giữ hàng khớp ở cả hai bảng. LEFT JOIN giữ mọi hàng bảng trái, cột bên phải là NULL nếu không khớp, hữu ích để tìm khách chưa có đơn hàng: `... LEFT JOIN donhang d ON d.kh_id = k.id WHERE d.id IS NULL`." },
      { t: "GROUP BY và hàm tổng hợp", b: "`SELECT loai, COUNT(*), AVG(gia) FROM sanpham GROUP BY loai;` gom hàng theo nhóm rồi tính COUNT, SUM, AVG, MIN, MAX. Mọi cột trong SELECT không nằm trong hàm tổng hợp phải có trong GROUP BY." },
      { t: "WHERE so với HAVING", b: "WHERE lọc hàng trước khi gom nhóm, HAVING lọc nhóm sau khi tổng hợp: `GROUP BY loai HAVING COUNT(*) > 3`. Nhầm hai cái này là lỗi người mới hay gặp." }
    ],
    refs: ["k1-6"],
    steps: [
      "Làm bài SQLBolt hoặc tương đương về JOIN và aggregate.",
      "Tạo thêm bảng khách hàng và đơn hàng có khóa ngoại tới nhau.",
      "Viết truy vấn INNER JOIN và LEFT JOIN, so sánh số dòng kết quả.",
      "Viết truy vấn tổng doanh thu theo khách có HAVING lọc nhóm.",
      "Tự giải thích bằng lời tại sao kết quả mỗi truy vấn như vậy."
    ],
    out: "Bộ truy vấn JOIN và GROUP BY (ít nhất 6 câu) chạy đúng, đã commit."
  },
  9: {
    goal: "Dùng CTE, subquery và window function để giải các bài phân tích nhiều bước.",
    learn: [
      { t: "CTE và subquery", b: "CTE đặt tên cho một truy vấn trung gian: `WITH tong AS (SELECT kh_id, SUM(tien) AS t FROM donhang GROUP BY kh_id) SELECT * FROM tong WHERE t > 1000;`. Dễ đọc hơn subquery lồng nhau, có thể nối nhiều CTE bằng dấu phẩy." },
      { t: "Window function", b: "Tính trên một cửa sổ hàng mà không gom mất dòng: `ROW_NUMBER() OVER (PARTITION BY kh_id ORDER BY ngay DESC)` đánh số đơn mới nhất của từng khách. Lọc `= 1` để lấy đơn gần nhất mỗi khách." },
      { t: "LAG và tổng lũy kế", b: "`LAG(tien) OVER (ORDER BY ngay)` lấy giá trị dòng trước để tính chênh lệch. `SUM(tien) OVER (ORDER BY ngay)` cho tổng lũy kế theo thời gian. Window function dùng được trong SQLite và Postgres." }
    ],
    refs: ["k1-6"],
    steps: [
      "Viết lại một truy vấn lồng nhau của tuần 8 thành CTE.",
      "Dùng ROW_NUMBER lấy đơn hàng mới nhất của mỗi khách.",
      "Dùng LAG tính chênh lệch doanh thu giữa các ngày liên tiếp.",
      "Dùng SUM OVER tính doanh thu lũy kế.",
      "Tự ra 3 đề bài cho mình và giải mà không tra cú pháp."
    ],
    out: "File queries gồm ít nhất 5 truy vấn dùng CTE và window function, kết quả đúng."
  },
  10: {
    goal: "Thiết kế lược đồ bảng cho dự án 1 với khóa chính, khóa ngoại và index hợp lý.",
    learn: [
      { t: "Khóa chính và khóa ngoại", b: "Khóa chính định danh duy nhất mỗi hàng (ví dụ `id INTEGER PRIMARY KEY`). Khóa ngoại trỏ tới khóa chính bảng khác để giữ toàn vẹn: `FOREIGN KEY (kh_id) REFERENCES khach(id)`. SQLite cần bật `PRAGMA foreign_keys = ON;` mới kiểm tra." },
      { t: "Kiểu dữ liệu và ràng buộc", b: "Dùng `NOT NULL`, `UNIQUE`, `DEFAULT` để dữ liệu sai bị chặn ngay ở DB. Lưu thời gian dạng chuẩn ISO. Tách dữ liệu lặp ra bảng riêng thay vì chép nhiều lần (chuẩn hóa)." },
      { t: "Index và EXPLAIN", b: "Index như mục lục, làm WHERE và JOIN theo cột đó nhanh hơn nhưng làm ghi chậm hơn và tốn chỗ. `CREATE INDEX idx_ngay ON donhang(ngay);`. Dùng `EXPLAIN QUERY PLAN` (SQLite) hoặc `EXPLAIN` (Postgres) để xem có dùng index không." }
    ],
    refs: ["k1-6", "k1-4"],
    steps: [
      "Chọn API cho dự án 1 và liệt kê các trường dữ liệu bạn muốn lưu.",
      "Phác sơ đồ bảng trên giấy: bảng nào, khóa chính và khóa ngoại nào.",
      "Viết file schema.sql với CREATE TABLE có ràng buộc và index cần thiết.",
      "Tạo DB từ schema.sql và nạp thử vài dòng bằng INSERT.",
      "Chạy EXPLAIN cho một truy vấn có WHERE, so sánh khi có và không có index."
    ],
    out: "File schema.sql chạy được tạo ra DB hoàn chỉnh, đã nằm trong repo."
  },
  11: {
    goal: "Xây CLI lấy dữ liệu từ API và ghi vào DB, có tách hàm, xử lý lỗi và retry.",
    learn: [
      { t: "Cấu trúc CLI", b: "Dùng `argparse` (thư viện chuẩn) để nhận tham số như `--limit 50`. Tách code thành các hàm nhỏ: `fetch()`, `parse()`, `save()`, và `main()` điều phối. Mỗi hàm làm một việc nên dễ test." },
      { t: "Retry có backoff", b: "Lỗi mạng và 429/5xx thường tạm thời. Thử lại vài lần, đợi lâu dần: `time.sleep(2 ** lan_thu)`. Giới hạn số lần thử, và không retry lỗi 4xx do client sai (trừ 429)." },
      { t: "Ghi DB an toàn", b: "Dùng câu lệnh tham số hóa `cur.execute('INSERT ... VALUES (?, ?)', (a, b))` để tránh SQL injection. Gói nhiều lệnh trong một transaction và `commit()` một lần; dùng `INSERT OR IGNORE` hoặc khóa chính để chạy lại không bị trùng." }
    ],
    refs: ["k1-0", "k1-5", "k1-6"],
    steps: [
      "Tạo nhánh `feat/cli`, dựng khung `main()` với argparse.",
      "Viết `fetch()` có timeout và retry backoff, viết `parse()` chọn trường cần lưu.",
      "Viết `save()` ghi vào DB theo schema tuần 10 trong một transaction.",
      "Chạy CLI hai lần liên tiếp và xác nhận không sinh dữ liệu trùng.",
      "Mở PR, tự đọc diff trước khi merge."
    ],
    out: "Lệnh `uv run` của CLI lấy dữ liệu từ API và nạp vào DB, chạy lại vẫn đúng."
  },
  12: {
    goal: "Hoàn thiện dự án 1 với test, README, tag v0.1 và rút kinh nghiệm từ review code.",
    learn: [
      { t: "Test với mock", b: "Test không nên gọi API thật vì chậm và không ổn định. Dùng `unittest.mock.patch` hoặc fixture của pytest để giả lập response. DB test dùng SQLite in-memory `':memory:'` hoặc file tạm `tmp_path`." },
      { t: "README tốt", b: "README cần: dự án làm gì, cách cài (`uv sync`), cách chạy, cách chạy test, ví dụ output. Tiêu chí kiểm tra: người lạ chạy được trên máy sạch chỉ bằng lệnh trong README." },
      { t: "Tag và review", b: "`git tag v0.1 && git push --tags` đánh dấu phiên bản. Nhờ Claude review code, xin góp ý về cấu trúc, lỗi tiềm ẩn và chỗ thiếu test; ghi lại 3 điều rút ra để tránh lặp lỗi." }
    ],
    refs: ["k1-2", "k1-3", "k1-1"],
    steps: [
      "Viết test cho `parse()` và `save()`, mock `fetch()`; chạy `uv run pytest`.",
      "Viết README đầy đủ; thử clone repo vào thư mục mới và làm theo đúng README.",
      "Nhờ Claude review code, sửa các điểm hợp lý qua một PR riêng.",
      "Ghi 3 điều rút ra vào file NOTES.md hoặc phần cuối README.",
      "Tạo tag v0.1 và đối chiếu với 3 tiêu chí hoàn thành Phase 1."
    ],
    out: "Repo có tag v0.1, test pass, README chạy được từ đầu và ít nhất 5 PR đã merge."
  }
});
