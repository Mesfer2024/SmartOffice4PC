// محتوى إعادة تصميم مراقبة النظام
// يركز على المراقبة الفورية للنظام بدلاً من التقارير

const systemMonitoringTabs = [
  {
    id: "servers",
    name: "الخوادم",
    icon: "Cpu",
    content: {
      title: "مراقبة الخوادم",
      metrics: [
        {
          name: "معالج خادم الذكاء الاصطناعي",
          value: 68,
          status: "normal",
          details: "Intel Xeon E5-2690 v4",
        },
        {
          name: "ذاكرة خادم قواعد البيانات",
          value: 72,
          status: "normal",
          details: "32GB DDR4 ECC",
        },
        {
          name: "تخزين الملفات",
          value: 45,
          status: "good",
          details: "2TB NVMe SSD",
        },
        {
          name: "خادم النسخ الاحتياطي",
          value: 12,
          status: "excellent",
          details: "10TB HDD RAID 5",
        },
      ],
    },
  },
  {
    id: "network",
    name: "الشبكة",
    icon: "Network",
    content: {
      title: "مراقبة الشبكة",
      metrics: [
        {
          name: "سرعة الإنترنت",
          value: "1 Gbps",
          status: "optimal",
          latency: "12ms",
        },
        {
          name: "حركة البيانات الداخلية",
          value: "450 Mbps",
          status: "normal",
          utilization: "45%",
        },
        {
          name: "اتصالات المستخدمين",
          value: "2,847",
          status: "stable",
          concurrent: "عدد الاتصالات المتزامنة",
        },
      ],
    },
  },
  {
    id: "database",
    name: "قواعد البيانات",
    icon: "Database",
    content: {
      title: "مراقبة قواعد البيانات",
      metrics: [
        {
          name: "قاعدة بيانات المستخدمين",
          responseTime: "2.3ms",
          status: "healthy",
          connections: 45,
        },
        {
          name: "قاعدة بيانات الملفات",
          responseTime: "5.1ms",
          status: "healthy",
          size: "2.4TB",
        },
        {
          name: "قاعدة بيانات السجلات",
          responseTime: "1.8ms",
          status: "optimal",
          throughput: "1,200 queries/sec",
        },
      ],
    },
  },
  {
    id: "security",
    name: "الأمان",
    icon: "Shield",
    content: {
      title: "مراقبة الأمان",
      alerts: [
        {
          level: "info",
          message: "محاولة دخول من عنوان IP جديد",
          time: "منذ 5 دقائق",
          resolved: true,
        },
        {
          level: "warning",
          message: "كثرة المحاولات الفاشلة لتسجيل الدخول",
          time: "منذ ساعة",
          resolved: false,
        },
      ],
      metrics: {
        threatsBlocked: 12,
        firewallStatus: "نشط",
        lastScan: "منذ 30 دقيقة",
        vulnerabilities: 0,
      },
    },
  },
  {
    id: "logs",
    name: "السجلات",
    icon: "FileText",
    content: {
      title: "سجلات النظام",
      recentLogs: [
        {
          timestamp: "2024-01-15 14:30:25",
          level: "INFO",
          service: "Authentication",
          message: "User login successful: admin@system.local",
        },
        {
          timestamp: "2024-01-15 14:29:18",
          level: "WARN",
          service: "Database",
          message: "High CPU usage detected on DB server",
        },
        {
          timestamp: "2024-01-15 14:28:45",
          level: "ERROR",
          service: "API Gateway",
          message: "Rate limit exceeded for IP 192.168.1.100",
        },
      ],
    },
  },
];

// KPIs للمراقبة الفورية
const systemKPIs = [
  {
    title: "حالة النظام",
    value: "تعمل بكفاءة",
    uptime: "99.98%",
    icon: "CheckCircle",
    color: "green",
  },
  {
    title: "استخدام الخادم",
    value: "68%",
    description: "ضمن الحدود الطبيعية",
    icon: "Cpu",
    color: "blue",
  },
  {
    title: "حالة قاعدة البيانات",
    value: "مستقرة",
    responseTime: "2.3ms",
    icon: "Database",
    color: "purple",
  },
  {
    title: "الأمان والحماية",
    value: "آمن",
    threats: "0 تهديدات نشطة",
    icon: "Shield",
    color: "orange",
  },
];

export { systemMonitoringTabs, systemKPIs };
