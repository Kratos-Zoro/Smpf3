import React, { useEffect, useState } from 'react';
import api from '../api.js';
import UserForm from './UserForm.js';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const role = localStorage.getItem('role');

  const load = async () => {
    try {
      const data = await api.getUsers();
      setUsers(data || []);
    } catch (err) { console.error(err); }
  };

  useEffect(() => { load(); }, []);

  return (
    <div className="container grid">
      <div className="card">
        <h3>Users</h3>
        <div className="list">
          {users.map(u => (
            <div className="item" key={u.id}>
              <div>
                <h4>{u.username}</h4>
                <p className="muted">{u.email} — {u.role}</p>
              </div>
              <div className="controls">
                {role === 'TEACHER' && <button className="small" onClick={() => setEditing(u)}>Edit</button>}
                {role === 'TEACHER' && <button className="small" onClick={() => { if (window.confirm('Delete user?')) api.deleteUser(u.id).then(load); }}>Delete</button>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3>{editing ? 'Edit User' : 'New User'}</h3>
        <UserForm initial={editing} onSaved={() => { setEditing(null); load(); }} />
      </div>
    </div>
  );
}
