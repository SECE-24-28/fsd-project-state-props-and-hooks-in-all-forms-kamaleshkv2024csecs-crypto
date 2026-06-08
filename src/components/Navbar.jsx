import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active-link' : '';
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="url(#goldGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '8px' }}>
            <defs>
              <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d4af37" />
                <stop offset="100%" stopColor="#f3d065" />
              </linearGradient>
            </defs>
            <path d="M12 2a10 10 0 0 1 10 10c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2z" />
            <path d="M12 6a6 6 0 0 1 6 6c0 3.314-2.686 6-6 6s-6-2.686-6-6 2.686-6 6-6z" strokeWidth="1.5" />
            <path d="M12 9a3 3 0 0 1 3 3c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3z" strokeWidth="1" />
          </svg>
          <span className="logo-text">AURA <span className="logo-subtext">DANCE</span></span>
        </Link>

        {/* Mobile Menu Button */}
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="mobile-toggle">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Navigation Links */}
        <div className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
          {/* Guest or Regular User Links */}
          {(!user || user.role !== 'admin') && (
            <>
              <Link to="/" className={`nav-link-item ${isActive('/')}`}>Home</Link>
              <Link to="/courses" className={`nav-link-item ${isActive('/courses')}`}>Courses</Link>
              <Link to="/about" className={`nav-link-item ${isActive('/about')}`}>About Us</Link>
              <Link to="/faq" className={`nav-link-item ${isActive('/faq')}`}>FAQ</Link>
              <Link to="/contact" className={`nav-link-item ${isActive('/contact')}`}>Contact</Link>
            </>
          )}

          {/* User Specific Links */}
          {user && user.role === 'user' && (
            <>
              <Link to="/apply" className={`nav-link-item ${isActive('/apply')}`}>Course Application</Link>
            </>
          )}

          {/* Admin Specific Links */}
          {user && user.role === 'admin' && (
            <>
              <Link to="/admin" className={`nav-link-item ${isActive('/admin')}`}>Admin Dashboard</Link>
              <Link to="/admin/courses" className={`nav-link-item ${isActive('/admin/courses')}`}>Manage Courses</Link>
              <Link to="/admin/applications" className={`nav-link-item ${isActive('/admin/applications')}`}>Manage Applications</Link>
              <Link to="/about" className={`nav-link-item ${isActive('/about')}`}>About Us (Preview)</Link>
            </>
          )}

          {/* Authentication Action Button */}
          {user ? (
            <div className="user-profile-section">
              <span className="welcome-msg">Hi, {user.name.split(' ')[0]}</span>
              <button onClick={handleLogout} className="logout-button">
                Logout
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginLeft: '4px' }}>
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
                </svg>
              </button>
            </div>
          ) : (
            <div className="auth-btn-group">
              <Link to="/login" className="login-link">Login</Link>
              <Link to="/signup" className="btn-primary signUp-btn">Sign Up</Link>
            </div>
          )}
        </div>
      </div>

      {/* CSS Stylesheet */}
      <style>{`
        .navbar {
          position: sticky;
          top: 0;
          z-index: 100;
          height: 75px;
          display: flex;
          align-items: center;
          background: rgba(10, 10, 14, 0.45);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.04);
          transition: var(--transition-smooth);
        }
        
        .navbar-scrolled {
          background: rgba(10, 10, 14, 0.95);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
        }

        .navbar-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: 100%;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          text-decoration: none;
        }

        .logo-text {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 800;
          color: #fff;
          letter-spacing: 0.08em;
        }

        .logo-subtext {
          color: var(--accent-gold);
          font-weight: 300;
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          padding: 0.5rem;
          outline: none;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-link-item {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          transition: var(--transition-smooth);
          padding: 0.25rem 0;
        }

        .nav-link-item:hover {
          color: var(--accent-gold);
        }

        .active-link {
          color: var(--accent-gold) !important;
          border-bottom: 2px solid var(--accent-gold);
        }

        .user-profile-section {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .welcome-msg {
          font-size: 0.9rem;
          color: var(--text-secondary);
          font-family: var(--font-heading);
          font-weight: 500;
        }

        .logout-button {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.2);
          padding: 0.5rem 1rem;
          border-radius: 6px;
          cursor: pointer;
          font-size: 0.9rem;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 4px;
          transition: var(--transition-smooth);
        }

        .logout-button:hover {
          background: rgba(239, 68, 68, 0.25);
        }

        .auth-btn-group {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .login-link {
          color: #fff;
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          transition: var(--transition-smooth);
        }

        .login-link:hover {
          color: var(--accent-gold);
        }

        .signUp-btn {
          padding: 0.5rem 1.25rem;
          font-size: 0.9rem;
        }

        @media (max-width: 900px) {
          .mobile-toggle {
            display: block;
          }
          
          .nav-links {
            display: none;
            flex-direction: column;
            position: absolute;
            top: 75px;
            left: 0;
            right: 0;
            background: #121218;
            padding: 2rem;
            border-bottom: 1.5px solid var(--border-gold);
            gap: 1.5rem;
            z-index: 1000;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.8);
          }
          
          .nav-links.mobile-open {
            display: flex;
          }
          
          .user-profile-section, .auth-btn-group {
            width: 100%;
            justify-content: center;
            margin-top: 0.5rem;
            padding-top: 1rem;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;

