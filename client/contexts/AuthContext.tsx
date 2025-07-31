import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: number;
  name: string;
  employeeId: string;
  role: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  isLoading: boolean;
  login: (employeeId: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  isDevelopmentMode: boolean;
}

import {
  isDevelopmentMode,
  MOCK_USER_DATA,
  DEV_CREDENTIALS,
  logDevMode,
  mockApiCall
} from '@/utils/dev-utils';

// Convert mock data to array format
const MOCK_USERS = Object.values(MOCK_USER_DATA);

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const devMode = isDevelopmentMode();

  // In development mode, immediately set authenticated state
  const [isAuthenticated, setIsAuthenticated] = useState(devMode);
  const [user, setUser] = useState<User | null>(devMode ? MOCK_USERS[0] : null);
  const [isLoading, setIsLoading] = useState(!devMode);
  const [initializationComplete, setInitializationComplete] = useState(devMode); // في وضع التطوير، إكمال فوري

  const checkAuth = async () => {
    console.log('🔍 checkAuth called, devMode:', devMode);

    // منع استدعاءات متعددة غير ضرورية
    if (isLoading) {
      console.log('⚠️ checkAuth already in progress, skipping');
      return;
    }

    if (devMode) {
      // In development mode, immediately authenticate without any API calls
      console.log('🚀 Development mode: Immediate authentication');
      const mockUser = MOCK_USERS[0]; // Admin user
      setUser(mockUser);
      setIsAuthenticated(true);
      setIsLoading(false);
      localStorage.setItem('dev_mock_user', JSON.stringify(mockUser));
      console.log('✅ Auto-authenticated:', mockUser.name);
      return;
    }

    try {

      // Production API calls
      const response = await fetch('/api/auth/status', {
        credentials: 'include',
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      console.log('Auth status response:', response.status);

      if (response.ok) {
        const data = await response.json();
        if (data.isAuthenticated) {
          setIsAuthenticated(true);
          // Get user details
          try {
            const userResponse = await fetch('/api/auth/me', {
              credentials: 'include',
              method: 'GET',
              headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
              }
            });

            if (userResponse.ok) {
              const userData = await userResponse.json();
              setUser(userData);
              console.log('User authenticated:', userData.name);
            }
          } catch (error) {
            console.error('Error fetching user data:', error);
          }
        } else {
          setIsAuthenticated(false);
          setUser(null);
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (error) {
      console.error('Error checking auth:', error);

      // If we get here and API is failing, force development mode
      const hostname = window.location.hostname;
      if (hostname.includes('fly.dev') || hostname.includes('builder.io')) {
        console.log('🚨 API failing on development domain - forcing mock mode');
        const mockUser = MOCK_USERS[0]; // Default admin user
        setUser(mockUser);
        setIsAuthenticated(true);
        localStorage.setItem('dev_mock_user', JSON.stringify(mockUser));
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (employeeId: string, password: string): Promise<boolean> => {
    try {
      console.log('Attempting login for:', employeeId, 'Development mode:', devMode);

      if (devMode) {
        // Mock login for development - accept any credentials
        console.log('🚀 Development mode: Mock login (any credentials accepted)');

        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Find user by employeeId or default to admin
        let mockUser = MOCK_USERS.find(u => u.employeeId === employeeId);
        if (!mockUser) {
          // Default to admin user if ID not found
          mockUser = MOCK_USERS[0]; // Admin user
        }

        console.log('🎭 Mock login successful for:', mockUser.name);
        setUser(mockUser);
        setIsAuthenticated(true);

        // Save to localStorage for persistence
        localStorage.setItem('dev_mock_user', JSON.stringify(mockUser));

        return true;
      }

      // Production API calls
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ employeeId, password }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log('Login successful:', data.message);

        setUser(data.user);
        setIsAuthenticated(true);

        // Wait a moment for session to be fully saved
        await new Promise(resolve => setTimeout(resolve, 500));

        return true;
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error('Login failed:', errorData.error || 'Unknown error');
        throw new Error(errorData.error || 'فشل تسجيل الدخول');
      }
    } catch (error) {
      console.error('Login error:', error);
      setIsAuthenticated(false);
      setUser(null);
      throw error;
    }
  };

  const logout = async () => {
    try {
      if (devMode) {
        // Mock logout for development
        console.log('🚀 Development mode: Mock logout');
        localStorage.removeItem('dev_mock_user');
      } else {
        // Production API call
        await fetch('/api/auth/logout', {
          method: 'POST',
          credentials: 'include'
        });
      }
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setIsAuthenticated(false);
      setUser(null);
    }
  };

  useEffect(() => {
    // في وضع التطوير، عدم تشغيل أي شيء
    if (devMode) {
      console.log('🎭 Development mode: Auth already initialized, no need for effects');
      return;
    }

    // في الإنتاج، تشغيل checkAuth مرة واحدة فقط
    if (!initializationComplete && !isAuthenticated) {
      console.log('🔐 Production mode: Calling checkAuth once');
      checkAuth().finally(() => {
        setInitializationComplete(true);
      });
    }
  }, []); // إبقاء التبعيات فارغة لتشغيل مرة واحدة فقط

  const value: AuthContextType = {
    isAuthenticated,
    user,
    isLoading,
    login,
    logout,
    checkAuth,
    isDevelopmentMode: devMode
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
