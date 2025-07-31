'use client';

import React from 'react';
import { SmartOfficeLayout } from '../components/builder/SmartOfficeLayout';
import { SmartOfficeHeader } from '../components/builder/SmartOfficeHeader';
import { DashboardSection } from '../components/builder/DashboardSection';
import { ServiceGrid } from '../components/builder/ServiceGrid';
import { ArabicTitle } from '../components/builder/ArabicTitle';
import { ArabicText } from '../components/builder/ArabicText';

export default function BuilderExample() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Example using SmartOfficeHeader */}
      <SmartOfficeHeader
        title="المكتب الذكي - نموذج Builder.io"
        organization="المملكة العربية السعودية"
        department="الإدارة العامة للاتصالات وتقنية المعلومات"
        showSearch={true}
        showUserMenu={true}
        theme="light"
      />

      <div className="container mx-auto px-6 py-8">
        {/* Arabic Title Examples */}
        <ArabicTitle
          text="مرحباً بكم في نظام المكتب الذكي"
          level="h1"
          color="#1F2937"
          alignment="center"
          gradient={true}
        />

        <ArabicText
          text="هذا مثال على كيفية استخدام مكونات المكتب الذكي مع Builder.io. يمكنك تخصيص كل عنصر من خلال واجهة Builder.io المرئية."
          size="lg"
          color="#6B7280"
          alignment="center"
          weight="normal"
        />

        {/* Dashboard Section Example */}
        <div className="mt-12">
          <DashboardSection
            title="لوحة التحكم الرئيسية"
            subtitle="نظرة عامة على جميع الخدمات والإحصائيات"
            showStats={true}
            showServices={true}
            showActivity={true}
          />
        </div>

        {/* Service Grid Example */}
        <div className="mt-12">
          <ServiceGrid
            title="خدمات الذكاء الاصطناعي المتاحة"
            columns={3}
          />
        </div>

        {/* Usage Instructions */}
        <div className="mt-16 bg-white rounded-xl border border-gray-200 p-8">
          <ArabicTitle
            text="كيفية استخدام هذه المكونات مع Builder.io"
            level="h2"
            color="#3B82F6"
            alignment="right"
          />

          <div className="space-y-6 mt-6">
            <div>
              <ArabicTitle
                text="1. تسجيل المكونات"
                level="h3"
                color="#1F2937"
                alignment="right"
              />
              <ArabicText
                text="استخدم ملف builder-registry.ts لتسجيل جميع المكونات في Builder.io. هذا يجعلها متاحة في واجهة السحب والإفلات."
                size="base"
                alignment="right"
              />
            </div>

            <div>
              <ArabicTitle
                text="2. تخصيص المحتوى"
                level="h3"
                color="#1F2937"
                alignment="right"
              />
              <ArabicText
                text="كل مكون له خصائص قابلة للتخصيص مثل العناوين والألوان والأيقونات. يمكن تعديل هذه الخصائص من واجهة Builder.io."
                size="base"
                alignment="right"
              />
            </div>

            <div>
              <ArabicTitle
                text="3. المكونات المتاحة"
                level="h3"
                color="#1F2937"
                alignment="right"
              />
              <div className="space-y-2">
                <ArabicText text="• SmartOfficeLayout - التخطيط الرئيسي للمكتب الذكي" size="base" alignment="right" />
                <ArabicText text="• SmartOfficeHeader - رأس الصفحة مع شعار المملكة" size="base" alignment="right" />
                <ArabicText text="• ServiceCard - بطاقة عرض الخدمات الذكية" size="base" alignment="right" />
                <ArabicText text="• ServiceGrid - شبكة عرض الخدمات" size="base" alignment="right" />
                <ArabicText text="• StatsCard - بطاقة عرض الإحصائيات" size="base" alignment="right" />
                <ArabicText text="• DashboardSection - قسم لوحة التحكم" size="base" alignment="right" />
                <ArabicText text="• ArabicTitle - عناوين باللغة العربية" size="base" alignment="right" />
                <ArabicText text="• ArabicText - نصوص باللغة العربية" size="base" alignment="right" />
              </div>
            </div>

            <div>
              <ArabicTitle
                text="4. الميزات المتقدمة"
                level="h3"
                color="#1F2937"
                alignment="right"
              />
              <div className="space-y-2">
                <ArabicText text="• دعم كامل للغة العربية مع RTL" size="base" alignment="right" />
                <ArabicText text="• وضع ليلي ونهاري" size="base" alignment="right" />
                <ArabicText text="• تصميم متجاوب لجميع الشاشات" size="base" alignment="right" />
                <ArabicText text="• أيقونات Lucide React مدمجة" size="base" alignment="right" />
                <ArabicText text="• ألوان وتدرجات قابلة للتخصيص" size="base" alignment="right" />
                <ArabicText text="• إحصائيات ومؤشرات أداء" size="base" alignment="right" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
