import React from 'react';

const PrivacyPolicy = () => {
  return (
    <div className="container animate-fade-in" style={styles.page}>
      <div className="hero-glow"></div>
      
      <div className="glass-panel" style={styles.contentBox}>
        <h1 style={styles.title}>Privacy <span className="text-gradient">Policy</span></h1>
        <p style={styles.updated}>Last Updated: June 8, 2026</p>
        
        <div style={styles.textSection}>
          <h3 style={styles.sectionHeading}>1. Information We Collect</h3>
          <p style={styles.bodyText}>
            At Aura Dance Academy, we collect personal information you provide when registering, submitting course applications, and contacting us. This includes your name, email address, phone number, and physical dance background/experience notes.
          </p>

          <h3 style={styles.sectionHeading}>2. How We Use Your Information</h3>
          <p style={styles.bodyText}>
            We use your details to manage your enrollment in dance classes, communicate schedules, issue billing receipts, verify authorization levels (e.g. for student/admin portals), and respond to contact requests.
          </p>

          <h3 style={styles.sectionHeading}>3. Storage & Data Protection</h3>
          <p style={styles.bodyText}>
            Your security is important to us. All passwords are encrypted in our databases. Account login is authenticated via secure JSON Web Tokens (JWT). We do not share or sell your details with external third-party advertisers.
          </p>

          <h3 style={styles.sectionHeading}>4. Cookies Policy</h3>
          <p style={styles.bodyText}>
            We use standard session cookies to maintain login states. Closing your browser or clicking "Logout" clears the authorization state. You can manage cookie behavior in your individual browser settings.
          </p>

          <h3 style={styles.sectionHeading}>5. Contact For Concerns</h3>
          <p style={styles.bodyText}>
            If you have questions about your stored user profiles or want your account and details deleted, write to privacy@auradance.com.
          </p>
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
  contentBox: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '3rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '800',
    marginBottom: '0.25rem',
  },
  updated: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    marginBottom: '2rem',
  },
  textSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  sectionHeading: {
    fontSize: '1.25rem',
    color: 'var(--accent-gold)',
    fontWeight: '600',
    marginTop: '0.5rem',
  },
  bodyText: {
    color: 'var(--text-secondary)',
    lineHeight: '1.65',
    fontSize: '0.975rem',
  }
};

export default PrivacyPolicy;
