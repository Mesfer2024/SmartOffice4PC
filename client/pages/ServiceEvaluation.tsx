import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Star, ThumbsUp, ThumbsDown, MessageCircle, Send, TrendingUp,
  BarChart3, Users, Calendar, CheckCircle, AlertCircle, Clock,
  FileText, Settings, HelpCircle, X, Eye, Target, Sparkles,
  Award, Heart, Smile, Frown, Meh, ChevronRight, Mic, Languages,
  Copy, Search, User
} from "lucide-react";

// خدمات النظام للتقييم
const systemServices = [
  { id: 'speech-to-text', name: 'تحويل الصوت والفيديو إلى نص', icon: Mic, color: 'emerald' },
  { id: 'translation', name: 'ال��رجمة', icon: Languages, color: 'orange' },
  { id: 'summarization', name: 'التلخيص', icon: Copy, color: 'purple' },

  { id: 'ocr', name: 'تحويل الصور إلى نص', icon: FileText, color: 'green' },
  { id: 'grammar-check', name: 'المدقق اللغوي والنحوي', icon: FileText, color: 'red' },
  { id: 'content-generation', name: 'إنتاج المحتوى', icon: FileText, color: 'yellow' },
  { id: 'presentation-creator', name: 'إنشاء العروض التقديمية', icon: FileText, color: 'indigo' },
  { id: 'meeting-management', name: 'إدارة الاجتماعات', icon: User, color: 'cyan' },
  { id: 'committee-management', name: 'إدارة اللجان', icon: User, color: 'teal' },
  { id: 'smart-classification', name: 'التصنيف الذكي', icon: FileText, color: 'violet' },
  { id: 'entity-recognition', name: 'التعرف على الكيانات', icon: Search, color: 'rose' },
  { id: 'digital-assistant', name: 'المساعد الرقمي', icon: User, color: 'amber' },
  { id: 'analytics', name: 'التحليلات والإحصائيات', icon: FileText, color: 'lime' },
  { id: 'user-management', name: 'إدارة المستخدمين', icon: User, color: 'emerald' },
  { id: 'reports', name: 'التقارير والملفات', icon: FileText, color: 'orange' },
  { id: 'settings', name: 'الإعدادات والتخصيص', icon: FileText, color: 'purple' }
];

// معايير التقييم
const evaluationCriteria = [
  { id: 'accuracy', name: 'دقة النتائج', description: 'مدى صحة ودقة النتائج المُخرجة' },
  { id: 'speed', name: 'سرعة المعالجة', description: 'الوقت المستغرق لإنجاز المهام' },
  { id: 'ease', name: 'سهولة الاستخدام', description: 'مدى وضوح الواجهة وسهولة التنقل' },
  { id: 'reliability', name: 'الموثوقية', description: 'ثبات الأداء وعدم حدوث أخطاء' },
  { id: 'features', name: 'المميزات', description: 'تنوع وقوة الخصائص المتوفرة' }
];

// نماذج التقييم السريع
const quickRatings = [
  { id: 'excellent', label: 'ممتاز', icon: '😍', value: 5, color: 'green' },
  { id: 'good', label: 'جيد', icon: '😊', value: 4, color: 'blue' },
  { id: 'average', label: 'متوسط', icon: '😐', value: 3, color: 'yellow' },
  { id: 'poor', label: 'ضعيف', icon: '😞', value: 2, color: 'orange' },
  { id: 'terrible', label: 'سيء', icon: '😡', value: 1, color: 'red' }
];

interface ServiceRating {
  [key: string]: number;
}

interface EvaluationData {
  serviceId: string;
  overallRating: number;
  criteriaRatings: ServiceRating;
  feedback: string;
  wouldRecommend: boolean | null;
  improvementAreas: string[];
  submissionDate: string;
}

