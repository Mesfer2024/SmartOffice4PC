import { type RegisteredComponent } from "@builder.io/sdk-react";
import dynamic from 'next/dynamic';

// Smart Office Layout Components
const SmartOfficeLayout = dynamic(() => 
  import('./client/components/builder/SmartOfficeLayout').then(mod => ({ default: mod.SmartOfficeLayout }))
);

const SmartOfficeHeader = dynamic(() => 
  import('./client/components/builder/SmartOfficeHeader').then(mod => ({ default: mod.SmartOfficeHeader }))
);

const SmartOfficeSidebar = dynamic(() => 
  import('./client/components/builder/SmartOfficeSidebar').then(mod => ({ default: mod.SmartOfficeSidebar }))
);

// Service Components
const ServiceCard = dynamic(() => 
  import('./client/components/builder/ServiceCard').then(mod => ({ default: mod.ServiceCard }))
);

const ServiceGrid = dynamic(() => 
  import('./client/components/builder/ServiceGrid').then(mod => ({ default: mod.ServiceGrid }))
);

const StatsCard = dynamic(() => 
  import('./client/components/builder/StatsCard').then(mod => ({ default: mod.StatsCard }))
);

const DashboardSection = dynamic(() => 
  import('./client/components/builder/DashboardSection').then(mod => ({ default: mod.DashboardSection }))
);

// Arabic Text Components
const ArabicTitle = dynamic(() => 
  import('./client/components/builder/ArabicTitle').then(mod => ({ default: mod.ArabicTitle }))
);

const ArabicText = dynamic(() => 
  import('./client/components/builder/ArabicText').then(mod => ({ default: mod.ArabicText }))
);

