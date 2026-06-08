import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Courses from './pages/Courses';
import FAQ from './pages/FAQ';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsAndConditions from './pages/TermsAndConditions';

// Auth Pages
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';

// User / Student Pages
import CourseApplication from './pages/CourseApplication';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminManageCourses from './pages/AdminManageCourses';
import AdminManageApplications from './pages/AdminManageApplications';

// Protected Route wrappers
const RequireAuth = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) return <div style={styles.loadingScreen}>Loading Aura Portal...</div>;
  if (!user) return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  if (allowedRoles && !allowedRoles.includes(user.role)) return <Navigate to="/" replace />;

  return children;
};

// Sidebar Layout for Admins to make the dashboard feel like a high-end application
const AdminLayout = ({ children }) => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="admin-layout">
      <div className="admin-sidebar">
        <div style={styles.sidebarLogo}>
          <span style={styles.logoText}>AURA <span style={styles.logoSubtext}>ADMIN</span></span>
        </div>
        
        <div style={styles.sidebarNav}>
          <Link to="/admin" style={styles.sidebarLink}>📊 Overview</Link>
          <Link to="/admin/courses" style={styles.sidebarLink}>🩰 Manage Courses</Link>
          <Link to="/admin/applications" style={styles.sidebarLink}>📝 Manage Applications</Link>
          <div style={styles.sidebarDivider}></div>
          <Link to="/" style={styles.sidebarLink}>👁️ Public Home</Link>
          <Link to="/about" style={styles.sidebarLink}>ℹ️ Public About</Link>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <div style={styles.adminInfo}>
            <p style={{ margin: 0, fontWeight: '600' }}>{user?.name}</p>
            <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.email}</p>
          </div>
          <button onClick={logout} style={styles.sidebarLogout}>
            Sign Out
          </button>
        </div>
      </div>
      <div className="admin-content">
        {children}
      </div>
    </div>
  );
};

const StandardLayout = ({ children }) => {
  return (
    <div style={styles.appWrapper}>
      <Navbar />
      <main style={styles.mainContent}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

const AppContent = () => {
  const { user } = useContext(AuthContext);

  return (
    <Routes>
      {/* Admin Protected Routes */}
      <Route path="/admin" element={
        <RequireAuth allowedRoles={['admin']}>
          <AdminLayout>
            <AdminDashboard />
          </AdminLayout>
        </RequireAuth>
      } />
      <Route path="/admin/courses" element={
        <RequireAuth allowedRoles={['admin']}>
          <AdminLayout>
            <AdminManageCourses />
          </AdminLayout>
        </RequireAuth>
      } />
      <Route path="/admin/applications" element={
        <RequireAuth allowedRoles={['admin']}>
          <AdminLayout>
            <AdminManageApplications />
          </AdminLayout>
        </RequireAuth>
      } />

      {/* Public & User Standard Routes */}
      <Route path="/" element={<StandardLayout><Home /></StandardLayout>} />
      <Route path="/courses" element={<StandardLayout><Courses /></StandardLayout>} />
      <Route path="/about" element={<StandardLayout><About /></StandardLayout>} />
      <Route path="/faq" element={<StandardLayout><FAQ /></StandardLayout>} />
      <Route path="/contact" element={<StandardLayout><Contact /></StandardLayout>} />
      <Route path="/privacy" element={<StandardLayout><PrivacyPolicy /></StandardLayout>} />
      <Route path="/terms" element={<StandardLayout><TermsAndConditions /></StandardLayout>} />
      
      {/* Auth Routes */}
      <Route path="/login" element={<StandardLayout><Login /></StandardLayout>} />
      <Route path="/signup" element={<StandardLayout><SignUp /></StandardLayout>} />
      <Route path="/forgot-password" element={<StandardLayout><ForgotPassword /></StandardLayout>} />

      {/* User Application Route */}
      <Route path="/apply" element={
        <RequireAuth allowedRoles={['user']}>
          <StandardLayout>
            <CourseApplication />
          </StandardLayout>
        </RequireAuth>
      } />

      {/* Catch All Redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
};

const styles = {
  appWrapper: {
    display: 'flex',
    flexDirection: 'column',
    minHeight: '100vh',
  },
  mainContent: {
    flex: 1,
  },
  loadingScreen: {
    height: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'var(--bg-primary)',
    color: 'var(--accent-gold)',
    fontFamily: 'var(--font-heading)',
    fontSize: '1.5rem',
    fontWeight: '600',
  },
  sidebarLogo: {
    marginBottom: '1rem',
    padding: '0 0.5rem',
  },
  logoText: {
    fontFamily: 'var(--font-heading)',
    fontSize: '1.2rem',
    fontWeight: '800',
    color: '#fff',
    letterSpacing: '0.08em',
  },
  logoSubtext: {
    color: 'var(--accent-gold)',
    fontWeight: '300',
  },
  sidebarNav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  sidebarLink: {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    padding: '0.65rem 0.75rem',
    borderRadius: '6px',
    transition: 'var(--transition-smooth)',
  },
  sidebarDivider: {
    height: '1px',
    background: 'rgba(255, 255, 255, 0.05)',
    margin: '0.5rem 0',
  },
  adminInfo: {
    background: 'rgba(255, 255, 255, 0.02)',
    padding: '0.75rem',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.04)',
    marginBottom: '1rem',
    fontSize: '0.85rem',
  },
  sidebarLogout: {
    width: '100%',
    background: 'rgba(239, 68, 68, 0.1)',
    color: '#ef4444',
    border: '1px solid rgba(239, 68, 68, 0.2)',
    padding: '0.65rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'var(--transition-smooth)',
  }
};

// Add active highlights for sidebar
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  .admin-sidebar a:hover {
    background: rgba(255, 255, 255, 0.03);
    color: #fff;
  }
  .admin-sidebar button:hover {
    background: #ef4444 !important;
    color: #fff !important;
  }
`;
document.head.appendChild(styleSheet);

export default App;
