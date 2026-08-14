import { useState } from 'react';
import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import { api } from '../../services/api';

export function Login({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('admin@academia.com');
  const [senha, setSenha] = useState('admin123');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErro(''); setLoading(true);
    try { const result = await api.login(email, senha); localStorage.setItem('academia-token', result.token); localStorage.setItem('academia-user', JSON.stringify(result.usuario)); onLogin(); }
    catch (err) { setErro(err instanceof Error ? err.message : 'Falha no login.'); }
    finally { setLoading(false); }
  }
  return <main className="login-page"><section className="login-card"><div className="login-logo">🏋️</div><p className="eyebrow">ACADEMIA MANAGER</p><h1>Entrar</h1><p>Acesse o painel de gerenciamento.</p><form onSubmit={submit}><Input id="email" label="E-mail" type="email" value={email} onChange={e=>setEmail(e.target.value)} /><Input id="senha" label="Senha" type="password" value={senha} onChange={e=>setSenha(e.target.value)} />{erro&&<div className="login-error">{erro}</div>}<Button type="submit" disabled={loading}>{loading?'Entrando...':'Entrar'}</Button></form><small>Usuário inicial: admin@academia.com / admin123</small></section></main>;
}
