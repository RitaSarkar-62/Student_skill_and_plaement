import { useState, useEffect } from 'react';
import {
  Briefcase,
  Search,
  MapPin,
  Clock,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  Send,
  RefreshCw
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { jobsAPI, applicationsAPI, getErrorMessage } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import './Jobs.css';

export default function Jobs() {
  const { isAuthenticated } = useAuth();

  const [jobsList, setJobsList] = useState([]);
  const [appliedJobIds, setAppliedJobIds] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [applyMessage, setApplyMessage] = useState(null);

  const fetchJobsAndApplications = async () => {
    setLoading(true);
    setError('');
    try {
      const jobsPromise = jobsAPI.getJobs();
      const appsPromise = isAuthenticated ? applicationsAPI.getApplications() : Promise.resolve({ applications: [] });

      const [jobsRes, appsRes] = await Promise.all([jobsPromise, appsPromise]);

      if (jobsRes && jobsRes.jobs) {
        setJobsList(jobsRes.jobs);
      }

      if (appsRes && appsRes.applications) {
        const idSet = new Set(
          appsRes.applications.map(app => (app.job?._id || app.job || '').toString())
        );
        setAppliedJobIds(idSet);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobsAndApplications();
  }, [isAuthenticated]);

  const filteredJobs = jobsList.filter((job) => {
    const skills = Array.isArray(job.requiredSkills) ? job.requiredSkills : [];
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesType = selectedType === 'All' || job.jobType === selectedType;
    const matchesLocation =
      selectedLocation === 'All' ||
      job.location.toLowerCase().includes(selectedLocation.toLowerCase());

    return matchesSearch && matchesType && matchesLocation;
  });

  const handleOpenDetails = (job) => {
    setSelectedJob(job);
    setApplyMessage(null);
    setIsDetailsModalOpen(true);
  };

  const handleApply = async (job) => {
    if (!isAuthenticated) {
      setApplyMessage({
        success: false,
        message: 'Please sign in to submit a job application.'
      });
      return;
    }

    setApplying(true);
    setApplyMessage(null);

    try {
      const data = await applicationsAPI.applyForJob(job._id);
      if (data && data.application) {
        setAppliedJobIds(prev => new Set(prev).add(job._id.toString()));
        setApplyMessage({
          success: true,
          message: `Successfully applied to ${job.company} for ${job.title}!`
        });

        setTimeout(() => {
          setIsDetailsModalOpen(false);
        }, 1800);
      }
    } catch (err) {
      setApplyMessage({
        success: false,
        message: getErrorMessage(err)
      });
    } finally {
      setApplying(false);
    }
  };

  const isAlreadyApplied = (jobId) => {
    return appliedJobIds.has(jobId?.toString());
  };

  if (loading) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <Spinner size="lg" label="Loading placement drives..." />
      </div>
    );
  }

  return (
    <div className="page-wrapper jobs-container">
      {/* Page Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="page-title">Campus Placement &amp; Internship Drives</h1>
          <p className="page-subtitle">
            Discover verified career opportunities from tech companies hiring university graduates.
          </p>
        </div>
        <Button variant="outline" size="sm" icon={<RefreshCw size={15} />} onClick={fetchJobsAndApplications}>
          Refresh Drives
        </Button>
      </div>

      {error && (
        <div className="badge badge-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem', marginBottom: '1.5rem' }}>
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="jobs-filter-panel">
        <div className="search-input-wrapper">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by job title, company, or skills (e.g. React, Node.js, Python)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-selects-row">
          <select
            className="filter-select"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="All">All Job Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
            <option value="Contract">Contract</option>
          </select>

          <select
            className="filter-select"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
          >
            <option value="All">All Locations</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
          </select>
        </div>
      </div>

      {/* Jobs Results List */}
      <div className="jobs-grid">
        {filteredJobs.length === 0 ? (
          <div className="no-jobs-card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem 1rem' }}>
            <Briefcase size={44} className="text-primary" style={{ margin: '0 auto 1rem' }} />
            <h3>No placement drives found</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your search criteria or clearing filters.</p>
            <Button
              variant="outline"
              size="sm"
              style={{ marginTop: '1rem' }}
              onClick={() => {
                setSearchTerm('');
                setSelectedType('All');
                setSelectedLocation('All');
              }}
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          filteredJobs.map((job) => {
            const applied = isAlreadyApplied(job._id);
            const skills = Array.isArray(job.requiredSkills) ? job.requiredSkills : [];
            const deadlineFormatted = job.applicationDeadline
              ? new Date(job.applicationDeadline).toLocaleDateString()
              : 'Open';

            return (
              <Card key={job._id} hoverable className="job-full-card">
                <div className="job-card-header">
                  <div className="job-title-meta">
                    <h3 className="job-heading">{job.title}</h3>
                    <span className="job-company-name">{job.company}</span>
                  </div>
                  <span className={`badge ${job.jobType === 'Full-time' ? 'badge-primary' : 'badge-info'}`}>
                    {job.jobType}
                  </span>
                </div>

                <p className="job-description-snippet">{job.description}</p>

                {/* Key metadata grid */}
                <div className="job-meta-grid">
                  <span className="meta-point">
                    <MapPin size={15} /> {job.location}
                  </span>
                  {job.salary && (
                    <span className="meta-point salary-point">
                      <DollarSign size={15} /> {job.salary}
                    </span>
                  )}
                  <span className="meta-point">
                    <Clock size={15} /> Deadline: {deadlineFormatted}
                  </span>
                </div>

                {/* Skills tags */}
                {skills.length > 0 && (
                  <div className="job-skills-wrap">
                    {skills.map((skill, idx) => (
                      <span key={idx} className="tag">{skill}</span>
                    ))}
                  </div>
                )}

                {/* Action footer */}
                <div className="job-card-actions">
                  <div className="buttons-group" style={{ marginLeft: 'auto', display: 'flex', gap: '0.5rem' }}>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleOpenDetails(job)}
                    >
                      View Details
                    </Button>

                    {applied ? (
                      <Button variant="success" size="sm" disabled icon={<CheckCircle2 size={16} />}>
                        Applied
                      </Button>
                    ) : (
                      <Button
                        variant="primary"
                        size="sm"
                        icon={<Send size={16} />}
                        onClick={() => handleOpenDetails(job)}
                      >
                        Apply Now
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>

      {/* Job Details & Application Modal */}
      {selectedJob && (
        <Modal
          isOpen={isDetailsModalOpen}
          onClose={() => setIsDetailsModalOpen(false)}
          title={`${selectedJob.title} @ ${selectedJob.company}`}
          size="lg"
          footer={
            <>
              <Button variant="ghost" onClick={() => setIsDetailsModalOpen(false)}>
                Close
              </Button>
              {!isAlreadyApplied(selectedJob._id) && (
                <Button
                  variant="primary"
                  icon={<Send size={16} />}
                  isLoading={applying}
                  onClick={() => handleApply(selectedJob)}
                >
                  Confirm &amp; Submit Application
                </Button>
              )}
            </>
          }
        >
          {applyMessage && (
            <div
              className={`badge ${applyMessage.success ? 'badge-success' : 'badge-danger'}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.85rem', marginBottom: '1.25rem' }}
            >
              {applyMessage.success ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              <span>{applyMessage.message}</span>
            </div>
          )}

          <div className="modal-job-meta">
            {selectedJob.salary && (
              <div>
                <strong>Package/Salary:</strong> <span className="text-emerald">{selectedJob.salary}</span>
              </div>
            )}
            <div>
              <strong>Location:</strong> {selectedJob.location}
            </div>
            <div>
              <strong>Job Type:</strong> {selectedJob.jobType}
            </div>
            <div>
              <strong>Deadline:</strong> {selectedJob.applicationDeadline ? new Date(selectedJob.applicationDeadline).toLocaleDateString() : 'Rolling Admissions'}
            </div>
          </div>

          <div className="modal-section">
            <h4>Job Description</h4>
            <p style={{ whiteSpace: 'pre-line', lineHeight: '1.6' }}>{selectedJob.description}</p>
          </div>

          {Array.isArray(selectedJob.requiredSkills) && selectedJob.requiredSkills.length > 0 && (
            <div className="modal-section">
              <h4>Required Skills</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.5rem' }}>
                {selectedJob.requiredSkills.map((sk, idx) => (
                  <span key={idx} className="tag" style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderColor: 'rgba(99, 102, 241, 0.3)' }}>
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
