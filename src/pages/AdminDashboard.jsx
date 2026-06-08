import React, { useState, useEffect, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getCourses, getApplications } from '../assets/api';

const AdminDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Statistics State
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalApplications: 0,
    pendingApplications: 0,
    estimatedRevenue: 0
  });

  // Settings State for About Us editor
  const [aboutSettings, setAboutSettings] = useState({
    title: '',
    subtitle: '',
    introText: '',
    philosophy: ''
  });
  
  const [savedSettings, setSavedSettings] = useState(false);

  useEffect(() => {
    // Role Gate: Protect admin dashboard
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }

    // Load statistics
    const loadStats = async () => {
      try {
        const courses = await getCourses();
        const apps = await getApplications();
        const pending = apps.filter(a => a.status === 'Pending').length;
        
        // Revenue is calculated based on Approved applications sum fee
        const revenue = apps.reduce((acc, app) => {
          if (app.status === 'Approved') {
            const course = courses.find(c => c.id === app.courseId);
            return acc + (course ? parseFloat(course.fee) : 0);
          }
          return acc;
        }, 0);

        setStats({
          totalCourses: courses.length,
          totalApplications: apps.length,
          pendingApplications: pending,
          estimatedRevenue: revenue
        });
      } catch (err) {
        console.error(err);
      }
    };

    loadStats();

    // Load about settings
    const saved = localStorage.getItem('dance_about_settings');
    if (saved) {
      setAboutSettings(JSON.parse(saved));
    } else {
      const defaultAbout = {
        title: 'Aura Dance Academy',
        subtitle: 'Where technique meets visual poetry',
        introText: 'Founded in 2018, Aura Dance Academy has established itself as the leading center for physical expression, posture training, and dance choreography. Our mission is to make the beauty and discipline of dance accessible to all, providing a premium environment that inspires growth, confidence, and community.',
        philosophy: 'We believe dance is an empowering art form. Our programs balance precision training with creative exploration, ensuring every student discovers their unique voice through movement. We provide professional spring-loaded wood floors, state-of-the-art acoustics, and curated, small-group sessions for intensive learning.',
      };
      setAboutSettings(defaultAbout);
      localStorage.setItem('dance_about_settings', JSON.stringify(defaultAbout));
    }
  }, [user, navigate]);

  const handleSettingsChange = (e) => {
    setAboutSettings({ ...aboutSettings, [e.target.name]: e.target.value });
  };

  const saveSettings = (e) => {
    e.preventDefault();
    localStorage.setItem('dance_about_settings', JSON.stringify(aboutSettings));
    setSavedSettings(true);
    setTimeout(() => setSavedSettings(false), 3000);
  };

  return (
    <div className="animate-fade-in" style={styles.page}>
      <h1 style={styles.title}>Admin <span className="text-gradient">Dashboard</span></h1>
      <p style={styles.subtitle}>Welcome back, administrator. Monitor studio bookings and adjust portal details.</p>

      {/* Stats Cards Row */}
      <div style={styles.statsRow}>
        <div className="glass-panel" style={styles.statCard}>
          <div style={styles.statIcon}>🩰</div>
          <div>
            <div style={styles.statVal}>{stats.totalCourses}</div>
            <div style={styles.statLabel}>Active Courses</div>
          </div>
        </div>
        
        <div className="glass-panel" style={styles.statCard}>
          <div style={styles.statIcon}>📋</div>
          <div>
            <div style={styles.statVal}>{stats.totalApplications}</div>
            <div style={styles.statLabel}>Total Enrollments</div>
          </div>
        </div>

        <div className="glass-panel" style={styles.statCard}>
          <div style={styles.statIcon} style={{ ...styles.statIcon, color: '#facc15' }}>⏳</div>
          <div>
            <div style={styles.statVal}>{stats.pendingApplications}</div>
            <div style={styles.statLabel}>Pending Approvals</div>
          </div>
        </div>

        <div className="glass-panel" style={styles.statCard}>
          <div style={styles.statIcon} style={{ ...styles.statIcon, color: '#4ade80' }}>💰</div>
          <div>
            <div style={styles.statVal}>${stats.estimatedRevenue}</div>
            <div style={styles.statLabel}>Monthly Revenue</div>
          </div>
        </div>
      </div>

      <div style={styles.grid}>
        {/* About Us Editor Panel */}
        <div className="glass-panel" style={styles.editorPanel}>
          <h3 style={styles.panelTitle}>Manage About Us Page Content</h3>
          
          {savedSettings && (
            <div style={styles.successBar}>
              ✓ About Us configurations saved. Content updated on student pages.
            </div>
          )}

          <form onSubmit={saveSettings} style={styles.form}>
            <div className="form-group">
              <label className="form-label">Academy Title</label>
              <input
                type="text"
                name="title"
                value={aboutSettings.title}
                onChange={handleSettingsChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Motto / Subtitle</label>
              <input
                type="text"
                name="subtitle"
                value={aboutSettings.subtitle}
                onChange={handleSettingsChange}
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Introduction Narrative</label>
              <textarea
                name="introText"
                value={aboutSettings.introText}
                onChange={handleSettingsChange}
                className="form-input"
                rows="4"
                style={{ resize: 'none' }}
                required
              ></textarea>
            </div>

            <div className="form-group">
              <label className="form-label">Academy Philosophy</label>
              <textarea
                name="philosophy"
                value={aboutSettings.philosophy}
                onChange={handleSettingsChange}
                className="form-input"
                rows="4"
                style={{ resize: 'none' }}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-primary" style={{ width: 'fit-content' }}>
              Save Page Changes
            </button>
          </form>
        </div>

        {/* Quick Commands Navigation */}
        <div className="glass-panel" style={styles.commandsPanel}>
          <h3 style={styles.panelTitle}>Quick Actions</h3>
          
          <div style={styles.linkGrid}>
            <Link to="/admin/courses" style={styles.actionCard}>
              <span style={styles.actionIcon}>📁</span>
              <div>
                <h4 style={styles.actionTitle}>Manage Courses</h4>
                <p style={styles.actionDesc}>Add, modify or delete schedules, fees and instructors.</p>
              </div>
            </Link>

            <Link to="/admin/applications" style={styles.actionCard}>
              <span style={styles.actionIcon}>📝</span>
              <div>
                <h4 style={styles.actionTitle}>Review Applications</h4>
                <p style={styles.actionDesc}>Approve or reject incoming student enrollments.</p>
              </div>
            </Link>

            <Link to="/courses" style={styles.actionCard}>
              <span style={styles.actionIcon}>👁️</span>
              <div>
                <h4 style={styles.actionTitle}>Browse Live Courses</h4>
                <p style={styles.actionDesc}>View courses exactly as students see them.</p>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    paddingBottom: '3rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#fff',
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    marginBottom: '2.5rem',
  },
  statsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  statCard: {
    padding: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem',
  },
  statIcon: {
    fontSize: '2.25rem',
    background: 'rgba(255, 255, 255, 0.03)',
    width: '56px',
    height: '56px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  statVal: {
    fontSize: '1.75rem',
    fontWeight: '800',
    color: '#fff',
    lineHeight: '1.1',
  },
  statLabel: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    marginTop: '0.25rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1.2fr 0.8fr',
    gap: '2.5rem',
    alignItems: 'start',
  },
  editorPanel: {
    padding: '2.5rem',
  },
  commandsPanel: {
    padding: '2.5rem',
  },
  panelTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#fff',
    marginBottom: '1.5rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '0.75rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  successBar: {
    background: 'rgba(34, 197, 94, 0.15)',
    border: '1.5px solid #22c55e',
    color: '#4ade80',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    marginBottom: '1.5rem',
    fontWeight: '500',
  },
  linkGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  actionCard: {
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.04)',
    borderRadius: '12px',
    padding: '1.25rem',
    display: 'flex',
    gap: '1rem',
    textDecoration: 'none',
    alignItems: 'center',
    transition: 'var(--transition-smooth)',
  },
  actionIcon: {
    fontSize: '1.75rem',
  },
  actionTitle: {
    fontSize: '1.05rem',
    color: '#fff',
    fontWeight: '600',
    marginBottom: '0.25rem',
    transition: 'var(--transition-smooth)',
  },
  actionDesc: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  }
};

// Add raw CSS to support media queries
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  div[style*="actionCard"]:hover {
    border-color: var(--border-gold);
    background: rgba(212, 175, 55, 0.04);
  }
  div[style*="actionCard"]:hover h4 {
    color: var(--accent-gold);
  }
  @media (max-width: 900px) {
    div[style*="grid"] { grid-template-columns: 1fr !important; gap: 2rem !important; }
    div[style*="editorPanel"], div[style*="commandsPanel"] { padding: 1.5rem !important; }
  }
`;
document.head.appendChild(styleSheet);

export default AdminDashboard;
