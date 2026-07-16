import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaLightbulb, FaCode, FaCheck, FaEye, FaPen } from 'react-icons/fa';
import { createIdea } from '../services/ideaService';
import useAuth from '../hooks/useAuth';

const CATEGORIES = ['Healthcare', 'FinTech', 'EdTech', 'SaaS', 'Other'];

export default function CreateIdea() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    problemStatement: '',
    proposedSolution: '',
    category: 'Healthcare',
    technologiesUsed: ''
  });
  const [activeTab, setActiveTab] = useState('edit'); // 'edit' or 'preview'
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { currentUser } = useAuth();
  const navigate = useNavigate();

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
      await createIdea(formData, currentUser.email);
      alert('Idea submitted successfully!');
      navigate('/dashboard');
    } catch (err) {
      console.error("Error creating startup idea in Firestore:", err);
      setError('Failed to publish startup idea. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="mb-4">
        <h1 className="h2 text-white mb-1">Submit a New Idea</h1>
        <p className="text-secondary">Pitch your project idea and connect with potential collaborators.</p>
      </div>

      {/* Tabs */}
      <div className="d-flex border-bottom border-secondary mb-4">
        <button 
          className={`btn btn-link nav-link text-decoration-none px-4 py-2 d-flex align-items-center gap-2 ${activeTab === 'edit' ? 'text-cyan border-bottom border-cyan border-3' : 'text-secondary'}`}
          onClick={() => setActiveTab('edit')}
        >
          <FaPen size={14} /> Edit Pitch
        </button>
        <button 
          className={`btn btn-link nav-link text-decoration-none px-4 py-2 d-flex align-items-center gap-2 ${activeTab === 'preview' ? 'text-cyan border-bottom border-cyan border-3' : 'text-secondary'}`}
          onClick={() => setActiveTab('preview')}
        >
          <FaEye size={14} /> Live Preview
        </button>
      </div>

      {error && <div className="alert alert-danger border-0 bg-danger bg-opacity-10 text-danger mb-4">{error}</div>}

      {activeTab === 'edit' ? (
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
                      placeholder="e.g. HealthSync AI"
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
                    placeholder="Provide a concise summary of your startup idea..."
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
                    placeholder="What specific issue does your idea resolve? Why is this a problem?"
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
                    placeholder="How does your product solve the problem? What is the core value proposition?"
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
                      placeholder="e.g. React, Node.js, Firebase, TensorFlow (comma separated)"
                      value={formData.technologiesUsed}
                      onChange={handleChange}
                      required 
                    />
                  </div>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn btn-gradient-primary px-4 py-2.5 rounded-3 d-flex align-items-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  <span>Submitting Pitch...</span>
                </>
              ) : (
                <>
                  <FaCheck />
                  <span>Publish Startup Idea</span>
                </>
              )}
            </button>
          </form>
        </div>
      ) : (
        /* Preview Card rendering */
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card idea-card h-100">
              <div className="idea-card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <span className="badge badge-category">{formData.category || 'Category'}</span>
                  <span className="text-secondary small">Just now</span>
                </div>
                <h3 className="h5 text-white mb-2">{formData.title || 'Untitled Pitch'}</h3>
                <p className="text-secondary small mb-4 flex-grow-1">
                  {formData.description || 'Elevator pitch summary will show here.'}
                </p>
                
                <div className="border-top border-secondary pt-3 mt-auto">
                  <div className="d-flex align-items-center justify-content-between">
                    <span className="text-secondary small">
                      By: {currentUser.email.split('@')[0]}
                    </span>
                    <button disabled className="btn btn-sm btn-outline-light rounded-pill px-3">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center mt-3 text-secondary small">
              This card will display in the main Dashboard feed.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
