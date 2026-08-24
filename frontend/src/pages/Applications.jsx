import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Briefcase,
  AlertCircle,
  RefreshCw
} from 'lucide-react';
import { applicationsAPI, getErrorMessage } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import './Applications.css';

export default function Applications() {
  const [applicationsList, setApplicationsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedApp, setSelectedApp] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  const filters = ['All', 'Applied', 'Shortlisted', 'Interview', 'Selected', 'Rejected'];

  const fetchApplications = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await applicationsAPI.getApplications();
      if (data && data.applications) {
        setApplicationsList(data.applications);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const filteredApps = activeFilter === 'All'
    ? applicationsList
    : applicationsList.filter(app => app.status === activeFilter);

  const handleOpenModal = (app) => {
    setSelectedApp(app);
    setIsDetailModalOpen(true);
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Selected':
        return 'badge-success';
      case 'Interview':
        return 'badge-warning';
      case 'Shortlisted':
        return 'badge-info';
      case 'Rejected':
        return 'badge-danger';
      case 'Applied':
      default:
        return 'badge-primary';
    }
  };

  if (loading) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Spinner size="lg" label="Loading your job applications..." />
      </div>
    );
  }

  return (
    <div className="page-wrapper applications-container">
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">My Placement Applications</h1>
          <p className="page-subtitle">
            Track interview rounds, screening progress, and final placement offers in real time.
          </p>
        </div>
        <Button variant="outline" size="sm" icon={<RefreshCw size={15} />} onClick={fetchApplications}>
          Refresh Applications
        </Button>
      </div>

      {error && (
        <div className="badge badge-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem', marginBottom: '1.5rem' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="app-filter-tabs">
        {filters.map((filter) => {
          const count = filter === 'All'
            ? applicationsList.length
            : applicationsList.filter(a => a.status === filter).length;

          return (
            <button
              key={filter}
              className={`app-filter-tab ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              <span>{filter}</span>
              <span className="tab-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Applications List */}
      <div className="applications-list">
        {filteredApps.length === 0 ? (
          <div className="no-apps-card" style={{ textAlign: 'center', padding: '3rem 1rem' }}>
            <Briefcase size={40} className="text-muted" style={{ margin: '0 auto 1rem' }} />
            <h3>No applications found in this category</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Ready to start applying? Explore active campus drives now.</p>
            <Link to="/jobs">
              <Button variant="primary" size="md" style={{ marginTop: '1rem' }}>
                Browse Placement Drives
              </Button>
            </Link>
          </div>
        ) : (
          filteredApps.map((app) => {
            const job = app.job || {};
            const appliedFormatted = app.appliedAt
              ? new Date(app.appliedAt).toLocaleDateString()
              : 'Recently';

            return (
              <Card key={app._id} hoverable className="application-card">
                <div className="app-card-main">
                  <div className="app-company-info">
                    <div className="company-avatar-box">
                      <Building2 size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="app-company-title">{job.company || 'Company'}</h3>
                      <p className="app-role-subtitle">{job.title || 'Role'}</p>
                      <span className="app-meta-text">
                        📍 {job.location || 'Location'} • Applied on {appliedFormatted}
                      </span>
                    </div>
                  </div>

                  <div className="app-status-column">
                    <span className={`badge ${getStatusBadgeClass(app.status)}`}>
                      {app.status}
                    </span>
                    {job.jobType && (
                      <span className="app-current-stage">{job.jobType}</span>
                    )}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="app-card-footer" style={{ justifyContent: 'flex-end' }}>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleOpenModal(app)}
                  >
                    View Details &amp; Status
                  </Button>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Application Details Modal */}
      {selectedApp && (
        <Modal
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          title={`Application Details: ${selectedApp.job?.company || 'Job'}`}
          size="md"
          footer={
            <Button variant="ghost" onClick={() => setIsDetailModalOpen(false)}>
              Close
            </Button>
          }
        >
          <div className="app-modal-body">
            <div className="app-modal-header-status">
              <div>
                <h4>{selectedApp.job?.title}</h4>
                <p>{selectedApp.job?.company} • {selectedApp.job?.location}</p>
              </div>
              <span className={`badge ${getStatusBadgeClass(selectedApp.status)}`}>
                {selectedApp.status}
              </span>
            </div>

            <div style={{ marginTop: '1rem', background: 'rgba(99, 102, 241, 0.05)', padding: '1rem', borderRadius: '8px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', fontSize: '0.875rem' }}>
                <div>
                  <strong>Applied Date:</strong> {new Date(selectedApp.appliedAt).toLocaleDateString()}
                </div>
                <div>
                  <strong>Job Type:</strong> {selectedApp.job?.jobType || 'Full-time'}
                </div>
                {selectedApp.job?.salary && (
                  <div>
                    <strong>Compensation:</strong> {selectedApp.job.salary}
                  </div>
                )}
                {selectedApp.job?.applicationDeadline && (
                  <div>
                    <strong>Deadline:</strong> {new Date(selectedApp.job.applicationDeadline).toLocaleDateString()}
                  </div>
                )}
              </div>
            </div>

            <div className="timeline-section" style={{ marginTop: '1.25rem' }}>
              <h5>Application Timeline</h5>
              <div className="timeline-list">
                <div className="timeline-item completed">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h6>Application Submitted</h6>
                    <span>{new Date(selectedApp.appliedAt).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className={`timeline-item ${selectedApp.status !== 'Applied' ? 'completed' : 'current'}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h6>Profile Screening</h6>
                    <span>{selectedApp.status !== 'Applied' ? 'Screening Processed' : 'Under Review by Recruiter'}</span>
                  </div>
                </div>
                <div className={`timeline-item ${selectedApp.status === 'Interview' || selectedApp.status === 'Selected' ? 'completed' : selectedApp.status === 'Shortlisted' ? 'current' : 'upcoming'}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h6>Technical / Interview Round</h6>
                    <span>{selectedApp.status === 'Interview' ? 'Interview Stage Active' : selectedApp.status === 'Selected' ? 'Interview Completed' : 'Pending Interview'}</span>
                  </div>
                </div>
                <div className={`timeline-item ${selectedApp.status === 'Selected' ? 'completed' : selectedApp.status === 'Rejected' ? 'completed' : 'upcoming'}`}>
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h6>Final Decision</h6>
                    <span>{selectedApp.status === 'Selected' ? 'Selected / Offer Extended' : selectedApp.status === 'Rejected' ? 'Application Closed' : 'Awaiting Final Results'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
