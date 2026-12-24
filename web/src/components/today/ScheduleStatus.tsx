import type { ScheduleInfo } from '../../lib/progress';

/** Câu mô tả tiến độ so với lịch: chưa đến ngày bắt đầu, chậm, trước hoặc đúng lịch. */
export function ScheduleStatus({ info }: { info: ScheduleInfo }) {
  if (info.kind === 'pre') {
    return (
      <>
        Bắt đầu theo lịch sau <b>{info.days} ngày</b> ({info.start.toLocaleDateString('vi-VN')})
      </>
    );
  }
  const head = (
    <>
      Theo lịch đang là tuần <b>{info.cur}</b> ·{' '}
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
