import React from 'react';
import { 
  BarChart3, Users, FileText, TrendingUp, Clock, Star, 
  Zap, Brain, Sparkles, CheckCircle, AlertCircle, Activity
} from 'lucide-react';

const statsCards = [
  {
    title: 'المهام المكتملة اليوم',
    value: '24',
    change: '+12%',
    changeType: 'positive',
    icon: CheckCircle,
    color: 'from-emerald-500 to-green-600'
  },
  {
    title: 'الخدمات المستخدمة',
    value: '8',
    change: '+3',
    changeType: 'positive', 
    icon: Zap,
    color: 'from-blue-500 to-cyan-600'
  },
  {
    title: 'وقت التوفير المقدر',
    value: '4.2 ساعة',
    change: '+15%',
    changeType: 'positive',
    icon: Clock,
    color: 'from-purple-500 to-pink-600'
  },
  {
    title: 'معدل الكفاءة',
    value: '94%',
    change: '+2%',
    changeType: 'positive',
    icon: TrendingUp,
    color: 'from-orange-500 to-red-600'
  }
];

const recentServices = [
  {
    name: 'تحويل الصوت إلى نص',
    lastUsed: 'منذ 15 دقيقة',
    status: 'completed',
    icon: 'mic'
  },
  {
    name: 'ترجمة المستندات',
    lastUsed: 'منذ ساعة',
    status: 'processing',
    icon: 'languages'
  },

  {
    name: 'المساعد الذكي للموارد البشرية',
    lastUsed: 'اليوم',
    status: 'completed',
    icon: 'users'
  }
];

const quickActions = [
  {
    title: 'تحويل صوتي جديد',
    description: 'تحويل ملف صوتي أو فيديو إلى نص',
    icon: 'mic',
    color: 'from-green-500 to-emerald-600',
    action: 'speech-to-text'
  },
  {
    title: 'ترجمة فورية',
    description: 'ترجمة نص أو مستند بسرعة',
    icon: 'languages',
    color: 'from-blue-500 to-cyan-600',
    action: 'translation'
  },

  {
    title: 'مساعد ذكي',
    description: 'استشارة المساعد الذكي',
    icon: 'bot',
    color: 'from-orange-500 to-red-600',
    action: 'digital-assistant'
  }
];

export const ModernDashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-bold mb-2">مرحباً بك في المكتب الذكي</h1>
          <p className="text-blue-100 text-lg">نظام الخدمات الذكية المتطور للإدارة العامة للاتصالات وتقنية المعلومات</p>
          <div className="mt-6 flex items-center space-x-4 space-x-reverse">
            <button className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl hover:bg-white/30 transition-colors font-medium">
              استكشاف الخدمات
            </button>
            <button className="border border-white/30 px-6 py-3 rounded-xl hover:bg-white/10 transition-colors font-medium">
              دليل ��لاستخدام
            </button>
          </div>
        </div>
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/5 rounded-full"></div>
        <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-white/5 rounded-full"></div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((stat, index) => (
          <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all hover:scale-105">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div className={`text-sm font-medium px-3 py-1 rounded-full ${
                stat.changeType === 'positive' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {stat.change}
              </div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">{stat.title}</h3>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Quick Actions */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-3 space-x-reverse mb-6">
              <Zap className="h-6 w-6 text-blue-600" />
              <h2 className="text-xl font-bold text-gray-900">إجراءات سريعة</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {quickActions.map((action, index) => (
                <div key={index} className="group cursor-pointer">
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-2xl hover:shadow-lg transition-all group-hover:scale-105">
                    <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center mb-4`}>
                      <Brain className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-2">{action.title}</h3>
                    <p className="text-gray-600 text-sm">{action.description}</p>
                    <div className="mt-4">
                      <button className="text-blue-600 text-sm font-medium hover:text-blue-700">
                        ابدأ الآن ←
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div>
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-3 space-x-reverse mb-6">
              <Activity className="h-6 w-6 text-purple-600" />
              <h2 className="text-xl font-bold text-gray-900">النشاطات الأخيرة</h2>
            </div>
            <div className="space-y-4">
              {recentServices.map((service, index) => (
                <div key={index} className="flex items-center space-x-4 space-x-reverse p-3 rounded-xl hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 text-sm">{service.name}</h3>
                    <p className="text-gray-500 text-xs">{service.lastUsed}</p>
                  </div>
                  <div className={`w-2 h-2 rounded-full ${
                    service.status === 'completed' ? 'bg-green-500' : 
                    service.status === 'processing' ? 'bg-yellow-500' : 'bg-gray-300'
                  }`} />
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-center text-blue-600 text-sm font-medium hover:text-blue-700 py-3">
              عرض جميع النشاطات
            </button>
          </div>

          {/* System Status */}
          <div className="bg-white rounded-2xl p-6 shadow-lg mt-6">
            <div className="flex items-center space-x-3 space-x-reverse mb-6">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h2 className="text-xl font-bold text-gray-900">حالة النظام</h2>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">خوادم الذكاء الاصطناعي</span>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-green-600 font-medium">متصل</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">قاعدة البيانات</span>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-green-600 font-medium">متصل</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">خدمات التخزين</span>
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                  <span className="text-xs text-yellow-600 font-medium">صيانة</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Insights */}
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <div className="flex items-center space-x-3 space-x-reverse mb-6">
          <BarChart3 className="h-6 w-6 text-indigo-600" />
          <h2 className="text-xl font-bold text-gray-900">رؤى الأداء</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-indigo-600 mb-2">85%</div>
            <div className="text-gray-600 text-sm">معدل إكمال المهام</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">4.2 ساعة</div>
            <div className="text-gray-600 text-sm">الوقت الموفر يومياً</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">12</div>
            <div className="text-gray-600 text-sm">خدمة مستخدمة هذا الأسبوع</div>
          </div>
        </div>
      </div>
    </div>
  );
};
