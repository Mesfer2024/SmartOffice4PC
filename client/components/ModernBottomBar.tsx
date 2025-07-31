import React from "react";
import {
  Home,
  FileText,
  BarChart3,
  Settings,
  MessageCircle,
  Calendar,
  Users,
  Zap,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../contexts/LanguageContext";

export const ModernBottomBar: React.FC = () => {
  const location = useLocation();
  const { t } = useLanguage();

  const quickActions = [
    { id: "home", icon: Home, path: "/", label: "الرئيسية" },
    { id: "speech", icon: FileText, path: "/speech-to-text", label: "التحويل" },
    { id: "analytics", icon: BarChart3, path: "/analytics", label: "التقييم" },
    { id: "chat", icon: MessageCircle, path: "#", label: "المساعدة" },
    { id: "settings", icon: Settings, path: "/settings", label: "الإعدادات" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-200/50 shadow-lg z-40 lg:hidden">
      <div className="grid grid-cols-5 gap-1 px-2 py-2">
        {quickActions.map((action) => {
          const isActive = location.pathname === action.path;
          return (
            <Link
              key={action.id}
              to={action.path}
              className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <action.icon className="h-5 w-5 mb-1" />
              <span className="text-xs font-medium">{action.label}</span>
            </Link>
          );
        })}
      </div>

      {/* Quick Stats Bar */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 px-4 py-2 text-center border-t border-gray-100">
        <div className="flex items-center justify-center space-x-6 space-x-reverse text-xs text-gray-600">
          <div className="flex items-center space-x-1 space-x-reverse">
            <Zap className="h-3 w-3 text-green-500" />
            <span>النظام متصل</span>
          </div>
          <div className="flex items-center space-x-1 space-x-reverse">
            <Users className="h-3 w-3 text-blue-500" />
            <span>1,247 مستخدم نشط</span>
          </div>
          <div className="flex items-center space-x-1 space-x-reverse">
            <Calendar className="h-3 w-3 text-purple-500" />
            <span>{new Date().toLocaleDateString("ar-SA")}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
