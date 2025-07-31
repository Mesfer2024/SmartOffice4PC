import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brain, AlertCircle } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login, isDevelopmentMode } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const success = await login(employeeId, password);
      if (success) {
        console.log('Login successful, user will be redirected');
        // Authentication context will handle the redirect automatically
      }
    } catch (err: any) {
      setError(err.message || 'فشل تسجيل الدخول. الرجاء التحقق من بياناتك.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl mx-auto mb-4">
            <Brain className="h-8 w-8 text-white" />
          </div>
          <CardTitle className="text-3xl">المكتب الذكي</CardTitle>
          <CardDescription>
            الرجاء إدخال بياناتك للمتابعة
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            {isDevelopmentMode && (
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-blue-800 text-sm font-medium mb-2">
                  <Brain className="h-4 w-4" />
                  وضع التطوير - Development Mode
                </div>
                <div className="text-xs text-blue-700 space-y-1">
                  <p><strong>حسابات تجريبية:</strong></p>
                  <p>• مدير: 1001 / AdminPass123</p>
                  <p>• فهيد: 5000 / FaheedPass789</p>
                  <p>• مسفر: 5211 / MesferPass456</p>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="employeeId">الرقم الوظيفي</Label>
              <Input
                id="employeeId"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                placeholder={isDevelopmentMode ? "جرب: 1001" : ""}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">كلمة المرور</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={isDevelopmentMode ? "جرب: AdminPass123" : ""}
                required
              />
            </div>
            {error && (
              <div className="flex items-center gap-2 text-sm text-red-600 bg-red-50 p-3 rounded-md">
                <AlertCircle className="h-4 w-4" />
                <span>{error}</span>
              </div>
            )}
            <Button type="submit" className="w-full text-lg py-6" disabled={isLoading}>
              {isLoading ? 'جاري التحقق...' : 'تسجيل الدخول'}
            </Button>

            {isDevelopmentMode && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => {
                    setEmployeeId('1001');
                    setPassword('AdminPass123');
                  }}
                  className="text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  تعبئة بيانات المدير التجريبية
                </button>
              </div>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
