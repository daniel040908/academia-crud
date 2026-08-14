export function StatCard({ icon, title, value }: { icon: string; title: string; value: string | number }) {
  return <div className="stat-card"><div className="stat-icon">{icon}</div><div><p>{title}</p><strong>{value}</strong></div></div>;
}