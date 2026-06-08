import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.topSection}>
          <div style={styles.info}>
            <div style={styles.logo}>
              <span style={styles.logoText}>AURA <span style={styles.logoSubtext}>DANCE</span></span>
            </div>
            <p style={styles.desc}>
              Experience premium training, elegant movement, and physical expression at the city's finest dance destination. Empowering dancers of all ages and levels.
            </p>
          </div>
          
          <div style={styles.linksGroup}>
            <h4 style={styles.linksTitle}>Quick Links</h4>
            <Link to="/" style={styles.footLink}>Home</Link>
            <Link to="/courses" style={styles.footLink}>Courses</Link>
            <Link to="/about" style={styles.footLink}>About Us</Link>
            <Link to="/faq" style={styles.footLink}>FAQ</Link>
          </div>

          <div style={styles.linksGroup}>
            <h4 style={styles.linksTitle}>Legal & Policies</h4>
            <Link to="/privacy" style={styles.footLink}>Privacy Policy</Link>
            <Link to="/terms" style={styles.footLink}>Terms & Conditions</Link>
          </div>

          <div style={styles.linksGroup}>
            <h4 style={styles.linksTitle}>Contact Info</h4>
            <span style={styles.contactItem}>📍 101 Creative Avenue, Studio City</span>
            <span style={styles.contactItem}>📞 +1 (555) 019-2834</span>
            <span style={styles.contactItem}>✉️ info@auradance.com</span>
          </div>
        </div>

        <div style={styles.divider}></div>

        <div style={styles.bottomSection}>
          <p style={styles.copyright}>
            &copy; {new Date().getFullYear()} Aura Dance Academy. All rights reserved.
          </p>
          <p style={styles.designer}>
            Designed with <span style={{ color: 'var(--accent-gold)' }}>♥</span> for dancers.
          </p>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: '#0a0a0f',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    padding: '4rem 0 2rem 0',
    marginTop: 'auto',
  },
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2.5rem',
  },
  topSection: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2.5rem',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
  },
  logoText: {
    fontFamily: 'var(--font-heading)',
    fontSize: '1.25rem',
    fontWeight: '800',
    color: '#fff',
    letterSpacing: '0.08em',
  },
  logoSubtext: {
    color: 'var(--accent-gold)',
    fontWeight: '300',
  },
  desc: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  },
  linksGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  linksTitle: {
    color: '#fff',
    fontFamily: 'var(--font-heading)',
    fontSize: '1.05rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
  },
  footLink: {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'var(--transition-smooth)',
    display: 'inline-block',
    width: 'fit-content',
  },
  contactItem: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
  },
  divider: {
    height: '1px',
    background: 'rgba(255, 255, 255, 0.05)',
    width: '100%',
  },
  bottomSection: {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '1rem',
  },
  copyright: {
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
  },
  designer: {
    color: 'var(--text-muted)',
    fontSize: '0.85rem',
  }
};

export default Footer;
