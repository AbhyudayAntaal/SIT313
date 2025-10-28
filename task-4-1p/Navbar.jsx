import React from "react";

const Navbar = () => {
  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 40px",
      backgroundColor: "#008080", // green identical to task sheet
      color: "#fff",
      position: "sticky",
      top: 0,
      zIndex: 1000,
    },
    logo: {
      fontSize: "22px",
      fontWeight: "bold",
      letterSpacing: "0.5px",
    },
    links: {
      display: "flex",
      gap: "20px",
    },
    link: {
      color: "#fff",
      textDecoration: "none",
      fontWeight: "500",
      cursor: "pointer",
    },
    right: {
      display: "flex",
      gap: "10px",
    },
    button: {
      backgroundColor: "#fff",
      color: "#008080",
      border: "none",
      padding: "8px 16px",
      borderRadius: "6px",
      cursor: "pointer",
      fontWeight: "bold",
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>DEV@Deakin</div>

      <div style={styles.links}>
        {/* Simple navigation text links */}
        <a href="#articles" style={styles.link}>Articles</a>
        <a href="#tutorials" style={styles.link}>Tutorials</a>
        <a href="#community" style={styles.link}>Community</a>
      </div>

      <div style={styles.right}>
        <button style={styles.button}>Login</button>
        <button style={styles.button}>Post</button>
      </div>
    </nav>
  );
};

export default Navbar;
