import React, { useEffect, useState } from 'react';
import api from '../api.js';

export default function QuizSubmissionForm({ initial, onSaved }) {
  const [score, setScore] = useState(0);
  const [studentId, setStudentId] = useState('');
  const [quizqid, setQuizqid] = useState('');

  useEffect(() => { if (initial) { setScore(initial.score || 0); setStudentId(initial.studentId || ''); setQuizqid(initial.quizqid || ''); } }, [initial]);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { score, studentId, quizqid };
    try {
      if (initial) await api.updateSubmission(initial.id, payload);
      else await api.createSubmission(payload);
      onSaved && onSaved();
    } catch (err) { console.error(err); alert('Save failed'); }
  };

  return (
    <form className="form" onSubmit={submit}>
      <input className="input" type="number" value={score} onChange={e => setScore(Number(e.target.value))} />
      <input className="input" placeholder="Student ID" value={studentId} onChange={e => setStudentId(e.target.value)} />
      <input className="input" placeholder="Quiz QID" value={quizqid} onChange={e => setQuizqid(e.target.value)} />
      <div style={{ display: 'flex', gap: 8 }}><button className="btn" type="submit">Save</button></div>
    </form>
  );
}
