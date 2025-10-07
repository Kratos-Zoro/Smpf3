import React, { useState, useEffect } from "react";
import Nav from "./components/Nav.js";
import UserList from "./components/UserList.js";
import UserForm from "./components/UserForm.js";
import AttendanceList from "./components/AttendanceList.js";
import AttendanceForm from "./components/AttendanceForm.js";
import DoubtList from "./components/DoubtList.js";
import DoubtForm from "./components/DoubtForm.js";
import QuizQuestionList from "./components/QuizQuestionList.js";
import QuizQuestionForm from "./components/QuizQuestionForm.js";
import QuizSubmissionList from "./components/QuizSubmissionList.js";
import QuizSubmissionForm from "./components/QuizSubmissionForm.js";
import Login from "./auth/Login.js";
import Register from "./auth/Register.js";
import "./styles.css";

function App() {
  const [route, setRoute] = useState(window.location.hash.replace("#", "") || "/");
  const [user, setUser] = useState(null);

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash.replace("#", "") || "/");
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Load saved token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      const payload = parseJwt(token);
      setUser({ ...payload, token });
    }
  }, []);

  function parseJwt(token) {
    try {
      return JSON.parse(atob(token.split(".")[1]));
    } catch (e) {
      return {};
    }
  }

  function handleLogin(token) {
    const payload = parseJwt(token);
    localStorage.setItem("token", token);
    setUser({ ...payload, token });
    window.location.hash = "/";
  }

  function handleLogout() {
    localStorage.removeItem("token");
    setUser(null);
    window.location.hash = "/auth";
  }

  const isTeacher = user?.role === "TEACHER";

  return (
    <div className="app">
      <Nav user={user} onLogout={handleLogout} />
      <main className="main">
        {!user && (route === "/auth" || route === "/register") ? (
          route === "/register" ? (
            <Register />
          ) : (
            <Login onLogin={handleLogin} />
          )
        ) : !user ? (
          <div className="card">Please log in to continue.</div>
        ) : (
          <>
            {route === "/" && (
              <div className="card">
                <h2>Dashboard</h2>
                <p>Welcome {user.sub || user.username}! You are logged in as <b>{user.role}</b>.</p>
              </div>
            )}

            {route === "/users" && isTeacher && (
              <div className="grid">
                <UserList />
                <UserForm />
              </div>
            )}

            {route === "/attendance" && (
              <div className="grid">
                <AttendanceList />
                {isTeacher && <AttendanceForm />}
              </div>
            )}

            {route === "/doubts" && (
              <div className="grid">
                <DoubtList user={user} />
                {isTeacher && <DoubtForm />}
              </div>
            )}

            {route === "/questions" && isTeacher && (
              <div className="grid">
                <QuizQuestionList />
                <QuizQuestionForm />
              </div>
            )}

            {route === "/submissions" && (
              <div className="grid">
                <QuizSubmissionList user={user} />
                {isTeacher && <QuizSubmissionForm />}
              </div>
            )}
          </>
        )}
      </main>
      {/* <footer className="footer">Connected to backend: http://localhost:8080</footer> */}
    </div>
  );
}

export default App;
