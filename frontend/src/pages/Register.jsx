import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, User, Mail, Lock, BookOpen, GraduationCap, Building, Phone, MapPin, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/Button';
import './Auth.css';

export default function Register() {
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    college: '',
    degree: 'B.Tech',
    branch: 'Computer Science & Engineering',
    graduationYear: '2026',
    phone: '',
    location: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!formData.name || !formData.email || !formData.password) {
      setError('Please fill in name, email, and password.');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    try {
      const regResult = await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        college: formData.college.trim(),
        degree: formData.degree,
        branch: formData.branch,
        graduationYear: formData.graduationYear,
        phone: formData.phone.trim(),
        location: formData.location.trim(),
        role: 'student'
      });

      if (regResult.success) {
        setSuccessMsg('Account created successfully! Logging you in...');
        // Automatically log in the new student
        const loginRes = await login(formData.email, formData.password);
        if (loginRes.success) {
          navigate('/dashboard');
        } else {
          navigate('/login');
        }
      } else {
        setError(regResult.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card" style={{ maxWidth: '640px' }}>
        <div className="auth-header">
          <div className="auth-icon-badge">
            <UserPlus size={26} />
          </div>
          <h1 className="auth-title">Student Registration</h1>
          <p className="auth-subtitle">Create your placement profile to apply for campus drives</p>
        </div>

        {error && (
          <div className="badge badge-danger" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', marginBottom: '1rem' }}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div className="badge badge-success" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem', marginBottom: '1rem' }}>
            <CheckCircle2 size={16} />
            <span>{successMsg}</span>
          </div>
        )}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="name">
                <User size={16} /> Full Name *
              </label>
              <input
                id="name"
                type="text"
                name="name"
                className="form-input"
                placeholder="e.g. Alex Johnson"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">
                <Mail size={16} /> College Email Address *
              </label>
              <input
                id="email"
                type="email"
                name="email"
                className="form-input"
                placeholder="alex@example.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="college">
                <Building size={16} /> College / University
              </label>
              <input
                id="college"
                type="text"
                name="college"
                className="form-input"
                placeholder="e.g. Apex Institute of Technology"
                value={formData.college}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="degree">
                <GraduationCap size={16} /> Degree Program
              </label>
              <select
                id="degree"
                name="degree"
                className="form-select"
                value={formData.degree}
                onChange={handleChange}
              >
                <option value="B.Tech">B.Tech / B.E.</option>
                <option value="M.Tech">M.Tech / M.E.</option>
                <option value="BCA">BCA</option>
                <option value="MCA">MCA</option>
                <option value="B.Sc">B.Sc Computer Science</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="branch">
                <BookOpen size={16} /> Branch / Specialization
              </label>
              <select
                id="branch"
                name="branch"
                className="form-select"
                value={formData.branch}
                onChange={handleChange}
              >
                <option value="Computer Science & Engineering">Computer Science &amp; Engineering</option>
                <option value="Information Technology">Information Technology</option>
                <option value="AI & Data Science">AI &amp; Data Science</option>
                <option value="Electronics & Communication">Electronics &amp; Communication</option>
                <option value="Electrical Engineering">Electrical Engineering</option>
                <option value="Mechanical Engineering">Mechanical Engineering</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="graduationYear">
                Graduation Year
              </label>
              <select
                id="graduationYear"
                name="graduationYear"
                className="form-select"
                value={formData.graduationYear}
                onChange={handleChange}
              >
                <option value="2025">2025</option>
                <option value="2026">2026</option>
                <option value="2027">2027</option>
                <option value="2028">2028</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="phone">
                <Phone size={16} /> Phone Number
              </label>
              <input
                id="phone"
                type="tel"
                name="phone"
                className="form-input"
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="location">
                <MapPin size={16} /> Location / City
              </label>
              <input
                id="location"
                type="text"
                name="location"
                className="form-input"
                placeholder="e.g. Bangalore, India"
                value={formData.location}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              <Lock size={16} /> Password *
            </label>
            <input
              id="password"
              type="password"
              name="password"
              className="form-input"
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={loading}
            className="auth-submit-btn"
          >
            Create Account &amp; Enter Portal
          </Button>
        </form>

        <div className="auth-footer">
          Already registered?
          <Link to="/login">Sign In</Link>
        </div>
      </div>
    </div>
  );
}
