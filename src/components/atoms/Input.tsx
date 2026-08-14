import type { InputHTMLAttributes } from "react";
interface Props extends InputHTMLAttributes<HTMLInputElement> { label: string; }
export function Input({ label, id, ...props }: Props) {
  return <div className="field"><label htmlFor={id}>{label}</label><input id={id} {...props} /></div>;
}