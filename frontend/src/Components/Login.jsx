
import { useState } from "react";
import axios from "axios";

function Login({ onLogin, onShowRegister, message }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.post(
        "http://localhost:5000/login",
        { email, password }
      );

      onLogin(response.data);

    } catch (error) {
      setError(
        error.response?.data?.message || "Login failed."
      );
    }
  };

  return (
    <section className="login">
      <h2>Login to BookNest</h2>

      {message && (
        <p
          style={{
            color: "#b45309",
            backgroundColor: "#fff7ed",
            padding: "12px",
            borderRadius: "6px",
            textAlign: "center",
            marginBottom: "20px"
          }}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>

      {error && (
        <p style={{ color: "red" }}>
          {error}
        </p>
      )}

      <p>
        Don't have an account?{" "}
        <span
          onClick={onShowRegister}
          style={{ cursor: "pointer", color: "blue" }}
        >
          Register here
        </span>
      </p>
    </section>
  );
}

export default Login;
