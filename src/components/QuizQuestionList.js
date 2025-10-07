import React, { useEffect, useState } from 'react';
import api from '../api.js';
import QuizQuestionForm from './QuizQuestionForm.js';

export default function QuizQuestionList() {
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const role = localStorage.getItem('role');

  const load = async () => { try { const d = await api.getQuestions(); setItems(d || []); } catch (e) { console.error(e); } };
  useEffect(() => load(), []);

  return (
    <div className="container grid">
      <div className="card">
        <h3>Quiz Questions</h3>
        <div className="list">
          {items.map(q => (
            <div className="item" key={q.id}>
              <div>
                <h4>{q.title}</h4>
                <p className="muted">{q.subject} — Correct: {q.correctOption}</p>
              </div>
              <div className="controls">
                {role === 'TEACHER' && <button className="small" onClick={() => setEditing(q)}>Edit</button>}
                {role === 'TEACHER' && <button className="small" onClick={() => { if (window.confirm('Delete?')) api.deleteQuestion(q.id).then(load); }}>Delete</button>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>{editing ? 'Edit Question' : 'New Question'}</h3>
        <QuizQuestionForm initial={editing} onSaved={() => { setEditing(null); load(); }} />
      </div>
    </div>
  );
}
