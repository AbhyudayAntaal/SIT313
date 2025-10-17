import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/home");
    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#fff",
      fontFamily: "'Fira Mono', 'Consolas', monospace"
    }}>
      <div style={{
        border: "2px solid #2583fa",
        borderRadius: "0px",
        padding: "2.5rem 2.5rem 2rem 2.5rem",
        background: "#fff",
        minWidth: "400px",
        maxWidth: "420px",
        textAlign: "left"
      }}>
        <h2 style={{
          color: "#2583fa",
          fontWeight: 700,
          fontSize: "1.5rem",
          marginBottom: "2rem",
          fontFamily: "'Fira Mono', 'Consolas', monospace",
          textAlign: "left"
        }}>
          Login
        </h2>
        <form onSubmit={handleLogin}>
          <label style={{
            fontWeight: 700,
            fontSize: "1.1rem",
            marginBottom: "0.5rem",
            display: "block"
          }}>Your email</label>
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              marginBottom: "1.5rem",
              padding: "8px",
              borderRadius: "0px",
              border: "1.5px solid #d3e3fc",
              fontSize: "1.1rem",
              fontFamily: "'Fira Mono', 'Consolas', monospace"
            }}
            required
          />
          <label style={{
            fontWeight: 700,
            fontSize: "1.1rem",
            marginBottom: "0.5rem",
            display: "block"
          }}>Your password</label>
          <input
            type="password"
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              marginBottom: "2rem",
              padding: "8px",
              borderRadius: "0px",
              border: "1.5px solid #d3e3fc",
              fontSize: "1.1rem",
              fontFamily: "'Fira Mono', 'Consolas', monospace",
              background: "#f9f9c5"
            }}
            required
          />
          <button type="submit" style={{
            width: "100%",
            padding: "12px",
            background: "#2583fa",
            color: "#fff",
            fontWeight: 700,
            border: "none",
            borderRadius: "0px",
            fontSize: "1.3rem",
            fontFamily: "'Fira Mono', 'Consolas', monospace",
            marginBottom: "1.2rem",
            cursor: "pointer",
            letterSpacing: "0.03em"
          }}>Login</button>
        </form>
        {error && <p style={{ color: "#d32f2f", textAlign: "center", marginBottom: "1rem" }}>{error}</p>}
        <div style={{ textAlign: "right" }}>
          <Link to="/signup" style={{
            color: "#2583fa",
            textDecoration: "none",
            fontWeight: 700,
            fontFamily: "'Fira Mono', 'Consolas', monospace",
            fontSize: "1.1rem",
            border: "1.5px solid #2583fa",
            padding: "2px 12px",
            background: "#fff"
          }}>Sign up</Link>
        </div>
      </div>
    </div>
  );
}