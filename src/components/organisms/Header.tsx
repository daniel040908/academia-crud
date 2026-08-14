export function Header({ activeStudents }: { activeStudents: number }) {
  return <header className="header"><div><p className="eyebrow">GESTÃO • REACT + TYPESCRIPT</p><h1>🏋️ Academia Manager</h1><p>Controle sua academia de forma simples e organizada.</p></div><div className="header-user"><strong>{activeStudents}</strong><span>alunos ativos</span></div></header>;
}