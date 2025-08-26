import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import FeaturedArticles from './FeaturedArticles';
import FeaturedTutorials from './FeaturedTutorials';
import Signup from './Signup';
import Footer from './Footer';


function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <FeaturedArticles />
      <FeaturedTutorials />
      <Signup />
      <Footer />
    </div>
  );
}

export default App;
