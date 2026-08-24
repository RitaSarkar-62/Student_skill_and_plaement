import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Briefcase,
  FileCheck2,
  Award,
  FolderGit2,
  Calendar,
  ChevronRight,
  Sparkles,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dashboardAPI, applicationsAPI, jobsAPI, getErrorMessage } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Spinner from '../components/Spinner';
import './Dashboard.css';

export default function Dashboard() {
  const { currentUser } = useAuth();

  const [stats, setStats] = useState(null);
  const [recentApplications, setRecentApplications] = useState([]);
  const [recentJobs, setRecentJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');
    try {
      const [dashRes, appsRes, jobsRes] = await Promise.all([
        dashboardAPI.getDashboardStats(),
        applicationsAPI.getApplications(),
        jobsAPI.getJobs()
      ]);

      if (dashRes && dashRes.data) {
        setStats(dashRes.data);
      }

      if (appsRes && appsRes.applications) {
        setRecentApplications(appsRes.applications.slice(0, 4));
      }

      if (jobsRes && jobsRes.jobs) {
        setRecentJobs(jobsRes.jobs.slice(0, 3));
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const studentName = stats?.studentName || currentUser?.name || 'Student';
  const profileCompletion = stats?.profileCompletion ?? (currentUser ? 75 : 0);

  if (loading) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Spinner size="lg" label="Loading student dashboard..." />
      </div>
    );
  }

  return (
    <div className="page-wrapper dashboard-container">
      {/* Top Welcome Banner */}
      <div className="dashboard-hero-card">
        <div className="dashboard-user-meta">
          <img
            src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
            alt={studentName}
            className="dashboard-avatar"
          />
          <div>
            <div className="welcome-tag">
              <Sparkles size={14} /> Welcome back
            </div>
            <h1 className="dashboard-greeting">{studentName}</h1>
            <p className="dashboard-student-id">
              {currentUser?.college ? `${currentUser.college} • ` : ''}
              {currentUser?.branch || currentUser?.degree || 'Candidate'}
              {currentUser?.graduationYear ? ` • Class of ${currentUser.graduationYear}` : ''}
            </p>
          </div>
        </div>

        <div className="dashboard-quick-buttons">
          <Button variant="outline" size="sm" icon={<RefreshCw size={14} />} onClick={fetchDashboardData}>
            Refresh
          </Button>
          <Link to="/profile">
            <Button variant="secondary" size="sm" icon={<User size={16} />}>
              Edit Profile
            </Button>
          </Link>
          <Link to="/jobs">
            <Button variant="primary" size="sm" icon={<Briefcase size={16} />}>
              Find Jobs
            </Button>
          </Link>
        </div>
      </div>

      {error && (
        <div className="badge badge-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem', marginBottom: '1.5rem' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
          <button onClick={fetchDashboardData} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'inherit', textDecoration: 'underline', cursor: 'pointer' }}>
            Retry
          </button>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid-4 dashboard-stats-grid">
        <Card hoverable className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Applications</span>
            <div className="stat-icon-circle bg-indigo-subtle">
              <FileCheck2 size={20} className="text-indigo" />
            </div>
          </div>
          <div className="stat-number">{stats?.applications ?? 0}</div>
          <span className="stat-sub">Active job submissions</span>
        </Card>

        <Card hoverable className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Shortlisted &amp; Interviews</span>
            <div className="stat-icon-circle bg-emerald-subtle">
              <Calendar size={20} className="text-emerald" />
            </div>
          </div>
          <div className="stat-number">
            {(stats?.shortlisted ?? 0) + (stats?.interviews ?? 0)}
          </div>
          <span className="stat-sub text-emerald">
            {stats?.interviews ?? 0} active interviews
          </span>
        </Card>

        <Card hoverable className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Technical Skills</span>
            <div className="stat-icon-circle bg-purple-subtle">
              <Award size={20} className="text-purple" />
            </div>
          </div>
          <div className="stat-number">{stats?.skills ?? 0}</div>
          <span className="stat-sub">Added to profile</span>
        </Card>

        <Card hoverable className="stat-card">
          <div className="stat-header">
            <span className="stat-title">Portfolio Projects</span>
            <div className="stat-icon-circle bg-cyan-subtle">
              <FolderGit2 size={20} className="text-cyan" />
            </div>
          </div>
          <div className="stat-number">{stats?.projects ?? 0}</div>
          <span className="stat-sub">Verified showcases</span>
        </Card>
      </div>

      {/* Main 2-Column Section */}
      <div className="dashboard-main-grid">
        {/* Left Column: Recent Applications */}
        <div className="dashboard-left-col">
          <Card
            header={
              <div className="card-header-flex">
                <h3>Recent Job Applications</h3>
                <Link to="/applications" className="card-view-all">
                  View All <ChevronRight size={16} />
                </Link>
              </div>
            }
          >
            {recentApplications.length === 0 ? (
              <div className="empty-state" style={{ padding: '2rem 1rem', textAlign: 'center' }}>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>You haven't submitted any job applications yet.</p>
                <Link to="/jobs">
                  <Button size="sm" variant="primary" icon={<Briefcase size={15} />}>
                    Explore Placement Drives
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="dashboard-app-list">
                {recentApplications.map((app) => {
                  const jobData = app.job || {};
                  const appliedDate = app.appliedAt ? new Date(app.appliedAt).toLocaleDateString() : 'Recently';

                  return (
                    <div key={app._id} className="dashboard-app-item">
                      <div className="dashboard-app-info">
                        <h4 className="app-company">{jobData.company || 'Company'}</h4>
                        <p className="app-role">{jobData.title || 'Role'}</p>
                        <span className="app-date">Applied on {appliedDate}</span>
                      </div>
                      <div className="dashboard-app-status">
                        <span className={`badge ${app.status === 'Selected' ? 'badge-success' : app.status === 'Interview' ? 'badge-warning' : app.status === 'Shortlisted' ? 'badge-info' : 'badge-primary'}`}>
                          {app.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Card>
        </div>

        {/* Right Column: Profile Strength & Recommended Jobs */}
        <div className="dashboard-right-col">
          {/* Profile Strength Card */}
          <Card className="profile-strength-card">
            <div className="strength-header">
              <h3>Profile Completion</h3>
              <span className="strength-percent">{profileCompletion}%</span>
            </div>
            <div className="progress-bar-bg">
              <div
                className="progress-bar-fill"
                style={{ width: `${profileCompletion}%` }}
              ></div>
            </div>
            <p className="strength-tips">
              💡 <strong>Pro-Tip:</strong> Complete your degree, branch, GitHub, and LinkedIn profile details to maximize placement drive visibility.
            </p>
            <Link to="/profile">
              <Button variant="secondary" size="sm" className="w-full" style={{ marginTop: '0.75rem' }}>
                Update Profile
              </Button>
            </Link>
          </Card>

          {/* Placement Drives Section */}
          <Card
            header={
              <div className="card-header-flex">
                <h3>Active Placement Drives</h3>
                <Link to="/jobs" className="card-view-all">
                  All Jobs <ChevronRight size={16} />
                </Link>
              </div>
            }
          >
            {recentJobs.length === 0 ? (
              <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No active jobs currently listed.
              </div>
            ) : (
              <div className="recommended-jobs-list">
                {recentJobs.map((job) => (
                  <div key={job._id} className="rec-job-item">
                    <div className="rec-job-top">
                      <div>
                        <h4 className="rec-job-title">{job.title}</h4>
                        <span className="rec-job-company">
                          {job.company} • {job.location} {job.salary ? `• ${job.salary}` : ''}
                        </span>
                      </div>
                    </div>
                    <Link to="/jobs">
                      <Button variant="outline" size="sm" className="w-full" style={{ marginTop: '0.5rem' }}>
                        View Details
                      </Button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
