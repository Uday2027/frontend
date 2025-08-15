import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container" style={{ marginTop: '1rem' }}>
      <div className="card">
        <span className="kicker">Distributed Rendering</span>
        <h1 className="title">Power up your Blender renders with <span style={{ color: 'var(--brand-orange)' }}>blend</span><span className="mark">:</span><span style={{ color: 'var(--brand-orange)' }}>it</span></h1>
        <p className="subtitle">Drag & drop your .blend file, and we’ll distribute frames across the best available worker machines based on their configuration.</p>
        <div style={{ display: 'flex', gap: '.75rem', marginTop: '1rem' }}>
          <Link to="/render" className="btn">Start Rendering</Link>
          <Link to="/community" className="btn ghost">Join Community</Link>
        </div>
      </div>

      <div className="grid grid-3" style={{ marginTop: '1rem' }}>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Smart Distribution</h3>
          <p className="subtitle">Weighted assignment by CPU/GPU power & RAM to maximize throughput.</p>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Simple & Fast</h3>
          <p className="subtitle">Just drop your .blend file and set total frames. We handle the rest.</p>
        </div>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Community-Driven</h3>
          <p className="subtitle">Ask questions, find collaborators, and share tips in the community.</p>
        </div>
      </div>
    </div>
  );
}