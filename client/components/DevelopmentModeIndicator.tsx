import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AlertTriangle } from 'lucide-react';

export const DevelopmentModeIndicator: React.FC = () => {
  const { isDevelopmentMode } = useAuth();

  if (!isDevelopmentMode) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-green-600 text-white text-sm py-2 px-4">
      <div className="flex items-center justify-center gap-2">
        <span className="font-medium">✅ وضع التطوير نشط - تسجيل دخول تلقائي</span>
      </div>
    </div>
  );
};
