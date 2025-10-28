import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import FeaturedArticles from "./FeaturedArticles";
import FeaturedTutorials from "./FeaturedTutorials";
import Signup from "./Signup";
import Footer from "./Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero
        title="Welcome to DEV@Deakin"
        subtitle="Explore articles and tutorials shared by developers worldwide."
      />
      <main style={{ padding: "40px 60px" }}>
        <FeaturedArticles />
        <FeaturedTutorials />
      </main>
      <Signup />
      <Footer />
    </>
  );
}

export default App;
