import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { authSystem, User, AuthSession, ActivityLog } from '../utils/auth-system';

interface AuthContextType {
  user: User | null;
  session: AuthSession | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<{
    success: boolean;
    message: string;
  }>;
  logout: () => Promise<void>;
  logActivity: (action: string, details: string, metadata?: Record<string, any>) => Promise<void>;
  getActivityLogs: (limit?: number) => ActivityLog[];
}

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
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // الحصول على معلومات IP والمتصفح
  const getClientInfo = () => {
    const userAgent = navigator.userAgent || 'unknown';
    // في الإنتاج، يمكن الحصول على IP الحقيقي من الخادم
    const ip = 'client-ip';
    return { userAgent, ip };
  };

  // استعادة الجلسة من localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        await authSystem.initialize();
        
        const sessionToken = localStorage.getItem('authToken');
        if (sessionToken) {
          const result = await authSystem.validateSession(sessionToken);
          if (result.valid && result.user && result.session) {
            setUser(result.user);
            setSession(result.session);
          } else {
            localStorage.removeItem('authToken');
          }
        }
      } catch (error) {
        console.error('خطأ في تهيئة المصادقة:', error);
        localStorage.removeItem('authToken');
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // التحقق الدوري من صحة الجلسة
  useEffect(() => {
    if (!session) return;

    const interval = setInterval(async () => {
      const sessionToken = localStorage.getItem('authToken');
      if (sessionToken) {
        const result = await authSystem.validateSession(sessionToken);
        if (!result.valid) {
          await logout();
        }
      }
    }, 5 * 60 * 1000); // كل 5 دقائق

    return () => clearInterval(interval);
  }, [session]);

  const login = async (username: string, password: string) => {
    setIsLoading(true);
    try {
      const { userAgent, ip } = getClientInfo();
      const result = await authSystem.login(username, password, ip, userAgent);
      
      if (result.success && result.user && result.session) {
        setUser(result.user);
        setSession(result.session);
        localStorage.setItem('authToken', result.session.token);
      }
      
      return {
        success: result.success,
        message: result.message
      };
    } catch (error) {
      console.error('خطأ في تسجيل الدخول:', error);
      return {
        success: false,
        message: 'حدث خطأ في النظام. يرجى المحاولة مرة أخرى'
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      const sessionToken = localStorage.getItem('authToken');
      if (sessionToken) {
        const { userAgent, ip } = getClientInfo();
        await authSystem.logout(sessionToken, ip, userAgent);
      }
    } catch (error) {
      console.error('خطأ في تسجيل الخروج:', error);
    } finally {
      localStorage.removeItem('authToken');
      setUser(null);
      setSession(null);
    }
  };

  const logActivity = async (action: string, details: string, metadata?: Record<string, any>) => {
    if (!user || !session) return;
    
    try {
      const { userAgent, ip } = getClientInfo();
      await authSystem.logActivity(
        user.id,
        action,
        details,
        ip,
        userAgent,
        session.id,
        metadata
      );
    } catch (error) {
      console.error('خطأ في تسجيل النشاط:', error);
    }
  };

  const getActivityLogs = (limit: number = 100): ActivityLog[] => {
    if (!user) return [];
    return authSystem.getActivityLogs(user.id, limit);
  };

  const value: AuthContextType = {
    user,
    session,
    isAuthenticated: !!user && !!session,
    isLoading,
    login,
    logout,
    logActivity,
    getActivityLogs
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
