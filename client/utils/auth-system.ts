/**
 * نظام إدارة المستخدمين والمصادقة المتقدم
 * Advanced User Management and Authentication System
 */

import bcryptjs from 'bcryptjs';

// أنواع البيانات
export interface User {
  id: string;
  username: string;
  passwordHash: string;
  role: 'Admin' | 'User' | 'Guest';
  lastLogin?: Date;
  loginAttempts: number;
  lockedUntil?: Date;
  isActive: boolean;
  createdAt: Date;
  profile: {
    displayName: string;
    email?: string;
    department?: string;
  };
}

export interface LoginAttempt {
  id: string;
  username: string;
  ip: string;
  timestamp: Date;
  success: boolean;
  userAgent: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  username: string;
  action: string;
  details: string;
  timestamp: Date;
  ip: string;
  userAgent: string;
  sessionId: string;
  metadata?: Record<string, any>;
}

export interface AuthSession {
  id: string;
  userId: string;
  token: string;
  expiresAt: Date;
  createdAt: Date;
  lastActivity: Date;
  ip: string;
  userAgent: string;
}

// قاعدة بيانات المستخدمين (في الإنتاج ستكون في قاعدة بيانات حقيقية)
const USERS_DB: User[] = [
  {
    id: '1',
    username: 'Admin',
    passwordHash: '', // سيتم تعيينها في التهيئة
    role: 'Admin',
    loginAttempts: 0,
    isActive: true,
    createdAt: new Date(),
    profile: {
      displayName: 'مدير النظام',
      email: 'admin@smartoffice.gov.sa',
      department: 'الإدارة التقنية'
    }
  },
  {
    id: '2',
    username: 'Fehaid',
    passwordHash: '', // سيتم تعيينها في التهيئة
    role: 'User',
    loginAttempts: 0,
    isActive: true,
    createdAt: new Date(),
    profile: {
      displayName: 'فهيد القحطاني',
      email: 'fehaid@smartoffice.gov.sa',
      department: 'التطوير'
    }
  },
  {
    id: '3',
    username: 'Mesfer',
    passwordHash: '', // سيتم تعيينها في التهيئة
    role: 'User',
    loginAttempts: 0,
    isActive: true,
    createdAt: new Date(),
    profile: {
      displayName: 'مسفر',
      email: 'mesfer@smartoffice.gov.sa',
      department: 'العمليات'
    }
  },
  {
    id: '4',
    username: 'Guest',
    passwordHash: '', // سيتم تعيينها في التهيئة
    role: 'Guest',
    loginAttempts: 0,
    isActive: true,
    createdAt: new Date(),
    profile: {
      displayName: 'ضيف',
      email: 'guest@smartoffice.gov.sa',
      department: 'عام'
    }
  }
];

// تخزين الجلسات وسجلات الأنشطة
const SESSIONS_DB: AuthSession[] = [];
const ACTIVITY_LOGS_DB: ActivityLog[] = [];
const LOGIN_ATTEMPTS_DB: LoginAttempt[] = [];

// إعدادات الأمان
const SECURITY_CONFIG = {
  MAX_LOGIN_ATTEMPTS: 5,
  LOCKOUT_DURATION: 15 * 60 * 1000, // 15 دقيقة
  SESSION_DURATION: 8 * 60 * 60 * 1000, // 8 ساعات
  TOKEN_LENGTH: 32,
  SALT_ROUNDS: 12
};

/**
 * فئة نظام المصادقة
 */
export class AuthSystem {
  private static instance: AuthSystem;
  private initialized = false;

  private constructor() {}

  static getInstance(): AuthSystem {
    if (!AuthSystem.instance) {
      AuthSystem.instance = new AuthSystem();
    }
    return AuthSystem.instance;
  }

  /**
   * تهيئة النظام
   */
  async initialize(): Promise<void> {
    if (this.initialized) return;

    try {
      // تشفير كلمات المرور الافتراضية
      const passwords = {
        'Admin': 'Admin@2025',
        'Fehaid': 'Fehaid@2025',
        'Mesfer': 'Mesfer@2025',
        'Guest': 'Guest@2025'
      };

      for (const user of USERS_DB) {
        if (!user.passwordHash) {
          const password = passwords[user.username as keyof typeof passwords];
          user.passwordHash = await bcryptjs.hash(password, SECURITY_CONFIG.SALT_ROUNDS);
        }
      }

      this.initialized = true;
      console.log('✅ تم تهيئة نظام المصادقة بنجاح');
    } catch (error) {
      console.error('❌ خطأ في تهيئة نظام المصادقة:', error);
      throw error;
    }
  }

