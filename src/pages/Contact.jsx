import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending message
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: 'General Inquiry', message: '' });
    }, 1200);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="container animate-fade-in" style={styles.page}>
      <div className="hero-glow"></div>

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.badge}>Get In Touch</span>
        <h1 style={styles.title}>Contact <span className="text-gradient">Aura Studio</span></h1>
        <p style={styles.subtitle}>Have questions about classes, private lessons, or scheduling? Write to us.</p>
      </div>

      <div style={styles.grid}>
        {/* Contact Information */}
        <div style={styles.infoCol}>
          <div className="glass-card" style={styles.infoCard}>
            <div style={styles.infoItem}>
              <span style={styles.infoIcon}>📍</span>
              <div>
                <h4 style={styles.infoTitle}>Main Studio Location</h4>
                <p style={styles.infoText}>101 Creative Avenue, Studio City, SC 90210</p>
              </div>
            </div>
            
            <div style={styles.infoItem}>
              <span style={styles.infoIcon}>📞</span>
              <div>
                <h4 style={styles.infoTitle}>Contact Numbers</h4>
                <p style={styles.infoText}>+1 (555) 019-2834 (Reception)</p>
                <p style={styles.infoText}>+1 (555) 019-2835 (Admin Office)</p>
              </div>
            </div>

            <div style={styles.infoItem}>
              <span style={styles.infoIcon}>✉️</span>
              <div>
                <h4 style={styles.infoTitle}>Email Addresses</h4>
                <p style={styles.infoText}>info@auradance.com</p>
                <p style={styles.infoText}>admissions@auradance.com</p>
              </div>
            </div>

            <div style={styles.infoItem}>
              <span style={styles.infoIcon}>🕒</span>
              <div>
                <h4 style={styles.infoTitle}>Studio Opening Hours</h4>
                <p style={styles.infoText}>Monday – Friday: 8:00 AM – 10:00 PM</p>
                <p style={styles.infoText}>Saturday: 9:00 AM – 6:00 PM</p>
                <p style={styles.infoText}>Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Styled Map Placeholder */}
          <div className="glass-panel" style={styles.mapPlaceholder}>
            <div style={styles.mapInner}>
              <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--accent-gold)" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <h5 style={{ margin: '1rem 0 0.25rem 0', fontSize: '1.1rem' }}>Studio Mapping</h5>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Click to open driving directions in Google Maps</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="glass-panel" style={styles.formCard}>
          {submitted ? (
            <div style={styles.successState}>
              <div style={styles.successIcon}>✓</div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Message Received!</h3>
              <p style={{ color: 'var(--text-secondary)', margin: '1rem 0 2rem 0' }}>
                Thank you for contacting Aura Dance Academy. Our administrative officer will reply to your inquiry within 24 business hours.
              </p>
              <button onClick={() => setSubmitted(false)} className="btn-secondary">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={styles.form}>
              <h3 style={styles.formTitle}>Send Us a Message</h3>
              
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name" 
                  className="form-input" 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com" 
                  className="form-input" 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Inquiry Subject</label>
                <select 
                  name="subject" 
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option>General Inquiry</option>
                  <option>Course Admissions</option>
                  <option>Private Choreography Bookings</option>
                  <option>Studio Rental</option>
                  <option>Complaints & Feedback</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Your Message</label>
                <textarea 
                  name="message" 
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us what you are looking for..." 
                  className="form-input" 
                  rows="5"
                  style={{ resize: 'none' }}
                  required
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn-primary" 
                style={styles.submitBtn}
                disabled={loading}
              >
                {loading ? 'Sending Message...' : 'Send Message'}
                {!loading && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
                  </svg>
                )}
              </button>
            </form>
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
    lineHeight: '1.6',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '0.9fr 1.1fr',
    gap: '3rem',
    alignItems: 'start',
  },
  infoCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  infoCard: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.75rem',
  },
  infoItem: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start',
  },
  infoIcon: {
    fontSize: '1.5rem',
    background: 'rgba(255, 255, 255, 0.03)',
    width: '40px',
    height: '40px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  infoTitle: {
    fontSize: '1.05rem',
    fontWeight: '600',
    color: '#fff',
    marginBottom: '0.25rem',
  },
  infoText: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.4',
  },
  mapPlaceholder: {
    height: '240px',
    position: 'relative',
    cursor: 'pointer',
    overflow: 'hidden',
  },
  mapInner: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(circle at center, rgba(212, 175, 55, 0.05) 0%, rgba(10, 10, 15, 0.9) 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '2rem',
    border: '1.5px dashed var(--border-gold)',
    borderRadius: '16px',
    transition: 'var(--transition-smooth)',
  },
  formCard: {
    padding: '3rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
  },
  formTitle: {
    fontSize: '1.75rem',
    fontWeight: '700',
    marginBottom: '2rem',
    color: 'var(--accent-gold)',
  },
  submitBtn: {
    marginTop: '1rem',
    width: '100%',
    justifyContent: 'center',
    padding: '0.85rem',
  },
  successState: {
    textAlign: 'center',
    padding: '2rem 0',
  },
  successIcon: {
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    background: 'rgba(34, 197, 94, 0.1)',
    border: '2px solid #22c55e',
    color: '#22c55e',
    fontSize: '2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 1.5rem auto',
  }
};

// Add raw CSS to support media queries
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @media (max-width: 900px) {
    div[style*="grid"] { grid-template-columns: 1fr !important; gap: 2rem !important; }
    div[style*="formCard"] { padding: 2rem !important; }
  }
`;
document.head.appendChild(styleSheet);

export default Contact;
