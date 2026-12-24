import { parseDate } from '@/lib/progress';
import { ConfirmButton } from '@/components/ui/ConfirmButton';

interface ScheduleSettingsProps {
  start: string;
  onStartChange: (date: string) => void;
  onReset: () => void;
}

/** Chọn ngày bắt đầu tuần 1 và xóa toàn bộ tiến độ (có hỏi lại). */
export function ScheduleSettings({ start, onStartChange, onReset }: ScheduleSettingsProps) {
  return (
    <section className="card sched">
      <h2>Lịch học</h2>
      <p className="sub">
        Ngày bắt đầu dùng để so tiến độ của bạn với lịch 52 tuần. Lỡ tuần thì bỏ mục tùy chọn và đi
        tiếp, không học bù.
      </p>
      <div className="field">
        <label htmlFor="start-date">Ngày bắt đầu tuần 1</label>
        <input
          id="start-date"
          type="date"
          value={start}
          onChange={(e) => {
            if (parseDate(e.target.value)) {
              onStartChange(e.target.value);
            }
          }}
        />
      </div>
      <div className="row-actions">
        <ConfirmButton
          label="Xóa tiến độ"
          confirmLabel="Bấm lần nữa để xóa toàn bộ tiến độ"
          cancelLabel="Giữ lại"
          onConfirm={onReset}
        />
      </div>
    </section>
  );
}
