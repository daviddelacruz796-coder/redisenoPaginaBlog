import { useState } from 'react';
import './Navbar.css';
import logo from '../assets/logo.svg';

const Navbar = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const links = [
    'Inicio',
    'Películas',
    'Cines',
    'Chocolatería',
    'Corporativo'
  ];

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src={logo} alt="CineStar Logo" />
        </div>
        
        <div className="navbar-search">
          <input type="text" placeholder="Busca tu película, cine o actor..." />
          <div className="search-icon-wrapper">
            <svg 
              className="search-icon"
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
        </div>

        <div className="navbar-links-wrapper">
          <ul className="navbar-links">
            {links.map((link, index) => (
              <li key={index}>
                <a 
                  href="#" 
                  className={activeIndex === index ? 'active' : ''}
                  onClick={() => setActiveIndex(index)}
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
