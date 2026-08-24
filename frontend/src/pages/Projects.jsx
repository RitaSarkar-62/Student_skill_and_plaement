import { useState, useEffect } from 'react';
import {
  FolderGit2,
  Plus,
  ExternalLink,
  Trash2,
  Code2,
  AlertCircle,
  CheckCircle2,
  RefreshCw
} from 'lucide-react';
import { GithubIcon } from '../components/Icons';
import { projectsAPI, getErrorMessage } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import './Projects.css';

export default function Projects() {
  const [projectsList, setProjectsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    githubUrl: '',
    liveUrl: ''
  });

  const fetchProjects = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await projectsAPI.getProjects();
      if (data && data.projects) {
        setProjectsList(data.projects);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.description.trim()) return;

    setCreating(true);
    setError('');

    try {
      const techArray = formData.technologies
        ? formData.technologies.split(',').map(t => t.trim()).filter(Boolean)
        : [];

      const data = await projectsAPI.createProject({
        title: formData.title.trim(),
        description: formData.description.trim(),
        technologies: techArray,
        githubUrl: formData.githubUrl.trim(),
        liveUrl: formData.liveUrl.trim()
      });

      if (data && data.project) {
        setProjectsList(prev => [data.project, ...prev]);
        setFormData({
          title: '',
          description: '',
          technologies: '',
          githubUrl: '',
          liveUrl: ''
        });
        setIsAddModalOpen(false);
        setSuccessMsg('Project created successfully!');
        setTimeout(() => setSuccessMsg(''), 3000);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (!window.confirm('Are you sure you want to remove this project?')) return;

    try {
      await projectsAPI.deleteProject(projectId);
      setProjectsList(prev => prev.filter(p => p._id !== projectId));
      setSuccessMsg('Project removed successfully.');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Spinner size="lg" label="Loading projects..." />
      </div>
    );
  }

  return (
    <div className="page-wrapper projects-container">
      {/* Page Header */}
      <div className="page-header projects-header-flex">
        <div>
          <h1 className="page-title">Technical Project Showcase</h1>
          <p className="page-subtitle">
            Demonstrate production-grade code, system architecture, and UI implementations to recruiters.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="outline" size="md" icon={<RefreshCw size={16} />} onClick={fetchProjects}>
            Refresh
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={<Plus size={18} />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add New Project
          </Button>
        </div>
      </div>

      {successMsg && (
        <div className="profile-alert success-alert" style={{ marginBottom: '1.25rem' }}>
          <CheckCircle2 size={18} />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="badge badge-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem', marginBottom: '1.5rem' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Projects Grid */}
      {projectsList.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 1rem', background: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <FolderGit2 size={40} className="text-primary" style={{ margin: '0 auto 1rem' }} />
          <h3>No projects in showcase yet</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Showcase your best software engineering projects with GitHub repositories and live demo links.
          </p>
          <Button variant="primary" size="md" icon={<Plus size={16} />} onClick={() => setIsAddModalOpen(true)}>
            Add Your First Project
          </Button>
        </div>
      ) : (
        <div className="grid-2 projects-grid">
          {projectsList.map((proj) => {
            const techs = Array.isArray(proj.technologies) ? proj.technologies : [];

            return (
              <Card key={proj._id} hoverable className="project-card">
                <div className="project-body-content" style={{ padding: '1.5rem' }}>
                  <div className="project-top-row">
                    <h3 className="project-card-title">{proj.title}</h3>
                    <button
                      className="project-delete-btn"
                      onClick={() => handleDeleteProject(proj._id)}
                      title="Remove project"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <p className="project-card-desc">{proj.description}</p>

                  {/* Tech stack badges */}
                  {techs.length > 0 && (
                    <div className="project-tags-list">
                      {techs.map((tag, idx) => (
                        <span key={idx} className="tag project-tag">
                          <Code2 size={12} /> {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Project Action Links */}
                  <div className="project-action-links" style={{ marginTop: '1.25rem' }}>
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link-btn"
                      >
                        <GithubIcon size={15} /> Source Code
                      </a>
                    )}
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link-btn primary-link"
                      >
                        <ExternalLink size={15} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add Project Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Project to Portfolio"
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSubmit} isLoading={creating}>
              Publish Project
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Project Title *</label>
            <input
              type="text"
              name="title"
              placeholder="e.g. AI-Powered Resume Screening Platform"
              className="form-input"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Project Description *</label>
            <textarea
              name="description"
              placeholder="Explain the problem solved, architectural approach, and key technical achievements..."
              className="form-textarea"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Tech Stack (comma separated)</label>
            <input
              type="text"
              name="technologies"
              placeholder="e.g. React, Node.js, Express, MongoDB, Tailwind"
              className="form-input"
              value={formData.technologies}
              onChange={handleChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">GitHub Repository URL</label>
              <input
                type="url"
                name="githubUrl"
                placeholder="https://github.com/username/project"
                className="form-input"
                value={formData.githubUrl}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Live Deployment / Demo URL</label>
              <input
                type="url"
                name="liveUrl"
                placeholder="https://myproject.vercel.app"
                className="form-input"
                value={formData.liveUrl}
                onChange={handleChange}
              />
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
