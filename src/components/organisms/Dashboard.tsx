import { StatCard } from "../molecules/StatCard";
import type { Attendance, Instructor, Plan, Student, Workout } from "../../types/academia";
export function Dashboard({ students, plans, instructors, workouts, attendance }: {
  students: Student[]; plans: Plan[]; instructors: Instructor[]; workouts: Workout[]; attendance: Attendance[];
}) {
  return <section>
    <div className="page-title"><p className="eyebrow">VISÃO GERAL</p><h2>Dashboard</h2><p>Acompanhe os principais números da academia.</p></div>
    <div className="stats">
      <StatCard icon="👥" title="Alunos" value={students.length} />
      <StatCard icon="🟢" title="Alunos ativos" value={students.filter(s => s.status === "Ativo").length} />
      <StatCard icon="💳" title="Planos" value={plans.length} />
      <StatCard icon="🧑‍🏫" title="Instrutores" value={instructors.length} />
      <StatCard icon="🏋️" title="Treinos" value={workouts.length} />
      <StatCard icon="✅" title="Frequências" value={attendance.length} />
    </div>
    <div className="card welcome"><h3>Bem-vindo ao Academia Manager!</h3><p>Use o menu lateral para cadastrar alunos, planos, instrutores, treinos e controlar a frequência.</p></div>
  </section>;
}