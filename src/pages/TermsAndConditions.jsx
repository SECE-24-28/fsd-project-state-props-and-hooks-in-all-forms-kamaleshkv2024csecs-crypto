import React from 'react';

const TermsAndConditions = () => {
  return (
    <div className="container animate-fade-in" style={styles.page}>
      <div className="hero-glow"></div>
      
      <div className="glass-panel" style={styles.contentBox}>
        <h1 style={styles.title}>Terms & <span className="text-gradient">Conditions</span></h1>
        <p style={styles.updated}>Last Updated: June 8, 2026</p>
        
        <div style={styles.textSection}>
          <h3 style={styles.sectionHeading}>1. Enrollment & Fees</h3>
          <p style={styles.bodyText}>
            Enrollment is subject to availability and payment of course fees. Payments must be processed monthly in advance. Aura Dance Academy reserves the right to cancel class times or replace instructors under emergency situations.
          </p>

          <h3 style={styles.sectionHeading}>2. Code of Conduct</h3>
          <p style={styles.bodyText}>
            Dancers must treat fellow class participants and instructors with absolute respect. Disruptive, dangerous, or harassing behavior will result in immediate termination of the studio membership without refund.
          </p>

          <h3 style={styles.sectionHeading}>3. Physical Health Liability</h3>
          <p style={styles.bodyText}>
            By enrolling in physical classes, you acknowledge that dance involves strenuous physical exertion. Dancers must confirm they are physically fit to participate. Aura Dance Academy is not liable for personal physical injuries sustained during practice or performances.
          </p>

          <h3 style={styles.sectionHeading}>4. Visual Media Authorization</h3>
          <p style={styles.bodyText}>
            The studio frequently takes pictures and records videos of lessons for promotional marketing campaigns. If you do not consent to your/your child's image being used on our social feeds, please submit a written opt-out to studio administration.
          </p>

          <h3 style={styles.sectionHeading}>5. Policy Amendments</h3>
          <p style={styles.bodyText}>
            We reserve the right to revise our terms at any point. Updated versions will be posted publicly with revised timestamps. Continuing to book classes confirms agreement with current rules.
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

export default TermsAndConditions;
