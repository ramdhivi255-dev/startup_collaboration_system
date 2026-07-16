import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateIdea from './pages/CreateIdea';
import IdeaDetails from './pages/IdeaDetails';
import EditIdea from './pages/EditIdea';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Using HashRouter for GitHub Pages compatibility
// Routes will use /#/ prefix (e.g. /#/dashboard, /#/login)
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            
            {/* Protected Routes */}
            <Route 
              path="dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="create-idea" 
              element={
                <ProtectedRoute>
                  <CreateIdea />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="ideas/:id" 
              element={
                <ProtectedRoute>
                  <IdeaDetails />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="ideas/:id/edit" 
              element={
                <ProtectedRoute>
                  <EditIdea />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />
            
            {/* Fallback Catch-All */}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}
