import { useState } from "react";
import { Ring } from "../components/Ring";
import { RichText } from "../components/RichText";
import { WeekStrip } from "../components/WeekStrip";
import { ROADMAP } from "../data/roadmap";
import { WEEK_DETAILS } from "../data/weekDetails";
import { countKnow } from "../lib/know";
import {
  countWeeks,
  nextWeek,
  parseDate,
  scheduleInfo,
  type Progress,
  type ScheduleInfo,
} from "../lib/progress";
import { phaseStyle } from "../lib/ui";
import type { Phase } from "../types";

const TOTAL = ROADMAP.weeks.length;

interface TodayViewProps {
  progress: Progress;
  setDone: (id: string, value: boolean) => void;
  setStart: (date: string) => void;
  reset: () => void;
  onOpenWeek: (week: number) => void;
  /** Thời điểm hiện tại; mặc định là bây giờ (cho phép test cố định ngày). */
  now?: Date;
}

const phaseOf = (w: number): Phase | undefined =>
  ROADMAP.phases.find((p) => w >= p.weeks[0] && w <= p.weeks[1]);

function Schedule({ info }: { info: ScheduleInfo }) {
  if (info.kind === "pre") {
    return (
      <>
        Bắt đầu theo lịch sau <b>{info.days} ngày</b> ({info.start.toLocaleDateString("vi-VN")})
      </>
    );
  }
  const head = (
    <>
      Theo lịch đang là tuần <b>{info.cur}</b> ·{" "}
    </>
  );
  if (info.diff > 0) {
    return (
      <>
        {head}
        <b>chậm {info.diff} tuần</b>, không cần học bù
      </>
    );
  }
  if (info.diff < 0) {
    return (
      <>
        {head}
        <b>trước lịch {-info.diff} tuần</b>
      </>
    );
  }
  return (
    <>
      {head}
      <b>đúng lịch</b>
    </>
  );
}

