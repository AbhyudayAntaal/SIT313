import React from "react";
import TutorialCard from "./TutorialCard";

const FeaturedTutorials = () => {
  const tutorials = [
    {
      title: "Frontend Development Fundamentals",
      summary:
        "Master HTML, CSS, and JavaScript to design responsive and interactive web interfaces that users love.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv-YqfdtIA1PI1mI1aVFNg81gj56hqOG5nhA&s", 
    },
    {
      title: "Getting Started with Embedded Systems",
      summary:
        "Learn the basics of embedded programming using microcontrollers and hardware integration concepts.",
      image:
        "https://staticlearn.shine.com/l/m/images/blog/mobile/example_of_embedded_system.webp",
    },
    {
      title: "DSA Crash Course for Beginners",
      summary:
        "Understand algorithms and data structures that power efficient software — from arrays to trees and graphs.",
      image:
        "https://codingwithiitians.com/wp-content/uploads/2025/07/Telemarketing-5.png", 
    },
  ];

  return (
    <section style={{ padding: "50px 60px", textAlign: "center" }}>
      <section id="tutorials" style={{ padding: "50px 60px", textAlign: "center" }}></section>
      <h2
        style={{
          fontSize: "2rem",
          marginBottom: "40px",
          color: "#008080",
          fontWeight: "bold",
        }}
      >
        Featured Tutorials
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
          gap: "40px",
          justifyItems: "center",
        }}
      >
        {tutorials.map((tutorial, index) => (
          <TutorialCard
            key={index}
            title={tutorial.title}
            summary={tutorial.summary}
            image={tutorial.image}
          />
        ))}
      </div>
    </section>
  );
};

export default FeaturedTutorials;
