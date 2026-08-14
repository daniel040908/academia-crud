import { useEffect, useMemo, useState } from "react";
import { Header } from "./components/organisms/Header";
import { Sidebar } from "./components/organisms/Sidebar";
import { Dashboard } from "./components/organisms/Dashboard";
import { StudentForm } from "./components/organisms/StudentForm";
import { StudentList } from "./components/organisms/StudentList";
import { PlanForm } from "./components/organisms/PlanForm";
import { PlanList } from "./components/organisms/PlanList";
import { InstructorForm } from "./components/organisms/InstructorForm";
import { InstructorList } from "./components/organisms/InstructorList";
import { WorkoutForm } from "./components/organisms/WorkoutForm";
import { WorkoutList } from "./components/organisms/WorkoutList";
import { AttendanceForm } from "./components/organisms/AttendanceForm";
import { AttendanceList } from "./components/organisms/AttendanceList";
import { Login } from "./components/organisms/Login";
import { api, getToken, logout } from "./services/api";
import type {
  Attendance, AttendanceFormData, Instructor, InstructorFormData,
  Plan, PlanFormData, Student, StudentFormData, Workout, WorkoutFormData
} from "./types/academia";

const KEYS = {
  students: "academia-students",
  plans: "academia-plans",
  instructors: "academia-instructors",
  workouts: "academia-workouts",
  attendance: "academia-attendance",
};

function read<T>(key: string): T[] {
  try { return JSON.parse(localStorage.getItem(key) || "[]") as T[]; }
  catch { return []; }
}

