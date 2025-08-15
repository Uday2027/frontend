import { useEffect, useRef, useState } from 'react';
import { useAuth } from '../hooks/useAuth';

function useLocalChat(key = 'blendit:chat') {
  const [msgs, setMsgs] = useState(() => {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(msgs)); }, [key, msgs]);
  return [msgs, setMsgs];
}

export default function Community() {
  const { user } = useAuth();
  const [msgs, setMsgs] = useLocalChat();
  const [text, setText] = useState('');
  const endRef = useRef();

  const send = () => {
    if (!text.trim()) return;
    const m = { id: crypto.randomUUID(), by: user?.email || 'guest', text: text.trim(), at: Date.now() };
    setMsgs(prev => [...prev, m]);
    setText('');
    setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 0);
  };

  return (
    <div className="container" style={{ marginTop: '1rem' }}>
      <div className="card" style={{ height: '70vh', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ marginTop: 0 }}>Community</h3>
          <span className="badge">Online ~ {Math.max(3, Math.min(50, msgs.length + 3))}</span>
        </div>
        <div style={{ flex: 1, overflow: 'auto', border: '1px solid var(--border)', borderRadius: 12, padding: '.75rem', background: '#101113' }}>
          {msgs.length === 0 && <p className="subtitle">No messages yet. Say hi 👋</p>}
          {msgs.map(m => (
            <div key={m.id} style={{ marginBottom: '.6rem' }}>
              <div className="kicker" style={{ color: 'var(--brand-orange)' }}>{m.by}</div>
              <div>{m.text}</div>
              <div className="subtitle" style={{ fontSize: '.8rem' }}>{new Date(m.at).toLocaleString()}</div>
            </div>
          ))}
          <div ref={endRef} />
        </div>
        <div style={{ display: 'flex', gap: '.5rem', marginTop: '.75rem' }}>
          <input className="input" placeholder="Share tips, ask for help, find collaborators…" value={text} onChange={e => setText(e.target.value)} onKeyDown={e => e.key==='Enter' && send()} />
          <button className="btn" onClick={send}>Send</button>
        </div>
      </div>
    </div>
  );
}