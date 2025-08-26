import React from 'react';

function Navbar() {
  return (
    <nav style={{ background: '#0a66c2', color: 'white', padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
      <h1>DEV@Deakin</h1>
      <ul style={{ display: 'flex', gap: '1rem', listStyle: 'none' }}>
        <li>Home</li>
        <li>Articles</li>
        <li>Tutorials</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}

export default Navbar;
