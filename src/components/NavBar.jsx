import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function NavBar() {
  const { user, logout } = useAuth();

  return (
    <nav className="nav">
      <div className="nav-inner container">
        <Link to="/" className="logo" aria-label="blend:it home">
          <img src="/src/assets/logo.svg" width="28" height="28" alt="blend:it logo" />
          <span className="blend">blend</span>
          <span className="mark">:</span>
          <span className="it">it</span>
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: '.75rem' }}>
          <NavLink to="/" className={({isActive}) => `badge ${isActive ? 'active' : ''}`}>Home</NavLink>
          <NavLink to="/render" className={({isActive}) => `badge ${isActive ? 'active' : ''}`}>Render</NavLink>
          <NavLink to="/community" className={({isActive}) => `badge ${isActive ? 'active' : ''}`}>Community</NavLink>
          <NavLink to="/dashboard" className={({isActive}) => `badge ${isActive ? 'active' : ''}`}>Dashboard</NavLink>
          {user ? (
            <button className="btn" onClick={logout} title="Logout">Logout</button>
          ) : (
            <NavLink to="/auth" className={({isActive}) => `btn ${isActive ? 'active' : ''}`}>Login</NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}