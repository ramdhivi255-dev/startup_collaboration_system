import React from 'react';
import { Link } from 'react-router-dom';
import { FaExclamationTriangle, FaHome } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div className="row justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
      <div className="col-md-6 text-center">
        <div className="card glass-panel p-5">
          <div className="p-4 bg-opacity-10 bg-pink-500 rounded-circle text-cyan mb-4 d-inline-flex mx-auto" style={{ width: 'fit-content' }}>
            <FaExclamationTriangle className="display-4 text-warning" />
          </div>
          <h1 className="h2 text-white mb-2">404 - Page Not Found</h1>
          <p className="text-secondary mb-4">
            The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
          </p>
          <Link to="/" className="btn btn-gradient-primary px-4 py-2.5 rounded-pill d-inline-flex align-items-center gap-2 mx-auto">
            <FaHome />
            <span>Go Back Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
