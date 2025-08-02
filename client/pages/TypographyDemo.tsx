import React, { useState } from 'react';
import { 
  UnifiedTypography,
  Heading1, Heading2, Heading3, Heading4, Heading5, Heading6,
  BodyText, LargeText, SmallText, CaptionText, MonoText,
  MixedTextLayout,
  useTextDirection
} from '../components/ui/unified-typography';
import { ProfessionalCard, ProfessionalCardHeader, ProfessionalCardTitle, ProfessionalCardContent } from '../components/ui/professional-card';
import { ProfessionalButton } from '../components/ui/professional-button';
import { Type, AlignLeft, AlignRight, AlignCenter, Eye, CheckCircle, AlertTriangle } from 'lucide-react';

const TypographyDemo: React.FC = () => {
  const [fontSize, setFontSize] = useState('base');
  const [showEncodingTest, setShowEncodingTest] = useState(false);

  // نصوص تجريبية مع مشاكل ترميز مختلفة
  const testTexts = {
    clean: "مرحباً بكم في المكتب الذكي - نظام إدارة متطور",
    mixed: "Welcome مرحباً 123 أهلاً وسهلاً",
    encoded: "مرحب���ا بكم في المكتب الذكي",
    numbers: "الرقم ١٢٣٤٥٦٧٨٩٠ والرقم 1234567890",
    punctuation: "مرحباً، أهلاً وسهلاً! كيف الحال؟ ممتاز.",
    long: "هذا نص طويل يوضح كيفية عمل النظام الموحد للطباعة في المكتب الذكي، حيث يتم تطبيق الخطوط المناسبة وإصلاح مشاكل الترميز تلقائياً، مما يضمن تجربة مستخدم متميزة ومتناسقة عبر جميع أجزاء النظام."
  };

  return (
    <div className="min-h-screen bg-bg-primary p-6" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* رأس الصفحة */}
        <div className="text-center space-y-4">
          <Heading1>نظام الطباعة الموحد</Heading1>
          <BodyText className="text-text-secondary max-w-2xl mx-auto">
            عرض شامل لنظام الخطوط الموحد مع إصلاح تلقائي لمشاكل الترميز
          </BodyText>
          
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <ProfessionalButton
              variant="outline"
              size="sm"
              onClick={() => setShowEncodingTest(!showEncodingTest)}
              className="gap-2"
            >
              <Eye className="h-4 w-4" />
              {showEncodingTest ? 'إخفاء' : 'عرض'} اختبار الترميز
            </ProfessionalButton>
          </div>
        </div>

        {/* العناوين */}
        <ProfessionalCard>
          <ProfessionalCardHeader>
            <ProfessionalCardTitle>العناوين الموحدة</ProfessionalCardTitle>
          </ProfessionalCardHeader>
          <ProfessionalCardContent className="space-y-4">
            <Heading1>عنوان من المستوى الأول</Heading1>
            <Heading2>عنوان من المستوى الثاني</Heading2>
            <Heading3>��نوان من المستوى الثالث</Heading3>
            <Heading4>عنوان من المستوى الرابع</Heading4>
            <Heading5>عنوان من المستوى الخامس</Heading5>
            <Heading6>عنوان من المستوى السادس</Heading6>
          </ProfessionalCardContent>
        </ProfessionalCard>

        {/* أنواع النصوص */}
        <ProfessionalCard>
          <ProfessionalCardHeader>
            <ProfessionalCardTitle>أنواع النصوص</ProfessionalCardTitle>
          </ProfessionalCardHeader>
          <ProfessionalCardContent className="space-y-4">
            <div className="space-y-3">
              <LargeText>نص كبير - يستخدم للمقدمات المهمة والنصوص البارزة</LargeText>
              <BodyText>نص أساسي - النمط الافتراضي للفقرات والمحتوى العادي</BodyText>
              <SmallText>نص صغير - يستخدم للتوضيحات والملاحظات الثانوية</SmallText>
              <CaptionText>نص توضيحي - للتسميات والعناوين الفرعية</CaptionText>
              <MonoText>نص أحادي المسافة - للأكواد والبيانات التقنية</MonoText>
            </div>
          </ProfessionalCardContent>
        </ProfessionalCard>

        {/* النصوص المختلطة */}
        <ProfessionalCard>
          <ProfessionalCardHeader>
            <ProfessionalCardTitle>النصوص المختلطة والتوجيه التلقائي</ProfessionalCardTitle>
          </ProfessionalCardHeader>
          <ProfessionalCardContent className="space-y-4">
            <MixedTextLayout>
              <BodyText>مرحباً Welcome في المكتب الذكي Smart Office</BodyText>
            </MixedTextLayout>
            <MixedTextLayout>
              <BodyText>البريد الإلكتروني: user@example.com والهاتف: +966501234567</BodyText>
            </MixedTextLayout>
            <MixedTextLayout>
              <BodyText>التاريخ: 2025/02/02 الموافق ٢٠٢٥/٠٢/٠٢</BodyText>
            </MixedTextLayout>
          </ProfessionalCardContent>
        </ProfessionalCard>

        {/* الأوزان والمحاذاة */}
        <ProfessionalCard>
          <ProfessionalCardHeader>
            <ProfessionalCardTitle>أوزان الخطوط والمحاذاة</ProfessionalCardTitle>
          </ProfessionalCardHeader>
          <ProfessionalCardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* الأوزان */}
              <div className="space-y-3">
                <Heading4>أوزان الخطوط</Heading4>
                <UnifiedTypography weight="light">خط خفيف - Light</UnifiedTypography>
                <UnifiedTypography weight="normal">خط عادي - Normal</UnifiedTypography>
                <UnifiedTypography weight="medium">خط متوسط - Medium</UnifiedTypography>
                <UnifiedTypography weight="semibold">خط شبه عريض - Semibold</UnifiedTypography>
                <UnifiedTypography weight="bold">خط عريض - Bold</UnifiedTypography>
              </div>
              
              {/* المحاذاة */}
              <div className="space-y-3">
                <Heading4>أنواع المحاذاة</Heading4>
                <UnifiedTypography align="right">محاذاة يمين</UnifiedTypography>
                <UnifiedTypography align="center">محاذاة وسط</UnifiedTypography>
                <UnifiedTypography align="left">محاذاة شمال</UnifiedTypography>
                <UnifiedTypography align="justify">محاذاة مبررة للنصوص الطويلة التي تحتاج توزيع متساوي</UnifiedTypography>
              </div>
            </div>
          </ProfessionalCardContent>
        </ProfessionalCard>

        {/* اختبار إصلاح الترميز */}
        {showEncodingTest && (
          <ProfessionalCard variant="outlined">
            <ProfessionalCardHeader>
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-warning-600" />
                <ProfessionalCardTitle>اختبار إصلاح الترميز التلقائي</ProfessionalCardTitle>
              </div>
            </ProfessionalCardHeader>
            <ProfessionalCardContent className="space-y-6">
              {Object.entries(testTexts).map(([key, text], index) => (
                <div key={key} className="space-y-2 p-4 rounded-lg bg-bg-tertiary">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-success-600" />
                    <SmallText className="font-medium text-text-secondary">
                      اختبار {index + 1}: {key === 'clean' ? 'نص نظيف' : 
                                        key === 'mixed' ? 'نص مختلط' :
                                        key === 'encoded' ? 'ترميز معطوب' :
                                        key === 'numbers' ? 'أرقام مختلطة' :
                                        key === 'punctuation' ? 'علامات ترقيم' : 'نص طويل'}
                    </SmallText>
                  </div>
                  <BodyText className="font-medium">قبل الإصلاح:</BodyText>
                  <div className="p-3 bg-bg-secondary rounded border font-mono text-sm text-text-tertiary">
                    {text}
                  </div>
                  <BodyText className="font-medium">بعد الإصلاح:</BodyText>
                  <div className="p-3 bg-success-50 dark:bg-success-900/20 rounded border">
                    <UnifiedTypography>{text}</UnifiedTypography>
                  </div>
                </div>
              ))}
            </ProfessionalCardContent>
          </ProfessionalCard>
        )}

        {/* الخصائص التقنية */}
        <ProfessionalCard>
          <ProfessionalCardHeader>
            <ProfessionalCardTitle>الخصائص التقنية للنظام</ProfessionalCardTitle>
          </ProfessionalCardHeader>
          <ProfessionalCardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="space-y-2">
                <Heading5>الخطوط المستخدمة</Heading5>
                <SmallText>• Cairo (العربية الأساسي)</SmallText>
                <SmallText>• Inter (اللاتينية الأساسي)</SmallText>
                <SmallText>• Noto Sans Arabic (احتياطي)</SmallText>
              </div>
              
              <div className="space-y-2">
                <Heading5>الميزات</Heading5>
                <SmallText>• إصلاح تلقائي للترميز</SmallText>
                <SmallText>• اكتشاف اتجاه النص</SmallText>
                <SmallText>• دعم النصوص المختلطة</SmallText>
              </div>
              
              <div className="space-y-2">
                <Heading5>التوافق</AmilySmallText>
                <SmallText>• جميع المتصفحات الحديثة</SmallText>
                <SmallText>• الأجهزة المحمولة</SmallText>
                <SmallText>• قارئات الشاشة</SmallText>
              </div>
            </div>
          </ProfessionalCardContent>
        </ProfessionalCard>

      </div>
    </div>
  );
};

export default TypographyDemo;