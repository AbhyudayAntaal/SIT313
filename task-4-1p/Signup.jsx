import React from "react";

const Signup = () => {
  return (
    <section
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px 20px",
        backgroundColor: "#f0f0f0",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
          padding: "50px 60px",
          width: "70%",
          maxWidth: "800px",
          textAlign: "center",
        }}
      >
        <h2 style={{ fontSize: "32px", marginBottom: "15px", color: "#008080" }}>
          Subscribe to DEV@Deakin Updates
        </h2>
        <p style={{ fontSize: "16px", marginBottom: "25px", color: "#555" }}>
          Get the latest articles, tutorials, and discussions delivered straight
          to your inbox every week.
        </p>
        <form
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "12px",
          }}
        >
          <input
            type="email"
            placeholder="Enter your email address"
            style={{
              padding: "12px 16px",
              borderRadius: "6px",
              border: "1px solid #ccc",
              width: "300px",
              fontSize: "15px",
            }}
          />
          <button
            style={{
              padding: "12px 24px",
              backgroundColor: "#008080",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: "bold",
            }}
          >
            Subscribe
          </button>
        </form>
      </div>
      <section id="community" style={{ padding: "50px 60px", textAlign: "center" }}></section>
    </section>
  );
  
};

export default Signup;
