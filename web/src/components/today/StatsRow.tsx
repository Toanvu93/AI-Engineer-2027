interface StatProps {
  done: number;
  total: number;
  label: string;
}

function Stat({ done, total, label }: StatProps) {
  return (
    <div className="stat">
      <b className="num">
        {done}
        <small>/{total}</small>
      </b>
      <span>{label}</span>
    </div>
  );
}

interface StatsRowProps {
  weeks: { done: number; total: number };
  topics: { done: number; total: number };
  skills: { done: number; total: number };
}

/** Ba số liệu tóm tắt: tuần xong, chủ đề nắm, kỹ năng. */
export function StatsRow({ weeks, topics, skills }: StatsRowProps) {
  return (
    <section className="stats">
      <Stat {...weeks} label="Tuần xong" />
      <Stat {...topics} label="Chủ đề nắm" />
      <Stat {...skills} label="Kỹ năng" />
    </section>
  );
}
