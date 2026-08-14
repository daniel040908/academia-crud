import { useEffect, useState } from "react";
import { Button } from "../atoms/Button"; import { Input } from "../atoms/Input"; import { Select } from "../atoms/Select";
import type { Plan, Student, StudentFormData } from "../../types/academia";
const empty: StudentFormData = { name:"", email:"", phone:"", plan:"", status:"Ativo" };
export function StudentForm({ editingStudent, plans, onSave, onCancel }: { editingStudent: Student|null; plans: Plan[]; onSave:(d:StudentFormData)=>void; onCancel:()=>void }) {
 const [form,setForm]=useState<StudentFormData>(empty);
 useEffect(()=>setForm(editingStudent ? (({id,...x})=>x)(editingStudent) : empty),[editingStudent]);
 function change(e: React.ChangeEvent<HTMLInputElement|HTMLSelectElement>){setForm({...form,[e.target.name]:e.target.value})}
 function submit(e:React.FormEvent){e.preventDefault(); if(!form.name.trim()||!form.email.trim()||!form.plan){alert("Preencha nome, email e plano.");return} onSave({...form,name:form.name.trim()}); if(!editingStudent)setForm(empty)}
 return <section className="card form-card"><div className="card-heading"><p className="eyebrow">{editingStudent?"ATUALIZAÇÃO":"CADASTRO"}</p><h2>{editingStudent?"Editar aluno":"Novo aluno"}</h2></div><form onSubmit={submit}>
 <Input id="name" name="name" label="Nome completo" value={form.name} onChange={change} placeholder="Ex.: João Silva"/>
 <Input id="email" name="email" type="email" label="E-mail" value={form.email} onChange={change} placeholder="joao@email.com"/>
 <Input id="phone" name="phone" label="Telefone" value={form.phone} onChange={change} placeholder="(11) 99999-9999"/>
 <Select id="plan" name="plan" label="Plano" options={plans.map(p=>p.name)} value={form.plan} onChange={change}/>
 <Select id="status" name="status" label="Status" options={["Ativo","Inativo"]} value={form.status} onChange={change}/>
 <div className="form-actions"><Button type="submit">{editingStudent?"Salvar alterações":"Cadastrar aluno"}</Button>{editingStudent&&<Button type="button" variant="secondary" onClick={onCancel}>Cancelar</Button>}</div>
 </form></section>;
}