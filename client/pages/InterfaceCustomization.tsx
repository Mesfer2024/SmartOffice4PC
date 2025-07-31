import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Palette,
  Sun,
  Moon,
  Monitor,
  Languages,
  Bell,
  Eye,
  Zap,
  Volume2,
  VolumeX,
  Settings,
  Smartphone,
  Laptop,
  Tablet,
  Save,
  RefreshCw,
  Download,
  Upload,
} from "lucide-react";

export default function InterfaceCustomization() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("ar");
  const [notifications, setNotifications] = useState(true);
  const [selectedTheme, setSelectedTheme] = useState("blue");
  const [compactMode, setCompactMode] = useState(false);
  const [animations, setAnimations] = useState(true);

  const themes = [
    { id: "blue", name: "أزرق", color: "bg-blue-500" },
    { id: "purple", name: "بنفسجي", color: "bg-purple-500" },
    { id: "green", name: "أخضر", color: "bg-green-500" },
    { id: "red", name: "أحمر", color: "bg-red-500" },
    { id: "orange", name: "برتقالي", color: "bg-orange-500" },
    { id: "pink", name: "وردي", color: "bg-pink-500" },
    { id: "indigo", name: "نيلي", color: "bg-indigo-500" },
    { id: "teal", name: "أزرق مخضر", color: "bg-teal-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 space-x-reverse rtl:space-x-reverse mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
              <Palette className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                تخصيص الواجهة
              </h1>
              <p className="text-gray-600">
                اضبط المظهر والإعدادات لتجربة مثالية
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Theme and Appearance */}
          <div className="space-y-6">
            <Card className="shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                  <Palette className="h-5 w-5" />
                  <span>السمة والمظهر</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-8">
                {/* Dark Mode Toggle */}
                <div>
                  <Label className="text-lg font-bold mb-4 block">
                    وضع العرض
                  </Label>
                  <div className="grid grid-cols-3 gap-4">
                    <Button
                      variant={!darkMode ? "default" : "outline"}
                      className="flex flex-col items-center p-6 h-auto space-y-2"
                      onClick={() => setDarkMode(false)}
                    >
                      <Sun className="h-8 w-8" />
                      <span className="font-semibold">فاتح</span>
                    </Button>
                    <Button
                      variant={darkMode ? "default" : "outline"}
                      className="flex flex-col items-center p-6 h-auto space-y-2"
                      onClick={() => setDarkMode(true)}
                    >
                      <Moon className="h-8 w-8" />
                      <span className="font-semibold">داكن</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="flex flex-col items-center p-6 h-auto space-y-2"
                    >
                      <Monitor className="h-8 w-8" />
                      <span className="font-semibold">تلقائي</span>
                    </Button>
                  </div>
                </div>

                {/* Color Theme */}
                <div>
                  <Label className="text-lg font-bold mb-4 block">
                    لون السمة الأساسي
                  </Label>
                  <div className="grid grid-cols-4 gap-4">
                    {themes.map((theme) => (
                      <Button
                        key={theme.id}
                        variant="outline"
                        className={`flex flex-col items-center p-4 h-auto space-y-2 ${
                          selectedTheme === theme.id
                            ? "ring-2 ring-blue-500 border-blue-500"
                            : ""
                        }`}
                        onClick={() => setSelectedTheme(theme.id)}
                      >
                        <div
                          className={`w-8 h-8 rounded-full ${theme.color} shadow-lg`}
                        />
                        <span className="text-sm font-medium">
                          {theme.name}
                        </span>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Advanced Options */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">الوضع المضغوط</Label>
                      <p className="text-sm text-gray-600">
                        واجهة أكثر كثافة مع مساحات أقل
                      </p>
                    </div>
                    <Switch
                      checked={compactMode}
                      onCheckedChange={setCompactMode}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">الرسوم المتحركة</Label>
                      <p className="text-sm text-gray-600">
                        تأثيرات الانتقال والحركة
                      </p>
                    </div>
                    <Switch
                      checked={animations}
                      onCheckedChange={setAnimations}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">خطوط عالية الدقة</Label>
                      <p className="text-sm text-gray-600">
                        تحسين عرض النصوص للشاشات عالية الدقة
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">تأثيرات الظلال</Label>
                      <p className="text-sm text-gray-600">
                        إظهار ظلال العناصر والبطاقات
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Language and Localization */}
            <Card className="shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                  <Languages className="h-5 w-5" />
                  <span>اللغة والتوطين</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="space-y-2">
                  <Label className="font-semibold">لغة الواجهة</Label>
                  <Select value={language} onValueChange={setLanguage}>
                    <SelectTrigger className="text-right">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ar">العربية</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="de">Deutsch</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold">المنطقة الزمنية</Label>
                  <Select defaultValue="riyadh">
                    <SelectTrigger className="text-right">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="riyadh">الرياض (UTC+3)</SelectItem>
                      <SelectItem value="dubai">دبي (UTC+4)</SelectItem>
                      <SelectItem value="cairo">القاهرة (UTC+2)</SelectItem>
                      <SelectItem value="london">لندن (UTC+0)</SelectItem>
                      <SelectItem value="newyork">نيويورك (UTC-5)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold">تنسيق التاريخ</Label>
                  <Select defaultValue="hijri">
                    <SelectTrigger className="text-right">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hijri">هجري</SelectItem>
                      <SelectItem value="gregorian">ميلادي</SelectItem>
                      <SelectItem value="both">كلاهما</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold">العملة المفضلة</Label>
                  <Select defaultValue="sar">
                    <SelectTrigger className="text-right">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sar">ريال سعودي (SAR)</SelectItem>
                      <SelectItem value="usd">دولار أمريكي (USD)</SelectItem>
                      <SelectItem value="eur">يورو (EUR)</SelectItem>
                      <SelectItem value="gbp">جنيه إسترليني (GBP)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold">نظام الأرقام</Label>
                  <Select defaultValue="arabic">
                    <SelectTrigger className="text-right">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="arabic">أرقام عربية (١٢٣)</SelectItem>
                      <SelectItem value="western">أرقام غربية (123)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Notifications and Accessibility */}
          <div className="space-y-6">
            {/* Notifications */}
            <Card className="shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                  <Bell className="h-5 w-5" />
                  <span>الإشعارات</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                  <div>
                    <Label className="font-semibold text-blue-900">
                      جميع الإشعارات
                    </Label>
                    <p className="text-sm text-blue-700">
                      تفعيل/إيقاف الإشعارات العامة
                    </p>
                  </div>
                  <Switch
                    checked={notifications}
                    onCheckedChange={setNotifications}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">إكمال المعالجة</Label>
                      <p className="text-sm text-gray-600">
                        عند انتهاء معالجة الملفات
                      </p>
                    </div>
                    <Switch defaultChecked disabled={!notifications} />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">
                        رسائل البريد الإلكتروني
                      </Label>
                      <p className="text-sm text-gray-600">
                        تقارير وتحديثات هامة
                      </p>
                    </div>
                    <Switch defaultChecked disabled={!notifications} />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">رسائل SMS</Label>
                      <p className="text-sm text-gray-600">تنبيهات عاجلة فقط</p>
                    </div>
                    <Switch disabled={!notifications} />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">إشعارات المتصفح</Label>
                      <p className="text-sm text-gray-600">
                        تنبيهات فورية على سطح المكتب
                      </p>
                    </div>
                    <Switch defaultChecked disabled={!notifications} />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">الأصوات</Label>
                      <p className="text-sm text-gray-600">أصوات التنبيه</p>
                    </div>
                    <div className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                      <Volume2 className="h-4 w-4 text-gray-600" />
                      <Switch disabled={!notifications} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Accessibility */}
            <Card className="shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                  <Eye className="h-5 w-5" />
                  <span>إمكانية الوصول</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-6">
                <div>
                  <Label className="text-base font-bold mb-4 block">
                    حجم النص
                  </Label>
                  <div className="grid grid-cols-3 gap-3">
                    <Button variant="outline" className="text-sm p-4">
                      صغير
                    </Button>
                    <Button className="text-base p-4">متوسط</Button>
                    <Button variant="outline" className="text-lg p-4">
                      كبير
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">التباين العالي</Label>
                      <p className="text-sm text-gray-600">
                        لضعاف البصر وكبار السن
                      </p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">تقليل الحركة</Label>
                      <p className="text-sm text-gray-600">
                        إيقاف الرسوم المتحركة للحساسين للحركة
                      </p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">قارئ الشاشة</Label>
                      <p className="text-sm text-gray-600">
                        دعم التقنيات المساعدة
                      </p>
                    </div>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">
                        اختصارات لوحة المفاتيح
                      </Label>
                      <p className="text-sm text-gray-600">
                        تفعيل التنقل بالكيبورد
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <Label className="font-semibold">تركيز المؤشر</Label>
                      <p className="text-sm text-gray-600">
                        إبراز العنصر المحدد بوضوح
                      </p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance */}
            <Card className="shadow-xl border-0">
              <CardHeader className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center space-x-2 space-x-reverse rtl:space-x-reverse">
                  <Zap className="h-5 w-5" />
                  <span>الأداء والسرعة</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <Label className="font-semibold">توفير البيانات</Label>
                    <p className="text-sm text-gray-600">
                      ضغط المحتوى لتوفير استهلاك الإنترنت
                    </p>
                  </div>
                  <Switch />
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <Label className="font-semibold">
                      تحميل تلقائي للملفات
                    </Label>
                    <p className="text-sm text-gray-600">
                      معاينة فورية للملفات المرفوعة
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <Label className="font-semibold">التخزين المؤقت</Label>
                    <p className="text-sm text-gray-600">
                      حفظ البيانات محلياً لسرعة أكبر
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div>
                    <Label className="font-semibold">ضغط الصور</Label>
                    <p className="text-sm text-gray-600">
                      تحسين الصور لتحميل أسرع
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap gap-4 justify-center">
          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-3">
            <Save className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
            حفظ الإعدادات
          </Button>
          <Button variant="outline" className="px-8 py-3">
            <RefreshCw className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
            إعادة تعيين
          </Button>
          <Button variant="outline" className="px-8 py-3">
            <Download className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
            تصدير الإعدادات
          </Button>
          <Button variant="outline" className="px-8 py-3">
            <Upload className="h-5 w-5 ml-2 rtl:mr-2 rtl:ml-0" />
            استيراد إعدادات
          </Button>
        </div>

        {/* Device Compatibility Info */}
        <Card className="mt-8 shadow-xl border-0 bg-gradient-to-r from-gray-50 to-blue-50">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-6 space-x-reverse rtl:space-x-reverse mb-4">
                <Smartphone className="h-8 w-8 text-blue-600" />
                <Tablet className="h-8 w-8 text-green-600" />
                <Laptop className="h-8 w-8 text-purple-600" />
                <Monitor className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                متوافق مع جميع الأجهزة
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                إعداداتك محفوظة في السحابة وتتزامن تلقائياً عبر جميع أجهزتك -
                الهاتف والجهاز اللوحي وسطح المكتب
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