export const customComponents: RegisteredComponent[] = [
  {
    component: SmartOfficeLayout,
    name: 'SmartOfficeLayout',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'المكتب الذكي',
        required: true,
      },
      {
        name: 'subtitle',
        type: 'string',
        defaultValue: 'الإدارة العامة للاتصالات وتقنية المعلومات',
      },
      {
        name: 'logoUrl',
        type: 'file',
        allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg'],
      },
      {
        name: 'theme',
        type: 'string',
        enum: ['light', 'dark'],
        defaultValue: 'light',
      },
      {
        name: 'sidebarOpen',
        type: 'boolean',
        defaultValue: true,
      },
    ],
    canHaveChildren: true,
  },
  {
    component: SmartOfficeHeader,
    name: 'SmartOfficeHeader',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'المكتب الذكي',
        required: true,
      },
      {
        name: 'organization',
        type: 'string',
        defaultValue: 'المملكة العربية السعودية',
      },
      {
        name: 'department',
        type: 'string',
        defaultValue: 'الإدارة العامة للاتصالات وتقنية المعلومات',
      },
      {
        name: 'showSearch',
        type: 'boolean',
        defaultValue: true,
      },
      {
        name: 'showUserMenu',
        type: 'boolean',
        defaultValue: true,
      },
      {
        name: 'theme',
        type: 'string',
        enum: ['light', 'dark'],
        defaultValue: 'light',
      },
    ],
  },
  {
    component: SmartOfficeSidebar,
    name: 'SmartOfficeSidebar',
    inputs: [
      {
        name: 'services',
        type: 'list',
        subFields: [
          {
            name: 'id',
            type: 'string',
          },
          {
            name: 'name',
            type: 'string',
          },
          {
            name: 'path',
            type: 'string',
          },
          {
            name: 'icon',
            type: 'string',
          },
          {
            name: 'color',
            type: 'string',
          },
          {
            name: 'group',
            type: 'string',
          },
        ],
      },
      {
        name: 'collapsed',
        type: 'boolean',
        defaultValue: false,
      },
      {
        name: 'theme',
        type: 'string',
        enum: ['light', 'dark'],
        defaultValue: 'light',
      },
    ],
  },
  {
    component: ServiceCard,
    name: 'ServiceCard',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'خدمة ذكية',
        required: true,
      },
      {
        name: 'description',
        type: 'string',
        defaultValue: 'وصف الخدمة',
      },
      {
        name: 'icon',
        type: 'string',
        defaultValue: 'Brain',
      },
      {
        name: 'color',
        type: 'color',
        defaultValue: '#3B82F6',
      },
      {
        name: 'gradient',
        type: 'string',
        defaultValue: 'from-blue-500 to-cyan-500',
      },
      {
        name: 'usage',
        type: 'number',
        defaultValue: 0,
        min: 0,
        max: 100,
      },
      {
        name: 'requests',
        type: 'string',
        defaultValue: '0',
      },
      {
        name: 'status',
        type: 'string',
        enum: ['نشط', 'غير نشط', 'تجريبي', 'صيانة'],
        defaultValue: 'نشط',
      },
      {
        name: 'href',
        type: 'string',
        defaultValue: '#',
      },
    ],
  },
  {
    component: ServiceGrid,
    name: 'ServiceGrid',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'الخدمات الذكية',
      },
      {
        name: 'columns',
        type: 'number',
        defaultValue: 3,
        min: 1,
        max: 6,
      },
      {
        name: 'services',
        type: 'list',
        subFields: [
          {
            name: 'title',
            type: 'string',
          },
          {
            name: 'description',
            type: 'string',
          },
          {
            name: 'icon',
            type: 'string',
          },
          {
            name: 'color',
            type: 'color',
          },
          {
            name: 'href',
            type: 'string',
          },
        ],
      },
    ],
    canHaveChildren: true,
  },
  {
    component: StatsCard,
    name: 'StatsCard',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'إحصائية',
        required: true,
      },
      {
        name: 'value',
        type: 'string',
        defaultValue: '0',
        required: true,
      },
      {
        name: 'change',
        type: 'string',
        defaultValue: '+0%',
      },
      {
        name: 'icon',
        type: 'string',
        defaultValue: 'TrendingUp',
      },
      {
        name: 'color',
        type: 'color',
        defaultValue: '#3B82F6',
      },
      {
        name: 'trend',
        type: 'string',
        enum: ['up', 'down', 'neutral'],
        defaultValue: 'up',
      },
    ],
  },
  {
    component: DashboardSection,
    name: 'DashboardSection',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'لوحة التحكم',
        required: true,
      },
      {
        name: 'subtitle',
        type: 'string',
        defaultValue: 'نظرة عامة على أنشطتك',
      },
      {
        name: 'showStats',
        type: 'boolean',
        defaultValue: true,
      },
      {
        name: 'showServices',
        type: 'boolean',
        defaultValue: true,
      },
      {
        name: 'showActivity',
        type: 'boolean',
        defaultValue: true,
      },
    ],
    canHaveChildren: true,
  },
  {
    component: ArabicTitle,
    name: 'ArabicTitle',
    inputs: [
      {
        name: 'text',
        type: 'string',
        defaultValue: 'عنوان',
        required: true,
      },
      {
        name: 'level',
        type: 'string',
        enum: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
        defaultValue: 'h2',
      },
      {
        name: 'color',
        type: 'color',
        defaultValue: '#1F2937',
      },
      {
        name: 'alignment',
        type: 'string',
        enum: ['right', 'center', 'left'],
        defaultValue: 'right',
      },
      {
        name: 'gradient',
        type: 'boolean',
        defaultValue: false,
      },
    ],
  },
  {
    component: ArabicText,
    name: 'ArabicText',
    inputs: [
      {
        name: 'text',
        type: 'string',
        defaultValue: 'نص',
        required: true,
      },
      {
        name: 'size',
        type: 'string',
        enum: ['sm', 'base', 'lg', 'xl', '2xl'],
        defaultValue: 'base',
      },
      {
        name: 'color',
        type: 'color',
        defaultValue: '#6B7280',
      },
      {
        name: 'alignment',
        type: 'string',
        enum: ['right', 'center', 'left', 'justify'],
        defaultValue: 'right',
      },
      {
        name: 'weight',
        type: 'string',
        enum: ['normal', 'medium', 'semibold', 'bold'],
        defaultValue: 'normal',
      },
    ],
  },
];
