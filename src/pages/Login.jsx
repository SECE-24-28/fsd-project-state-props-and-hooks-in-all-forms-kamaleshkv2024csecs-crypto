import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const { login, user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // If already logged in, redirect
  useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        const from = location.state?.from || '/';
        navigate(from, { state: location.state });
      }
    }
  }, [user, navigate, location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        if (result.user.role === 'admin') {
          navigate('/admin');
        } else {
          const from = location.state?.from || '/';
          navigate(from, { state: location.state });
        }
      }
    } catch (err) {
      setError(err.message || 'Failed to authenticate user.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={styles.container}>
      <div className="hero-glow"></div>
      
      <div className="glass-panel" style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Enter your details to access your portal</p>
        </div>

        {error && <div style={styles.errorAlert}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. user@dance.com or admin@dance.com" 
              className="form-input" 
              required 
            />
          </div>

          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label" style={{ margin: 0 }}>Password</label>
              <Link to="/forgot-password" style={styles.forgotLink}>Forgot password?</Link>
            </div>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="e.g. password" 
              className="form-input" 
              style={{ marginTop: '0.5rem' }}
              required 
            />
          </div>

          <button 
            type="submit" 
            className="btn-primary" 
            style={styles.submitBtn}
            disabled={loading}
          >
            {loading ? 'Authenticating...' : 'Sign In'}
            {!loading && (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            )}
          </button>
        </form>

        <div style={styles.footer}>
          <p>Don't have an account? <Link to="/signup" style={styles.goldLink}>Create Account</Link></p>
        </div>

        {/* Info panel for demo */}
        <div style={styles.demoTip}>
          <h5 style={{ color: 'var(--accent-gold)', marginBottom: '0.25rem', fontWeight: 'bold' }}>💡 Demo Accounts:</h5>
          <p style={{ margin: 0 }}><strong>Student:</strong> user@dance.com | password</p>
          <p style={{ margin: 0 }}><strong>Admin:</strong> admin@dance.com | password</p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 'calc(100vh - 150px)',
    padding: '2rem 1.5rem',
  },
  card: {
    width: '100%',
    maxWidth: '450px',
    padding: '3rem 2.5rem',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
  },
  title: {
    fontSize: '2rem',
    fontWeight: '800',
    color: '#fff',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
  },
  errorAlert: {
    background: 'rgba(239, 68, 68, 0.1)',
    border: '1.5px solid rgba(239, 68, 68, 0.3)',
    color: '#f87171',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    fontSize: '0.875rem',
    marginBottom: '1.5rem',
    textAlign: 'center',
    lineHeight: '1.4',
  },
  forgotLink: {
    fontSize: '0.825rem',
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    transition: 'var(--transition-smooth)',
  },
  submitBtn: {
    width: '100%',
    justifyContent: 'center',
    padding: '0.85rem',
    marginTop: '1.5rem',
  },
  footer: {
    textAlign: 'center',
    marginTop: '2rem',
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
  },
  goldLink: {
    color: 'var(--accent-gold)',
    textDecoration: 'none',
    fontWeight: '600',
  },
  demoTip: {
    marginTop: '2.5rem',
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px dashed rgba(255, 255, 255, 0.06)',
    padding: '1rem',
    borderRadius: '8px',
    fontSize: '0.8rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  }
};

export default Login;
