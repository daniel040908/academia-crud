const items = [
  ["dashboard", "📊", "Dashboard"], ["students", "👥", "Alunos"], ["plans", "💳", "Planos"],
  ["instructors", "🧑‍🏫", "Instrutores"], ["workouts", "🏋️", "Treinos"], ["attendance", "✅", "Frequência"]
];
export function Sidebar({ page, onNavigate }: { page: string; onNavigate: (p: string) => void }) {
  return <aside className="sidebar"><h2>Menu</h2>{items.map(([id, icon, label]) =>
    <button key={id} className={page === id ? "nav active" : "nav"} onClick={() => onNavigate(id)}>{icon} {label}</button>
  )}</aside>;
}