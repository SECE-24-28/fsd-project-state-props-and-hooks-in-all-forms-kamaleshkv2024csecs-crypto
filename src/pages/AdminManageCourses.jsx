import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getCourses, saveCourse, deleteCourse } from '../assets/api';

const AdminManageCourses = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [instructor, setInstructor] = useState('');
  const [schedule, setSchedule] = useState('');
  const [fee, setFee] = useState('');
  const [image, setImage] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    loadCourses();
  }, [user, navigate]);

  const loadCourses = async () => {
    const data = await getCourses();
    setCourses(data);
  };

  const handleEditClick = (course) => {
    setEditingCourse(course);
    setTitle(course.title);
    setDescription(course.description);
    setInstructor(course.instructor);
    setSchedule(course.schedule);
    setFee(course.fee);
    setImage(course.image);
    
    // Smooth scroll to form on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingCourse(null);
    clearForm();
  };

  const clearForm = () => {
    setTitle('');
    setDescription('');
    setInstructor('');
    setSchedule('');
    setFee('');
    setImage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const courseData = {
      title,
      description,
      instructor,
      schedule,
      fee,
      image: image || 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600&auto=format&fit=crop'
    };

    if (editingCourse) {
      courseData.id = editingCourse.id;
    }

    try {
      await saveCourse(courseData);
      setMessage(editingCourse ? 'Course updated successfully!' : 'New course added successfully!');
      clearForm();
      setEditingCourse(null);
      await loadCourses();
    } catch (err) {
      console.error(err);
    }

    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm('Are you sure you want to delete this course program?')) {
      try {
        await deleteCourse(id);
        await loadCourses();
        setMessage('Course program deleted.');
      } catch (err) {
        console.error(err);
      }
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="animate-fade-in" style={styles.page}>
      <h1 style={styles.title}>Manage <span className="text-gradient">Courses</span></h1>
      <p style={styles.subtitle}>Create new dance programs or update active schedules and credentials.</p>

      {message && <div style={styles.successBar}>{message}</div>}

      <div style={styles.layoutGrid}>
        {/* Form Panel */}
        <div className="glass-panel" style={styles.formCard}>
          <h3 style={styles.panelTitle}>
            {editingCourse ? 'Edit Program Details' : 'Add New Dance Program'}
          </h3>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div className="form-group">
              <label className="form-label">Course Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Ballet Advanced Technique"
                className="form-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Instructor Name</label>
              <input
                type="text"
                value={instructor}
                onChange={(e) => setInstructor(e.target.value)}
                placeholder="e.g. Elena Rostova"
                className="form-input"
                required
              />
            </div>

            <div style={styles.formRow}>
              <div className="form-group" style={{ flex: 1 }}>
                <label className="form-label">Monthly Fee ($)</label>
                <input
                  type="number"
                  value={fee}
                  onChange={(e) => setFee(e.target.value)}
                  placeholder="e.g. 150"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group" style={{ flex: 1.5 }}>
                <label className="form-label">Weekly Schedule</label>
                <input
                  type="text"
                  value={schedule}
                  onChange={(e) => setSchedule(e.target.value)}
                  placeholder="e.g. Mon & Wed (6:00 - 7:30 PM)"
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Course Image URL</label>
              <input
                type="url"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://images.unsplash.com/... (optional)"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Program Syllabus & Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Outline core training methodologies, requirements, and target goals..."
                className="form-input"
                rows="4"
                style={{ resize: 'none' }}
                required
              ></textarea>
            </div>

            <div style={styles.buttonGroup}>
              <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                {editingCourse ? 'Save Updates' : 'Publish Course'}
              </button>
              {editingCourse && (
                <button type="button" onClick={handleCancelEdit} className="btn-secondary">
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Courses Table / List */}
        <div className="glass-panel" style={styles.listCard}>
          <h3 style={styles.panelTitle}>Active Programs Listing</h3>

          {courses.length > 0 ? (
            <div style={styles.tableWrapper}>
              <table style={styles.table}>
                <thead>
                  <tr style={styles.thRow}>
                    <th style={styles.th}>Course Title</th>
                    <th style={styles.th}>Instructor</th>
                    <th style={styles.th}>Schedule</th>
                    <th style={styles.th}>Fee</th>
                    <th style={styles.th} style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course) => (
                    <tr key={course.id} style={styles.tr}>
                      <td style={styles.td}>
                        <div style={styles.courseNameGroup}>
                          <img src={course.image} alt="" style={styles.courseThumb} />
                          <span style={styles.boldTitle}>{course.title}</span>
                        </div>
                      </td>
                      <td style={styles.td}>{course.instructor}</td>
                      <td style={styles.td} style={{ fontSize: '0.85rem' }}>{course.schedule}</td>
                      <td style={styles.td} style={{ fontWeight: 'bold', color: 'var(--accent-gold)' }}>
                        ${course.fee}
                      </td>
                      <td style={styles.td} style={{ textAlign: 'right' }}>
                        <div style={styles.actions}>
                          <button
                            onClick={() => handleEditClick(course)}
                            style={styles.editBtn}
                          >
                            ✎
                          </button>
                          <button
                            onClick={() => handleDeleteClick(course.id)}
                            style={styles.deleteBtn}
                          >
                            🗑
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div style={styles.emptyState}>
              <span style={{ fontSize: '2.5rem' }}>📭</span>
              <p>No active dance courses listed. Add one using the registration form.</p>
            </div>
          )}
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
  layoutGrid: {
    display: 'grid',
    gridTemplateColumns: '0.9fr 1.1fr',
    gap: '2.5rem',
    alignItems: 'start',
  },
  formCard: {
    padding: '2rem',
  },
  listCard: {
    padding: '2rem',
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
  formRow: {
    display: 'flex',
    gap: '1rem',
  },
  buttonGroup: {
    display: 'flex',
    gap: '0.75rem',
    marginTop: '1rem',
  },
  successBar: {
    background: 'rgba(34, 197, 94, 0.15)',
    border: '1px solid #22c55e',
    color: '#4ade80',
    padding: '0.75rem 1rem',
    borderRadius: '8px',
    fontSize: '0.9rem',
    marginBottom: '1.5rem',
    fontWeight: '500',
  },
  tableWrapper: {
    overflowX: 'auto',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
  },
  thRow: {
    borderBottom: '1.5px solid rgba(255, 255, 255, 0.06)',
  },
  th: {
    padding: '0.75rem 0.5rem',
    color: 'var(--text-muted)',
    fontSize: '0.8rem',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  tr: {
    borderBottom: '1px solid rgba(255, 255, 255, 0.04)',
    transition: 'var(--transition-smooth)',
  },
  td: {
    padding: '1rem 0.5rem',
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    verticalAlign: 'middle',
  },
  courseNameGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  courseThumb: {
    width: '40px',
    height: '40px',
    borderRadius: '6px',
    objectFit: 'cover',
    border: '1px solid rgba(255, 255, 255, 0.08)',
  },
  boldTitle: {
    color: '#fff',
    fontWeight: '600',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
    justifyContent: 'flex-end',
  },
  editBtn: {
    background: 'rgba(212, 175, 55, 0.15)',
    color: 'var(--accent-gold)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    width: '32px',
    height: '32px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition-smooth)',
  },
  deleteBtn: {
    background: 'rgba(239, 68, 68, 0.15)',
    color: '#ef4444',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    width: '32px',
    height: '32px',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'var(--transition-smooth)',
  },
  emptyState: {
    textAlign: 'center',
    padding: '3rem 0',
    color: 'var(--text-secondary)',
  }
};

// Add CSS selectors dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  tr[style*="tr"]:hover {
    background: rgba(255, 255, 255, 0.015);
  }
  button[style*="editBtn"]:hover { background: var(--accent-gold) !important; color: #000 !important; }
  button[style*="deleteBtn"]:hover { background: #ef4444 !important; color: #fff !important; }
  @media (max-width: 900px) {
    div[style*="layoutGrid"] { grid-template-columns: 1fr !important; gap: 2rem !important; }
  }
`;
document.head.appendChild(styleSheet);

export default AdminManageCourses;
