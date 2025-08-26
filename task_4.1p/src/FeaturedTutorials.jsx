import React from 'react';
import TutorialCard from './TutorialCard';

const tutorials = [
  { id: 1, title: "Intro to Hooks", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdevOwXyKcEPLJX3IOBmgly93IJ0UgNeFkMg&s" },
  { id: 2, title: "Tailwind CSS", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCTzqF8WN3P3IhRhQu19vkgKiMEXC7qcD93A&s" },
  { id: 3, title: "FrontEnd Development", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-oG2N1r_BYeC-n3s7toJpL7vb0_uk-jAf5g&s" },
];

function FeaturedTutorials() {
  return (
    <section style={{ padding: '2rem', background: '#f9f9f9', textAlign: "center" }}> 
      <h2 style={{ marginBottom: "1rem" }}>Featured Tutorials</h2>
      <div style={{
        display: "flex",
        gap: "1.5rem",
        justifyContent: "center",
        alignItems: "stretch",
        flexWrap: "wrap"
      }}>
        {tutorials.map(tut => (
          <TutorialCard key={tut.id} title={tut.title} img={tut.img} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedTutorials;
