import React from "react";

const Hero = ({ title, subtitle }) => {
  const imageSrc = `https://www.shutterstock.com/image-photo/green-lawn-trimmed-grass-morning-260nw-2474214453.jpg`;

  return (
    <header style={{ position: "relative", height: "320px", overflow: "hidden" }}>
      <img
        src={imageSrc}
        alt="Hero Banner"
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(to right, rgba(0,0,0,0.5), rgba(0,0,0,0.1))",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
          color: "#fff",
          padding: "0 60px",
        }}
      >
        <h1 style={{ fontSize: "2.2rem", marginBottom: "10px" }}>
          {title || "Welcome to DEV@Deakin"}
        </h1>
        <p style={{ fontSize: "1.1rem", maxWidth: "500px" }}>
          {subtitle ||
            "Learn. Share. Inspire. A community for developers and learners."}
        </p>
      </div>
    </header>
  );
};

export default Hero;
