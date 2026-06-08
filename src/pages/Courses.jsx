import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getCourses } from '../assets/api';
import { AuthContext } from '../context/AuthContext';

const Courses = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchCourses = async () => {
      const data = await getCourses();
      setCourses(data);
    };
    fetchCourses();
  }, []);

  // Filter logic
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedCategory === 'All') return matchesSearch;
    return matchesSearch && course.title.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const categories = ['All', 'Ballet', 'Salsa', 'Contemporary', 'Hip-Hop'];

  const handleApplyClick = (courseId) => {
    if (!user) {
      navigate('/login', { state: { from: '/apply', courseId } });
    } else if (user.role === 'admin') {
      navigate('/admin/courses');
    } else {
      navigate('/apply', { state: { courseId } });
    }
  };

  return (
    <div className="container animate-fade-in" style={styles.page}>
      <div className="hero-glow"></div>
      
      {/* Page Header */}
      <div style={styles.header}>
        <span style={styles.subtitle}>Aura Programs</span>
        <h1 style={styles.title}>Our Dance <span className="text-gradient">Classes</span></h1>
        <p style={styles.desc}>
          Explore a curated selection of schedules designed for every artistic aspiration. Find your discipline and book your slot.
        </p>
      </div>

      {/* Filters & Search */}
      <div className="glass-panel" style={styles.filterBar}>
        <div style={styles.searchWrapper}>
          <span style={styles.searchIcon}>🔍</span>
          <input 
            type="text" 
            placeholder="Search classes, styles or instructors..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>
        
        <div style={styles.categories}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                ...styles.catBtn,
                background: selectedCategory === cat ? 'var(--accent-gold)' : 'rgba(255, 255, 255, 0.04)',
                color: selectedCategory === cat ? '#000' : 'var(--text-secondary)',
                borderColor: selectedCategory === cat ? 'var(--accent-gold)' : 'transparent',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Course Cards Grid */}
      {filteredCourses.length > 0 ? (
        <div style={styles.grid}>
          {filteredCourses.map(course => (
            <div key={course.id} className="glass-card" style={styles.card}>
              <div style={styles.imgWrapper}>
                <img src={course.image} alt={course.title} style={styles.img} />
                <div style={styles.priceBadge}>${course.fee} <span style={{ fontSize: '0.75rem', fontWeight: 'normal' }}>/ mo</span></div>
              </div>
              
              <div style={styles.cardBody}>
                <h3 style={styles.cardTitle}>{course.title}</h3>
                <p style={styles.cardDesc}>{course.description}</p>
                
                <div style={styles.meta}>
                  <div style={styles.metaRow}>
                    <span style={styles.metaIcon}>👤</span>
                    <div>
                      <div style={styles.metaLabel}>INSTRUCTOR</div>
                      <div style={styles.metaValue}>{course.instructor}</div>
                    </div>
                  </div>
                  <div style={styles.metaRow}>
                    <span style={styles.metaIcon}>🕒</span>
                    <div>
                      <div style={styles.metaLabel}>SCHEDULE</div>
                      <div style={styles.metaValue}>{course.schedule}</div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleApplyClick(course.id)}
                  className="btn-primary"
                  style={styles.applyBtn}
                >
                  {user && user.role === 'admin' ? 'Manage Course' : user ? 'Apply to Class' : 'Login to Apply'}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel" style={styles.emptyState}>
          <span style={{ fontSize: '3rem' }}>💃</span>
          <h3>No classes found</h3>
          <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your search criteria or selecting a different category.</p>
        </div>
      )}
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
    marginBottom: '3rem',
  },
  subtitle: {
    color: 'var(--accent-gold)',
    fontWeight: '600',
    fontSize: '0.9rem',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: '2.75rem',
    fontWeight: '800',
    marginTop: '0.5rem',
    marginBottom: '1rem',
  },
  desc: {
    color: 'var(--text-secondary)',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6',
  },
  filterBar: {
    padding: '1.25rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.5rem',
    marginBottom: '3rem',
  },
  searchWrapper: {
    position: 'relative',
    flex: '1',
    minWidth: '280px',
  },
  searchIcon: {
    position: 'absolute',
    left: '12px',
    top: '50%',
    transform: 'translateY(-50%)',
    fontSize: '1rem',
  },
  searchInput: {
    width: '100%',
    padding: '0.75rem 1rem 0.75rem 2.5rem',
    background: 'rgba(10, 10, 15, 0.5)',
    border: '1px solid var(--border-light)',
    borderRadius: '8px',
    color: '#fff',
    outline: 'none',
    transition: 'var(--transition-smooth)',
  },
  categories: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  catBtn: {
    border: '1px solid transparent',
    padding: '0.5rem 1.25rem',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2.5rem',
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    padding: '0 !important',
  },
  imgWrapper: {
    position: 'relative',
    height: '240px',
    width: '100%',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  priceBadge: {
    position: 'absolute',
    top: '16px',
    right: '16px',
    background: 'var(--bg-secondary)',
    color: 'var(--accent-gold)',
    padding: '0.4rem 0.9rem',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '1rem',
    border: '1.5px solid var(--border-gold)',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.4)',
  },
  cardBody: {
    padding: '1.75rem',
    display: 'flex',
    flexDirection: 'column',
    flex: '1',
    gap: '1.25rem',
  },
  cardTitle: {
    fontSize: '1.35rem',
    color: '#fff',
    fontWeight: '700',
  },
  cardDesc: {
    color: 'var(--text-secondary)',
    fontSize: '0.925rem',
    lineHeight: '1.6',
    minHeight: '80px',
  },
  meta: {
    background: 'rgba(255, 255, 255, 0.02)',
    borderRadius: '8px',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    border: '1px solid rgba(255, 255, 255, 0.04)',
  },
  metaRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  metaIcon: {
    fontSize: '1.1rem',
  },
  metaLabel: {
    fontSize: '0.7rem',
    color: 'var(--text-muted)',
    fontWeight: '700',
    letterSpacing: '0.05em',
  },
  metaValue: {
    fontSize: '0.875rem',
    color: 'var(--text-primary)',
    fontWeight: '500',
  },
  applyBtn: {
    width: '100%',
    justifyContent: 'center',
    padding: '0.85rem',
    fontSize: '0.95rem',
  },
  emptyState: {
    padding: '4rem',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
  }
};

export default Courses;
