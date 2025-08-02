/**
 * Centralized Error Handling Demo Component
 * 
 * Purpose: Demonstrate unified error management across all Smart Office services
 * Shows error handling, validation, and recovery mechanisms in action
 */

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  AlertCircle, 
  CheckCircle, 
  AlertTriangle, 
  Info,
  Activity,
  TrendingUp,
  Zap,
  Shield,
  RefreshCw,
  Settings
} from 'lucide-react';

// Import centralized error handling
import { 
  useCentralizedErrorHandler,
  handleServiceError,
  validateSettings
} from '@/utils/errorHandler';

// Import API functions that now use centralized error handling
import {
  speechToText,
  translateText,
  summarizeText,
  checkGrammar,
  generateContent,
  chatWithAssistant,
  classifyText,
  extractEntities,
  analyzeSentiment
} from '@/utils/enhanced-api-functions';

// ============================================================================
// TYPES AND INTERFACES
// ============================================================================

interface ErrorDemoResult {
  service: string;
  success: boolean;
  message: string;
  errorType?: string;
  canRetry?: boolean;
  timestamp: Date;
}

interface ServiceTest {
  name: string;
  service: string;
  description: string;
  testFunction: () => Promise<any>;
  icon: React.ComponentType<any>;
  expectedError?: string;
}

// ============================================================================
// MAIN COMPONENT
// ============================================================================