  /**
   * تسجيل الدخول
   */
  async login(username: string, password: string, ip: string = 'unknown', userAgent: string = 'unknown'): Promise<{
    success: boolean;
    user?: User;
    session?: AuthSession;
    message: string;
  }> {
    await this.initialize();

    try {
      // تسجيل محاولة الدخول
      const loginAttempt: LoginAttempt = {
        id: this.generateId(),
        username,
        ip,
        timestamp: new Date(),
        success: false,
        userAgent
      };

      // البحث عن المستخدم
      const user = USERS_DB.find(u => u.username === username);
      
      if (!user) {
        loginAttempt.success = false;
        LOGIN_ATTEMPTS_DB.push(loginAttempt);
        return { success: false, message: 'اسم المستخدم أو كلمة المرور غير صحيحة' };
      }

      // فحص إذا كان الحساب مغلق
      if (user.lockedUntil && new Date() < user.lockedUntil) {
        loginAttempt.success = false;
        LOGIN_ATTEMPTS_DB.push(loginAttempt);
        const remainingTime = Math.ceil((user.lockedUntil.getTime() - Date.now()) / 60000);
        return { success: false, message: `الحساب مغلق مؤقتاً. المحاولة بعد ${remainingTime} دقيقة` };
      }

      // فحص إذا كان الحساب نشط
      if (!user.isActive) {
        loginAttempt.success = false;
        LOGIN_ATTEMPTS_DB.push(loginAttempt);
        return { success: false, message: 'الحساب غير نشط. يرجى الاتصال بالمدير' };
      }

      // التحقق من كلمة المرور
      const isPasswordValid = await bcryptjs.compare(password, user.passwordHash);
      
      if (!isPasswordValid) {
        user.loginAttempts += 1;
        
        // إغلاق الحساب بعد المحاولات الفاشلة
        if (user.loginAttempts >= SECURITY_CONFIG.MAX_LOGIN_ATTEMPTS) {
          user.lockedUntil = new Date(Date.now() + SECURITY_CONFIG.LOCKOUT_DURATION);
          await this.logActivity(user.id, 'account_locked', 'تم إغلاق الحساب بسبب المحاولات الفاشلة', ip, userAgent);
        }

        loginAttempt.success = false;
        LOGIN_ATTEMPTS_DB.push(loginAttempt);
        return { success: false, message: 'اسم المستخدم أو كلمة المرور غير صحيحة' };
      }

      // نجح تسجيل الدخول
      user.loginAttempts = 0;
      user.lockedUntil = undefined;
      user.lastLogin = new Date();

      // إنشاء جلسة جديدة
      const session: AuthSession = {
        id: this.generateId(),
        userId: user.id,
        token: this.generateToken(),
        expiresAt: new Date(Date.now() + SECURITY_CONFIG.SESSION_DURATION),
        createdAt: new Date(),
        lastActivity: new Date(),
        ip,
        userAgent
      };

      SESSIONS_DB.push(session);
      loginAttempt.success = true;
      LOGIN_ATTEMPTS_DB.push(loginAttempt);

      // تسجيل النشاط
      await this.logActivity(user.id, 'login', 'تسجيل دخول ناجح', ip, userAgent, session.id);

      return {
        success: true,
        user: { ...user, passwordHash: '' }, // إزالة كلمة المرور من الاستجابة
        session,
        message: 'تم تسجيل الدخول بنجاح'
      };

    } catch (error) {
      console.error('خطأ في تسجيل الدخول:', error);
      return { success: false, message: 'حدث خطأ في النظام. يرجى المحاولة مرة أخرى' };
    }
  }

  /**
   * تسجيل الخروج
   */
  async logout(sessionToken: string, ip: string = 'unknown', userAgent: string = 'unknown'): Promise<{
    success: boolean;
    message: string;
  }> {
    try {
      const sessionIndex = SESSIONS_DB.findIndex(s => s.token === sessionToken);
      
      if (sessionIndex === -1) {
        return { success: false, message: 'جلسة غير صالحة' };
      }

      const session = SESSIONS_DB[sessionIndex];
      const user = USERS_DB.find(u => u.id === session.userId);

      // إزالة الجلسة
      SESSIONS_DB.splice(sessionIndex, 1);

      // تسجيل النشاط
      if (user) {
        await this.logActivity(user.id, 'logout', 'تسجيل خروج', ip, userAgent, session.id);
      }

      return { success: true, message: 'تم تسجيل الخروج بنجاح' };
    } catch (error) {
      console.error('خطأ في تسجيل الخروج:', error);
      return { success: false, message: 'حدث خطأ في النظام' };
    }
  }

