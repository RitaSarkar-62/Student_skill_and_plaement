import { GraduationCap, Mail, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './Icons';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content">
        <div className="footer-grid">
          {/* Column 1: Brand Info */}
          <div className="footer-brand-col">
            <div className="footer-logo">
              <div className="brand-icon-sm">
                <GraduationCap size={20} />
              </div>
              <span className="footer-brand-name">SkillPortal</span>
            </div>
            <p className="footer-desc">
              Empowering students to showcase verified skills, build portfolio projects, and connect directly with top-tier campus recruiters and tech companies.
            </p>
            <div className="footer-socials">
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
                <GithubIcon size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <LinkedinIcon size={18} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <TwitterIcon size={18} />
              </a>
              <a href="mailto:placements@apextech.edu" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Platform</h4>
            <ul className="footer-nav">
              <li><Link to="/jobs">Job Board &amp; Drives</Link></li>
              <li><Link to="/dashboard">Student Dashboard</Link></li>
              <li><Link to="/skills">Skill Assessments</Link></li>
              <li><Link to="/projects">Project Showcase</Link></li>
            </ul>
          </div>

          {/* Column 3: Resources */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-nav">
              <li><a href="#prep">Interview Prep Guide</a></li>
              <li><a href="#resume">Resume Builder Tips</a></li>
              <li><a href="#stats">Placement Statistics</a></li>
              <li><a href="#faq">Student FAQs</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Placement Cell */}
          <div className="footer-links-col">
            <h4 className="footer-heading">Placement Cell</h4>
            <p className="footer-info-line">Apex Institute of Technology</p>
            <p className="footer-info-line">Department of Training &amp; Placement</p>
            <p className="footer-info-line">Email: placement-cell@apextech.edu</p>
            <p className="footer-info-line">Helpdesk: +91 80 2345 6789</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Student Skill &amp; Placement Portal. All rights reserved.
          </p>
          <p className="credits">
            Built with <Heart size={14} className="heart-icon" /> for aspiring software engineers.
          </p>
        </div>
      </div>
    </footer>
  );
}
