import { useState, useEffect } from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./pages/Login";
import "./App.css";

function App() {
  // 🔹 Load posts from localStorage
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem("techgramPosts");
    return saved ? JSON.parse(saved) : [];
  });

  // 🌙 Dark Mode State
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  // 🌙 Apply Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // 🔐 Logout
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "/login";
  };

  return (
    <div>
      {/* 🔹 Navbar */}
      <nav className="navbar">
        <div className="logo">Techgram 🚀</div>

        <div className="nav-links">
          {currentUser && (
            <span style={{ marginRight: "20px", color: "white" }}>
              @{currentUser.username}
            </span>
          )}

          <NavLink to="/" className="nav-item">
            Home
          </NavLink>

          <NavLink to="/profile" className="nav-item">
            Profile
          </NavLink>

          {!currentUser && (
            <NavLink to="/login" className="nav-item">
              Login
            </NavLink>
          )}

          {currentUser && (
            <button
              onClick={handleLogout}
              style={{
                marginLeft: "20px",
                padding: "6px 12px",
                borderRadius: "6px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          )}

          {/* 🌙 Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              marginLeft: "15px",
              padding: "6px 12px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
          >
            {darkMode ? "Light ☀️" : "Dark 🌙"}
          </button>
        </div>
      </nav>

      {/* 🔹 Routes */}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={<Home posts={posts} setPosts={setPosts} />}
        />
        <Route
          path="/profile"
          element={<Profile posts={posts} setPosts={setPosts} />}
        />
      </Routes>
    </div>
  );
}

export default App;
