'use client';

import React, { ReactNode } from "react";
import { ServiceCard } from "./ServiceCard";

interface Service {
  title: string;
  description: string;
  icon: string;
  color: string;
  href: string;
  usage?: number;
  requests?: string;
  status?: 'نشط' | 'غير نشط' | 'تجريبي' | 'صيانة';
  gradient?: string;
}

interface ServiceGridProps {
  title?: string;
  columns?: number;
  services?: Service[];
  children?: ReactNode;
}

const defaultServices: Service[] = [
  {
    title: "الترجمة الذكية",
    description: "ترجمة النصوص والمستندات بدقة عالية",
    icon: "Languages",
    color: "#3B82F6",
    gradient: "from-blue-500 to-cyan-500",
    usage: 89,
    requests: "2,341",
    status: "نشط",
    href: "/ai/translation",
  },

  {
    title: "التعرف على الكلام",
    description: "تحويل الكلام إلى نص وتحليله",
    icon: "Mic",
    color: "#F59E0B",
    gradient: "from-orange-500 to-red-500",
    usage: 52,
    requests: "876",
    status: "نشط",
    href: "/ai/speech",
  },
  {
    title: "المساعد الذكي",
    description: "مساعد محادثة ذكي متقدم",
    icon: "MessageSquare",
    color: "#6366F1",
    gradient: "from-indigo-500 to-blue-500",
    usage: 94,
    requests: "3,567",
    status: "نشط",
    href: "/ai/assistant",
  },
  {
    title: "البحث الذكي",
    description: "محرك بحث ذكي في قواعد البيانات",
    icon: "Search",
    color: "#14B8A6",
    gradient: "from-teal-500 to-green-500",
    usage: 41,
    requests: "567",
    status: "تجريبي",
    href: "/search",
  },
];

export const ServiceGrid: React.FC<ServiceGridProps> = ({
  title = "الخدمات الذكية",
  columns = 3,
  services = defaultServices,
  children,
}) => {
  const getGridCols = (cols: number) => {
    switch (cols) {
      case 1: return 'grid-cols-1';
      case 2: return 'grid-cols-1 md:grid-cols-2';
      case 3: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
      case 4: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
      case 5: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5';
      case 6: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6';
      default: return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';
    }
  };

  return (
    <div className="w-full">
      {title && (
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 text-right">
            {title}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mr-auto"></div>
        </div>
      )}

      {children && (
        <div className="mb-8">
          {children}
        </div>
      )}

      <div className={`grid ${getGridCols(columns)} gap-6`}>
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            icon={service.icon}
            color={service.color}
            gradient={service.gradient}
            usage={service.usage}
            requests={service.requests}
            status={service.status}
            href={service.href}
          />
        ))}
      </div>

      {services.length === 0 && (
        <div className="text-center py-16">
          <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            لا توجد خدمات متاحة
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            يرجى إضافة خدمات لعرضها هنا
          </p>
        </div>
      )}
    </div>
  );
};
