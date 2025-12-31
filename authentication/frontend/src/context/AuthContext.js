import React, { createContext, useState, useContext, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // TODO: Check if user is logged in (check localStorage/token)
    // TODO: Fetch current user if token exists
    setLoading(false);
  }, []);

  const register = async (userData) => {
    try {
      setError(null);
      // TODO: Call register API
      // TODO: Save token to localStorage
      // TODO: Set user state
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      throw err;
    }
  };

  const login = async (credentials) => {
    try {
      setError(null);
      // TODO: Call login API
      // TODO: Save token to localStorage
      // TODO: Set user state
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      throw err;
    }
  };

  const logout = async () => {
    try {
      // TODO: Call logout API (optional)
      // TODO: Remove token from localStorage
      // TODO: Clear user state
    } catch (err) {
      setError(err.response?.data?.message || 'Logout failed');
    }
  };

  const getCurrentUser = async () => {
    try {
      // TODO: Call get current user API
      // TODO: Set user state
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch user');
    }
  };

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    getCurrentUser
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

