export default function WorkerCard({ worker }) {
  return (
    <div className="card" aria-label={`Worker ${worker.name}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h4 style={{ margin: 0 }}>{worker.name}</h4>
          <p className="subtitle" style={{ marginTop: '.35rem' }}>
            CPU: {worker.cpu} • GPU: {worker.gpu} • RAM: {worker.ram}GB
          </p>
        </div>
        <span className="badge">Weight {worker.weight}</span>
      </div>
      {typeof worker.frames === 'number' && (
        <div style={{ marginTop: '.75rem' }} className="grid">
          <div className="badge">Assigned Frames: {worker.frames}</div>
        </div>
      )}
    </div>
  );
}