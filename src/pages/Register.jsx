import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaUserPlus, FaEnvelope, FaLock } from 'react-icons/fa';
import useAuth from '../hooks/useAuth';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { signup } = useAuth();
  const navigate = useNavigate();

  const getFriendlyErrorMessage = (code) => {
    switch (code) {
      case 'auth/email-already-in-use':
        return 'An account already exists with this email address.';
      case 'auth/invalid-email':
        return 'The email address format is invalid.';
      case 'auth/weak-password':
        return 'The password is too weak. Please use at least 6 characters.';
      default:
        return 'Failed to create account. Please try again later.';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await signup(email, password);
      alert('Account created successfully!');
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError(getFriendlyErrorMessage(err.code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="row justify-content-center align-items-center animate-fade-in" style={{ minHeight: '60vh' }}>
      <div className="col-md-5">
        <div className="card glass-panel p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="p-3 bg-opacity-10 bg-indigo-500 rounded-circle text-cyan mb-3 d-inline-flex">
              <FaUserPlus className="fs-3" />
            </div>
            <h2 className="text-white">Create Account</h2>
            <p className="text-secondary small">Join our network of innovators</p>
          </div>

          {error && (
            <div className="alert alert-danger border-0 bg-danger bg-opacity-10 text-danger text-start small mb-4">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label className="form-label text-secondary small">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 border-secondary text-secondary">
                  <FaEnvelope />
                </span>
                <input 
                  type="email" 
                  className="form-control form-control-dark border-start-0 ps-0" 
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label text-secondary small">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 border-secondary text-secondary">
                  <FaLock />
                </span>
                <input 
                  type="password" 
                  className="form-control form-control-dark border-start-0 ps-0" 
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label text-secondary small">Confirm Password</label>
              <div className="input-group">
                <span className="input-group-text bg-transparent border-end-0 border-secondary text-secondary">
                  <FaLock />
                </span>
                <input 
                  type="password" 
                  className="form-control form-control-dark border-start-0 ps-0" 
                  placeholder="Repeat your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required 
                />
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-gradient-primary w-100 py-2.5 rounded-3 d-flex align-items-center justify-content-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <FaUserPlus />
                  <span>Register</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-4">
            <p className="text-secondary small">
              Already have an account? <Link to="/login" className="text-cyan text-decoration-none">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
