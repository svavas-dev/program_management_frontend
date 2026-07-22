import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type UserRole = 'coordinator' | 'moderator' | 'dean' | null;

interface AuthContextType {
  role: UserRole;
  login: (role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>(null);

  useEffect(() => {
    // Check local storage for an existing session on mount
    const savedRole = localStorage.getItem('userRole');
    if (savedRole === 'coordinator' || savedRole === 'moderator' || savedRole === 'dean') {
      setRole(savedRole as UserRole);
    }
  }, []);

  const login = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole) {
      localStorage.setItem('userRole', newRole);
    }
  };

  const logout = () => {
    setRole(null);
    localStorage.removeItem('userRole');
  };

  return (
    <AuthContext.Provider value={{ role, login, logout, isAuthenticated: !!role }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
