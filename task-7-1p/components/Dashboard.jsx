import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../App.css';

const Dashboard = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box success-box">
        <div className="success-icon">
          <span>🎉</span>
        </div>
        <h2>Welcome, {currentUser?.email}!</h2>
        <p>You are successfully logged in.</p>

        <button 
          className="btn btn-login btn-full"
          onClick={() => navigate('/')}
        >
          Go to Home
        </button>

        <button 
          className="btn btn-signup btn-full"
          style={{ marginTop: '1rem' }}
          onClick={handleLogout}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Dashboard;