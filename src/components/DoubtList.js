import React, { useEffect, useState } from 'react';
import api from '../api.js';
import DoubtForm from './DoubtForm.js';

export default function DoubtList() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const role = localStorage.getItem('role');

  const load = async () => { try { const d = await api.getDoubts(); setItems(d || []); } catch (e) { console.error(e); } };
  useEffect(() => load(), []);

  return (
    <div className="container grid">
      <div className="card">
        <h3>Doubts</h3>
        <div className="list">
          {items.map(d => (
            <div className="item" key={d.id}>
              <div>
                <h4>{d.subject}</h4>
                <p className="muted">{d.question}</p>
              </div>
              <div className="controls">
                {role === 'TEACHER' && <button className="small" onClick={() => setEditing(d)}>Answer</button>}
                {role === 'TEACHER' && <button className="small" onClick={() => { if (window.confirm('Delete?')) api.deleteDoubt(d.id).then(load); }}>Delete</button>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>{editing ? 'Respond' : 'New Doubt'}</h3>
        <DoubtForm initial={editing} onSaved={() => { setEditing(null); load(); }} />
      </div>
    </div>
  );
}
