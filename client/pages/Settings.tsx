import React from "react";

export default function Settings() {
  return (
    <div className="p-6" dir="rtl">
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h1 className="text-2xl font-bold mb-4">إعدادات النظام</h1>
        <p className="text-gray-600 mb-6">إدارة إعدادات المكتب الذكي</p>

        <div className="space-y-4">
          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">الإعدادات العامة</h3>
            <p className="text-sm text-gray-600">إعدادات النظام الأساسية</p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">إعدادات الأداء</h3>
            <p className="text-sm text-gray-600">تحسين أداء النظام</p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">إعدادات الأمان</h3>
            <p className="text-sm text-gray-600">حماية وأمان النظام</p>
          </div>

          <div className="border rounded-lg p-4">
            <h3 className="font-semibold mb-2">النسخ الاحتياطي</h3>
            <p className="text-sm text-gray-600">إدارة النسخ الاحتياطية</p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            ✅ تم تحميل صفحة الإعدادات بنجاح
          </p>
        </div>
      </div>
    </div>
  );
}
