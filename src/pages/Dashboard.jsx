import { useAuth } from '../hooks/useAuth';

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <div className="container" style={{ marginTop: '1rem' }}>
      <div className="card">
        <h3 style={{ marginTop: 0 }}>Hi {user?.email || 'guest'} 👋</h3>
        <p className="subtitle">This is your dashboard. In a real app, your jobs, credits, and machine stats would appear here.</p>
        <div className="grid grid-3" style={{ marginTop: '1rem' }}>
          <div className="card"><div className="kicker">Jobs</div><div className="title" style={{ fontSize: '1.5rem' }}>0</div></div>
          <div className="card"><div className="kicker">Credits</div><div className="title" style={{ fontSize: '1.5rem' }}>—</div></div>
          <div className="card"><div className="kicker">Avg. Render Time</div><div className="title" style={{ fontSize: '1.5rem' }}>—</div></div>
        </div>
      </div>
    </div>
  );
}