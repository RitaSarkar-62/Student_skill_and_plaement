import { useState, useEffect } from 'react';
import {
  Award,
  Plus,
  CheckCircle2,
  Trash2,
  Zap,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { skillsAPI, getErrorMessage } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import './Skills.css';

export default function Skills() {
  const [skillsList, setSkillsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newSkillForm, setNewSkillForm] = useState({
    name: '',
    level: 75
  });

  const fetchSkills = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await skillsAPI.getSkills();
      if (data && data.skills) {
        setSkillsList(data.skills);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!newSkillForm.name.trim()) return;

    setAdding(true);
    setError('');
    try {
      const data = await skillsAPI.addSkill({
        name: newSkillForm.name.trim(),
        level: Number(newSkillForm.level)
      });

      if (data && data.skill) {
        setSkillsList(prev => [data.skill, ...prev]);
        setNewSkillForm({ name: '', level: 75 });
        setIsAddModalOpen(false);
        setSuccessMsg('Skill added successfully!');
        setTimeout(() => setSuccessMsg(''), 3000);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setAdding(false);
    }
  };

  const handleDeleteSkill = async (skillId) => {
    if (!window.confirm('Are you sure you want to remove this skill?')) return;

    try {
      await skillsAPI.deleteSkill(skillId);
      setSkillsList(prev => prev.filter(s => s._id !== skillId));
      setSuccessMsg('Skill removed successfully.');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const getLevelLabel = (level) => {
    if (level >= 80) return 'Advanced';
    if (level >= 50) return 'Intermediate';
    return 'Beginner';
  };

  if (loading) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Spinner size="lg" label="Loading skills..." />
      </div>
    );
  }

  return (
    <div className="page-wrapper skills-container">
      {/* Page Header */}
      <div className="page-header skills-header-flex">
        <div>
          <h1 className="page-title">Technical &amp; Core Skills</h1>
          <p className="page-subtitle">
            Manage your engineering proficiencies and verify your skills for campus recruiters.
          </p>
        </div>
        <div className="skills-action-buttons" style={{ display: 'flex', gap: '0.75rem' }}>
          <Button variant="outline" size="md" icon={<RefreshCw size={16} />} onClick={fetchSkills}>
            Refresh
          </Button>
          <Button
            variant="primary"
            size="md"
            icon={<Plus size={18} />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add New Skill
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

      {/* Skills Metrics Strip */}
      <div className="grid-3 skills-stats-strip">
        <Card className="skill-stat-card">
          <div className="skill-stat-icon">
            <Award size={22} className="text-primary" />
          </div>
          <div>
            <span className="stat-num">{skillsList.length}</span>
            <span className="stat-text">Total Skills Listed</span>
          </div>
        </Card>

        <Card className="skill-stat-card">
          <div className="skill-stat-icon">
            <CheckCircle2 size={22} className="text-emerald" />
          </div>
          <div>
            <span className="stat-num">{skillsList.filter(s => (s.level || 0) >= 70).length}</span>
            <span className="stat-text">High Proficiency (&gt;= 70%)</span>
          </div>
        </Card>

        <Card className="skill-stat-card">
          <div className="skill-stat-icon">
            <Zap size={22} className="text-cyan" />
          </div>
          <div>
            <span className="stat-num">{skillsList.filter(s => (s.level || 0) >= 85).length}</span>
            <span className="stat-text">Advanced Masteries</span>
          </div>
        </Card>
      </div>

      {/* Skills Grid */}
      {skillsList.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '3rem 1rem', background: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-color)' }}>
          <Award size={40} className="text-primary" style={{ margin: '0 auto 1rem' }} />
          <h3>No skills added yet</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            Highlight your technical capabilities to help campus recruiters match you with relevant drives.
          </p>
          <Button variant="primary" size="md" icon={<Plus size={16} />} onClick={() => setIsAddModalOpen(true)}>
            Add Your First Skill
          </Button>
        </div>
      ) : (
        <div className="grid-2 skills-grid">
          {skillsList.map((skill) => {
            const levelVal = skill.level || 50;
            const levelLabel = getLevelLabel(levelVal);

            return (
              <Card key={skill._id} hoverable className="skill-card-item">
                <div className="skill-card-top">
                  <div className="skill-title-block">
                    <h3 className="skill-name">{skill.name}</h3>
                    <div className="skill-badges-row">
                      <span className={`badge ${levelVal >= 80 ? 'badge-success' : 'badge-info'}`}>
                        {levelLabel}
                      </span>
                      <span className="badge badge-primary">
                        {levelVal}% Proficiency
                      </span>
                    </div>
                  </div>

                  <button
                    className="skill-delete-btn"
                    onClick={() => handleDeleteSkill(skill._id)}
                    title="Remove skill"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {/* Proficiency Progress Bar */}
                <div className="skill-meter-block">
                  <div className="meter-info">
                    <span>Proficiency Level</span>
                    <span className="meter-pct">{levelVal}%</span>
                  </div>
                  <div className="meter-track">
                    <div
                      className="meter-fill"
                      style={{ width: `${levelVal}%` }}
                    ></div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Add Skill Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add Technical Skill"
        size="md"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddSubmit} isLoading={adding}>
              Add to Profile
            </Button>
          </>
        }
      >
        <form onSubmit={handleAddSubmit}>
          <div className="form-group">
            <label className="form-label">Skill Name *</label>
            <input
              type="text"
              placeholder="e.g. React.js, Node.js, Python, PostgreSQL, AWS"
              className="form-input"
              value={newSkillForm.name}
              onChange={(e) => setNewSkillForm(prev => ({ ...prev, name: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">
              Self-Assessed Proficiency: <strong>{newSkillForm.level}% ({getLevelLabel(newSkillForm.level)})</strong>
            </label>
            <input
              type="range"
              min="10"
              max="100"
              step="5"
              value={newSkillForm.level}
              onChange={(e) => setNewSkillForm(prev => ({ ...prev, level: Number(e.target.value) }))}
              style={{ width: '100%', accentColor: 'var(--primary)' }}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
