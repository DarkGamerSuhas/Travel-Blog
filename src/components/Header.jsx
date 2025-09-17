import React from 'react';

function Header() {
  return (
    <header style={{ backgroundColor: '#ce9b9bff', padding: '20px 0', color: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px' }}>
        <h1>Travel Blog</h1>
        <nav>
          <ul style={{ display: 'flex', listStyle: 'none', gap: '20px', padding: 0 }}>
            <li><a href="#home" style={{ color: 'white', textDecoration: 'none' }}>Home</a></li>
            <li><a href="#about" style={{ color: 'white', textDecoration: 'none' }}>About</a></li>
            <li><a href="#blog" style={{ color: 'white', textDecoration: 'none' }}>Blog</a></li>
            <li><a href="#contact" style={{ color: 'white', textDecoration: 'none' }}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;