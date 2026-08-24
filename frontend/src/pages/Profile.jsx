import { useState, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  BookOpen,
  Globe,
  Edit3,
  CheckCircle2,
  AlertCircle,
  Building
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/Icons';
import { useAuth } from '../context/AuthContext';
import { profileAPI, getErrorMessage } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import './Profile.css';

export default function Profile() {
  const { currentUser, updateCurrentUser } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [editFormData, setEditFormData] = useState({
    name: '',
    phone: '',
    location: '',
    college: '',
    degree: '',
    branch: '',
    graduationYear: '',
    bio: '',
    github: '',
    linkedin: '',
    portfolio: ''
  });

  const fetchProfile = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await profileAPI.getProfile();
      if (data && data.profile) {
        setProfile(data.profile);
        updateCurrentUser(data.profile);
        setEditFormData({
          name: data.profile.name || '',
          phone: data.profile.phone || '',
          location: data.profile.location || '',
          college: data.profile.college || '',
          degree: data.profile.degree || '',
          branch: data.profile.branch || '',
          graduationYear: data.profile.graduationYear || '',
          bio: data.profile.bio || '',
          github: data.profile.github || '',
          linkedin: data.profile.linkedin || '',
          portfolio: data.profile.portfolio || ''
        });
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleEditChange = (e) => {
    setEditFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');

    try {
      const data = await profileAPI.updateProfile(editFormData);
      if (data && data.profile) {
        setProfile(data.profile);
        updateCurrentUser(data.profile);
        setIsEditModalOpen(false);
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Spinner size="lg" label="Loading student profile..." />
      </div>
    );
  }

  const student = profile || currentUser || {};

  return (
    <div className="page-wrapper profile-container">
      {saveSuccess && (
        <div className="profile-alert success-alert">
          <CheckCircle2 size={18} />
          <span>Profile updated successfully!</span>
        </div>
      )}

      {error && (
        <div className="badge badge-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem', marginBottom: '1.5rem' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Main Profile Header Banner */}
      <div className="profile-banner-card">
        <div className="profile-banner-bg"></div>
        <div className="profile-header-main">
          <div className="profile-avatar-wrapper">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
              alt={student.name}
              className="profile-big-avatar"
            />
            <span className="profile-verified-badge" title="Verified College Student">
              <CheckCircle2 size={20} />
            </span>
          </div>

          <div className="profile-header-info">
            <div className="profile-name-row">
              <div>
                <h1 className="profile-name">{student.name}</h1>
                <p className="profile-headline">
                  {student.degree ? `${student.degree} in ` : ''}
                  {student.branch || 'Student'}
                  {student.graduationYear ? ` • Class of ${student.graduationYear}` : ''}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                icon={<Edit3 size={16} />}
                onClick={() => setIsEditModalOpen(true)}
              >
                Edit Profile
              </Button>
            </div>

            {student.bio ? (
              <p className="profile-bio">{student.bio}</p>
            ) : (
              <p className="profile-bio" style={{ fontStyle: 'italic', opacity: 0.7 }}>
                No bio provided. Click &quot;Edit Profile&quot; to add an introduction.
              </p>
            )}

            <div className="profile-meta-tags">
              {student.college && (
                <span className="meta-tag"><Building size={15} /> {student.college}</span>
              )}
              {student.location && (
                <span className="meta-tag"><MapPin size={15} /> {student.location}</span>
              )}
              <span className="meta-tag"><Mail size={15} /> {student.email}</span>
              {student.phone && (
                <span className="meta-tag"><Phone size={15} /> {student.phone}</span>
              )}
            </div>

            {/* Social & Portfolio Links */}
            <div className="profile-social-links">
              {student.github && (
                <a href={student.github} target="_blank" rel="noreferrer" className="profile-social-btn">
                  <GithubIcon size={16} /> GitHub
                </a>
              )}
              {student.linkedin && (
                <a href={student.linkedin} target="_blank" rel="noreferrer" className="profile-social-btn">
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              )}
              {student.portfolio && (
                <a href={student.portfolio} target="_blank" rel="noreferrer" className="profile-social-btn">
                  <Globe size={16} /> Portfolio
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Academic Details */}
      <div className="grid-2 profile-details-grid">
        <Card
          header={
            <div className="card-title-flex">
              <BookOpen size={20} className="text-primary" />
              <h3>Academic Record</h3>
            </div>
          }
        >
          <div className="academic-stats-list">
            <div className="academic-stat-item">
              <span className="label">College / University</span>
              <span className="value">{student.college || 'Not specified'}</span>
            </div>
            <div className="academic-stat-item">
              <span className="label">Degree &amp; Program</span>
              <span className="value">{student.degree || 'B.Tech'}</span>
            </div>
            <div className="academic-stat-item">
              <span className="label">Department / Branch</span>
              <span className="value">{student.branch || 'Not specified'}</span>
            </div>
            <div className="academic-stat-item">
              <span className="label">Expected Graduation Year</span>
              <span className="value">{student.graduationYear || '2026'}</span>
            </div>
            <div className="academic-stat-item">
              <span className="label">Portal Role</span>
              <span className="value badge badge-primary">{student.role || 'student'}</span>
            </div>
          </div>
        </Card>

        <Card
          header={
            <div className="card-title-flex">
              <GraduationCap size={20} className="text-primary" />
              <h3>Placement Readiness</h3>
            </div>
          }
        >
          <div className="academic-stats-list">
            <div className="academic-stat-item">
              <span className="label">Profile Status</span>
              <span className="value badge badge-success">Verified Active</span>
            </div>
            <div className="academic-stat-item">
              <span className="label">Registered Email</span>
              <span className="value">{student.email}</span>
            </div>
            <div className="academic-stat-item">
              <span className="label">Contact Phone</span>
              <span className="value">{student.phone || 'Not specified'}</span>
            </div>
            <div className="academic-stat-item">
              <span className="label">Current Location</span>
              <span className="value">{student.location || 'Not specified'}</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Edit Profile Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Student Profile"
        size="lg"
        footer={
          <>
            <Button variant="ghost" onClick={() => setIsEditModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleSaveProfile} isLoading={saving}>
              Save Profile
            </Button>
          </>
        }
      >
        <form onSubmit={handleSaveProfile}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                value={editFormData.name}
                onChange={handleEditChange}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">College / University</label>
              <input
                type="text"
                name="college"
                className="form-input"
                value={editFormData.college}
                onChange={handleEditChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Degree</label>
              <input
                type="text"
                name="degree"
                placeholder="e.g. B.Tech, MCA"
                className="form-input"
                value={editFormData.degree}
                onChange={handleEditChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Branch / Specialization</label>
              <input
                type="text"
                name="branch"
                placeholder="e.g. Computer Science"
                className="form-input"
                value={editFormData.branch}
                onChange={handleEditChange}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Graduation Year</label>
              <input
                type="text"
                name="graduationYear"
                placeholder="2026"
                className="form-input"
                value={editFormData.graduationYear}
                onChange={handleEditChange}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Mobile Number</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                value={editFormData.phone}
                onChange={handleEditChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Location / City</label>
            <input
              type="text"
              name="location"
              className="form-input"
              value={editFormData.location}
              onChange={handleEditChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Professional Bio</label>
            <textarea
              name="bio"
              className="form-textarea"
              placeholder="Brief summary of your background, interests, and aspirations..."
              value={editFormData.bio}
              onChange={handleEditChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">GitHub Profile URL</label>
            <input
              type="url"
              name="github"
              placeholder="https://github.com/username"
              className="form-input"
              value={editFormData.github}
              onChange={handleEditChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">LinkedIn URL</label>
            <input
              type="url"
              name="linkedin"
              placeholder="https://linkedin.com/in/username"
              className="form-input"
              value={editFormData.linkedin}
              onChange={handleEditChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Portfolio Website URL</label>
            <input
              type="url"
              name="portfolio"
              placeholder="https://myportfolio.dev"
              className="form-input"
              value={editFormData.portfolio}
              onChange={handleEditChange}
            />
          </div>
        </form>
      </Modal>
    </div>
  );
}
