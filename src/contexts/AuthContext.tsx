import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User } from '../types';
import { currentUser as mockUser } from '../mock-data';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('codemy_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const loggedInUser = { ...mockUser, email };
    setUser(loggedInUser);
    localStorage.setItem('codemy_user', JSON.stringify(loggedInUser));
  };

  const register = async (email: string, password: string, fullName: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newUser: User = {
      ...mockUser,
      id: `user-${Date.now()}`,
      email,
      fullName,
      displayName: fullName.split(' ')[0],
    };
    setUser(newUser);
    localStorage.setItem('codemy_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('codemy_user');
  };

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('codemy_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
