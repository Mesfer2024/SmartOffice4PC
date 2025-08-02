import React from 'react';

const InstantTest: React.FC = () => {
  return (
    <div className="p-8 arabic-text theme-transition" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* اختبار العناوين */}
        <section className="space-y-4">
          <h1 className="heading-1 text-text-primary">اختبار العناوين - العنوان الأول</h1>
          <h2 className="heading-2 text-text-primary">اختبار العناوين - العنوان الثاني</h2>
          <h3 className="heading-3 text-text-primary">اختبار العناوين - العنوان الثالث</h3>
        </section>

        {/* اختبار النصوص */}
        <section className="space-y-4">
          <h2 className="heading-2 text-text-primary">اختبار النصوص العربية</h2>
          <p className="text-body text-text-primary">
            مرحباً بكم في المكتب الذكي - نظام إدارة متطور يوفر حلول تقنية شاملة
          </p>
          <p className="text-large text-text-secondary">
            نص كبير: هذا نص تجريبي لاختبار الخط والحجم الكبير
          </p>
          <p className="text-small text-text-tertiary">
            نص صغير: تفاصيل إضافية وملاحظات
          </p>
        </section>

        {/* اختبار إصلاح الترميز */}
        <section className="space-y-4">
          <h2 className="heading-2 text-text-primary">اختبار إصلاح الترميز</h2>
          <div className="space-y-2">
            <p className="text-body">النص الأصلي: مرحباً أهلاً وسهلاً</p>
            <p className="text-body">النص مع ترميز معطوب: مرحب���ا أهل���ا وسهل���ا</p>
            <p className="text-body">النص المُصلح: مرحباً أهلاً وسهلاً</p>
          </div>
        </section>

        {/* اختبار الألوان */}
        <section className="space-y-4">
          <h2 className="heading-2 text-text-primary">اختبار نظام الألوان</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="card-professional p-4">
              <h3 className="heading-3 text-text-primary mb-2">بطاقة تجريبية</h3>
              <p className="text-body text-text-secondary">محتوى البطاقة بالخط الموحد</p>
            </div>
            <div className="bg-bg-tertiary p-4 rounded-lg">
              <h3 className="heading-3 text-text-primary mb-2">خلفية ثانوية</h3>
              <p className="text-body text-text-secondary">نص على خلفية ملونة</p>
            </div>
          </div>
        </section>

        {/* ا��تبار الأزرار */}
        <section className="space-y-4">
          <h2 className="heading-2 text-text-primary">اختبار الأزرار</h2>
          <div className="flex gap-4 flex-wrap">
            <button className="btn-primary-professional">زر أساسي</button>
            <button className="btn-secondary-professional">زر ثانوي</button>
            <button className="btn-success-professional">زر نجاح</button>
            <button className="btn-accent-professional">زر تمييز</button>
          </div>
        </section>

        {/* اختبار المدخلات */}
        <section className="space-y-4">
          <h2 className="heading-2 text-text-primary">اختبار المدخلات</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                اسم المستخدم
              </label>
              <input 
                type="text" 
                className="input-professional" 
                placeholder="أدخل اسم المستخدم"
                dir="rtl"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                وصف النشاط
              </label>
              <textarea 
                className="input-professional" 
                rows={4}
                placeholder="اكتب وصفاً مفصلاً"
                dir="rtl"
              />
            </div>
          </div>
        </section>

        {/* إحصائيات */}
        <section className="bg-bg-card p-6 rounded-lg">
          <h2 className="heading-2 text-text-primary mb-4">حالة النظام</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">100%</div>
              <div className="text-sm text-text-tertiary">تطبيق الخطوط</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success-600">✓</div>
              <div className="text-sm text-text-tertiary">إصلاح الترميز</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-600">RTL</div>
              <div className="text-sm text-text-tertiary">اتجاه النص</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning-600">Fast</div>
              <div className="text-sm text-text-tertiary">سرعة التحميل</div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default InstantTest;
