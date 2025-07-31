import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  User,
  Camera,
  Mail,
  Phone,
  MapPin,
  Building,
  Calendar,
  Save,
  Download,
  Upload,
  X,
  Clock,
  BarChart3,
  Star,
  Award,
  Zap,
  Shield,
  Globe,
  Users,
  Settings,
  FileText,
  Eye,
  Edit3,
  CheckCircle,
  AlertCircle,
  Info,
  Heart,
  Target,
  TrendingUp,
  Briefcase,
  GraduationCap,
  Languages,
} from "lucide-react";

export default function ProfileSettings() {
  const [profileData, setProfileData] = useState({
    firstName: "محمد",
    lastName: "أحمد الخالد",
    email: "mohammed.ahmed@company.com",
    phone: "+966501234567",
    position: "مدير تقني أول",
    department: "تقنية المعلومات",
    location: "الرياض، السعودية",
    bio: "مدير تقني متخصص في تطوير الحلول الذكية والذكاء الاصطناعي مع خبرة 8 سنوات في المجال",
    employeeId: "EMP-2024-001",
    joiningDate: "2023-01-15",
    manager: "أحمد محمد السلمان",
    workLocation: "مقر الرياض الرئيسي",
    grade: "الدرجة السابعة",
    education: "بكالوريوس هندسة حاسوب",
    skills: "Python, JavaScript, AI/ML, Cloud Computing",
    languages: "العربية (أصلي)، الإنجليزية (متقدم)",
    emergencyContact: "سارة أحمد الخالد",
    emergencyPhone: "+966512345678",
    nationality: "سعودي",
    birthDate: "1990-05-15",
    maritalStatus: "متزوج",
  });

  const [preferences, setPreferences] = useState({
    language: "ar",
    timezone: "Asia/Riyadh",
    notifications: true,
    emailUpdates: true,
    darkMode: false,
    publicProfile: true,
  });

  const accountStats = [
    {
      title: "الملفات المعالجة",
      value: "1,247",
      change: "+18%",
      icon: BarChart3,
      color: "text-blue-600 bg-blue-50",
      description: "هذا الشهر",
    },
    {
      title: "معدل النجاح",
      value: "98.5%",
      change: "+2.1%",
      icon: Star,
      color: "text-green-600 bg-green-50",
      description: "في العم��يات",
    },
    {
      title: "متوسط الوقت",
      value: "2.3s",
      change: "-15%",
      icon: Zap,
      color: "text-purple-600 bg-purple-50",
      description: "لكل عملية",
    },
    {
      title: "نقاط الجودة",
      value: "4.9/5",
      change: "+0.2",
      icon: Award,
      color: "text-orange-600 bg-orange-50",
      description: "تقييم المستخدمين",
    },
    {
      title: "سنوات الخبرة",
      value: "8+",
      change: "محترف",
      icon: Target,
      color: "text-cyan-600 bg-cyan-50",
      description: "في التقنية",
    },
    {
      title: "المشاريع المكتملة",
      value: "34",
      change: "+5 هذا العام",
      icon: CheckCircle,
      color: "text-emerald-600 bg-emerald-50",
      description: "بنجاح",
    },
  ];

  const achievements = [
    {
      title: "معالج خبير",
      description: "معالجة أكثر ��ن 1000 ملف بنجاح",
      date: "حققت في يناير 2024",
      color: "bg-blue-500",
      icon: Award,
    },
    {
      title: "مستخدم نشط",
      description: "100 يوم متتالي من الاستخدام المتميز",
      date: "ح��قت في ديسمبر 2023",
      color: "bg-green-500",
      icon: TrendingUp,
    },
    {
      title: "سرعة البرق",
      description: "متوسط معالجة أقل من 3 ثواني",
      date: "حققت في نوفمبر 2023",
      color: "bg-purple-500",
      icon: Zap,
    },
    {
      title: "المبدع المتميز",
      description: "تقييم 5 نجوم في جودة العمل",
      date: "حققت في أكتوبر 2023",
      color: "bg-orange-500",
      icon: Star,
    },
    {
      title: "القائد التقني",
      description: "قيادة أكثر من 15 مشروع بنجاح",
      date: "حققت في سبتمبر 2023",
      color: "bg-indigo-500",
      icon: Users,
    },
    {
      title: "المطور المحترف",
      description: "شهادات تقنية متقدمة في الذكاء الاصطناعي",
      date: "حققت في أغسطس 2023",
      color: "bg-cyan-500",
      icon: GraduationCap,
    },
  ];

  const recentActivities = [
    {
      action: "تحديث الملف الشخصي",
      time: "منذ 2 ساعة",
      icon: Edit3,
      color: "text-blue-600",
    },
    {
      action: "تسجيل دخول من جهاز جديد",
      time: "منذ 6 ساعات",
      icon: Shield,
      color: "text-green-600",
    },
    {
      action: "تغيير كلمة المرور",
      time: "منذ يوم",
      icon: Settings,
      color: "text-orange-600",
    },
    {
      action: "تحديث معلومات الاتصال",
      time: "منذ 3 أيام",
      icon: Phone,
      color: "text-purple-600",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 pt-6 pb-6">
      <div>
        {/* Enhanced Header */}
        <div className="mb-8">
          <div className="relative bg-white rounded-2xl shadow-xl p-8 border border-slate-200 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-purple-500/5"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-6 space-x-reverse rtl:space-x-reverse mb-6">
                <div className="relative">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                    <User className="h-10 w-10 text-white" />
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-xl flex items-center justify-center shadow-lg">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-blue-800 to-indigo-800 bg-clip-text text-transparent mb-2">
                    إعدادات الملف الشخصي
                  </h1>
                  <p className="text-lg text-slate-600 mb-4">
                    إدارة شاملة لمعلوماتك الشخصية والمهنية وتفضيلات حسابك
                  </p>
                  <div className="flex items-center space-x-4 space-x-reverse">
                    <Badge className="bg-green-100 text-green-800 px-3 py-1">
                      <CheckCircle className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      ملف مكتمل 95%
                    </Badge>
                    <Badge className="bg-blue-100 text-blue-800 px-3 py-1">
                      <Star className="h-4 w-4 ml-1 rtl:mr-1 rtl:ml-0" />
                      حساب متميز
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center space-x-3 space-x-reverse">
                <Button className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white">
                  <Save className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  حفظ التغييرات
                </Button>
                <Button variant="outline" className="border-slate-300">
                  <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  تصدير البيانات
                </Button>
                <Button variant="outline" className="border-slate-300">
                  <Eye className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  معاينة الملف
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Basic Information */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-slate-700 via-slate-600 to-slate-800 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <User className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      المعلومات الأساسية
                    </h3>
                    <p className="text-slate-200 text-sm font-medium">
                      البيانات الشخصية والمهنية الأساسية
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                {/* Personal Info Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                      <User className="h-4 w-4 text-slate-600" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-800">
                      المعلومات الشخصية
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label
                        htmlFor="firstName"
                        className="text-sm font-bold text-slate-700"
                      >
                        الاسم الأول
                      </Label>
                      <Input
                        id="firstName"
                        value={profileData.firstName}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            firstName: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="lastName"
                        className="text-sm font-bold text-slate-700"
                      >
                        الاسم الأخير
                      </Label>
                      <Input
                        id="lastName"
                        value={profileData.lastName}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            lastName: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="employeeId"
                        className="text-sm font-bold text-slate-700"
                      >
                        رقم الموظف
                      </Label>
                      <Input
                        id="employeeId"
                        value={profileData.employeeId}
                        readOnly
                        className="text-right border-2 border-slate-200 bg-slate-50 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="nationality"
                        className="text-sm font-bold text-slate-700"
                      >
                        الجنسية
                      </Label>
                      <Input
                        id="nationality"
                        value={profileData.nationality}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            nationality: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="birthDate"
                        className="text-sm font-bold text-slate-700"
                      >
                        تاريخ الميلاد
                      </Label>
                      <Input
                        id="birthDate"
                        type="date"
                        value={profileData.birthDate}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            birthDate: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="maritalStatus"
                        className="text-sm font-bold text-slate-700"
                      >
                        الحالة الاجتماعية
                      </Label>
                      <Select
                        value={profileData.maritalStatus}
                        onValueChange={(value) =>
                          setProfileData({
                            ...profileData,
                            maritalStatus: value,
                          })
                        }
                      >
                        <SelectTrigger className="text-right border-2 border-slate-200 focus:border-slate-400 h-12">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="متزوج">متزوج</SelectItem>
                          <SelectItem value="أعزب">أعزب</SelectItem>
                          <SelectItem value="مطلق">مطلق</SelectItem>
                          <SelectItem value="أرمل">أرمل</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Contact Info Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Mail className="h-4 w-4 text-slate-600" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-800">
                      معلومات الاتصال
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label
                        htmlFor="email"
                        className="text-sm font-bold text-slate-700"
                      >
                        البريد الإلكتروني
                      </Label>
                      <div className="relative">
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              email: e.target.value,
                            })
                          }
                          className="text-right pl-12 border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                        />
                        <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label
                        htmlFor="phone"
                        className="text-sm font-bold text-slate-700"
                      >
                        رقم الهاتف
                      </Label>
                      <div className="relative">
                        <Input
                          id="phone"
                          value={profileData.phone}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              phone: e.target.value,
                            })
                          }
                          className="text-right pl-12 border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                        />
                        <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label
                        htmlFor="emergencyContact"
                        className="text-sm font-bold text-slate-700"
                      >
                        جهة الاتصال في الطوارئ
                      </Label>
                      <Input
                        id="emergencyContact"
                        value={profileData.emergencyContact}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            emergencyContact: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>

                    <div className="space-y-3">
                      <Label
                        htmlFor="emergencyPhone"
                        className="text-sm font-bold text-slate-700"
                      >
                        رقم الطوارئ
                      </Label>
                      <Input
                        id="emergencyPhone"
                        value={profileData.emergencyPhone}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            emergencyPhone: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                  </div>
                </div>

                {/* Work Info Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                      <Briefcase className="h-4 w-4 text-slate-600" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-800">
                      المعلومات الوظيفية
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label
                        htmlFor="position"
                        className="text-sm font-bold text-slate-700"
                      >
                        المنصب
                      </Label>
                      <div className="relative">
                        <Input
                          id="position"
                          value={profileData.position}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              position: e.target.value,
                            })
                          }
                          className="text-right pl-12 border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                        />
                        <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="department"
                        className="text-sm font-bold text-slate-700"
                      >
                        القسم
                      </Label>
                      <Input
                        id="department"
                        value={profileData.department}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            department: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="manager"
                        className="text-sm font-bold text-slate-700"
                      >
                        المدير المباشر
                      </Label>
                      <Input
                        id="manager"
                        value={profileData.manager}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            manager: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="grade"
                        className="text-sm font-bold text-slate-700"
                      >
                        الدرجة الوظيفية
                      </Label>
                      <Input
                        id="grade"
                        value={profileData.grade}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            grade: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="joiningDate"
                        className="text-sm font-bold text-slate-700"
                      >
                        تاريخ الالتحاق
                      </Label>
                      <Input
                        id="joiningDate"
                        type="date"
                        value={profileData.joiningDate}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            joiningDate: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="workLocation"
                        className="text-sm font-bold text-slate-700"
                      >
                        مقر العمل
                      </Label>
                      <div className="relative">
                        <Input
                          id="workLocation"
                          value={profileData.workLocation}
                          onChange={(e) =>
                            setProfileData({
                              ...profileData,
                              workLocation: e.target.value,
                            })
                          }
                          className="text-right pl-12 border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                        />
                        <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label
                      htmlFor="location"
                      className="text-sm font-bold text-slate-700"
                    >
                      عنوان السكن
                    </Label>
                    <div className="relative">
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            location: e.target.value,
                          })
                        }
                        className="text-right pl-12 border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                      <MapPin className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                    </div>
                  </div>
                </div>

                {/* Professional Info Section */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 pb-3 border-b border-slate-200">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                      <GraduationCap className="h-4 w-4 text-slate-600" />
                    </div>
                    <h4 className="text-lg font-bold text-slate-800">
                      المعلومات المهنية والأكاديمية
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <Label
                        htmlFor="education"
                        className="text-sm font-bold text-slate-700"
                      >
                        المؤهل الأكاديمي
                      </Label>
                      <Input
                        id="education"
                        value={profileData.education}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            education: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label
                        htmlFor="languages"
                        className="text-sm font-bold text-slate-700"
                      >
                        اللغات
                      </Label>
                      <Input
                        id="languages"
                        value={profileData.languages}
                        onChange={(e) =>
                          setProfileData({
                            ...profileData,
                            languages: e.target.value,
                          })
                        }
                        className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400 h-12"
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label
                      htmlFor="skills"
                      className="text-sm font-bold text-slate-700"
                    >
                      المهارات التقنية
                    </Label>
                    <Textarea
                      id="skills"
                      value={profileData.skills}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          skills: e.target.value,
                        })
                      }
                      className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400"
                      rows={3}
                      placeholder="اذكر مهاراتك التقنية والبرمجية..."
                    />
                  </div>

                  <div className="space-y-3">
                    <Label
                      htmlFor="bio"
                      className="text-sm font-bold text-slate-700"
                    >
                      نبذة شخصية ومهنية
                    </Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) =>
                        setProfileData({
                          ...profileData,
                          bio: e.target.value,
                        })
                      }
                      className="text-right border-2 border-slate-200 focus:border-slate-400 focus:ring-slate-400"
                      rows={4}
                      placeholder="اكتب نبذة مختصرة عن خبراتك ومسيرتك المهنية..."
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Preferences Settings */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-indigo-600 via-blue-600 to-purple-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Settings className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      التفضيلات والإعدادات
                    </h3>
                    <p className="text-blue-100 text-sm font-medium">
                      تخصيص تجربة استخدام النظام
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                        <Languages className="h-5 w-5 text-slate-600" />
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-slate-800">
                          لغة النظام
                        </Label>
                        <p className="text-xs text-slate-600">
                          اختر لغة واجهة النظام
                        </p>
                      </div>
                    </div>
                    <Select
                      value={preferences.language}
                      onValueChange={(value) =>
                        setPreferences({ ...preferences, language: value })
                      }
                    >
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ar">العربية</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                        <Globe className="h-5 w-5 text-slate-600" />
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-slate-800">
                          المنطقة الزمنية
                        </Label>
                        <p className="text-xs text-slate-600">
                          تحديد التوقيت المحلي
                        </p>
                      </div>
                    </div>
                    <Select
                      value={preferences.timezone}
                      onValueChange={(value) =>
                        setPreferences({ ...preferences, timezone: value })
                      }
                    >
                      <SelectTrigger className="w-40">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Asia/Riyadh">
                          الرياض (UTC+3)
                        </SelectItem>
                        <SelectItem value="Asia/Dubai">دبي (UTC+4)</SelectItem>
                        <SelectItem value="UTC">عالمي (UTC)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                        <Heart className="h-5 w-5 text-slate-600" />
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-slate-800">
                          الإشعارات
                        </Label>
                        <p className="text-xs text-slate-600">
                          تلقي تنبيهات النظام
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={preferences.notifications}
                      onCheckedChange={(checked) =>
                        setPreferences({
                          ...preferences,
                          notifications: checked,
                        })
                      }
                      className="data-[state=checked]:bg-slate-600"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                        <Mail className="h-5 w-5 text-slate-600" />
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-slate-800">
                          التحديثات عبر البريد
                        </Label>
                        <p className="text-xs text-slate-600">
                          استلام تحديثات دورية
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={preferences.emailUpdates}
                      onCheckedChange={(checked) =>
                        setPreferences({
                          ...preferences,
                          emailUpdates: checked,
                        })
                      }
                      className="data-[state=checked]:bg-slate-600"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                        <Eye className="h-5 w-5 text-slate-600" />
                      </div>
                      <div>
                        <Label className="text-sm font-bold text-slate-800">
                          الملف العام
                        </Label>
                        <p className="text-xs text-slate-600">
                          إظهار معلوماتك للزملاء
                        </p>
                      </div>
                    </div>
                    <Switch
                      checked={preferences.publicProfile}
                      onCheckedChange={(checked) =>
                        setPreferences({
                          ...preferences,
                          publicProfile: checked,
                        })
                      }
                      className="data-[state=checked]:bg-slate-600"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Statistics */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <BarChart3 className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">إحصائيات الحساب</h3>
                    <p className="text-green-100 text-sm font-medium">
                      مؤشرات الأداء والإنجازات
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {accountStats.map((stat, index) => (
                    <div
                      key={index}
                      className={`text-center p-6 ${stat.color} rounded-2xl border-2 border-slate-100 hover:shadow-lg transition-all duration-300 hover:scale-105`}
                    >
                      <stat.icon className="h-10 w-10 mx-auto mb-4" />
                      <div className="text-3xl font-bold mb-2">
                        {stat.value}
                      </div>
                      <div className="text-sm font-bold mb-2">{stat.title}</div>
                      <div className="text-xs text-slate-600 mb-2">
                        {stat.description}
                      </div>
                      <Badge variant="secondary" className="text-xs px-2 py-1">
                        {stat.change}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-purple-600 via-pink-600 to-rose-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      الإنجازات والشارات
                    </h3>
                    <p className="text-purple-100 text-sm font-medium">
                      الشارات والأوسمة المحققة
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="grid grid-cols-1 gap-4">
                  {achievements.map((achievement, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-2xl hover:from-slate-100 hover:to-slate-200 transition-all duration-300 border border-slate-200 hover:shadow-lg"
                    >
                      <div
                        className={`w-16 h-16 ${achievement.color} rounded-2xl flex items-center justify-center shadow-lg`}
                      >
                        <achievement.icon className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-900 text-lg mb-1">
                          {achievement.title}
                        </h3>
                        <p className="text-sm text-slate-600 mb-2">
                          {achievement.description}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {achievement.date}
                        </p>
                      </div>
                      <div className="flex-shrink-0">
                        <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold px-3 py-2">
                          <Star className="h-4 w-4 mr-1 rtl:ml-1 rtl:mr-0" />
                          إنجاز
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Profile Image */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Camera className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">الصورة الشخصية</h3>
                    <p className="text-orange-100 text-sm font-medium">
                      إدارة صورة الملف الشخصي
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-8">
                <div className="flex flex-col items-center">
                  <div className="relative group">
                    <div className="w-40 h-40 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-300">
                      <User className="h-20 w-20 text-white" />
                    </div>
                    <div className="absolute -bottom-3 -right-3 w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-xl border-4 border-white">
                      <Button
                        size="sm"
                        className="w-12 h-12 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white p-0"
                      >
                        <Camera className="h-6 w-6" />
                      </Button>
                    </div>
                  </div>
                  <div className="text-center mt-6">
                    <h3 className="font-bold text-2xl text-slate-900 mb-2">
                      {profileData.firstName} {profileData.lastName}
                    </h3>
                    <p className="text-blue-600 font-bold text-lg mb-1">
                      {profileData.position}
                    </p>
                    <p className="text-sm text-slate-600 mb-3">
                      {profileData.department}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <Badge className="bg-green-100 text-green-800 px-3 py-1">
                        <CheckCircle className="h-3 w-3 mr-1 rtl:ml-1 rtl:mr-0" />
                        متصل
                      </Badge>
                      <Badge className="bg-blue-100 text-blue-800 px-3 py-1">
                        <Shield className="h-3 w-3 mr-1 rtl:ml-1 rtl:mr-0" />
                        محقق
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <Button className="w-full bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white h-12 rounded-xl shadow-lg">
                    <Upload className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                    رفع صورة جديدة
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-2 border-slate-300 h-12 rounded-xl"
                  >
                    <Eye className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                    معاينة الصورة
                  </Button>
                  <Button
                    variant="ghost"
                    className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 h-12 rounded-xl"
                  >
                    <X className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                    إزالة الصورة
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Info className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">معلومات سريعة</h3>
                    <p className="text-teal-100 text-sm font-medium">
                      تفاصيل مهمة عن حسابك
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                      <Calendar className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-blue-700">
                        تاريخ الانضمام
                      </div>
                      <div className="font-bold text-blue-900">
                        15 يناير 2023
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-xl border border-green-200">
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-green-700">
                        آخر نشاط
                      </div>
                      <div className="font-bold text-green-900">
                        منذ 5 دقائق
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                    <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                      <Globe className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-purple-700">
                        المنطقة الزمنية
                      </div>
                      <div className="font-bold text-purple-900">
                        الرياض (UTC+3)
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                      <Shield className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-orange-700">
                        مستوى الحساب
                      </div>
                      <div className="font-bold text-orange-900">متميز</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-cyan-50 to-cyan-100 rounded-xl border border-cyan-200">
                    <div className="w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center">
                      <Target className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-cyan-700">
                        نقاط الإنجاز
                      </div>
                      <div className="font-bold text-cyan-900">2,847 نقطة</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur-sm">
              <CardHeader className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-700 text-white rounded-t-xl p-6">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                    <Clock className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-1">النشاط الأخير</h3>
                    <p className="text-indigo-100 text-sm font-medium">
                      أحدث الفعاليات والتحديثات
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors border border-slate-200"
                    >
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          activity.color === "text-blue-600"
                            ? "bg-blue-100"
                            : activity.color === "text-green-600"
                              ? "bg-green-100"
                              : activity.color === "text-orange-600"
                                ? "bg-orange-100"
                                : "bg-purple-100"
                        }`}
                      >
                        <activity.icon
                          className={`h-5 w-5 ${activity.color}`}
                        />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900 text-sm">
                          {activity.action}
                        </h4>
                        <p className="text-xs text-slate-600">
                          {activity.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary Stats */}
                <div className="mt-8 pt-6 border-t border-slate-200">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
                      <div className="text-xl font-bold text-green-700">47</div>
                      <div className="text-xs text-green-600">هذا الأسبوع</div>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                      <div className="text-xl font-bold text-blue-700">192</div>
                      <div className="text-xs text-blue-600">هذا الشهر</div>
                    </div>
                    <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                      <div className="text-xl font-bold text-purple-700">
                        1,247
                      </div>
                      <div className="text-xs text-purple-600">المجموع</div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-slate-700">
                        تقدم الهدف الشهري
                      </span>
                      <span className="text-sm font-bold text-slate-900">
                        75%
                      </span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                        style={{ width: "75%" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