export default function CentralizedErrorHandlingDemo() {
  const [activeTest, setActiveTest] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<ErrorDemoResult[]>([]);
  const [serviceStats, setServiceStats] = useState<any>({});
  const [isRunning, setIsRunning] = useState(false);

  const errorHandler = useCentralizedErrorHandler();

  // ============================================================================
  // ERROR SIMULATION TESTS
  // ============================================================================

  const serviceTests: ServiceTest[] = [
    {
      name: 'Speech-to-Text Validation',
      service: 'speechToText',
      description: 'Test file validation and error handling',
      icon: Activity,
      testFunction: async () => {
        // Simulate invalid file
        const invalidFile = new File(['invalid'], 'test.txt', { type: 'text/plain' });
        return await speechToText(invalidFile);
      },
      expectedError: 'FILE_FORMAT_ERROR'
    },
    {
      name: 'Translation Settings',
      service: 'translation',
      description: 'Test settings validation',
      icon: Shield,
      testFunction: async () => {
        // Test with invalid target language
        return await translateText('Hello', 'invalid_lang');
      },
      expectedError: 'INVALID_LANGUAGE'
    },
    {
      name: 'Text Analysis Input',
      service: 'textAnalysis',
      description: 'Test input validation for text analysis',
      icon: Zap,
      testFunction: async () => {
        // Test with too short text
        return await extractEntities('Hi');
      },
      expectedError: 'TEXT_TOO_SHORT'
    },
    {
      name: 'Content Generation',
      service: 'contentGeneration',
      description: 'Test topic validation',
      icon: TrendingUp,
      testFunction: async () => {
        // Test with empty topic
        return await generateContent('', 'article');
      },
      expectedError: 'TOPIC_MISSING'
    },
    {
      name: 'Chat Validation',
      service: 'chat',
      description: 'Test message format validation',
      icon: AlertCircle,
      testFunction: async () => {
        // Test with empty messages
        return await chatWithAssistant([]);
      },
      expectedError: 'MESSAGES_EMPTY'
    }
  ];

  // ============================================================================
  // TEST EXECUTION
  // ============================================================================

  const runSingleTest = async (test: ServiceTest) => {
    setActiveTest(test.service);
    setIsRunning(true);

    try {
      // Test settings validation first
      const validationResult = validateSettings(test.service, {});
      
      // Run the test function
      const result = await test.testFunction();
      
      const testResult: ErrorDemoResult = {
        service: test.service,
        success: result.success || false,
        message: result.error || result.message || 'Test completed',
        errorType: test.expectedError,
        canRetry: true,
        timestamp: new Date()
      };

      setTestResults(prev => [testResult, ...prev.slice(0, 9)]);
      
    } catch (error) {
      const errorResult = handleServiceError(test.service, error);
      
      const testResult: ErrorDemoResult = {
        service: test.service,
        success: false,
        message: errorResult.message,
        errorType: 'CAUGHT_ERROR',
        canRetry: errorResult.canRetry,
        timestamp: new Date()
      };

      setTestResults(prev => [testResult, ...prev.slice(0, 9)]);
    } finally {
      setActiveTest(null);
      setIsRunning(false);
      updateServiceStats();
    }
  };

  const runAllTests = async () => {
    setIsRunning(true);
    
    for (const test of serviceTests) {
      await runSingleTest(test);
      // Small delay between tests
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    setIsRunning(false);
  };

  // ============================================================================
  // STATISTICS AND MONITORING
  // ============================================================================

  const updateServiceStats = () => {
    const stats = errorHandler.getServiceStats();
    setServiceStats(stats);
  };

  useEffect(() => {
    updateServiceStats();
    
    // Update stats every 10 seconds
    const interval = setInterval(updateServiceStats, 10000);
    return () => clearInterval(interval);
  }, []);

  const resetStats = () => {
    errorHandler.resetServiceStats();
    setTestResults([]);
    updateServiceStats();
  };

  // ============================================================================
  // RENDER METHODS
  // ============================================================================

  const renderServiceStats = () => (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          إحصائيات الأخطاء حسب الخدمة
        </CardTitle>
        <CardDescription>
          مراقبة أخطاء الخدمات في ا��وقت الفعلي
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Object.entries(serviceStats).map(([service, stats]: [string, any]) => (
            <div key={service} className="text-center p-3 border rounded-lg">
              <div className="text-lg font-bold text-red-600">{stats.errorCount}</div>
              <div className="text-sm text-gray-600">{service}</div>
              {stats.lastError && new Date(stats.lastError).getTime() > 0 && (
                <div className="text-xs text-gray-400 mt-1">
                  آخر خطأ: {new Date(stats.lastError).toLocaleTimeString('ar')}
                </div>
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-4 flex justify-between items-center">
          <Button 
            onClick={resetStats} 
            variant="outline" 
            size="sm"
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            إعادة تعيين الإحصائيات
          </Button>
          
          <Badge variant="secondary" className="text-sm">
            آخر تحديث: {new Date().toLocaleTimeString('ar')}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );

  const renderTestControls = () => (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="h-5 w-5" />
          اختبارات معالجة الأخطاء
        </CardTitle>
        <CardDescription>
          اختبر نظام معالجة الأخطاء المركزي عبر جميع الخدمات
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
          {serviceTests.map((test) => {
            const Icon = test.icon;
            const isActive = activeTest === test.service;
            
            return (
              <Card 
                key={test.service} 
                className={`cursor-pointer transition-all ${
                  isActive ? 'ring-2 ring-blue-500' : 'hover:shadow-md'
                }`}
                onClick={() => !isRunning && runSingleTest(test)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className={`h-5 w-5 ${isActive ? 'text-blue-500' : 'text-gray-600'}`} />
                    <div className="font-medium">{test.name}</div>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    {test.description}
                  </div>
                  {test.expectedError && (
                    <Badge variant="outline" className="text-xs">
                      {test.expectedError}
                    </Badge>
                  )}
                  {isActive && (
                    <div className="mt-3">
                      <Progress value={75} className="h-2" />
                      <div className="text-xs text-gray-500 mt-1">جارٍ الاختبار...</div>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        <div className="flex gap-4">
          <Button 
            onClick={runAllTests} 
            disabled={isRunning}
            className="flex items-center gap-2"
          >
            {isRunning ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                جارٍ تشغيل الاختبارات...
              </>
            ) : (
              'تشغيل جميع الاختبارات'
            )}
          </Button>
          
          <Button 
            onClick={() => setTestResults([])} 
            variant="outline"
            disabled={isRunning}
          >
            مسح النتائج
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const renderTestResults = () => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5" />
          نتائج الاختبارات
        </CardTitle>
        <CardDescription>
          سجل اختبارات معالجة الأخطاء مع التفاصيل
        </CardDescription>
      </CardHeader>
      <CardContent>
        {testResults.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Info className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <div>لا توجد نتائج اختبارات بعد</div>
            <div className="text-sm">قم بتشغيل اختبار لرؤية النتائج</div>
          </div>
        ) : (
          <div className="space-y-3">
            {testResults.map((result, index) => (
              <Alert key={index} className={`${
                result.success ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
              }`}>
                <div className="flex items-center gap-3">
                  {result.success ? (
                    <CheckCircle className="h-5 w-5 text-green-600" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-600" />
                  )}
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">
                        {result.service}
                      </Badge>
                      {result.errorType && (
                        <Badge variant="secondary" className="text-xs">
                          {result.errorType}
                        </Badge>
                      )}
                      <span className="text-xs text-gray-500">
                        {result.timestamp.toLocaleTimeString('ar')}
                      </span>
                    </div>
                    
                    <AlertDescription>
                      {result.message}
                    </AlertDescription>
                    
                    {result.canRetry && !result.success && (
                      <div className="mt-2">
                        <Badge variant="default" className="text-xs">
                          يمكن إعادة المحاولة
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              </Alert>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );

  // ============================================================================
  // MAIN RENDER
  // ============================================================================

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-center mb-2">
          نظام معالجة الأخطاء المركزي
        </h1>
        <p className="text-gray-600 text-center">
          اختبار ومراقبة نظام معالجة الأخطاء الموحد عبر جميع خدمات المكتب الذكي
        </p>
      </div>

      {renderServiceStats()}
      {renderTestControls()}
      {renderTestResults()}

      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-bold text-blue-800 mb-2">ميزات النظام المركزي:</h3>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• تصنيف الأخطاء حسب مستوى الخطورة (م��خفض، متوسط، عالي، حرج)</li>
          <li>• رسائل خطأ واضحة ومفهومة للمستخدم</li>
          <li>• اقتراحات للاستعادة والإصلاح</li>
          <li>• مراقبة إحصائيات الأخطاء في الوقت الفعلي</li>
          <li>• التحقق من صحة الإعدادات قبل المعالجة</li>
          <li>• سجل شامل لجميع الأخطاء والتجارب</li>
        </ul>
      </div>
    </div>
  );
}
