import React, { useEffect, useState } from 'react';
import api from '../api.js';

export default function QuizQuestionForm({ initial, onSaved }) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctOption, setCorrectOption] = useState('A');

  useEffect(() => {
    if (initial) {
      setTitle(initial.title || ''); setSubject(initial.subject || '');
      setOptionA(initial.optionA || ''); setOptionB(initial.optionB || '');
      setOptionC(initial.optionC || ''); setOptionD(initial.optionD || '');
      setCorrectOption(initial.correctOption || 'A');
    }
  }, [initial]);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { title, subject, optionA, optionB, optionC, optionD, correctOption };
    try {
      if (initial) await api.updateQuestion(initial.id, payload);
      else await api.createQuestion(payload);
      onSaved && onSaved();
    } catch (err) { console.error(err); alert('Save failed'); }
  };

  return (
    <form className="form" onSubmit={submit}>
      <input className="input" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
      <input className="input" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} />
      <input className="input" placeholder="Option A" value={optionA} onChange={e => setOptionA(e.target.value)} />
      <input className="input" placeholder="Option B" value={optionB} onChange={e => setOptionB(e.target.value)} />
      <input className="input" placeholder="Option C" value={optionC} onChange={e => setOptionC(e.target.value)} />
      <input className="input" placeholder="Option D" value={optionD} onChange={e => setOptionD(e.target.value)} />
      <select className="input" value={correctOption} onChange={e => setCorrectOption(e.target.value)}>
        <option value="A">A</option>
        <option value="B">B</option>
        <option value="C">C</option>
        <option value="D">D</option>
      </select>
      <div style={{ display: 'flex', gap: 8 }}><button className="btn" type="submit">Save</button></div>
    </form>
  );
}
