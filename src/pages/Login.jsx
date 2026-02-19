import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!username || !password) {
      alert("Enter username and password");
      return;
    }

    const users = JSON.parse(localStorage.getItem("techgramUsers")) || [];

    const existingUser = users.find(
      (user) =>
        user.username === username && user.password === password
    );

    if (existingUser) {
      localStorage.setItem("currentUser", JSON.stringify(existingUser));
      navigate("/");
    } else {
      alert("Invalid credentials");
    }
  };

  const handleRegister = () => {
    if (!username || !password) {
      alert("Enter username and password");
      return;
    }

    const users = JSON.parse(localStorage.getItem("techgramUsers")) || [];

    const userExists = users.find((user) => user.username === username);

    if (userExists) {
      alert("User already exists");
      return;
    }

    const newUser = { username, password };

    localStorage.setItem(
      "techgramUsers",
      JSON.stringify([...users, newUser])
    );

    alert("User registered! Now login.");
  };

  return (
    <div className="container">
      <div className="create-post">
        <h2>Login / Register</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
        <button onClick={handleRegister}>Register</button>
      </div>
    </div>
  );
}

export default Login;
