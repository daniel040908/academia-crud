declare global {
  interface ImportMetaEnv {
    readonly VITE_API_URL?: string;
  }
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

export function getToken() { return localStorage.getItem('academia-token'); }
export function logout() { localStorage.removeItem('academia-token'); localStorage.removeItem('academia-user'); }

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const headers = new Headers(options.headers);
  headers.set('Content-Type', 'application/json');
  const token = getToken();
  if (token) headers.set('Authorization', `Bearer ${token}`);
  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.erro || 'Erro na API.');
  }
  if (response.status === 204) return undefined as T;
  return response.json();
}

export const api = {
  login: (email: string, senha: string) => request<{token:string;usuario:{id:number;nome:string;email:string;perfil:string}}>('/auth/login', {method:'POST', body:JSON.stringify({email,senha})}),
  list: <T>(resource: string) => request<T[]>(`/${resource}`),
  create: <T>(resource: string, data: unknown) => request<T>(`/${resource}`, {method:'POST', body:JSON.stringify(data)}),
  update: <T>(resource: string, id: string, data: unknown) => request<T>(`/${resource}/${id}`, {method:'PUT', body:JSON.stringify(data)}),
  remove: (resource: string, id: string) => request<void>(`/${resource}/${id}`, {method:'DELETE'}),
};
