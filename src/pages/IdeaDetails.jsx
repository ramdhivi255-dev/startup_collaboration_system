import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  FaCalendarAlt, FaUser, FaTags, FaArrowLeft,
  FaComments, FaTrashAlt, FaEdit, FaPaperPlane, FaSpinner
} from 'react-icons/fa';
import { getIdeaById, deleteIdea } from '../services/ideaService';
import { getComments, addComment, deleteComment } from '../services/commentService';
import useAuth from '../hooks/useAuth';

export default function IdeaDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [idea, setIdea] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState('');

  // Comments state
  const [comments, setComments] = useState([]);
  const [commentsLoading, setCommentsLoading] = useState(true);
  const [newComment, setNewComment] = useState('');
  const [commentSubmitting, setCommentSubmitting] = useState(false);

  // Toast state
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3500);
  };

  // Fetch idea from Firestore
  useEffect(() => {
    async function fetchIdea() {
      try {
        const data = await getIdeaById(id);
        if (!data) {
          setError('Idea not found.');
        } else {
          setIdea(data);
        }
      } catch (err) {
        console.error("Error fetching idea:", err);
        setError('Failed to load startup pitch.');
      } finally {
        setPageLoading(false);
      }
    }
    fetchIdea();
  }, [id]);

  // Fetch comments from Firestore subcollection
  useEffect(() => {
    async function fetchComments() {
      try {
        const data = await getComments(id);
        setComments(data);
      } catch (err) {
        console.error("Error fetching comments:", err);
      } finally {
        setCommentsLoading(false);
      }
    }
    fetchComments();
  }, [id]);

  const isOwner = idea && currentUser && idea.createdBy === currentUser.email;

  // Delete idea from Firestore
  const handleDeleteIdea = async () => {
    if (window.confirm("Are you sure you want to permanently delete this startup idea?")) {
      try {
        await deleteIdea(id);
        showToast('Startup idea deleted successfully.', 'success');
        setTimeout(() => navigate('/dashboard'), 1500);
      } catch (err) {
        console.error("Error deleting idea:", err);
        showToast('Failed to delete idea. Please try again.', 'danger');
      }
    }
  };

  // Post a new Firestore comment
  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      setCommentSubmitting(true);
      await addComment(id, newComment, currentUser.email);
      // Re-fetch comments to show updated list
      const updatedComments = await getComments(id);
      setComments(updatedComments);
      setNewComment('');
      showToast('Comment posted!', 'success');
    } catch (err) {
      console.error("Error posting comment:", err);
      showToast('Failed to post comment.', 'danger');
    } finally {
      setCommentSubmitting(false);
    }
  };

  // Delete a Firestore comment
  const handleDeleteComment = async (commentId) => {
    if (window.confirm("Delete this comment?")) {
      try {
        await deleteComment(id, commentId);
        setComments(prev => prev.filter(c => c.id !== commentId));
        showToast('Comment deleted.', 'success');
      } catch (err) {
        console.error("Error deleting comment:", err);
        showToast('Failed to delete comment.', 'danger');
      }
    }
  };

  if (pageLoading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-cyan" role="status">
          <span className="visually-hidden">Loading startup pitch...</span>
        </div>
      </div>
    );
  }

  if (error || !idea) {
    return (
      <div className="text-center py-5 glass-panel">
        <h2 className="text-white">{error || 'Idea Not Found'}</h2>
        <p className="text-secondary mb-4">The startup pitch you are looking for does not exist or has been removed.</p>
        <Link to="/dashboard" className="btn btn-gradient-primary rounded-pill px-4">
          <FaArrowLeft className="me-2" /> Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Toast Notification */}
      {toast.show && (
        <div className={`alert alert-${toast.type} border-0 bg-${toast.type} bg-opacity-10 text-${toast.type} position-fixed top-0 end-0 m-4 rounded-3 shadow-lg`}
          style={{ zIndex: 9999, minWidth: '280px' }}>
          {toast.message}
        </div>
      )}

      <Link to="/dashboard" className="btn btn-outline-secondary btn-sm text-light mb-4 rounded-pill d-inline-flex align-items-center gap-2">
        <FaArrowLeft />
        <span>Back to Dashboard</span>
      </Link>

      <div className="row g-4">
        {/* Main Idea Pitch */}
        <div className="col-lg-8">
          <div className="card glass-panel p-4 p-md-5 mb-4">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 border-bottom border-secondary pb-3 mb-4">
              <div>
                <span className="badge badge-category mb-2">{idea.category}</span>
                <h1 className="h2 text-white mb-0">{idea.title}</h1>
              </div>
              {isOwner && (
                <div className="d-flex gap-2">
                  <button onClick={() => navigate(`/ideas/${id}/edit`)} className="btn btn-sm btn-outline-light d-flex align-items-center gap-2 rounded-pill px-3">
                    <FaEdit /> <span>Edit</span>
                  </button>
                  <button onClick={handleDeleteIdea} className="btn btn-sm btn-gradient-secondary d-flex align-items-center gap-2 rounded-pill px-3">
                    <FaTrashAlt /> <span>Delete</span>
                  </button>
                </div>
              )}
            </div>

            <div className="mb-4">
              <h5 className="text-cyan mb-2">Elevator Pitch</h5>
              <p className="text-secondary lead fs-6">{idea.description}</p>
            </div>

            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <div className="p-3 rounded-3" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h6 className="text-white mb-2">Problem Statement</h6>
                  <p className="text-secondary small mb-0">{idea.problemStatement}</p>
                </div>
              </div>
              <div className="col-md-6">
                <div className="p-3 rounded-3" style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
                  <h6 className="text-white mb-2">Proposed Solution</h6>
                  <p className="text-secondary small mb-0">{idea.proposedSolution}</p>
                </div>
              </div>
            </div>

            <div>
              <h6 className="text-white mb-2">Technologies Needed / Suggested</h6>
              <div className="d-flex flex-wrap gap-2">
                {idea.technologiesUsed && idea.technologiesUsed.split(',').map((tech, index) => (
                  <span key={index} className="badge bg-secondary bg-opacity-25 text-white border border-secondary px-3 py-2 rounded-pill small">
                    {tech.trim()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar: Metadata & Comments */}
        <div className="col-lg-4">
          <div className="card glass-panel p-4 mb-4">
            <h5 className="text-white mb-3 border-bottom border-secondary pb-2">Pitch Metadata</h5>
            <div className="d-flex flex-column gap-3">
              <div className="d-flex align-items-center gap-2 text-secondary small">
                <FaUser className="text-cyan" />
                <span>By: <strong>{idea.createdBy}</strong></span>
              </div>
              <div className="d-flex align-items-center gap-2 text-secondary small">
                <FaCalendarAlt className="text-cyan" />
                <span>Date: <strong>{idea.createdDate}</strong></span>
              </div>
              <div className="d-flex align-items-center gap-2 text-secondary small">
                <FaTags className="text-cyan" />
                <span>Domain: <strong>{idea.category}</strong></span>
              </div>
            </div>
          </div>

          {/* Firestore Comments Panel */}
          <div className="card glass-panel p-4">
            <h5 className="text-white mb-3 d-flex align-items-center gap-2 border-bottom border-secondary pb-2">
              <FaComments className="text-cyan" />
              <span>Comments ({comments.length})</span>
            </h5>

            <form onSubmit={handleAddComment} className="mb-4">
              <div className="input-group">
                <input
                  type="text"
                  className="form-control form-control-dark"
                  placeholder="Ask a question or offer to collaborate..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  required
                  disabled={commentSubmitting}
                />
                <button type="submit" className="btn btn-gradient-primary" disabled={commentSubmitting}>
                  {commentSubmitting ? <FaSpinner className="fa-spin" /> : <FaPaperPlane />}
                </button>
              </div>
            </form>

            <div className="d-flex flex-column gap-3" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {commentsLoading ? (
                <div className="text-center py-3">
                  <div className="spinner-border spinner-border-sm text-cyan" role="status"></div>
                </div>
              ) : comments.length > 0 ? comments.map(comment => (
                <div key={comment.id} className="p-3 rounded-3" style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <div className="d-flex justify-content-between align-items-center mb-1">
                    <span className="text-cyan small fw-bold text-truncate" style={{ maxWidth: '180px' }}>
                      {comment.author.split('@')[0]}
                    </span>
                    <div className="d-flex align-items-center gap-2">
                      <span className="text-muted" style={{ fontSize: '0.72rem' }}>{comment.createdAt}</span>
                      {comment.author === currentUser.email && (
                        <button type="button" className="btn btn-link text-danger p-0 border-0" style={{ fontSize: '0.82rem' }}
                          onClick={() => handleDeleteComment(comment.id)}>
                          <FaTrashAlt />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-secondary small mb-0">{comment.text}</p>
                </div>
              )) : (
                <div className="text-center py-4 text-muted small">
                  No comments yet. Start the conversation!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
