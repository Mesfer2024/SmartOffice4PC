'use client';

import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { 
  Brain, Pin, PinOff, ChevronRight, ChevronLeft, Monitor,
  Home, BarChart3, Sparkles, Bot, Users, Settings, 
  HelpCircle, Eye, FileText, Languages, Mic, Copy,
  Tag, FolderOpen, Image, FileSearch, Shield, Headphones
} from "lucide-react";

interface Service {
  id: string;
  name: string;
  path: string;
  icon: string;
  color: string;
  group?: string;
}

interface SmartOfficeSidebarProps {
  services?: Service[];
  collapsed?: boolean;
  theme?: 'light' | 'dark';
}

// Map icon names to components
const iconMap: { [key: string]: any } = {
  Brain, Monitor, Home, BarChart3, Sparkles, Bot, Users, Settings,
  HelpCircle, Eye, FileText, Languages, Mic, Copy, Tag, FolderOpen,
  Image, FileSearch, Shield, Headphones,
};

const defaultServices: Service[] = [
  // Desktop Group
  { id: "dashboard-home", name: "نظرة عامة", path: "/", icon: "Eye", color: "text-blue-600", group: "desktop" },
  { id: "my-statistics", name: "إحصائياتي", path: "/my-statistics", icon: "BarChart3", color: "text-purple-600", group: "desktop" },
  
  // Smart Services Group
  { id: "speech-to-text", name: "تحويل الصوت ��الفيديو إلى نص", icon: "Mic", path: "/speech-to-text", color: "text-green-600", group: "smart-services" },
  { id: "translation", name: "الترجمة", icon: "Languages", path: "/translation", color: "text-orange-600", group: "smart-services" },
  { id: "grammar-check", name: "المدقق اللغوي والنحوي", icon: "FileSearch", path: "/grammar-check", color: "text-indigo-600", group: "smart-services" },

  { id: "entity-recognition", name: "استخراج الكيانات", icon: "Tag", path: "/entity-recognition", color: "text-rose-600", group: "smart-services" },
  { id: "smart-classification", name: "التصنيف الذكي", icon: "FolderOpen", path: "/smart-classification", color: "text-violet-600", group: "smart-services" },
  { id: "summarization", name: "التلخيص", icon: "Copy", path: "/summarization", color: "text-purple-600", group: "smart-services" },


  // Digital Assistant Group
  { id: "hr-assistant", name: "مساعد الموارد البشرية", icon: "Users", path: "/digital-assistant/hr", color: "text-blue-600", group: "digital-assistant" },
  { id: "cybersecurity-assistant", name: "مساعد الأمن ال��يبراني", icon: "Shield", path: "/digital-assistant/cybersecurity", color: "text-red-600", group: "digital-assistant" },
  { id: "tech-support-assistant", name: "مساعد الدعم الفني", icon: "Headphones", path: "/digital-assistant/tech-support", color: "text-purple-600", group: "digital-assistant" },
];

const serviceGroups = [
  { id: "desktop", name: "صفحة سطح المكتب", icon: Monitor },
  { id: "smart-services", name: "قائمة الخدمات الذكية", icon: Sparkles },
  { id: "digital-assistant", name: "الم��اعد الرقمي", icon: Bot },
];

