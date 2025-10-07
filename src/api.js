const BASE_URL = 'http://localhost:8080';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: 'Bearer ' + token } : {};
}

async function request(path, opts = {}) {
  const res = await fetch(BASE_URL + path, {
    headers: { 'Content-Type': 'application/json', ...opts.headers },
    ...opts,
  });

  if (res.status === 204) return null;

  let body = null;
  try {
    body = await res.json();
  } catch (e) {
    // ignore
  }

  if (!res.ok) throw new Error(res.status, body );
  return body;
}

export function parseJwt(token) {
  if (!token) return null;
  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload;
  } catch (e) {
    return null;
  }
}

export const api = {
  // Auth
  login: (data) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  register: (data) => request('/api/auth/register', { method: 'POST', body: JSON.stringify(data) }),

  // Users
  getUsers: () => request('/api/users/all', { method: 'GET', headers: authHeaders() }),
  createUser: (data) => request('/api/users', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) }),
  updateUser: (id, data) => request(`/api/users/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(data) }),
  deleteUser: (id) => request(`/api/users/${id}`, { method: 'DELETE', headers: authHeaders() }),

  // Attendance
  getAttendance: () => request('/api/attendance', { method: 'GET', headers: authHeaders() }),
  createAttendance: (data) => request('/api/attendance', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) }),
  updateAttendance: (id, data) => request(`/api/attendance/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(data) }),
  deleteAttendance: (id) => request(`/api/attendance/${id}`, { method: 'DELETE', headers: authHeaders() }),

  // Doubts
  getDoubts: () => request('/api/doubts', { method: 'GET', headers: authHeaders() }),
  createDoubt: (data) => request('/api/doubts', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) }),
  updateDoubt: (id, data) => request(`/api/doubts/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(data) }),
  deleteDoubt: (id) => request(`/api/doubts/${id}`, { method: 'DELETE', headers: authHeaders() }),

  // Questions
  getQuestions: () => request('/api/questions', { method: 'GET', headers: authHeaders() }),
  createQuestion: (data) => request('/api/questions', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) }),
  updateQuestion: (id, data) => request(`/api/questions/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(data) }),
  deleteQuestion: (id) => request(`/api/questions/${id}`, { method: 'DELETE', headers: authHeaders() }),

  // Submissions
  getSubmissions: () => request('/api/submissions', { method: 'GET', headers: authHeaders() }),
  createSubmission: (data) => request('/api/submissions', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) }),
  updateSubmission: (id, data) => request(`/api/submissions/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(data) }),
  deleteSubmission: (id) => request(`/api/submissions/${id}`, { method: 'DELETE', headers: authHeaders() }),
};

export default api;
