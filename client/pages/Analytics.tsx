// تم مسح الذاكرة المؤقتة: ${new Date().toISOString()}
import React, { useState } from 'react';
import {
  BarChart3, LineChart, PieChart, TrendingUp, TrendingDown,
  Download, Printer, Filter, Calendar, RefreshCw, FileText,
  Users, Activity, Clock, Target, CheckCircle, AlertCircle,
  Eye, Share2, Settings, Search, X, ChevronDown
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart as RechartsLineChart, Line, PieChart as RechartsPieChart,
  Cell, Pie, ResponsiveContainer, Area, AreaChart
} from 'recharts';

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [selectedService, setSelectedService] = useState('all');
  const [chartType, setChartType] = useState('bar');
  const [showFilters, setShowFilters] = useState(false);

  // بيانات وهمية للتقارير
  const usageData = [
    { name: 'الأحد', translation: 65, summarization: 45, ocr: 30, speech: 25 },
    { name: 'الإثنين', translation: 85, summarization: 55, ocr: 40, speech: 35 },
    { name: 'الثلاثاء', translation: 75, summarization: 60, ocr: 45, speech: 30 },
    { name: 'الأربعاء', translation: 95, summarization: 70, ocr: 50, speech: 40 },
    { name: 'الخميس', translation: 88, summarization: 65, ocr: 42, speech: 38 },
    { name: 'الجمعة', translation: 45, summarization: 35, ocr: 20, speech: 15 },
    { name: 'السبت', translation: 55, summarization: 40, ocr: 25, speech: 20 }
  ];

  const serviceDistribution = [
    { name: 'الترجمة', value: 40, color: '#3B82F6' },
    { name: 'التلخيص', value: 25, color: '#10B981' },
    { name: 'OCR', value: 20, color: '#F59E0B' },
    { name: 'الصوت إلى نص', value: 15, color: '#EF4444' }
  ];

  const stats = [
    {
      title: 'إجمالي الاستخدام',
      value: '2,547',
      change: '+12.5%',
      trending: 'up',
      icon: Activity,
      color: 'blue'
    },
    {
      title: 'المستخدمين النشطين',
      value: '489',
      change: '+8.2%',
      trending: 'up',
      icon: Users,
      color: 'green'
    },
    {
      title: 'متوسط وقت المعالجة',
      value: '2.3 ثانية',
      change: '-5.1%',
      trending: 'down',
      icon: Clock,
      color: 'orange'
    },
    {
      title: 'معدل النجاح',
      value: '98.7%',
      change: '+1.2%',
      trending: 'up',
      icon: Target,
      color: 'purple'
    }
  ];

  const exportOptions = [
    { id: 'pdf', label: 'PDF', icon: FileText },
    { id: 'excel', label: 'Excel', icon: FileText },
    { id: 'csv', label: 'CSV', icon: FileText }
  ];

  const chartTypes = [
    { id: 'bar', label: 'عمودي', icon: BarChart3 },
    { id: 'line', label: 'خطي', icon: LineChart },
    { id: 'area', label: 'منطقة', icon: Activity },
    { id: 'pie', label: 'دائري', icon: PieChart }
  ];

  const handleExport = (format: string) => {
    alert(`تصدير التقرير بصيغة ${format}`);
  };

  const handlePrint = () => {
    window.print();
  };

  const renderChart = () => {
    const colors = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'];
    
    switch (chartType) {
      case 'line':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <RechartsLineChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="translation" stroke="#3B82F6" strokeWidth={2} name="الترجمة" />
              <Line type="monotone" dataKey="summarization" stroke="#10B981" strokeWidth={2} name="التلخيص" />
              <Line type="monotone" dataKey="ocr" stroke="#F59E0B" strokeWidth={2} name="OCR" />
              <Line type="monotone" dataKey="speech" stroke="#EF4444" strokeWidth={2} name="الصوت إلى نص" />
            </RechartsLineChart>
          </ResponsiveContainer>
        );
      case 'area':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="translation" stackId="1" stroke="#3B82F6" fill="#3B82F6" name="الترجمة" />
              <Area type="monotone" dataKey="summarization" stackId="1" stroke="#10B981" fill="#10B981" name="التلخيص" />
              <Area type="monotone" dataKey="ocr" stackId="1" stroke="#F59E0B" fill="#F59E0B" name="OCR" />
              <Area type="monotone" dataKey="speech" stackId="1" stroke="#EF4444" fill="#EF4444" name="الصوت إلى نص" />
            </AreaChart>
          </ResponsiveContainer>
        );
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <RechartsPieChart>
              <Pie
                data={serviceDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {serviceDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </RechartsPieChart>
          </ResponsiveContainer>
        );
      default:
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={usageData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="translation" fill="#3B82F6" name="الترجمة" />
              <Bar dataKey="summarization" fill="#10B981" name="التلخيص" />
              <Bar dataKey="ocr" fill="#F59E0B" name="OCR" />
              <Bar dataKey="speech" fill="#EF4444" name="الصوت إلى نص" />
            </BarChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* العنوان والأدوات */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">📊 التقارير والتحليلات - تم التحديث بنجاح 📊</h1>
              <p className="text-gray-600">تتبع استخدام الخدمات وتحليل البيانات • آخر تحديث: الآن</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2 rounded-lg transition-colors font-medium ${
                  showFilters ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Filter className="h-4 w-4 ml-2 inline" />
                الفلاتر
              </button>
              <button
                onClick={handlePrint}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
              >
                <Printer className="h-4 w-4 ml-2 inline" />
                طباعة
              </button>
              <div className="relative">
                <select
                  onChange={(e) => handleExport(e.target.value)}
                  className="appearance-none bg-green-600 text-white px-4 py-2 rounded-lg font-medium cursor-pointer hover:bg-green-700 transition-colors"
                  defaultValue=""
                >
                  <option value="" disabled>تصدير</option>
                  {exportOptions.map(option => (
                    <option key={option.id} value={option.label}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <Download className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-white pointer-events-none" />
              </div>
            </div>
          </div>

          {/* شريط الفلاتر */}
          {showFilters && (
            <div className="border-t pt-4 mt-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الفترة الزمنية</label>
                  <select
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="today">اليوم</option>
                    <option value="week">هذا الأسبوع</option>
                    <option value="month">هذا الشهر</option>
                    <option value="quarter">هذا الربع</option>
                    <option value="year">هذا العام</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الخدمة</label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="all">جميع الخدمات</option>
                    <option value="translation">الترجمة</option>
                    <option value="summarization">التلخيص</option>
                    <option value="ocr">OCR</option>
                    <option value="speech">الصوت إلى نص</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">من تاريخ</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">إلى تاريخ</label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex justify-end mt-4 gap-2">
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <X className="h-4 w-4 ml-1 inline" />
                  مسح
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Search className="h-4 w-4 ml-1 inline" />
                  تطبيق
                </button>
              </div>
            </div>
          )}
        </div>

        {/* الإحصائيات الرئيسية */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                  <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${
                  stat.trending === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trending === 'up' ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* الرسم البياني الرئيسي */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">استخدام الخدمات</h3>
                <p className="text-sm text-gray-600">تتبع نشاط الخدمات عبر الوقت</p>
              </div>
              <div className="flex items-center gap-2">
                {chartTypes.map(type => (
                  <button
                    key={type.id}
                    onClick={() => setChartType(type.id)}
                    className={`p-2 rounded-lg transition-colors ${
                      chartType === type.id 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                    title={type.label}
                  >
                    <type.icon className="h-4 w-4" />
                  </button>
                ))}
                <button className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors">
                  <RefreshCw className="h-4 w-4" />
                </button>
              </div>
            </div>
            {renderChart()}
          </div>

          {/* الإحصائيات ��لجانبية */}
          <div className="space-y-6">
            {/* توزيع الخدمات */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">توزيع الاستخدام</h3>
              <div className="space-y-3">
                {serviceDistribution.map((service, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: service.color }}
                      ></div>
                      <span className="text-sm text-gray-700">{service.name}</span>
                    </div>
                    <span className="font-semibold text-gray-900">{service.value}%</span>
                  </div>
                ))}
              </div>
            </div>

            {/* النشاط الأخير */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">النشاط الأخير</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">نجح تحليل 245 ملف</p>
                    <p className="text-xs text-gray-500">منذ ساعة واحدة</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                  <Activity className="h-5 w-5 text-blue-600 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">ذروة استخدام في الترجمة</p>
                    <p className="text-xs text-gray-500">منذ 3 ساعات</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                  <AlertCircle className="h-5 w-5 text-orange-600 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">تحديث النظام مطلوب</p>
                    <p className="text-xs text-gray-500">منذ يوم واحد</p>
                  </div>
                </div>
              </div>
            </div>

            {/* أدوات سريعة */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">أدوات سريعة</h3>
              <div className="grid grid-cols-1 gap-3">
                <button className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-right">
                  <Eye className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">عرض التقرير المفصل</span>
                </button>
                <button className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-right">
                  <Share2 className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">مشاركة التقرير</span>
                </button>
                <button className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors text-right">
                  <Settings className="h-5 w-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">إعدادات التقارير</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
