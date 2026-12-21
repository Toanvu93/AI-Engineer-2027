window.WEEKDETAIL = window.WEEKDETAIL || {};
Object.assign(window.WEEKDETAIL, {
  13: {
    goal: "Đọc được một file CSV/Parquet thật bằng pandas, làm sạch và đổi kiểu dữ liệu để dùng cho phân tích.",
    learn: [
      { t: "DataFrame và kiểu dữ liệu", b: "DataFrame là bảng có hàng, cột và mỗi cột có một kiểu (dtype). Dùng `df.info()` và `df.dtypes` để xem. Cột ngày giờ nên đổi bằng `pd.to_datetime(df['pickup'])`, nếu để kiểu chuỗi thì không tính toán theo thời gian được." },
      { t: "Giá trị thiếu", b: "Dùng `df.isna().sum()` để đếm ô trống theo cột. Có hai hướng: bỏ hàng bằng `dropna()` hoặc điền bằng `fillna(0)`. Chọn theo ý nghĩa dữ liệu: thiếu số hành khách khác với thiếu số tiền." },
      { t: "CSV so với Parquet và vector hóa", b: "Parquet lưu theo cột, có nén và giữ kiểu dữ liệu nên đọc nhanh, nhẹ hơn CSV (`pd.read_parquet`, cần pyarrow). Khi tính toán, viết `df['a'] * df['b']` thay vì vòng lặp for vì thao tác vector hóa chạy nhanh hơn nhiều." }
    ],
    refs: ["k2-0"],
    steps: [
      "Tạo thư mục dự án bằng uv (`uv init`), thêm `uv add pandas pyarrow`.",
      "Tải một mẫu dữ liệu thật (ví dụ một tháng NYC Taxi dạng Parquet) vào thư mục data/.",
      "Đọc file, chạy `df.head()`, `df.info()`, `df.describe()` và ghi lại 3 điều lạ.",
      "Lọc các dòng sai (quãng đường <= 0, tiền âm), xử lý giá trị thiếu và đổi kiểu cột ngày giờ.",
      "Ghi kết quả đã làm sạch ra Parquet và so sánh dung lượng với CSV."
    ],
    out: "Một script `clean.py` trong Git đọc dữ liệu thô và xuất file Parquet đã làm sạch, kèm ghi chú số dòng trước và sau khi lọc."
  },
  14: {
    goal: "Tổng hợp và ghép bảng bằng pandas, và viết được cùng một phép tính bằng cả SQL lẫn pandas để đối chiếu kết quả.",
    learn: [
      { t: "groupby và aggregate", b: "`df.groupby('zone')['fare'].agg(['count','mean','sum'])` tương đương `SELECT zone, COUNT(*), AVG(fare), SUM(fare) ... GROUP BY zone`. Nhớ `reset_index()` nếu muốn đưa khóa nhóm về lại thành cột." },
      { t: "merge giống JOIN", b: "`df.merge(zones, left_on='zone_id', right_on='id', how='left')` tương ứng LEFT JOIN. Kiểm tra số dòng trước và sau merge: nếu tăng bất thường nghĩa là khóa bị trùng bên bảng kia." },
      { t: "pivot", b: "`df.pivot_table(index='zone', columns='month', values='fare', aggfunc='sum')` biến dữ liệu dài thành bảng chéo, dễ nhìn và dễ vẽ biểu đồ." }
    ],
    refs: [],
    steps: [
      "Nạp dữ liệu đã làm sạch từ tuần 13 vào một file SQLite (`df.to_sql`) để có cả hai cách truy vấn.",
      "Viết 3 câu hỏi (doanh thu theo vùng, số chuyến theo giờ, giá trung bình theo tháng).",
      "Trả lời từng câu bằng SQL (GROUP BY, JOIN) rồi bằng pandas (groupby, merge).",
      "So sánh kết quả hai cách có khớp từng số không, ghi lại chỗ lệch nếu có.",
      "Tạo một pivot_table theo vùng và tháng, rồi ghi nhận cách nào bạn thấy dễ đọc hơn."
    ],
    out: "Notebook hoặc script chứa 3 cặp truy vấn SQL và pandas cho ra kết quả khớp nhau, đã commit vào Git."
  },
  15: {
    goal: "Thiết kế được star schema cho bộ dữ liệu của mình và giải thích grain của bảng fact.",
    learn: [
      { t: "OLTP so với OLAP và chuẩn hóa", b: "OLTP phục vụ ghi từng giao dịch, dữ liệu chuẩn hóa thành nhiều bảng nhỏ để tránh lặp. OLAP phục vụ phân tích, đọc nhiều dòng cùng lúc nên chấp nhận phi chuẩn hóa một phần để truy vấn nhanh và đơn giản." },
      { t: "Fact, dimension và grain", b: "Fact lưu sự kiện đo được (mỗi chuyến taxi: số tiền, quãng đường). Dimension lưu ngữ cảnh (vùng, thời gian, loại thanh toán). Grain là câu trả lời cho 'một dòng fact đại diện cho gì', ví dụ 'một chuyến xe'. Phải chốt grain trước khi chọn cột." },
      { t: "Surrogate key và SCD", b: "Surrogate key là khóa số nhân tạo cho dimension, độc lập với khóa nguồn. Slowly changing dimension (SCD loại 2) giữ lịch sử thay đổi bằng cách thêm dòng mới kèm ngày hiệu lực khi thuộc tính đổi." }
    ],
    refs: ["k2-1"],
    steps: [
      "Liệt kê các cột của bộ dữ liệu và phân loại: đo lường (số) hay ngữ cảnh (mô tả).",
      "Viết ra một câu xác định grain của bảng fact.",
      "Chọn 3-4 dimension (thời gian, vùng đón, vùng trả, loại thanh toán) và khóa của chúng.",
      "Vẽ star schema trên giấy hoặc bằng Mermaid/dbdiagram rồi chụp hoặc lưu vào repo.",
      "Viết 2 câu hỏi phân tích mà schema này trả lời được bằng một JOIN đơn giản."
    ],
    out: "Một sơ đồ star schema (ảnh hoặc file Mermaid) trong thư mục docs/ cùng đoạn mô tả ngắn về grain."
  },
  16: {
    goal: "Chạy Postgres trong Docker và viết script Python nạp dữ liệu vào đó.",
    learn: [
      { t: "Docker image và container", b: "Image là bản đóng gói sẵn, container là một lần chạy của image. Lệnh ví dụ: `docker run -d --name pg -e POSTGRES_PASSWORD=pass -p 5432:5432 -v pgdata:/var/lib/postgresql/data postgres:16`. Tham số -v giữ dữ liệu khi container bị xóa." },
      { t: "Docker Compose", b: "File `docker-compose.yml` khai báo dịch vụ, cổng, biến môi trường và volume để khởi động bằng một lệnh `docker compose up -d`. Dễ chia sẻ và lặp lại hơn gõ lệnh dài." },
      { t: "Nạp dữ liệu bằng Python", b: "Dùng SQLAlchemy: `engine = create_engine('postgresql://user:pass@localhost:5432/db')` rồi `df.to_sql('trips', engine, if_exists='append', chunksize=10000)`. Chia nhỏ theo chunk để không tràn RAM. Chạy hai lần với append sẽ bị trùng, nên cần nghĩ cách tránh." }
    ],
    refs: ["k2-2"],
    steps: [
      "Viết docker-compose.yml cho Postgres (kèm volume) và chạy `docker compose up -d`.",
      "Kết nối thử bằng `psql` hoặc một công cụ GUI và tạo database cho dự án.",
      "Thêm `uv add sqlalchemy psycopg2-binary`, viết `ingest.py` đọc Parquet theo chunk rồi ghi vào bảng.",
      "Chạy script, kiểm tra `SELECT COUNT(*)` khớp với số dòng trong file.",
      "Chạy lại lần hai, quan sát dữ liệu bị nhân đôi và ghi lại ý tưởng sửa (xóa trước, hoặc khóa duy nhất)."
    ],
    out: "Postgres chạy bằng Docker Compose và script ingest.py nạp được dữ liệu, kèm ghi chú về vấn đề dữ liệu trùng khi chạy lại."
  },
  17: {
    goal: "Lập lịch được script nạp dữ liệu với retry và hiểu cách backfill an toàn.",
    learn: [
      { t: "DAG và task", b: "Workflow là các bước có thứ tự phụ thuộc, không có vòng lặp (DAG): tải file, nạp vào Postgres, kiểm tra. Mỗi bước là một task độc lập để khi lỗi chỉ cần chạy lại bước đó." },
      { t: "Retry và chạy lại an toàn (idempotent)", b: "Retry chỉ an toàn khi chạy lại cho cùng kết quả. Cách làm: nạp theo ngày và xóa dữ liệu của ngày đó trước khi ghi (`DELETE ... WHERE date = ...`), hoặc dùng upsert `INSERT ... ON CONFLICT DO UPDATE`." },
      { t: "Lịch và backfill", b: "Lịch thường dùng cron, ví dụ `0 2 * * *` là 2 giờ sáng mỗi ngày. Backfill là chạy lại cho các ngày hoặc tháng quá khứ; script cần nhận tham số ngày thay vì dùng 'hôm nay'." }
    ],
    refs: ["k2-5"],
    steps: [
      "Sửa ingest.py để nhận tham số tháng/ngày (argparse) và xóa dữ liệu của kỳ đó trước khi nạp.",
      "Chạy script hai lần cho cùng một kỳ và kiểm tra số dòng không đổi.",
      "Chọn công cụ điều phối (Kestra, Airflow hoặc Prefect theo Zoomcamp) hoặc dùng cron nếu muốn đơn giản.",
      "Định nghĩa flow gồm tải, nạp, kiểm tra, đặt retry 2-3 lần và một lịch chạy.",
      "Thử backfill 2-3 tháng quá khứ và xem log từng lần chạy."
    ],
    out: "Một workflow có lịch chạy và retry, backfill được nhiều kỳ mà số dòng cuối cùng không bị trùng."
  },
  18: {
    goal: "Hiểu cách kho dữ liệu cột hoạt động và tạo được bảng có partition và clustering (BigQuery, Postgres hoặc DuckDB).",
    learn: [
      { t: "OLTP so với OLAP, lưu trữ theo cột", b: "Kho dữ liệu lưu theo cột nên truy vấn chỉ đọc các cột cần dùng, rất hợp với tổng hợp. Vì vậy `SELECT *` trên bảng lớn tốn kém hơn nhiều so với chọn đúng cột." },
      { t: "Partition và clustering", b: "Partition chia bảng thành các phần theo một cột, thường là ngày: `PARTITION BY DATE(pickup_time)`. Truy vấn có lọc ngày chỉ quét phần liên quan. Clustering sắp xếp dữ liệu trong từng phần theo cột như vùng để lọc nhanh hơn nữa." },
      { t: "Data lake so với warehouse và chi phí", b: "Data lake chứa file thô (Parquet) rẻ nhưng ít ràng buộc; warehouse có cấu trúc và truy vấn nhanh. BigQuery tính phí theo lượng dữ liệu quét, nên hãy xem ước lượng byte trước khi chạy truy vấn lớn." }
    ],
    refs: ["k2-3"],
    steps: [
      "Chọn nền tảng: BigQuery nếu có GCP, ngược lại dùng Postgres hoặc DuckDB (`uv add duckdb`).",
      "Nạp dữ liệu vào bảng thường, rồi tạo bản có partition theo ngày (Postgres: `PARTITION BY RANGE`).",
      "Với BigQuery, xem số byte ước tính trước khi chạy; với Postgres, dùng `EXPLAIN` so sánh hai bảng.",
      "Chạy cùng một truy vấn lọc theo ngày trên hai bảng và ghi lại khác biệt về lượng dữ liệu quét hoặc thời gian.",
      "Viết 5 dòng tóm tắt: khi nào nên partition theo cột nào."
    ],
    out: "Hai bảng (thường và có partition) cùng bản so sánh bằng số liệu giữa hai truy vấn, ghi trong file notes."
  },
  19: {
    goal: "Cài dbt, kết nối với kho dữ liệu và viết các model staging dùng ref và source chạy được bằng dbt run.",
    learn: [
      { t: "Model, source và ref", b: "Model là một file `.sql` chứa câu SELECT; dbt biến nó thành view hoặc table. `source('raw','trips')` trỏ tới bảng thô, `ref('stg_trips')` trỏ tới model khác, nhờ đó dbt tự dựng DAG và biết thứ tự chạy." },
      { t: "Materialization", b: "View chạy lại truy vấn mỗi lần đọc, table lưu kết quả vật lý, incremental chỉ xử lý dòng mới. Thiết lập trong `dbt_project.yml` hoặc `{{ config(materialized='table') }}`. Dùng incremental khi bảng nguồn rất lớn và chỉ thêm dòng mới." },
      { t: "Phân lớp staging và marts", b: "Staging làm sạch nhẹ từng bảng nguồn (đổi tên cột, ép kiểu). Marts chứa fact và dimension cho phân tích. Tách lớp giúp logic dễ đọc và tái sử dụng." }
    ],
    refs: ["k2-4"],
    steps: [
      "Cài dbt theo adapter bạn dùng (ví dụ `uv add dbt-postgres`) và chạy `dbt init`.",
      "Cấu hình `profiles.yml` trỏ tới Postgres trong Docker rồi chạy `dbt debug` đến khi báo thành công.",
      "Khai báo source trong file YAML cho bảng thô đã nạp ở tuần 16.",
      "Viết `stg_trips.sql` (đổi tên cột, ép kiểu) và một model marts như `fct_trips.sql` dùng `ref`.",
      "Chạy `dbt run`, kiểm tra các bảng hoặc view đã xuất hiện trong database."
    ],
    out: "Một dự án dbt chạy được `dbt run` thành công với ít nhất một model staging và một model marts, đã commit."
  },
  20: {
    goal: "Thêm test chất lượng dữ liệu, tài liệu tự sinh và kiểm tra độ mới cho dự án dbt.",
    learn: [
      { t: "Test trong dbt", b: "Test generic khai báo trong YAML: `unique`, `not_null`, `accepted_values`, `relationships`. Ví dụ cột `trip_id` với `tests: [unique, not_null]`. Chạy bằng `dbt test`; dòng nào vi phạm sẽ làm test thất bại." },
      { t: "Tài liệu tự sinh", b: "Thêm `description` cho model và cột trong YAML, rồi chạy `dbt docs generate` và `dbt docs serve` để xem trang tài liệu cùng sơ đồ DAG phụ thuộc." },
      { t: "Source freshness và data contract", b: "Khai báo `loaded_at_field` và `freshness` cho source, chạy `dbt source freshness` để biết dữ liệu đã cũ chưa. Data contract là thỏa thuận về tên cột, kiểu và ràng buộc mà nguồn cam kết giữ; test chính là cách kiểm tra cam kết đó." }
    ],
    refs: ["k2-6"],
    steps: [
      "Thêm test unique và not_null cho khóa của các model, thêm `relationships` giữa fact và dimension.",
      "Thêm `accepted_values` hoặc một test tùy chỉnh (ví dụ quãng đường phải lớn hơn 0).",
      "Chạy `dbt test`, cố ý làm sai một giá trị để thấy test thất bại rồi sửa lại.",
      "Viết description cho model và cột chính, chạy `dbt docs generate` và mở docs để xem DAG.",
      "Khai báo freshness cho source và chạy `dbt source freshness`."
    ],
    out: "Ít nhất 5 test dbt chạy qua, trang docs sinh ra được, và một commit ghi rõ lần test thất bại đã bắt được lỗi gì."
  },
  21: {
    goal: "Dựng dashboard đọc từ bảng marts và chọn đúng loại biểu đồ cho từng câu hỏi.",
    learn: [
      { t: "Chọn biểu đồ", b: "Dùng đường cho xu hướng theo thời gian, cột cho so sánh giữa các nhóm (doanh thu theo tháng), bảng khi cần số chính xác. Trục phải có nhãn và đơn vị, trục cột nên bắt đầu từ 0." },
      { t: "Streamlit cơ bản", b: "Streamlit biến script Python thành web app: `import streamlit as st`, `st.title('...')`, `st.line_chart(df)`, `st.selectbox(...)` để lọc. Chạy bằng `uv run streamlit run app.py`." },
      { t: "Đọc dữ liệu hiệu quả", b: "Dashboard chỉ nên đọc bảng marts đã tổng hợp, không đọc bảng thô lớn. Dùng `@st.cache_data` để lưu kết quả truy vấn, tránh gọi lại database mỗi lần người dùng bấm." }
    ],
    refs: ["k2-7"],
    steps: [
      "Cài `uv add streamlit sqlalchemy psycopg2-binary` và tạo `app.py` kết nối tới Postgres.",
      "Viết hàm truy vấn đọc từ model marts, bọc bằng `st.cache_data`.",
      "Thêm 3 biểu đồ: xu hướng theo ngày, so sánh theo vùng, và một bảng top 10.",
      "Thêm một bộ lọc (khoảng ngày hoặc vùng) bằng widget của Streamlit.",
      "Kiểm tra nhãn trục, đơn vị, tiêu đề; chụp ảnh màn hình cho README."
    ],
    out: "Dashboard Streamlit chạy cục bộ với 3 biểu đồ và 1 bộ lọc, đọc từ bảng đã biến đổi bằng dbt."
  },
  22: {
    goal: "Nối toàn bộ thành pipeline chạy bằng một lệnh và viết README giải thích luồng dữ liệu cùng lý do thiết kế.",
    learn: [
      { t: "Chạy một lệnh", b: "Gom các bước vào một điểm vào như `Makefile` (`make run`) hoặc script: `docker compose up -d`, ingest, `dbt run`, `dbt test`. Pipeline tốt phải chạy lại nhiều lần mà không sinh dữ liệu trùng." },
      { t: "ELT so với ETL", b: "ETL biến đổi trước khi nạp; ELT nạp dữ liệu thô vào kho rồi biến đổi bằng SQL ngay trong kho (dbt). ELT hợp dự án này vì kho xử lý SQL mạnh, giữ được dữ liệu thô để chạy lại và dễ kiểm toán." },
      { t: "Đối chiếu và README", b: "Đối chiếu số dòng và tổng tiền giữa nguồn và đích để phát hiện sai lệch. README nên có sơ đồ luồng dữ liệu, cách chạy, và lý do cho từng lựa chọn (vì sao Postgres, vì sao ELT, vì sao chọn grain đó)." }
    ],
    refs: [],
    steps: [
      "Viết Makefile hoặc script chạy lần lượt: khởi động database, nạp dữ liệu, dbt run, dbt test.",
      "Chạy toàn bộ hai lần liên tiếp và kiểm tra số dòng cùng tổng tiền không đổi.",
      "Viết truy vấn đối chiếu số dòng giữa file nguồn và bảng fact.",
      "Vẽ sơ đồ luồng dữ liệu (Mermaid) và đưa vào README.",
      "Viết phần 'Lý do thiết kế' (ELT, grain, partition, test) rồi tự rà theo 3 tiêu chí hoàn thành của giai đoạn."
    ],
    out: "Repo dự án 2 có README đầy đủ, một lệnh chạy được từ dữ liệu thô tới dashboard và chạy lại không tạo dữ liệu trùng."
  }
});
