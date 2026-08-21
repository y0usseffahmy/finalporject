import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="not-found-page card">
      <AlertTriangle className="warning-icon" size={48} />
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn btn-primary">
        <Home size={18} /> Back to Home
      </Link>
    </div>
  );
};
