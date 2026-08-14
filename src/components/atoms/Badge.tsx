export function Badge({ children, type = "default" }: { children: string; type?: "default" | "success" | "warning" }) {
  return <span className={`badge badge-${type}`}>{children}</span>;
}