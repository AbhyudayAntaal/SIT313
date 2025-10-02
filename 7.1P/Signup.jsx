import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { setDoc, doc } from "firebase/firestore";

export default function Signup() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirm: ""
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, form.email, form.password);
      await setDoc(doc(db, "users", userCredential.user.uid), {
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email
      });
      navigate("/login");
    } catch (err) {
      setError("Signup failed: " + err.message);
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
        minWidth: "500px",
        maxWidth: "600px",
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
          Create a DEV@Deakin Account
        </h2>
        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Name*"
            value={form.firstName}
            onChange={e => setForm({ ...form, firstName: e.target.value })}
            style={{
              width: "100%",
              marginBottom: "1.2rem",
              padding: "8px",
              borderRadius: "0px",
              border: "1.5px solid #d3e3fc",
              fontSize: "1.1rem",
              fontFamily: "'Fira Mono', 'Consolas', monospace"
            }}
            required
          />
          <input
            type="text"
            placeholder="Last Name*"
            value={form.lastName}
            onChange={e => setForm({ ...form, lastName: e.target.value })}
            style={{
              width: "100%",
              marginBottom: "1.2rem",
              padding: "8px",
              borderRadius: "0px",
              border: "1.5px solid #d3e3fc",
              fontSize: "1.1rem",
              fontFamily: "'Fira Mono', 'Consolas', monospace"
            }}
            required
          />
          <input
            type="email"
            placeholder="Email*"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            style={{
              width: "100%",
              marginBottom: "1.2rem",
              padding: "8px",
              borderRadius: "0px",
              border: "1.5px solid #d3e3fc",
              fontSize: "1.1rem",
              fontFamily: "'Fira Mono', 'Consolas', monospace"
            }}
            required
          />
          <input
            type="password"
            placeholder="Password*"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            style={{
              width: "100%",
              marginBottom: "1.2rem",
              padding: "8px",
              borderRadius: "0px",
              border: "1.5px solid #d3e3fc",
              fontSize: "1.1rem",
              fontFamily: "'Fira Mono', 'Consolas', monospace"
            }}
            required
          />
          <input
            type="password"
            placeholder="Confirm password*"
            value={form.confirm}
            onChange={e => setForm({ ...form, confirm: e.target.value })}
            style={{
              width: "100%",
              marginBottom: "2rem",
              padding: "8px",
              borderRadius: "0px",
              border: "1.5px solid #d3e3fc",
              fontSize: "1.1rem",
              fontFamily: "'Fira Mono', 'Consolas', monospace"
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
          }}>Create</button>
        </form>
        {error && <p style={{ color: "#d32f2f", textAlign: "center", marginBottom: "1rem" }}>{error}</p>}
        <div style={{ textAlign: "right" }}>
          <Link to="/login" style={{
            color: "#2583fa",
            textDecoration: "none",
            fontWeight: 700,
            fontFamily: "'Fira Mono', 'Consolas', monospace",
            fontSize: "1.1rem",
            border: "1.5px solid #2583fa",
            padding: "2px 12px",
            background: "#fff"
          }}>Login</Link>
        </div>
      </div>
    </div>
  );
}