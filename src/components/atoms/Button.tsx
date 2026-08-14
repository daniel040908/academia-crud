import type { ButtonHTMLAttributes, ReactNode } from "react";
interface Props extends ButtonHTMLAttributes<HTMLButtonElement> { children: ReactNode; variant?: "primary" | "secondary" | "danger"; }
export function Button({ children, variant = "primary", ...props }: Props) {
  return <button className={`button button-${variant}`} {...props}>{children}</button>;
}