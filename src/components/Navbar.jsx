import React from 'react';
import download1 from './download (1).png'; // ✅ Correct relative path

export default function Navbar() {
  return (
    <nav>
      <div className='logo'>
        <img src={download1} alt="logo" style={{ background: 'transparent' }} />
      </div>
      <ul>
        <li><a href="#">Menu</a></li>
        <li><a href="#">Location</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
      <button>Login</button>
      
    </nav>
    
  );
}
