export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  plan: string;
  status: "Ativo" | "Inativo";
}

export interface Plan {
  id: string;
  name: string;
  duration: number;
  price: number;
}

export interface Instructor {
  id: string;
  name: string;
  specialty: string;
  phone: string;
}

export interface Workout {
  id: string;
  studentId: string;
  instructorId: string;
  name: string;
  objective: string;
}

export interface Attendance {
  id: string;
  studentId: string;
  date: string;
  time: string;
}

export type StudentFormData = Omit<Student, "id">;
export type PlanFormData = Omit<Plan, "id">;
export type InstructorFormData = Omit<Instructor, "id">;
export type WorkoutFormData = Omit<Workout, "id">;
export type AttendanceFormData = Omit<Attendance, "id">;