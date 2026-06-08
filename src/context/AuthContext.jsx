import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initialize from LocalStorage
  useEffect(() => {
    const savedToken = localStorage.getItem('dance_token');
    const savedUser = localStorage.getItem('dance_user');
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('dance_token', data.token);
      localStorage.setItem('dance_user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      return { success: true, user: data.user };
    } else {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Invalid email or password.');
    }
  };

  const signup = async (name, email, password) => {
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('dance_token', data.token);
      localStorage.setItem('dance_user', JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
      return { success: true, user: data.user };
    } else {
      const errorData = await response.json();
      throw new Error(errorData.message || 'Failed to create an account.');
    }
  };

  const logout = () => {
    localStorage.removeItem('dance_token');
    localStorage.removeItem('dance_user');
    setToken(null);
    setUser(null);
  };

  const forgotPassword = async (email) => {
    const response = await fetch('/api/auth/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email })
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, message: data.message || 'Password reset instructions sent.' };
    } else {
      const errorData = await response.json();
      throw new Error(errorData.message || 'No account found with this email.');
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, signup, logout, forgotPassword, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
