import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Home } from 'lucide-react';

export const Navbar: React.FC = () => {
  return (
    <header className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-brand">
          <Building2 className="nav-logo" />
          <span className="brand-text">EstateAI <span className="brand-badge">Predictor</span></span>
        </Link>
        <div className="nav-links">
          <Link to="/" className="nav-link">
            <Home size={16} />
            <span>Home</span>
          </Link>
        </div>
      </div>
    </header>
  );
};
