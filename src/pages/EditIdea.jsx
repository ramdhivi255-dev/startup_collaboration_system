import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaLightbulb, FaCode, FaCheck, FaTimes, FaUndo } from 'react-icons/fa';
import { getIdeaById, updateIdea } from '../services/ideaService';
import useAuth from '../hooks/useAuth';

const CATEGORIES = ['Healthcare', 'FinTech', 'EdTech', 'SaaS', 'Other'];

export default function EditIdea() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    problemStatement: '',
    proposedSolution: '',
    category: 'Healthcare',
    technologiesUsed: ''
  });
  
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadIdea() {
      try {
        const idea = await getIdeaById(id);
        if (!idea) {
          setError('Idea not found.');
          setInitialLoading(false);
          return;
        }
        
        // Security check: Only the creator of the idea can edit it
        if (idea.createdBy !== currentUser.email) {
          alert("Unauthorized access. You do not own this startup pitch.");
          navigate('/dashboard');
          return;
        }

        setFormData({
          title: idea.title,
          description: idea.description,
          problemStatement: idea.problemStatement,
          proposedSolution: idea.proposedSolution,
          category: idea.category,
          technologiesUsed: idea.technologiesUsed
        });
      } catch (err) {
        console.error("Error loading idea for edit:", err);
        setError('Failed to fetch idea data.');
      } finally {
        setInitialLoading(false);
      }
    }
    loadIdea();
  }, [id, currentUser, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { title, description, problemStatement, proposedSolution, category, technologiesUsed } = formData;
    
    if (!title || !description || !problemStatement || !proposedSolution || !category || !technologiesUsed) {
      setError('Please fill out all required fields.');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await updateIdea(id, formData);
      alert('Idea updated successfully!');
      navigate(`/ideas/${id}`);
    } catch (err) {
      console.error("Error updating idea:", err);
      setError('Failed to save changes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-cyan" role="status">
          <span className="visually-hidden">Loading idea settings...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-4">
        <h1 className="h2 text-white mb-1">Edit Your Pitch</h1>
        <p className="text-secondary">Refine details, update the technical stack, or clarify your value proposition.</p>
      </div>

      {error && <div className="alert alert-danger border-0 bg-danger bg-opacity-10 text-danger mb-4">{error}</div>}

      <div className="card glass-panel p-4 p-md-5">
        <form onSubmit={handleSubmit} noValidate>
          <div className="row g-4">
            <div className="col-md-8">
              <div className="mb-3">
                <label className="form-label text-secondary small">Idea Title *</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 border-secondary text-secondary">
                    <FaLightbulb />
                  </span>
                  <input 
                    type="text" 
                    name="title"
                    className="form-control form-control-dark border-start-0 ps-0" 
                    value={formData.title}
                    onChange={handleChange}
                    required 
                  />
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="mb-3">
                <label className="form-label text-secondary small">Category *</label>
                <select 
                  name="category"
                  className="form-select form-control-dark"
                  value={formData.category}
                  onChange={handleChange}
                >
                  {CATEGORIES.map(cat => (
                    <option key={cat} value={cat} className="bg-dark text-white">{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="col-12">
              <div className="mb-3">
                <label className="form-label text-secondary small">Elevator Pitch / Brief Description *</label>
                <textarea 
                  name="description"
                  className="form-control form-control-dark" 
                  rows="3"
                  value={formData.description}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
            </div>

            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label text-secondary small">Problem Statement *</label>
                <textarea 
                  name="problemStatement"
                  className="form-control form-control-dark" 
                  rows="4"
                  value={formData.problemStatement}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
            </div>

            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label text-secondary small">Proposed Solution *</label>
                <textarea 
                  name="proposedSolution"
                  className="form-control form-control-dark" 
                  rows="4"
                  value={formData.proposedSolution}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
            </div>

            <div className="col-12">
              <div className="mb-4">
                <label className="form-label text-secondary small">Technologies Used *</label>
                <div className="input-group">
                  <span className="input-group-text bg-transparent border-end-0 border-secondary text-secondary">
                    <FaCode />
                  </span>
                  <input 
                    type="text" 
                    name="technologiesUsed"
                    className="form-control form-control-dark border-start-0 ps-0" 
                    value={formData.technologiesUsed}
                    onChange={handleChange}
                    required 
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="d-flex gap-3">
            <button 
              type="submit" 
              className="btn btn-gradient-primary px-4 py-2.5 rounded-3 d-flex align-items-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  <span>Saving Updates...</span>
                </>
              ) : (
                <>
                  <FaCheck />
                  <span>Save Changes</span>
                </>
              )}
            </button>
            <button 
              type="button" 
              className="btn btn-outline-secondary text-light px-4 py-2.5 rounded-3 d-flex align-items-center gap-2"
              onClick={() => navigate(`/ideas/${id}`)}
            >
              <FaTimes />
              <span>Cancel</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
