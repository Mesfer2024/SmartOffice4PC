import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { ProfessionalButton } from '../components/ui/professional-button';
import { 
  ProfessionalCard, 
  ProfessionalCardHeader, 
  ProfessionalCardTitle, 
  ProfessionalCardDescription, 
  ProfessionalCardContent,
  ProfessionalCardFooter 
} from '../components/ui/professional-card';
import { Sun, Moon, Palette, Eye, Settings, CheckCircle } from 'lucide-react';

const ProfessionalThemeDemo: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();

  const colorPalette = [
    { name: 'الأزرق الكحلي', class: 'bg-primary-600', description: 'للثقة والاستقرار' },
    { name: 'الأخضر الداكن', class: 'bg-success-600', description: 'للنجاح والإيجابية' },
    { name: 'البنفسجي المكتوم', class: 'bg-accent-600', description: 'للتمييز الأنيق' },
    { name: 'الرمادي المتوازن', class: 'bg-neutral-500', description: 'للحيادية والأناقة' },
  ];

  return (
    <div className="min-h-screen bg-bg-primary p-6 theme-transition" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-text-primary">
            نظام الألوان الاحترافي الجديد
          </h1>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            مصمم خصيصاً لبيئة اتخاذ القرار الإداري مع تركيز على الاحترافية والوضوح البصري
          </p>
          
          <div className="flex items-center justify-center gap-4">
            <ProfessionalButton
              onClick={toggleDarkMode}
              variant="outline"
              size="lg"
              className="gap-2"
            >
              {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              {isDarkMode ? 'الوضع المضيء' : 'الوضع المظلم'}
            </ProfessionalButton>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ProfessionalCard variant="elevated">
            <ProfessionalCardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary-100 dark:bg-primary-900/20">
                  <Eye className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                </div>
                <ProfessionalCardTitle>
                  تجربة بصرية محسنة
                </ProfessionalCardTitle>
              </div>
            </ProfessionalCardHeader>
            <ProfessionalCardContent>
              <ProfessionalCardDescription>
                ألوان مصممة خصيصاً لتقليل إجهاد العين وتحسين التركيز أثناء العمل الطويل
              </ProfessionalCardDescription>
            </ProfessionalCardContent>
          </ProfessionalCard>

          <ProfessionalCard variant="elevated">
            <ProfessionalCardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success-100 dark:bg-success-900/20">
                  <CheckCircle className="h-6 w-6 text-success-600 dark:text-success-400" />
                </div>
                <ProfessionalCardTitle>
                  معايير الوصولية
                </ProfessionalCardTitle>
              </div>
            </ProfessionalCardHeader>
            <ProfessionalCardContent>
              <ProfessionalCardDescription>
                التزام كامل بمعايير WCAG AA/AAA لضمان إمكانية الوصول للجميع
              </ProfessionalCardDescription>
            </ProfessionalCardContent>
          </ProfessionalCard>

          <ProfessionalCard variant="elevated">
            <ProfessionalCardHeader>
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent-100 dark:bg-accent-900/20">
                  <Settings className="h-6 w-6 text-accent-600 dark:text-accent-400" />
                </div>
                <ProfessionalCardTitle>
                  تناسق موحد
                </ProfessionalCardTitle>
              </div>
            </ProfessionalCardHeader>
            <ProfessionalCardContent>
              <ProfessionalCardDescription>
                نظام ألوان موحد عبر جميع المكونات والواجهات لتجربة متسقة
              </ProfessionalCardDescription>
            </ProfessionalCardContent>
          </ProfessionalCard>
        </div>

        {/* Color Palette Demo */}
        <ProfessionalCard size="lg">
          <ProfessionalCardHeader>
            <div className="flex items-center gap-3">
              <Palette className="h-8 w-8 text-primary-600 dark:text-primary-400" />
              <div>
                <ProfessionalCardTitle size="lg">
                  لوحة الألوان الاحترافية
                </ProfessionalCardTitle>
                <ProfessionalCardDescription>
                  الألوان الأساسية المختارة بعناية للاستخدام الإداري
                </ProfessionalCardDescription>
              </div>
            </div>
          </ProfessionalCardHeader>
          <ProfessionalCardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {colorPalette.map((color, index) => (
                <div key={index} className="space-y-3">
                  <div className={`h-20 w-full rounded-lg ${color.class} shadow-sm`}></div>
                  <div>
                    <h4 className="font-medium text-text-primary">{color.name}</h4>
                    <p className="text-sm text-text-tertiary">{color.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </ProfessionalCardContent>
        </ProfessionalCard>

        {/* Button Variants Demo */}
        <ProfessionalCard size="lg">
          <ProfessionalCardHeader>
            <ProfessionalCardTitle size="lg">
              أنواع الأزرار الاحترافية
            </ProfessionalCardTitle>
            <ProfessionalCardDescription>
              مجموعة متنوعة من الأزرار المصممة للاستخدام الإداري
            </ProfessionalCardDescription>
          </ProfessionalCardHeader>
          <ProfessionalCardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-3">
                <h4 className="font-medium text-text-primary">أساسي</h4>
                <ProfessionalButton variant="primary" className="w-full">
                  زر أساسي
                </ProfessionalButton>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium text-text-primary">ثانوي</h4>
                <ProfessionalButton variant="secondary" className="w-full">
                  زر ثانوي
                </ProfessionalButton>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium text-text-primary">نجاح</h4>
                <ProfessionalButton variant="success" className="w-full">
                  زر النجاح
                </ProfessionalButton>
              </div>
              <div className="space-y-3">
                <h4 className="font-medium text-text-primary">تمييز</h4>
                <ProfessionalButton variant="accent" className="w-full">
                  زر التمييز
                </ProfessionalButton>
              </div>
            </div>
          </ProfessionalCardContent>
        </ProfessionalCard>

        {/* Current Theme Status */}
        <ProfessionalCard variant="outlined">
          <ProfessionalCardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {isDarkMode ? (
                  <Moon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                ) : (
                  <Sun className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                )}
                <div>
                  <h3 className="font-medium text-text-primary">
                    الوضع الحالي: {isDarkMode ? 'المظلم' : 'المضيء'}
                  </h3>
                  <p className="text-sm text-text-tertiary">
                    {isDarkMode 
                      ? 'مثالي للعمل في البيئات قليلة الإضاءة' 
                      : 'مثالي للعمل في البيئات المضيئة'
                    }
                  </p>
                </div>
              </div>
              <ProfessionalButton
                onClick={toggleDarkMode}
                variant="outline"
                size="sm"
              >
                تبديل
              </ProfessionalButton>
            </div>
          </ProfessionalCardContent>
        </ProfessionalCard>
      </div>
    </div>
  );
};

export default ProfessionalThemeDemo;
