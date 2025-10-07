import React, { useState } from 'react';
import api, { parseJwt } from '../api.js';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.login({ email, password });
      if (res?.token) {
        localStorage.setItem('token', res.token);
        const payload = parseJwt(res.token);
        if (payload?.role) localStorage.setItem('role', payload.role);
        onLogin && onLogin(payload || {});
        window.location.hash = '/';
      } else {
        alert('Login failed: no token');
      }
    } catch (err) {
      alert('Login failed');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card auth-card">
      <h3>Login</h3>
      <form onSubmit={handleSubmit} className="form">
        <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" type="submit" disabled={loading}>{loading ? 'Logging...' : 'Login'}</button>
          <button type="button" className="btn ghost" onClick={() => (window.location.hash = '#/register')}>Register</button>
        </div>
      </form>
    </div>
  );
}
