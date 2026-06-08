// API client module to handle direct communication with MongoDB Express backend.

const getAuthHeaders = () => {
  const token = localStorage.getItem('dance_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

// --- COURSES API ---

export const getCourses = async () => {
  const res = await fetch('/api/courses');
  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to retrieve courses catalog from DB.');
  }
  const data = await res.json();
  // Map MongoDB _id to id for React component key compatibility
  return data.map(c => ({ ...c, id: c._id }));
};

export const saveCourse = async (course) => {
  const method = course.id ? 'PUT' : 'POST';
  const url = course.id ? `/api/courses/${course.id}` : '/api/courses';

  const res = await fetch(url, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    },
    body: JSON.stringify(course)
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to save course program to DB.');
  }
  const data = await res.json();
  return { ...data, id: data._id };
};

export const deleteCourse = async (id) => {
  const res = await fetch(`/api/courses/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to delete course program from DB.');
  }
  return true;
};

// --- APPLICATIONS API ---

export const getApplications = async () => {
  const res = await fetch('/api/applications', {
    headers: getAuthHeaders()
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to retrieve applications catalog from DB.');
  }
  const data = await res.json();
  return data.map(app => ({ ...app, id: app._id }));
};

export const saveApplication = async (app) => {
  const res = await fetch('/api/applications', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    },
    body: JSON.stringify({
      courseId: app.courseId,
      experience: app.experience,
      notes: app.notes
    })
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to submit enrollment application to DB.');
  }
  const data = await res.json();
  return { ...data, id: data._id };
};

export const updateApplicationStatus = async (id, status) => {
  const res = await fetch(`/api/applications/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    },
    body: JSON.stringify({ status })
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.message || 'Failed to update application status in DB.');
  }
  return true;
};