export const SmartOfficeSidebar: React.FC<SmartOfficeSidebarProps> = ({
  services = defaultServices,
  collapsed: initialCollapsed = false,
  theme = "light",
}) => {
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroupCollapse = (groupId: string) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const getServicesByGroup = (groupId: string) => {
    return services.filter(service => service.group === groupId);
  };

  return (
    <aside className={`${!collapsed ? "w-80" : "w-16"} ${theme === "dark" ? "bg-gray-800 border-gray-700" : "bg-white border-gray-200"} min-h-screen border-r transition-all duration-300`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        {collapsed ? null : (
          <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center relative overflow-hidden shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
              <Brain className="h-6 w-6 text-white relative z-10" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full animate-pulse"></div>
            </div>
            <div>
              <h3 className={`text-lg font-bold ${theme === "dark" ? "text-white" : "text-gray-900"}`}>
                المكتب الذكي
              </h3>
            </div>
          </div>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`p-2 rounded-lg ${theme === "dark" ? "hover:bg-gray-700 text-gray-300" : "hover:bg-gray-100 text-gray-600"} transition-colors duration-200`}
        >
          {collapsed ? <PinOff className="h-5 w-5" /> : <Pin className="h-5 w-5" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="px-2 pb-4">
        {serviceGroups.map((group, groupIndex) => {
          const groupServices = getServicesByGroup(group.id);
          const isGroupCollapsed = collapsedGroups[group.id];
          
          if (groupServices.length === 0) return null;

          return (
            <div key={group.id} className="mb-2">
              {collapsed ? (
                <div className={`px-3 py-3 mb-3 rounded-xl border transition-all duration-200 ${theme === "dark" ? "text-blue-400 bg-gray-800 border-gray-600" : "text-blue-600 bg-blue-50 border-blue-200"}`}>
                  <group.icon className="h-6 w-6 mx-auto" />
                </div>
              ) : (
                <button
                  onClick={() => toggleGroupCollapse(group.id)}
                  className={`w-full flex items-center justify-between px-4 py-4 mb-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] ${
                    theme === "dark"
                      ? "text-white hover:bg-gradient-to-r hover:from-gray-700 hover:to-gray-600 bg-gradient-to-r from-gray-800 to-gray-750 border border-gray-600"
                      : "text-gray-800 hover:bg-gradient-to-r hover:from-gray-200 hover:to-gray-100 bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 hover:border-gray-300"
                  } font-bold shadow-lg hover:shadow-xl`}
                >
                  <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                    <div className={`p-2 rounded-lg ${theme === "dark" ? "bg-blue-600/20 border border-blue-500/30" : "bg-blue-50 border border-blue-200"}`}>
                      <group.icon className={`h-6 w-6 ${theme === "dark" ? "text-blue-400" : "text-blue-600"}`} />
                    </div>
                    <span className="font-bold text-base uppercase tracking-wider leading-tight whitespace-nowrap overflow-hidden text-ellipsis">
                      {group.name}
                    </span>
                  </div>
                  <div className={`p-1.5 rounded-full ${theme === "dark" ? "bg-gray-700 border border-gray-600" : "bg-white border border-gray-300"} transition-transform duration-200 ${isGroupCollapsed ? "rotate-0" : "rotate-90"}`}>
                    <ChevronRight className={`h-4 w-4 ${theme === "dark" ? "text-gray-300" : "text-gray-600"}`} />
                  </div>
                </button>
              )}

              {!isGroupCollapsed && (
                <div className="space-y-1">
                  {groupServices.map((service) => {
                    const isActive = location.pathname === service.path;
                    const IconComponent = iconMap[service.icon] || Home;
                    
                    return (
                      <a
                        key={service.id}
                        href={service.path}
                        className={`relative flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 group ${
                          isActive
                            ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg border border-blue-500"
                            : theme === "dark"
                              ? "text-gray-200 hover:bg-gray-700 hover:text-white"
                              : "text-gray-800 hover:bg-gray-200 hover:shadow-md"
                        } ${collapsed ? "" : "mr-4 rtl:ml-4 rtl:mr-0"}`}
                      >
                        <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse">
                          <IconComponent className={`h-5 w-5 ${isActive ? "text-white" : service.color}`} />
                          {!collapsed && (
                            <span className="font-medium text-sm">
                              {service.name}
                            </span>
                          )}
                        </div>
                        {isActive && !collapsed && (
                          <ChevronLeft className="h-5 w-5 text-white animate-pulse" />
                        )}
                        {isActive && (
                          <div className="absolute right-0 rtl:left-0 rtl:right-auto top-0 bottom-0 w-1 bg-yellow-400 rounded-l-full rtl:rounded-r-full rtl:rounded-l-none"></div>
                        )}
                      </a>
                    );
                  })}
                </div>
              )}

              {groupIndex < serviceGroups.length - 1 && !collapsed && (
                <div className="mx-2 my-6 relative">
                  <div className={`h-px ${theme === "dark" ? "bg-gradient-to-r from-transparent via-gray-600 to-transparent" : "bg-gradient-to-r from-transparent via-gray-400 to-transparent"} shadow-sm`}></div>
                  <div className={`absolute inset-x-0 -top-0.5 h-0.5 ${theme === "dark" ? "bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" : "bg-gradient-to-r from-transparent via-blue-500/30 to-transparent"} blur-sm`}></div>
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};
