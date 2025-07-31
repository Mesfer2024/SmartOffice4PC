import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Shield,
  Lock,
  Key,
  Smartphone,
  Eye,
  EyeOff,
  AlertTriangle,
  Check,
  Download,
  RefreshCw,
  Save,
  Clock,
  MapPin,
  Monitor,
  CheckCircle,
  XCircle,
  Info,
  Users,
  Database,
  Globe,
  Trash2,
  Settings,
  Bell,
  FileText,
  Camera,
  Fingerprint,
  Wifi,
  HardDrive,
  Network,
  Activity,
  Zap,
  Mail,
  Phone,
  History,
  Filter,
  Search,
  Laptop,
  Tablet,
  UserCheck,
  ShieldCheck,
  AlertCircle,
  Copy,
  QrCode,
  Timer,
  BarChart3,
  Calendar,
} from "lucide-react";

export default function SecurityPrivacy() {
  const [showPassword, setShowPassword] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);
  const [profileVisible, setProfileVisible] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState("30");
  const [dataRetention, setDataRetention] = useState("90");
  const [encryptionLevel, setEncryptionLevel] = useState("high");

  // Form states for password change
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordStrength, setPasswordStrength] = useState(0);

  // Advanced settings states
  const [advancedSettings, setAdvancedSettings] = useState({
    ipWhitelist: true,
    deviceFingerprinting: true,
    behavioralAnalysis: false,
    threatDetection: true,
    realTimeMonitoring: true,
    automaticLogout: true,
    secureBackups: false,
    dataEncryption: true,
    auditLogging: true,
    complianceMode: false,
  });

  const securityLogs = [
    {
      action: "تسجيل دخول ناجح",
      device: "MacBook Pro - Chrome 118.0",
      location: "الرياض، السعودية",
      ip: "192.168.1.1",
      time: "منذ ساعتين",
      status: "success",
      details: "تسجيل دخول من جهاز موثوق",
      severity: "low",
    },
    {
      action: "تفعيل المصادقة الثنائية",
      device: "iPhone 14 - Safari Mobile",
      location: "جدة، السعودية",
      ip: "10.0.0.1",
      time: "أمس في 3:45 مساءً",
      status: "success",
      details: "تم تفعيل التحقق بخطوتين بنجاح",
      severity: "low",
    },
    {
      action: "محاولة دخول مشبوهة",
      device: "Windows PC - Edge 119.0",
      location: "موقع غير معروف",
      ip: "185.220.102.4",
      time: "منذ 3 أيام",
      status: "blocked",
      details: "تم حظر محاولة دخول من IP مشبوه",
      severity: "high",
    },
    {
      action: "تغيير كلمة المرور",
      device: "MacBook Pro - Chrome 118.0",
      location: "الرياض، السعودية",
      ip: "192.168.1.1",
      time: "منذ أسبوع",
      status: "success",
      details: "تم تحديث كلمة المرور بنجاح",
      severity: "medium",
    },
    {
      action: "تحميل البيانات الشخصية",
      device: "iPad Air - Safari Mobile",
      location: "الدمام، السعودية",
      ip: "172.16.0.1",
      time: "منذ 10 أيام",
      status: "success",
      details: "تم تصدير البيانات الشخصية",
      severity: "medium",
    },
    {
      action: "فشل في المصادقة الثنائية",
      device: "Unknown Device - Unknown Browser",
      location: "موقع غير محدد",
      ip: "203.0.113.1",
      time: "منذ 15 يوم",
      status: "blocked",
      details: "فشل في التحقق من الكود المرسل",
      severity: "high",
    },
  ];

  const connectedDevices = [
    {
      name: "MacBook Pro (2023)",
      type: "كمبيوتر محمول",
      browser: "Chrome 118.0.5993.70",
      lastUsed: "نشط الآن",
      location: "الرياض، السعودية",
      trusted: true,
      ip: "192.168.1.1",
      os: "macOS Sonoma 14.1",
      firstSeen: "2023-01-15",
      permissions: ["كامل", "إدارة"],
    },
    {
      name: "iPhone 14 Pro",
      type: "هاتف ذكي",
      browser: "Safari Mobile 16.6",
      lastUsed: "منذ 3 ساعات",
      location: "الرياض، السعودية",
      trusted: true,
      ip: "192.168.1.2",
      os: "iOS 17.1",
      firstSeen: "2023-01-20",
      permissions: ["عرض", "تحرير"],
    },
    {
      name: "iPad Air (2022)",
      type: "جهاز لوحي",
      browser: "Safari Mobile 16.6",
      lastUsed: "منذ يومين",
      location: "جدة، السعودية",
      trusted: false,
      ip: "172.16.0.1",
      os: "iPadOS 17.1",
      firstSeen: "2023-11-01",
      permissions: ["عرض فقط"],
    },
    {
      name: "Windows Laptop",
      type: "كمبيوتر محمول",
      browser: "Edge 119.0.2151.44",
      lastUsed: "منذ أسبوع",
      location: "الدمام، السعودية",
      trusted: false,
      ip: "203.0.113.1",
      os: "Windows 11 Pro",
      firstSeen: "2023-10-15",
      permissions: ["عرض فقط"],
    },
  ];

  const privacySettings = [
    {
      id: "profile_visibility",
      title: "إظهار الملف الشخصي",
      description: "السماح للآخرين برؤية ملفك الشخصي والمعلومات العامة",
      enabled: profileVisible,
      onChange: setProfileVisible,
      category: "الخصوصية",
      icon: Eye,
    },
    {
      id: "analytics_sharing",
      title: "مشاركة إحصائيات الاستخدام",
      description:
        "مساعدة في تحسين الخدمة من خلال مشاركة بيانات الاستخدام المجهولة",
      enabled: analyticsEnabled,
      onChange: setAnalyticsEnabled,
      category: "البيانات",
      icon: BarChart3,
    },
    {
      id: "activity_tracking",
      title: "تتبع النشاط",
      description: "تسجيل أنشطة الحساب لأغراض الأمان والتحليل",
      enabled: true,
      onChange: () => {},
      category: "الأمان",
      icon: Activity,
    },
    {
      id: "location_services",
      title: "خدمات الم��قع",
      description: "استخدام بيانات الموقع لتحسين الأمان وتخصيص التجربة",
      enabled: false,
      onChange: () => {},
      category: "الموقع",
      icon: MapPin,
    },
    {
      id: "marketing_emails",
      title: "رسائل التسويق الإلكترونية",
      description: "استقبال عروض وأخبار المنتجات عبر البريد الإلكتروني",
      enabled: false,
      onChange: () => {},
      category: "التواصل",
      icon: Mail,
    },
    {
      id: "data_processing",
      title: "معالجة البيانات التلقائية",
      description: "السماح بمعالجة بياناتك تلقائياً لتحسين الخدمات",
      enabled: true,
      onChange: () => {},
      category: "البيانات",
      icon: Zap,
    },
  ];

  const calculatePasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength += 20;
    if (password.length >= 12) strength += 20;
    if (/[A-Z]/.test(password)) strength += 20;
    if (/[a-z]/.test(password)) strength += 20;
    if (/[0-9]/.test(password)) strength += 10;
    if (/[^A-Za-z0-9]/.test(password)) strength += 10;
    return Math.min(strength, 100);
  };

  React.useEffect(() => {
    setPasswordStrength(calculatePasswordStrength(newPassword));
  }, [newPassword]);

  const backupCodes = [
    "ABC123-DEF456",
    "GHI789-JKL012",
    "MNO345-PQR678",
    "STU901-VWX234",
    "YZA567-BCD890",
    "EFG123-HIJ456",
    "KLM789-NOP012",
    "QRS345-TUV678",
  ];

  const securityMetrics = [
    {
      title: "مستوى الأمان",
      value: "عالي",
      score: 85,
      color: "text-green-600 bg-green-50",
      icon: Shield,
      details: "حسابك محمي بشكل جيد",
    },
    {
      title: "آخر فحص أمني",
      value: "منذ يوم",
      score: 95,
      color: "text-blue-600 bg-blue-50",
      icon: CheckCircle,
      details: "تم فحص النظام بنجاح",
    },
    {
      title: "التهديدات المحظورة",
      value: "247",
      score: 100,
      color: "text-purple-600 bg-purple-50",
      icon: AlertTriangle,
      details: "هذا الشهر",
    },
    {
      title: "الجلسات النشطة",
      value: "3",
      score: 75,
      color: "text-orange-600 bg-orange-50",
      icon: Monitor,
      details: "أجهزة متصلة حالياً",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-red-50 to-orange-50 pt-6 pb-6">
      <div>
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="relative bg-white rounded-2xl shadow-xl p-8 border border-slate-200 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 via-orange-500/5 to-pink-500/5"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-6 space-x-reverse rtl:space-x-reverse mb-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-red-500 via-orange-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <Shield className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-red-800 to-orange-800 bg-clip-text text-transparent mb-2">
                    الأمان والخصوصية
                  </h1>
                  <p className="text-lg text-slate-600 mb-4">
                    حماية متقدمة لحسابك وبياناتك الشخصية مع أعلى معايير الأمان
                    الرقمي
                  </p>
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <Badge className="bg-green-100 text-green-800 px-3 py-1">
                      <ShieldCheck className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      أمان عالي 85%
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800 px-3 py-1">
                      <CheckCircle className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      محقق بالكامل
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Quick Security Actions */}
              <div className="flex items-center space-x-3 space-x-reverse">
                <Button className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white">
                  <Save className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  حفظ الإعدادات
                </Button>
                <Button variant="outline" className="border-slate-300">
                  <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  تصدير البيانات
                </Button>
                <Button variant="outline" className="border-slate-300">
                  <RefreshCw className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  فحص أمني
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Security Overview Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {securityMetrics.map((metric, index) => (
            <Card
              key={index}
              className="shadow-lg border-0 bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className={`flex items-center justify-between mb-4`}>
                  <div
                    className={`w-12 h-12 rounded-xl ${metric.color} flex items-center justify-center`}
                  >
                    <metric.icon className="h-6 w-6" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-slate-900">
                      {metric.value}
                    </div>
                    <div className="text-sm text-slate-600">{metric.title}</div>
                  </div>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 mb-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${metric.score}%` }}
                  ></div>
                </div>
                <p className="text-xs text-slate-500">{metric.details}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Password Security */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-red-600 via-pink-600 to-rose-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Lock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">أمان كلمة المرور</h3>
                    <p className="text-red-100 text-sm font-medium">
                      إدارة كلمة المرور والحماية المتقدمة
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <span className="font-bold text-green-800 text-lg">
                      قوة كلمة المرور: قوية جداً
                    </span>
                  </div>
                  <p className="text-sm text-green-700 mb-3">
                    آخر تحديث: منذ 15 يوماً
                  </p>
                  <div className="w-full bg-green-200 rounded-full h-3">
                    <div className="bg-green-600 h-3 rounded-full w-4/5"></div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <Label
                      htmlFor="currentPassword"
                      className="text-sm font-bold text-slate-700"
                    >
                      كلمة المرور الحالية
                    </Label>
                    <div className="relative">
                      <Input
                        id="currentPassword"
                        type={showPassword ? "text" : "password"}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="text-right pl-12 border-2 border-slate-200 focus:border-red-400 focus:ring-red-400 h-12"
                        placeholder="أدخل كلمة المرور الحالية"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute left-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label
                      htmlFor="newPassword"
                      className="text-sm font-bold text-slate-700"
                    >
                      كلمة المرور الجديدة
                    </Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="text-right border-2 border-slate-200 focus:border-red-400 focus:ring-red-400 h-12"
                      placeholder="أدخل كلمة المرور الجديدة"
                    />
                    {newPassword && (
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>قوة كلمة المرور</span>
                          <span
                            className={`font-bold ${
                              passwordStrength < 40
                                ? "text-red-600"
                                : passwordStrength < 70
                                  ? "text-orange-600"
                                  : "text-green-600"
                            }`}
                          >
                            {passwordStrength < 40
                              ? "ضعيفة"
                              : passwordStrength < 70
                                ? "متوسطة"
                                : "قوية"}
                          </span>
                        </div>
                        <Progress value={passwordStrength} className="h-2" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <Label
                      htmlFor="confirmPassword"
                      className="text-sm font-bold text-slate-700"
                    >
                      تأكيد كل��ة المرور
                    </Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="text-right border-2 border-slate-200 focus:border-red-400 focus:ring-red-400 h-12"
                      placeholder="أعد إدخال كلمة المرور الجديدة"
                    />
                    {confirmPassword && newPassword !== confirmPassword && (
                      <p className="text-sm text-red-600">
                        كلمتا المرور غير متطابقتين
                      </p>
                    )}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Info className="h-5 w-5 text-blue-600" />
                    متطلبات كلمة المرور القوية:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>8 أحرف على الأقل</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>أحرف كبيرة وصغيرة</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>رقم واحد على الأقل</span>
                    </div>
                    <div className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>رمز خاص (!@#$%)</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 h-12 text-lg font-bold">
                  <Key className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  تحديث كلمة المرور
                </Button>
              </CardContent>
            </Card>

            {/* Two-Factor Authentication */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Smartphone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      المصادقة الثنائية
                    </h3>
                    <p className="text-green-100 text-sm font-medium">
                      طبقة حماية إضافية قوية لحسابك
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="flex items-center justify-between p-6 bg-green-50 rounded-xl border border-green-200">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                      <ShieldCheck className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-green-900 text-lg">
                        تفعيل المصادقة الثنائية
                      </h4>
                      <p className="text-sm text-green-700">
                        طبقة حماية إضافية باستخدام تطبيق المصادقة
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={twoFactorEnabled}
                    onCheckedChange={setTwoFactorEnabled}
                    className="data-[state=checked]:bg-green-600"
                  />
                </div>

                {twoFactorEnabled ? (
                  <div className="space-y-6">
                    <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                        <span className="font-bold text-green-800 text-lg">
                          المصادقة الثنائية مفعلة
                        </span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-green-700">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          <span>Google Authenticator متصل</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          <span>رموز احتياطية جاهزة</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          <span>SMS كطريقة بديلة</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          <span>مزامنة عبر الأجهزة</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm font-bold text-slate-800">
                          رموز الاحتياط (Backup Codes)
                        </Label>
                        <Button variant="outline" size="sm">
                          <QrCode className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                          رمز QR
                        </Button>
                      </div>
                      <div className="bg-slate-900 text-green-400 p-6 rounded-xl font-mono text-sm">
                        <div className="grid grid-cols-2 gap-3">
                          {backupCodes.map((code, index) => (
                            <div
                              key={index}
                              className="flex items-center justify-between bg-slate-800 p-3 rounded-lg"
                            >
                              <code className="text-green-300">{code}</code>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-6 w-6 p-0 text-slate-400 hover:text-white"
                              >
                                <Copy className="h-3 w-3" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 bg-blue-50 p-3 rounded-lg border border-blue-200">
                        <Info className="h-4 w-4 inline ml-1 rtl:mr-1 rtl:ml-0 text-blue-600" />
                        احفظ هذه الرموز في مكان آمن. يمكن استخدام كل رمز مرة
                        واحدة فقط عند فقدان هاتفك.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <Button
                        variant="outline"
                        className="border-2 border-slate-300"
                      >
                        <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                        تحميل الرموز
                      </Button>
                      <Button
                        variant="outline"
                        className="border-2 border-slate-300"
                      >
                        <RefreshCw className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                        إعادة إنشاء
                      </Button>
                      <Button variant="destructive" className="bg-red-600">
                        <AlertTriangle className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                        إيقاف المصادقة
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-6">
                    <div className="w-24 h-24 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto">
                      <Smartphone className="h-12 w-12 text-slate-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-lg mb-2">
                        لم يتم تفعيل المصادقة الثنائية
                      </h3>
                      <p className="text-sm text-slate-600 mb-6">
                        احم حسابك بطبقة أمان إضافية قوية تمنع الوصول غير المصرح
                        به
                      </p>
                      <Button className="bg-green-600 hover:bg-green-700 text-lg px-8 py-3">
                        <Key className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                        تفعيل المصادقة الثنائية
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Advanced Security Features */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Settings className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      ميزات الأمان المتقدمة
                    </h3>
                    <p className="text-indigo-100 text-sm font-medium">
                      خيارات حماية متطورة للمستخدمين ا��متقدمين
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                        <Fingerprint className="h-5 w-5 text-slate-600" />
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-slate-800">
                          المصادقة البيو��ترية
                        </Label>
                        <p className="text-xs text-slate-600">
                          بصمة الإصبع أو Face ID
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={biometricEnabled}
                      onCheckedChange={setBiometricEnabled}
                      className="data-[state=checked]:bg-slate-600"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                        <Timer className="h-5 w-5 text-slate-600" />
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-slate-800">
                          انتهاء الجلسة التلقائي
                        </Label>
                        <p className="text-xs text-slate-600">
                          تسجيل خروج تلقائي عند عدم النشاط
                        </p>
                      </div>
                    </div>
                    <Select
                      value={sessionTimeout}
                      onValueChange={setSessionTimeout}
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 دقيقة</SelectItem>
                        <SelectItem value="30">30 دقيقة</SelectItem>
                        <SelectItem value="60">ساعة واحدة</SelectItem>
                        <SelectItem value="240">4 ساعات</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(advancedSettings).map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200"
                      >
                        <div>
                          <Label className="text-sm font-bold text-slate-800 capitalize">
                            {key
                              .replace(/([A-Z])/g, " $1")
                              .replace(/^./, (str) => str.toUpperCase())}
                          </Label>
                        </div>
                        <Switch
                          checked={value}
                          onCheckedChange={(checked) =>
                            setAdvancedSettings((prev) => ({
                              ...prev,
                              [key]: checked,
                            }))
                          }
                          className="data-[state=checked]:bg-slate-600"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* Security Overview */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      نظرة عامة على الأمان
                    </h3>
                    <p className="text-blue-100 text-sm font-medium">
                      حالة الحماية وتوصيات التحسين
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="text-center p-6 bg-green-50 rounded-xl border border-green-200">
                    <CheckCircle className="h-10 w-10 text-green-600 mx-auto mb-3" />
                    <div className="font-bold text-green-800 text-xl">آمن</div>
                    <div className="text-sm text-green-600">مستوى الأمان</div>
                  </div>
                  <div className="text-center p-6 bg-blue-50 rounded-xl border border-blue-200">
                    <Clock className="h-10 w-10 text-blue-600 mx-auto mb-3" />
                    <div className="font-bold text-blue-800 text-xl">
                      15 يوماً
                    </div>
                    <div className="text-sm text-blue-600">آخر تحديث أمني</div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm font-bold text-green-800">
                        كلمة مرور قوية
                      </span>
                    </div>
                    <Badge className="bg-green-100 text-green-700">مفعل</Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm font-bold text-green-800">
                        المصادقة الثنائية
                      </span>
                    </div>
                    <Badge className="bg-green-100 text-green-700">مفعل</Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl border border-orange-200">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="h-5 w-5 text-orange-600" />
                      <span className="text-sm font-bold text-orange-800">
                        النسخ الاحتياطية
                      </span>
                    </div>
                    <Badge className="bg-orange-100 text-orange-700">
                      جزئي
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl border border-red-200">
                    <div className="flex items-center gap-3">
                      <XCircle className="h-5 w-5 text-red-600" />
                      <span className="text-sm font-bold text-red-800">
                        المصادقة البيومترية
                      </span>
                    </div>
                    <Badge className="bg-red-100 text-red-700">غير مفعل</Badge>
                  </div>
                </div>

                <Button className="w-full mt-8 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 h-12 text-lg font-bold">
                  <Shield className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  تحسين الأمان
                </Button>
              </CardContent>
            </Card>

            {/* Connected Devices */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Monitor className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">الأجهزة المتصلة</h3>
                    <p className="text-orange-100 text-sm font-medium">
                      إدارة الأجهزة والجلسات النشطة
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  {connectedDevices.map((device, index) => (
                    <div
                      key={index}
                      className={`p-6 rounded-2xl border-2 transition-all duration-300 hover:shadow-lg ${
                        device.trusted
                          ? "bg-green-50 border-green-200 hover:bg-green-100"
                          : "bg-orange-50 border-orange-200 hover:bg-orange-100"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div
                            className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                              device.trusted ? "bg-green-500" : "bg-orange-500"
                            }`}
                          >
                            {device.type === "كمبيوتر محمول" ? (
                              <Laptop className="h-6 w-6 text-white" />
                            ) : device.type === "جهاز لوحي" ? (
                              <Tablet className="h-6 w-6 text-white" />
                            ) : (
                              <Smartphone className="h-6 w-6 text-white" />
                            )}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900 text-lg">
                              {device.name}
                            </h4>
                            <p className="text-sm text-slate-600">
                              {device.type} • {device.browser}
                            </p>
                            <p className="text-xs text-slate-500">
                              {device.os}
                            </p>
                          </div>
                        </div>
                        <Badge
                          className={`${
                            device.trusted
                              ? "bg-green-100 text-green-700"
                              : "bg-orange-100 text-orange-700"
                          } px-3 py-1 text-sm font-bold`}
                        >
                          {device.trusted ? "موثوق" : "غير موثوق"}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm text-slate-600 mb-4">
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>{device.lastUsed}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{device.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Network className="h-4 w-4" />
                          <span>{device.ip}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>منذ {device.firstSeen}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <UserCheck className="h-4 w-4 text-slate-500" />
                          <span className="text-sm text-slate-600">
                            الصلاحيات: {device.permissions.join("، ")}
                          </span>
                        </div>

                        {!device.trusted && (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs px-3"
                            >
                              <ShieldCheck className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
                              الوثوق بالجهاز
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              className="text-xs px-3"
                            >
                              <XCircle className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
                              تسجيل خروج
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full mt-6 border-2 border-slate-300 h-12"
                >
                  <Monitor className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  عرض جميع الأجهزة
                </Button>
              </CardContent>
            </Card>

            {/* Privacy Settings */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Eye className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">إعدادات الخصوصية</h3>
                    <p className="text-purple-100 text-sm font-medium">
                      تحكم في خصوصية بياناتك وظهورها
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  {privacySettings.map((setting) => (
                    <div
                      key={setting.id}
                      className="flex items-start justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors"
                    >
                      <div className="flex items-start gap-3 flex-1">
                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mt-1">
                          <setting.icon className="h-5 w-5 text-slate-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-slate-800 text-sm">
                              {setting.title}
                            </h4>
                            <Badge
                              variant="outline"
                              className="text-xs px-2 py-0"
                            >
                              {setting.category}
                            </Badge>
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {setting.description}
                          </p>
                        </div>
                      </div>
                      <Switch
                        checked={setting.enabled}
                        onCheckedChange={setting.onChange}
                        className="data-[state=checked]:bg-slate-600 mt-2"
                      />
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-200 pt-6 mt-8">
                  <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Database className="h-5 w-5 text-blue-600" />
                    إدارة البيانا��
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    <Button
                      variant="outline"
                      className="justify-start border-2 border-slate-300 h-12"
                    >
                      <Download className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                      تصدير جميع البيانات
                    </Button>
                    <Button
                      variant="outline"
                      className="justify-start border-2 border-slate-300 h-12"
                    >
                      <RefreshCw className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                      مسح بيانات التخزين المؤقت
                    </Button>
                    <Button
                      variant="destructive"
                      className="justify-start h-12"
                    >
                      <AlertTriangle className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                      حذف الحساب نهائياً
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Security Log */}
        <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm mt-8">
          <CardHeader className="bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 text-white rounded-t-xl p-6">
            <CardTitle className="flex items-center gap-3 text-xl">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                <Database className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">سجل الأمان المفصل</h3>
                <p className="text-slate-200 text-sm font-medium">
                  تتبع شامل لجميع الأنشطة الأمنية ومحاولات الدخول
                </p>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-4">
              {securityLogs.map((log, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between p-6 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors border border-slate-200"
                >
                  <div className="flex items-start gap-4 flex-1">
                    <div
                      className={`w-4 h-4 rounded-full mt-2 ${
                        log.status === "success"
                          ? "bg-green-500"
                          : log.status === "blocked"
                            ? "bg-red-500"
                            : "bg-yellow-500"
                      }`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-bold text-slate-900 text-sm">
                          {log.action}
                        </h4>
                        <Badge
                          variant="outline"
                          className={`text-xs px-2 py-0 ${
                            log.severity === "high"
                              ? "border-red-300 text-red-700"
                              : log.severity === "medium"
                                ? "border-orange-300 text-orange-700"
                                : "border-green-300 text-green-700"
                          }`}
                        >
                          {log.severity === "high"
                            ? "عالي"
                            : log.severity === "medium"
                              ? "متوسط"
                              : "منخفض"}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs text-slate-600 mb-2">
                        <span className="flex items-center gap-1">
                          <Monitor className="h-3 w-3" />
                          {log.device}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {log.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Network className="h-3 w-3" />
                          {log.ip}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 bg-white p-2 rounded border">
                        {log.details}
                      </p>
                    </div>
                  </div>
                  <div className="text-xs text-slate-500 text-right ml-4">
                    <Clock className="h-3 w-3 inline ml-1 rtl:mr-1 rtl:ml-0" />
                    {log.time}
                  </div>
                </div>
              ))}
            </div>

            <Button
              variant="outline"
              className="w-full mt-6 border-2 border-slate-300 h-12"
            >
              <History className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
              عرض السجل الكامل (90 يوم)
            </Button>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-4 text-lg">
            <Save className="h-6 w-6 ml-2 rtl:mr-2 rtl:ml-0" />
            حفظ جميع الإعدادات
          </Button>
          <Button
            variant="outline"
            className="px-8 py-4 border-2 border-slate-300 text-lg"
          >
            <RefreshCw className="h-6 w-6 ml-2 rtl:mr-2 rtl:ml-0" />
            إعادة تعيين الأمان
          </Button>
          <Button
            variant="outline"
            className="px-8 py-4 border-2 border-slate-300 text-lg"
          >
            <Download className="h-6 w-6 ml-2 rtl:mr-2 rtl:ml-0" />
            تقرير الأمان
          </Button>
        </div>

        {/* Security Tips */}
        <Card className="mt-8 shadow-xl border-0 bg-gradient-to-r from-blue-500 to-purple-600 text-white">
          <CardContent className="p-8">
            <div className="text-center">
              <Shield className="h-20 w-20 mx-auto mb-6 opacity-90" />
              <h3 className="text-3xl font-bold mb-6">
                نصائح أمنية هامة للحماية المتقدمة
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                <div className="text-center">
                  <Key className="h-10 w-10 mx-auto mb-4" />
                  <h4 className="font-bold mb-3 text-lg">كلمات مرور قوية</h4>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    استخدم كلمات مرور معقدة ومختلفة لكل حساب مع تضمين أرقام
                    ورموز خاصة
                  </p>
                </div>
                <div className="text-center">
                  <Smartphone className="h-10 w-10 mx-auto mb-4" />
                  <h4 className="font-bold mb-3 text-lg">المصادقة الثنائية</h4>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    فعّل المصادقة الثنائية واحتفظ برموز الاحتياط في مكان آمن
                  </p>
                </div>
                <div className="text-center">
                  <AlertTriangle className="h-10 w-10 mx-auto mb-4" />
                  <h4 className="font-bold mb-3 text-lg">كن يقظاً</h4>
                  <p className="text-sm text-blue-100 leading-relaxed">
                    راجع سجل الأمان بانتظام ولا تشارك معلوماتك مع أطراف غير
                    موثوقة
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
