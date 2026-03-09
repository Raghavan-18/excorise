import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('ecoUser_dummy');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Dummy login
    const dummyUser = {
      id: 'u_dummy',
      _id: 'u_dummy',
      name: email.split('@')[0],
      email: email,
      role: email.includes('teacher') ? 'teacher' : 'student',
      school: 'Eco High School',
      xp: 150,
      ecoPoints: 150,
      level: 'Eco Beginner',
      badges: ['Eco Starter'],
      completedLessons: [],
      token: 'dummy-token'
    };
    setUser(dummyUser);
    localStorage.setItem('ecoUser_dummy', JSON.stringify(dummyUser));
    return dummyUser;
  };

  const register = async (userData) => {
    const newUser = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      _id: Math.random().toString(36).substr(2, 9),
      xp: 0,
      ecoPoints: 0,
      level: 'Eco Beginner',
      badges: [],
      completedLessons: [],
      token: 'dummy-token'
    };
    setUser(newUser);
    localStorage.setItem('ecoUser_dummy', JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ecoUser_dummy');
  };

  const updateUserStats = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('ecoUser_dummy', JSON.stringify(updatedUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUserStats }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
