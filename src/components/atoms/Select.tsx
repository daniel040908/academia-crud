import type { SelectHTMLAttributes } from "react";
interface Props extends SelectHTMLAttributes<HTMLSelectElement> { label: string; options: string[]; }
export function Select({ label, id, options, ...props }: Props) {
  return <div className="field"><label htmlFor={id}>{label}</label><select id={id} {...props}><option value="">Selecione...</option>{options.map(o => <option key={o}>{o}</option>)}</select></div>;
}