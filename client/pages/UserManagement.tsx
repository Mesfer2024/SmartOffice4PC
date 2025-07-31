import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Users,
  UserPlus,
  UserMinus,
  Shield,
  ShieldCheck,
  Settings,
  Eye,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Upload,
  Key,
  Lock,
  Unlock,
  CheckCircle,
  XCircle,
  Clock,
  MoreVertical,
  UserCheck,
  UserX,
  Building,
  Mail,
  Phone,
  Calendar,
  Activity,
  Star,
  AlertTriangle,
  Plus,
  Minus,
  BarChart3,
  TrendingUp,
  Globe,
  Sparkles,
  Layers,
  Database,
  Network,
  RefreshCw,
  FileText,
  Award,
  Target,
  Zap,
  Crown,
  Briefcase,
  HelpCircle,
  Info,
  Copy,
  Send,
  Archive,
  CircleDot,
  UserIcon,
  ChevronDown,
  ChevronRight,
  SortAsc,
  SortDesc,
  BookOpen,
  MessageSquare,
  Bell,
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: "active" | "inactive" | "suspended" | "pending";
  lastLogin: string;
  permissions: string[];
  department: string;
  joinDate: string;
  avatar?: string;
  sessionsCount: number;
  totalActions: number;
  rating: number;
  lastActivity: string;
  deviceCount: number;
  productivity: number;
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  level: "high" | "medium" | "low";
  color: string;
  isSystem: boolean;
  createdDate: string;
}

interface Department {
  id: string;
  name: string;
  userCount: number;
  manager: string;
  description: string;
  budget: string;
  projects: number;
  performance: number;
}

interface ActivityLog {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  type: "login" | "create" | "update" | "delete" | "security" | "system";
  severity: "low" | "medium" | "high";
  details?: string;
}

