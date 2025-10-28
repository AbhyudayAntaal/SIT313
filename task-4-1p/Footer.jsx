import React from "react";

const Footer = () => (
  <footer
    style={{
      backgroundColor: "#008080",
      color: "#fff",
      padding: "40px 20px",
      textAlign: "center",
      marginTop: "40px",
    }}
  >
    <p style={{ fontSize: "20px", fontWeight: "bold", marginBottom: "10px" }}>
      DEV@Deakin
    </p>
    <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.8)" }}>
      Empowering learners and developers • © {new Date().getFullYear()}
    </p>
  </footer>
);

export default Footer;