function App() {
  const [authenticated, setAuthenticated] = useState(Boolean(getToken()));
  const [page, setPage] = useState("dashboard");
  const [students, setStudents] = useState<Student[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);

  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);
  const [editingInstructor, setEditingInstructor] = useState<Instructor | null>(null);
  const [editingWorkout, setEditingWorkout] = useState<Workout | null>(null);


  const activeStudents = useMemo(() => students.filter(s => s.status === "Ativo").length, [students]);

  useEffect(() => {
    if (!authenticated) return;
    Promise.all([api.list<any>("planos"), api.list<any>("instrutores"), api.list<any>("alunos"), api.list<any>("treinos"), api.list<any>("frequencias")])
      .then(([p, i, a, t, f]) => {
        setPlans(p.map(x => ({ id: String(x.id), name: x.nome, duration: x.duracao, price: Number(x.preco) })));
        setInstructors(i.map(x => ({ id: String(x.id), name: x.nome, specialty: x.especialidade, phone: x.telefone || "" })));
        setStudents(a.map(x => ({ id: String(x.id), name: x.nome, email: x.email, phone: x.telefone || "", plan: x.plano?.nome || "", status: x.status })));
        setWorkouts(t.map(x => ({ id: String(x.id), studentId: String(x.alunoId), instructorId: String(x.instrutorId), name: x.nome, objective: x.objetivo || "" })));
        setAttendance(f.map(x => ({ id: String(x.id), studentId: String(x.alunoId), date: String(x.data).slice(0,10), time: x.horario })));
      })
      .catch(err => console.error(err));
  }, [authenticated]);

  async function saveStudent(data: StudentFormData) {
    const plan = plans.find(p => p.name === data.plan);
    if (!plan) { alert("Cadastre um plano antes do aluno."); return; }
    try {
      if (editingStudent) { await api.update("alunos", editingStudent.id, { nome:data.name, email:data.email, telefone:data.phone, planoId:Number(plan.id), status:data.status }); setStudents(items => items.map(s => s.id === editingStudent.id ? {...s,...data} : s)); setEditingStudent(null); }
      else { const x = await api.create<any>("alunos", {nome:data.name,email:data.email,telefone:data.phone,planoId:Number(plan.id),status:data.status}); setStudents(items => [...items,{id:String(x.id),...data}]); }
    } catch(e) { alert(e instanceof Error ? e.message : "Erro ao salvar aluno."); }
  }

  async function savePlan(data: PlanFormData) {
    try { if (editingPlan) { await api.update("planos", editingPlan.id, {nome:data.name,duracao:data.duration,preco:data.price}); setPlans(items=>items.map(p=>p.id===editingPlan.id?{...p,...data}:p)); setEditingPlan(null); } else { const x=await api.create<any>("planos",{nome:data.name,duracao:data.duration,preco:data.price}); setPlans(items=>[...items,{id:String(x.id),...data}]); } } catch(e){alert(e instanceof Error?e.message:"Erro ao salvar plano.");}
  }

  async function saveInstructor(data: InstructorFormData) {
    try { if (editingInstructor) { await api.update("instrutores", editingInstructor.id,{nome:data.name,especialidade:data.specialty,telefone:data.phone}); setInstructors(items=>items.map(i=>i.id===editingInstructor.id?{...i,...data}:i)); setEditingInstructor(null); } else { const x=await api.create<any>("instrutores",{nome:data.name,especialidade:data.specialty,telefone:data.phone}); setInstructors(items=>[...items,{id:String(x.id),...data}]); } } catch(e){alert(e instanceof Error?e.message:"Erro ao salvar instrutor.");}
  }

  async function saveWorkout(data: WorkoutFormData) {
    try { if (editingWorkout) { await api.update("treinos",editingWorkout.id,{nome:data.name,objetivo:data.objective,alunoId:Number(data.studentId),instrutorId:Number(data.instructorId)}); setWorkouts(items=>items.map(w=>w.id===editingWorkout.id?{...w,...data}:w)); setEditingWorkout(null); } else { const x=await api.create<any>("treinos",{nome:data.name,objetivo:data.objective,alunoId:Number(data.studentId),instrutorId:Number(data.instructorId)}); setWorkouts(items=>[...items,{id:String(x.id),...data}]); } } catch(e){alert(e instanceof Error?e.message:"Erro ao salvar treino.");}
  }

  async function saveAttendance(data: AttendanceFormData) {
    try { const x=await api.create<any>("frequencias",{alunoId:Number(data.studentId),data:data.date,horario:data.time}); setAttendance(items=>[...items,{id:String(x.id),...data}]); } catch(e){alert(e instanceof Error?e.message:"Erro ao salvar frequência.");}
  }

  async function remove<T extends { id: string }>(resource: string, setter: React.Dispatch<React.SetStateAction<T[]>>, id: string, message: string) {
    if (!window.confirm(message)) return;
    try { await api.remove(resource,id); setter(items => items.filter(item => item.id !== id)); } catch(e) { alert(e instanceof Error ? e.message : "Erro ao excluir."); }
  }

  if (!authenticated) return <Login onLogin={() => setAuthenticated(true)} />;

  const content = {
    dashboard: <Dashboard students={students} plans={plans} instructors={instructors} workouts={workouts} attendance={attendance} />,
    students: <>
      <StudentForm editingStudent={editingStudent} plans={plans} onSave={saveStudent} onCancel={() => setEditingStudent(null)} />
      <StudentList students={students} onEdit={setEditingStudent} onDelete={id => remove("alunos", setStudents, id, "Excluir este aluno?")} />
    </>,
    plans: <>
      <PlanForm editingPlan={editingPlan} onSave={savePlan} onCancel={() => setEditingPlan(null)} />
      <PlanList plans={plans} onEdit={setEditingPlan} onDelete={id => remove("planos", setPlans, id, "Excluir este plano?")} />
    </>,
    instructors: <>
      <InstructorForm editingInstructor={editingInstructor} onSave={saveInstructor} onCancel={() => setEditingInstructor(null)} />
      <InstructorList instructors={instructors} onEdit={setEditingInstructor} onDelete={id => remove("instrutores", setInstructors, id, "Excluir este instrutor?")} />
    </>,
    workouts: <>
      <WorkoutForm editingWorkout={editingWorkout} students={students} instructors={instructors} onSave={saveWorkout} onCancel={() => setEditingWorkout(null)} />
      <WorkoutList workouts={workouts} students={students} instructors={instructors} onEdit={setEditingWorkout} onDelete={id => remove("treinos", setWorkouts, id, "Excluir este treino?")} />
    </>,
    attendance: <>
      <AttendanceForm students={students} onSave={saveAttendance} />
      <AttendanceList attendance={attendance} students={students} onDelete={id => remove("frequencias", setAttendance, id, "Excluir este registro de frequência?")} />
    </>,
  }[page as "dashboard" | "students" | "plans" | "instructors" | "workouts" | "attendance"];

  return (
    <div className="app">
      <Header activeStudents={activeStudents} />
      <div className="layout">
        <Sidebar page={page} onNavigate={setPage} />
        <main className="main-content">{content}</main>
      </div>
    </div>
  );
}

export default App;