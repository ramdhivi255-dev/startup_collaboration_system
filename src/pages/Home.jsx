import React from 'react';
import { Link } from 'react-router-dom';
import { FaLightbulb, FaComments, FaUsers, FaSearch } from 'react-icons/fa';

export default function Home() {
  return (
    <div className="text-center py-5 animate-fade-in">
      {/* Hero Section */}
      <div className="row justify-content-center mb-5">
        <div className="col-lg-8">
          <span className="badge bg-indigo-600 badge-category mb-3 px-3 py-2 rounded-pill fs-6">
            Spark & Collaborate
          </span>
          <h1 className="display-4 fw-extrabold text-white mb-3">
            Where Big Startup Ideas <br />
            <span style={{ 
              background: 'linear-gradient(to right, #6366f1, #ec4899, #a855f7)', 
              WebkitBackgroundClip: 'text', 
              WebkitTextFillColor: 'transparent' 
            }}>
              Spark and Grow
            </span>
          </h1>
          <p className="lead text-secondary mb-4 fs-5">
            IdeaSpark is a modern collaboration platform for entrepreneurs, developers, and students to share, validate, search, and co-create startup concepts.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/register" className="btn btn-gradient-primary btn-lg px-4 rounded-pill">
              Get Started Free
            </Link>
            <Link to="/login" className="btn btn-outline-light btn-lg px-4 rounded-pill">
              Explore Ideas
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="row g-4 mt-5">
        <div className="col-md-4">
          <div className="card idea-card text-start">
            <div className="card-body p-4 d-flex flex-column h-100">
              <div className="p-3 bg-opacity-10 bg-indigo-500 rounded-3 text-cyan mb-3 w-fit" style={{ width: 'fit-content', backgroundColor: 'rgba(99, 102, 241, 0.15)' }}>
                <FaLightbulb className="fs-3" />
              </div>
              <h4 className="card-title text-white mb-2">Share Concepts</h4>
              <p className="card-text text-secondary">
                Publish your startup ideas complete with problem statements, proposed solutions, categories, and technical stacks to invite valuable feedback.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card idea-card text-start">
            <div className="card-body p-4 d-flex flex-column h-100">
              <div className="p-3 bg-opacity-10 bg-pink-500 rounded-3 text-cyan mb-3 w-fit" style={{ width: 'fit-content', backgroundColor: 'rgba(236, 72, 153, 0.15)' }}>
                <FaComments className="fs-3" />
              </div>
              <h4 className="card-title text-white mb-2">Collaborative Feedback</h4>
              <p className="card-text text-secondary">
                Discuss suggestions, feature requests, and pivot paths through threaded comments with other builders and industry mentors.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card idea-card text-start">
            <div className="card-body p-4 d-flex flex-column h-100">
              <div className="p-3 bg-opacity-10 bg-purple-500 rounded-3 text-cyan mb-3 w-fit" style={{ width: 'fit-content', backgroundColor: 'rgba(168, 85, 247, 0.15)' }}>
                <FaSearch className="fs-3" />
              </div>
              <h4 className="card-title text-white mb-2">Search & Filter</h4>
              <p className="card-text text-secondary">
                Find exactly what you're interested in by searching through keywords or filtering by popular categories like AI, EdTech, SaaS, or FinTech.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
