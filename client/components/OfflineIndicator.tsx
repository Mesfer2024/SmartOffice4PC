import React, { useState, useEffect } from "react";
import { Wifi, WifiOff, Download, Upload, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

interface OfflineIndicatorProps {
  className?: string;
}

export default function OfflineIndicator({
  className = "",
}: OfflineIndicatorProps) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showNotification, setShowNotification] = useState(false);
  const [pendingSyncs, setPendingSyncs] = useState(0);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowNotification(true);
      console.log("تم استعادة الاتصال بالإنترنت");

      // إخفاء الإشعار بعد 3 ثوانٍ
      setTimeout(() => setShowNotification(false), 3000);

      // محاولة مزامنة البيانات المؤجلة
      syncPendingData();
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowNotification(true);
      console.log("فقدان الاتصال بالإنترنت");

      // إخفاء الإشعار بعد 5 ثوانٍ
      setTimeout(() => setShowNotification(false), 5000);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  const syncPendingData = async () => {
    try {
      // هنا يمكن إضافة منطق مزامنة البيانات المؤجلة
      console.log("بدء مزامنة البيانات المؤجلة...");

      // محاكاة عملية المزامنة
      setPendingSyncs(3); // عدد العمليات المؤجلة

      // محاكاة المزامنة التدريجية
      const interval = setInterval(() => {
        setPendingSyncs((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (error) {
      console.error("خطأ في مزامنة البيانات:", error);
    }
  };

  const ConnectionStatus = () => (
    <div className={`flex items-center gap-2 ${className}`}>
      {isOnline ? (
        <>
          <Wifi className="h-4 w-4 text-green-600" />
          <span className="text-sm text-green-700">متصل</span>
          {pendingSyncs > 0 && (
            <div className="flex items-center gap-1">
              <Upload className="h-3 w-3 text-blue-600 animate-pulse" />
              <span className="text-xs text-blue-600">
                مزامنة ({pendingSyncs})
              </span>
            </div>
          )}
        </>
      ) : (
        <>
          <WifiOff className="h-4 w-4 text-orange-600" />
          <span className="text-sm text-orange-700">دون اتصال</span>
          <Download className="h-3 w-3 text-orange-600" />
        </>
      )}
    </div>
  );

  const OfflineNotification = () => {
    if (!showNotification) return null;

    return (
      <div
        className="fixed top-4 right-4 z-50 w-80 animate-in slide-in-from-right duration-300"
        dir="rtl"
      >
        <Alert
          className={`border-2 ${
            isOnline
              ? "border-green-200 bg-green-50"
              : "border-orange-200 bg-orange-50"
          }`}
        >
          <div className="flex items-center gap-2">
            {isOnline ? (
              <Wifi className="h-5 w-5 text-green-600" />
            ) : (
              <WifiOff className="h-5 w-5 text-orange-600" />
            )}
            <AlertCircle className="h-4 w-4" />
          </div>
          <AlertDescription className="mt-2">
            {isOnline ? (
              <div>
                <p className="font-medium text-green-800">
                  ✅ تم استعادة الاتصال بالإنترنت
                </p>
                <p className="text-sm text-green-700 mt-1">
                  جاري مزامنة البيانات المحفوظة محلياً...
                </p>
              </div>
            ) : (
              <div>
                <p className="font-medium text-orange-800">
                  ⚠️ لا يوجد اتصال بالإنترنت
                </p>
                <p className="text-sm text-orange-700 mt-1">
                  التطبيق يعمل دون اتصال. سيتم حفظ البيانات محلياً.
                </p>
              </div>
            )}
          </AlertDescription>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowNotification(false)}
            className="absolute top-2 left-2"
          >
            ×
          </Button>
        </Alert>
      </div>
    );
  };

  return (
    <>
      <ConnectionStatus />
      <OfflineNotification />
    </>
  );
}

// Hook لاستخدام حالة الاتصال
export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}

// مكون بسيط لعرض حالة الاتصال في شريط الحالة
export function OfflineStatusBar() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="bg-orange-100 border-b border-orange-200 px-4 py-2">
      <div className="flex items-center justify-center gap-2 text-orange-800">
        <WifiOff className="h-4 w-4" />
        <span className="text-sm font-medium">
          تعمل دون اتصال - البيانات محفوظة محلياً
        </span>
        <Download className="h-3 w-3" />
      </div>
    </div>
  );
}
