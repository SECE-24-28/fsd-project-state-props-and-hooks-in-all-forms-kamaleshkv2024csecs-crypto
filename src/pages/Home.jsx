import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCourses } from '../assets/api';

const Home = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const all = await getCourses();
      setFeaturedCourses(all.slice(0, 3));
    };
    fetchCourses();
  }, []);

  return (
    <div className="animate-fade-in" style={styles.page}>
      <div className="hero-glow"></div>
      
      {/* Hero Section */}
      <section style={styles.heroSection}>
        <div className="container" style={styles.heroContainer}>
          <div style={styles.heroContent}>
            <div style={styles.badge}>Aura Dance Academy</div>
            <h1 style={styles.heroTitle}>
              Elegance <br />
              <span className="text-gradient">In Every Movement</span>
            </h1>
            <p style={styles.heroSub}>
              Discover the art of dance with our world-class instructors. From classical ballet to energetic salsa, find your flow and transform your physical expression.
            </p>
            <div style={styles.heroCta}>
              <Link to="/courses" className="btn-primary" style={styles.ctaBtn}>
                Explore Classes
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link to="/about" className="btn-secondary">Learn Our Story</Link>
            </div>
          </div>
          <div style={styles.heroGraphic}>
            <div style={styles.graphicCircle}>
              <img 
                src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=800&auto=format&fit=crop" 
                alt="Dancer Performing" 
                style={styles.heroImg}
              />
              <div style={styles.floatingTag}>
                <span style={{ fontSize: '1.25rem' }}>✨</span>
                <div>
                  <h5 style={{ margin: 0, fontWeight: 'bold' }}>500+</h5>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Active Students</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Featured <span className="text-gradient">Dance Programs</span></h2>
            <p style={styles.sectionSub}>Uncover the style that resonates with your heartbeat</p>
          </div>
          <div style={styles.courseGrid}>
            {featuredCourses.map(course => (
              <div key={course.id} className="glass-card" style={styles.courseCard}>
                <div style={styles.imgWrapper}>
                  <img src={course.image} alt={course.title} style={styles.courseImg} />
                  <span style={styles.coursePrice}>${course.fee}/mo</span>
                </div>
                <div style={styles.cardContent}>
                  <h3 style={styles.courseTitleText}>{course.title}</h3>
                  <p style={styles.courseDesc}>{course.description.substring(0, 100)}...</p>
                  <div style={styles.courseMeta}>
                    <span>👤 {course.instructor}</span>
                    <span>🕒 Weekly sessions</span>
                  </div>
                  <Link to="/courses" style={styles.viewDetailsBtn}>
                    View Program Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={styles.statsSection}>
        <div className="container" style={styles.statsGrid}>
          <div className="glass-panel" style={styles.statBox}>
            <h3 style={styles.statNum}>15+</h3>
            <p style={styles.statLabel}>Expert Instructors</p>
          </div>
          <div className="glass-panel" style={styles.statBox}>
            <h3 style={styles.statNum}>20+</h3>
            <p style={styles.statLabel}>Weekly Class Formats</p>
          </div>
          <div className="glass-panel" style={styles.statBox}>
            <h3 style={styles.statNum}>5+</h3>
            <p style={styles.statLabel}>Fully Equipped Studios</p>
          </div>
          <div className="glass-panel" style={styles.statBox}>
            <h3 style={styles.statNum}>98%</h3>
            <p style={styles.statLabel}>Student Satisfaction</p>
          </div>
        </div>
      </section>

      {/* Experience Showcase */}
      <section style={styles.section}>
        <div className="container" style={styles.showcaseGrid}>
          <div style={styles.showcaseContent}>
            <h2 style={styles.sectionTitle}>Elevate Your <span className="text-gradient">Artistic Soul</span></h2>
            <p style={styles.showcaseText}>
              At Aura Dance Academy, we believe that dance is more than just learning sequences of steps. It is a visual language of emotion, physical alignment, and absolute freedom.
            </p>
            <ul style={styles.featureList}>
              <li style={styles.featureItem}>
                <span style={styles.featureIcon}>✦</span>
                <div>
                  <h4 style={styles.featureTitle}>Personalized Guidance</h4>
                  <p style={styles.featureDesc}>Instructors modify moves according to your skill level.</p>
                </div>
              </li>
              <li style={styles.featureItem}>
                <span style={styles.featureIcon}>✦</span>
                <div>
                  <h4 style={styles.featureTitle}>State-of-the-Art Floors</h4>
                  <p style={styles.featureDesc}>Professional sprung wooden floors designed to protect joints.</p>
                </div>
              </li>
              <li style={styles.featureItem}>
                <span style={styles.featureIcon}>✦</span>
                <div>
                  <h4 style={styles.featureTitle}>Annual Showcases</h4>
                  <p style={styles.featureDesc}>Perform on theater stages in our grand winter gala recital.</p>
                </div>
              </li>
            </ul>
          </div>
          <div style={styles.showcaseVisual}>
            <img 
              src="https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=800&auto=format&fit=crop" 
              alt="Studio session" 
              style={styles.showcaseImg}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  page: {
    paddingBottom: '5rem',
  },
  heroSection: {
    padding: '6rem 0 4rem 0',
    position: 'relative',
    overflow: 'hidden',
  },
  heroContainer: {
    display: 'grid',
    gridTemplateColumns: '1.1fr 0.9fr',
    gap: '3rem',
    alignItems: 'center',
  },
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '1.5rem',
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
  heroTitle: {
    fontSize: '3.75rem',
    lineHeight: '1.1',
    fontWeight: '800',
    color: '#fff',
  },
  heroSub: {
    color: 'var(--text-secondary)',
    fontSize: '1.1rem',
    lineHeight: '1.6',
    maxWidth: '540px',
  },
  heroCta: {
    display: 'flex',
    gap: '1.25rem',
    marginTop: '1rem',
    flexWrap: 'wrap',
  },
  ctaBtn: {
    padding: '0.9rem 2.25rem',
    fontSize: '1rem',
  },
  heroGraphic: {
    display: 'flex',
    justifyContent: 'center',
    position: 'relative',
  },
  graphicCircle: {
    position: 'relative',
    width: '380px',
    height: '380px',
    borderRadius: '50%',
    padding: '12px',
    border: '2px solid var(--border-gold)',
    background: 'rgba(212, 175, 55, 0.02)',
  },
  heroImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '50%',
  },
  floatingTag: {
    position: 'absolute',
    bottom: '20px',
    left: '-20px',
    background: 'var(--bg-secondary)',
    border: '1.5px solid var(--border-gold)',
    borderRadius: '12px',
    padding: '0.75rem 1.25rem',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.5)',
  },
  section: {
    padding: '5rem 0',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '3.5rem',
  },
  sectionTitle: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '0.75rem',
  },
  sectionSub: {
    color: 'var(--text-secondary)',
    fontSize: '1rem',
  },
  courseGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '2rem',
  },
  courseCard: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    padding: '0 !important',
  },
  imgWrapper: {
    position: 'relative',
    height: '200px',
    width: '100%',
  },
  courseImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  coursePrice: {
    position: 'absolute',
    bottom: '12px',
    right: '12px',
    background: 'var(--bg-primary)',
    color: 'var(--accent-gold)',
    padding: '0.35rem 0.75rem',
    borderRadius: '6px',
    fontWeight: '700',
    fontSize: '0.9rem',
    border: '1px solid var(--border-gold)',
  },
  cardContent: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
    gap: '1rem',
  },
  courseTitleText: {
    fontSize: '1.25rem',
    color: '#fff',
    fontWeight: '600',
  },
  courseDesc: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    lineHeight: '1.5',
    flex: 1,
  },
  courseMeta: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    borderTop: '1px solid rgba(255, 255, 255, 0.05)',
    paddingTop: '0.75rem',
  },
  viewDetailsBtn: {
    color: 'var(--accent-gold)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '600',
    textAlign: 'center',
    padding: '0.5rem',
    border: '1px solid var(--border-gold)',
    borderRadius: '6px',
    transition: 'var(--transition-smooth)',
    marginTop: '0.5rem',
  },
  statsSection: {
    padding: '2.5rem 0',
    background: 'rgba(18, 18, 24, 0.4)',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1.5rem',
  },
  statBox: {
    padding: '2rem',
    textAlign: 'center',
  },
  statNum: {
    fontSize: '2.5rem',
    color: 'var(--accent-gold)',
    fontWeight: '800',
    marginBottom: '0.5rem',
  },
  statLabel: {
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    fontWeight: '500',
  },
  showcaseGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'center',
  },
  showcaseContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  showcaseText: {
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  },
  featureList: {
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
  },
  featureItem: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-start',
  },
  featureIcon: {
    color: 'var(--accent-gold)',
    fontSize: '1.25rem',
    lineHeight: '1',
    marginTop: '0.2rem',
  },
  featureTitle: {
    color: '#fff',
    fontSize: '1.05rem',
    fontWeight: '600',
    marginBottom: '0.25rem',
  },
  featureDesc: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
  },
  showcaseVisual: {
    width: '100%',
    height: '400px',
    borderRadius: '16px',
    overflow: 'hidden',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  showcaseImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  }
};

// Handle mobile viewport overrides
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @media (max-width: 768px) {
    nav + div section { padding: 3rem 0 !important; }
    div[style*="heroContainer"] { grid-template-columns: 1fr !important; gap: 2rem !important; }
    div[style*="heroTitle"] { font-size: 2.75rem !important; }
    div[style*="showcaseGrid"] { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
    div[style*="graphicCircle"] { width: 300px !important; height: 300px !important; }
  }
`;
document.head.appendChild(styleSheet);

export default Home;
