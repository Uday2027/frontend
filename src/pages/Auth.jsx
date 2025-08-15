import LoginForm from '../components/LoginForm';
import RegisterForm from '../components/RegisterForm';
import { useState } from 'react';

export default function Auth() {
  const [tab, setTab] = useState('login');
  return (
    <div className="container" style={{ marginTop: '1rem' }}>
      <div className="card">
        <div style={{ display: 'flex', gap: '.5rem', marginBottom: '1rem' }}>
          <button className={`btn ${tab==='login' ? '' : 'ghost'}`} onClick={() => setTab('login')}>Login</button>
          <button className={`btn ${tab==='register' ? '' : 'ghost'}`} onClick={() => setTab('register')}>Register</button>
        </div>
        {tab === 'login' ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  );
}