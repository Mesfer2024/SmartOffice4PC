# دليل تطبيق إعدادات النماذج اللغوية على جميع الخدمات

## نظرة عامة

تم تطوير نظام شامل لإدارة إعدادات النماذج اللغوية على مستوى كل خدمة فردية في المكتب الذكي. يسمح هذا النظام للمستخدمين بتخصيص النماذج المستخدمة في كل خدمة بشكل منفصل.

## المكونات الأساسية

### 1. `ServiceLLMSettings` - المكون الرئيسي
```typescript
import ServiceLLMSettings, { LLMSettings } from '@/components/ServiceLLMSettings';
```

### 2. `useServiceLLMSettings` - Hook إدارة الحالة
```typescript
import { useServiceLLMSettings } from '@/hooks/useServiceLLMSettings';
```

### 3. `LLMSettingsButton` - مكون الأيقونة
```typescript
import LLMSettingsButton, { QuickLLMButton, LLMIconButton } from '@/components/LLMSettingsButton';
```

## طريقة التطبيق على أي خدمة

### الخطوة 1: إضافة الاستيرادات

```typescript
// في بداية ملف الخدمة
import ServiceLLMSettings, { LLMSettings } from '@/components/ServiceLLMSettings';
import { useServiceLLMSettings } from '@/hooks/useServiceLLMSettings';
// أو استخدام المكون الجاهز
import LLMSettingsButton from '@/components/LLMSettingsButton';
```

### الخطوة 2: إضافة Hook الإدارة

```typescript
export default function YourServiceComponent() {
  const {
    llmSettings,
    showLLMSettings,
    setShowLLMSettings,
    handleLLMSettingsSave
  } = useServiceLLMSettings('service-name', 'service-type');

  // باقي المكون...
}
```

### الخطوة 3: إضافة الأيقونة في الواجهة

```typescript
// طريقة سريعة - استخدام المكون الجاهز
<LLMSettingsButton 
  serviceName="اسم الخدمة"
  serviceType="نوع الخدمة"
  variant="default" // أو "compact" أو "minimal"
/>

// أو الطريقة اليدوية
<div
  onClick={() => setShowLLMSettings(true)}
  className="bg-gradient-to-r from-violet-500 to-purple-600 border border-violet-400 rounded-lg px-3 py-2 shadow-sm flex items-center gap-2 hover:from-violet-600 hover:to-purple-700 cursor-pointer transition-all duration-200 transform hover:scale-105"
  title="إعدادات النماذج اللغوية"
>
  <Brain className="h-4 w-4 text-white" />
  <span className="text-white text-xs font-medium">النماذج اللغوية</span>
</div>
```

### الخطوة 4: إضافة المودال في نهاية المكون

```typescript
return (
  <div>
    {/* محتوى الخدمة */}
    
    {/* مودال إعدادات النماذج اللغوية */}
    <ServiceLLMSettings
      serviceName="اسم الخدمة"
      serviceType="نوع الخدمة"
      isOpen={showLLMSettings}
      onClose={() => setShowLLMSettings(false)}
      onSave={handleLLMSettingsSave}
      currentSettings={llmSettings}
    />
  </div>
);
```

## أنواع الخدمات المدعومة

- `content-generation` - توليد المحتوى
- `translation` - الترجمة
- `speech-to-text` - تحويل الصوت إلى نص
- `grammar-check` - التدقيق اللغوي
- `summarization` - التلخيص
- `general` - عام (للخدمات الأخرى)

## الإعدادات المتاحة لكل خدمة

### النموذج الأساسي (Primary Model)
- **تحديد تلقائي (الذكاء الهجين)** - موصى به
- **عَلّام فقط** - للدقة المحلية
- **نماذج عالمية فقط** - للإبداع والشمولية

### النماذج المساعدة (Auxiliary Models)
- **تضمين عَلّام للتدقيق اللغوي المحلي**
- **تضمين نماذج عالمية لتحسين الإبداع**
- **تفعيل نماذج اللهجات الإقليمية** (للصوت إلى نص)
- **تفعيل نماذج الترجمة المتخصصة** (للترجمة)
- **تخصص المجال** (لتوليد المحتوى)
- **دعم الترجمة متعددة اللغات** (للترجمة)

