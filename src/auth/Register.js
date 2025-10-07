import React, { useState } from 'react';
import api from '../api.js';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('STUDENT');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.register({ username, email, password, role });
      alert('Registered — go to Login');
      window.location.hash = '#/login';
    } catch (err) {
      console.error(err);
      alert('Register failed');
    }
  };

  return (
    <div className="card auth-card">
      <h3>Register</h3>
      <form onSubmit={handleSubmit} className="form">
        <input className="input" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
        <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="input" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <select className="input" value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="STUDENT">STUDENT</option>
          <option value="TEACHER">TEACHER</option>
        </select>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" type="submit">Register</button>
          <button type="button" className="btn ghost" onClick={() => (window.location.hash = '#/login')}>Back</button>
        </div>
      </form>
    </div>
  );
}
