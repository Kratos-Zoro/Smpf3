import React, { useEffect, useState } from 'react';
import api from '../api.js';

export default function DoubtForm({ initial, onSaved }) {
  const [subject, setSubject] = useState('');
  const [question, setQuestion] = useState('');
  const [response, setResponse] = useState('');

  useEffect(() => { if (initial) { setSubject(initial.subject || ''); setQuestion(initial.question || ''); setResponse(initial.response || ''); } }, [initial]);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { subject, question, response };
    try {
      if (initial) await api.updateDoubt(initial.id, payload);
      else await api.createDoubt(payload);
      onSaved && onSaved();
    } catch (err) { console.error(err); alert('Save failed'); }
  };

  return (
    <form className="form" onSubmit={submit}>
      <input className="input" placeholder="Subject" value={subject} onChange={e => setSubject(e.target.value)} required />
      <textarea className="input" placeholder="Question" value={question} onChange={e => setQuestion(e.target.value)} required />
      <textarea className="input" placeholder="Response" value={response} onChange={e => setResponse(e.target.value)} />
      <div style={{ display: 'flex', gap: 8 }}><button className="btn" type="submit">Save</button></div>
    </form>
  );
}
