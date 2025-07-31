import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Headphones,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  CheckCircle,
  AlertCircle,
  FileText,
  Zap,
  Globe,
  Users,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Support() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    priority: "medium",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "تم إرسال الرسالة بنجاح",
        description: "سيتم الرد عليك خلال 24 ساعة عبر البريد الإلكتروني",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        priority: "medium",
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl flex items-center justify-center">
            <Headphones className="h-8 w-8 text-white" />
          </div>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          الدعم الفني والمساعدة
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          نحن هنا لمساعدتك • تواصل معنا وسيقوم فريق الدعم الفني بالرد عليك
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Information */}
        <div className="lg:col-span-1 space-y-6">
          {/* Contact Cards */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Phone className="h-5 w-5 ml-2 text-orange-600" />
                معلومات الاتصال
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3 space-x-reverse">
                <Phone className="h-5 w-5 text-orange-600" />
                <div>
                  <p className="font-medium">هاتف الدعم الفني</p>
                  <p className="text-sm text-gray-600" dir="ltr">
                    +966 11 123 4567
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Mail className="h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium">البريد الإلكتروني</p>
                  <p className="text-sm text-gray-600">
                    support@smartoffice.gov.sa
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <MapPin className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium">العنوان</p>
                  <p className="text-sm text-gray-600">
                    الرياض، المملكة العربية السعودية
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Working Hours */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 ml-2 text-blue-600" />
                ساعات العمل
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span>الأحد - الخميس</span>
                <span className="font-medium">8:00 ص - 5:00 م</span>
              </div>
              <div className="flex justify-between">
                <span>الجمعة - السبت</span>
                <span className="font-medium text-red-600">مغلق</span>
              </div>
              <div className="mt-4 p-3 bg-green-50 rounded-lg">
                <div className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 ml-2" />
                  <span className="text-sm text-green-700">
                    الدعم متاح الآن
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="h-5 w-5 ml-2 text-purple-600" />
                إحصائيات الدعم
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-sm">متوسط وقت الاستجابة</span>
                <span className="font-semibold">15 دقيقة</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">نسبة الحلول من المرة الأولى</span>
                <span className="font-semibold">87%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">تقييم رضا العملاء</span>
                <span className="font-semibold">4.8/5</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="h-5 w-5 ml-2 text-blue-600" />
                إرسال رسالة للدعم الفني
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      الاسم الكامل
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="أدخل اسمك الكامل"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      البريد الإلكتروني
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="example@domain.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      موضوع الرسالة
                    </label>
                    <Input
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="اختر موضوع الرسالة"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      أولوية الطلب
                    </label>
                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          priority: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="low">منخفضة</option>
                      <option value="medium">متوسطة</option>
                      <option value="high">عالية</option>
                      <option value="urgent">عاجلة</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    تفاصيل المشكلة أو الاستفسار
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="اشرح مشكلتك أو استفسارك بالتفصيل..."
                    className="min-h-[120px]"
                    required
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 space-x-reverse">
                    <AlertCircle className="h-4 w-4 text-blue-600" />
                    <span className="text-sm text-gray-600">
                      سيتم الرد خلال 24 ساعة
                    </span>
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
                  >
                    {isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة"}
                    <Send className="h-4 w-4 ml-2 rtl:mr-2 rtl:ml-0" />
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="h-5 w-5 ml-2 text-green-600" />
                الأسئلة الشائعة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <details className="group">
                  <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
                    <span>كيف يمكنني إعادة تعيين كلمة المرور؟</span>
                    <span className="transition group-open:rotate-180">⌄</span>
                  </summary>
                  <p className="text-gray-600 mt-3 group-open:animate-fadeIn">
                    يمكنك إعادة تعيين كلمة المرور من خلال صفحة تسجيل الدخول أو
                    التواصل مع الدعم الفني.
                  </p>
                </details>

                <details className="group">
                  <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
                    <span>ما هي متطلبات النظام؟</span>
                    <span className="transition group-open:rotate-180">⌄</span>
                  </summary>
                  <p className="text-gray-600 mt-3 group-open:animate-fadeIn">
                    يعمل النظام على جميع المتصفحات الحديثة ولا يتطلب أي برامج
                    إضافية.
                  </p>
                </details>

                <details className="group">
                  <summary className="flex justify-between items-center font-medium cursor-pointer list-none">
                    <span>كيف يمكنني الحصول على تدريب على النظام؟</span>
                    <span className="transition group-open:rotate-180">⌄</span>
                  </summary>
                  <p className="text-gray-600 mt-3 group-open:animate-fadeIn">
                    نوفر دورات تدريبية دورية للمستخدمين الجدد. تواصل مع الدعم
                    الفني لمعرفة مواعيد الدورات القادمة.
                  </p>
                </details>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Service Categories */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Globe className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2">الدعم التقني</h3>
            <p className="text-sm text-gray-600">
              مساعدة في المشاكل التقنية واستكشاف الأخطاء
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-semibold mb-2">إدارة الحسابات</h3>
            <p className="text-sm text-gray-600">
              مساعدة في إدارة الحسابات والصلاحيات
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-semibold mb-2">التدريب والإرشاد</h3>
            <p className="text-sm text-gray-600">
              تدريب على استخدام الميزات والخدمات
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
