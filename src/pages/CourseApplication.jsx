import React, { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getCourses, getApplications, saveApplication } from '../assets/api';

const CourseApplication = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [myApplications, setMyApplications] = useState([]);
  
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [experience, setExperience] = useState('Beginner');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Authenticate / Redirect check
  useEffect(() => {
    if (!user) {
      navigate('/login', { state: { from: '/apply' } });
      return;
    }
    if (user.role === 'admin') {
      navigate('/admin/applications');
      return;
    }

    const fetchInitialData = async () => {
      const allCourses = await getCourses();
      setCourses(allCourses);

      // Set initial course if passed from route state
      if (location.state?.courseId) {
        setSelectedCourseId(location.state.courseId);
      } else if (allCourses.length > 0) {
        setSelectedCourseId(allCourses[0].id);
      }
    };

    fetchInitialData();
    loadMyApplications();
  }, [user, navigate, location]);

  const loadMyApplications = async () => {
    if (user) {
      const allApps = await getApplications();
      const userApps = allApps.filter(app => app.userId === user.id);
      setMyApplications(userApps);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedCourseId) return;

    setLoading(true);
    const selectedCourse = courses.find(c => c.id === selectedCourseId);

    const appData = {
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      courseId: selectedCourseId,
      courseTitle: selectedCourse ? selectedCourse.title : 'Selected Class',
      experience,
      notes
    };

    try {
      await saveApplication(appData);
      setSubmitted(true);
      setNotes('');
      await loadMyApplications();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
    
    // Auto dismiss success screen
    setTimeout(() => setSubmitted(false), 3000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Approved': return { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' };
      case 'Rejected': return { bg: 'rgba(239, 68, 68, 0.15)', text: '#f87171', border: 'rgba(239, 68, 68, 0.3)' };
      default: return { bg: 'rgba(234, 179, 8, 0.15)', text: '#facc15', border: 'rgba(234, 179, 8, 0.3)' };
    }
  };

  return (
    <div className="container animate-fade-in" style={styles.page}>
      <div className="hero-glow"></div>

      <div style={styles.header}>
        <span style={styles.badge}>Enrollment Portal</span>
        <h1 style={styles.title}>Course <span className="text-gradient">Application</span></h1>
        <p style={styles.subtitle}>Apply for dynamic programs and track enrollment approvals.</p>
      </div>

      <div style={styles.layoutGrid}>
        {/* Form Panel */}
        <div className="glass-panel" style={styles.formCard}>
          <h3 style={styles.sectionTitle}>Apply For A Program</h3>
          
          {submitted && (
            <div style={styles.successBar}>
              ✓ Application submitted successfully! Tracking info updated.
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div className="form-group">
              <label className="form-label">Select Course</label>
              <select
                value={selectedCourseId}
                onChange={(e) => setSelectedCourseId(e.target.value)}
                className="form-select"
                required
              >
                <option value="" disabled>-- Select a Dance Style --</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>
                    {course.title} (${course.fee}/mo)
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Dance Experience Level</label>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="form-select"
              >
                <option>Beginner (No experience)</option>
                <option>Novice (Less than 1 year)</option>
                <option>Intermediate (1-3 years)</option>
                <option>Advanced (3+ years)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Special Notes & Physical Constraints (Optional)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Mention any goals, previous training style, or injuries the instructor should know about..."
                className="form-input"
                rows="4"
                style={{ resize: 'none' }}
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="btn-primary" 
              style={styles.submitBtn}
              disabled={loading}
            >
              {loading ? 'Submitting Application...' : 'Submit Enrollment Application'}
            </button>
          </form>
        </div>

        {/* Status Tracker */}
        <div className="glass-panel" style={styles.trackerCard}>
          <h3 style={styles.sectionTitle}>My Application History</h3>
          
          {myApplications.length > 0 ? (
            <div style={styles.appList}>
              {myApplications.map((app) => {
                const colors = getStatusColor(app.status);
                return (
                  <div key={app.id} style={styles.appItem}>
                    <div style={styles.appHeader}>
                      <h4 style={styles.courseTitle}>{app.courseTitle}</h4>
                      <span style={{
                        ...styles.statusBadge,
                        backgroundColor: colors.bg,
                        color: colors.text,
                        borderColor: colors.border
                      }}>
                        {app.status}
                      </span>
                    </div>
                    
                    <div style={styles.appDetails}>
                      <p><strong>Experience:</strong> {app.experience}</p>
                      {app.notes && <p><strong>Notes:</strong> {app.notes}</p>}
                      <p style={styles.appDate}>Applied on: {app.date}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div style={styles.emptyTracker}>
              <span style={{ fontSize: '2.5rem' }}>📄</span>
              <p style={{ marginTop: '0.5rem', color: 'var(--text-secondary)' }}>You haven't submitted any applications yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: {
    paddingTop: '3rem',
    paddingBottom: '5rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  badge: {
    background: 'rgba(212, 175, 55, 0.1)',
    border: '1px solid var(--border-gold)',
    color: 'var(--accent-gold)',
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '600',
    letterSpacing: '0.05em',
  },
  title: {
    fontSize: '2.75rem',
    fontWeight: '800',
    marginTop: '1rem',
    marginBottom: '1rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    maxWidth: '600px',
    margin: '0 auto',
  },
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    gap: '2.5rem',
    alignItems: 'start',
  },
  formCard: {
    padding: '2.5rem',
  },
  trackerCard: {
    padding: '2.5rem',
  },
  sectionTitle: {
    fontSize: '1.4rem',
    color: '#fff',
    fontWeight: '700',
    marginBottom: '1.5rem',
    borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
    paddingBottom: '0.75rem',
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
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  submitBtn: {
    marginTop: '1.5rem',
    justifyContent: 'center',
  },
  appList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
    maxHeight: '400px',
    overflowY: 'auto',
    paddingRight: '0.5rem',
  },
  appItem: {
    background: 'rgba(255, 255, 255, 0.02)',
    border: '1px solid rgba(255, 255, 255, 0.05)',
    borderRadius: '10px',
    padding: '1.25rem',
  },
  appHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '1rem',
    marginBottom: '0.75rem',
  },
  courseTitle: {
    fontSize: '1.05rem',
    color: '#fff',
    fontWeight: '600',
  },
  statusBadge: {
    fontSize: '0.75rem',
    fontWeight: '700',
    padding: '0.25rem 0.6rem',
    borderRadius: '4px',
    border: '1px solid',
  },
  appDetails: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.35rem',
  },
  appDate: {
    fontSize: '0.775rem',
    color: 'var(--text-muted)',
    marginTop: '0.25rem',
  },
  emptyTracker: {
    textAlign: 'center',
    padding: '3rem 0',
  }
};

// Add raw CSS to support media queries
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @media (max-width: 900px) {
    div[style*="layoutGrid"] { grid-template-columns: 1fr !important; gap: 2rem !important; }
    div[style*="formCard"], div[style*="trackerCard"] { padding: 1.5rem !important; }
  }
`;
document.head.appendChild(styleSheet);

export default CourseApplication;
