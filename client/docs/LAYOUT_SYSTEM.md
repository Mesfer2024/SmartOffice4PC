# نظام التخطيط والمسافات الموحدة

## Unified Layout and Spacing System

هذا الدليل يشرح كيفية استخدام نظام التخطيط والمسافات الموحدة الجديد في المشروع.

## 📋 المحتويات

1. [نظرة عامة](#نظرة-عامة)
2. [المكونات الأساسية](#المكونات-الأساسية)
3. [إعدادات المسافات](#إعدادات-المسافات)
4. [كيفية الاستخدام](#كيفية-الاستخدام)
5. [أمثلة عملية](#أمثلة-عملية)
6. [أفضل الممارسات](#أفضل-الممارسات)

## 🎯 نظرة عامة

تم تطوير نظام موحد لل��خطيط والمسافات لضمان:

- **الاتساق البصري**: مسافات موحدة في جميع الصفحات
- **سهولة الصيانة**: مكونات قابلة لإعادة الاستخدام
- **الاستجابة**: تخطيط يتكيف مع جميع أحجام الشاشات
- **قابلية التخصيص**: إعدادات مرنة وقابلة للتعديل

## 🏗️ المكونات الأساسية

### 1. MainLayout

المكون الرئيسي الذي يحتوي على:

- الشريط الجانبي الثابت
- منطقة المحتوى الرئيسية
- الهيدر والفوتر

### 2. PageLayout

مكون wrapper للصفحات الفردية مع دعم:

- العناوين والأوصاف
- إجراءات الهيدر
- أنواع مختلفة من المحتوى

### 3. ContentCard

بطاقة محتوى مع مسافات موحدة

### 4. GridLayout

نظام شبكة responsive للتخطيط

## ⚙️ إعدادات المسافات

### أبعاد الشريط الجانبي

```typescript
sidebar: {
  widthExpanded: 288px,  // عند الفتح
  widthCollapsed: 64px,  // عند الإغلاق
}
```

### مسافات المحتوى

```typescript
content: {
  spacingFromSidebar: {
    expanded: 40px,   // مع ال��ريط المفتوح
    collapsed: 24px,  // مع الشريط المغلق
  },
  padding: {
    mobile: 16px,
    tablet: 24px,
    desktop: 32px,
    large: 40px,
  }
}
```

## 🚀 كيفية الاستخدام

### 1. استخدام PageLayout للصفحات الجديدة

```tsx
import { PageLayout, ContentCard, GridLayout } from "@/components/PageLayout";

export default function MyPage() {
  return (
    <PageLayout
      title="عنوان الصفحة"
      subtitle="وصف الصفحة"
      contentType="wide"
      headerActions={<Button>إجراء</Button>}
    >
      <ContentCard title="البطاقة الأولى">{/* محتوى البطاقة */}</ContentCard>

      <GridLayout cols={{ sm: 1, md: 2, lg: 3 }}>
        {/* عناصر الشبكة */}
      </GridLayout>
    </PageLayout>
  );
}
```

### 2. استخدام hook التخطيط

```tsx
import { useLayout } from "@/hooks/useLayout";

export default function MyComponent() {
  const {
    sidebarOpen,
    isMobile,
    contentWidth,
    toggleSidebar,
    getResponsivePadding,
  } = useLayout();

  return (
    <div style={{ width: contentWidth, padding: getResponsivePadding() }}>
      {/* المحتوى */}
    </div>
  );
}
```

### 3. استخدام إعدادات التخطيط

```tsx
import { LAYOUT_CONFIG, getResponsiveSpacing } from "@/config/layout.config";

const padding = getResponsiveSpacing("desktop"); // 32px
const sidebarWidth = LAYOUT_CONFIG.sidebar.widthExpanded; // 288px
```

## 📱 أنواع المحتوى المدعومة

### default

التخطيط القياسي للصفحات العادية

### dense

للصفحات التي تحتوي على محتوى كثيف (مثل الجداول)

### minimal

للصفحات البسيطة (مثل النماذج)

### wide

للصفحات التي تحتاج عرض كامل (مثل لوحات التحكم)

## 💡 أمثلة عملية

### صفحة بجدول بيانات

```tsx
<PageLayout
  title="إدارة المستخدمين"
  contentType="dense"
  headerActions={<Button>إضافة مستخدم</Button>}
>
  <ContentCard noPadding>
    <DataTable data={users} />
  </ContentCard>
</PageLayout>
```

### صفحة نموذج

```tsx
<PageLayout title="إعدادات الحساب" contentType="minimal">
  <ContentCard title="المعلومات الشخصية">
    <UserForm />
  </ContentCard>
</PageLayout>
```

### لوحة تحكم

```tsx
<PageLayout
  title="لوحة التحكم"
  contentType="wide"
  headerActions={<RefreshButton />}
>
  <GridLayout cols={{ sm: 1, md: 2, lg: 4 }}>
    <StatsCard />
    <StatsCard />
    <StatsCard />
    <StatsCard />
  </GridLayout>
</PageLayout>
```

## 🎨 تخصيص المسافات

### عبر CSS Variables

```css
:root {
  --sidebar-width-expanded: 320px;
  --content-padding-desktop: 40px;
  --content-spacing-from-sidebar: 48px;
}
```

### عبر Tailwind Classes

```tsx
<div className="pr-12 rtl:pl-12 rtl:pr-8 pt-10 pb-10">
  {/* محتوى مع مسافات مخصصة */}
</div>
```

## ✅ أفضل الممارسات

### ✅ افعل

- استخدم `PageLayout` لجميع الصفحات الجديدة
- استخدم `ContentCard` للمحتوى المنظم
- استخدم `GridLayout` للتخطيطات المتجاوبة
- اتبع نسق المسافات المحدد مسبقاً
- اختبر التخطيط على جميع أحجام الشاشات

### ❌ لا تفعل

- لا تستخدم مسافات ثابتة بـ px
- لا تخل بالهيكل الموحد للتخطيط
- لا تتجاهل حالة الشريط الجانبي
- لا تستخدم !important إلا للضرورة القصوى

## 🔧 استكشاف الأخطاء

### مشكلة: المحتوى يتداخل مع الشريط الجانبي

**الحل**: تأكد من استخدام `main-content-container` مع الفئات الصحيحة

### مشكلة: المسافات غير متسقة على الأجهزة المختلفة

**الحل**: استخدم `getResponsiveSpacing()` أو CSS media queries

### مشكلة: التخطيط لا يستجيب للتغييرات

**الحل**: تأكد من استيراد وتطبيق `layout-spacing.css`

## 📦 الملفات ذات الصلة

- `client/components/MainLayout.tsx` - التخطيط الرئيسي
- `client/components/PageLayout.tsx` - مكونات الصفحات
- `client/components/PageContentWrapper.tsx` - wrapper المحتوى
- `client/styles/layout-spacing.css` - أنماط CSS
- `client/config/layout.config.ts` - إعدادات التخطيط
- `client/hooks/useLayout.ts` - hook إدارة التخطيط

## 🔄 التحديثات المستقبلية

- [ ] دعم وضع الشاشة الكاملة
- [ ] خيارات تخطيط إضافية
- [ ] تحسينات الأداء
- [ ] دعم الثيمات المتقدمة
- [ ] نظام Grid مطور

---

**تاريخ آخر تحديث**: يناير 2025  
**الإصدار**: 1.0.0
