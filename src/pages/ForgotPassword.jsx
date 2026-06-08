import React, { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ForgotPassword = () => {
  const { forgotPassword } = useContext(AuthContext);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);

    try {
      const result = await forgotPassword(email);
      setMessage(result.message);
    } catch (err) {
      setError(err.message || 'Email not found.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={styles.container}>
      <div className="hero-glow"></div>
      
      <div className="glass-panel" style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Forgot Password</h2>
          <p style={styles.subtitle}>Enter email to receive reset code instructions</p>
        </div>

        {error && <div style={styles.errorAlert}>{error}</div>}
        {message && <div style={styles.successAlert}>{message}</div>}

        {!message ? (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="registered@email.com" 
                className="form-input" 
                required 
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary" 
              style={styles.submitBtn}
              disabled={loading}
            >
              {loading ? 'Processing...' : 'Send Recovery Instructions'}
            </button>
          </form>
        ) : (
          <div style={styles.successState}>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              Check your inbox. A recovery link was sent to <strong>{email}</strong> (Simulated).
            </p>
            <Link to="/login" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Back to Login
            </Link>
          </div>
        )}

        <div style={styles.footer}>
          <p>Remember your password? <Link to="/login" style={styles.goldLink}>Sign In</Link></p>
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
  },
  successAlert: {
    background: 'rgba(34, 197, 94, 0.1)',
    border: '1.5px solid rgba(34, 197, 94, 0.3)',
    color: '#4ade80',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    fontSize: '0.875rem',
    marginBottom: '1.5rem',
    textAlign: 'center',
  },
  submitBtn: {
    width: '100%',
    justifyContent: 'center',
    padding: '0.85rem',
    marginTop: '1.5rem',
  },
  successState: {
    textAlign: 'center',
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
  }
};

export default ForgotPassword;
