import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Award,
  FolderGit2,
  TrendingUp,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';
import { jobsAPI } from '../services/api';
import './Home.css';

export default function Home() {
  const { isAuthenticated } = useAuth();
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await jobsAPI.getJobs();
        if (data && data.jobs) {
          setFeaturedJobs(data.jobs.slice(0, 3));
        }
      } catch (err) {
        console.warn('Jobs fetch notice on home page:', err.message);
      }
    };
    loadJobs();
  }, []);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={16} className="sparkle-icon" />
            <span>Campus Recruitment &amp; Skill Showcase 2026</span>
          </div>

          <h1 className="hero-title">
            Bridge the Gap Between <span className="gradient-text">Student Skills</span> &amp; Dream Placements
          </h1>

          <p className="hero-description">
            A centralized digital placement ecosystem for students, colleges, and top tech recruiters. Showcase your technical projects, verify core engineering skills, and secure high-impact job offers.
          </p>

          <div className="hero-actions">
            <Link to="/jobs">
              <Button size="lg" variant="primary" icon={<Briefcase size={20} />}>
                Explore Active Drives
              </Button>
            </Link>
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button size="lg" variant="secondary" icon={<TrendingUp size={20} />}>
                  Go to My Dashboard
                </Button>
              </Link>
            ) : (
              <Link to="/register">
                <Button size="lg" variant="outline" icon={<ArrowRight size={20} />}>
                  Create Student Account
                </Button>
              </Link>
            )}
          </div>

          {/* Quick Metrics */}
          <div className="hero-metrics-strip">
            <div className="metric-item">
              <span className="metric-value">500+</span>
              <span className="metric-label">Students Placed</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric-item">
              <span className="metric-value">44 LPA</span>
              <span className="metric-label">Highest Package</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric-item">
              <span className="metric-value">120+</span>
              <span className="metric-label">Hiring Partners</span>
            </div>
            <div className="metric-divider"></div>
            <div className="metric-item">
              <span className="metric-value">98.4%</span>
              <span className="metric-label">Verification Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Grid */}
      <section className="features-section">
        <div className="section-header">
          <span className="section-tag">Key Capabilities</span>
          <h2 className="section-title">Everything You Need to Get Hired</h2>
          <p className="section-subtitle">
            Tailored tools specifically designed for engineering students preparing for campus recruitment.
          </p>
        </div>

        <div className="features-grid">
          <Card hoverable className="feature-card">
            <div className="feature-icon bg-indigo">
              <Award size={26} />
            </div>
            <h3 className="feature-title">Skill Profiler &amp; Badges</h3>
            <p className="feature-desc">
              Highlight your proficiency in Frontend, Backend, Databases, and Core CS with verified skill meters.
            </p>
          </Card>

          <Card hoverable className="feature-card">
            <div className="feature-icon bg-cyan">
              <FolderGit2 size={26} />
            </div>
            <h3 className="feature-title">Interactive Project Portfolio</h3>
            <p className="feature-desc">
              Showcase live web apps, GitHub repositories, and tech stacks directly to tech recruiters and hiring leads.
            </p>
          </Card>

          <Card hoverable className="feature-card">
            <div className="feature-icon bg-emerald">
              <Briefcase size={26} />
            </div>
            <h3 className="feature-title">Curated Job Board</h3>
            <p className="feature-desc">
              Filter campus placement drives and internship openings by branch, CGPA eligibility, and CTC packages.
            </p>
          </Card>

          <Card hoverable className="feature-card">
            <div className="feature-icon bg-purple">
              <TrendingUp size={26} />
            </div>
            <h3 className="feature-title">Live Application Tracker</h3>
            <p className="feature-desc">
              Track screening, technical interview rounds, and final offer letters with instant status updates.
            </p>
          </Card>
        </div>
      </section>

      {/* Featured Jobs Preview */}
      {featuredJobs.length > 0 && (
        <section className="featured-jobs-section">
          <div className="section-header-flex">
            <div>
              <span className="section-tag">Campus Opportunities</span>
              <h2 className="section-title">Latest Placement Drives</h2>
            </div>
            <Link to="/jobs">
              <Button variant="outline" size="sm" icon={<ArrowRight size={16} />}>
                View All Drives
              </Button>
            </Link>
          </div>

          <div className="jobs-preview-grid">
            {featuredJobs.map((job) => (
              <Card key={job._id} hoverable className="job-preview-card">
                <div className="job-card-top">
                  <span className={`badge ${job.jobType === 'Full-time' ? 'badge-primary' : 'badge-info'}`}>
                    {job.jobType}
                  </span>
                </div>
                <h3 className="job-card-title">{job.title}</h3>
                <p className="job-card-company">{job.company} • {job.location}</p>
                
                {job.salary && (
                  <div className="job-card-meta">
                    <span className="job-salary">{job.salary}</span>
                  </div>
                )}

                {Array.isArray(job.requiredSkills) && job.requiredSkills.length > 0 && (
                  <div className="job-skills-tags">
                    {job.requiredSkills.slice(0, 3).map((skill, idx) => (
                      <span key={idx} className="tag">{skill}</span>
                    ))}
                  </div>
                )}

                <Link to="/jobs" className="job-apply-link">
                  <Button variant="secondary" size="sm" className="w-full">
                    View Details &amp; Apply
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Call to action card */}
      <section className="cta-banner-section">
        <div className="cta-banner">
          <div className="cta-content">
            <h2>Ready to kickstart your placement journey?</h2>
            <p>Join hundreds of students who secured high-paying offers at top tech organizations.</p>
          </div>
          <div className="cta-buttons">
            <Link to="/register">
              <Button size="lg" variant="primary" icon={<ArrowRight size={20} />}>
                Register as Student
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
