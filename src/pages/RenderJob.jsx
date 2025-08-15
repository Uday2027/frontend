import { useMemo, useState } from 'react';
import DragDropUpload from '../components/DragDropUpload';
import WorkerGrid from '../components/WorkerGrid';
import { distributeFrames, workers as baseWorkers } from '../utils/fakeApi';

export default function RenderJob() {
  const [file, setFile] = useState(null);
  const [frames, setFrames] = useState(120);
  const [assignment, setAssignment] = useState(null);

  const fileInfo = useMemo(() => {
    if (!file) return null;
    const sizeMB = (file.size / (1024 * 1024)).toFixed(2);
    return { name: file.name, sizeMB };
  }, [file]);

  const onDistribute = () => {
    if (!file) return alert('Please upload a .blend file first');
    if (!frames || frames < 1) return alert('Total frames must be at least 1');
    const result = distributeFrames(Number(frames));
    setAssignment(result);
  };

  return (
    <div className="container" style={{ marginTop: '1rem' }}>
      <div className="grid grid-2">
        <div className="card">
          <DragDropUpload onFile={setFile} />
          {fileInfo && (
            <div style={{ marginTop: '1rem' }}>
              <div className="badge">Selected: {fileInfo.name} • {fileInfo.sizeMB} MB</div>
            </div>
          )}
          <hr className="hr" />
          <div className="grid">
            <label>
              <div className="kicker">Total Frames</div>
              <input className="input" type="number" min="1" value={frames} onChange={e => setFrames(e.target.value)} />
            </label>
          </div>
          <div style={{ display: 'flex', gap: '.75rem', marginTop: '1rem' }}>
            <button className="btn" onClick={onDistribute}>Distribute Frames</button>
            <button className="btn ghost" onClick={() => { setAssignment(null); setFile(null); }}>Reset</button>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginTop: 0 }}>Workers</h3>
          <p className="subtitle">Current pool of rendering workers.</p>
          <WorkerGrid items={assignment || baseWorkers} />
        </div>
      </div>

      {assignment && (
        <div className="card" style={{ marginTop: '1rem' }}>
          <h3 style={{ marginTop: 0 }}>Assignment Summary</h3>
          <ul className="list">
            {assignment.map(w => (
              <li key={w.id}>{w.name}: <strong>{w.frames}</strong> frames</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}