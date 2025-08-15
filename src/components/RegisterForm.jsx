import { useState } from 'react';
import { useAuth } from '../hooks/useAuth';

export default function RegisterForm() {
  const { register } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    const res = register(email, password);
    if (!res.ok) setError(res.message);
  };

  return (
    <form onSubmit={onSubmit} className="card" aria-label="Register form">
      <h3 style={{ marginTop: 0 }}>Create account</h3>
      {error && <div className="badge" style={{ borderColor: 'var(--red)', color: 'var(--red)' }}>{error}</div>}
      <div className="grid">
        <input className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input className="input" type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      </div>
      <div style={{ display: 'flex', gap: '.75rem', marginTop: '1rem' }}>
        <button className="btn" type="submit">Register</button>
      </div>
    </form>
  );
}