const R = 34;
const C = 2 * Math.PI * R;

/** Vòng tiến độ tròn, `percent` từ 0 đến 100. */
export function Ring({ percent }: { percent: number }) {
  return (
    <div className="ring" role="img" aria-label={`Hoàn thành ${String(percent)} phần trăm`}>
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r={R} className="rt" />
        <circle
          cx="40"
          cy="40"
          r={R}
          className="rp"
          strokeDasharray={`${((C * percent) / 100).toFixed(1)} ${C.toFixed(1)}`}
        />
      </svg>
      <b className="num">
        {percent}
        <small>%</small>
      </b>
    </div>
  );
}
