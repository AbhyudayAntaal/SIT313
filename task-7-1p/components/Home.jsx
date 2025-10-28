import React from 'react';
import Navbar from './Navbar';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { currentUser } = useAuth();

  return (
    <>
      <Navbar />
      <div className="home-container">
        <h1>Welcome to DEV@Deakin</h1>
        <p>Join the developer community at Deakin.</p>
        {currentUser && (
          <p style={{ color: '#10b981', fontWeight: '600', marginTop: '1rem' }}>
            Welcome back!
          </p>
        )}
      </div>
    </>
  );
};

export default Home;