export default function UserManagement() {
  const [selectedTab, setSelectedTab] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRole, setSelectedRole] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [showAddUserDialog, setShowAddUserDialog] = useState(false);
  const [showAddRoleDialog, setShowAddRoleDialog] = useState(false);
  const [showUserDetails, setShowUserDetails] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [sortBy, setSortBy] = useState<{
    field: string;
    order: "asc" | "desc";
  }>({
    field: "name",
    order: "asc",
  });
  const [viewMode, setViewMode] = useState<"grid" | "table">("table");

  // Enhanced sample data
  const users: User[] = [
    {
      id: "1",
      name: "محمد بن خالد علي الخالد",
      email: "mohammed.alkhalid@gov.sa",
      phone: "+966501234567",
      role: "مدير النظام",
      status: "active",
      lastLogin: "منذ 5 دقائق",
      permissions: [
        "admin",
        "read",
        "write",
        "delete",
        "manage_users",
        "system_config",
      ],
      department: "الإدارة العامة",
      joinDate: "2024-01-15",
      avatar: "",
      sessionsCount: 245,
      totalActions: 1567,
      rating: 5,
      lastActivity: "تسجيل الدخول للنظام",
      deviceCount: 3,
      productivity: 98,
    },
    {
      id: "2",
      name: "فاطمة أحمد السالم",
      email: "fatima.alsalem@gov.sa",
      phone: "+966502345678",
      role: "محرر محتوى",
      status: "active",
      lastLogin: "منذ ساعتين",
      permissions: ["read", "write", "edit_content", "publish"],
      department: "المحتوى والإعلام",
      joinDate: "2024-02-20",
      avatar: "",
      sessionsCount: 156,
      totalActions: 892,
      rating: 4,
      lastActivity: "إنشاء مقال جديد",
      deviceCount: 2,
      productivity: 87,
    },
    {
      id: "3",
      name: "عبدالرحمن محمد النجار",
      email: "abdulrahman.alnajar@gov.sa",
      phone: "+966503456789",
      role: "مراجع",
      status: "active",
      lastLogin: "منذ يوم",
      permissions: ["read", "review", "approve"],
      department: "الجودة والمراجعة",
      joinDate: "2024-03-10",
      avatar: "",
      sessionsCount: 87,
      totalActions: 445,
      rating: 4,
      lastActivity: "مراجعة وثيقة",
      deviceCount: 1,
      productivity: 92,
    },
    {
      id: "4",
      name: "نورة عبدالله الزهراني",
      email: "noura.alzahrani@gov.sa",
      phone: "+966504567890",
      role: "منسق مشاريع",
      status: "inactive",
      lastLogin: "منذ أسبوع",
      permissions: ["read", "project_manage", "assign_tasks"],
      department: "إدارة المشاريع",
      joinDate: "2024-01-30",
      avatar: "",
      sessionsCount: 134,
      totalActions: 678,
      rating: 5,
      lastActivity: "تحديث حالة مشروع",
      deviceCount: 2,
      productivity: 78,
    },
    {
      id: "5",
      name: "أحمد سعد المطيري",
      email: "ahmed.almutairi@gov.sa",
      phone: "+966505678901",
      role: "محلل بيانات",
      status: "suspended",
      lastLogin: "منذ 3 أيام",
      permissions: ["read", "analyze", "export_data"],
      department: "البيانات والتحليل",
      joinDate: "2024-02-05",
      avatar: "",
      sessionsCount: 201,
      totalActions: 1024,
      rating: 3,
      lastActivity: "تصدير تقرير",
      deviceCount: 1,
      productivity: 65,
    },
    {
      id: "6",
      name: "سارة محمد القحطاني",
      email: "sarah.alqahtani@gov.sa",
      phone: "+966506789012",
      role: "منسق تقني",
      status: "pending",
      lastLogin: "لم يدخل بعد",
      permissions: ["read", "technical_support"],
      department: "الدعم التقني",
      joinDate: "2024-12-15",
      avatar: "",
      sessionsCount: 0,
      totalActions: 0,
      rating: 0,
      lastActivity: "في انتظار التفعيل",
      deviceCount: 0,
      productivity: 0,
    },
  ];

  const roles: Role[] = [
    {
      id: "1",
      name: "مدير النظام",
      description: "صلاحيات كاملة لإدارة النظام والمستخدمين والأم��ن",
      permissions: [
        "admin",
        "read",
        "write",
        "delete",
        "manage_users",
        "system_config",
        "security",
      ],
      userCount: 2,
      level: "high",
      color: "text-red-600 bg-red-50 border-red-200",
      isSystem: true,
      createdDate: "2024-01-01",
    },
    {
      id: "2",
      name: "محرر محتوى",
      description: "صلاحيات إ��شاء وتحرير ونشر المحتوى الرقمي",
      permissions: ["read", "write", "edit_content", "publish", "media_upload"],
      userCount: 8,
      level: "medium",
      color: "text-blue-600 bg-blue-50 border-blue-200",
      isSystem: false,
      createdDate: "2024-01-15",
    },
    {
      id: "3",
      name: "��راجع",
      description: "صلاحيات مراجعة والموافقة على المحتوى والعمليات",
      permissions: ["read", "review", "approve", "comment"],
      userCount: 5,
      level: "medium",
      color: "text-green-600 bg-green-50 border-green-200",
      isSystem: false,
      createdDate: "2024-01-20",
    },
    {
      id: "4",
      name: "منسق مشاريع",
      description: "إدارة وتنسيق المشاريع والمهام والفرق",
      permissions: [
        "read",
        "project_manage",
        "assign_tasks",
        "schedule",
        "report",
      ],
      userCount: 12,
      level: "medium",
      color: "text-purple-600 bg-purple-50 border-purple-200",
      isSystem: false,
      createdDate: "2024-02-01",
    },
    {
      id: "5",
      name: "محلل بيانات",
      description: "تحليل البي��نات وإنشاء التقارير والإحصائيات",
      permissions: ["read", "analyze", "export_data", "create_reports"],
      userCount: 6,
      level: "medium",
      color: "text-orange-600 bg-orange-50 border-orange-200",
      isSystem: false,
      createdDate: "2024-02-10",
    },
    {
      id: "6",
      name: "منسق تقني",
      description: "دعم تقني وصيانة الأنظمة والمعدات",
      permissions: ["read", "technical_support", "maintain_systems"],
      userCount: 4,
      level: "low",
      color: "text-indigo-600 bg-indigo-50 border-indigo-200",
      isSystem: false,
      createdDate: "2024-03-01",
    },
    {
      id: "7",
      name: "مستخدم عادي",
      description: "صلاحيات القراءة والوصول الأساسي ��لنظام",
      permissions: ["read"],
      userCount: 24,
      level: "low",
      color: "text-gray-600 bg-gray-50 border-gray-200",
      isSystem: true,
      createdDate: "2024-01-01",
    },
  ];

  const departments: Department[] = [
    {
      id: "1",
      name: "الإدارة العامة",
      userCount: 15,
      manager: "محمد بن خالد الخالد",
      description: "إد��رة العمليات الإدارية والتنسيق العام",
      budget: "2.5 مليون ريال",
      projects: 8,
      performance: 92,
    },
    {
      id: "2",
      name: "المحتوى والإعلام",
      userCount: 12,
      manager: "فاطمة أحمد السالم",
      description: "إنتاج وإدارة المحتوى الرقمي وال��علامي",
      budget: "1.8 مليون ريال",
      projects: 12,
      performance: 88,
    },
    {
      id: "3",
      name: "الجودة والمراجعة",
      userCount: 8,
      manager: "عبدالرحمن محمد النجار",
      description: "ضمان الجودة ومراجعة العمليات والمعايير",
      budget: "1.2 مليون ريال",
      projects: 6,
      performance: 95,
    },
    {
      id: "4",
      name: "إدارة المشاريع",
      userCount: 18,
      manager: "نورة عبدالله الزهراني",
      description: "تخطيط وتنفيذ ومتابعة المشاريع الاستراتيجية",
      budget: "4.2 مليون ريال",
      projects: 15,
      performance: 85,
    },
    {
      id: "5",
      name: "البيانات والتحليل",
      userCount: 10,
      manager: "أحمد سعد المطيري",
      description: "تحليل البيانات والإحصائيات وإعداد التقارير",
      budget: "1.5 مليون ريال",
      projects: 9,
      performance: 90,
    },
    {
      id: "6",
      name: "الدعم التقني",
      userCount: 7,
      manager: "سارة محمد القحطاني",
      description: "دع�� تقني وصيانة الأنظمة والمعدات",
      budget: "800 ألف ريال",
      projects: 4,
      performance: 87,
    },
  ];

  const activityLogs: ActivityLog[] = [
    {
      id: "1",
      user: "محمد بن خالد",
      action: "تسجيل دخول",
      target: "النظام الرئيسي",
      timestamp: "منذ 5 دقائق",
      type: "login",
      severity: "low",
    },
    {
      id: "2",
      user: "فاطمة أحمد",
      action: "إنشاء محتوى",
      target: "مقال جديد",
      timestamp: "من�� 15 دقيقة",
      type: "create",
      severity: "low",
    },
    {
      id: "3",
      user: "عبدالرحمن محمد",
      action: "مراجعة وموافقة",
      target: "وثيقة سياسة",
      timestamp: "منذ 30 دقيقة",
      type: "update",
      severity: "medium",
    },
    {
      id: "4",
      user: "أحمد سعد",
      action: "محاولة وصول مرفوضة",
      target: "قاعدة بيانات حساسة",
      timestamp: "منذ ساعة",
      type: "security",
      severity: "high",
    },
    {
      id: "5",
      user: "النظام",
      action: "نسخ احتياطي تلقائي",
      target: "قاعدة البيانات",
      timestamp: "منذ ساعتين",
      type: "system",
      severity: "low",
    },
  ];

  // Enhanced statistics
  const dashboardStats = [
    {
      title: "إجمالي المستخدمين",
      value: users.length.toString(),
      change: "+12.5%",
      trend: "up",
      icon: Users,
      color: "text-blue-600 bg-blue-50 border-blue-200",
      description: "المستخدمين المسجلين في النظام",
    },
    {
      title: "المس��خدمين النشطين",
      value: users.filter((u) => u.status === "active").length.toString(),
      change: "+8.2%",
      trend: "up",
      icon: UserCheck,
      color: "text-green-600 bg-green-50 border-green-200",
      description: "المستخدمين ��لنشطين حالياً",
    },
    {
      title: "في انتظار التف��يل",
      value: users.filter((u) => u.status === "pending").length.toString(),
      change: "+2",
      trend: "up",
      icon: Clock,
      color: "text-yellow-600 bg-yellow-50 border-yellow-200",
      description: "حسابات جديدة تحتاج موافقة",
    },
    {
      title: "المستخدمين الموقوفين",
      value: users.filter((u) => u.status === "suspended").length.toString(),
      change: "-1",
      trend: "down",
      icon: UserX,
      color: "text-red-600 bg-red-50 border-red-200",
      description: "حسابات موقوفة مؤقتاً",
    },
    {
      title: "الأدوار المحددة",
      value: roles.length.toString(),
      change: "+1",
      trend: "up",
      icon: Shield,
      color: "text-purple-600 bg-purple-50 border-purple-200",
      description: "أدوار وصلاحيات مختلفة",
    },
    {
      title: "الأقسام النشطة",
      value: departments.length.toString(),
      change: "0%",
      trend: "stable",
      icon: Building,
      color: "text-indigo-600 bg-indigo-50 border-indigo-200",
      description: "أقسام إدارية فعالة",
    },
    {
      title: "متو��ط الإنتاجية",
      value: "87%",
      change: "+3.2%",
      trend: "up",
      icon: TrendingUp,
      color: "text-emerald-600 bg-emerald-50 border-emerald-200",
      description: "متوسط إنتاجية المستخدمين",
    },
    {
      title: "تقييم الأمان",
      value: "A+",
      change: "ممتاز",
      trend: "up",
      icon: ShieldCheck,
      color: "text-cyan-600 bg-cyan-50 border-cyan-200",
      description: "مستوى أمان النظام",
    },
  ];

  const getStatusBadge = (status: User["status"]) => {
    switch (status) {
      case "active":
        return (
          <Badge className="bg-green-100 text-green-700 border-green-200">
            <CheckCircle className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
            نشط
          </Badge>
        );
      case "inactive":
        return (
          <Badge className="bg-gray-100 text-gray-700 border-gray-200">
            <Clock className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
            غير نشط
          </Badge>
        );
      case "suspended":
        return (
          <Badge className="bg-red-100 text-red-700 border-red-200">
            <XCircle className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
            موقوف
          </Badge>
        );
      case "pending":
        return (
          <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
            <Clock className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
            في انتظار التفعيل
          </Badge>
        );
    }
  };

  const getRoleLevel = (level: Role["level"]) => {
    switch (level) {
      case "high":
        return (
          <Badge className="bg-red-100 text-red-700 border-red-200">
            <Crown className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
            عالي
          </Badge>
        );
      case "medium":
        return (
          <Badge className="bg-yellow-100 text-yellow-700 border-yellow-200">
            <Shield className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
            متوسط
          </Badge>
        );
      case "low":
        return (
          <Badge className="bg-green-100 text-green-700 border-green-200">
            <ShieldCheck className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
            منخفض
          </Badge>
        );
    }
  };

  const getActivityIcon = (type: ActivityLog["type"]) => {
    switch (type) {
      case "login":
        return <UserCheck className="h-4 w-4 text-green-600" />;
      case "create":
        return <Plus className="h-4 w-4 text-blue-600" />;
      case "update":
        return <Edit className="h-4 w-4 text-yellow-600" />;
      case "delete":
        return <Trash2 className="h-4 w-4 text-red-600" />;
      case "security":
        return <Shield className="h-4 w-4 text-red-600" />;
      case "system":
        return <Settings className="h-4 w-4 text-gray-600" />;
      default:
        return <CircleDot className="h-4 w-4 text-gray-600" />;
    }
  };

  const getSeverityColor = (severity: ActivityLog["severity"]) => {
    switch (severity) {
      case "high":
        return "border-l-4 border-red-500 bg-red-50";
      case "medium":
        return "border-l-4 border-yellow-500 bg-yellow-50";
      default:
        return "border-l-4 border-green-500 bg-green-50";
    }
  };

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = !selectedRole || user.role === selectedRole;
    const matchesStatus = !selectedStatus || user.status === selectedStatus;
    const matchesDepartment =
      !selectedDepartment || user.department === selectedDepartment;

    return matchesSearch && matchesRole && matchesStatus && matchesDepartment;
  });

  const openUserDetails = (user: User) => {
    setSelectedUser(user);
    setShowUserDetails(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Modern Header - Redesigned */}
      <div className="relative bg-white border-b border-gray-200 shadow-lg">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50/50 via-purple-50/30 to-indigo-50/50"></div>
        <div className="relative">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between">
              {/* Left Section - Title and Description */}
              <div className="flex items-center gap-6">
                {/* Icon */}
                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Users className="h-8 w-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                    <UserCheck className="h-3 w-3 text-white" />
                  </div>
                </div>

                {/* Title and Description */}
                <div>
                  <h1 className="text-3xl font-bold text-blue-900 mb-2">
                    مركز إدارة المستخدمين
                  </h1>
                  <p className="text-gray-600 text-lg">
                    نظام متكامل لإدارة المستخدمين والأدوار والصلاحيات مع تحليلات
                    متقدمة
                  </p>
                </div>
              </div>

              {/* Right Section - Action Buttons */}
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-gray-300 hover:bg-gray-50"
                >
                  <Filter className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  فلاتر
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="border-gray-300 hover:bg-gray-50"
                >
                  <Download className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  تصدير البيانات
                </Button>

                <Button
                  onClick={() => setShowAddUserDialog(true)}
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6"
                >
                  <UserPlus className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  إضافة مستخدم جديد
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Section */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">النظام متصل</span>
            </div>
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-gray-600">
                آخر تحديث: منذ دقائق
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-purple-500" />
              <span className="text-sm text-gray-600">
                {users.length} مستخدم نشط
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="page-content-wrapper max-w-7xl mx-auto px-0 py-8">
        {/* Enhanced Tabs */}
        <Tabs
          value={selectedTab}
          onValueChange={setSelectedTab}
          className="space-y-8 px-6"
        >
          <TabsList className="grid w-full grid-cols-5 bg-white/70 backdrop-blur-sm shadow-lg border border-gray-200/50 h-14">
            <TabsTrigger
              value="dashboard"
              className="flex items-center gap-3 text-base"
            >
              <BarChart3 className="h-5 w-5" />
              <span>لوحة القيادة</span>
            </TabsTrigger>
            <TabsTrigger
              value="users"
              className="flex items-center gap-3 text-base"
            >
              <Users className="h-5 w-5" />
              <span>إدارة المستخدمين</span>
            </TabsTrigger>
            <TabsTrigger
              value="roles"
              className="flex items-center gap-3 text-base"
            >
              <Shield className="h-5 w-5" />
              <span>الأدوار والصلاحيات</span>
            </TabsTrigger>
            <TabsTrigger
              value="departments"
              className="flex items-center gap-3 text-base"
            >
              <Building className="h-5 w-5" />
              <span>الأقسام الإدارية</span>
            </TabsTrigger>
            <TabsTrigger
              value="activity"
              className="flex items-center gap-3 text-base"
            >
              <Activity className="h-5 w-5" />
              <span>سجل الأنشطة</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard" className="space-y-8">
            {/* Enhanced Statistics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {dashboardStats.map((stat, index) => (
                <Card
                  key={index}
                  className="bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.color} group-hover:scale-110 transition-transform duration-300`}
                      >
                        <stat.icon className="h-7 w-7" />
                      </div>
                      {stat.change !== "0%" && (
                        <Badge
                          variant={
                            stat.trend === "up"
                              ? "default"
                              : stat.trend === "down"
                                ? "destructive"
                                : "secondary"
                          }
                          className={`${
                            stat.trend === "up"
                              ? "bg-green-100 text-green-700 border-green-200"
                              : stat.trend === "down"
                                ? "bg-red-100 text-red-700 border-red-200"
                                : "bg-gray-100 text-gray-700 border-gray-200"
                          } text-sm px-3 py-1`}
                        >
                          {stat.change}
                        </Badge>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-600 mb-1">
                        {stat.title}
                      </p>
                      <p className="text-3xl font-bold text-gray-900 mb-2">
                        {stat.value}
                      </p>
                      <p className="text-xs text-gray-500">
                        {stat.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Enhanced User Activity Chart */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-gray-200/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <Activity className="h-6 w-6 text-blue-600" />
                    <span>المستخدمين الأكثر نشاطاً</span>
                    <Badge variant="outline">{users.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users
                      .sort((a, b) => b.totalActions - a.totalActions)
                      .slice(0, 6)
                      .map((user, index) => (
                        <div
                          key={user.id}
                          className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl hover:from-blue-50 hover:to-purple-50 transition-all duration-300 cursor-pointer"
                          onClick={() => openUserDetails(user)}
                        >
                          <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse">
                            <div className="relative">
                              <Avatar className="h-12 w-12 ring-2 ring-blue-200">
                                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold">
                                  {user.name.split(" ")[0][0]}
                                  {user.name.split(" ")[1]?.[0] || ""}
                                </AvatarFallback>
                              </Avatar>
                              <div className="absolute -top-1 -right-1 rtl:-left-1 rtl:-right-auto w-5 h-5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                                {index + 1}
                              </div>
                            </div>
                            <div>
                              <p className="font-semibold text-gray-900">
                                {user.name}
                              </p>
                              <p className="text-sm text-gray-600">
                                {user.department}
                              </p>
                              <p className="text-xs text-gray-500">
                                {user.lastActivity}
                              </p>
                            </div>
                          </div>
                          <div className="text-left">
                            <p className="text-2xl font-bold text-blue-600">
                              {user.totalActions.toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-500">إجراء</p>
                            <Badge className="bg-green-100 text-green-700 border-green-200 mt-1">
                              {user.productivity}% إنتاجية
                            </Badge>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              {/* Enhanced Department Performance */}
              <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-gray-200/50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <Building className="h-6 w-6 text-green-600" />
                    <span>أداء الأقسام ال��دارية</span>
                    <Badge variant="outline">{departments.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {departments.map((dept) => (
                      <div
                        key={dept.id}
                        className="p-4 border border-gray-200 rounded-xl bg-gradient-to-r from-white to-green-50 hover:shadow-md transition-all duration-300"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <p className="font-semibold text-gray-900">
                              {dept.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {dept.manager}
                            </p>
                          </div>
                          <Badge
                            className={`${
                              dept.performance >= 90
                                ? "bg-green-100 text-green-700 border-green-200"
                                : dept.performance >= 80
                                  ? "bg-yellow-100 text-yellow-700 border-yellow-200"
                                  : "bg-red-100 text-red-700 border-red-200"
                            }`}
                          >
                            {dept.performance}% أداء
                          </Badge>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">الم��ظفين</p>
                            <p className="font-bold text-blue-600">
                              {dept.userCount}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500">المشاريع</p>
                            <p className="font-bold text-purple-600">
                              {dept.projects}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-500">الميزانية</p>
                            <p className="font-bold text-green-600">
                              {dept.budget}
                            </p>
                          </div>
                        </div>
                        <div className="mt-3">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                dept.performance >= 90
                                  ? "bg-green-500"
                                  : dept.performance >= 80
                                    ? "bg-yellow-500"
                                    : "bg-red-500"
                              }`}
                              style={{ width: `${dept.performance}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Recent Activities */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-gray-200/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Clock className="h-6 w-6 text-purple-600" />
                  <span>آخر الأنشطة والأحداث</span>
                  <Badge variant="outline">مباشر</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activityLogs.slice(0, 8).map((activity) => (
                    <div
                      key={activity.id}
                      className={`flex items-center space-x-4 space-x-reverse rtl:space-x-reverse p-4 hover:bg-gray-50 rounded-xl transition-all duration-300 ${getSeverityColor(activity.severity)}`}
                    >
                      <div className="flex-shrink-0">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">
                          <span className="font-bold">{activity.user}</span>{" "}
                          {activity.action}
                        </p>
                        <p className="text-sm text-gray-600">
                          {activity.target}
                        </p>
                        <p className="text-xs text-gray-500">
                          {activity.timestamp}
                        </p>
                      </div>
                      <Badge
                        className={`${
                          activity.severity === "high"
                            ? "bg-red-100 text-red-700 border-red-200"
                            : activity.severity === "medium"
                              ? "bg-yellow-100 text-yellow-700 border-yellow-200"
                              : "bg-green-100 text-green-700 border-green-200"
                        }`}
                      >
                        {activity.severity === "high"
                          ? "عالي"
                          : activity.severity === "medium"
                            ? "متوسط"
                            : "منخفض"}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Management Tab */}
          <TabsContent value="users" className="space-y-6">
            {/* Enhanced Filters */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-gray-200/50">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Filter className="h-5 w-5 text-gray-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      تصفية وبحث المستخدمين
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant={viewMode === "table" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("table")}
                    >
                      جدول
                    </Button>
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setViewMode("grid")}
                    >
                      شبكة
                    </Button>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 rtl:right-3 rtl:left-auto top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      placeholder="البحث عن مستخدم..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-12 text-base"
                    />
                  </div>
                  <Select value={selectedRole} onValueChange={setSelectedRole}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="جميع الأدوار" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">جميع الأدوار</SelectItem>
                      {roles.map((role) => (
                        <SelectItem key={role.id} value={role.name}>
                          <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            {role.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Select
                    value={selectedStatus}
                    onValueChange={setSelectedStatus}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="جميع الحالات" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">جميع الحالات</SelectItem>
                      <SelectItem value="active">نشط</SelectItem>
                      <SelectItem value="inactive">غير نشط</SelectItem>
                      <SelectItem value="suspended">موقوف</SelectItem>
                      <SelectItem value="pending">في انتظار التفعيل</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select
                    value={selectedDepartment}
                    onValueChange={setSelectedDepartment}
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="جميع الأقسام" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">جميع الأقسام</SelectItem>
                      {departments.map((dept) => (
                        <SelectItem key={dept.id} value={dept.name}>
                          <div className="flex items-center gap-2">
                            <Building className="h-4 w-4" />
                            {dept.name}
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Button className="h-12" variant="outline">
                    <RefreshCw className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                    إعادة تعيين
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Users Display */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-gray-200/50">
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-xl">
                  <div className="flex items-center gap-3">
                    <Users className="h-6 w-6 text-blue-600" />
                    <span>قائمة المستخدمين</span>
                    <Badge className="bg-blue-100 text-blue-700 border-blue-200">
                      {filteredUsers.length} مستخدم
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                      استيراد
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                      تصدير
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {viewMode === "grid" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredUsers.map((user) => (
                      <Card
                        key={user.id}
                        className="bg-gradient-to-r from-white to-gray-50 hover:shadow-lg transition-all duration-300 cursor-pointer border border-gray-200/50"
                        onClick={() => openUserDetails(user)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse mb-4">
                            <Avatar className="h-16 w-16 ring-2 ring-blue-200">
                              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg font-bold">
                                {user.name.split(" ")[0][0]}
                                {user.name.split(" ")[1]?.[0] || ""}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="font-bold text-gray-900 truncate">
                                {user.name}
                              </p>
                              <p className="text-sm text-gray-600 truncate">
                                {user.email}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                {getStatusBadge(user.status)}
                              </div>
                            </div>
                          </div>
                          <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">الدور:</span>
                              <Badge variant="outline">{user.role}</Badge>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">القس��:</span>
                              <span className="font-medium">
                                {user.department}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">آخر دخول:</span>
                              <span className="font-medium">
                                {user.lastLogin}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span className="text-gray-600">الإنتاجية:</span>
                              <Badge className="bg-green-100 text-green-700 border-green-200">
                                {user.productivity}%
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-4 text-right text-sm font-medium text-gray-500 uppercase tracking-wider">
                            المستخدم
                          </th>
                          <th className="px-6 py-4 text-right text-sm font-medium text-gray-500 uppercase tracking-wider">
                            الدور والقسم
                          </th>
                          <th className="px-6 py-4 text-right text-sm font-medium text-gray-500 uppercase tracking-wider">
                            الحالة
                          </th>
                          <th className="px-6 py-4 text-right text-sm font-medium text-gray-500 uppercase tracking-wider">
                            النشاط
                          </th>
                          <th className="px-6 py-4 text-right text-sm font-medium text-gray-500 uppercase tracking-wider">
                            الأداء
                          </th>
                          <th className="px-6 py-4 text-right text-sm font-medium text-gray-500 uppercase tracking-wider">
                            الإجراءات
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredUsers.map((user) => (
                          <tr
                            key={user.id}
                            className="hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
                            onClick={() => openUserDetails(user)}
                          >
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse">
                                <Avatar className="h-12 w-12 ring-2 ring-blue-200">
                                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold">
                                    {user.name.split(" ")[0][0]}
                                    {user.name.split(" ")[1]?.[0] || ""}
                                  </AvatarFallback>
                                </Avatar>
                                <div>
                                  <p className="font-semibold text-gray-900">
                                    {user.name}
                                  </p>
                                  <p className="text-sm text-gray-600">
                                    {user.email}
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    {user.phone}
                                  </p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div>
                                <Badge variant="outline" className="mb-2">
                                  {user.role}
                                </Badge>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Building className="h-4 w-4" />
                                  {user.department}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="space-y-2">
                                {getStatusBadge(user.status)}
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                  <Clock className="h-4 w-4" />
                                  {user.lastLogin}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="space-y-2">
                                <div className="text-sm">
                                  <span className="font-bold text-blue-600">
                                    {user.totalActions}
                                  </span>
                                  <span className="text-gray-500 mr-1">
                                    إجراء
                                  </span>
                                </div>
                                <div className="text-sm">
                                  <span className="font-bold text-green-600">
                                    {user.sessionsCount}
                                  </span>
                                  <span className="text-gray-500 mr-1">
                                    جلسة
                                  </span>
                                </div>
                                <div className="text-xs text-gray-500">
                                  {user.lastActivity}
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="space-y-2">
                                <div className="flex items-center space-x-1 space-x-reverse rtl:space-x-reverse">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`h-4 w-4 ${
                                        i < user.rating
                                          ? "text-yellow-400 fill-current"
                                          : "text-gray-300"
                                      }`}
                                    />
                                  ))}
                                </div>
                                <Badge className="bg-green-100 text-green-700 border-green-200">
                                  {user.productivity}% إنتاجية
                                </Badge>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                  align="end"
                                  className="w-48"
                                >
                                  <DropdownMenuItem
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      openUserDetails(user);
                                    }}
                                  >
                                    <Eye className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                                    عرض التفاصيل الكاملة
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Edit className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                                    تعديل البيانات
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Key className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                                    إعادة تعيين كلمة المرور
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Send className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                                    إرسال رسالة
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  {user.status === "active" ? (
                                    <DropdownMenuItem
                                      className="text-red-600"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <Lock className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                                      إيقاف المستخدم
                                    </DropdownMenuItem>
                                  ) : (
                                    <DropdownMenuItem
                                      className="text-green-600"
                                      onClick={(e) => e.stopPropagation()}
                                    >
                                      <Unlock className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                                      تفعيل ال��ستخدم
                                    </DropdownMenuItem>
                                  )}
                                  <DropdownMenuItem
                                    className="text-red-600"
                                    onClick={(e) => e.stopPropagation()}
                                  >
                                    <Trash2 className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                                    حذف المستخدم
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Roles Tab */}
          <TabsContent value="roles" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  إدارة الأدوار والصلاحيات
                </h2>
                <p className="text-gray-600 mt-1">
                  تحكم كامل في أدوار المستخدمين وصلاحياتهم
                </p>
              </div>
              <Button
                onClick={() => setShowAddRoleDialog(true)}
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 shadow-lg"
              >
                <Plus className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                إضافة دور جديد
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {roles.map((role) => (
                <Card
                  key={role.id}
                  className={`${role.color} bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 border-2 group`}
                >
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center ${role.color} group-hover:scale-110 transition-transform duration-300`}
                        >
                          <Shield className="h-6 w-6" />
                        </div>
                        <div>
                          <span className="text-lg">{role.name}</span>
                          {role.isSystem && (
                            <Badge className="bg-gray-100 text-gray-700 border-gray-200 mr-2">
                              <Crown className="h-3 w-3 ml-1 rtl:mr-1 rtl:ml-0" />
                              نظام
                            </Badge>
                          )}
                        </div>
                      </div>
                      {getRoleLevel(role.level)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                      {role.description}
                    </p>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">
                          عدد المستخدمين:
                        </span>
                        <Badge variant="outline" className="text-lg px-3 py-1">
                          {role.userCount}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-600">
                          تاريخ الإنشاء:
                        </span>
                        <span className="text-sm font-medium">
                          {new Date(role.createdDate).toLocaleDateString(
                            "ar-SA",
                          )}
                        </span>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-600 mb-2">
                          الصلاحيات ({role.permissions.length}):
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {role.permissions.slice(0, 4).map((permission) => (
                            <Badge
                              key={permission}
                              variant="secondary"
                              className="text-xs px-2 py-1"
                            >
                              {permission}
                            </Badge>
                          ))}
                          {role.permissions.length > 4 && (
                            <Badge
                              variant="secondary"
                              className="text-xs px-2 py-1"
                            >
                              +{role.permissions.length - 4} أخرى
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2 pt-6 border-t border-gray-200 mt-6">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                        عرض
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="flex-1"
                        disabled={role.isSystem}
                      >
                        <Edit className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                        تعديل
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={role.isSystem}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Enhanced Departments Tab */}
          <TabsContent value="departments" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  إدارة الأقسام ال��دارية
                </h2>
                <p className="text-gray-600 mt-1">
                  نظرة شاملة على الهيكل التنظيمي والأقسام
                </p>
              </div>
              <Button
                size="lg"
                className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 shadow-lg"
              >
                <Plus className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                إضافة قسم جديد
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {departments.map((dept) => (
                <Card
                  key={dept.id}
                  className="bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200/50 group"
                >
                  <CardHeader>
                    <CardTitle className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <Building className="h-8 w-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900">
                          {dept.name}
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                          {dept.description}
                        </p>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Users className="h-4 w-4 text-blue-600" />
                            <span className="text-sm font-medium text-blue-800">
                              الموظفين
                            </span>
                          </div>
                          <p className="text-2xl font-bold text-blue-600">
                            {dept.userCount}
                          </p>
                        </div>
                        <div className="p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Briefcase className="h-4 w-4 text-purple-600" />
                            <span className="text-sm font-medium text-purple-800">
                              المشاريع
                            </span>
                          </div>
                          <p className="text-2xl font-bold text-purple-600">
                            {dept.projects}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600">
                            مدير القسم:
                          </span>
                          <span className="text-sm font-bold text-blue-600">
                            {dept.manager}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600">
                            الميزانية:
                          </span>
                          <span className="text-sm font-bold text-green-600">
                            {dept.budget}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium text-gray-600">
                            م��توى الأداء:
                          </span>
                          <Badge
                            className={`${
                              dept.performance >= 90
                                ? "bg-green-100 text-green-700 border-green-200"
                                : dept.performance >= 80
                                  ? "bg-yellow-100 text-yellow-700 border-yellow-200"
                                  : "bg-red-100 text-red-700 border-red-200"
                            } px-3 py-1`}
                          >
                            {dept.performance}% ممتاز
                          </Badge>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-600">
                            مؤشر الأداء الإجمالي
                          </span>
                          <span className="font-bold">{dept.performance}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                          <div
                            className={`h-3 rounded-full transition-all duration-500 ${
                              dept.performance >= 90
                                ? "bg-gradient-to-r from-green-500 to-emerald-500"
                                : dept.performance >= 80
                                  ? "bg-gradient-to-r from-yellow-500 to-orange-500"
                                  : "bg-gradient-to-r from-red-500 to-pink-500"
                            }`}
                            style={{ width: `${dept.performance}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            <Users className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                            عرض الموظفين
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            <BarChart3 className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                            التقارير
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Enhanced Activity Log Tab */}
          <TabsContent value="activity" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">
                  سجل الأنشطة والأحداث
                </h2>
                <p className="text-gray-600 mt-1">
                  مراقبة شاملة لجميع أنشطة النظام والمست��دمين
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="lg">
                  <RefreshCw className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  تحديث
                </Button>
                <Button variant="outline" size="lg">
                  <Download className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  تصدير السجل
                </Button>
              </div>
            </div>

            <Card className="bg-white/90 backdrop-blur-sm shadow-lg border border-gray-200/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Activity className="h-6 w-6 text-purple-600" />
                  <span>الأنشطة الحديثة</span>
                  <Badge className="bg-purple-100 text-purple-700 border-purple-200">
                    مباشر
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activityLogs.map((activity) => (
                    <div
                      key={activity.id}
                      className={`flex items-center space-x-4 space-x-reverse rtl:space-x-reverse p-4 hover:bg-gray-50 rounded-xl transition-all duration-300 ${getSeverityColor(activity.severity)}`}
                    >
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-md">
                        {getActivityIcon(activity.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-sm font-bold text-gray-900">
                            {activity.user}
                          </p>
                          <Badge
                            className={`${
                              activity.severity === "high"
                                ? "bg-red-100 text-red-700 border-red-200"
                                : activity.severity === "medium"
                                  ? "bg-yellow-100 text-yellow-700 border-yellow-200"
                                  : "bg-green-100 text-green-700 border-green-200"
                            }`}
                          >
                            {activity.severity === "high"
                              ? "أولوية عالية"
                              : activity.severity === "medium"
                                ? "أولوية متوسطة"
                                : "أولوية منخفضة"}
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-700 font-medium">
                          {activity.action} - {activity.target}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {activity.timestamp}
                        </p>
                        {activity.details && (
                          <p className="text-xs text-gray-600 mt-1 bg-gray-100 p-2 rounded">
                            {activity.details}
                          </p>
                        )}
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Enhanced Add User Dialog */}
      <Dialog open={showAddUserDialog} onOpenChange={setShowAddUserDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <UserPlus className="h-6 w-6 text-blue-600" />
              <span>إضافة مستخدم جديد</span>
            </DialogTitle>
            <DialogDescription className="text-base">
              قم بإدخال بيانات المستخدم الجديد بعناية وتحديد الصلاحيات والأدوار
              المناسبة
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-6">
            {/* Personal Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">الاسم الكامل *</Label>
                <Input placeholder="أدخل ��لاسم الكامل" className="mt-2 h-12" />
              </div>
              <div>
                <Label className="text-base font-medium">
                  البريد الإلكتروني *
                </Label>
                <Input placeholder="example@gov.sa" className="mt-2 h-12" />
              </div>
              <div>
                <Label className="text-base font-medium">رقم ال��اتف</Label>
                <Input placeholder="+966501234567" className="mt-2 h-12" />
              </div>
              <div>
                <Label className="text-base font-medium">الرقم الوظيفي</Label>
                <Input placeholder="أدخل الرقم الوظيفي" className="mt-2 h-12" />
              </div>
            </div>

            {/* Organization Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">القسم الإداري *</Label>
                <Select>
                  <SelectTrigger className="mt-2 h-12">
                    <SelectValue placeholder="اختر ا��قسم الإداري" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.id}>
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4" />
                          {dept.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-base font-medium">الدور الوظيفي *</Label>
                <Select>
                  <SelectTrigger className="mt-2 h-12">
                    <SelectValue placeholder="اختر الدور الوظيفي" />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map((role) => (
                      <SelectItem key={role.id} value={role.id}>
                        <div className="flex items-center gap-2">
                          <Shield className="h-4 w-4" />
                          {role.name}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Security Settings */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                إعدادات الأمان
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-base font-medium">
                    كلمة المرور المؤقتة *
                  </Label>
                  <Input
                    type="password"
                    placeholder="أدخل كلمة مرور قوية"
                    className="mt-2 h-12"
                  />
                </div>
                <div>
                  <Label className="text-base font-medium">
                    تأكيد كلمة المرور *
                  </Label>
                  <Input
                    type="password"
                    placeholder="أعد إدخال كلمة المرور"
                    className="mt-2 h-12"
                  />
                </div>
              </div>
            </div>

            {/* Permissions */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">
                إعدادات إضافية
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">إرسال بريد ترحيبي</p>
                    <p className="text-sm text-gray-600">
                      إرسال رسالة ترحيب مع تفاصيل الحساب
                    </p>
                  </div>
                  <Switch />
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">تفعيل فوري</p>
                    <p className="text-sm text-gray-600">
                      تفعيل الحساب فور الإنشاء
                    </p>
                  </div>
                  <Switch />
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-4 pt-6 border-t">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowAddUserDialog(false)}
            >
              إلغاء العملية
            </Button>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 px-8"
            >
              إنشاء الم��تخدم
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced Add Role Dialog */}
      <Dialog open={showAddRoleDialog} onOpenChange={setShowAddRoleDialog}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <Shield className="h-6 w-6 text-purple-600" />
              <span>إضافة دور جديد</span>
            </DialogTitle>
            <DialogDescription className="text-base">
              قم بإنشاء دور جديد مع تحديد الصلاحيات والمستويات المناسبة
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label className="text-base font-medium">اسم الدور *</Label>
                <Input placeholder="أدخل اسم الدور" className="mt-2 h-12" />
              </div>
              <div>
                <Label className="text-base font-medium">
                  مستوى الصلاحية *
                </Label>
                <Select>
                  <SelectTrigger className="mt-2 h-12">
                    <SelectValue placeholder="اختر مستوى الصلاحية" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">
                      <div className="flex items-center gap-2">
                        <Crown className="h-4 w-4 text-red-600" />
                        <span>عالي - صلاحيات شاملة</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="medium">
                      <div className="flex items-center gap-2">
                        <Shield className="h-4 w-4 text-yellow-600" />
                        <span>متوسط - صلاحيات محدودة</span>
                      </div>
                    </SelectItem>
                    <SelectItem value="low">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-green-600" />
                        <span>منخفض - صلاحيات أساسية</span>
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label className="text-base font-medium">وصف الدور *</Label>
              <Textarea
                placeholder="أدخل وصف مفصل للدور ومسؤولياته..."
                className="mt-2 min-h-[100px]"
              />
            </div>
            <div>
              <Label className="text-base font-medium">
                الصلاحيات والأذونات
              </Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4 p-6 border rounded-lg bg-gray-50">
                {[
                  {
                    key: "read",
                    name: "قراءة البيانات",
                    desc: "عرض والوصول للمحتوى",
                  },
                  {
                    key: "write",
                    name: "كتابة البيانات",
                    desc: "إنشاء وتعديل المحتوى",
                  },
                  {
                    key: "delete",
                    name: "حذف البيانات",
                    desc: "حذف المحتوى والملفات",
                  },
                  {
                    key: "admin",
                    name: "إدارة النظام",
                    desc: "صلاحيات إدارية كاملة",
                  },
                  {
                    key: "manage_users",
                    name: "إدارة المستخدمين",
                    desc: "إضافة وتعديل المستخدمين",
                  },
                  {
                    key: "export_data",
                    name: "تصدير البيانات",
                    desc: "تصدير وتحميل التقار��ر",
                  },
                ].map((permission) => (
                  <div
                    key={permission.key}
                    className="flex items-start gap-3 p-3 bg-white rounded border"
                  >
                    <Switch className="mt-1" />
                    <div>
                      <Label className="text-sm font-medium">
                        {permission.name}
                      </Label>
                      <p className="text-xs text-gray-600 mt-1">
                        {permission.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-4 pt-6 border-t">
            <Button
              variant="outline"
              size="lg"
              onClick={() => setShowAddRoleDialog(false)}
            >
              إلغاء العملية
            </Button>
            <Button
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-indigo-600 px-8"
            >
              إنشاء الدور
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Enhanced User Details Dialog */}
      <Dialog open={showUserDetails} onOpenChange={setShowUserDetails}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
          {selectedUser && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-4 text-2xl">
                  <Avatar className="h-16 w-16 ring-4 ring-blue-200">
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg font-bold">
                      {selectedUser.name.split(" ")[0][0]}
                      {selectedUser.name.split(" ")[1]?.[0] || ""}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <span>{selectedUser.name}</span>
                    <div className="flex items-center gap-2 mt-2">
                      {getStatusBadge(selectedUser.status)}
                      <Badge variant="outline">{selectedUser.role}</Badge>
                    </div>
                  </div>
                </DialogTitle>
              </DialogHeader>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-6">
                {/* Left Column */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <UserIcon className="h-5 w-5 text-blue-600" />
                        المعلومات الشخصية
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label className="text-sm text-gray-600">
                            البريد الإلكتروني
                          </Label>
                          <p className="font-medium">{selectedUser.email}</p>
                        </div>
                        <div>
                          <Label className="text-sm text-gray-600">
                            رقم الهاتف
                          </Label>
                          <p className="font-medium">{selectedUser.phone}</p>
                        </div>
                        <div>
                          <Label className="text-sm text-gray-600">
                            تاريخ الانضمام
                          </Label>
                          <p className="font-medium">
                            {new Date(selectedUser.joinDate).toLocaleDateString(
                              "ar-SA",
                            )}
                          </p>
                        </div>
                        <div>
                          <Label className="text-sm text-gray-600">
                            آخر دخول
                          </Label>
                          <p className="font-medium">
                            {selectedUser.lastLogin}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5 text-green-600" />
                        إحصائيات الأداء
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-blue-50 rounded-lg">
                          <p className="text-2xl font-bold text-blue-600">
                            {selectedUser.totalActions}
                          </p>
                          <p className="text-sm text-blue-700">
                            إجمالي الإجراءات
                          </p>
                        </div>
                        <div className="text-center p-4 bg-green-50 rounded-lg">
                          <p className="text-2xl font-bold text-green-600">
                            {selectedUser.sessionsCount}
                          </p>
                          <p className="text-sm text-green-700">عدد الجلسات</p>
                        </div>
                        <div className="text-center p-4 bg-purple-50 rounded-lg">
                          <p className="text-2xl font-bold text-purple-600">
                            {selectedUser.deviceCount}
                          </p>
                          <p className="text-sm text-purple-700">
                            الأجهزة المتصلة
                          </p>
                        </div>
                        <div className="text-center p-4 bg-orange-50 rounded-lg">
                          <p className="text-2xl font-bold text-orange-600">
                            {selectedUser.productivity}%
                          </p>
                          <p className="text-sm text-orange-700">
                            مستوى الإنتاجية
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Building className="h-5 w-5 text-indigo-600" />
                        المعلومات الوظيفية
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label className="text-sm text-gray-600">
                          القسم الإداري
                        </Label>
                        <p className="font-medium">{selectedUser.department}</p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">
                          الدور الوظيفي
                        </Label>
                        <p className="font-medium">{selectedUser.role}</p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">
                          آخر نشاط
                        </Label>
                        <p className="font-medium">
                          {selectedUser.lastActivity}
                        </p>
                      </div>
                      <div>
                        <Label className="text-sm text-gray-600">
                          التقييم العام
                        </Label>
                        <div className="flex items-center space-x-1 space-x-reverse rtl:space-x-reverse">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-5 w-5 ${
                                i < selectedUser.rating
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="mr-2 text-sm font-medium">
                            ({selectedUser.rating}/5)
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5 text-red-600" />
                        الصلاحيات والأذونات
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {selectedUser.permissions.map((permission) => (
                          <Badge
                            key={permission}
                            variant="outline"
                            className="px-3 py-1"
                          >
                            {permission}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              <div className="flex justify-end gap-4 pt-6 border-t">
                <Button variant="outline" size="lg">
                  <Send className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  إرسال رسالة
                </Button>
                <Button variant="outline" size="lg">
                  <Edit className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
                  تعديل البيانات
                </Button>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  حفظ ��لتغييرات
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
