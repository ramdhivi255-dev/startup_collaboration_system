import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      
      <main className="container py-5 flex-grow-1 animate-fade-in">
        <Outlet />
      </main>

      <footer className="py-4 mt-auto border-top border-secondary" style={{ backgroundColor: 'rgba(15, 23, 42, 0.9)' }}>
        <div className="container text-center">
          <p className="mb-1 text-muted">
            &copy; {new Date().getFullYear()} IdeaSpark. Sparking Innovation Together.
          </p>
          <small className="text-secondary">
            Built with React, Bootstrap 5, and Firebase Backend.
          </small>
        </div>
      </footer>
    </div>
  );
}
