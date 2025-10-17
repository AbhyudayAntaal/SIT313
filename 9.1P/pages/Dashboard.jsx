import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [signingOut, setSigningOut] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const u = auth.currentUser;
    if (!u) {
      navigate("/login", { replace: true });
      return;
    }
    const name = u.displayName || null;
    const email = u.email || null;
    const initials = name
      ? name.split(" ").map((s) => s[0]).slice(0, 2).join("").toUpperCase()
      : (email ? email[0].toUpperCase() : "?");
    const lastSignIn = u.metadata?.lastSignInTime || null;

    setUser({ name, email, initials, lastSignIn });
  }, [navigate]);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut(auth);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  const styles = {
    wrap: {
      minHeight: "80vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: 24,
      background: "#f5f7fb",
      fontFamily: "Inter, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial",
    },
    card: {
      width: "100%",
      maxWidth: 760,
      display: "flex",
      gap: 28,
      alignItems: "center",
      background: "linear-gradient(180deg, rgba(255,255,255,0.9), rgba(250,250,252,0.95))",
      borderRadius: 14,
      padding: 28,
      boxShadow: "0 8px 30px rgba(18,40,80,0.06)",
      border: "1px solid rgba(36,59,90,0.04)",
      boxSizing: "border-box",
    },
    left: { minWidth: 120, textAlign: "center" },
    avatar: {
      width: 84,
      height: 84,
      borderRadius: 999,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: 28,
      fontWeight: 700,
      color: "#fff",
      background: "linear-gradient(135deg,#4f46e5,#06b6d4)",
      boxShadow: "0 6px 18px rgba(79,70,229,0.18)",
    },
    main: { flex: 1 },
    heading: { margin: 0, fontSize: 20, color: "#0b1220", fontWeight: 700 },
    msg: { marginTop: 8, marginBottom: 12, color: "#475569", fontSize: 14, lineHeight: 1.4 },
    meta: { fontSize: 12, color: "#94a3b8", marginTop: 6 },
    actions: { display: "flex", gap: 12, marginTop: 16, alignItems: "center", flexWrap: "wrap" },
    btnPrimary: {
      background: "#0f172a",
      color: "#fff",
      padding: "10px 16px",
      borderRadius: 10,
      border: 0,
      fontWeight: 600,
      cursor: "pointer",
      boxShadow: "0 8px 20px rgba(15,23,42,0.08)",
    },
    btnGhost: {
      background: "transparent",
      color: "#0f172a",
      padding: "9px 14px",
      borderRadius: 10,
      border: "1px solid rgba(15,23,42,0.06)",
      cursor: "pointer",
      fontWeight: 600,
    },
    quick: { minWidth: 160, textAlign: "right", fontSize: 13, color: "#475569" },
    smallStat: { display: "block", fontSize: 22, fontWeight: 700, color: "#0b1220" },
    smallLabel: { fontSize: 12, color: "#94a3b8" },
    subtleLink: { color: "#2563eb", textDecoration: "underline", marginLeft: 8, fontSize: 13 },
  };

  if (!user) {
    return (
      <div style={styles.wrap}>
        <div style={{ ...styles.card, justifyContent: "center" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ width: 48, height: 48, borderRadius: 999, margin: "0 auto 12px", background: "#eef2ff" }} />
            <div style={{ fontSize: 15, color: "#475569" }}>Preparing your dashboard…</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.wrap}>
      <div style={styles.card} role="main" aria-live="polite">
        <div style={styles.left}>
          <div style={styles.avatar}>{user.initials}</div>
          <div style={{ marginTop: 10, color: "#64748b", fontSize: 13 }}>{user.name || "User"}</div>
        </div>

        <div style={styles.main}>
          <h3 style={styles.heading}>You're all set — welcome back!</h3>
          <p style={styles.msg}>
            You are signed in as <strong style={{ color: "#0b1220" }}>{user.email}</strong>.
            <br />
            Use the dashboard to manage your account and data. When finished, click Sign out.
          </p>

          <div style={styles.actions}>
            <button
              onClick={handleSignOut}
              style={{ ...styles.btnPrimary, opacity: signingOut ? 0.6 : 1, cursor: signingOut ? "default" : "pointer" }}
              disabled={signingOut}
            >
              {signingOut ? "Signing out…" : "Sign out"}
            </button>

            <Link to="/dashboard" style={styles.btnGhost}>Refresh</Link>
          </div>

          <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
            <div>
              <span style={styles.smallStat}>Ready</span>
              <div style={styles.smallLabel}>Status</div>
            </div>

            <div style={styles.quick}>
              <span style={{ fontSize: 13, color: "#64748b" }}>Last sign-in</span>
              <div style={{ marginTop: 6, fontWeight: 600, color: "#0b1220" }}>
                {user.lastSignIn ? new Date(user.lastSignIn).toLocaleString() : "—"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// ...existing code...