  /**
   * التحقق من صحة الجلسة
   */
  async validateSession(sessionToken: string): Promise<{
    valid: boolean;
    user?: User;
    session?: AuthSession;
  }> {
    try {
      const session = SESSIONS_DB.find(s => s.token === sessionToken);
      
      if (!session || new Date() > session.expiresAt) {
        if (session) {
          // إزالة الجلسة المنتهية الصلاحية
          const index = SESSIONS_DB.indexOf(session);
          SESSIONS_DB.splice(index, 1);
        }
        return { valid: false };
      }

      const user = USERS_DB.find(u => u.id === session.userId);
      if (!user || !user.isActive) {
        return { valid: false };
      }

      // تحديث وقت النشاط الأخير
      session.lastActivity = new Date();

      return {
        valid: true,
        user: { ...user, passwordHash: '' },
        session
      };
    } catch (error) {
      console.error('خطأ في التحقق من الجلسة:', error);
      return { valid: false };
    }
  }

  /**
   * تسجيل النشاط
   */
  async logActivity(
    userId: string,
    action: string,
    details: string,
    ip: string = 'unknown',
    userAgent: string = 'unknown',
    sessionId?: string,
    metadata?: Record<string, any>
  ): Promise<void> {
    try {
      const user = USERS_DB.find(u => u.id === userId);
      if (!user) return;

      const activityLog: ActivityLog = {
        id: this.generateId(),
        userId,
        username: user.username,
        action,
        details,
        timestamp: new Date(),
        ip,
        userAgent,
        sessionId: sessionId || 'unknown',
        metadata
      };

      ACTIVITY_LOGS_DB.push(activityLog);
      
      // الاحتفاظ بآخر 1000 سجل نشاط فقط
      if (ACTIVITY_LOGS_DB.length > 1000) {
        ACTIVITY_LOGS_DB.shift();
      }

      console.log(`📝 تم تسجيل النشاط: ${user.username} - ${action} - ${details}`);
    } catch (error) {
      console.error('خطأ في تسجيل النشاط:', error);
    }
  }

  /**
   * الحصول على سجلات الأنشطة
   */
  getActivityLogs(userId?: string, limit: number = 100): ActivityLog[] {
    let logs = ACTIVITY_LOGS_DB;
    
    if (userId) {
      logs = logs.filter(log => log.userId === userId);
    }
    
    return logs
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  /**
   * الحصول على محاولات تسجيل الدخول
   */
  getLoginAttempts(username?: string, limit: number = 100): LoginAttempt[] {
    let attempts = LOGIN_ATTEMPTS_DB;
    
    if (username) {
      attempts = attempts.filter(attempt => attempt.username === username);
    }
    
    return attempts
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  /**
   * توليد معرف فريد
   */
  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  /**
   * توليد رمز جلسة
   */
  private generateToken(): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < SECURITY_CONFIG.TOKEN_LENGTH; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * تنظيف الجلسات المنتهية الصلاحية
   */
  cleanupExpiredSessions(): number {
    const now = new Date();
    const initialLength = SESSIONS_DB.length;
    
    for (let i = SESSIONS_DB.length - 1; i >= 0; i--) {
      if (SESSIONS_DB[i].expiresAt < now) {
        SESSIONS_DB.splice(i, 1);
      }
    }
    
    const cleanedCount = initialLength - SESSIONS_DB.length;
    if (cleanedCount > 0) {
      console.log(`🧹 تم تنظيف ${cleanedCount} جلسة منتهية الصلاحية`);
    }
    
    return cleanedCount;
  }

  /**
   * إحصائيات النظام
   */
  getSystemStats() {
    return {
      totalUsers: USERS_DB.length,
      activeUsers: USERS_DB.filter(u => u.isActive).length,
      activeSessions: SESSIONS_DB.length,
      totalActivityLogs: ACTIVITY_LOGS_DB.length,
      totalLoginAttempts: LOGIN_ATTEMPTS_DB.length,
      successfulLogins: LOGIN_ATTEMPTS_DB.filter(a => a.success).length,
      failedLogins: LOGIN_ATTEMPTS_DB.filter(a => !a.success).length
    };
  }
}

// مثيل مشارك من النظام
export const authSystem = AuthSystem.getInstance();

// تشغيل تنظيف الجلسات كل 5 دقائق
setInterval(() => {
  authSystem.cleanupExpiredSessions();
}, 5 * 60 * 1000);
