import React from 'react';

function Footer() {
  return (
    <footer id="contact" style={{ backgroundColor: '#333', color: 'white', padding: '20px 0', marginTop: '40px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 20px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '20px' }}>Contact Me</h2>
        <p>Email: johndoe69@gmail.com</p>
        <div style={{ marginTop: '20px' }}>
          <a href="#" style={{ color: 'white', margin: '0 10px' }}>Facebook</a>
          <a href="#" style={{ color: 'white', margin: '0 10px' }}>Instagram</a>
          <a href="#" style={{ color: 'white', margin: '0 10px' }}>Twitter</a>
        </div>
        <p style={{ marginTop: '20px', fontSize: '14px' }}>© 2023 Travel Blog. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;