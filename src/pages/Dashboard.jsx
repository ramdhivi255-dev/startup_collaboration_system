import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaSearch, FaPlus, FaFilter, FaCalendarAlt, FaUser } from 'react-icons/fa';
import { getAllIdeas } from '../services/ideaService';

const CATEGORIES = ['All', 'Healthcare', 'FinTech', 'EdTech', 'SaaS', 'Other'];

export default function Dashboard() {
  const [ideas, setIdeas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    async function fetchIdeas() {
      try {
        setError('');
        const data = await getAllIdeas();
        setIdeas(data);
      } catch (err) {
        console.error("Error fetching ideas from Firestore:", err);
        setError('Failed to fetch ideas. Please try again later.');
      } finally {
        setLoading(false);
      }
    }
    fetchIdeas();
  }, []);

  // Filter ideas based on search and category
  const filteredIdeas = ideas.filter(idea => {
    const titleMatch = idea.title ? idea.title.toLowerCase().includes(searchQuery.toLowerCase()) : false;
    const descMatch = idea.description ? idea.description.toLowerCase().includes(searchQuery.toLowerCase()) : false;
    const matchesSearch = titleMatch || descMatch;
    
    const matchesCategory = selectedCategory === 'All' || idea.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="animate-fade-in">
      {/* Upper header */}
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3 mb-5">
        <div>
          <h1 className="h2 text-white mb-1">Discover Startup Ideas</h1>
          <p className="text-secondary mb-0">Browse existing concepts or share your own to start collaborating.</p>
        </div>
        <Link to="/create-idea" className="btn btn-gradient-primary d-flex align-items-center gap-2 rounded-pill px-4">
          <FaPlus />
          <span>Submit New Idea</span>
        </Link>
      </div>

      {/* Filter and Search Bar */}
      <div className="card glass-panel p-4 mb-4">
        <div className="row g-3 align-items-center">
          <div className="col-lg-6">
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0 border-secondary text-secondary">
                <FaSearch />
              </span>
              <input 
                type="text" 
                className="form-control form-control-dark border-start-0 ps-0" 
                placeholder="Search ideas by title or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
          <div className="col-lg-6 d-flex flex-wrap gap-2 justify-content-lg-end">
            <span className="d-flex align-items-center gap-2 text-secondary me-2 small">
              <FaFilter /> Category:
            </span>
            {CATEGORIES.map(category => (
              <button 
                key={category} 
                className={`btn btn-sm rounded-pill px-3 ${selectedCategory === category ? 'btn-gradient-primary' : 'btn-outline-secondary text-light'}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Error handling */}
      {error && <div className="alert alert-danger border-0 bg-danger bg-opacity-10 text-danger mb-4">{error}</div>}

      {/* Loading Indicator */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-cyan" role="status">
            <span className="visually-hidden">Loading ideas feed...</span>
          </div>
        </div>
      ) : filteredIdeas.length > 0 ? (
        <div className="row g-4">
          {filteredIdeas.map(idea => (
            <div key={idea.id} className="col-md-6 col-lg-4">
              <div className="card idea-card">
                <div className="idea-card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span className="badge badge-category">{idea.category}</span>
                    <span className="text-secondary small d-flex align-items-center gap-1">
                      <FaCalendarAlt />
                      {idea.createdDate}
                    </span>
                  </div>
                  <h3 className="h5 text-white mb-2">{idea.title}</h3>
                  <p className="text-secondary small mb-4 flex-grow-1 line-clamp-3">
                    {idea.description}
                  </p>
                  
                  <div className="border-top border-secondary pt-3 mt-auto">
                    <div className="d-flex align-items-center justify-content-between">
                      <span className="text-secondary small d-flex align-items-center gap-1 text-truncate" style={{ maxWidth: '140px' }}>
                        <FaUser />
                        {idea.createdBy ? idea.createdBy.split('@')[0] : 'anonymous'}
                      </span>
                      <Link to={`/ideas/${idea.id}`} className="btn btn-sm btn-outline-light rounded-pill px-3">
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-5 glass-panel mt-4">
          <p className="text-secondary mb-0">No startup ideas match your search criteria. Be the first to add one!</p>
        </div>
      )}
    </div>
  );
}
