import React from "react";

function TutorialCard({ title, summary, image }) {
  const imageSrc =
    image ||
    "https://via.placeholder.com/450x280?text=No+Image+Available";

  return (
    <div
      style={{
        width: "360px",
        border: "1px solid #e0e0e0",
        borderRadius: "10px",
        boxShadow: "0 3px 8px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
        overflow: "hidden",
        transition: "transform 0.3s, box-shadow 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.04)";
        e.currentTarget.style.boxShadow = "0 6px 14px rgba(0,0,0,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.style.boxShadow = "0 3px 8px rgba(0,0,0,0.1)";
      }}
    >
      <img
        src={imageSrc}
        alt={title}
        style={{
          width: "100%",
          height: "200px",
          objectFit: "cover",
        }}
      />
      <div style={{ padding: "18px" }}>
        <h3
          style={{
            fontSize: "1.1rem",
            marginBottom: "10px",
            color: "#333",
            fontWeight: "bold",
          }}
        >
          {title}
        </h3>
        <p style={{ fontSize: "0.95rem", color: "#666" }}>{summary}</p>
      </div>
    </div>
  );
}

export default TutorialCard;
