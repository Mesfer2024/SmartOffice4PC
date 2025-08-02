import React, { useState } from 'react';
import {
  TrendingUp, BarChart3, Activity, Clock, Target, Users,
  Download, Calendar, Filter, RefreshCw, Eye, Star,
  FileText, Mic, Languages, Copy, CheckCircle, AlertCircle
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';

export default function MyStatistics() {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('usage');
  const [chartType, setChartType] = useState('bar');

  // بيانات الاستخدام الشخصي
  const usageData = [
    { name: 'الأحد', translation: 12, speech: 8, ocr: 5, summarization: 3 },
    { name: 'الإثنين', translation: 15, speech: 10, ocr: 7, summarization: 5 },
    { name: 'الثلاثاء', translation: 8, speech: 6, ocr: 4, summarization: 2 },
    { name: 'الأربعاء', translation: 20, speech: 14, ocr: 9, summarization: 7 },
    { name: 'الخميس', translation: 18, speech: 12, ocr: 8, summarization: 6 },
    { name: 'الجمعة', translation: 6, speech: 4, ocr: 2, summarization: 1 },
    { name: 'السبت', translation: 10, speech: 7, ocr: 5, summarization: 3 }
  ];

  const monthlyData = [
    { name: 'يناير', value: 320 },
    { name: 'فبراير', value: 280 },
    { name: 'مارس', value: 450 },
    { name: 'أبريل', value: 380 },
    { name: 'مايو', value: 520 },
    { name: 'يونيو', value: 490 }
  ];

  const serviceDistribution = [
    { name: 'الترجمة', value: 45, color: '#3B82F6' },
    { name: 'تحويل الصوت', value: 30, color: '#10B981' },
    { name: 'استخراج النص', value: 15, color: '#F59E0B' },
    { name: 'التلخيص', value: 10, color: '#EF4444' }
  ];

  const personalStats = [
    {
      title: 'إجمالي الاستخدام',
      value: '1,247',
      change: '+15.3%',
      changeType: 'increase',
      icon: Activity,
      color: 'blue',
      description: 'عدد العمليات هذا الشهر'
    },
    {
      title: 'وقت التوفير',
      value: '24.5 ساعة',
      change: '+22.1%',
      changeType: 'increase',
      icon: Clock,
      color: 'green',
      description: 'الوقت الموفر بالخدمات الذكية'
    },
    {
      title: 'معدل النجاح',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'increase',
      icon: Target,
      color: 'purple',
      description: 'نسبة نجاح العمليات'
    },
    {
      title: 'الخدمة المفضلة',
      value: 'الترجمة',
      change: '45% استخدام',
      changeType: 'neutral',
      icon: Star,
      color: 'yellow',
      description: 'الخدمة الأكثر استخداماً'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'translation',
      title: 'ترجمة مستند إلى الإنجليزية',
      time: 'منذ 5 دقائق',
      status: 'completed',
      details: '234 كلمة'
    },
    {
      id: 2,
      type: 'speech',
      title: 'تحويل تسجيل صوتي إلى نص',
      time: 'منذ 15 دقيقة',
      status: 'completed',
      details: '3.2 دقيقة'
    },
    {
      id: 3,
      type: 'ocr',
      title: 'استخراج نص من صورة',
      time: 'منذ ساعة',
      status: 'completed',
      details: '2 صفحة'
    },
    {
      id: 4,
      type: 'summarization',
      title: 'تلخيص مقال طويل',
      time: 'منذ 3 ساعات',
      status: 'failed',
      details: 'فشل في المعالجة'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'translation': return Languages;
      case 'speech': return Mic;
      case 'ocr': return FileText;
      case 'summarization': return Copy;
      default: return Activity;
    }
  };

  const exportData = () => {
    const data = {
      personalStats,
      usageData,
      serviceDistribution,
      recentActivities,
      exportDate: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'my_statistics.json';
    link.click();
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* العنوان الرئيسي */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">إحصائياتي</h1>
                <p className="text-gray-600">تحليل شامل لاستخدامك الشخصي للمنصة</p>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={exportData}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="h-4 w-4" />
                تصدير البيانات
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <RefreshCw className="h-4 w-4" />
                تحديث
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* فلاتر */}
        <div className="mb-8 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-gray-500" />
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="week">هذا الأسبوع</option>
              <option value="month">هذا الشهر</option>
              <option value="quarter">هذا الربع</option>
              <option value="year">هذا العام</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-gray-500" />
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              className="px-3 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="bar">رسم بياني أعمدة</option>
              <option value="line">رسم بياني خطي</option>
              <option value="area">رسم بياني مساحي</option>
            </select>
          </div>
        </div>

        {/* الإحصائيات الرئيسية */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {personalStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2 bg-${stat.color}-100 rounded-lg`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
                <span className={`text-sm font-medium ${
                  stat.changeType === 'increase' ? 'text-green-600' : 
                  stat.changeType === 'decrease' ? 'text-red-600' : 'text-gray-600'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-xs text-gray-500">{stat.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* مخطط الاستخدام اليومي */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">الاستخدام اليومي</h3>
              <div className="flex gap-2">
                {['bar', 'line', 'area'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setChartType(type)}
                    className={`px-3 py-1 text-xs rounded ${
                      chartType === type
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {type === 'bar' ? 'أعمدة' : type === 'line' ? 'خطي' : 'مساحي'}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              {chartType === 'bar' ? (
                <BarChart data={usageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="translation" stackId="a" fill="#3B82F6" name="الترجمة" />
                  <Bar dataKey="speech" stackId="a" fill="#10B981" name="الصوت" />
                  <Bar dataKey="ocr" stackId="a" fill="#F59E0B" name="OCR" />
                  <Bar dataKey="summarization" stackId="a" fill="#EF4444" name="التلخيص" />
                </BarChart>
              ) : chartType === 'line' ? (
                <LineChart data={usageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="translation" stroke="#3B82F6" name="الترجمة" />
                  <Line type="monotone" dataKey="speech" stroke="#10B981" name="الصوت" />
                  <Line type="monotone" dataKey="ocr" stroke="#F59E0B" name="OCR" />
                  <Line type="monotone" dataKey="summarization" stroke="#EF4444" name="التلخيص" />
                </LineChart>
              ) : (
                <AreaChart data={usageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="translation" stackId="1" stroke="#3B82F6" fill="#3B82F6" name="الترجمة" />
                  <Area type="monotone" dataKey="speech" stackId="1" stroke="#10B981" fill="#10B981" name="الصوت" />
                  <Area type="monotone" dataKey="ocr" stackId="1" stroke="#F59E0B" fill="#F59E0B" name="OCR" />
                  <Area type="monotone" dataKey="summarization" stackId="1" stroke="#EF4444" fill="#EF4444" name="التلخيص" />
                </AreaChart>
              )}
            </ResponsiveContainer>
          </div>

          {/* توزيع الخدمات */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">توزيع استخدام الخدمات</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={serviceDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* النشاطات الأخيرة */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">النشاطات الأخيرة</h3>
              <button className="text-blue-600 text-sm font-medium hover:underline">
                عرض الكل
              </button>
            </div>
          </div>
          <div className="divide-y divide-gray-200">
            {recentActivities.map((activity) => {
              const IconComponent = getActivityIcon(activity.type);
              return (
                <div key={activity.id} className="p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <IconComponent className="h-5 w-5 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium text-gray-900">{activity.title}</h4>
                        {activity.status === 'completed' ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <AlertCircle className="h-4 w-4 text-red-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>{activity.time}</span>
                        <span>•</span>
                        <span>{activity.details}</span>
                      </div>
                    </div>
                    <button className="p-1 rounded hover:bg-gray-200 transition-colors">
                      <Eye className="h-4 w-4 text-gray-400" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* نصائح لتحسين الاستخدام */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">نصائح لتحسين استخدامك</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="p-1 bg-blue-100 rounded">
                <Target className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">استخدم المفضلة</h4>
                <p className="text-sm text-gray-600">احفظ الخدمات التي تستخدمها كثيراً في المفضلة للوصول السريع</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-1 bg-blue-100 rounded">
                <Clock className="h-4 w-4 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">وفر الوقت</h4>
                <p className="text-sm text-gray-600">استخدم الاختصارات والإجراءات السريعة لتوفير المزيد من الوقت</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
