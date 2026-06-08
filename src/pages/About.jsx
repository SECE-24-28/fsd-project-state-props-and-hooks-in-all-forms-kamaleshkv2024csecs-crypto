import React, { useState, useEffect } from 'react';

const About = () => {
  const [aboutData, setAboutData] = useState({
    title: 'Aura Dance Academy',
    subtitle: 'Where technique meets visual poetry',
    introText: 'Founded in 2018, Aura Dance Academy has established itself as the leading center for physical expression, posture training, and dance choreography. Our mission is to make the beauty and discipline of dance accessible to all, providing a premium environment that inspires growth, confidence, and community.',
    philosophy: 'We believe dance is an empowering art form. Our programs balance precision training with creative exploration, ensuring every student discovers their unique voice through movement. We provide professional spring-loaded wood floors, state-of-the-art acoustics, and curated, small-group sessions for intensive learning.',
  });

  useEffect(() => {
    const saved = localStorage.getItem('dance_about_settings');
    if (saved) {
      setAboutData(JSON.parse(saved));
    } else {
      localStorage.setItem('dance_about_settings', JSON.stringify(aboutData));
    }
  }, []);

  const instructors = [
    {
      name: 'Elena Rostova',
      role: 'Principal Ballet Mistress',
      bio: 'Former soloist of the Mariinsky Ballet with 15+ years of teaching expertise globally.',
      img: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: 'Carlos Mendez',
      role: 'Head of Latin Rhythms',
      bio: 'Two-time National Salsa Champion specializing in Salsa, Bachata, and partner choreography.',
      img: 'https://images.unsplash.com/photo-1535525153412-5a42439a210d?q=80&w=400&auto=format&fit=crop'
    },
    {
      name: 'Sarah Jenkins',
      role: 'Contemporary Choreographer',
      bio: 'Juilliard School graduate focusing on floorwork fluidity, emotional alignment, and improv.',
      img: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?q=80&w=400&auto=format&fit=crop'
    }
  ];

  return (
    <div className="container animate-fade-in" style={styles.page}>
      <div className="hero-glow"></div>

      {/* Header */}
      <div style={styles.header}>
        <span style={styles.badge}>Our Studio</span>
        <h1 style={styles.title}>{aboutData.title}</h1>
        <h3 style={styles.subtitle}>{aboutData.subtitle}</h3>
      </div>

      {/* Intro Grid */}
      <div style={styles.introGrid}>
        <div className="glass-panel" style={styles.textBox}>
          <h2 style={styles.sectionHeader}>Our Journey</h2>
          <p style={styles.paragraph}>{aboutData.introText}</p>
        </div>

        <div className="glass-panel" style={styles.textBox}>
          <h2 style={styles.sectionHeader}>Our Philosophy</h2>
          <p style={styles.paragraph}>{aboutData.philosophy}</p>
        </div>
      </div>

      {/* Studio Showcase */}
      <div style={styles.showcase}>
        <div style={styles.showcaseItem}>
          <span style={styles.icon}>🏆</span>
          <h4>Excellence</h4>
          <p>Rigorous standards that build reliable physical capability.</p>
        </div>
        <div style={styles.showcaseItem}>
          <span style={styles.icon}>✨</span>
          <h4>Expression</h4>
          <p>Discovering style and conveying genuine human emotion.</p>
        </div>
        <div style={styles.showcaseItem}>
          <span style={styles.icon}>🤝</span>
          <h4>Community</h4>
          <p>A supportive, elegant network of collaborative artists.</p>
        </div>
      </div>

      {/* Instructor Showcase */}
      <section style={{ marginTop: '5rem' }}>
        <h2 style={styles.instructorsTitle}>Meet Our <span className="text-gradient">Elite Instructors</span></h2>
        <p style={styles.instructorsSub}>Guided by international industry professionals dedicated to your artistic growth</p>

        <div style={styles.instructorsGrid}>
          {instructors.map((ins, i) => (
            <div key={i} className="glass-card" style={styles.instructorCard}>
              <div style={styles.instructorImgWrapper}>
                <img src={ins.img} alt={ins.name} style={styles.instructorImg} />
              </div>
              <h4 style={styles.instructorName}>{ins.name}</h4>
              <div style={styles.instructorRole}>{ins.role}</div>
              <p style={styles.instructorBio}>{ins.bio}</p>
            </div>
          ))}
        </div>
      </section>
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
    fontSize: '3rem',
    fontWeight: '800',
    marginTop: '1rem',
    marginBottom: '0.5rem',
  },
  subtitle: {
    fontSize: '1.25rem',
    color: 'var(--text-secondary)',
    fontWeight: '300',
  },
  introGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '2rem',
    marginBottom: '4rem',
  },
  textBox: {
    padding: '2.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  sectionHeader: {
    fontSize: '1.75rem',
    color: 'var(--accent-gold)',
    fontWeight: '700',
  },
  paragraph: {
    color: 'var(--text-secondary)',
    lineHeight: '1.7',
    fontSize: '1rem',
  },
  showcase: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '1.5rem',
    margin: '3rem 0',
  },
  showcaseItem: {
    textAlign: 'center',
    padding: '2rem',
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  icon: {
    fontSize: '2.5rem',
    display: 'block',
    marginBottom: '1rem',
  },
  instructorsTitle: {
    textAlign: 'center',
    fontSize: '2.25rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
  },
  instructorsSub: {
    textAlign: 'center',
    color: 'var(--text-secondary)',
    marginBottom: '3rem',
  },
  instructorsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
  },
  instructorCard: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2rem 1.5rem !important',
  },
  instructorImgWrapper: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    overflow: 'hidden',
    border: '2px solid var(--border-gold)',
    marginBottom: '1.5rem',
  },
  instructorImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  instructorName: {
    fontSize: '1.2rem',
    color: '#fff',
    fontWeight: '600',
    marginBottom: '0.25rem',
  },
  instructorRole: {
    fontSize: '0.85rem',
    color: 'var(--accent-gold)',
    fontWeight: '600',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    marginBottom: '1rem',
  },
  instructorBio: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  }
};

// Add raw CSS to support media queries
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @media (max-width: 768px) {
    div[style*="introGrid"] { grid-template-columns: 1fr !important; }
    div[style*="showcase"] { grid-template-columns: 1fr !important; }
  }
`;
document.head.appendChild(styleSheet);

export default About;
