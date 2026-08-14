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

import { api, getToken } from "./services/api";

import type {
  Attendance,
  AttendanceFormData,
  Instructor,
  InstructorFormData,
  Plan,
  PlanFormData,
  Student,
  StudentFormData,
  Workout,
  WorkoutFormData,
} from "./types/academia";

import type { Dispatch, SetStateAction } from "react";

type Page =
  | "dashboard"
  | "students"
  | "plans"
  | "instructors"
  | "workouts"
  | "attendance";

function App() {
  const [authenticated, setAuthenticated] = useState<boolean>(
    Boolean(getToken())
  );

  const [page, setPage] = useState<Page>("dashboard");

  const [students, setStudents] = useState<Student[]>([]);
  const [plans, setPlans] = useState<Plan[]>([]);
  const [instructors, setInstructors] = useState<Instructor[]>([]);
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [attendance, setAttendance] = useState<Attendance[]>([]);

  const [editingStudent, setEditingStudent] =
    useState<Student | null>(null);

  const [editingPlan, setEditingPlan] =
    useState<Plan | null>(null);

  const [editingInstructor, setEditingInstructor] =
    useState<Instructor | null>(null);

  const [editingWorkout, setEditingWorkout] =
    useState<Workout | null>(null);

  /*
   * Quantidade de alunos ativos
   */
  const activeStudents = useMemo(() => {
    return students.filter(
      (student) => student.status === "Ativo"
    ).length;
  }, [students]);

  /*
   * Carregar dados da API
   */
  useEffect(() => {
    if (!authenticated) {
      return;
    }

    async function loadData() {
      try {
        const [
          plansData,
          instructorsData,
          studentsData,
          workoutsData,
          attendanceData,
        ] = await Promise.all([
          api.list<any>("planos"),
          api.list<any>("instrutores"),
          api.list<any>("alunos"),
          api.list<any>("treinos"),
          api.list<any>("frequencias"),
        ]);

        /*
         * PLANOS
         */
        setPlans(
          plansData.map((plan: any) => ({
            id: String(plan.id),
            name: plan.nome,
            duration: plan.duracao,
            price: Number(plan.preco),
          }))
        );

        /*
         * INSTRUTORES
         */
        setInstructors(
          instructorsData.map((instructor: any) => ({
            id: String(instructor.id),
            name: instructor.nome,
            specialty: instructor.especialidade,
            phone: instructor.telefone || "",
          }))
        );

        /*
         * ALUNOS
         */
        setStudents(
          studentsData.map((student: any) => ({
            id: String(student.id),
            name: student.nome,
            email: student.email,
            phone: student.telefone || "",
            plan: student.plano?.nome || "",
            status: student.status || "Ativo",
          }))
        );

        /*
         * TREINOS
         */
        setWorkouts(
          workoutsData.map((workout: any) => ({
            id: String(workout.id),
            studentId: String(workout.alunoId),
            instructorId: String(workout.instrutorId),
            name: workout.nome,
            objective: workout.objetivo || "",
          }))
        );

        /*
         * FREQUÊNCIAS
         */
        setAttendance(
          attendanceData.map((item: any) => ({
            id: String(item.id),
            studentId: String(item.alunoId),
            date: item.data
              ? String(item.data).slice(0, 10)
              : "",
            time: item.horario || "",
          }))
        );
      } catch (error) {
        console.error("Erro ao carregar dados:", error);
        alert("Erro ao carregar os dados da academia.");
      }
    }

    loadData();
  }, [authenticated]);

  /*
   * SALVAR ALUNO
   */
  async function saveStudent(data: StudentFormData) {
    const plan = plans.find(
      (item) => item.name === data.plan
    );

    if (!plan) {
      alert("Cadastre um plano antes de cadastrar o aluno.");
      return;
    }

    try {
      if (editingStudent) {
        await api.update(
          "alunos",
          editingStudent.id,
          {
            nome: data.name,
            email: data.email,
            telefone: data.phone,
            planoId: Number(plan.id),
            status: data.status,
          }
        );

        setStudents((items) =>
          items.map((student) =>
            student.id === editingStudent.id
              ? {
                  ...student,
                  ...data,
                }
              : student
          )
        );

        setEditingStudent(null);
      } else {
        const response = await api.create<any>(
          "alunos",
          {
            nome: data.name,
            email: data.email,
            telefone: data.phone,
            planoId: Number(plan.id),
            status: data.status,
          }
        );

        setStudents((items) => [
          ...items,
          {
            id: String(response.id),
            ...data,
          },
        ]);
      }
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Erro ao salvar aluno."
      );
    }
  }

  /*
   * SALVAR PLANO
   */
  async function savePlan(data: PlanFormData) {
    try {
      if (editingPlan) {
        await api.update(
          "planos",
          editingPlan.id,
          {
            nome: data.name,
            duracao: data.duration,
            preco: data.price,
          }
        );

        setPlans((items) =>
          items.map((plan) =>
            plan.id === editingPlan.id
              ? {
                  ...plan,
                  ...data,
                }
              : plan
          )
        );

        setEditingPlan(null);
      } else {
        const response = await api.create<any>(
          "planos",
          {
            nome: data.name,
            duracao: data.duration,
            preco: data.price,
          }
        );

        setPlans((items) => [
          ...items,
          {
            id: String(response.id),
            ...data,
          },
        ]);
      }
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Erro ao salvar plano."
      );
    }
  }

  /*
   * SALVAR INSTRUTOR
   */
  async function saveInstructor(
    data: InstructorFormData
  ) {
    try {
      if (editingInstructor) {
        await api.update(
          "instrutores",
          editingInstructor.id,
          {
            nome: data.name,
            especialidade: data.specialty,
            telefone: data.phone,
          }
        );

        setInstructors((items) =>
          items.map((instructor) =>
            instructor.id === editingInstructor.id
              ? {
                  ...instructor,
                  ...data,
                }
              : instructor
          )
        );

        setEditingInstructor(null);
      } else {
        const response = await api.create<any>(
          "instrutores",
          {
            nome: data.name,
            especialidade: data.specialty,
            telefone: data.phone,
          }
        );

        setInstructors((items) => [
          ...items,
          {
            id: String(response.id),
            ...data,
          },
        ]);
      }
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Erro ao salvar instrutor."
      );
    }
  }

  /*
   * SALVAR TREINO
   */
  async function saveWorkout(
    data: WorkoutFormData
  ) {
    try {
      const body = {
        nome: data.name,
        objetivo: data.objective,
        alunoId: Number(data.studentId),
        instrutorId: Number(data.instructorId),
      };

      if (editingWorkout) {
        await api.update(
          "treinos",
          editingWorkout.id,
          body
        );

        setWorkouts((items) =>
          items.map((workout) =>
            workout.id === editingWorkout.id
              ? {
                  ...workout,
                  ...data,
                }
              : workout
          )
        );

        setEditingWorkout(null);
      } else {
        const response = await api.create<any>(
          "treinos",
          body
        );

        setWorkouts((items) => [
          ...items,
          {
            id: String(response.id),
            ...data,
          },
        ]);
      }
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Erro ao salvar treino."
      );
    }
  }

  /*
   * SALVAR FREQUÊNCIA
   */
  async function saveAttendance(
    data: AttendanceFormData
  ) {
    try {
      const response = await api.create<any>(
        "frequencias",
        {
          alunoId: Number(data.studentId),
          data: data.date,
          horario: data.time,
        }
      );

      setAttendance((items) => [
        ...items,
        {
          id: String(response.id),
          ...data,
        },
      ]);
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Erro ao salvar frequência."
      );
    }
  }

  /*
   * EXCLUIR REGISTRO
   */
  async function remove<T extends { id: string }>(
    resource: string,
    setter: Dispatch<SetStateAction<T[]>>,
    id: string,
    message: string
  ) {
    const confirmed = window.confirm(message);

    if (!confirmed) {
      return;
    }

    try {
      await api.remove(resource, id);

      setter((items) =>
        items.filter((item) => item.id !== id)
      );
    } catch (error) {
      console.error(error);

      alert(
        error instanceof Error
          ? error.message
          : "Erro ao excluir."
      );
    }
  }

  /*
   * LOGIN
   */
  if (!authenticated) {
    return (
      <Login
        onLogin={() => setAuthenticated(true)}
      />
    );
  }

  /*
   * CONTEÚDO DAS PÁGINAS
   */
  let content: React.ReactNode;

  switch (page) {
    case "dashboard":
      content = (
        <Dashboard
          students={students}
          plans={plans}
          instructors={instructors}
          workouts={workouts}
          attendance={attendance}
        />
      );
      break;

    case "students":
      content = (
        <>
          <StudentForm
            editingStudent={editingStudent}
            plans={plans}
            onSave={saveStudent}
            onCancel={() => setEditingStudent(null)}
          />

          <StudentList
            students={students}
            onEdit={setEditingStudent}
            onDelete={(id) =>
              remove(
                "alunos",
                setStudents,
                id,
                "Excluir este aluno?"
              )
            }
          />
        </>
      );
      break;

    case "plans":
      content = (
        <>
          <PlanForm
            editingPlan={editingPlan}
            onSave={savePlan}
            onCancel={() => setEditingPlan(null)}
          />

          <PlanList
            plans={plans}
            onEdit={setEditingPlan}
            onDelete={(id) =>
              remove(
                "planos",
                setPlans,
                id,
                "Excluir este plano?"
              )
            }
          />
        </>
      );
      break;

    case "instructors":
      content = (
        <>
          <InstructorForm
            editingInstructor={editingInstructor}
            onSave={saveInstructor}
            onCancel={() =>
              setEditingInstructor(null)
            }
          />

          <InstructorList
            instructors={instructors}
            onEdit={setEditingInstructor}
            onDelete={(id) =>
              remove(
                "instrutores",
                setInstructors,
                id,
                "Excluir este instrutor?"
              )
            }
          />
        </>
      );
      break;

    case "workouts":
      content = (
        <>
          <WorkoutForm
            editingWorkout={editingWorkout}
            students={students}
            instructors={instructors}
            onSave={saveWorkout}
            onCancel={() =>
              setEditingWorkout(null)
            }
          />

          <WorkoutList
            workouts={workouts}
            students={students}
            instructors={instructors}
            onEdit={setEditingWorkout}
            onDelete={(id) =>
              remove(
                "treinos",
                setWorkouts,
                id,
                "Excluir este treino?"
              )
            }
          />
        </>
      );
      break;

    case "attendance":
      content = (
        <>
          <AttendanceForm
            students={students}
            onSave={saveAttendance}
          />

          <AttendanceList
            attendance={attendance}
            students={students}
            onDelete={(id) =>
              remove(
                "frequencias",
                setAttendance,
                id,
                "Excluir este registro de frequência?"
              )
            }
          />
        </>
      );
      break;

    default:
      content = null;
  }

  return (
    <div className="app">
      <Header activeStudents={activeStudents} />

      <div className="layout">
        <Sidebar
          page={page}
          onNavigate={(p: string) => setPage(p as Page)}
        />

        <main className="main-content">
          {content}
        </main>
      </div>
    </div>
  );
}

export default App;