import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { getApplications, updateApplicationStatus } from '../assets/api';

const AdminManageApplications = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [filter, setFilter] = useState('All');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/login');
      return;
    }
    loadApplications();
  }, [user, navigate]);

  const loadApplications = async () => {
    const data = await getApplications();
    setApplications(data);
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const success = await updateApplicationStatus(id, newStatus);
      if (success) {
        await loadApplications();
        setMessage(`Application state updated to "${newStatus}"!`);
      }
    } catch (err) {
      console.error(err);
    }
    setTimeout(() => setMessage(''), 3000);
  };

  const filteredApps = applications.filter(app => {
    if (filter === 'All') return true;
    return app.status === filter;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Approved': return { bg: 'rgba(34, 197, 94, 0.15)', text: '#4ade80', border: 'rgba(34, 197, 94, 0.3)' };
      case 'Rejected': return { bg: 'rgba(239, 68, 68, 0.15)', text: '#f87171', border: 'rgba(239, 68, 68, 0.3)' };
      default: return { bg: 'rgba(234, 179, 8, 0.15)', text: '#facc15', border: 'rgba(234, 179, 8, 0.3)' };
    }
  };

  return (
    <div className="animate-fade-in" style={styles.page}>
      <h1 style={styles.title}>Manage <span className="text-gradient">Applications</span></h1>
      <p style={styles.subtitle}>Review incoming student registrations. Approve slot requests or notify rejections.</p>

      {message && <div style={styles.successBar}>{message}</div>}

      {/* Filter Tabs */}
      <div className="glass-panel" style={styles.filterBar}>
        <div style={styles.tabs}>
          {['All', 'Pending', 'Approved', 'Rejected'].map(status => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              style={{
                ...styles.tabBtn,
                background: filter === status ? 'var(--accent-gold)' : 'rgba(255,255,255,0.03)',
                color: filter === status ? '#000' : 'var(--text-secondary)',
                borderColor: filter === status ? 'var(--accent-gold)' : 'transparent',
              }}
            >
              {status}
            </button>
          ))}
        </div>
        <div style={styles.countText}>
          Showing {filteredApps.length} of {applications.length} total requests
        </div>
      </div>

      {/* Applications Data List */}
      <div className="glass-panel" style={styles.tableCard}>
        {filteredApps.length > 0 ? (
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.thRow}>
                  <th style={styles.th}>Applicant</th>
                  <th style={styles.th}>Contact Email</th>
                  <th style={styles.th}>Requested Course</th>
                  <th style={styles.th}>Experience</th>
                  <th style={styles.th}>Notes</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th} style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredApps.map((app) => {
                  const colors = getStatusStyle(app.status);
                  return (
                    <tr key={app.id} style={styles.tr}>
                      <td style={styles.td}>
                        <div style={styles.userName}>{app.userName}</div>
                        <div style={styles.userDate}>Applied {app.date}</div>
                      </td>
                      <td style={styles.td}>{app.userEmail}</td>
                      <td style={styles.td} style={{ color: '#fff', fontWeight: '500' }}>
                        {app.courseTitle}
                      </td>
                      <td style={styles.td}>{app.experience}</td>
                      <td style={styles.td}>
                        <div style={styles.notesBlock} title={app.notes}>
                          {app.notes || '—'}
                        </div>
                      </td>
                      <td style={styles.td}>
                        <span style={{
                          ...styles.statusBadge,
                          backgroundColor: colors.bg,
                          color: colors.text,
                          borderColor: colors.border
                        }}>
                          {app.status}
                        </span>
                      </td>
                      <td style={styles.td} style={{ textAlign: 'right' }}>
                        {app.status === 'Pending' ? (
                          <div style={styles.actionRow}>
                            <button
                              onClick={() => handleStatusChange(app.id, 'Approved')}
                              className="btn-success"
                              style={styles.approveBtn}
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleStatusChange(app.id, 'Rejected')}
                              className="btn-danger"
                              style={styles.rejectBtn}
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleStatusChange(app.id, 'Pending')}
                            style={styles.resetBtn}
                          >
                            Revert to Pending
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={styles.emptyState}>
            <span style={{ fontSize: '2.5rem' }}>📭</span>
            <p>No enrollment applications found matching "{filter}".</p>
          </div>
        )}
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
  filterBar: {
    padding: '1.25rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
    marginBottom: '2rem',
  },
  tabs: {
    display: 'flex',
    gap: '0.5rem',
  },
  tabBtn: {
    border: '1px solid transparent',
    padding: '0.5rem 1.25rem',
    borderRadius: '20px',
    fontSize: '0.875rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  countText: {
    fontSize: '0.875rem',
    color: 'var(--text-muted)',
    fontWeight: '500',
  },
  tableCard: {
    padding: '2rem',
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
  userName: {
    color: '#fff',
    fontWeight: '600',
  },
  userDate: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    marginTop: '0.2rem',
  },
  notesBlock: {
    maxWidth: '180px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
    fontSize: '0.85rem',
  },
  statusBadge: {
    fontSize: '0.75rem',
    fontWeight: '700',
    padding: '0.25rem 0.6rem',
    borderRadius: '4px',
    border: '1px solid',
  },
  actionRow: {
    display: 'flex',
    gap: '0.5rem',
    justifyContent: 'flex-end',
  },
  approveBtn: {
    padding: '0.35rem 0.75rem',
    fontSize: '0.8rem',
  },
  rejectBtn: {
    padding: '0.35rem 0.75rem',
    fontSize: '0.8rem',
  },
  resetBtn: {
    background: 'none',
    border: '1px dashed rgba(255, 255, 255, 0.15)',
    color: 'var(--text-muted)',
    padding: '0.35rem 0.75rem',
    borderRadius: '6px',
    fontSize: '0.8rem',
    cursor: 'pointer',
    transition: 'var(--transition-smooth)',
  },
  emptyState: {
    textAlign: 'center',
    padding: '3rem 0',
    color: 'var(--text-secondary)',
  }
};

// Add raw CSS to support media queries
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  tr[style*="tr"]:hover {
    background: rgba(255, 255, 255, 0.015);
  }
  button[style*="resetBtn"]:hover {
    border-color: var(--accent-gold);
    color: var(--accent-gold);
  }
`;
document.head.appendChild(styleSheet);

export default AdminManageApplications;
