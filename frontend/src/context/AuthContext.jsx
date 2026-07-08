import React, { createContext, useState, useEffect, useContext } from 'react';
import { apiCall } from '../services/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if token exists on mount and populate user
    const token = localStorage.getItem('smartfarm_token');
    const storedUser = localStorage.getItem('smartfarm_user');
    
    if (token && storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const data = await apiCall('post', '/auth/login', { username, password });
      if (data.access_token) {
        localStorage.setItem('smartfarm_token', data.access_token);
        
        // Mock user details since FastAPI login just returns access_token
        const mockUser = {
          id: 102,
          username: username,
          name: username === 'admin' ? 'Administrator' : 'Kishore Palakkad',
          phone: '+91 94471 23456',
          state: 'Kerala',
          district: 'Palakkad',
          preferred_language: 'Malayalam'
        };
        
        localStorage.setItem('smartfarm_user', JSON.stringify(mockUser));
        setUser(mockUser);
        toast.success(`Welcome back, ${mockUser.name}!`);
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Authentication failed. Check credentials.');
      return false;
    }
  };

  const register = async (userData) => {
    try {
      const response = await apiCall('post', '/auth/register', userData);
      if (response && response.username) {
        toast.success('Registration successful! Please log in.');
        return true;
      }
      return false;
    } catch (err) {
      toast.error('Registration failed. Username or phone may be taken.');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('smartfarm_token');
    localStorage.removeItem('smartfarm_user');
    setUser(null);
    toast.success('Logged out successfully.');
  };

  const updateUserProfile = (profileData) => {
    const updatedUser = { ...user, ...profileData };
    localStorage.setItem('smartfarm_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    toast.success('Profile settings updated.');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
