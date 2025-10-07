import React, { useEffect, useState } from 'react';
import api from '../api.js';
import AttendanceForm from './AttendanceForm.js';

export default function AttendanceList() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const role = localStorage.getItem('role');

  const load = async () => {
    try { const d = await api.getAttendance(); setItems(d || []); } catch (e) { console.error(e); }
  };
  useEffect(() => load(), []);

  return (
    <div className="container grid">
      <div className="card">
        <h3>Attendance</h3>
        <div className="list">
          {items.map(a => (
            <div className="item" key={a.id}>
              <div>
                <h4>{a.date}</h4>
                <p className="muted">User {a.userId} — {a.status}</p>
              </div>
              <div className="controls">
                {role === 'TEACHER' && <button className="small" onClick={() => setEditing(a)}>Edit</button>}
                {role === 'TEACHER' && <button className="small" onClick={() => { if (window.confirm('Delete?')) api.deleteAttendance(a.id).then(load); }}>Delete</button>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>{editing ? 'Edit Attendance' : 'Add Attendance'}</h3>
        <AttendanceForm initial={editing} onSaved={() => { setEditing(null); load(); }} />
      </div>
    </div>
  );
}
