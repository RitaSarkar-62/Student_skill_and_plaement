import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Briefcase,
  User,
  Award,
  FolderGit2,
  FileCheck2,
  LayoutDashboard,
  Menu,
  X,
  LogOut,
  LogIn,
  UserPlus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from './Button';
import './Navbar.css';

export default function Navbar() {
  const { isAuthenticated, currentUser, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/login');
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <div className="navbar-container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand" onClick={closeMobileMenu}>
          <div className="brand-icon">
            <GraduationCap size={24} />
          </div>
          <div className="brand-text">
            <span className="brand-title">SkillPortal</span>
            <span className="brand-tag">Placement Hub</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-links">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} end>
            Home
          </NavLink>
          <NavLink to="/jobs" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Briefcase size={16} /> Jobs
          </NavLink>
          {isAuthenticated && (
            <>
              <NavLink to="/dashboard" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <LayoutDashboard size={16} /> Dashboard
              </NavLink>
              <NavLink to="/skills" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <Award size={16} /> Skills
              </NavLink>
              <NavLink to="/projects" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <FolderGit2 size={16} /> Projects
              </NavLink>
              <NavLink to="/applications" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                <FileCheck2 size={16} /> Applications
              </NavLink>
            </>
          )}
        </nav>

        {/* Auth / Profile Actions */}
        <div className="navbar-actions">
          {isAuthenticated ? (
            <div className="user-profile-menu">
              <Link to="/profile" className="user-avatar-link" title="View Profile">
                <img
                  src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={currentUser?.name || 'User'}
                  className="user-avatar"
                />
                <div className="user-info-text">
                  <span className="user-name">{currentUser?.name || 'Student'}</span>
                  <span className="user-roll">{currentUser?.role === 'admin' ? 'Administrator' : (currentUser?.branch || currentUser?.degree || 'Candidate')}</span>
                </div>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                title="Logout"
                icon={<LogOut size={16} />}
              >
                Logout
              </Button>
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login">
                <Button variant="ghost" size="sm" icon={<LogIn size={16} />}>
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm" icon={<UserPlus size={16} />}>
                  Register
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle Button */}
          <button
            className="mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-menu-drawer">
          <nav className="mobile-nav-links">
            <NavLink to="/" onClick={closeMobileMenu} className="mobile-nav-link" end>
              Home
            </NavLink>
            <NavLink to="/jobs" onClick={closeMobileMenu} className="mobile-nav-link">
              <Briefcase size={18} /> Jobs &amp; Internships
            </NavLink>
            {isAuthenticated ? (
              <>
                <NavLink to="/dashboard" onClick={closeMobileMenu} className="mobile-nav-link">
                  <LayoutDashboard size={18} /> Dashboard
                </NavLink>
                <NavLink to="/profile" onClick={closeMobileMenu} className="mobile-nav-link">
                  <User size={18} /> Student Profile
                </NavLink>
                <NavLink to="/skills" onClick={closeMobileMenu} className="mobile-nav-link">
                  <Award size={18} /> Skills &amp; Assessments
                </NavLink>
                <NavLink to="/projects" onClick={closeMobileMenu} className="mobile-nav-link">
                  <FolderGit2 size={18} /> Projects
                </NavLink>
                <NavLink to="/applications" onClick={closeMobileMenu} className="mobile-nav-link">
                  <FileCheck2 size={18} /> My Applications
                </NavLink>
                <div className="mobile-auth-section">
                  <Button variant="danger" size="md" onClick={handleLogout} icon={<LogOut size={18} />}>
                    Logout ({currentUser.name})
                  </Button>
                </div>
              </>
            ) : (
              <div className="mobile-auth-buttons">
                <Link to="/login" onClick={closeMobileMenu}>
                  <Button variant="outline" size="md" className="w-full" icon={<LogIn size={18} />}>
                    Login
                  </Button>
                </Link>
                <Link to="/register" onClick={closeMobileMenu}>
                  <Button variant="primary" size="md" className="w-full" icon={<UserPlus size={18} />}>
                    Register as Student
                  </Button>
                </Link>
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
