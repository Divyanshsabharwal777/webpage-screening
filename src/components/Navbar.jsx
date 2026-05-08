import { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <div className="navbar-logo">
          <img src="/logo.png" alt="FloraVision" className="navbar-logo-icon" />
          <span className="navbar-logo-text">FloraVision.</span>
        </div>

        {/* Desktop - Center */}
        <div className="navbar-links">
          <a href="#" className="navbar-link navbar-link-active">
            Home
          </a>
          
          <div className="navbar-dropdown">
            <button className="navbar-link navbar-link-dropdown">
              Plants Type
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9"></polyline>
              </svg>
            </button>
            <div className="navbar-dropdown-menu">
              <a href="#" className="navbar-dropdown-item">Indoor Plants</a>
              <a href="#" className="navbar-dropdown-item">Outdoor Plants</a>
            </div>
          </div>

          <a href="#" className="navbar-link">
            More
          </a>
          <a href="#" className="navbar-link">
            Contact
          </a>
        </div>

        {/* Right Icons */}
        <div className="navbar-right">
          {/* Search */}
          <button className="navbar-icon-btn" aria-label="Search">
            <img src="/search.png" alt="Search" style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
          </button>
          {/* Shopping Bag */}
          <button className="navbar-icon-btn" aria-label="Cart">
            <img src="/bag.png" alt="Bag" style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
          </button>
          {/* Hamburger Menu */}
          <button className="navbar-icon-btn" aria-label="Menu">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="4" y1="9" x2="20" y2="9"></line>
              <line x1="10" y1="15" x2="20" y2="15"></line>
            </svg>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="navbar-mobile-toggle"
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="navbar-mobile-menu">
          <a href="#" className="navbar-mobile-link">Home</a>
          <a href="#" className="navbar-mobile-link">Plants Type</a>
          <a href="#" className="navbar-mobile-link">More</a>
          <a href="#" className="navbar-mobile-link">Contact</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
