import React, { useState, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Search, Pin, PinOff, Home, Brain, Sparkles, Bot,
  ChevronRight, MoreHorizontal, Star, Clock, Zap,
  Mic, Languages, FileText
} from 'lucide-react';

interface ModernSidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

// Priority-based service organization
const priorityServices = [
  { id: 'speech-to-text', name: 'تحويل ال��وت', icon: Mic, color: 'emerald', isFrequent: true },
  { id: 'translation', name: 'الترجمة', icon: Languages, color: 'blue', isFrequent: true },

];

const serviceCategories = [
  {
    id: 'ai-text',
    name: 'معالجة النصوص',
    icon: Brain,
    color: 'from-blue-500 to-cyan-500',
    services: [
      { id: 'grammar-check', name: 'المدقق اللغوي والنحوي', usage: 85 },
      { id: 'summarization', name: 'التلخيص', usage: 72 },
      { id: 'content-generation', name: 'توليد المحتوى', usage: 68 }
    ]
  },
  {
    id: 'ai-media',
    name: 'الوسائط الذكية',
    icon: Sparkles,
    color: 'from-purple-500 to-pink-500',
    services: [
      { id: 'ocr', name: 'التعرف الضوئي', usage: 58 },

      { id: 'presentation-creator', name: 'العر��ض التقديمية', usage: 45 }
    ]
  },
  {
    id: 'assistants',
    name: 'المساعدين الذكيين',
    icon: Bot,
    color: 'from-green-500 to-teal-500',
    services: [
      { id: 'hr-assistant', name: 'مساعد الموارد البشرية', usage: 78 },
      { id: 'cybersecurity-assistant', name: 'مساعد الأمن السيبراني', usage: 65 }
    ]
  }
];

export const ModernSidebar: React.FC<ModernSidebarProps> = ({ isCollapsed, onToggle }) => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategory, setExpandedCategory] = useState<string | null>('ai-text');

  const toggleCategory = useCallback((categoryId: string) => {
    setExpandedCategory(prev => prev === categoryId ? null : categoryId);
  }, []);

  return (
    <aside className={`
      fixed right-0 top-16 h-[calc(100vh-4rem)] bg-white/95 backdrop-blur-xl border-l border-gray-200/50
      transition-all duration-300 ease-in-out z-30 shadow-2xl
      ${isCollapsed ? 'w-16' : 'w-80'}
    `}>
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        {!isCollapsed && (
          <div className="flex items-center space-x-3 space-x-reverse">
            <div className="w-8 h-8 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-800">الخدمات الذكية</span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          {isCollapsed ? <PinOff className="h-5 w-5" /> : <Pin className="h-5 w-5" />}
        </button>
      </div>

      {/* Search Bar */}
      {!isCollapsed && (
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="البحث في الخدمات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2 bg-gray-50 border-0 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>
      )}

      {/* Quick Access Dashboard Link */}
      <div className="p-4">
        <Link
          to="/"
          className={`
            flex items-center p-3 rounded-xl transition-all duration-200
            ${location.pathname === '/' 
              ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg' 
              : 'hover:bg-gray-50 text-gray-700'
            }
            ${isCollapsed ? 'justify-center' : 'space-x-3 space-x-reverse'}
          `}
        >
          <Home className="h-5 w-5" />
          {!isCollapsed && <span className="font-medium">لوحة التحكم</span>}
        </Link>
      </div>

      {/* Priority Services */}
      {!isCollapsed && (
        <div className="px-4 pb-4">
          <div className="flex items-center space-x-2 space-x-reverse mb-3">
            <Star className="h-4 w-4 text-yellow-500" />
            <span className="text-sm font-medium text-gray-600">الأكثر استخداماً</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {priorityServices.map(service => (
              <Link
                key={service.id}
                to={`/${service.id}`}
                className={`p-3 rounded-lg transition-colors text-center group ${
                  location.pathname === `/${service.id}`
                    ? `bg-${service.color}-100 border-2 border-${service.color}-300 shadow-md`
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <div className={`w-8 h-8 mx-auto mb-2 bg-${service.color}-100 rounded-lg flex items-center justify-center`}>
                  <service.icon className={`h-4 w-4 text-${service.color}-600`} />
                </div>
                <span className={`text-xs group-hover:text-gray-800 ${
                  location.pathname === `/${service.id}`
                    ? `text-${service.color}-700 font-semibold`
                    : 'text-gray-600'
                }`}>{service.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Navigation Categories */}
      <nav className="flex-1 overflow-y-auto px-4 pb-4">
        {serviceCategories.map((category, index) => (
          <div key={category.id} className="mb-4">
            <button
              onClick={() => !isCollapsed && toggleCategory(category.id)}
              className={`
                w-full flex items-center justify-between p-3 rounded-xl transition-all duration-200
                bg-gradient-to-r ${category.color} text-white shadow-lg hover:shadow-xl
                ${isCollapsed ? 'justify-center' : ''}
              `}
            >
              <div className={`flex items-center ${isCollapsed ? '' : 'space-x-3 space-x-reverse'}`}>
                <category.icon className="h-5 w-5" />
                {!isCollapsed && <span className="font-medium">{category.name}</span>}
              </div>
              {!isCollapsed && (
                <ChevronRight 
                  className={`h-4 w-4 transition-transform ${
                    expandedCategory === category.id ? 'rotate-90' : ''
                  }`} 
                />
              )}
            </button>

            {/* Category Services */}
            {!isCollapsed && expandedCategory === category.id && (
              <div className="mt-2 space-y-1 pr-4">
                {category.services.map(service => (
                  <Link
                    key={service.id}
                    to={`/${service.id}`}
                    className={`
                      flex items-center justify-between p-2 rounded-lg transition-all duration-200
                      ${location.pathname.includes(service.id)
                        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-500'
                        : 'hover:bg-gray-50 text-gray-600'
                      }
                    `}
                  >
                    <span className="text-sm font-medium">{service.name}</span>
                    <div className="flex items-center space-x-2 space-x-reverse">
                      <div className={`text-xs px-2 py-1 rounded-full ${
                        service.usage > 70 ? 'bg-green-100 text-green-700' :
                        service.usage > 50 ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {service.usage}%
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom Quick Actions */}
      {!isCollapsed && (
        <div className="p-4 border-t border-gray-100">
          <div className="flex space-x-2 space-x-reverse">
            <button className="flex-1 p-2 text-xs bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <Clock className="h-4 w-4 mx-auto mb-1" />
              الأخيرة
            </button>
            <button className="flex-1 p-2 text-xs bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <Star className="h-4 w-4 mx-auto mb-1" />
              المفضلة
            </button>
          </div>
        </div>
      )}

      {/* Collapsed State Icons */}
      {isCollapsed && (
        <nav className="flex-1 overflow-y-auto px-2 pb-4">
          {serviceCategories.map(category => (
            <div key={category.id} className="mb-2">
              <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color} text-white shadow-lg`}>
                <category.icon className="h-5 w-5 mx-auto" />
              </div>
            </div>
          ))}
        </nav>
      )}
    </aside>
  );
};
