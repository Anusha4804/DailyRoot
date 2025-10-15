import { useState, useEffect } from 'react';

const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const currentUser = localStorage.getItem('currentUser');
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
    setLoading(false);

    // Create demo user if no users exist
    const users = JSON.parse(localStorage.getItem('habitTrackerUsers') || '[]');
    if (users.length === 0) {
      const demoUser = {
        id: 'demo-user',
        name: 'Demo User',
        email: 'demo@habittracker.com',
        password: 'demo123',
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('habitTrackerUsers', JSON.stringify([demoUser]));
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('currentUser', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const isAuthenticated = !!user;

  return {
    user,
    loading,
    isAuthenticated,
    login,
    logout
  };
};

export default useAuth;