### الإعدادات المتقدمة
- **سرعة الاستجابة**: سريع/متوازن/دقيق
- **عتبة الثقة**: 50% - 100%
- **الوعي السياقي**: تذكر السياق السابق
- **التعلم التكيفي**: تحسين الأداء بناءً على التفاعل

## مثال كامل - تطبيق على خدمة جديدة

```typescript
import React, { useState } from 'react';
import LLMSettingsButton from '@/components/LLMSettingsButton';
import { useServiceLLMSettings } from '@/hooks/useServiceLLMSettings';

export default function NewService() {
  const [content, setContent] = useState('');
  
  const {
    llmSettings,
    showLLMSettings,
    setShowLLMSettings,
    handleLLMSettingsSave
  } = useServiceLLMSettings('new-service', 'general');

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">الخدمة الجديدة</h1>
        
        {/* إعدادات النماذج اللغوية */}
        <LLMSettingsButton 
          serviceName="الخدمة الجديدة"
          serviceType="general"
        />
      </div>

      {/* محتوى الخدمة */}
      <div className="bg-white rounded-lg p-6">
        {/* المحتوى هنا */}
      </div>
    </div>
  );
}
```

## تطبيق سريع على الخدمات الموجودة

### 1. استبدال الكود الحالي

بدلاً من:
```typescript
<div onClick={() => setShowSettingsModal(true)}>
  <Settings className="h-4 w-4" />
  <span>الإعدادات</span>
</div>
```

استخدم:
```typescript
<div onClick={() => setShowSettingsModal(true)}>
  <Settings className="h-4 w-4" />
  <span>إعدادات الخدمة</span>
</div>

<LLMSettingsButton 
  serviceName="اسم الخدمة"
  serviceType="نوع الخدمة"
  variant="compact"
/>
```

### 2. قائمة الخدمات للتطبيق

#### خدمات الذكاء الاصطناعي
- ✅ `ContentGeneration.tsx` - مطبق
- ✅ `Translation.tsx` - مطبق  
- ⏳ `SpeechToText.tsx` - قيد التطبيق
- ⏳ `SpeechToTextEnhanced.tsx` - قيد التطبيق
- ⏳ `GrammarCheck.tsx` - قيد التطبيق
- ⏳ `Summarization.tsx` - قيد التطبيق
- ⏳ `SentimentAnalysis.tsx` - قيد التطبيق
- ⏳ `EntityRecognition.tsx` - قيد التطبيق
- ⏳ `SmartClassification.tsx` - قيد التطبيق
- ⏳ `OCR.tsx` - قيد التطبيق

#### المساعدات الرقمية
- ⏳ `DigitalAssistant.tsx`
- ⏳ `ModernDigitalAssistant.tsx`
- ⏳ `UnifiedDigitalAssistant.tsx`
- ⏳ `HRAssistant.tsx`
- ⏳ `CybersecurityAssistant.tsx`
- ⏳ `TechSupportAssistant.tsx`
- ⏳ `RegulationsAssistant.tsx`
- ⏳ `StrategicPlanningAssistant.tsx`

## الفوائد

1. **مرونة تامة**: كل خدمة لها إعداداتها المستقلة
2. **سهولة الاستخدام**: واجهة موحدة وبديهية
3. **تخصيص ذكي**: إعدادات افتراضية مناسبة لكل خدمة
4. **حفظ تلقائي**: الإعدادات محفوظة محلياً
5. **أداء محسن**: تحميل ذكي للنماذج حسب الحاجة

## النتيجة المتوقعة

- 🎯 تحكم دقيق في كل خدمة على حدة
- 🚀 تحسين الأداء والدقة حسب نوع المهمة
- 💡 تجربة مستخدم متطورة ومرنة
- 🔧 سهولة الصيانة والتطوير المستقبلي