export function TodayView({ progress, setDone, setStart, reset, onOpenWeek, now }: TodayViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const next = nextWeek(progress, TOTAL);
  const weeksDone = ROADMAP.weeks.filter((w) => `w${String(w.w)}` in progress.done).length;
  const know = countKnow(progress);
  const info = scheduleInfo(progress, now ?? new Date(), TOTAL, next);
  const percent = Math.round((weeksDone / TOTAL) * 100);
  const week = next ? ROADMAP.weeks[next - 1] : undefined;
  const phase = next ? phaseOf(next) : undefined;
  const detail = next ? WEEK_DETAILS[next] : undefined;

  return (
    <>
      {week && phase ? (
        <section className="card hero" style={phaseStyle(phase.id)}>
          <Ring percent={percent} />
          <div className="eyebrow">Tuần tiếp theo</div>
          <div className="big num">
            Tuần {next}
            <span>/ {TOTAL}</span>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span className="tag">
              <i />
              Giai đoạn {phase.id} · {phase.name}
            </span>
            {week.opt ? <span className="tag opt">Tùy chọn</span> : null}
            <span className="tag opt">khoảng 2 giờ</span>
          </div>
          <h2>{week.t}</h2>
          <p>{week.d}</p>
          {detail ? (
            <div className="d-sec now">
              <h3>Việc cần làm tuần này</h3>
              <ol className="steps">
                {detail.steps.slice(0, 4).map((s) => (
                  <li key={s}>
                    <RichText text={s} />
                  </li>
                ))}
              </ol>
              {detail.steps.length > 4 ? (
                <p className="sub">và {detail.steps.length - 4} bước nữa trong phần hướng dẫn.</p>
              ) : null}
            </div>
          ) : null}
          {info ? (
            <div className="status">
              <span>
                <Schedule info={info} />
              </span>
            </div>
          ) : null}
          <div className="row-actions" style={{ marginTop: 4 }}>
            <button
              type="button"
              className="btn"
              onClick={() => {
                setDone(`w${String(next)}`, true);
              }}
            >
              Đánh dấu xong tuần này
            </button>
            {detail ? (
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  onOpenWeek(next);
                }}
              >
                Xem hướng dẫn
              </button>
            ) : null}
          </div>
        </section>
      ) : (
        <section className="card hero" style={phaseStyle(5)}>
          <div className="eyebrow">Hoàn thành</div>
          <div className="big num">
            {TOTAL}
            <span>/ {TOTAL} tuần</span>
          </div>
          <h2>Bạn đã đi hết lộ trình</h2>
          <p>
            Việc tiếp theo: hoàn thiện portfolio và luyện các câu hỏi system design về AI và data.
          </p>
        </section>
      )}

      <section className="card weeks">
        <h2>52 tuần</h2>
        <p className="sub">
          Mỗi ô là một tuần, màu theo giai đoạn ở chú thích bên dưới. Ô tô đặc là đã xong, ô có viền
          đậm là tuần tiếp theo. Chạm vào ô để mở tuần đó.
        </p>
        <WeekStrip progress={progress} next={next} onGoto={onOpenWeek} />
        <div className="legend">
          {ROADMAP.phases.map((p) => (
            <span key={p.id} style={phaseStyle(p.id)}>
              <i />
              {p.id}. {p.name}
            </span>
          ))}
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <b className="num">
            {weeksDone}
            <small>/{TOTAL}</small>
          </b>
          <span>Tuần xong</span>
        </div>
        <div className="stat">
          <b className="num">
            {know.done}
            <small>/{know.total}</small>
          </b>
          <span>Chủ đề nắm</span>
        </div>
        <div className="stat">
          <b className="num">
            {know.skillsDone}
            <small>/{know.skillsTotal}</small>
          </b>
          <span>Kỹ năng</span>
        </div>
      </section>

      <section className="card phases">
        <h2>Tiến độ theo giai đoạn</h2>
        <div className="bars">
          {ROADMAP.phases.map((p) => {
            const c = countWeeks(progress, p.weeks);
            const t = p.weeks[1] - p.weeks[0] + 1;
            return (
              <div key={p.id} style={phaseStyle(p.id)}>
                <div className="bar-head">
                  <span>
                    {p.id}. {p.name}
                  </span>
                  <span className="num">
                    {c}/{t} tuần
                  </span>
                </div>
                <div
                  className="bar"
                  role="progressbar"
                  aria-label={`Giai đoạn ${String(p.id)}`}
                  aria-valuemin={0}
                  aria-valuemax={t}
                  aria-valuenow={c}
                >
                  <div style={{ width: `${String(Math.round((c / t) * 100))}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="card sched">
        <h2>Lịch học</h2>
        <p className="sub">
          Ngày bắt đầu dùng để so tiến độ của bạn với lịch 52 tuần. Lỡ tuần thì bỏ mục tùy chọn và
          đi tiếp, không học bù.
        </p>
        <div className="field">
          <label htmlFor="start-date">Ngày bắt đầu tuần 1</label>
          <input
            id="start-date"
            type="date"
            value={progress.start}
            onChange={(e) => {
              if (parseDate(e.target.value)) setStart(e.target.value);
            }}
          />
        </div>
        <div className="row-actions">
          {confirmReset ? (
            <>
              <button
                type="button"
                className="btn warn"
                onClick={() => {
                  reset();
                  setConfirmReset(false);
                }}
              >
                Bấm lần nữa để xóa toàn bộ tiến độ
              </button>
              <button
                type="button"
                className="btn ghost"
                onClick={() => {
                  setConfirmReset(false);
                }}
              >
                Giữ lại
              </button>
            </>
          ) : (
            <button
              type="button"
              className="btn ghost"
              onClick={() => {
                setConfirmReset(true);
              }}
            >
              Xóa tiến độ
            </button>
          )}
        </div>
      </section>
    </>
  );
}
