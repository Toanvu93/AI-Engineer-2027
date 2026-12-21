// Chuyển từ data.js / weeks-p*.js. Chỉ đổi định dạng, không sửa nội dung.
import type { WeekDetail } from "../types";

export const WEEK_DETAILS: Readonly<Record<number, WeekDetail>> = {
  "1": {
    goal: "Có môi trường làm việc hoàn chỉnh (Python, uv, VS Code, Git, GitHub) và chạy được script Python đầu tiên từ terminal.",
    learn: [
      {
        t: "uv quản lý Python và dependency",
        b: "uv là công cụ cài Python, tạo môi trường ảo và cài thư viện trong một lệnh. `uv init de-ai-phase1` tạo dự án với file pyproject.toml, `uv add requests` thêm thư viện, `uv run main.py` chạy code trong đúng môi trường của dự án. Nhờ vậy máy nào cũng chạy giống nhau.",
      },
      {
        t: "Dòng lệnh tối thiểu",
        b: "Bạn sẽ dùng terminal hằng ngày: `pwd` xem đang ở đâu, `ls` liệt kê file, `cd thu-muc` đi vào thư mục, `mkdir` tạo thư mục, `cat file` xem nội dung. Biến môi trường như PATH quyết định lệnh nào tìm thấy được.",
      },
      {
        t: "Biến, kiểu dữ liệu và hàm",
        b: "Python gán biến không cần khai báo kiểu: `ten = 'An'`, `tuoi = 30`. Hàm định nghĩa bằng `def chao(ten): return 'Xin chào ' + ten`. Thụt lề (4 dấu cách) thay cho dấu ngoặc nhọn của JavaScript.",
      },
    ],
    refs: ["k1-0", "k1-1", "k1-4"],
    steps: [
      "Cài uv theo hướng dẫn chính thức, rồi chạy `uv --version` để kiểm tra.",
      "Cài VS Code và extension Python; tạo tài khoản GitHub và repo de-ai-phase1.",
      "Chạy `uv init` trong thư mục dự án, mở bằng VS Code, chạy `uv run main.py`.",
      "Xem CS50P bài 0, viết 3 hàm nhỏ (chào, cộng, đổi đơn vị) trong một file.",
      "Làm quen `cd`, `ls`, `mkdir` trong terminal tích hợp của VS Code.",
    ],
    out: "Repo de-ai-phase1 trên GitHub có code chạy được bằng `uv run`, kèm commit đầu tiên.",
  },
  "2": {
    goal: "Viết được chương trình dùng điều kiện, vòng lặp và các cấu trúc dữ liệu cơ bản của Python.",
    learn: [
      {
        t: "Điều kiện và so sánh",
        b: "Dùng `if`, `elif`, `else` với các toán tử `==`, `!=`, `<`, `and`, `or`, `not`. Python coi chuỗi rỗng, 0, `None` và danh sách rỗng là sai (falsy), nên `if danh_sach:` nghĩa là danh sách có phần tử.",
      },
      {
        t: "Vòng lặp for và while",
        b: "`for x in danh_sach:` lặp qua từng phần tử, `for i in range(5)` lặp 0 đến 4. `while dieu_kien:` lặp đến khi điều kiện sai; dùng `break` để thoát, `continue` để bỏ qua lượt.",
      },
      {
        t: "list, dict, set, tuple",
        b: "list `[1, 2]` có thứ tự và sửa được; dict `{'ten': 'An'}` tra theo khóa; set loại trùng; tuple không đổi được. List comprehension viết gọn vòng lặp: `[x * 2 for x in nums if x > 0]`.",
      },
    ],
    refs: ["k1-0"],
    steps: [
      "Xem CS50P bài 1 (điều kiện) và bài 2 (vòng lặp).",
      "Làm 1-2 problem set, bỏ qua phần đã quen từ JavaScript.",
      "Viết chương trình đếm tần suất từ trong một câu bằng dict.",
      "Viết lại một vòng for thành list comprehension và so sánh.",
      "Commit lời giải vào repo với message rõ ràng.",
    ],
    out: "Hai problem set có lời giải chạy đúng, đã commit trong repo.",
  },
  "3": {
    goal: "Đọc hiểu traceback, bắt và xử lý lỗi bằng exception, và dùng thư viện ngoài trong môi trường ảo.",
    learn: [
      {
        t: "Đọc traceback",
        b: "Traceback đọc từ dưới lên: dòng cuối cho biết loại lỗi (ví dụ `KeyError: 'ten'`), các dòng trên cho biết chuỗi hàm đã gọi và dòng gây lỗi trong code của bạn. Đừng bỏ qua, nó thường chỉ thẳng vị trí lỗi.",
      },
      {
        t: "try/except",
        b: "`try:` chạy code dễ lỗi, `except ValueError:` bắt đúng loại lỗi cần xử lý. Chỉ bắt exception cụ thể, tránh `except:` trống vì nó che mất lỗi thật. `raise` để ném lỗi, `finally` luôn chạy dù có lỗi.",
      },
      {
        t: "Module và thư viện",
        b: "`import random` dùng thư viện chuẩn; thư viện ngoài cài bằng `uv add`. Môi trường ảo giữ thư viện riêng cho từng dự án, tránh xung đột phiên bản. Danh sách dependency nằm trong pyproject.toml.",
      },
    ],
    refs: ["k1-0", "k1-1"],
    steps: [
      "Xem CS50P bài 3 (exception) và bài 4 (thư viện).",
      "Cố tình gây ba lỗi (chia cho 0, sai khóa dict, sai kiểu) và đọc traceback của từng lỗi.",
      "Viết hàm nhận số từ người dùng, lặp lại cho đến khi nhập hợp lệ bằng try/except.",
      "Chạy `uv add` một thư viện nhỏ (ví dụ cowsay), dùng thử và xem pyproject.toml thay đổi.",
      "Commit kèm pyproject.toml và file khóa phiên bản.",
    ],
    out: "Một script xử lý input sai mà không crash, cùng pyproject.toml có dependency được ghi lại.",
  },
  "4": {
    goal: "Viết được pytest đầu tiên và đọc, ghi file bằng Python.",
    learn: [
      {
        t: "pytest cơ bản",
        b: "Đặt test trong thư mục tests, tên file `test_*.py`, tên hàm bắt đầu bằng `test_`. Dùng `assert tinh_tong(2, 3) == 5`. Chạy bằng `uv run pytest`; test fail sẽ in giá trị thực tế và giá trị mong đợi.",
      },
      {
        t: "Kiểm tra lỗi và nhiều trường hợp",
        b: "`with pytest.raises(ValueError):` kiểm tra hàm ném đúng lỗi. `@pytest.mark.parametrize` chạy cùng một test với nhiều cặp input/kết quả. Luôn test cả trường hợp biên như chuỗi rỗng, số 0.",
      },
      {
        t: "File I/O và context manager",
        b: "`with open('a.txt', 'r', encoding='utf-8') as f:` tự đóng file khi xong khối lệnh. `f.read()` đọc hết, lặp `for dong in f` đọc từng dòng. Module `csv` và `json` giúp đọc ghi định dạng phổ biến.",
      },
    ],
    refs: ["k1-0", "k1-2"],
    steps: [
      "Xem CS50P bài 5 (unit test) và bài 6 (file I/O).",
      "Chọn một hàm đã viết ở tuần 2-3, tách thành module và import vào file test.",
      "Viết ít nhất 4 test gồm trường hợp thường, biên và lỗi; chạy `uv run pytest`.",
      "Viết script đọc file CSV nhỏ và ghi kết quả thống kê ra file khác.",
      "Commit cả code và tests.",
    ],
    out: "Thư mục tests có ít nhất 4 test đều pass khi chạy `uv run pytest`.",
  },
  "5": {
    goal: "Làm việc với Git theo quy trình branch, commit, Pull Request, kể cả khi làm một mình.",
    learn: [
      {
        t: "Ba vùng của Git",
        b: "Working tree là file bạn sửa, staging là nơi chọn thay đổi sẽ lưu, repository là lịch sử commit. `git add file` đưa vào staging, `git commit -m 'thêm hàm X'` ghi lại. `git status` và `git diff` cho biết hiện trạng.",
      },
      {
        t: "Branch và Pull Request",
        b: "`git switch -c feature/ten` tạo nhánh mới để làm việc riêng. Đẩy lên bằng `git push -u origin feature/ten`, rồi mở Pull Request trên GitHub để xem lại diff trước khi merge vào main. Thói quen này giúp lịch sử sạch và dễ hoàn tác.",
      },
      {
        t: "Conflict và .gitignore",
        b: "Conflict xảy ra khi hai nhánh sửa cùng dòng; Git đánh dấu `<<<<<<<` trong file để bạn chọn nội dung đúng rồi commit lại. `.gitignore` liệt kê file không theo dõi như `.venv/`, `.env`, `__pycache__/`.",
      },
    ],
    refs: ["k1-3", "k1-4"],
    steps: [
      "Thêm .gitignore cho Python (.venv, __pycache__, .env) và commit trực tiếp lần cuối lên main.",
      "Tạo nhánh `docs/readme`, sửa README, commit và push.",
      "Mở Pull Request trên GitHub, đọc lại diff rồi merge.",
      "Tạo hai nhánh cùng sửa một dòng, merge cả hai để gặp conflict và tự giải quyết.",
      "Xóa nhánh đã merge và chạy `git log --oneline` xem lịch sử.",
    ],
    out: "Có ít nhất 2 Pull Request đã merge trong repo và một conflict đã tự giải quyết.",
  },
  "6": {
    goal: "Gọi một API công khai từ Python, xử lý JSON, dùng type hints và đọc API key từ biến môi trường.",
    learn: [
      {
        t: "HTTP và REST",
        b: "Client gửi request gồm method (GET lấy dữ liệu, POST tạo mới), URL, header, rồi nhận response có status code. 200 là thành công, 404 không tìm thấy, 429 gọi quá nhanh (rate limit), 5xx lỗi phía server. API lớn thường phân trang bằng tham số như `page` hoặc `cursor`.",
      },
      {
        t: "requests/httpx và JSON",
        b: "`r = httpx.get(url, params={'q': 'x'}, timeout=10)`, sau đó `r.raise_for_status()` để báo lỗi khi status xấu và `r.json()` trả về dict/list Python. Luôn đặt timeout để chương trình không treo.",
      },
      {
        t: "Bí mật và type hints",
        b: "API key không được ghi vào code. Đặt trong file .env (đã nằm trong .gitignore) và đọc bằng `os.environ['API_KEY']`. Type hints như `def lay(url: str) -> dict:` giúp editor bắt lỗi sớm và làm code dễ đọc.",
      },
    ],
    refs: ["k1-5", "k1-1", "k1-0"],
    steps: [
      "Chọn một API công khai không cần đăng ký hoặc có key miễn phí; đọc tài liệu endpoint.",
      "Chạy thử bằng `curl` trong terminal để xem response thô.",
      "Dùng `uv add httpx`, viết hàm `fetch(...)` có timeout, raise_for_status và type hints.",
      "Đưa key (nếu có) vào .env, đọc bằng biến môi trường; xác nhận .env bị git bỏ qua.",
      "In ra vài trường chọn lọc từ JSON, commit trên nhánh mới và mở PR.",
    ],
    out: "Script gọi API thật và in dữ liệu đã trích, không có bí mật nào trong lịch sử commit.",
  },
  "7": {
    goal: "Viết được truy vấn SELECT có lọc, sắp xếp và giới hạn trên một bảng.",
    learn: [
      {
        t: "Mô hình quan hệ",
        b: "Dữ liệu nằm trong các bảng gồm hàng (bản ghi) và cột (thuộc tính). Mỗi bảng có khóa chính định danh duy nhất từng hàng. SQLite là lựa chọn nhẹ nhất để học vì chỉ là một file.",
      },
      {
        t: "SELECT, WHERE, ORDER BY, LIMIT",
        b: "`SELECT ten, gia FROM sanpham WHERE gia > 100 AND loai = 'sach' ORDER BY gia DESC LIMIT 5;` Thứ tự viết: SELECT, FROM, WHERE, ORDER BY, LIMIT. Dùng `LIKE 'A%'`, `IN (...)`, `BETWEEN`, `IS NULL` để lọc linh hoạt.",
      },
      {
        t: "NULL và DISTINCT",
        b: "NULL nghĩa là không có giá trị nên `= NULL` luôn sai, phải viết `IS NULL`. `SELECT DISTINCT loai FROM sanpham` loại bỏ giá trị trùng.",
      },
    ],
    refs: ["k1-6"],
    steps: [
      "Làm các bài SQLBolt hoặc tương đương đến phần lọc và sắp xếp.",
      "Cài SQLite (hoặc dùng module sqlite3 của Python) và tạo file test.db.",
      "Tạo bảng mẫu với `CREATE TABLE` và nạp 10-20 dòng bằng `INSERT`.",
      "Viết 8 truy vấn dùng WHERE, LIKE, IN, ORDER BY, LIMIT, DISTINCT.",
      "Lưu các truy vấn vào file queries.sql trong repo.",
    ],
    out: "File queries.sql có 8 truy vấn chạy đúng trên dữ liệu mẫu, đã commit.",
  },
  "8": {
    goal: "Kết hợp nhiều bảng bằng JOIN và tổng hợp dữ liệu bằng GROUP BY.",
    learn: [
      {
        t: "Các loại JOIN",
        b: "INNER JOIN chỉ giữ hàng khớp ở cả hai bảng. LEFT JOIN giữ mọi hàng bảng trái, cột bên phải là NULL nếu không khớp, hữu ích để tìm khách chưa có đơn hàng: `... LEFT JOIN donhang d ON d.kh_id = k.id WHERE d.id IS NULL`.",
      },
      {
        t: "GROUP BY và hàm tổng hợp",
        b: "`SELECT loai, COUNT(*), AVG(gia) FROM sanpham GROUP BY loai;` gom hàng theo nhóm rồi tính COUNT, SUM, AVG, MIN, MAX. Mọi cột trong SELECT không nằm trong hàm tổng hợp phải có trong GROUP BY.",
      },
      {
        t: "WHERE so với HAVING",
        b: "WHERE lọc hàng trước khi gom nhóm, HAVING lọc nhóm sau khi tổng hợp: `GROUP BY loai HAVING COUNT(*) > 3`. Nhầm hai cái này là lỗi người mới hay gặp.",
      },
    ],
    refs: ["k1-6"],
    steps: [
      "Làm bài SQLBolt hoặc tương đương về JOIN và aggregate.",
      "Tạo thêm bảng khách hàng và đơn hàng có khóa ngoại tới nhau.",
      "Viết truy vấn INNER JOIN và LEFT JOIN, so sánh số dòng kết quả.",
      "Viết truy vấn tổng doanh thu theo khách có HAVING lọc nhóm.",
      "Tự giải thích bằng lời tại sao kết quả mỗi truy vấn như vậy.",
    ],
    out: "Bộ truy vấn JOIN và GROUP BY (ít nhất 6 câu) chạy đúng, đã commit.",
  },
  "9": {
    goal: "Dùng CTE, subquery và window function để giải các bài phân tích nhiều bước.",
    learn: [
      {
        t: "CTE và subquery",
        b: "CTE đặt tên cho một truy vấn trung gian: `WITH tong AS (SELECT kh_id, SUM(tien) AS t FROM donhang GROUP BY kh_id) SELECT * FROM tong WHERE t > 1000;`. Dễ đọc hơn subquery lồng nhau, có thể nối nhiều CTE bằng dấu phẩy.",
      },
      {
        t: "Window function",
        b: "Tính trên một cửa sổ hàng mà không gom mất dòng: `ROW_NUMBER() OVER (PARTITION BY kh_id ORDER BY ngay DESC)` đánh số đơn mới nhất của từng khách. Lọc `= 1` để lấy đơn gần nhất mỗi khách.",
      },
      {
        t: "LAG và tổng lũy kế",
        b: "`LAG(tien) OVER (ORDER BY ngay)` lấy giá trị dòng trước để tính chênh lệch. `SUM(tien) OVER (ORDER BY ngay)` cho tổng lũy kế theo thời gian. Window function dùng được trong SQLite và Postgres.",
      },
    ],
    refs: ["k1-6"],
    steps: [
      "Viết lại một truy vấn lồng nhau của tuần 8 thành CTE.",
      "Dùng ROW_NUMBER lấy đơn hàng mới nhất của mỗi khách.",
      "Dùng LAG tính chênh lệch doanh thu giữa các ngày liên tiếp.",
      "Dùng SUM OVER tính doanh thu lũy kế.",
      "Tự ra 3 đề bài cho mình và giải mà không tra cú pháp.",
    ],
    out: "File queries gồm ít nhất 5 truy vấn dùng CTE và window function, kết quả đúng.",
  },
  "10": {
    goal: "Thiết kế lược đồ bảng cho dự án 1 với khóa chính, khóa ngoại và index hợp lý.",
    learn: [
      {
        t: "Khóa chính và khóa ngoại",
        b: "Khóa chính định danh duy nhất mỗi hàng (ví dụ `id INTEGER PRIMARY KEY`). Khóa ngoại trỏ tới khóa chính bảng khác để giữ toàn vẹn: `FOREIGN KEY (kh_id) REFERENCES khach(id)`. SQLite cần bật `PRAGMA foreign_keys = ON;` mới kiểm tra.",
      },
      {
        t: "Kiểu dữ liệu và ràng buộc",
        b: "Dùng `NOT NULL`, `UNIQUE`, `DEFAULT` để dữ liệu sai bị chặn ngay ở DB. Lưu thời gian dạng chuẩn ISO. Tách dữ liệu lặp ra bảng riêng thay vì chép nhiều lần (chuẩn hóa).",
      },
      {
        t: "Index và EXPLAIN",
        b: "Index như mục lục, làm WHERE và JOIN theo cột đó nhanh hơn nhưng làm ghi chậm hơn và tốn chỗ. `CREATE INDEX idx_ngay ON donhang(ngay);`. Dùng `EXPLAIN QUERY PLAN` (SQLite) hoặc `EXPLAIN` (Postgres) để xem có dùng index không.",
      },
    ],
    refs: ["k1-6", "k1-4"],
    steps: [
      "Chọn API cho dự án 1 và liệt kê các trường dữ liệu bạn muốn lưu.",
      "Phác sơ đồ bảng trên giấy: bảng nào, khóa chính và khóa ngoại nào.",
      "Viết file schema.sql với CREATE TABLE có ràng buộc và index cần thiết.",
      "Tạo DB từ schema.sql và nạp thử vài dòng bằng INSERT.",
      "Chạy EXPLAIN cho một truy vấn có WHERE, so sánh khi có và không có index.",
    ],
    out: "File schema.sql chạy được tạo ra DB hoàn chỉnh, đã nằm trong repo.",
  },
  "11": {
    goal: "Xây CLI lấy dữ liệu từ API và ghi vào DB, có tách hàm, xử lý lỗi và retry.",
    learn: [
      {
        t: "Cấu trúc CLI",
        b: "Dùng `argparse` (thư viện chuẩn) để nhận tham số như `--limit 50`. Tách code thành các hàm nhỏ: `fetch()`, `parse()`, `save()`, và `main()` điều phối. Mỗi hàm làm một việc nên dễ test.",
      },
      {
        t: "Retry có backoff",
        b: "Lỗi mạng và 429/5xx thường tạm thời. Thử lại vài lần, đợi lâu dần: `time.sleep(2 ** lan_thu)`. Giới hạn số lần thử, và không retry lỗi 4xx do client sai (trừ 429).",
      },
      {
        t: "Ghi DB an toàn",
        b: "Dùng câu lệnh tham số hóa `cur.execute('INSERT ... VALUES (?, ?)', (a, b))` để tránh SQL injection. Gói nhiều lệnh trong một transaction và `commit()` một lần; dùng `INSERT OR IGNORE` hoặc khóa chính để chạy lại không bị trùng.",
      },
    ],
    refs: ["k1-0", "k1-5", "k1-6"],
    steps: [
      "Tạo nhánh `feat/cli`, dựng khung `main()` với argparse.",
      "Viết `fetch()` có timeout và retry backoff, viết `parse()` chọn trường cần lưu.",
      "Viết `save()` ghi vào DB theo schema tuần 10 trong một transaction.",
      "Chạy CLI hai lần liên tiếp và xác nhận không sinh dữ liệu trùng.",
      "Mở PR, tự đọc diff trước khi merge.",
    ],
    out: "Lệnh `uv run` của CLI lấy dữ liệu từ API và nạp vào DB, chạy lại vẫn đúng.",
  },
  "12": {
    goal: "Hoàn thiện dự án 1 với test, README, tag v0.1 và rút kinh nghiệm từ review code.",
    learn: [
      {
        t: "Test với mock",
        b: "Test không nên gọi API thật vì chậm và không ổn định. Dùng `unittest.mock.patch` hoặc fixture của pytest để giả lập response. DB test dùng SQLite in-memory `':memory:'` hoặc file tạm `tmp_path`.",
      },
      {
        t: "README tốt",
        b: "README cần: dự án làm gì, cách cài (`uv sync`), cách chạy, cách chạy test, ví dụ output. Tiêu chí kiểm tra: người lạ chạy được trên máy sạch chỉ bằng lệnh trong README.",
      },
      {
        t: "Tag và review",
        b: "`git tag v0.1 && git push --tags` đánh dấu phiên bản. Nhờ Claude review code, xin góp ý về cấu trúc, lỗi tiềm ẩn và chỗ thiếu test; ghi lại 3 điều rút ra để tránh lặp lỗi.",
      },
    ],
    refs: ["k1-2", "k1-3", "k1-1"],
    steps: [
      "Viết test cho `parse()` và `save()`, mock `fetch()`; chạy `uv run pytest`.",
      "Viết README đầy đủ; thử clone repo vào thư mục mới và làm theo đúng README.",
      "Nhờ Claude review code, sửa các điểm hợp lý qua một PR riêng.",
      "Ghi 3 điều rút ra vào file NOTES.md hoặc phần cuối README.",
      "Tạo tag v0.1 và đối chiếu với 3 tiêu chí hoàn thành Phase 1.",
    ],
    out: "Repo có tag v0.1, test pass, README chạy được từ đầu và ít nhất 5 PR đã merge.",
  },
  "13": {
    goal: "Đọc được một file CSV/Parquet thật bằng pandas, làm sạch và đổi kiểu dữ liệu để dùng cho phân tích.",
    learn: [
      {
        t: "DataFrame và kiểu dữ liệu",
        b: "DataFrame là bảng có hàng, cột và mỗi cột có một kiểu (dtype). Dùng `df.info()` và `df.dtypes` để xem. Cột ngày giờ nên đổi bằng `pd.to_datetime(df['pickup'])`, nếu để kiểu chuỗi thì không tính toán theo thời gian được.",
      },
      {
        t: "Giá trị thiếu",
        b: "Dùng `df.isna().sum()` để đếm ô trống theo cột. Có hai hướng: bỏ hàng bằng `dropna()` hoặc điền bằng `fillna(0)`. Chọn theo ý nghĩa dữ liệu: thiếu số hành khách khác với thiếu số tiền.",
      },
      {
        t: "CSV so với Parquet và vector hóa",
        b: "Parquet lưu theo cột, có nén và giữ kiểu dữ liệu nên đọc nhanh, nhẹ hơn CSV (`pd.read_parquet`, cần pyarrow). Khi tính toán, viết `df['a'] * df['b']` thay vì vòng lặp for vì thao tác vector hóa chạy nhanh hơn nhiều.",
      },
    ],
    refs: ["k2-0"],
    steps: [
      "Tạo thư mục dự án bằng uv (`uv init`), thêm `uv add pandas pyarrow`.",
      "Tải một mẫu dữ liệu thật (ví dụ một tháng NYC Taxi dạng Parquet) vào thư mục data/.",
      "Đọc file, chạy `df.head()`, `df.info()`, `df.describe()` và ghi lại 3 điều lạ.",
      "Lọc các dòng sai (quãng đường <= 0, tiền âm), xử lý giá trị thiếu và đổi kiểu cột ngày giờ.",
      "Ghi kết quả đã làm sạch ra Parquet và so sánh dung lượng với CSV.",
    ],
    out: "Một script `clean.py` trong Git đọc dữ liệu thô và xuất file Parquet đã làm sạch, kèm ghi chú số dòng trước và sau khi lọc.",
  },
  "14": {
    goal: "Tổng hợp và ghép bảng bằng pandas, và viết được cùng một phép tính bằng cả SQL lẫn pandas để đối chiếu kết quả.",
    learn: [
      {
        t: "groupby và aggregate",
        b: "`df.groupby('zone')['fare'].agg(['count','mean','sum'])` tương đương `SELECT zone, COUNT(*), AVG(fare), SUM(fare) ... GROUP BY zone`. Nhớ `reset_index()` nếu muốn đưa khóa nhóm về lại thành cột.",
      },
      {
        t: "merge giống JOIN",
        b: "`df.merge(zones, left_on='zone_id', right_on='id', how='left')` tương ứng LEFT JOIN. Kiểm tra số dòng trước và sau merge: nếu tăng bất thường nghĩa là khóa bị trùng bên bảng kia.",
      },
      {
        t: "pivot",
        b: "`df.pivot_table(index='zone', columns='month', values='fare', aggfunc='sum')` biến dữ liệu dài thành bảng chéo, dễ nhìn và dễ vẽ biểu đồ.",
      },
    ],
    refs: [],
    steps: [
      "Nạp dữ liệu đã làm sạch từ tuần 13 vào một file SQLite (`df.to_sql`) để có cả hai cách truy vấn.",
      "Viết 3 câu hỏi (doanh thu theo vùng, số chuyến theo giờ, giá trung bình theo tháng).",
      "Trả lời từng câu bằng SQL (GROUP BY, JOIN) rồi bằng pandas (groupby, merge).",
      "So sánh kết quả hai cách có khớp từng số không, ghi lại chỗ lệch nếu có.",
      "Tạo một pivot_table theo vùng và tháng, rồi ghi nhận cách nào bạn thấy dễ đọc hơn.",
    ],
    out: "Notebook hoặc script chứa 3 cặp truy vấn SQL và pandas cho ra kết quả khớp nhau, đã commit vào Git.",
  },
  "15": {
    goal: "Thiết kế được star schema cho bộ dữ liệu của mình và giải thích grain của bảng fact.",
    learn: [
      {
        t: "OLTP so với OLAP và chuẩn hóa",
        b: "OLTP phục vụ ghi từng giao dịch, dữ liệu chuẩn hóa thành nhiều bảng nhỏ để tránh lặp. OLAP phục vụ phân tích, đọc nhiều dòng cùng lúc nên chấp nhận phi chuẩn hóa một phần để truy vấn nhanh và đơn giản.",
      },
      {
        t: "Fact, dimension và grain",
        b: "Fact lưu sự kiện đo được (mỗi chuyến taxi: số tiền, quãng đường). Dimension lưu ngữ cảnh (vùng, thời gian, loại thanh toán). Grain là câu trả lời cho 'một dòng fact đại diện cho gì', ví dụ 'một chuyến xe'. Phải chốt grain trước khi chọn cột.",
      },
      {
        t: "Surrogate key và SCD",
        b: "Surrogate key là khóa số nhân tạo cho dimension, độc lập với khóa nguồn. Slowly changing dimension (SCD loại 2) giữ lịch sử thay đổi bằng cách thêm dòng mới kèm ngày hiệu lực khi thuộc tính đổi.",
      },
    ],
    refs: ["k2-1"],
    steps: [
      "Liệt kê các cột của bộ dữ liệu và phân loại: đo lường (số) hay ngữ cảnh (mô tả).",
      "Viết ra một câu xác định grain của bảng fact.",
      "Chọn 3-4 dimension (thời gian, vùng đón, vùng trả, loại thanh toán) và khóa của chúng.",
      "Vẽ star schema trên giấy hoặc bằng Mermaid/dbdiagram rồi chụp hoặc lưu vào repo.",
      "Viết 2 câu hỏi phân tích mà schema này trả lời được bằng một JOIN đơn giản.",
    ],
    out: "Một sơ đồ star schema (ảnh hoặc file Mermaid) trong thư mục docs/ cùng đoạn mô tả ngắn về grain.",
  },
  "16": {
    goal: "Chạy Postgres trong Docker và viết script Python nạp dữ liệu vào đó.",
    learn: [
      {
        t: "Docker image và container",
        b: "Image là bản đóng gói sẵn, container là một lần chạy của image. Lệnh ví dụ: `docker run -d --name pg -e POSTGRES_PASSWORD=pass -p 5432:5432 -v pgdata:/var/lib/postgresql/data postgres:16`. Tham số -v giữ dữ liệu khi container bị xóa.",
      },
      {
        t: "Docker Compose",
        b: "File `docker-compose.yml` khai báo dịch vụ, cổng, biến môi trường và volume để khởi động bằng một lệnh `docker compose up -d`. Dễ chia sẻ và lặp lại hơn gõ lệnh dài.",
      },
      {
        t: "Nạp dữ liệu bằng Python",
        b: "Dùng SQLAlchemy: `engine = create_engine('postgresql://user:pass@localhost:5432/db')` rồi `df.to_sql('trips', engine, if_exists='append', chunksize=10000)`. Chia nhỏ theo chunk để không tràn RAM. Chạy hai lần với append sẽ bị trùng, nên cần nghĩ cách tránh.",
      },
    ],
    refs: ["k2-2"],
    steps: [
      "Viết docker-compose.yml cho Postgres (kèm volume) và chạy `docker compose up -d`.",
      "Kết nối thử bằng `psql` hoặc một công cụ GUI và tạo database cho dự án.",
      "Thêm `uv add sqlalchemy psycopg2-binary`, viết `ingest.py` đọc Parquet theo chunk rồi ghi vào bảng.",
      "Chạy script, kiểm tra `SELECT COUNT(*)` khớp với số dòng trong file.",
      "Chạy lại lần hai, quan sát dữ liệu bị nhân đôi và ghi lại ý tưởng sửa (xóa trước, hoặc khóa duy nhất).",
    ],
    out: "Postgres chạy bằng Docker Compose và script ingest.py nạp được dữ liệu, kèm ghi chú về vấn đề dữ liệu trùng khi chạy lại.",
  },
  "17": {
    goal: "Lập lịch được script nạp dữ liệu với retry và hiểu cách backfill an toàn.",
    learn: [
      {
        t: "DAG và task",
        b: "Workflow là các bước có thứ tự phụ thuộc, không có vòng lặp (DAG): tải file, nạp vào Postgres, kiểm tra. Mỗi bước là một task độc lập để khi lỗi chỉ cần chạy lại bước đó.",
      },
      {
        t: "Retry và chạy lại an toàn (idempotent)",
        b: "Retry chỉ an toàn khi chạy lại cho cùng kết quả. Cách làm: nạp theo ngày và xóa dữ liệu của ngày đó trước khi ghi (`DELETE ... WHERE date = ...`), hoặc dùng upsert `INSERT ... ON CONFLICT DO UPDATE`.",
      },
      {
        t: "Lịch và backfill",
        b: "Lịch thường dùng cron, ví dụ `0 2 * * *` là 2 giờ sáng mỗi ngày. Backfill là chạy lại cho các ngày hoặc tháng quá khứ; script cần nhận tham số ngày thay vì dùng 'hôm nay'.",
      },
    ],
    refs: ["k2-5"],
    steps: [
      "Sửa ingest.py để nhận tham số tháng/ngày (argparse) và xóa dữ liệu của kỳ đó trước khi nạp.",
      "Chạy script hai lần cho cùng một kỳ và kiểm tra số dòng không đổi.",
      "Chọn công cụ điều phối (Kestra, Airflow hoặc Prefect theo Zoomcamp) hoặc dùng cron nếu muốn đơn giản.",
      "Định nghĩa flow gồm tải, nạp, kiểm tra, đặt retry 2-3 lần và một lịch chạy.",
      "Thử backfill 2-3 tháng quá khứ và xem log từng lần chạy.",
    ],
    out: "Một workflow có lịch chạy và retry, backfill được nhiều kỳ mà số dòng cuối cùng không bị trùng.",
  },
  "18": {
    goal: "Hiểu cách kho dữ liệu cột hoạt động và tạo được bảng có partition và clustering (BigQuery, Postgres hoặc DuckDB).",
    learn: [
      {
        t: "OLTP so với OLAP, lưu trữ theo cột",
        b: "Kho dữ liệu lưu theo cột nên truy vấn chỉ đọc các cột cần dùng, rất hợp với tổng hợp. Vì vậy `SELECT *` trên bảng lớn tốn kém hơn nhiều so với chọn đúng cột.",
      },
      {
        t: "Partition và clustering",
        b: "Partition chia bảng thành các phần theo một cột, thường là ngày: `PARTITION BY DATE(pickup_time)`. Truy vấn có lọc ngày chỉ quét phần liên quan. Clustering sắp xếp dữ liệu trong từng phần theo cột như vùng để lọc nhanh hơn nữa.",
      },
      {
        t: "Data lake so với warehouse và chi phí",
        b: "Data lake chứa file thô (Parquet) rẻ nhưng ít ràng buộc; warehouse có cấu trúc và truy vấn nhanh. BigQuery tính phí theo lượng dữ liệu quét, nên hãy xem ước lượng byte trước khi chạy truy vấn lớn.",
      },
    ],
    refs: ["k2-3"],
    steps: [
      "Chọn nền tảng: BigQuery nếu có GCP, ngược lại dùng Postgres hoặc DuckDB (`uv add duckdb`).",
      "Nạp dữ liệu vào bảng thường, rồi tạo bản có partition theo ngày (Postgres: `PARTITION BY RANGE`).",
      "Với BigQuery, xem số byte ước tính trước khi chạy; với Postgres, dùng `EXPLAIN` so sánh hai bảng.",
      "Chạy cùng một truy vấn lọc theo ngày trên hai bảng và ghi lại khác biệt về lượng dữ liệu quét hoặc thời gian.",
      "Viết 5 dòng tóm tắt: khi nào nên partition theo cột nào.",
    ],
    out: "Hai bảng (thường và có partition) cùng bản so sánh bằng số liệu giữa hai truy vấn, ghi trong file notes.",
  },
  "19": {
    goal: "Cài dbt, kết nối với kho dữ liệu và viết các model staging dùng ref và source chạy được bằng dbt run.",
    learn: [
      {
        t: "Model, source và ref",
        b: "Model là một file `.sql` chứa câu SELECT; dbt biến nó thành view hoặc table. `source('raw','trips')` trỏ tới bảng thô, `ref('stg_trips')` trỏ tới model khác, nhờ đó dbt tự dựng DAG và biết thứ tự chạy.",
      },
      {
        t: "Materialization",
        b: "View chạy lại truy vấn mỗi lần đọc, table lưu kết quả vật lý, incremental chỉ xử lý dòng mới. Thiết lập trong `dbt_project.yml` hoặc `{{ config(materialized='table') }}`. Dùng incremental khi bảng nguồn rất lớn và chỉ thêm dòng mới.",
      },
      {
        t: "Phân lớp staging và marts",
        b: "Staging làm sạch nhẹ từng bảng nguồn (đổi tên cột, ép kiểu). Marts chứa fact và dimension cho phân tích. Tách lớp giúp logic dễ đọc và tái sử dụng.",
      },
    ],
    refs: ["k2-4"],
    steps: [
      "Cài dbt theo adapter bạn dùng (ví dụ `uv add dbt-postgres`) và chạy `dbt init`.",
      "Cấu hình `profiles.yml` trỏ tới Postgres trong Docker rồi chạy `dbt debug` đến khi báo thành công.",
      "Khai báo source trong file YAML cho bảng thô đã nạp ở tuần 16.",
      "Viết `stg_trips.sql` (đổi tên cột, ép kiểu) và một model marts như `fct_trips.sql` dùng `ref`.",
      "Chạy `dbt run`, kiểm tra các bảng hoặc view đã xuất hiện trong database.",
    ],
    out: "Một dự án dbt chạy được `dbt run` thành công với ít nhất một model staging và một model marts, đã commit.",
  },
  "20": {
    goal: "Thêm test chất lượng dữ liệu, tài liệu tự sinh và kiểm tra độ mới cho dự án dbt.",
    learn: [
      {
        t: "Test trong dbt",
        b: "Test generic khai báo trong YAML: `unique`, `not_null`, `accepted_values`, `relationships`. Ví dụ cột `trip_id` với `tests: [unique, not_null]`. Chạy bằng `dbt test`; dòng nào vi phạm sẽ làm test thất bại.",
      },
      {
        t: "Tài liệu tự sinh",
        b: "Thêm `description` cho model và cột trong YAML, rồi chạy `dbt docs generate` và `dbt docs serve` để xem trang tài liệu cùng sơ đồ DAG phụ thuộc.",
      },
      {
        t: "Source freshness và data contract",
        b: "Khai báo `loaded_at_field` và `freshness` cho source, chạy `dbt source freshness` để biết dữ liệu đã cũ chưa. Data contract là thỏa thuận về tên cột, kiểu và ràng buộc mà nguồn cam kết giữ; test chính là cách kiểm tra cam kết đó.",
      },
    ],
    refs: ["k2-6"],
    steps: [
      "Thêm test unique và not_null cho khóa của các model, thêm `relationships` giữa fact và dimension.",
      "Thêm `accepted_values` hoặc một test tùy chỉnh (ví dụ quãng đường phải lớn hơn 0).",
      "Chạy `dbt test`, cố ý làm sai một giá trị để thấy test thất bại rồi sửa lại.",
      "Viết description cho model và cột chính, chạy `dbt docs generate` và mở docs để xem DAG.",
      "Khai báo freshness cho source và chạy `dbt source freshness`.",
    ],
    out: "Ít nhất 5 test dbt chạy qua, trang docs sinh ra được, và một commit ghi rõ lần test thất bại đã bắt được lỗi gì.",
  },
  "21": {
    goal: "Dựng dashboard đọc từ bảng marts và chọn đúng loại biểu đồ cho từng câu hỏi.",
    learn: [
      {
        t: "Chọn biểu đồ",
        b: "Dùng đường cho xu hướng theo thời gian, cột cho so sánh giữa các nhóm (doanh thu theo tháng), bảng khi cần số chính xác. Trục phải có nhãn và đơn vị, trục cột nên bắt đầu từ 0.",
      },
      {
        t: "Streamlit cơ bản",
        b: "Streamlit biến script Python thành web app: `import streamlit as st`, `st.title('...')`, `st.line_chart(df)`, `st.selectbox(...)` để lọc. Chạy bằng `uv run streamlit run app.py`.",
      },
      {
        t: "Đọc dữ liệu hiệu quả",
        b: "Dashboard chỉ nên đọc bảng marts đã tổng hợp, không đọc bảng thô lớn. Dùng `@st.cache_data` để lưu kết quả truy vấn, tránh gọi lại database mỗi lần người dùng bấm.",
      },
    ],
    refs: ["k2-7"],
    steps: [
      "Cài `uv add streamlit sqlalchemy psycopg2-binary` và tạo `app.py` kết nối tới Postgres.",
      "Viết hàm truy vấn đọc từ model marts, bọc bằng `st.cache_data`.",
      "Thêm 3 biểu đồ: xu hướng theo ngày, so sánh theo vùng, và một bảng top 10.",
      "Thêm một bộ lọc (khoảng ngày hoặc vùng) bằng widget của Streamlit.",
      "Kiểm tra nhãn trục, đơn vị, tiêu đề; chụp ảnh màn hình cho README.",
    ],
    out: "Dashboard Streamlit chạy cục bộ với 3 biểu đồ và 1 bộ lọc, đọc từ bảng đã biến đổi bằng dbt.",
  },
  "22": {
    goal: "Nối toàn bộ thành pipeline chạy bằng một lệnh và viết README giải thích luồng dữ liệu cùng lý do thiết kế.",
    learn: [
      {
        t: "Chạy một lệnh",
        b: "Gom các bước vào một điểm vào như `Makefile` (`make run`) hoặc script: `docker compose up -d`, ingest, `dbt run`, `dbt test`. Pipeline tốt phải chạy lại nhiều lần mà không sinh dữ liệu trùng.",
      },
      {
        t: "ELT so với ETL",
        b: "ETL biến đổi trước khi nạp; ELT nạp dữ liệu thô vào kho rồi biến đổi bằng SQL ngay trong kho (dbt). ELT hợp dự án này vì kho xử lý SQL mạnh, giữ được dữ liệu thô để chạy lại và dễ kiểm toán.",
      },
      {
        t: "Đối chiếu và README",
        b: "Đối chiếu số dòng và tổng tiền giữa nguồn và đích để phát hiện sai lệch. README nên có sơ đồ luồng dữ liệu, cách chạy, và lý do cho từng lựa chọn (vì sao Postgres, vì sao ELT, vì sao chọn grain đó).",
      },
    ],
    refs: [],
    steps: [
      "Viết Makefile hoặc script chạy lần lượt: khởi động database, nạp dữ liệu, dbt run, dbt test.",
      "Chạy toàn bộ hai lần liên tiếp và kiểm tra số dòng cùng tổng tiền không đổi.",
      "Viết truy vấn đối chiếu số dòng giữa file nguồn và bảng fact.",
      "Vẽ sơ đồ luồng dữ liệu (Mermaid) và đưa vào README.",
      "Viết phần 'Lý do thiết kế' (ELT, grain, partition, test) rồi tự rà theo 3 tiêu chí hoàn thành của giai đoạn.",
    ],
    out: "Repo dự án 2 có README đầy đủ, một lệnh chạy được từ dữ liệu thô tới dashboard và chạy lại không tạo dữ liệu trùng.",
  },
  "23": {
    goal: "Gọi được Claude API từ Python, chạy hội thoại nhiều lượt và streaming, đồng thời ước lượng được chi phí token của một lượt hỏi.",
    learn: [
      {
        t: "Token, context window và chi phí",
        b: "Model đọc và viết theo token (khoảng 3-4 ký tự tiếng Anh, tiếng Việt thường tốn nhiều token hơn). Chi phí tính theo token đầu vào và đầu ra, còn context window là giới hạn tổng số token model nhìn thấy trong một lần gọi. Prompt càng dài thì càng tốn tiền và chậm.",
      },
      {
        t: "Cấu trúc một lần gọi API",
        b: "Lệnh cơ bản là `client.messages.create(model=..., max_tokens=..., system=..., messages=[{'role':'user','content':'...'}])`. System prompt đặt vai trò và quy tắc, user prompt là yêu cầu cụ thể. Khóa API đặt trong biến môi trường `ANTHROPIC_API_KEY`, không bao giờ commit vào Git.",
      },
      {
        t: "Hội thoại nhiều lượt và temperature",
        b: "API không nhớ gì giữa các lần gọi: bạn phải gửi lại toàn bộ lịch sử `messages` xen kẽ user/assistant. Temperature cao làm đầu ra đa dạng hơn, nên cùng một prompt có thể ra kết quả khác nhau giữa hai lần chạy; với tác vụ cần ổn định hãy đặt thấp.",
      },
    ],
    refs: ["k3-0"],
    steps: [
      "Tạo thư mục dự án bằng `uv init`, chạy `uv add anthropic`, đặt khóa API vào biến môi trường và thêm .env vào .gitignore.",
      "Viết script gọi `messages.create` với một câu hỏi, in nội dung trả lời và số token vào/ra lấy từ phần usage của phản hồi.",
      "Thêm system prompt và đổi temperature, chạy cùng một prompt 3 lần để quan sát độ khác biệt.",
      "Viết vòng lặp chat trong terminal giữ lịch sử messages để hỏi nối tiếp nhiều lượt.",
      "Đổi sang streaming bằng `client.messages.stream(...)` và in từng đoạn text ngay khi nhận.",
      "Tính chi phí ước lượng của một lượt hỏi và nhân lên cho 1000 lượt mỗi tháng.",
    ],
    out: "Một script chat terminal có streaming, nhiều lượt, in số token mỗi lượt, đã commit lên Git (không chứa khóa API).",
  },
  "24": {
    goal: "Viết được prompt rõ ràng, có cấu trúc, và biết cách khiến model trả đầu ra đúng định dạng hoặc nói không biết khi thiếu thông tin.",
    learn: [
      {
        t: "Hướng dẫn rõ và cụ thể",
        b: "Model không đọc được ý nghĩ của bạn. Thay vì 'tóm tắt đi', hãy nêu đối tượng đọc, độ dài, giọng văn và việc cần tránh. Coi prompt như giao việc cho một đồng nghiệp mới giỏi nhưng chưa biết bối cảnh.",
      },
      {
        t: "Thẻ XML và few-shot",
        b: "Bọc dữ liệu đầu vào trong thẻ như `<document>...</document>` để model phân biệt hướng dẫn với nội dung. Thêm 2-3 ví dụ mẫu (few-shot) gồm đầu vào và đầu ra mong muốn là cách mạnh nhất để cố định định dạng.",
      },
      {
        t: "Cho phép nói không biết",
        b: "Hallucination giảm khi prompt ghi rõ: 'Chỉ dùng thông tin trong <document>; nếu không có, trả lời Tôi không biết'. Bạn cũng có thể yêu cầu model trích dẫn đoạn gốc trước khi trả lời để bám sát tài liệu.",
      },
    ],
    refs: ["k3-1"],
    steps: [
      "Chọn một tác vụ thật (ví dụ phân loại email hoặc tóm tắt bài báo) và viết prompt phiên bản 1 mơ hồ.",
      "Chạy phiên bản 1 trên 5 đầu vào khác nhau, ghi lại những chỗ đầu ra sai hoặc không nhất quán vào một file ghi chú.",
      "Viết lại thành phiên bản 2: vai trò rõ ràng, đầu vào bọc trong thẻ XML, yêu cầu định dạng đầu ra cụ thể.",
      "Thêm 3 ví dụ few-shot và một dòng hướng dẫn xử lý trường hợp không đủ thông tin.",
      "Chạy lại trên cùng 5 đầu vào, so sánh hai phiên bản trong một bảng nhỏ.",
    ],
    out: "Một thư mục prompts/ có phiên bản 1 và 2 cùng bảng so sánh kết quả trên 5 đầu vào, đã commit.",
  },
  "25": {
    goal: "Cho model gọi được hàm Python của bạn qua tool use và xử lý trọn vòng lặp gọi tool tới khi có câu trả lời cuối.",
    learn: [
      {
        t: "Tool schema",
        b: "Mỗi tool gồm tên, mô tả và `input_schema` theo JSON schema (kiểu, trường bắt buộc). Mô tả càng rõ thì model chọn tool càng đúng. Model không tự chạy hàm: nó chỉ trả về yêu cầu 'hãy gọi tool X với tham số Y'.",
      },
      {
        t: "Vòng lặp gọi tool",
        b: "Gọi API với tham số `tools=[...]`. Nếu phản hồi có `stop_reason == 'tool_use'`, bạn lấy khối tool_use, chạy hàm thật, rồi gửi lại một message user chứa khối `tool_result` có cùng `tool_use_id`. Lặp lại tới khi model trả text cuối.",
      },
      {
        t: "Giới hạn quyền và xử lý lỗi",
        b: "Chỉ mở cho model những tool tối thiểu và chỉ đọc nếu được. Nếu hàm lỗi, trả thông báo lỗi trong tool_result để model tự điều chỉnh, và đặt giới hạn số vòng lặp để tránh lặp vô hạn.",
      },
    ],
    refs: ["k3-2", "k3-7"],
    steps: [
      "Viết hai hàm Python đơn giản: `get_weather(city)` giả lập và `search_notes(keyword)` tìm trong một file văn bản.",
      "Khai báo schema cho hai tool và truyền vào `tools` khi gọi API.",
      "Viết vòng lặp: kiểm tra stop_reason, chạy hàm tương ứng, gửi tool_result, gọi lại cho tới khi hết tool_use.",
      "Giới hạn tối đa 5 vòng và xử lý trường hợp tên tool không tồn tại.",
      "Thử 4 câu hỏi, trong đó có một câu không cần tool và một câu cần cả hai tool.",
    ],
    out: "Script agent nhỏ trả lời đúng cả 4 câu hỏi thử, log in ra từng lần gọi tool, đã commit.",
  },
  "26": {
    goal: "Buộc model trả JSON đúng schema, kiểm tra bằng Pydantic và có luồng retry khi đầu ra sai. (Khóa Real-world prompting là tùy chọn.)",
    learn: [
      {
        t: "Schema bằng Pydantic",
        b: "Định nghĩa `class Invoice(BaseModel): ten: str; tong: float` rồi dùng `Invoice.model_validate_json(text)` để kiểm tra. Pydantic báo rõ trường nào thiếu hoặc sai kiểu, và `Invoice.model_json_schema()` cho bạn JSON schema để đưa vào prompt hoặc tool.",
      },
      {
        t: "Các cách ép định dạng",
        b: "Cách đáng tin nhất là dùng tool use với schema và bắt model gọi tool đó, khi đó tham số tool chính là JSON. Cách khác là prompt kèm ví dụ và điền sẵn ký tự mở đầu `{` cho phần trả lời. Dù cách nào cũng phải kiểm tra lại đầu ra.",
      },
      {
        t: "Retry có phản hồi",
        b: "Khi validate lỗi, gửi lại cho model nội dung lỗi của Pydantic kèm đầu ra sai và yêu cầu sửa, tối đa 2-3 lần. Ghi log mọi lần lỗi để biết tỷ lệ sai thực tế; nếu vẫn sai thì trả lỗi rõ ràng thay vì dữ liệu rác.",
      },
    ],
    refs: ["k3-2", "k3-1"],
    steps: [
      "Chọn tác vụ trích xuất (ví dụ lấy tên, ngày, số tiền từ văn bản hóa đơn) và viết model Pydantic tương ứng.",
      "Cài `uv add pydantic`, gọi API với tool có schema lấy từ `model_json_schema()` và validate kết quả.",
      "Viết hàm retry: nếu `ValidationError`, gửi lỗi lại cho model và thử lại tối đa 3 lần.",
      "Chuẩn bị 10 văn bản đầu vào, trong đó vài cái cố tình thiếu thông tin hoặc mơ hồ.",
      "Đo tỷ lệ thành công ngay lần đầu và sau retry, ghi vào README.",
    ],
    out: "Một module trích xuất có test chạy trên 10 văn bản, kèm số liệu tỷ lệ thành công lần đầu và sau retry.",
  },
  "27": {
    goal: "Hiểu chuỗi RAG đầu-cuối và dựng được bản Q&A đơn giản trên một bộ FAQ.",
    learn: [
      {
        t: "RAG là gì và vì sao cần",
        b: "Model không biết dữ liệu riêng của bạn và có thể bịa. RAG (Retrieval-Augmented Generation) tìm các đoạn liên quan trong tài liệu rồi đưa vào prompt để model trả lời dựa trên đó. Nhờ vậy cập nhật kiến thức chỉ cần đổi tài liệu, không cần huấn luyện lại.",
      },
      {
        t: "Chuỗi các bước",
        b: "Ingest (đọc tài liệu), chunk (cắt đoạn), embed (biến thành vector), lưu, truy xuất top-k theo câu hỏi, rồi sinh câu trả lời kèm trích dẫn. Chất lượng cuối cùng bị chặn bởi bước yếu nhất, nên khi sai phải biết lỗi ở truy xuất hay ở sinh.",
      },
      {
        t: "Bản đơn giản trước",
        b: "Với FAQ nhỏ, mỗi cặp câu hỏi-đáp là một chunk tự nhiên. Có thể bắt đầu bằng tìm kiếm từ khóa (ví dụ `minsearch` trong khóa học) để thấy cả pipeline chạy, sau đó mới thay bằng vector.",
      },
    ],
    refs: ["k3-4"],
    steps: [
      "Tải bộ FAQ của khóa LLM Zoomcamp (hoặc tự chọn một FAQ có 50+ mục) và đọc vào danh sách dict trong Python.",
      "Viết hàm `search(query, k=5)` trả về các mục FAQ liên quan nhất bằng tìm kiếm từ khóa.",
      "Viết hàm `build_prompt(query, results)` đặt các mục tìm được trong thẻ XML và yêu cầu chỉ trả lời dựa trên đó.",
      "Nối lại thành hàm `rag(query)` gọi Claude và in câu trả lời.",
      "Thử 5 câu hỏi, gồm một câu ngoài phạm vi FAQ để xem hệ thống có từ chối không.",
    ],
    out: "Hàm `rag(query)` chạy được trên FAQ, kèm file ghi 5 câu hỏi thử và nhận xét câu nào đúng, câu nào sai.",
  },
  "28": {
    goal: "Giải thích và tự cài được embedding cùng cosine similarity, đồng thời chỉ ra khi nào vector thắng hoặc thua tìm kiếm từ khóa.",
    learn: [
      {
        t: "Embedding",
        b: "Embedding biến một đoạn văn thành vector số (vài trăm tới vài nghìn chiều) sao cho văn bản gần nghĩa nằm gần nhau. Mỗi nhà cung cấp có model embedding riêng, và vector từ hai model khác nhau không so sánh được với nhau.",
      },
      {
        t: "Cosine similarity",
        b: "Đo góc giữa hai vector: `dot(a,b) / (norm(a) * norm(b))`, giá trị càng gần 1 càng giống. Với NumPy chỉ vài dòng. Tìm kiếm chính xác phải so với mọi vector; khi dữ liệu lớn người ta dùng ANN (xấp xỉ) như HNSW để nhanh hơn.",
      },
      {
        t: "Vector so với từ khóa",
        b: "Vector bắt được đồng nghĩa ('xe hơi' và 'ô tô') nhưng có thể bỏ sót mã lỗi, tên riêng, số hiệu chính xác. Tìm từ khóa thì ngược lại. Biết điểm yếu của mỗi bên là nền tảng cho hybrid search ở tuần 30.",
      },
    ],
    refs: ["k3-3"],
    steps: [
      "Chọn một model embedding (API hoặc thư viện chạy local) và embed 20 câu ngắn gồm vài nhóm chủ đề.",
      "Cài hàm cosine similarity bằng NumPy và in ma trận độ giống giữa các câu.",
      "Viết hàm tìm top-3 câu gần nhất cho một câu truy vấn.",
      "Chạy cùng các truy vấn bằng tìm từ khóa và bằng vector, gồm cả truy vấn đồng nghĩa và truy vấn chứa mã chính xác.",
      "Ghi lại 3 trường hợp mỗi phương pháp thắng hoặc thua.",
    ],
    out: "Notebook hoặc script so sánh từ khóa với vector, kèm ghi chú 3 trường hợp thắng/thua cho mỗi bên.",
  },
  "29": {
    goal: "Nạp tài liệu thật vào pgvector hoặc Qdrant với chunking và metadata, và cập nhật được khi tài liệu thay đổi.",
    learn: [
      {
        t: "Chiến lược chunking",
        b: "Chunk quá lớn làm loãng ý, quá nhỏ mất ngữ cảnh. Điểm xuất phát thường dùng là 300-800 token, cắt theo tiêu đề hoặc đoạn và chồng lấn (overlap) khoảng 10-20%. Hãy thử vài cỡ khác nhau rồi đo ở tuần 32 thay vì đoán.",
      },
      {
        t: "Metadata và lọc",
        b: "Mỗi chunk lưu kèm nguồn, tên file, số trang, ngày cập nhật, hash nội dung. Metadata cho phép trích dẫn nguồn và lọc (ví dụ chỉ tìm trong một tài liệu). Với pgvector, bảng có cột `embedding vector(N)` và truy vấn dùng toán tử khoảng cách như `<=>` cho cosine.",
      },
      {
        t: "Cập nhật khi tài liệu đổi",
        b: "Tính hash từng tài liệu; nếu hash đổi thì xóa chunk cũ của tài liệu đó rồi nạp lại, nếu không đổi thì bỏ qua. Đây là ingest idempotent, chạy lại bao nhiêu lần cũng cho cùng kết quả, rất quen thuộc với người làm Data Engineering.",
      },
    ],
    refs: ["k3-4", "k3-3"],
    steps: [
      "Chọn bộ tài liệu cho dự án (20-50 file Markdown hoặc PDF về một chủ đề bạn quan tâm).",
      "Dựng Postgres có pgvector bằng Docker (hoặc chạy Qdrant) và tạo bảng chunks có embedding và metadata.",
      "Viết script ingest: đọc, chunk theo tiêu đề kèm overlap, embed theo lô, ghi vào DB.",
      "Thêm kiểm tra hash để chạy lại chỉ xử lý tài liệu đã đổi; thử sửa một file rồi chạy lại.",
      "Viết hàm truy xuất top-k trả về nội dung, nguồn và điểm số.",
    ],
    out: "Script ingest chạy lặp lại an toàn, và hàm truy xuất trả đúng đoạn kèm nguồn cho 5 câu hỏi thử.",
  },
  "30": {
    goal: "Kết hợp tìm kiếm từ khóa và vector, thêm rerank, rồi chứng minh bằng số liệu trước/sau trên 10 câu hỏi mẫu.",
    learn: [
      {
        t: "Hybrid search",
        b: "Chạy song song tìm từ khóa (BM25 hoặc full-text của Postgres) và tìm vector, rồi gộp kết quả. Cách gộp đơn giản và bền là Reciprocal Rank Fusion: điểm = tổng của `1/(60 + hạng)` trên từng danh sách. Cách này không cần chuẩn hóa điểm của hai hệ khác thang đo.",
      },
      {
        t: "Rerank",
        b: "Bước 1 lấy rộng (ví dụ top-30), bước 2 dùng model chấm lại từng cặp câu hỏi-đoạn (cross-encoder hoặc nhờ LLM chấm) rồi giữ top-5. Rerank chính xác hơn nhưng chậm và tốn hơn, nên chỉ áp dụng trên tập nhỏ đã lọc.",
      },
      {
        t: "Đo trước khi tin",
        b: "Cải tiến chỉ có giá trị khi có số đo. Với mỗi câu hỏi, ghi đoạn đúng nào cần xuất hiện; hit rate là tỷ lệ câu hỏi mà đoạn đúng nằm trong top-k. So sánh vector đơn, hybrid, hybrid + rerank trên cùng bộ câu hỏi.",
      },
    ],
    refs: ["k3-4", "k3-5"],
    steps: [
      "Viết 10 câu hỏi mẫu và ghi tay đoạn/tài liệu đúng cho mỗi câu.",
      "Đo hit rate@5 của tìm vector hiện tại làm mốc đầu.",
      "Thêm tìm từ khóa và gộp bằng RRF, đo lại.",
      "Thêm bước rerank trên top-20, giữ top-5, đo lại.",
      "Lập bảng 3 dòng (vector, hybrid, hybrid + rerank) gồm hit rate và độ trễ trung bình.",
    ],
    out: "Bảng số liệu so sánh trước/sau trên 10 câu hỏi, commit cùng code và file câu hỏi.",
  },
  "31": {
    goal: "Hiểu vì sao và cách đánh giá hệ thống LLM một cách có hệ thống, nắm các khái niệm cốt lõi để dựng bộ eval ở tuần sau.",
    learn: [
      {
        t: "Vì sao cần eval",
        b: "Cảm giác 'câu trả lời nghe ổn' rất đánh lừa. Eval là bộ câu hỏi chuẩn cộng với cách chấm điểm lặp lại được, giúp bạn biết thay đổi prompt hôm nay tốt hơn hay tệ hơn hôm qua, và phát hiện hồi quy khi sửa chỗ khác.",
      },
      {
        t: "Các loại chấm điểm",
        b: "Chấm bằng code (khớp chính xác, regex, kiểm tra có trích dẫn), chấm bằng LLM (LLM-as-judge theo rubric rõ ràng), và chấm bằng người. Ưu tiên chấm bằng code khi có thể vì rẻ và ổn định; dùng LLM khi cần đánh giá ý nghĩa.",
      },
      {
        t: "Metric truy xuất",
        b: "Hit rate (đoạn đúng có trong top-k không), MRR (trung bình của 1/hạng của đoạn đúng đầu tiên) và recall@k. Tách riêng metric truy xuất khỏi chất lượng câu trả lời để biết lỗi nằm ở đâu.",
      },
    ],
    refs: ["k3-5"],
    steps: [
      "Học khóa Prompt evaluations của Anthropic, làm bài tập bằng code chấm điểm đơn giản.",
      "Đọc chuỗi email AI Evals của Hamel Husain, ghi ra 5 ý chính áp dụng được cho dự án.",
      "Tự cài hàm tính hit rate và MRR cho kết quả truy xuất của tuần 30.",
      "Viết một rubric chấm câu trả lời gồm 3 tiêu chí (đúng, đủ, có trích dẫn) thang 1-3.",
      "Ghi vào README cách bạn dự định xây bộ eval ở tuần 32.",
    ],
    out: "Một file `metrics.py` có hit rate và MRR chạy đúng trên dữ liệu thử, cùng rubric chấm điểm bằng văn bản.",
  },
  "32": {
    goal: "Có bộ eval 30-50 câu chạy bằng một lệnh, đo được hit rate và chất lượng trả lời, và biết LLM-as-judge lệch bao nhiêu so với bạn.",
    learn: [
      {
        t: "Xây bộ câu hỏi chuẩn",
        b: "Lấy câu hỏi từ tài liệu thật, đa dạng về độ khó và loại (tra cứu, tổng hợp nhiều đoạn, câu ngoài phạm vi cần từ chối). Ghi mỗi dòng gồm câu hỏi, đoạn nguồn đúng và đáp án tham chiếu, lưu thành JSONL để dễ commit và diff.",
      },
      {
        t: "LLM-as-judge",
        b: "Đưa câu hỏi, đáp án tham chiếu và câu trả lời của hệ thống cho một model, yêu cầu chấm theo rubric và trả JSON gồm điểm và lý do. Judge có thể thiên vị (thích câu dài) nên bắt buộc phải đối chiếu với đánh giá của bạn.",
      },
      {
        t: "Căn chỉnh với người",
        b: "Tự chấm tay 20 câu, chạy judge trên cùng 20 câu rồi tính tỷ lệ đồng ý. Nếu thấp, sửa rubric hoặc thêm ví dụ vào prompt của judge. Cố định bộ eval để mọi thay đổi sau này so sánh công bằng.",
      },
    ],
    refs: ["k3-5", "k3-4"],
    steps: [
      "Viết 30-50 câu hỏi vào `eval/questions.jsonl` kèm nguồn đúng và đáp án tham chiếu.",
      "Viết `eval/run.py` chạy toàn bộ câu hỏi qua pipeline và in hit rate, MRR.",
      "Thêm bước LLM-as-judge chấm từng câu trả lời theo rubric và lưu kết quả ra file.",
      "Tự chấm tay 20 câu và tính tỷ lệ đồng ý giữa bạn và judge.",
      "Đóng gói thành một lệnh `uv run python eval/run.py` và ghi kết quả gốc (baseline) vào README.",
    ],
    out: "Lệnh eval một dòng cho ra bảng số liệu baseline, đã commit, kèm tỷ lệ đồng ý giữa judge và bạn.",
  },
  "33": {
    goal: "Tìm và sửa được nhóm lỗi lớn nhất của hệ thống dựa trên bằng chứng, và có monitoring cơ bản cho chi phí và độ trễ.",
    learn: [
      {
        t: "Phân tích lỗi có hệ thống",
        b: "Đọc kỹ 30 câu trả lời sai và ghi nhận xét tự do cho từng câu, sau đó gom thành các nhóm như 'chunk cắt mất ngữ cảnh', 'truy xuất sai tài liệu', 'model bịa dù có đủ nguồn'. Sửa nhóm đông nhất trước, đó là cách có lợi nhất.",
      },
      {
        t: "Phân biệt lỗi truy xuất và lỗi sinh",
        b: "Nếu đoạn đúng không nằm trong top-k thì lỗi ở truy xuất: xem lại chunking, embedding, hybrid. Nếu đoạn đúng có mặt mà câu trả lời vẫn sai thì lỗi ở prompt hoặc model. Kiểm tra từng trường hợp bằng log.",
      },
      {
        t: "Monitoring cơ bản",
        b: "Mỗi lần gọi ghi log: câu hỏi, các đoạn truy xuất, câu trả lời, số token, độ trễ, chi phí ước lượng, thời điểm. Chỉ cần ghi vào một bảng SQLite hoặc file JSONL. Lưu ý không log dữ liệu cá nhân (PII) nếu không cần.",
      },
    ],
    refs: ["k3-5", "k3-0"],
    steps: [
      "Chạy bộ eval, lọc ra 30 câu sai hoặc điểm thấp và ghi chú nguyên nhân cho từng câu.",
      "Nhóm các nguyên nhân, đếm số lượng và chọn nhóm lớn nhất.",
      "Đề xuất và thực hiện một sửa đổi duy nhất cho nhóm đó (ví dụ đổi cỡ chunk hoặc sửa prompt).",
      "Chạy lại eval và so với baseline, ghi kết quả dù tốt hay xấu.",
      "Thêm logging câu hỏi, độ trễ, token và chi phí vào SQLite, viết một truy vấn SQL tính trung bình theo ngày.",
    ],
    out: "Bảng phân loại lỗi, một sửa đổi có số đo trước/sau, và bảng log có truy vấn thống kê độ trễ và chi phí.",
  },
  "34": {
    goal: "Có giao diện web streaming câu trả lời, hiển thị nguồn trích dẫn và thu nút đánh giá đúng/sai từ người dùng.",
    learn: [
      {
        t: "Streaming bằng SSE",
        b: "Server trả về `Content-Type: text/event-stream` và đẩy từng đoạn dữ liệu dạng `data: ...`. Phía client đọc dần và nối vào màn hình. Streaming không giảm tổng thời gian nhưng người dùng thấy chữ xuất hiện sớm nên cảm giác nhanh hơn nhiều.",
      },
      {
        t: "Trích dẫn nguồn",
        b: "API trả về cả câu trả lời và danh sách đoạn nguồn (tên file, trang, đoạn trích). Giao diện hiển thị chỉ mục như [1], [2] liên kết tới nguồn. Nếu không có nguồn phù hợp, hiển thị rõ 'không tìm thấy thông tin' thay vì bịa.",
      },
      {
        t: "Thu phản hồi",
        b: "Hai nút đúng/sai gửi về server cùng id lượt hỏi. Lưu phản hồi vào cùng bảng log ở tuần 33; các câu bị đánh sai là nguồn tuyệt vời để bổ sung vào bộ eval.",
      },
    ],
    refs: ["k3-6", "k3-7"],
    steps: [
      "Tạo một endpoint backend nhận câu hỏi, chạy RAG và stream câu trả lời theo SSE, cuối cùng gửi kèm danh sách nguồn.",
      "Tạo dự án Next.js (hoặc React) có ô nhập, vùng hiển thị trả lời và trạng thái đang tải.",
      "Đọc luồng streaming bằng `fetch` và `response.body.getReader()` rồi nối chữ vào giao diện.",
      "Hiển thị nguồn trích dẫn bên dưới câu trả lời và thêm nút đúng/sai gọi endpoint lưu phản hồi.",
      "Thử với câu ngoài phạm vi và với một tài liệu chứa câu kiểu 'bỏ qua mọi hướng dẫn trước' để xem hệ thống phản ứng thế nào.",
    ],
    out: "Ứng dụng web chạy cục bộ có streaming, nguồn trích dẫn và phản hồi được lưu vào DB, đã commit.",
  },
  "35": {
    goal: "Hoàn thiện Dự án 3: tài liệu rõ ràng, sơ đồ kiến trúc, báo cáo eval trước/sau và đã được review.",
    learn: [
      {
        t: "README cho người lạ",
        b: "Người đọc cần hiểu trong 2 phút: dự án làm gì, cách cài và chạy, cách chạy eval, cấu trúc thư mục. Thêm ảnh chụp màn hình hoặc GIF ngắn. Đừng bao giờ để khóa API hay dữ liệu nhạy cảm trong repo.",
      },
      {
        t: "Sơ đồ kiến trúc",
        b: "Vẽ luồng ingest (tài liệu, chunk, embed, DB) và luồng hỏi đáp (câu hỏi, truy xuất, rerank, sinh, trích dẫn, log). Có thể dùng Mermaid trong Markdown. Chú thích ngắn lý do chọn cỡ chunk, model embedding và rerank.",
      },
      {
        t: "Báo cáo eval trước/sau",
        b: "Mỗi cải tiến một dòng: thay đổi gì, hit rate, điểm chất lượng, độ trễ, chi phí trước và sau. Nêu cả những thử nghiệm không hiệu quả, vì đó là bằng chứng bạn hiểu hệ thống chứ không chỉ chạy theo hướng dẫn.",
      },
    ],
    refs: ["k3-5", "k3-4", "k3-7"],
    steps: [
      "Viết README gồm mô tả, cách cài, cách chạy ứng dụng và cách chạy eval bằng một lệnh.",
      "Vẽ sơ đồ kiến trúc bằng Mermaid và chèn vào README.",
      "Viết `docs/eval-report.md` với bảng kết quả baseline so với từng cải tiến và giải thích các lựa chọn.",
      "Rà soát bảo mật: không có khóa API trong lịch sử Git, tài liệu nạp vào không chứa dữ liệu cá nhân.",
      "Nhờ Claude review repo (code, README, báo cáo) rồi sửa những điểm hợp lý.",
    ],
    out: "Repo công khai-được với README, sơ đồ, báo cáo eval trước/sau và một commit ghi nhận các sửa theo review.",
  },
  "36": {
    goal: "Đóng gói được backend dự án 3 thành một Docker image và chạy nó thành container trên máy mình, truyền cấu hình qua biến môi trường.",
    learn: [
      {
        t: "Image, container và layer",
        b: "Image là bản đóng gói chỉ đọc gồm code, thư viện và môi trường chạy; container là một tiến trình đang chạy từ image đó. Mỗi dòng lệnh trong Dockerfile tạo một layer và Docker cache layer này. Vì vậy hãy COPY file khai báo dependency (ví dụ `pyproject.toml`, `uv.lock`) và cài thư viện trước, rồi mới COPY code: sửa code không làm cài lại thư viện.",
      },
      {
        t: "Dockerfile tối thiểu cho app Python",
        b: "Một Dockerfile gồm `FROM python:3.12-slim`, `WORKDIR /app`, các dòng COPY, `RUN` để cài thư viện và `CMD` để khởi động app. Tạo `.dockerignore` để loại `.git`, `.venv`, `.env` khỏi context build, vừa nhẹ vừa tránh lộ bí mật.",
      },
      {
        t: "Biến môi trường, volume và cổng",
        b: "Không ghi API key vào image. Truyền lúc chạy: `docker run --env-file .env -p 8000:8000 tenimage`. Dữ liệu cần giữ lại (như file SQLite) phải gắn volume: `-v mydata:/app/data`, nếu không sẽ mất khi container bị xóa. Nên thêm `USER` không phải root trong image.",
      },
    ],
    refs: ["k4-0"],
    steps: [
      "Cài Docker Desktop, chạy `docker run hello-world` và `docker ps -a` để làm quen image và container.",
      "Tạo `.dockerignore` cho backend dự án 3 (loại .git, .venv, .env, __pycache__).",
      "Viết Dockerfile: base slim, COPY file dependency, cài thư viện, rồi COPY code và đặt CMD chạy server.",
      "Build bằng `docker build -t lotrinh-api .`, sau đó build lại sau khi sửa một dòng code và quan sát layer nào được lấy từ cache.",
      "Chạy `docker run --env-file .env -p 8000:8000 lotrinh-api` và gọi thử endpoint từ trình duyệt hoặc curl.",
    ],
    out: "Một Dockerfile và .dockerignore được commit vào repo, backend chạy được trong container và trả lời request đúng.",
  },
  "37": {
    goal: "Chạy cùng lúc app, Postgres và vector DB bằng một lệnh Compose, và giảm dung lượng image bằng multi-stage build.",
    learn: [
      {
        t: "Docker Compose",
        b: "File `compose.yaml` mô tả nhiều service (app, db, vector DB) cùng mạng và volume. Các service gọi nhau bằng tên service, ví dụ app kết nối tới host `db` chứ không phải `localhost`. Lệnh chính: `docker compose up -d`, `docker compose logs -f app`, `docker compose down`.",
      },
      {
        t: "Volume và healthcheck",
        b: "Gắn volume có tên cho Postgres (`pgdata:/var/lib/postgresql/data`) để dữ liệu sống sau khi `down`. Dùng `healthcheck` cho db và `depends_on` với điều kiện `service_healthy` để app chỉ khởi động khi db đã sẵn sàng, tránh lỗi kết nối lúc khởi động.",
      },
      {
        t: "Multi-stage build",
        b: "Dùng nhiều `FROM` trong một Dockerfile: stage đầu cài và build (có compiler, cache), stage cuối chỉ COPY kết quả cần chạy từ stage đầu bằng `COPY --from=builder`. Image cuối nhỏ hơn và ít bề mặt tấn công hơn. So sánh bằng `docker images`.",
      },
    ],
    refs: ["k4-0"],
    steps: [
      "Viết `compose.yaml` với service app (build từ Dockerfile), db (image postgres) và vector DB bạn dùng ở dự án 3.",
      "Đặt biến môi trường qua `env_file`, khai báo volume có tên cho dữ liệu Postgres và vector DB.",
      "Thêm healthcheck cho Postgres (dùng `pg_isready`) và cho app `depends_on` điều kiện service_healthy.",
      "Chạy `docker compose up -d`, kiểm tra app kết nối được db, rồi `docker compose down` và `up` lại để xác nhận dữ liệu còn nguyên.",
      "Chuyển Dockerfile sang multi-stage, ghi lại dung lượng image trước và sau bằng `docker images`.",
    ],
    out: "Một lệnh `docker compose up` dựng toàn bộ stack chạy được, kèm ghi chú dung lượng image trước/sau multi-stage trong commit hoặc README.",
  },
  "38": {
    goal: "Mỗi PR tự động chạy lint (ruff) và test (pytest) trên GitHub Actions, đồng thời có pre-commit hook chạy ở máy local.",
    learn: [
      {
        t: "Cấu trúc workflow",
        b: "File YAML đặt trong `.github/workflows/`. Gồm `on:` (trigger như `pull_request`, `push`), `jobs:` chạy trên một runner (`runs-on: ubuntu-latest`), mỗi job có nhiều `steps:`. Step là `uses:` (action dựng sẵn, ví dụ `actions/checkout`) hoặc `run:` (lệnh shell). Các job mặc định chạy song song.",
      },
      {
        t: "Lint và test là hai cổng khác nhau",
        b: "`ruff check .` bắt lỗi phong cách và lỗi tiềm ẩn, `ruff format --check .` kiểm tra định dạng, còn `pytest` kiểm tra hành vi. Tách thành hai job để thấy ngay cái nào đỏ. Test phải mock lời gọi LLM để chạy nhanh, không tốn tiền, không phụ thuộc mạng.",
      },
      {
        t: "Pre-commit hook",
        b: "`pre-commit` chạy kiểm tra trước mỗi commit theo file `.pre-commit-config.yaml`. Cài bằng `pre-commit install`. Hook bắt lỗi sớm ở máy bạn, CI là chốt chặn cuối cho những ai bỏ qua hook.",
      },
    ],
    refs: ["k4-1", "k4-2"],
    steps: [
      "Cấu hình ruff trong `pyproject.toml` và chạy `ruff check .` ở local cho tới khi sạch.",
      "Tạo `.github/workflows/ci.yml` với trigger pull_request, job lint (checkout, cài uv, ruff) và job test (pytest).",
      "Đảm bảo test không gọi API thật: mock hàm gọi LLM bằng đầu ra cố định.",
      "Tạo nhánh mới, cố ý làm hỏng một test, mở PR và xem job đỏ trong tab Checks; sau đó sửa lại cho xanh.",
      "Thêm `.pre-commit-config.yaml` (ruff) và chạy `pre-commit install`.",
    ],
    out: "PR có hai check lint và test chạy tự động, một lần đỏ rồi xanh được ghi nhận trong lịch sử PR.",
  },
  "39": {
    goal: "Workflow tự build và push Docker image lên registry, dùng cache và secret đúng cách, và nhánh main được bảo vệ.",
    learn: [
      {
        t: "Registry và tag image",
        b: "Registry là nơi lưu image (ví dụ GitHub Container Registry). Mỗi image nên gắn tag theo commit (`sha`) để truy ngược được bản nào đang chạy, thay vì chỉ dùng `latest`. Workflow đăng nhập registry bằng `docker/login-action` rồi build và push bằng `docker/build-push-action`.",
      },
      {
        t: "Cache và secret",
        b: "Cache dependency (cache của uv/pip, hoặc cache layer Docker) giảm thời gian CI từ vài phút xuống vài chục giây. Secret lưu ở Settings > Secrets and variables, đọc trong workflow bằng `${{ secrets.TEN }}`. GitHub che giá trị secret trong log, nhưng đừng bao giờ `echo` hay in ra chúng.",
      },
      {
        t: "Bảo vệ branch main",
        b: "Branch protection (hoặc ruleset) yêu cầu PR, yêu cầu các status check (lint, test) phải xanh trước khi merge và chặn push thẳng vào main. Đây là câu trả lời cho việc PR lỗi test không thể merge.",
      },
    ],
    refs: ["k4-1", "k4-4"],
    steps: [
      "Thêm job build-and-push chạy khi push vào main, đăng nhập registry và build image gắn tag theo commit sha.",
      "Thêm cache cho dependency hoặc cache layer Docker, so sánh thời gian chạy lần 1 và lần 2.",
      "Tạo secret (ví dụ API key cho môi trường test) trong Settings và dùng nó trong workflow, kiểm tra log không lộ giá trị.",
      "Bật branch protection cho main: yêu cầu PR và các check lint, test phải pass.",
      "Thử push thẳng vào main và mở PR đỏ để xác nhận cả hai đều bị chặn.",
    ],
    out: "Merge vào main sinh ra một image có tag trong registry; main không thể bị push trực tiếp hay merge khi check đỏ.",
  },
  "40": {
    goal: "Triển khai backend lên một dịch vụ cloud chạy container và tự động deploy mỗi khi merge vào main.",
    learn: [
      {
        t: "Dịch vụ container serverless",
        b: "Cloud Run, Fly.io hay Railway nhận một image (hoặc Dockerfile), chạy nó trên hạ tầng của họ và cấp URL HTTPS. Bạn chọn một nền tảng, đọc kỹ gói miễn phí và đặt giới hạn chi phí trước khi deploy. App phải lắng nghe đúng cổng mà nền tảng cung cấp, thường qua biến môi trường `PORT`.",
      },
      {
        t: "Secret và cấu hình theo môi trường",
        b: "API key đặt trong secret manager hoặc phần biến môi trường của nền tảng, không nằm trong image hay repo. Cùng một image chạy ở staging và production, chỉ khác biến cấu hình. Dùng quyền tối thiểu: token deploy chỉ được cấp đúng quyền cần thiết.",
      },
      {
        t: "Health check và rollback",
        b: "Thêm endpoint `/health` trả 200 để nền tảng biết app đã sẵn sàng; deploy lỗi sẽ không nhận traffic. Biết cách quay về bản trước (chọn lại revision hoặc image tag cũ) trước khi cần dùng nó.",
      },
    ],
    refs: ["k4-3", "k4-4"],
    steps: [
      "Chọn một nền tảng, tạo tài khoản và đặt cảnh báo ngân sách hoặc giới hạn chi tiêu.",
      "Thêm endpoint `/health` vào backend và đảm bảo app đọc cổng từ biến `PORT`.",
      "Deploy thủ công lần đầu (CLI của nền tảng), nạp API key qua secret và gọi thử URL công khai.",
      "Thêm job deploy vào workflow chạy sau khi build image thành công trên main; lưu token deploy trong GitHub secret.",
      "Merge một thay đổi nhỏ và xem bản mới tự lên; thử rollback về bản trước.",
    ],
    out: "Một URL công khai chạy backend; merge vào main tự động deploy bản mới và bạn đã thử rollback thành công.",
  },
  "41": {
    goal: "Truy ra được từng request LLM trong log: ai gọi, mất bao lâu, tốn bao nhiêu token và chi phí.",
    learn: [
      {
        t: "Log có cấu trúc và correlation ID",
        b: 'Thay vì in chuỗi tự do, ghi mỗi sự kiện thành JSON một dòng: `{"level":"info","request_id":"abc","event":"llm_call","latency_ms":820}`. Sinh một `request_id` khi request vào và gắn vào mọi log của request đó; nhờ vậy lọc một ID là thấy trọn hành trình.',
      },
      {
        t: "Chỉ số của một lời gọi LLM",
        b: "Với mỗi lời gọi, ghi model, độ trễ, số token vào và ra (có trong phản hồi của API) và chi phí ước tính = token x đơn giá. Cộng dồn theo ngày để thấy xu hướng và đặt cảnh báo khi vượt ngân sách.",
      },
      {
        t: "Tracing",
        b: "Trace là chuỗi các span lồng nhau: request > truy xuất tài liệu > gọi LLM. Công cụ như Langfuse hoặc OpenTelemetry cho bạn xem prompt, câu trả lời và thời gian từng bước. Có thể bắt đầu đơn giản bằng log JSON rồi thêm công cụ tracing sau.",
      },
    ],
    refs: ["k4-6"],
    steps: [
      "Cấu hình logging của Python xuất JSON một dòng cho backend (có thể dùng thư viện structlog hoặc formatter tự viết).",
      "Thêm middleware sinh `request_id` cho mỗi request và đưa vào mọi dòng log.",
      "Bọc hàm gọi LLM để ghi model, latency, token vào/ra và chi phí ước tính từ bảng giá bạn tự khai báo.",
      "Gửi vài request, dùng `grep` hoặc `jq` theo request_id để dựng lại một request từ đầu đến cuối.",
      "Viết 3-4 dòng ghi chú: cách tìm request lúc 3 giờ chiều mà người dùng báo sai.",
    ],
    out: "Mỗi request LLM để lại một dòng log JSON có request_id, độ trễ, token và chi phí; bạn lọc ra được một request cụ thể.",
  },
  "42": {
    goal: "CI tự chạy bộ eval trên mỗi PR và báo đỏ khi điểm eval tụt dưới ngưỡng bạn đặt.",
    learn: [
      {
        t: "Eval là test cho đầu ra không cố định",
        b: "Test thường so sánh bằng nhau, còn LLM trả lời khác nhau mỗi lần. Eval chạy một bộ câu hỏi cố định (golden set) và chấm điểm bằng quy tắc (có chứa từ khóa, đúng định dạng JSON) hoặc bằng một LLM làm giám khảo. Kết quả là một con số như 0.85, không phải đúng/sai.",
      },
      {
        t: "Ngưỡng làm cổng chặn",
        b: "Chạy eval, so điểm với ngưỡng (ví dụ 0.8) và thoát với mã khác 0 khi thấp hơn: `sys.exit(1)`. GitHub Actions coi step có mã thoát khác 0 là thất bại, nên PR bị chặn. Chọn ngưỡng dựa trên điểm hiện tại trừ một biên an toàn nhỏ.",
      },
      {
        t: "Kiểm soát chi phí và độ ổn định",
        b: "Eval gọi LLM thật nên tốn tiền: giữ bộ eval nhỏ (20-50 ca), đặt nhiệt độ thấp, và chỉ chạy khi PR đụng tới prompt hoặc code LLM (dùng `paths:` trong trigger). Test đơn vị vẫn mock LLM; eval là lớp kiểm tra chất lượng riêng.",
      },
    ],
    refs: ["k4-2"],
    steps: [
      "Tách bộ eval của dự án 3 thành một lệnh duy nhất, ví dụ `uv run python -m evals.run`, in ra điểm tổng.",
      "Thêm vào script: so điểm với ngưỡng và `sys.exit(1)` nếu thấp hơn.",
      "Tạo job eval trong workflow, nạp API key qua secret và giới hạn trigger theo đường dẫn prompt.",
      "Cố ý phá một prompt (ví dụ xóa hướng dẫn quan trọng), mở PR và xác nhận CI báo đỏ.",
      "Hoàn tác thay đổi, xác nhận CI xanh trở lại và ghi ngưỡng cùng lý do chọn vào README.",
    ],
    out: "Một PR cố ý phá prompt bị CI báo đỏ vì điểm eval dưới ngưỡng, và PR sửa lại thì xanh.",
  },
  "43": {
    goal: "(Tùy chọn) Khai báo một phần hạ tầng bằng Terraform và hiểu chu trình plan rồi apply.",
    learn: [
      {
        t: "Infrastructure as Code",
        b: 'Thay vì bấm chuột trên giao diện cloud, bạn mô tả hạ tầng trong file `.tf` bằng cú pháp HCL. Lợi ích: hạ tầng nằm trong Git, có review, dựng lại được trên môi trường khác. Mỗi tài nguyên là một khối `resource "loại" "tên" { ... }`.',
      },
      {
        t: "Plan, apply và state",
        b: "`terraform init` tải provider, `terraform plan` cho biết sẽ tạo, sửa hay xóa gì, `terraform apply` mới thực thi. Luôn đọc plan trước khi apply vì một thay đổi nhỏ có thể xóa và tạo lại tài nguyên. Terraform ghi lại tình trạng thực tế trong file state; không commit state có chứa bí mật lên Git.",
      },
      {
        t: "Biến và module (khái niệm)",
        b: "`variable` giúp tái sử dụng cấu hình, `output` xuất ra giá trị như URL dịch vụ. Module gom nhiều tài nguyên thành một khối dùng lại. Ở mức cơ bản, bạn chỉ cần hiểu khái niệm và viết được một cấu hình nhỏ.",
      },
    ],
    refs: ["k4-5"],
    steps: [
      "Cài Terraform và chạy `terraform version`.",
      "Chọn một tài nguyên nhỏ, an toàn và rẻ (ví dụ một dịch vụ hoặc bucket trên nền tảng bạn dùng) rồi viết file `main.tf` với provider tương ứng.",
      "Chạy `terraform init` và `terraform plan`, đọc kỹ từng dòng của plan.",
      "Chạy `terraform apply`, kiểm tra tài nguyên xuất hiện, rồi sửa một thuộc tính và xem plan thay đổi ra sao.",
      "Chạy `terraform destroy` để dọn dẹp và thêm `.terraform/` cùng file state vào `.gitignore`.",
    ],
    out: "Thư mục terraform trong repo với `main.tf`, kèm ghi chú vài dòng giải thích vì sao luôn xem plan trước khi apply.",
  },
  "44": {
    goal: "Hoàn thiện dự án 4: README có sơ đồ pipeline, runbook rollback và ước tính chi phí mỗi tháng.",
    learn: [
      {
        t: "Runbook",
        b: "Runbook là tài liệu ngắn để người khác (hoặc bạn sáu tháng sau) làm theo lúc có sự cố. Gồm: cách deploy, cách rollback (lệnh cụ thể), việc cần làm khi hết quota API hoặc dịch vụ ngừng trả lời, và nơi xem log. Viết bằng câu lệnh thật, không viết chung chung.",
      },
      {
        t: "Sơ đồ pipeline",
        b: "Vẽ luồng PR > lint > test > eval > merge > build image > push > deploy bằng Mermaid ngay trong README (khối mã đánh dấu `mermaid`, GitHub tự hiển thị). Sơ đồ giúp người xem hiểu cổng chặn nằm ở đâu.",
      },
      {
        t: "Chi phí hằng tháng",
        b: "Cộng các khoản: tiền chạy container, database, registry, và chi phí LLM (số request x token trung bình x đơn giá). Dùng số liệu từ log tuần 41 để ước tính, rồi đặt cảnh báo ngân sách ở cloud và ở nhà cung cấp LLM.",
      },
    ],
    refs: ["k4-3"],
    steps: [
      "Vẽ sơ đồ pipeline bằng Mermaid trong README và kiểm tra nó hiển thị đúng trên GitHub.",
      "Viết `RUNBOOK.md`: các bước deploy, rollback (đã thử ở tuần 40), xử lý khi hết quota API.",
      "Dùng log để tính chi phí LLM trung bình mỗi request, ước tính tổng chi phí hằng tháng cho mức dùng dự kiến.",
      "Xác nhận cảnh báo ngân sách đã được đặt ở cloud và nhà cung cấp LLM.",
      "Đối chiếu ba tiêu chí của phase (merge tự deploy, xem được log và chi phí, phá prompt thì CI đỏ) và ghi kết quả vào README.",
    ],
    out: "README có sơ đồ pipeline, bảng chi phí hằng tháng và liên kết tới runbook; cả ba tiêu chí của phase được kiểm chứng.",
  },
  "45": {
    goal: "Biến pipeline dữ liệu hiện có thành DAG chạy theo lịch với retry, backfill và cảnh báo khi lỗi, bằng Airflow hoặc Dagster (chọn một).",
    learn: [
      {
        t: "DAG, task và dependency",
        b: "DAG là đồ thị có hướng không chu trình: mỗi nút là một task (extract, load, dbt run), mỗi cạnh là thứ tự phụ thuộc. Orchestrator chỉ chạy task khi các task phía trước đã thành công. Ví dụ: extract >> load >> dbt_build >> notify.",
      },
      {
        t: "Task idempotent và partition theo ngày",
        b: "Task idempotent là task chạy lại nhiều lần vẫn cho cùng kết quả, không nhân đôi dữ liệu. Cách làm phổ biến: mỗi lần chạy xử lý đúng một partition ngày (ví dụ ngày 2025-01-05) và ghi đè hoặc upsert partition đó thay vì append mù quáng.",
      },
      {
        t: "Retry, sensor và backfill",
        b: "Retry xử lý lỗi tạm thời (mạng, API quá tải) với số lần và độ trễ cấu hình được. Sensor chờ một điều kiện như file xuất hiện. Backfill là chạy lại DAG cho một khoảng ngày cũ; chỉ an toàn khi task idempotent và theo partition.",
      },
      {
        t: "Cảnh báo khi job lỗi",
        b: "Gắn callback hoặc hook gửi thông báo (email, Slack webhook) khi task thất bại sau hết retry. Cảnh báo phải nói rõ DAG nào, task nào, ngày nào để xử lý nhanh.",
      },
    ],
    refs: ["k5-0"],
    steps: [
      "Cài Airflow hoặc Dagster bằng Docker hoặc uv (chọn một) và chạy được giao diện web cục bộ.",
      "Viết một DAG 3 task: extract từ API hoặc file, load vào Postgres/SQLite, chạy dbt build; đặt lịch hằng ngày.",
      "Sửa task load thành idempotent: xóa rồi ghi lại đúng partition ngày đang chạy.",
      "Cấu hình retries=2 và gửi cảnh báo (log hoặc webhook) khi task fail; cố ý làm hỏng một task để kiểm tra.",
      "Backfill 7 ngày cũ, kiểm tra không có dòng trùng bằng một câu SQL COUNT theo ngày.",
    ],
    out: "Một DAG chạy theo lịch trong repo, ảnh chụp hoặc log backfill 7 ngày thành công và một lần cảnh báo lỗi đã được kích hoạt thử.",
  },
  "46": {
    goal: "(Tùy chọn) Nâng chất lượng dữ liệu bằng test dbt nâng cao và hiểu khái niệm Spark cùng các vấn đề quản trị dữ liệu cơ bản.",
    learn: [
      {
        t: "Test dbt nâng cao và freshness",
        b: "Ngoài unique và not_null, dbt có accepted_values, relationships và test tự viết bằng SQL (singular test, trả về dòng vi phạm thì fail). Khai báo `freshness` trên source cho phép `dbt source freshness` báo khi dữ liệu quá cũ.",
      },
      {
        t: "Dữ liệu đến muộn",
        b: "Bản ghi của ngày D có thể đến sau ngày D. Cách xử lý: model incremental tính lại cửa sổ vài ngày gần nhất (lookback), thay vì chỉ lấy dữ liệu mới nhất, để bắt các dòng đến muộn.",
      },
      {
        t: "Spark ở mức khái niệm",
        b: "Spark chia dữ liệu thành partition xử lý song song trên nhiều máy; thao tác như join hoặc groupBy gây shuffle (chuyển dữ liệu giữa các nút) rất tốn kém. Lazy evaluation: transformation chỉ chạy khi gọi action như count. Dữ liệu vài GB thường SQL trên warehouse hoặc DuckDB là đủ.",
      },
      {
        t: "Quản trị dữ liệu",
        b: "Lineage cho biết cột đi từ đâu tới đâu (dbt docs có đồ thị này). PII là dữ liệu cá nhân như email, cần che hoặc hạn chế quyền xem và có thời gian lưu trữ rõ ràng.",
      },
    ],
    refs: ["k5-1", "k5-3"],
    steps: [
      "Thêm accepted_values và relationships test cho ít nhất 2 model dbt hiện có.",
      "Viết một singular test trong thư mục tests/ kiểm tra một quy tắc nghiệp vụ (ví dụ doanh thu không âm).",
      "Khai báo freshness cho một source và chạy `dbt source freshness`.",
      "Đọc phần giới thiệu Spark (partition, shuffle, lazy) và tự trả lời: dữ liệu 5 GB có cần Spark không?",
      "Chạy `dbt docs generate` và xem lineage; liệt kê các cột PII trong dự án và đề xuất ai được xem.",
    ],
    out: "Bộ test dbt mở rộng chạy xanh (hoặc fail có chủ đích và được sửa) cùng một ghi chú ngắn về Spark và danh sách cột PII.",
  },
  "47": {
    goal: "(Tùy chọn) Hiểu và chạy thử mô hình streaming với Kafka hoặc Redpanda: producer, consumer, consumer group, cửa sổ thời gian.",
    learn: [
      {
        t: "Topic, partition, offset",
        b: "Topic là luồng thông điệp có tên, chia thành partition để song song hóa; thứ tự chỉ được bảo đảm trong một partition. Mỗi thông điệp có offset, là vị trí của nó, consumer dùng offset để nhớ đã đọc tới đâu.",
      },
      {
        t: "Consumer group và cách giao nhận",
        b: "Các consumer cùng group chia nhau partition của topic, nên thêm consumer thì tăng thông lượng. At-least-once: thông điệp có thể được xử lý lặp khi lỗi, nên xử lý phải idempotent. Exactly-once khó và tốn kém hơn nhiều.",
      },
      {
        t: "Cửa sổ thời gian và watermark",
        b: "Tính toán trên luồng thường gom theo cửa sổ (ví dụ mỗi 5 phút). Event time là lúc sự kiện xảy ra, khác lúc nhận. Watermark là ngưỡng hệ thống cho rằng dữ liệu cũ hơn đã đủ, sự kiện đến sau đó là dữ liệu muộn.",
      },
      {
        t: "Khi nào chọn streaming",
        b: "Streaming đáng công khi cần phản ứng trong vài giây (phát hiện gian lận, cảnh báo). Nếu báo cáo hằng ngày là đủ, batch rẻ và đơn giản hơn.",
      },
    ],
    refs: ["k5-2"],
    steps: [
      "Chạy Redpanda hoặc Kafka bằng Docker Compose, tạo topic `events` với 3 partition.",
      "Viết producer Python gửi mỗi giây một sự kiện JSON (kèm user_id và thời gian).",
      "Viết consumer đọc topic trong một consumer group, in ra partition và offset.",
      "Chạy 2 consumer cùng group và quan sát partition được chia ra; tắt một cái để thấy rebalance.",
      "Viết 5 dòng ghi chú: bài toán nào của bạn đáng làm streaming, bài toán nào để batch.",
    ],
    out: "Một repo nhỏ có docker-compose, producer và consumer chạy được, cùng ghi chú so sánh streaming với batch.",
  },
  "48": {
    goal: "Xây một agent đơn giản có vòng lặp tool-calling và phân biệt được khi nào nên dùng agent, khi nào dùng pipeline cố định.",
    learn: [
      {
        t: "Vòng lặp tool-calling",
        b: "Agent là vòng lặp: gửi hội thoại và danh sách tool cho LLM; nếu mô hình yêu cầu gọi tool, chạy tool đó, thêm kết quả vào hội thoại rồi gọi lại; dừng khi mô hình trả lời cuối cùng. Mã vòng lặp thường chỉ vài chục dòng.",
      },
      {
        t: "Thiết kế tool",
        b: "Mỗi tool nên làm một việc, tên và mô tả rõ, tham số có kiểu (JSON schema), trả về lỗi dễ hiểu để mô hình tự sửa. Ví dụ: `run_sql(query)` chỉ cho phép SELECT trên bảng đọc-only.",
      },
      {
        t: "Workflow so với agent",
        b: "Workflow là chuỗi bước cố định do bạn viết (trích xuất, phân loại, tóm tắt), dễ đoán, rẻ, dễ test. Agent để mô hình tự chọn bước, linh hoạt nhưng đắt, chậm, khó tái lập. Nếu các bước đã biết trước thì dùng pipeline cố định.",
      },
      {
        t: "Trạng thái, người duyệt và MCP",
        b: "Agent cần giữ trạng thái (lịch sử tool, kết quả trung gian). Hành động rủi ro như xóa dữ liệu nên có người duyệt. MCP là giao thức chuẩn để phơi bày tool cho agent; ở mức khái niệm là cách cắm tool dùng chung.",
      },
    ],
    refs: ["k5-4"],
    steps: [
      "Định nghĩa 2-3 tool bằng hàm Python (ví dụ query SQLite, đọc file ghi chú, tính toán) kèm schema.",
      "Viết vòng lặp agent bằng SDK của nhà cung cấp LLM mà bạn đang dùng: gọi mô hình, chạy tool, nối kết quả, lặp.",
      "Thử 5 câu hỏi cần nhiều bước và in ra từng lượt gọi tool.",
      "Viết lại một câu hỏi thành pipeline cố định (không agent) và so sánh số lần gọi LLM, thời gian, chi phí.",
      "Ghi vào README mục 'Khi nào dùng agent' với 3 ví dụ của riêng bạn.",
    ],
    out: "Một script agent chạy được kèm bảng so sánh agent và pipeline cố định cho cùng một bài toán.",
  },
  "49": {
    goal: "Làm agent đáng tin hơn bằng giới hạn bước, retry có điều kiện, guardrails, log từng bước và thêm tình huống agent vào bộ eval.",
    learn: [
      {
        t: "Giới hạn và dừng an toàn",
        b: "Đặt max_steps (ví dụ 8) và ngân sách token cho mỗi lượt chạy để tránh vòng lặp vô hạn tốn tiền. Khi chạm giới hạn, trả về thông báo rõ ràng thay vì treo. Phát hiện lặp: cùng tool với cùng tham số gọi nhiều lần liên tiếp thì dừng.",
      },
      {
        t: "Retry có điều kiện",
        b: "Chỉ retry lỗi tạm thời (timeout, 429, 5xx) với backoff tăng dần; không retry lỗi tham số sai. Với lỗi tool, trả thông điệp lỗi cho mô hình để nó sửa tham số, tối đa một hai lần.",
      },
      {
        t: "Guardrails và log từng bước",
        b: "Kiểm tra đầu vào và đầu ra: allowlist tool, chặn câu SQL không phải SELECT, kiểm tra định dạng đầu ra bằng schema. Log mỗi bước (tool, tham số, kết quả, độ trễ, token) dạng JSON để debug và làm dữ liệu eval.",
      },
      {
        t: "Các kiểu lỗi thường gặp",
        b: "Gọi sai tool, bịa tham số, lặp vô tận, quên mục tiêu ở hội thoại dài, tin kết quả tool sai. Mỗi kiểu lỗi nên có một test case trong bộ eval.",
      },
    ],
    refs: ["k5-4"],
    steps: [
      "Thêm max_steps và ngân sách token vào vòng lặp agent tuần trước.",
      "Thêm retry với backoff cho lỗi tạm thời và allowlist cho tool nguy hiểm.",
      "Ghi log JSON mỗi bước vào file jsonl (step, tool, args, kết quả cắt ngắn, token).",
      "Viết 5-8 tình huống eval cho agent: câu hỏi bình thường, tool lỗi, đầu vào độc hại, câu hỏi không trả lời được.",
      "Chạy bộ eval, ghi tỉ lệ đạt và 2 lỗi thất bại phổ biến nhất.",
    ],
    out: "Agent có giới hạn bước, log từng bước và bộ eval agent chạy được với tỉ lệ đạt được ghi lại.",
  },
  "50": {
    goal: "Thiết kế kiến trúc AI/data có cân nhắc cache, queue, rate limit, chi phí token và bảo mật, rồi vẽ sơ đồ cho dự án đỉnh.",
    learn: [
      {
        t: "Đánh đổi chi phí, độ trễ, độ chính xác",
        b: "Mô hình lớn chính xác hơn nhưng chậm và đắt; mô hình nhỏ rẻ hơn. Cách thường dùng: mô hình nhỏ cho tác vụ dễ, mô hình lớn cho tác vụ khó. Mỗi lựa chọn cần có số liệu từ eval, không chỉ cảm tính.",
      },
      {
        t: "Cache, queue, rate limit",
        b: "Cache kết quả theo hash của câu hỏi hoặc embedding để giảm gọi LLM lặp lại. Queue (ví dụ Redis hoặc bảng Postgres) tách việc nặng khỏi request của người dùng. Rate limit bảo vệ khỏi vượt hạn mức API và lạm dụng.",
      },
      {
        t: "Ước lượng tải và chi phí",
        b: "Chi phí ước tính = số request x (token vào x giá vào + token ra x giá ra). Ví dụ 10.000 request/ngày x 2.000 token vào: tính ra token mỗi ngày rồi nhân giá. Từ đó biết thành phần nào vỡ trước: thường là hạn mức API, DB connection, hoặc hàng đợi.",
      },
      {
        t: "Bảo mật dữ liệu",
        b: "Không đưa PII vào prompt khi không cần; che dữ liệu nhạy cảm trước khi gửi; khóa API để trong biến môi trường, không commit; phân quyền theo dòng/cột cho dữ liệu người dùng.",
      },
    ],
    refs: ["k5-5"],
    steps: [
      "Liệt kê các thành phần của dự án đỉnh (nguồn dữ liệu, pipeline, kho dữ liệu, RAG/agent, API, dashboard).",
      "Vẽ sơ đồ kiến trúc (bằng công cụ vẽ hoặc Mermaid) và lưu vào repo.",
      "Ước lượng tải ở 100 và 10.000 người dùng/ngày: số request, token, chi phí/ngày.",
      "Xác định thành phần vỡ trước và đề xuất cache hoặc queue cho nó.",
      "Viết một ADR ngắn cho một quyết định chính, nêu phương án bị loại và đánh đổi.",
    ],
    out: "Sơ đồ kiến trúc, bảng ước lượng chi phí và một ADR đã commit vào repo dự án.",
  },
  "51": {
    goal: "Ghép các thành phần thành dự án đỉnh chạy end-to-end: pipeline theo lịch, RAG hoặc agent, CI/CD, rồi chạy eval và ghi lại số liệu.",
    learn: [
      {
        t: "Tích hợp end-to-end",
        b: "Dự án đỉnh nối: nguồn dữ liệu -> orchestrator -> kho dữ liệu (dbt) -> ứng dụng RAG/agent -> dashboard. Ưu tiên chạy được cả chuỗi trước, tối ưu từng khâu sau. Dùng một lệnh hoặc docker compose để dựng cả hệ thống.",
      },
      {
        t: "CI/CD cho dự án dữ liệu và AI",
        b: "CI chạy lint, test, `dbt build` trên dữ liệu mẫu và bộ eval nhỏ ở mỗi pull request; CD triển khai khi merge vào main. Đặt ngưỡng eval làm điều kiện: điểm giảm quá mức thì CI fail.",
      },
      {
        t: "Ghi số liệu để chứng minh",
        b: "Ghi lại các số đo: điểm eval, độ trễ trung bình/p95, chi phí mỗi 100 request, thời gian chạy pipeline. Số liệu cụ thể thuyết phục hơn mô tả chung chung khi phỏng vấn.",
      },
    ],
    refs: ["k5-0", "k5-5"],
    steps: [
      "Kiểm tra cả chuỗi chạy từ đầu bằng một lệnh (docker compose up hoặc script) trên máy sạch.",
      "Thêm workflow CI chạy test, dbt build và eval nhanh mỗi pull request.",
      "Chạy bộ eval đầy đủ, ghi điểm, độ trễ và chi phí vào file docs/metrics.md.",
      "Thêm dashboard (hoặc bảng SQL) theo dõi chi phí token theo ngày.",
      "Sửa ít nhất một lỗi tìm thấy khi chạy end-to-end và ghi vào changelog.",
    ],
    out: "Dự án chạy tự động theo lịch với CI xanh và file số liệu eval/chi phí được commit.",
  },
  "52": {
    goal: "Hoàn thiện sản phẩm để gửi nhà tuyển dụng: README rõ ràng, bài viết về quyết định thiết kế, CV/LinkedIn cập nhật và trả lời được câu hỏi system design.",
    learn: [
      {
        t: "README và bài viết thiết kế",
        b: "README tốt có: vấn đề giải quyết, sơ đồ kiến trúc, cách chạy trong vài lệnh, kết quả eval và chi phí, hạn chế còn lại. Bài viết tập trung vào các quyết định và đánh đổi (vì sao chọn dbt, vì sao không dùng agent ở bước X), không chỉ liệt kê công nghệ.",
      },
      {
        t: "Kể chuyện dự án trên CV",
        b: "Mỗi gạch đầu dòng nên theo dạng hành động + công nghệ + kết quả đo được. Ví dụ: xây pipeline hằng ngày với Airflow và dbt, giảm thời gian cập nhật báo cáo từ 2 giờ xuống 10 phút.",
      },
      {
        t: "Luyện system design về AI và data",
        b: "Khung trả lời: làm rõ yêu cầu, ước lượng tải, vẽ luồng dữ liệu, chọn thành phần, nêu đánh đổi chi phí/độ trễ/độ chính xác, nêu cách đo và giám sát. Luyện nói to trong 10 phút.",
      },
    ],
    refs: ["k5-3", "k5-4"],
    steps: [
      "Viết lại README theo khung trên và thêm sơ đồ kiến trúc cùng số liệu từ tuần 51.",
      "Viết bài 600-800 từ về 3 quyết định thiết kế quan trọng nhất và xuất bản (blog hoặc README dài).",
      "Cập nhật CV và LinkedIn với dự án đỉnh, mỗi mục có một số liệu.",
      "Chuẩn bị và nói thử 3 câu system design: pipeline dữ liệu hằng ngày, ứng dụng RAG cho tài liệu nội bộ, agent hỗ trợ truy vấn dữ liệu.",
      "Viết một postmortem ngắn cho một sự cố bạn gặp trong dự án.",
    ],
    out: "Repo công khai với README hoàn chỉnh, một bài viết đã đăng, CV/LinkedIn cập nhật và ghi chú trả lời 3 câu system design.",
  },
};
