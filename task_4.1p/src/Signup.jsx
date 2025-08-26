import React from 'react';

function Signup() {
  return (
    <section style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Join Our Community</h2>
      <input type="email" placeholder="Enter your email" style={{ padding: '0.5rem', marginRight: '0.5rem' }} />
      <button style={{ padding: '0.5rem 1rem', background: '#0a66c2', color: 'white', border: 'none', borderRadius: '4px' }}>
        Sign Up
      </button>
    </section>
  );
}

export default Signup;