export default function ServiceEvaluation() {
  // الأنماط للأيقونات لتتطابق مع الشريط الجانبي
  const iconStyles = `
    .service-icon.emerald { background: #a7f3d0; }
    .service-icon.emerald .icon { color: #059669; }
    .service-icon.orange { background: #fdba74; }
    .service-icon.orange .icon { color: #ea580c; }
    .service-icon.purple { background: #d8b4fe; }
    .service-icon.purple .icon { color: #9333ea; }
    .service-icon.blue { background: #bfdbfe; }
    .service-icon.blue .icon { color: #2563eb; }
    .service-icon.green { background: #bbf7d0; }
    .service-icon.green .icon { color: #16a34a; }
    .service-icon.red { background: #fecaca; }
    .service-icon.red .icon { color: #dc2626; }
    .service-icon.yellow { background: #fef08a; }
    .service-icon.yellow .icon { color: #ca8a04; }
    .service-icon.pink { background: #fbcfe8; }
    .service-icon.pink .icon { color: #ec4899; }
    .service-icon.indigo { background: #c7d2fe; }
    .service-icon.indigo .icon { color: #6366f1; }
    .service-icon.cyan { background: #a5f3fc; }
    .service-icon.cyan .icon { color: #0891b2; }
    .service-icon.teal { background: #99f6e4; }
    .service-icon.teal .icon { color: #0d9488; }
    .service-icon.violet { background: #ddd6fe; }
    .service-icon.violet .icon { color: #8b5cf6; }
    .service-icon.rose { background: #fda4af; }
    .service-icon.rose .icon { color: #f43f5e; }
    .service-icon.amber { background: #fde68a; }
    .service-icon.amber .icon { color: #d97706; }
    .service-icon.lime { background: #d9f99d; }
    .service-icon.lime .icon { color: #65a30d; }
  `;
  // الحالات الأساسية
  const [selectedService, setSelectedService] = useState<string>('');
  const [currentStep, setCurrentStep] = useState<'select' | 'evaluate' | 'feedback' | 'complete'>('select');
  const [overallRating, setOverallRating] = useState<number>(0);
  const [criteriaRatings, setCriteriaRatings] = useState<ServiceRating>({});
  const [feedback, setFeedback] = useState<string>('');
  const [wouldRecommend, setWouldRecommend] = useState<boolean | null>(null);
  const [improvementAreas, setImprovementAreas] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  // الحالات للإحصائيات
  const [showStats, setShowStats] = useState<boolean>(false);

  // بيانات الإحصائيات (محاكاة)
  const mockStats = {
    totalEvaluations: 4256,
    averageRating: 4.3,
    responseRate: 78,
    topServices: [
      { name: 'تحويل الصوت والفيديو إلى نص', rating: 4.8, evaluations: 1124 },
      { name: 'الترجمة', rating: 4.6, evaluations: 987 },
      { name: 'التلخيص', rating: 4.4, evaluations: 832 },

      { name: 'إنتاج المحتوى', rating: 4.2, evaluations: 568 }
    ]
  };

  // دالة تعيين التقييم للمعايير
  const setCriteriaRating = (criteriaId: string, rating: number) => {
    setCriteriaRatings(prev => ({
      ...prev,
      [criteriaId]: rating
    }));
  };

  // دالة إضافة/إزالة مجال التحسين
  const toggleImprovementArea = (area: string) => {
    setImprovementAreas(prev => 
      prev.includes(area) 
        ? prev.filter(a => a !== area)
        : [...prev, area]
    );
  };

  // دالة إرسال التقييم
  const handleSubmitEvaluation = async () => {
    setIsSubmitting(true);
    
    const evaluationData: EvaluationData = {
      serviceId: selectedService,
      overallRating,
      criteriaRatings,
      feedback,
      wouldRecommend,
      improvementAreas,
      submissionDate: new Date().toISOString()
    };

    try {
      // محاكاة إرسال البيانات للخادم
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Evaluation submitted:', evaluationData);
      setShowSuccessModal(true);
      setCurrentStep('complete');
    } catch (error) {
      console.error('Failed to submit evaluation:', error);
      alert('حدث خطأ أثناء إرسال التقييم. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // دالة إعادة تعيين النموذج
  const resetForm = () => {
    setSelectedService('');
    setCurrentStep('select');
    setOverallRating(0);
    setCriteriaRatings({});
    setFeedback('');
    setWouldRecommend(null);
    setImprovementAreas([]);
    setShowSuccessModal(false);
  };



  return (
    <div className="min-h-screen bg-slate-50 p-4">
      <style>{iconStyles}</style>
      {/* العنوان الرئيسي */}
      <div className="text-center mb-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
            <Star className="h-8 w-8 text-yellow-500" />
            تقييم الخدمات
          </h1>
          <p className="text-lg text-gray-600">
            ساعدنا في تحسين خدماتنا من خلال تقييمك الصادق والبناء
          </p>
        </div>
      </div>



      <div className="max-w-4xl mx-auto">
        {/* خطو�� اختيار الخدمة */}
        {currentStep === 'select' && (
          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 p-6">
              <CardTitle className="flex items-center gap-3">
                <Eye className="h-6 w-6 text-blue-600" />
                <span>اختر الخدمة المراد تقييمها</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {systemServices.map((service) => (
                  <div
                    key={service.id}
                    onClick={() => setSelectedService(service.id)}
                    className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 ${
                      selectedService === service.id
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-blue-25'
                    }`}
                  >
                    <div className="text-center">
                    <div className={`service-icon ${service.color} w-12 h-12 mx-auto mb-3 rounded-lg flex items-center justify-center`}>
                      <service.icon className="icon h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-gray-800">{service.name}</h3>
                  </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center">
                <Button
                  onClick={() => setCurrentStep('evaluate')}
                  disabled={!selectedService}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 px-8"
                >
                  <ChevronRight className="h-5 w-5 ml-2" />
                  متابعة التقييم
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* خطوة التقييم التفصيلي */}
        {currentStep === 'evaluate' && selectedService && (
          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 p-6">
              <CardTitle className="flex items-center gap-3">
                <Target className="h-6 w-6 text-green-600" />
                <span>تقييم: {systemServices.find(s => s.id === selectedService)?.name}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-8">
              {/* التقييم العام */}
              <div className="text-center">
                <h3 className="text-xl font-semibold mb-4">التقييم العام</h3>
                <div className="flex justify-center gap-2 mb-4">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setOverallRating(star)}
                      className={`p-2 transition-all ${
                        star <= overallRating ? 'text-yellow-400 scale-110' : 'text-gray-300 hover:text-yellow-300'
                      }`}
                    >
                      <Star className="h-8 w-8 fill-current" />
                    </button>
                  ))}
                </div>
                {overallRating > 0 && (
                  <p className="text-lg font-medium text-gray-700">
                    {quickRatings.find(r => r.value === overallRating)?.label} {quickRatings.find(r => r.value === overallRating)?.icon}
                  </p>
                )}
              </div>

              <Separator />

              {/* تقييم المعايير */}
              <div>
                <h3 className="text-xl font-semibold mb-6 text-center">تقييم المعايير التفصيلي</h3>
                <div className="space-y-6">
                  {evaluationCriteria.map((criteria) => (
                    <div key={criteria.id} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-gray-800">{criteria.name}</h4>
                          <p className="text-sm text-gray-600">{criteria.description}</p>
                        </div>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              onClick={() => setCriteriaRating(criteria.id, star)}
                              className={`p-1 transition-all ${
                                star <= (criteriaRatings[criteria.id] || 0) 
                                  ? 'text-yellow-400' 
                                  : 'text-gray-300 hover:text-yellow-300'
                              }`}
                            >
                              <Star className="h-5 w-5 fill-current" />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <Button
                  onClick={() => setCurrentStep('select')}
                  variant="outline"
                  size="lg"
                >
                  العودة
                </Button>
                <Button
                  onClick={() => setCurrentStep('feedback')}
                  disabled={overallRating === 0 || Object.keys(criteriaRatings).length < evaluationCriteria.length}
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                >
                  <ChevronRight className="h-5 w-5 ml-2" />
                  إضافة تعليق
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* خطوة التعليقات والاقتراحات */}
        {currentStep === 'feedback' && (
          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 p-6">
              <CardTitle className="flex items-center gap-3">
                <MessageCircle className="h-6 w-6 text-purple-600" />
                <span>التعليقات والاقتراحات</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {/* التعليق المفتوح */}
              <div>
                <Label className="text-lg font-medium mb-3 block">شاركنا رأيك التفصيلي</Label>
                <Textarea
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  rows={6}
                  className="text-lg resize-none"
                  placeholder="اكتب تعليقك وملاحظاتك حول الخدمة..."
                  dir="auto"
                />
              </div>

              {/* التوصية */}
              <div>
                <Label className="text-lg font-medium mb-3 block">هل تنصح بهذه الخدمة للآخرين؟</Label>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => setWouldRecommend(true)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      wouldRecommend === true
                        ? 'border-green-500 bg-green-50 text-green-700'
                        : 'border-gray-300 hover:border-green-400'
                    }`}
                  >
                    <ThumbsUp className="h-8 w-8 mx-auto mb-2" />
                    <span className="block font-medium">نعم، أنصح بها</span>
                  </button>
                  <button
                    onClick={() => setWouldRecommend(false)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      wouldRecommend === false
                        ? 'border-red-500 bg-red-50 text-red-700'
                        : 'border-gray-300 hover:border-red-400'
                    }`}
                  >
                    <ThumbsDown className="h-8 w-8 mx-auto mb-2" />
                    <span className="block font-medium">لا، لا أنصح بها</span>
                  </button>
                </div>
              </div>

              {/* مجالات التحسين */}
              <div>
                <Label className="text-lg font-medium mb-3 block">مجالا�� التحسين المقترحة</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {['واجهة المستخدم', 'سرعة المعالجة', 'دقة النتائج', 'المميزات', 'الدعم التقني', 'التوثيق'].map((area) => (
                    <button
                      key={area}
                      onClick={() => toggleImprovementArea(area)}
                      className={`p-3 rounded-lg border-2 text-sm transition-all ${
                        improvementAreas.includes(area)
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-300 hover:border-blue-400'
                      }`}
                    >
                      {area}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-center gap-4">
                <Button
                  onClick={() => setCurrentStep('evaluate')}
                  variant="outline"
                  size="lg"
                >
                  العودة
                </Button>
                <Button
                  onClick={handleSubmitEvaluation}
                  disabled={isSubmitting}
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white ml-2"></div>
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 ml-2" />
                      إرسال التقييم
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* خطوة اكتمال التقييم */}
        {currentStep === 'complete' && (
          <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-xl">
            <CardContent className="p-8 text-center">
              <div className="mb-6">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800 mb-2">شكراً لك!</h2>
                <p className="text-lg text-gray-600">
                  تم إرسال تقييمك بنجاح. رأيك مهم جداً لنا ويساعدنا في تحسين خدم��تنا.
                </p>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">ملخص تقييمك</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>الخدمة:</span>
                    <span className="font-medium">{systemServices.find(s => s.id === selectedService)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>التقييم العام:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${star <= overallRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span>التوصية:</span>
                    <span className={`font-medium ${wouldRecommend ? 'text-green-600' : 'text-red-600'}`}>
                      {wouldRecommend ? 'نعم' : 'لا'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 justify-center">
                <Button
                  onClick={resetForm}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  تقييم خدمة أخرى
                </Button>
                <Button
                  onClick={() => setShowStats(true)}
                  variant="outline"
                  size="lg"
                >
                  <BarChart3 className="h-5 w-5 ml-2" />
                  عرض الإحصائيات
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* مودال نجاح الإرسال */}
        {showSuccessModal && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-md w-full p-6 text-center">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">تم الإرسال بنجاح!</h3>
              <p className="text-gray-600 mb-6">شكراً لك على تقييمك. سنعمل على تحسين خدماتنا بناءً على ملاحظاتك.</p>
              <Button
                onClick={() => setShowSuccessModal(false)}
                className="w-full"
              >
                حسناً
              </Button>
            </div>
          </div>
        )}

        {/* مودال الإحصائيات */}
        {showStats && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto">
              <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-800">إحصائيات التقييم</h2>
                  <button
                    onClick={() => setShowStats(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>
              
              <div className="p-6 space-y-6">
                {/* الإحصائيات العامة */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">
                      {mockStats.totalEvaluations.toLocaleString()}
                    </div>
                    <div className="text-sm text-blue-700">إجمالي التقييمات</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">
                      {mockStats.averageRating}/5
                    </div>
                    <div className="text-sm text-green-700">متوسط التقييم</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-1">
                      {mockStats.responseRate}%
                    </div>
                    <div className="text-sm text-purple-700">معدل الاستجابة</div>
                  </div>
                </div>

                {/* أفضل الخدمات */}
                <div>
                  <h3 className="text-lg font-semibold mb-4">أفضل الخدمات تقييماً</h3>
                  <div className="space-y-3">
                    {mockStats.topServices.map((service, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <span className="font-medium">{service.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${star <= service.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                              />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">({service.evaluations})</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
