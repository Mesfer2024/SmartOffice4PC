'use client';

import React, { ReactNode } from "react";
import { StatsCard } from "./StatsCard";
import { ServiceGrid } from "./ServiceGrid";
import { Activity, Brain } from "lucide-react";

interface DashboardSectionProps {
  title?: string;
  subtitle?: string;
  showStats?: boolean;
  showServices?: boolean;
  showActivity?: boolean;
  children?: ReactNode;
}

const defaultStats = [
  {
    title: "طلباتي المكتملة",
    value: "127",
    change: "+12.5%",
    icon: "CheckCircle",
    color: "#10B981",
    trend: "up" as const,
  },
  {
    title: "المهام المنجزة اليوم",
    value: "8",
    change: "+3",
    icon: "Calendar",
    color: "#3B82F6",
    trend: "up" as const,
  },
  {
    title: "معدل إنتاجيتي",
    value: "92.5%",
    change: "+2.1%",
    icon: "Target",
    color: "#8B5CF6",
    trend: "up" as const,
  },
  {
    title: "متوسط وقت إنجاز المهام",
    value: "45 دقيقة",
    change: "-8 دقائق",
    icon: "Clock",
    color: "#F59E0B",
    trend: "down" as const,
  },
];

const recentActivity = [
  {
    action: "ترجمة مستند",
    user: "أحمد محمد",
    time: "منذ 5 دقائق",
    status: "مكتمل",
  },
  {
    action: "تحليل نص",
    user: "فاطمة علي",
    time: "منذ 12 دقيقة",
    status: "مكتمل",
  },
  {
    action: "معالجة صورة",
    user: "محمد أحمد",
    time: "منذ 18 دقيقة",
    status: "قيد المعالجة",
  },
  {
    action: "مساعد ذكي",
    user: "سارة حسن",
    time: "منذ 25 دقيقة",
    status: "مكتمل",
  },
];

export const DashboardSection: React.FC<DashboardSectionProps> = ({
  title = "لوحة التحكم",
  subtitle = "نظرة عامة على أنشطتك",
  showStats = true,
  showServices = true,
  showActivity = true,
  children,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مكتمل':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'قيد المعالجة':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="py-8 space-y-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2 text-right">
          {title}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 text-right">
          {subtitle}
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-4"></div>
      </div>

      {/* Custom Content */}
      {children && (
        <div className="mb-8">
          {children}
        </div>
      )}

      {/* Statistics */}
      {showStats && (
        <div className="space-y-6">
          <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
              <Activity className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              إحصائ��اتي الشخصية
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {defaultStats.map((stat, index) => (
              <StatsCard
                key={index}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                icon={stat.icon}
                color={stat.color}
                trend={stat.trend}
              />
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Services Overview */}
        {showServices && (
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Brain className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  خدمات الذكاء الاصطناعي
                </h2>
              </div>
              
              <ServiceGrid 
                title=""
                columns={2}
              />
            </div>
          </div>
        )}

        {/* Recent Activity */}
        {showActivity && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  النشاطات الأخيرة
                </h2>
              </div>
              
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors duration-200"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        {activity.action}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        بواسطة {activity.user}
                      </p>
                    </div>
                    <div className="text-left space-y-1">
                      <span
                        className={`inline-block px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(activity.status)}`}
                      >
                        {activity.status}
                      </span>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-4 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200 font-medium">
                عرض جميع النشاطات
              </button>
            </div>

            {/* System Status */}
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
              <div className="flex items-center space-x-3 space-x-reverse rtl:space-x-reverse mb-6">
                <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Activity className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  حالة النظام
                </h2>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">خوادم الذكاء الاصطناعي</span>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 border border-green-200">
                    متصل
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">قاعدة البيانات</span>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 border border-green-200">
                    متصل
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">خدمات التخزين</span>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800 border border-yellow-200">
                    صيانة
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">شبكة التوصيل</span>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 border border-green-200">
                    متصل
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
