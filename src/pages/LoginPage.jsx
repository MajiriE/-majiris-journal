
import { useState } from "react";
import { useNavigate, Navigate } from "react-router";
import { useUser } from "../context/UserContext";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login, isAuthenticated } = useUser();
  const navigate = useNavigate();

  if (isAuthenticated) {
    return <Navigate to="/posts" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter your username and password.");
      return;
    }

    if (login(username.trim(), password)) {
      navigate("/posts", { replace: true });
    } else {
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h1>Welcome Back!</h1>
        <p>Log in to continue to Majiri's Journal.</p>

        {error && <p className="login-error" role="alert">{error}</p>}

        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>

        <div className="demo-credentials">
          <p>Demo username: admin</p>
          <p>Demo password: journal123</p>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
