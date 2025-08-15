import { useRef, useState } from 'react';

export default function DragDropUpload({ onFile }) {
  const [active, setActive] = useState(false);
  const inputRef = useRef();

  const onDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.name.endsWith('.blend')) {
      onFile(file);
    } else if (file) {
      alert('Please drop a .blend file');
    }
  };

  const onBrowse = (e) => {
    const file = e.target.files?.[0];
    if (file && file.name.endsWith('.blend')) onFile(file);
    else if (file) alert('Please select a .blend file');
  };

  return (
    <div
      className={`drag-area ${active ? 'active' : ''}`}
      onDragOver={(e) => { e.preventDefault(); setActive(true); }}
      onDragLeave={() => setActive(false)}
      onDrop={onDrop}
      role="region"
      aria-label="Drag and drop .blend file here"
    >
      <h3 style={{ marginTop: 0 }}>Upload your Blender project</h3>
      <p className="subtitle">Drag & drop a <strong>.blend</strong> file here, or browse.</p>
      <div style={{ display: 'flex', gap: '.75rem', justifyContent: 'center', marginTop: '.75rem' }}>
        <button className="btn" onClick={() => inputRef.current?.click()}>Browse File</button>
        <input
          ref={inputRef}
          type="file"
          accept=".blend"
          onChange={onBrowse}
          hidden
        />
        <span className="badge">Max 1 file</span>
      </div>
    </div>
  );
}