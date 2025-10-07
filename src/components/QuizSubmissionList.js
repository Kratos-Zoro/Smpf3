import React, { useEffect, useState } from 'react';
import api from '../api.js';
import QuizSubmissionForm from './QuizSubmissionForm.js';

export default function QuizSubmissionList() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const role = localStorage.getItem('role');

  const load = async () => { try { const d = await api.getSubmissions(); setItems(d || []); } catch (e) { console.error(e); } };
  useEffect(() => load(), []);

  return (
    <div className="container grid">
      <div className="card">
        <h3>Submissions</h3>
        <div className="list">
          {items.map(s => (
            <div className="item" key={s.id}>
              <div>
                <h4>Score: {s.score}</h4>
                <p className="muted">Quiz: {s.quizqid} — Student: {s.studentId}</p>
              </div>
              <div className="controls">
                {role === 'TEACHER' && <button className="small" onClick={() => setEditing(s)}>Edit</button>}
                {role === 'TEACHER' && <button className="small" onClick={() => { if (window.confirm('Delete?')) api.deleteSubmission(s.id).then(load); }}>Delete</button>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>{editing ? 'Edit Submission' : 'New Submission'}</h3>
        <QuizSubmissionForm initial={editing} onSaved={() => { setEditing(null); load(); }} />
      </div>
    </div>
  );
}
