import React from 'react';

export default function Nav({ user, onLogout }) {
  return (
    <header className="header">
      <div className="brand">
        <div className="logo">S</div>
        <div>
          <div style={{ fontWeight: 700 }}>SMPF2</div>
          <div className="muted">Admin Panel</div>
        </div>
      </div>

      <nav className="nav">
        <button className="btn" onClick={() => (window.location.hash = '#/')}>Dashboard</button>
        <button className="btn ghost" onClick={() => (window.location.hash = '#/users')}>Users</button>
        <button className="btn ghost" onClick={() => (window.location.hash = '#/attendance')}>Attendance</button>
        <button className="btn ghost" onClick={() => (window.location.hash = '#/doubts')}>Doubts</button>
        <button className="btn ghost" onClick={() => (window.location.hash = '#/questions')}>Questions</button>
        <button className="btn ghost" onClick={() => (window.location.hash = '#/submissions')}>Submissions</button>

        {user ? (
          <button className="btn" onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('role'); onLogout && onLogout(); window.location.hash = '#/login'; }}>Logout</button>
        ) : (
          <button className="btn" onClick={() => (window.location.hash = '#/login')}>Login</button>
        )}
      </nav>
    </header>
  );
}
