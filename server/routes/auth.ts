import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function handleRegister(req: Request, res: Response) {
  try {
    const { name, employeeId, password } = req.body;

    if (!name || !employeeId || !password) {
      return res.status(400).json({ error: 'الاسم والرقم الوظيفي وكلمة المرور مطلوبة' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        employeeId,
        password: hashedPassword,
      },
    });

    res.status(201).json({ message: 'تم إنشاء المستخدم بنجاح', userId: user.id });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'هذا الرقم الوظيفي مستخدم بالفعل' });
    }
    console.error("خطأ في إنشاء المستخدم:", error);
    res.status(500).json({ error: 'حدث خطأ أثناء إنشاء المستخدم' });
  }
}

export async function handleLogin(req: Request, res: Response) {
  try {
    const { employeeId, password } = req.body;

    if (!employeeId || !password) {
      return res.status(400).json({ error: 'الرقم الوظيفي وكلمة المرور مطلوبة' });
    }

    const user = await prisma.user.findUnique({
      where: { employeeId },
    });

    if (!user) {
      return res.status(401).json({ error: 'بيانات الاعتماد غير صحيحة' });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ error: 'بيانات الاعتماد غير صحيحة' });
    }

    // إنشاء JWT token
    const token = jwt.sign(
      {
        userId: user.id,
        employeeId: user.employeeId,
        role: user.role
      },
      process.env.SESSION_SECRET!,
      { expiresIn: '30d' }
    );

    // حفظ الـ token في cookie
    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: false, // false للتطوير
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 يوم
      path: '/'
    });

    console.log(`تم تسجيل دخول المستخدم بنجاح: ${user.name} (ID: ${user.id})`);

    res.status(200).json({
      message: 'تم تسجيل الدخول بنجاح',
      user: {
        id: user.id,
        name: user.name,
        employeeId: user.employeeId,
        role: user.role
      }
    });
  } catch (error) {
    console.error("خطأ في تسجيل الدخول:", error);
    res.status(500).json({ error: 'حدث خطأ أثناء تسجيل الدخول' });
  }
}


// =================================================================
// ======= دالة لجلب بيانات المستخدم المسجل حالياً (Me) ==============
// =================================================================
// دالة للتحقق من JWT token
function verifyToken(req: Request): any {
  const token = req.cookies.auth_token;
  if (!token) {
    return null;
  }

  try {
    return jwt.verify(token, process.env.SESSION_SECRET!);
  } catch (error) {
    return null;
  }
}

export async function handleGetMe(req: Request, res: Response) {
  try {
    const tokenData = verifyToken(req);

    if (!tokenData) {
      console.log('Token validation failed: no valid token');
      return res.status(401).json({ error: 'غير مصرح به - لا يوجد token صالح' });
    }

    const userId = tokenData.userId;
    console.log('Token verified successfully for user:', userId);

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      console.log('User not found in database:', userId);
      return res.status(404).json({ error: 'المستخدم غير موجود' });
    }

    // لا نرسل كلمة المرور أبداً إلى الواجهة الأمامية
    const { password, ...userWithoutPassword } = user;
    console.log('User data retrieved successfully:', userWithoutPassword.name);
    res.status(200).json(userWithoutPassword);

  } catch (error) {
    console.error('خطأ في handleGetMe:', error);
    res.status(500).json({ error: 'خطأ في الخادم' });
  }
}

// =================================================================
// ================ دالة لتسجيل الخروج (Logout) ====================
// =================================================================
export async function handleAuthStatus(req: Request, res: Response) {
  try {
    const tokenData = verifyToken(req);

    if (tokenData) {
      res.status(200).json({
        isAuthenticated: true,
        userId: tokenData.userId,
        employeeId: tokenData.employeeId,
        role: tokenData.role
      });
    } else {
      res.status(200).json({ isAuthenticated: false });
    }
  } catch (error) {
    console.error('خطأ في handleAuthStatus:', error);
    res.status(200).json({ isAuthenticated: false });
  }
}

export async function handleLogout(req: Request, res: Response) {
  try {
    res.clearCookie('auth_token', {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      path: '/'
    });
    res.status(200).json({ message: 'تم تسجيل الخروج بنجاح' });
  } catch (error) {
    console.error('��طأ في handleLogout:', error);
    res.status(500).json({ error: 'فشل تسجيل الخروج' });
  }
}
