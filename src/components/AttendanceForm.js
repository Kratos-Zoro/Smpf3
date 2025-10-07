import React, { useEffect, useState } from 'react';
import api from '../api.js';

export default function AttendanceForm({ initial, onSaved }) {
  const [date, setDate] = useState('');
  const [userId, setUserId] = useState('');
  const [status, setStatus] = useState('PRESENT');

  useEffect(() => {
    if (initial) { setDate(initial.date || ''); setUserId(initial.userId || ''); setStatus(initial.status || 'PRESENT'); }
  }, [initial]);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { date, userId, status };
    try {
      if (initial) await api.updateAttendance(initial.id, payload);
      else await api.createAttendance(payload);
      onSaved && onSaved();
    } catch (err) { console.error(err); alert('Save failed'); }
  };

  return (
    <form className="form" onSubmit={submit}>
      <input className="input" type="date" value={date} onChange={e => setDate(e.target.value)} required />
      <input className="input" placeholder="User ID" value={userId} onChange={e => setUserId(e.target.value)} required />
      <select className="input" value={status} onChange={e => setStatus(e.target.value)}>
        <option value="PRESENT">PRESENT</option>
        <option value="ABSENT">ABSENT</option>
        <option value="HALF_DAY">HALF_DAY</option>
      </select>
      <div style={{ display: 'flex', gap: 8 }}><button className="btn" type="submit">Save</button></div>
    </form>
  );
}
