// تم مسح الذاكرة المؤقتة: ${new Date().toISOString()}
import React, { useState } from 'react';
import {
  Users, UserPlus, Search, Filter, Edit3, Trash2, Save, X,
  Shield, Key, Eye, EyeOff, Mail, Phone, Calendar, Building,
  CheckCircle, XCircle, AlertTriangle, Settings, MoreHorizontal,
  User, Crown, UserCheck, FileText, Mic, Languages, Copy,
  Grid3X3, Target, BarChart3, Cpu, Database, Download, Upload
} from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  role: 'admin' | 'manager' | 'user';
  status: 'active' | 'inactive' | 'suspended';
  lastLogin: string;
  permissions: string[];
}

interface Department {
  id: string;
  name: string;
  permissions: string[];
  userCount: number;
}

export default function UserManagement() {
  const [activeTab, setActiveTab] = useState('users');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showAddUser, setShowAddUser] = useState(false);
  const [showPermissions, setShowPermissions] = useState<string | null>(null);
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // الخدمات المتاحة في النظام
  const availableServices = [
    { id: 'speech-to-text', name: 'تحويل الصوت إلى نص', icon: Mic, category: 'processing' },
    { id: 'translation', name: 'الترجمة', icon: Languages, category: 'processing' },
    { id: 'summarization', name: 'التلخيص', icon: Copy, category: 'processing' },
    { id: 'ocr', name: 'تحويل الصور إلى نص', icon: FileText, category: 'processing' },
    { id: 'grammar-check', name: 'المدقق اللغوي', icon: FileText, category: 'processing' },
    { id: 'content-generation', name: 'إنتاج المحتوى', icon: Copy, category: 'processing' },
    { id: 'entity-recognition', name: 'التعرف على الكيانات', icon: Search, category: 'processing' },
    { id: 'smart-classification', name: 'التصنيف الذكي', icon: Grid3X3, category: 'processing' },
    { id: 'analytics', name: 'التحليلات والتقارير', icon: BarChart3, category: 'management' },
    { id: 'user-management', name: 'إدارة المستخدمين', icon: Users, category: 'management' },
    { id: 'settings', name: 'الإعدادات', icon: Settings, category: 'management' },
    { id: 'backup', name: 'النسخ الاحتياطي', icon: Database, category: 'management' }
  ];

  // بيانات وهمية للمستخدمين
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      name: 'أحمد محمد',
      email: 'ahmed@gov.sa',
      phone: '+966501234567',
      department: 'dept1',
      role: 'admin',
      status: 'active',
      lastLogin: '2024-01-15',
      permissions: ['speech-to-text', 'translation', 'summarization', 'analytics', 'user-management', 'settings']
    },
    {
      id: '2',
      name: 'فاطمة عبدالله',
      email: 'fatima@gov.sa',
      phone: '+966507654321',
      department: 'dept2',
      role: 'manager',
      status: 'active',
      lastLogin: '2024-01-14',
      permissions: ['speech-to-text', 'translation', 'ocr', 'analytics']
    },
    {
      id: '3',
      name: 'محمد العتيبي',
      email: 'mohammed@gov.sa',
      phone: '+966502345678',
      department: 'dept1',
      role: 'user',
      status: 'active',
      lastLogin: '2024-01-13',
      permissions: ['translation', 'summarization']
    },
    {
      id: '4',
      name: 'نورا السعيد',
      email: 'nora@gov.sa',
      phone: '+966509876543',
      department: 'dept3',
      role: 'user',
      status: 'inactive',
      lastLogin: '2024-01-10',
      permissions: ['speech-to-text', 'ocr']
    }
  ]);

  // الوحدات الإدارية
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: 'dept1',
      name: 'إدارة تقنية المعلومات',
      permissions: ['speech-to-text', 'translation', 'summarization', 'ocr', 'analytics'],
      userCount: 15
    },
    {
      id: 'dept2',
      name: 'إدارة الموارد البشرية',
      permissions: ['translation', 'summarization', 'content-generation'],
      userCount: 8
    },
    {
      id: 'dept3',
      name: 'إدارة الشؤون الإدارية',
      permissions: ['ocr', 'smart-classification', 'entity-recognition'],
      userCount: 12
    }
  ]);

  const roles = [
    { id: 'admin', name: 'مدير النظام', color: 'red', icon: Crown },
    { id: 'manager', name: 'مدير', color: 'blue', icon: UserCheck },
    { id: 'user', name: 'مستخدم', color: 'green', icon: User }
  ];

  const statuses = [
    { id: 'active', name: 'نشط', color: 'green' },
    { id: 'inactive', name: 'غير نشط', color: 'gray' },
    { id: 'suspended', name: 'معلق', color: 'red' }
  ];

  const getDepartmentName = (deptId: string) => {
    return departments.find(d => d.id === deptId)?.name || 'غير محدد';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'inactive': return <XCircle className="h-4 w-4 text-gray-600" />;
      case 'suspended': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return null;
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === 'all' || user.role === filterRole;
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleUserPermissionToggle = (userId: string, serviceId: string) => {
    setUsers(prev => prev.map(user => {
      if (user.id === userId) {
        const newPermissions = user.permissions.includes(serviceId)
          ? user.permissions.filter(p => p !== serviceId)
          : [...user.permissions, serviceId];
        return { ...user, permissions: newPermissions };
      }
      return user;
    }));
  };

  const handleDepartmentPermissionToggle = (deptId: string, serviceId: string) => {
    setDepartments(prev => prev.map(dept => {
      if (dept.id === deptId) {
        const newPermissions = dept.permissions.includes(serviceId)
          ? dept.permissions.filter(p => p !== serviceId)
          : [...dept.permissions, serviceId];
        
        // تطبيق التغيير على جميع المستخدمين في هذه الوحدة
        setUsers(prevUsers => prevUsers.map(user => {
          if (user.department === deptId) {
            return { ...user, permissions: newPermissions };
          }
          return user;
        }));
        
        return { ...dept, permissions: newPermissions };
      }
      return dept;
    }));
  };

  const ServicePermissionRow = ({ service, hasPermission, onToggle, disabled = false }: {
    service: typeof availableServices[0];
    hasPermission: boolean;
    onToggle: () => void;
    disabled?: boolean;
  }) => (
    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${hasPermission ? 'bg-green-100' : 'bg-gray-100'}`}>
          <service.icon className={`h-4 w-4 ${hasPermission ? 'text-green-600' : 'text-gray-400'}`} />
        </div>
        <div>
          <p className="font-medium text-gray-900">{service.name}</p>
          <p className="text-xs text-gray-500">{service.category === 'processing' ? 'خدمة معالجة' : 'خدمة إدارية'}</p>
        </div>
      </div>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={hasPermission}
          onChange={onToggle}
          disabled={disabled}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600 peer-disabled:opacity-50 peer-disabled:cursor-not-allowed"></div>
      </label>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* العنوان الرئيسي */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">👥 إدارة المستخدمين - تم التحديث بنجاح 👥</h1>
              <p className="text-gray-600">إدارة المستخدمين والصلاحيات والوحدات الإدارية • آخر تحديث: الآن</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowAddUser(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <UserPlus className="h-4 w-4 ml-2 inline" />
                إضافة مستخدم
              </button>
            </div>
          </div>
        </div>

        {/* التبويبات */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 space-x-reverse px-6">
              <button
                onClick={() => setActiveTab('users')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'users'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Users className="h-4 w-4 ml-2 inline" />
                المستخدمين ({users.length})
              </button>
              <button
                onClick={() => setActiveTab('departments')}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'departments'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Building className="h-4 w-4 ml-2 inline" />
                الوحدات الإدارية ({departments.length})
              </button>
            </nav>
          </div>

          {/* الفلاتر والبحث */}
          <div className="p-6 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="البحث عن مستخدم..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pr-10 pl-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">جميع الأدوار</option>
                {roles.map(role => (
                  <option key={role.id} value={role.id}>{role.name}</option>
                ))}
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">جميع الحالات</option>
                {statuses.map(status => (
                  <option key={status.id} value={status.id}>{status.name}</option>
                ))}
              </select>
              <div className="flex gap-2">
                <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <Filter className="h-4 w-4" />
                </button>
                <button className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                  <Download className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* محتوى التبويبات */}
          <div className="p-6">
            {/* تبويب المستخدمين */}
            {activeTab === 'users' && (
              <div className="space-y-4">
                {filteredUsers.map(user => (
                  <div key={user.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                            <User className="h-6 w-6 text-blue-600" />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h3 className="font-semibold text-gray-900">{user.name}</h3>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium bg-${roles.find(r => r.id === user.role)?.color}-100 text-${roles.find(r => r.id === user.role)?.color}-800`}>
                              {roles.find(r => r.id === user.role)?.name}
                            </span>
                            <div className="flex items-center gap-1">
                              {getStatusIcon(user.status)}
                              <span className="text-xs text-gray-500">
                                {statuses.find(s => s.id === user.status)?.name}
                              </span>
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-2">
                              <Mail className="h-4 w-4" />
                              {user.email}
                            </div>
                            <div className="flex items-center gap-2">
                              <Building className="h-4 w-4" />
                              {getDepartmentName(user.department)}
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4" />
                              آخر دخول: {user.lastLogin}
                            </div>
                          </div>
                          <div className="mt-2">
                            <p className="text-xs text-gray-500">
                              الصلاحيات: {user.permissions.length} من {availableServices.length} خدمة
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setShowPermissions(showPermissions === user.id ? null : user.id)}
                          className="px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-medium"
                        >
                          <Shield className="h-4 w-4 ml-1 inline" />
                          الصلاحيات
                        </button>
                        <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* إدارة صلاحيات المستخدم */}
                    {showPermissions === user.id && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-semibold text-gray-900">إدارة الصلاحيات - {user.name}</h4>
                          <div className="flex gap-2">
                            <button
                              onClick={() => {
                                // منح جميع الصلاحيات
                                setUsers(prev => prev.map(u => 
                                  u.id === user.id 
                                    ? { ...u, permissions: availableServices.map(s => s.id) }
                                    : u
                                ));
                              }}
                              className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm font-medium hover:bg-green-200"
                            >
                              منح الكل
                            </button>
                            <button
                              onClick={() => {
                                // إزالة جميع الصلاحيات
                                setUsers(prev => prev.map(u => 
                                  u.id === user.id 
                                    ? { ...u, permissions: [] }
                                    : u
                                ));
                              }}
                              className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm font-medium hover:bg-red-200"
                            >
                              إزالة الكل
                            </button>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {availableServices.map(service => (
                            <ServicePermissionRow
                              key={service.id}
                              service={service}
                              hasPermission={user.permissions.includes(service.id)}
                              onToggle={() => handleUserPermissionToggle(user.id, service.id)}
                            />
                          ))}
                        </div>
                        <div className="flex justify-end gap-2 mt-4">
                          <button
                            onClick={() => setShowPermissions(null)}
                            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                          >
                            <X className="h-4 w-4 ml-1 inline" />
                            إلغاء
                          </button>
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <Save className="h-4 w-4 ml-1 inline" />
                            حفظ التغييرات
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* تبويب الوحدات الإدارية */}
            {activeTab === 'departments' && (
              <div className="space-y-4">
                {departments.map(dept => (
                  <div key={dept.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-gray-900 text-lg">{dept.name}</h3>
                        <p className="text-sm text-gray-600">
                          {dept.userCount} مستخدم • {dept.permissions.length} صلاحية
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            // منح جميع الصلاحيات للوحدة
                            handleDepartmentPermissionToggle(dept.id, 'all');
                          }}
                          className="px-3 py-1 bg-green-100 text-green-700 rounded text-sm font-medium hover:bg-green-200"
                        >
                          منح الكل
                        </button>
                        <button
                          onClick={() => {
                            // إزالة جميع الصلاحيات من الوحدة
                            setDepartments(prev => prev.map(d => 
                              d.id === dept.id ? { ...d, permissions: [] } : d
                            ));
                            setUsers(prev => prev.map(user => 
                              user.department === dept.id ? { ...user, permissions: [] } : user
                            ));
                          }}
                          className="px-3 py-1 bg-red-100 text-red-700 rounded text-sm font-medium hover:bg-red-200"
                        >
                          إزالة الكل
                        </button>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                      <p className="text-sm text-blue-800">
                        <Shield className="h-4 w-4 inline ml-1" />
                        تطبيق الصلاحيات على هذه الوحدة سينعكس تلقائياً على جميع المستخدمين المنتمين إليها
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                      {availableServices.map(service => (
                        <ServicePermissionRow
                          key={service.id}
                          service={service}
                          hasPermission={dept.permissions.includes(service.id)}
                          onToggle={() => handleDepartmentPermissionToggle(dept.id, service.id)}
                        />
                      ))}
                    </div>

                    <div className="flex justify-end mt-4">
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                        <Save className="h-4 w-4 ml-1 inline" />
                        حفظ صلاحيات الوحدة
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
