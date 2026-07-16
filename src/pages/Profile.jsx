import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaEnvelope, FaBriefcase, FaCode, FaCheck, FaEdit, FaFolder } from 'react-icons/fa';
import { getIdeasByUser } from '../services/ideaService';
import useAuth from '../hooks/useAuth';

export default function Profile() {
  const { currentUser } = useAuth();

  const [profile, setProfile] = useState({
    name: currentUser?.email?.split('@')[0] || 'User',
    role: 'Entrepreneur & Innovator',
    skills: 'React, Firebase',
    bio: 'Passionate about building the next big thing. Looking for collaborators!'
  });

  const [userIdeas, setUserIdeas] = useState([]);
  const [ideasLoading, setIdeasLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ ...profile });
  const [activeTab, setActiveTab] = useState('pitches');
  const [saving, setSaving] = useState(false);

  // Fetch this user's ideas from Firestore
  useEffect(() => {
    async function fetchUserIdeas() {
      try {
        const data = await getIdeasByUser(currentUser.email);
        setUserIdeas(data);
      } catch (err) {
        console.error("Error fetching user ideas:", err);
      } finally {
        setIdeasLoading(false);
      }
    }
    if (currentUser?.email) {
      fetchUserIdeas();
    }
  }, [currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    setSaving(true);
    // Profile info is stored locally (Firebase user profile update will be in Phase 5 polish)
    setTimeout(() => {
      setProfile({ ...formData });
      setEditMode(false);
      setSaving(false);
      setActiveTab('pitches');
    }, 800);
  };

  return (
    <div className="animate-fade-in">
      <div className="row g-4">
        {/* Profile Sidebar */}
        <div className="col-lg-4">
          <div className="card glass-panel text-center p-4">
            <div className="mx-auto mb-3 d-flex align-items-center justify-content-center rounded-circle text-cyan fs-1"
              style={{ width: '90px', height: '90px', backgroundColor: 'rgba(99,102,241,0.15)' }}>
              <FaUser />
            </div>
            <h3 className="h4 text-white mb-1">{profile.name}</h3>
            <p className="text-cyan small mb-3">{profile.role}</p>
            <hr className="border-secondary my-3" />
            <p className="text-secondary small mb-4 text-start">"{profile.bio}"</p>
            <div className="d-flex flex-column gap-3 text-start small">
              <div className="d-flex align-items-center gap-2 text-secondary">
                <FaEnvelope className="text-cyan" />
                <span className="text-truncate">{currentUser?.email}</span>
              </div>
              <div className="d-flex align-items-center gap-2 text-secondary">
                <FaBriefcase className="text-cyan" />
                <span>{profile.role}</span>
              </div>
              <div className="d-flex align-items-center gap-2 text-secondary">
                <FaCode className="text-cyan" />
                <span>{profile.skills}</span>
              </div>
            </div>
            <button
              className="btn btn-outline-light rounded-pill btn-sm mt-4 w-100 d-flex align-items-center justify-content-center gap-2"
              onClick={() => { setEditMode(true); setActiveTab('settings'); }}
            >
              <FaEdit /> <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="col-lg-8">
          <div className="d-flex border-bottom border-secondary mb-4">
            <button
              className={`btn btn-link nav-link text-decoration-none px-4 py-2 d-flex align-items-center gap-2 ${activeTab === 'pitches' ? 'text-cyan border-bottom border-cyan border-3' : 'text-secondary'}`}
              onClick={() => setActiveTab('pitches')}
            >
              <FaFolder size={14} /> My Pitches ({userIdeas.length})
            </button>
            <button
              className={`btn btn-link nav-link text-decoration-none px-4 py-2 d-flex align-items-center gap-2 ${activeTab === 'settings' ? 'text-cyan border-bottom border-cyan border-3' : 'text-secondary'}`}
              onClick={() => setActiveTab('settings')}
            >
              <FaEdit size={14} /> Edit Profile Info
            </button>
          </div>

          {activeTab === 'pitches' ? (
            <>
              {ideasLoading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-cyan" role="status">
                    <span className="visually-hidden">Loading ideas...</span>
                  </div>
                </div>
              ) : userIdeas.length > 0 ? (
                <div className="row g-4">
                  {userIdeas.map(idea => (
                    <div key={idea.id} className="col-md-6">
                      <div className="card idea-card">
                        <div className="idea-card-body d-flex flex-column">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <span className="badge badge-category">{idea.category}</span>
                            <span className="text-secondary small">{idea.createdDate}</span>
                          </div>
                          <h4 className="h5 text-white mb-2">{idea.title}</h4>
                          <p className="text-secondary small mb-4 flex-grow-1">{idea.description}</p>
                          <div className="border-top border-secondary pt-3 mt-auto d-flex justify-content-end gap-2">
                            <Link to={`/ideas/${idea.id}/edit`} className="btn btn-sm btn-outline-light rounded-pill px-3">
                              <FaEdit className="me-1" /> Edit
                            </Link>
                            <Link to={`/ideas/${idea.id}`} className="btn btn-sm btn-gradient-primary rounded-pill px-3">
                              View Pitch
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-5 glass-panel">
                  <p className="text-secondary mb-3">You haven't submitted any startup pitches yet.</p>
                  <Link to="/create-idea" className="btn btn-gradient-primary rounded-pill px-4">
                    Submit Your First Idea
                  </Link>
                </div>
              )}
            </>
          ) : (
            <div className="card glass-panel p-4 p-md-5">
              <h4 className="text-white mb-4">Edit Profile Settings</h4>
              <form onSubmit={handleSave}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label text-secondary small">Display Name</label>
                    <input type="text" name="name" className="form-control form-control-dark"
                      value={formData.name} onChange={handleInputChange} required />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-secondary small">Professional Role</label>
                    <input type="text" name="role" className="form-control form-control-dark"
                      value={formData.role} onChange={handleInputChange} required />
                  </div>
                  <div className="col-12">
                    <label className="form-label text-secondary small">Skills (Comma-separated)</label>
                    <input type="text" name="skills" className="form-control form-control-dark"
                      value={formData.skills} onChange={handleInputChange} required />
                  </div>
                  <div className="col-12 mb-2">
                    <label className="form-label text-secondary small">Short Bio</label>
                    <textarea name="bio" className="form-control form-control-dark" rows="3"
                      value={formData.bio} onChange={handleInputChange} required></textarea>
                  </div>
                </div>
                <div className="d-flex gap-2 mt-3">
                  <button type="submit" className="btn btn-gradient-primary px-4 py-2 rounded-3 d-flex align-items-center gap-2" disabled={saving}>
                    {saving ? <span className="spinner-border spinner-border-sm" role="status"></span> : <FaCheck />}
                    <span>Save Changes</span>
                  </button>
                  <button type="button" className="btn btn-outline-secondary text-light px-4 py-2 rounded-3"
                    onClick={() => { setFormData({ ...profile }); setActiveTab('pitches'); }}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
