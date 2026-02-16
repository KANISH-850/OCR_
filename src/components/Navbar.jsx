import React from 'react';
import './Navbar.css';

const Navbar = ({ onNavigate, currentPage }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">ArchiveAI</div>
        <ul className="navbar-links">
          <li>
            <button 
              className={currentPage === 'home' ? 'active' : ''} 
              onClick={() => onNavigate('home')}
            >
              Home
            </button>
          </li>
          <li>
            <button 
              className={currentPage === 'upload' ? 'active' : ''} 
              onClick={() => onNavigate('upload')}
            >
              Upload
            </button>
          </li>
          <li>
            <button 
              className={currentPage === 'output' ? 'active' : ''} 
              onClick={() => onNavigate('output')}
            >
              Output
            </button>
          </li>
          <li>
            <button 
              className={currentPage === 'about' ? 'active' : ''} 
              onClick={() => onNavigate('about')}
            >
              About
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
