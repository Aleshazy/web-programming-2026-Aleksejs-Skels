type StatTone = 'neutral' | 'positive' | 'danger';

interface StatCardProps {
  index: string;
  label: string;
  value: string;
  note: string;
  tone?: StatTone;
}

const toneClasses: Record<StatTone, string> = {
  neutral: 'text-muted',
  positive: 'text-brand-green',
  danger: 'text-brand-red',
};

function StatCard({ index, label, value, note, tone = 'neutral' }: StatCardProps) {
  return (
    <article className="stat-card">
      <div className="stat-icon">{index}</div>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
        <span className={`trend ${toneClasses[tone]}`}>{note}</span>
      </div>
    </article>
  );
}

export default StatCard;