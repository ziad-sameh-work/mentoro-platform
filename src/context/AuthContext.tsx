'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, mockUsers } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  isLoggedIn: boolean;
}

interface RegisterData {
  name: string;
  email: string;
  phone: string;
  password: string;
  grade: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock credentials for testing
export const mockCredentials = [
  { email: 'ahmed@example.com', password: '123456', userId: 1 },
  { email: 'sara@example.com', password: '123456', userId: 2 },
  { email: 'teacher@example.com', password: '123456', userId: 3 },
  { email: 'admin@example.com', password: '123456', userId: 4 },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUserId = localStorage.getItem('userId');
    if (savedUserId) {
      const foundUser = mockUsers.find(u => u.id === parseInt(savedUserId));
      if (foundUser) {
        setUser(foundUser);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; message: string }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const credential = mockCredentials.find(c => c.email === email && c.password === password);
    
    if (credential) {
      const foundUser = mockUsers.find(u => u.id === credential.userId);
      if (foundUser) {
        setUser(foundUser);
        localStorage.setItem('userId', foundUser.id.toString());
        return { success: true, message: 'تم تسجيل الدخول بنجاح' };
      }
    }
    
    return { success: false, message: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; message: string }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check if email already exists
    const existingUser = mockUsers.find(u => u.email === data.email);
    if (existingUser) {
      return { success: false, message: 'البريد الإلكتروني مستخدم بالفعل' };
    }

    // Create new user (in real app, this would be saved to database)
    const newUser: User = {
      id: mockUsers.length + 1,
      name: data.name,
      email: data.email,
      phone: data.phone,
      grade: `${data.grade} ثانوي`,
      avatar: null,
      enrolledCourses: [],
      completedLessons: [],
      points: 0,
      role: 'student',
    };

    // Add to mock users (won't persist on refresh, but works for demo)
    mockUsers.push(newUser);
    mockCredentials.push({ email: data.email, password: data.password, userId: newUser.id });

    // Auto login after registration
    setUser(newUser);
    localStorage.setItem('userId', newUser.id.toString());

    return { success: true, message: 'تم إنشاء الحساب بنجاح' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('userId');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      login,
      register,
      logout,
      isLoggedIn: !!user,
    }}>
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
