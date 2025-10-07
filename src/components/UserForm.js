import React, { useEffect, useState } from 'react';
import api from '../api.js';

export default function UserForm({ initial, onSaved }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNo, setPhoneNo] = useState('');
  const [role, setRole] = useState('STUDENT');

  useEffect(() => {
    if (initial) {
      setUsername(initial.username || '');
      setEmail(initial.email || '');
      setPhoneNo(initial.phoneNo || '');
      setRole(initial.role || 'STUDENT');
    }
  }, [initial]);

  const submit = async (e) => {
    e.preventDefault();
    const payload = { username, email, phoneNo, role };
    try {
      if (initial) await api.updateUser(initial.id, payload);
      else await api.createUser(payload);
      onSaved && onSaved();
    } catch (err) { console.error(err); alert('Save failed'); }
  };

  return (
    <form className="form" onSubmit={submit}>
      <input className="input" name="username" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} required />
      <input className="input" name="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
      <input className="input" name="phoneNo" placeholder="Phone" value={phoneNo} onChange={e => setPhoneNo(e.target.value)} />
      <select className="input" value={role} onChange={e => setRole(e.target.value)}>
        <option value="STUDENT">STUDENT</option>
        <option value="TEACHER">TEACHER</option>
      </select>
      <div style={{ display: 'flex', gap: 8 }}>
        <button className="btn" type="submit">Save</button>
      </div>
    </form>
  );
}
