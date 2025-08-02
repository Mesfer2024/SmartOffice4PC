import React, { useState } from 'react';
import {
  MessageSquare, Mail, Phone, Clock, Send, Paperclip, Star,
  User, CheckCircle, AlertCircle, Clock3, Filter, Search,
  Plus, FileText, Image, Headphones, Video, HelpCircle,
  ChevronDown, ChevronRight, Zap, Shield, Settings
} from 'lucide-react';

export default function Support() {
  const [activeTab, setActiveTab] = useState('contact');
  const [ticketForm, setTicketForm] = useState({
    title: '',
    category: '',
    priority: 'medium',
    description: '',
    attachments: []
  });
  const [chatMessage, setChatMessage] = useState('');
  const [tickets, setTickets] = useState([
    {
      id: 'TK-2024-001',
      title: 'مشكلة في تحويل الصوت إلى نص',
      category: 'تقني',
      priority: 'high',
      status: 'open',
      created: '2024-03-15',
      updated: '2024-03-15',
      assignee: 'أحمد محمد',
      responses: 3
    },
    {
      id: 'TK-2024-002',
      title: 'استفسار حول خطط الاشتراك',
      category: 'مبيعات',
      priority: 'medium',
      status: 'in-progress',
      created: '2024-03-14',
      updated: '2024-03-15',
      assignee: 'سارة أحمد',
      responses: 1
    },
    {
      id: 'TK-2024-003',
      title: 'طلب تحسين في خدمة الترجمة',
      category: 'طلب ميزة',
      priority: 'low',
      status: 'resolved',
      created: '2024-03-10',
      updated: '2024-03-12',
      assignee: 'محمد علي',
      responses: 5
    }
  ]);

  const supportCategories = [
    { id: 'technical', name: 'مشاكل تقنية', icon: Settings, description: 'مشاكل في الخدمات أو الأداء' },
    { id: 'account', name: 'الحساب والفوترة', icon: User, description: 'مشاكل الحساب والدفع' },
    { id: 'feature', name: 'طلب ميزة', icon: Plus, description: 'اقتراحات وطلبات جديدة' },
    { id: 'sales', name: 'المبيعات', icon: Star, description: 'استفسارات الخطط والأسعار' },
    { id: 'general', name: 'عام', icon: HelpCircle, description: 'استفسارات ع��مة أخرى' }
  ];

  const priorityLevels = [
    { value: 'low', label: 'منخفضة', color: 'green', description: 'يمكن الانتظار' },
    { value: 'medium', label: 'متوسطة', color: 'yellow', description: 'مهم لكن ليس عاجل' },
    { value: 'high', label: 'عالية', color: 'orange', description: 'يحتاج اهتمام سريع' },
    { value: 'urgent', label: 'عاجلة', color: 'red', description: 'مشكلة حرجة' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-yellow-100 text-yellow-800';
      case 'resolved': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'urgent': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleTicketSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newTicket = {
      id: `TK-2024-${String(tickets.length + 1).padStart(3, '0')}`,
      title: ticketForm.title,
      category: ticketForm.category,
      priority: ticketForm.priority,
      status: 'open',
      created: new Date().toISOString().split('T')[0],
      updated: new Date().toISOString().split('T')[0],
      assignee: 'فريق الدعم',
      responses: 0
    };

    setTickets(prev => [newTicket, ...prev]);
    setTicketForm({ title: '', category: '', priority: 'medium', description: '', attachments: [] });
    alert('تم إنشاء التذكرة بنجاح! رقم التذكرة: ' + newTicket.id);
  };

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* العنوان الرئيسي */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <MessageSquare className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">الدعم الفني</h1>
            <p className="text-gray-600">نحن هنا لمساعدتك في أي و��ت</p>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* أزرار التبويب */}
        <div className="mb-8">
          <div className="flex bg-white rounded-lg shadow-sm p-1">
            {[
              { id: 'contact', label: 'تواصل معنا', icon: MessageSquare },
              { id: 'tickets', label: 'تذاكر الدعم', icon: FileText },
              { id: 'knowledge', label: 'قاعدة المعرفة', icon: HelpCircle }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* محتوى التبويب */}
        {activeTab === 'contact' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* طرق التواصل السريع */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">طرق التواصل السريع</h2>
              
              <div className="space-y-4 mb-8">
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-green-100 rounded-lg">
                      <MessageSquare className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">المحادثة المباشرة</h3>
                      <p className="text-sm text-gray-600">متاح 24/7 للرد الفوري</p>
                    </div>
                  </div>
                  <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors">
                    ابدأ محادثة
                  </button>
                </div>

                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Mail className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">البريد الإلكتروني</h3>
                      <p className="text-sm text-gray-600">support@smartoffice.com</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">نرد خلال 24 ساعة</p>
                </div>

                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-purple-100 rounded-lg">
                      <Phone className="h-6 w-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">الهاتف</h3>
                      <p className="text-sm text-gray-600">+966 11 123 4567</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">الأحد - الخميس: 9:00 ص - 6:00 م</p>
                </div>
              </div>

              {/* إحصائيات الدعم */}
              <div className="bg-blue-50 rounded-lg p-6">
                <h3 className="font-semibold text-gray-900 mb-4">إحصائيات الدعم</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">2 دقيقة</div>
                    <div className="text-sm text-gray-600">متوسط الرد</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">98%</div>
                    <div className="text-sm text-gray-600">رضا العملاء</div>
                  </div>
                </div>
              </div>
            </div>

            {/* نموذج إنشاء تذكرة */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6">إنشاء تذكرة دعم</h2>
              
              <form onSubmit={handleTicketSubmit} className="bg-white rounded-lg p-6 shadow-sm">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">عنوان المشكلة</label>
                    <input
                      type="text"
                      value={ticketForm.title}
                      onChange={(e) => setTicketForm(prev => ({ ...prev, title: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="اكتب عنواناً واضحاً للمشكلة"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">فئة المشكلة</label>
                    <select
                      value={ticketForm.category}
                      onChange={(e) => setTicketForm(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">اختر الفئة</option>
                      {supportCategories.map((category) => (
                        <option key={category.id} value={category.name}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">الأولوية</label>
                    <div className="grid grid-cols-2 gap-3">
                      {priorityLevels.map((level) => (
                        <button
                          key={level.value}
                          type="button"
                          onClick={() => setTicketForm(prev => ({ ...prev, priority: level.value }))}
                          className={`p-3 border-2 rounded-lg text-center transition-colors ${
                            ticketForm.priority === level.value
                              ? `border-${level.color}-500 bg-${level.color}-50`
                              : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <div className={`text-sm font-medium text-${level.color}-700`}>
                            {level.label}
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {level.description}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">وصف تفصيلي</label>
                    <textarea
                      value={ticketForm.description}
                      onChange={(e) => setTicketForm(prev => ({ ...prev, description: e.target.value }))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      rows={5}
                      placeholder="اشرح المشكلة بالتفصيل..."
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">مرفقات</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Paperclip className="h-8 w-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-600 mb-2">اسحب الملفات هنا أو انقر للاختيار</p>
                      <input type="file" multiple className="hidden" />
                      <button type="button" className="text-blue-600 text-sm hover:underline">
                        اختر ملفات
                      </button>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="h-5 w-5" />
                    إرسال التذكرة
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {activeTab === 'tickets' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">تذاكر الدعم</h2>
              <button
                onClick={() => setActiveTab('contact')}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="h-4 w-4" />
                تذكرة جديدة
              </button>
            </div>

            {/* فلاتر وبحث */}
            <div className="bg-white rounded-lg p-4 mb-6 shadow-sm">
              <div className="flex flex-wrap gap-4">
                <div className="flex-1 min-w-64">
                  <div className="relative">
                    <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="البحث في التذاكر..."
                      className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="">جميع الحالات</option>
                  <option value="open">مفتوحة</option>
                  <option value="in-progress">قيد المعالجة</option>
                  <option value="resolved">محلولة</option>
                </select>
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="">جميع الأولويات</option>
                  <option value="urgent">عاجلة</option>
                  <option value="high">عالية</option>
                  <option value="medium">متوسطة</option>
                  <option value="low">منخفضة</option>
                </select>
              </div>
            </div>

            {/* قائمة التذاكر */}
            <div className="space-y-4">
              {tickets.map((ticket) => (
                <div key={ticket.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{ticket.title}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}`}>
                          {ticket.status === 'open' ? 'مفتوحة' :
                           ticket.status === 'in-progress' ? 'قيد المعالجة' :
                           ticket.status === 'resolved' ? 'محلولة' : 'مغلقة'}
                        </span>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(ticket.priority)}`}>
                          {ticket.priority === 'urgent' ? 'عاجلة' :
                           ticket.priority === 'high' ? 'عالية' :
                           ticket.priority === 'medium' ? 'متوسطة' : 'منخفضة'}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>#{ticket.id}</span>
                        <span>•</span>
                        <span>{ticket.category}</span>
                        <span>•</span>
                        <span>تم الإنشاء: {ticket.created}</span>
                        <span>•</span>
                        <span>آخر تحديث: {ticket.updated}</span>
                      </div>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      عرض التفاصيل
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <User className="h-4 w-4" />
                      <span>المسؤول: {ticket.assignee}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MessageSquare className="h-4 w-4" />
                      <span>{ticket.responses} رد</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'knowledge' && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">قاعدة المعرفة</h2>
            
            {/* البحث في قاعدة المعرفة */}
            <div className="bg-white rounded-lg p-6 mb-8 shadow-sm">
              <div className="relative">
                <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث في قاعدة المعرفة..."
                  className="w-full pr-12 pl-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* أقسام قاعدة المعرفة */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {supportCategories.map((category) => (
                <div key={category.id} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <category.icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{category.name}</h3>
                      <p className="text-sm text-gray-600">{category.description}</p>
                    </div>
                  </div>
                  <button className="w-full text-right text-blue-600 hover:text-blue-700 text-sm font-medium">
                    عرض المقالات
                  </button>
                </div>
              ))}
            </div>

            {/* المقالات الشائعة */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">المقالات الأكثر قراءة</h3>
              <div className="bg-white rounded-lg shadow-sm divide-y divide-gray-200">
                {[
                  { title: 'كيفية تحويل ملف صوتي إلى نص', views: '1,234', category: 'تقني' },
                  { title: 'حل مشاكل الترجمة الآلية', views: '987', category: 'تقني' },
                  { title: 'فهم خطط الاشتراك والأسعار', views: '756', category: 'مبيعات' },
                  { title: 'تخصيص إعدادات الحساب', views: '543', category: 'الحساب والفوترة' }
                ].map((article, index) => (
                  <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer">
                          {article.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                          <span>{article.category}</span>
                          <span>•</span>
                          <span>{article.views} مشاهدة</span>
                        </div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
