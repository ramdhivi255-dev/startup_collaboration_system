import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FaLightbulb, FaUser, FaPlus, FaSignOutAlt, FaSignInAlt, FaUserPlus } from 'react-icons/fa';
import useAuth from '../hooks/useAuth';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error("Failed to log out:", error);
      alert("Failed to log out: " + error.message);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark glass-navbar">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to={currentUser ? "/dashboard" : "/"}>
          <FaLightbulb className="text-warning fs-3" />
          <span>IdeaSpark</span>
        </Link>
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            {currentUser ? (
              <>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active text-cyan' : ''}`} to="/dashboard">
                    Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active text-cyan' : ''}`} to="/create-idea">
                    <FaPlus className="me-1" /> Create Idea
                  </NavLink>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active text-cyan' : ''}`} to="/">
                  Home
                </NavLink>
              </li>
            )}
          </ul>
          
          <div className="d-flex align-items-center gap-3">
            {currentUser ? (
              <>
                <Link to="/profile" className="btn btn-outline-light d-flex align-items-center gap-2 btn-sm px-3 rounded-pill">
                  <FaUser />
                  <span>{currentUser.email}</span>
                </Link>
                <button onClick={handleLogout} className="btn btn-gradient-secondary d-flex align-items-center gap-2 btn-sm px-3 rounded-pill">
                  <FaSignOutAlt />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline-light d-flex align-items-center gap-2 btn-sm px-3 rounded-pill">
                  <FaSignInAlt />
                  <span>Login</span>
                </Link>
                <Link to="/register" className="btn btn-gradient-primary d-flex align-items-center gap-2 btn-sm px-3 rounded-pill">
                  <FaUserPlus />
                  <span>Register</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
