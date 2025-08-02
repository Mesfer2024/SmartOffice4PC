/**
 * أداة مسح الذاكرة المؤقتة لضمان عرض التعديلات الحديثة
 * Cache clearing utility to ensure latest changes are displayed
 */

export class CacheClearUtil {
  /**
   * مسح جميع أنواع الذاكرة المؤقتة
   * Clear all types of cache
   */
  static async clearAllCaches(): Promise<void> {
    console.log('🧹 بدء عملية مسح الذاكرة المؤقتة...');
    
    try {
      // 1. مسح Service Worker Cache
      await this.clearServiceWorkerCache();
      
      // 2. مسح Browser Cache
      await this.clearBrowserCache();
      
      // 3. مسح Local Storage
      this.clearLocalStorage();
      
      // 4. مسح Session Storage
      this.clearSessionStorage();
      
      // 5. إعادة تحميل الصفحة بقوة
      this.forceReload();
      
      console.log('✅ تم مسح الذاكرة المؤقتة بنجاح');
    } catch (error) {
      console.error('❌ خطأ في مسح الذاكرة المؤقتة:', error);
    }
  }

  /**
   * مسح Service Worker Cache
   */
  static async clearServiceWorkerCache(): Promise<void> {
    if ('serviceWorker' in navigator) {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const registration of registrations) {
          await registration.unregister();
          console.log('🔄 تم إلغاء تسجيل Service Worker');
        }
      } catch (error) {
        console.warn('تحذير: لا يمكن مسح Service Worker cache:', error);
      }
    }

    // مسح Cache API
    if ('caches' in window) {
      try {
        const cacheNames = await caches.keys();
        await Promise.all(
          cacheNames.map(cacheName => {
            console.log(`🗑️ مسح cache: ${cacheName}`);
            return caches.delete(cacheName);
          })
        );
      } catch (error) {
        console.warn('تحذير: لا يمكن مسح Cache API:', error);
      }
    }
  }

  /**
   * مسح Browser Cache (محدود في المتصفح لأسباب أمنية)
   */
  static async clearBrowserCache(): Promise<void> {
    try {
      // إضافة timestamp لكسر cache
      const timestamp = Date.now();
      const url = new URL(window.location.href);
      url.searchParams.set('_cache_bust', timestamp.toString());
      
      // تحديث URL بدون إعادة تحميل
      window.history.replaceState({}, '', url.toString());
      
      console.log('🔄 تم تحديث URL لكسر cache المتصفح');
    } catch (error) {
      console.warn('تحذير: لا يمكن تعديل URL:', error);
    }
  }

  /**
   * مسح Local Storage
   */
  static clearLocalStorage(): void {
    try {
      const keysToKeep = [
        'authToken',
        'userPreferences', 
        'language',
        'theme'
      ];
      
      const allKeys = Object.keys(localStorage);
      const keysToRemove = allKeys.filter(key => !keysToKeep.includes(key));
      
      keysToRemove.forEach(key => {
        localStorage.removeItem(key);
        console.log(`🗑️ تم مسح من localStorage: ${key}`);
      });
      
      console.log('✅ تم مسح localStorage (مع الاحتفاظ بالبيانات المهمة)');
    } catch (error) {
      console.warn('تحذ��ر: لا يمكن مسح localStorage:', error);
    }
  }

  /**
   * مسح Session Storage
   */
  static clearSessionStorage(): void {
    try {
      sessionStorage.clear();
      console.log('✅ تم مسح sessionStorage');
    } catch (error) {
      console.warn('تحذير: لا يمكن مسح sessionStorage:', error);
    }
  }

  /**
   * إعادة تحميل قوية للصفحة
   */
  static forceReload(): void {
    try {
      // إعادة تحميل بقوة (تجاهل cache)
      window.location.reload();
      console.log('🔄 جاري إعادة تحميل الصفحة...');
    } catch (error) {
      console.warn('تحذير: لا يمكن إعادة تحميل الصفحة:', error);
    }
  }

  /**
   * مسح cache خاص بالتطبيق
   */
  static clearApplicationCache(): void {
    try {
      // مسح حالة React (إذا كانت محفوظة)
      const reactKeys = Object.keys(localStorage).filter(key => 
        key.startsWith('react_') || 
        key.startsWith('app_') ||
        key.includes('state')
      );
      
      reactKeys.forEach(key => {
        localStorage.removeItem(key);
        console.log(`🗑️ تم مسح حالة التطبيق: ${key}`);
      });

      // مسح أي متغيرات عامة للتطب��ق
      if (window.appCache) {
        delete window.appCache;
      }
      
      console.log('✅ تم مسح cache التطبيق');
    } catch (error) {
      console.warn('تحذير: لا يمكن مسح cache التطبيق:', error);
    }
  }

  /**
   * فحص حالة Cache
   */
  static async getCacheStatus(): Promise<{
    serviceWorkers: number;
    cacheNames: string[];
    localStorageSize: number;
    sessionStorageSize: number;
  }> {
    const status = {
      serviceWorkers: 0,
      cacheNames: [] as string[],
      localStorageSize: 0,
      sessionStorageSize: 0
    };

    try {
      // عدد Service Workers
      if ('serviceWorker' in navigator) {
        const registrations = await navigator.serviceWorker.getRegistrations();
        status.serviceWorkers = registrations.length;
      }

      // أسماء Caches
      if ('caches' in window) {
        status.cacheNames = await caches.keys();
      }

      // حجم Local Storage
      status.localStorageSize = Object.keys(localStorage).length;

      // حجم Session Storage  
      status.sessionStorageSize = Object.keys(sessionStorage).length;
    } catch (error) {
      console.warn('تحذير: لا يمكن الحصول على حالة Cache:', error);
    }

    return status;
  }
}

// تصدير دالة سريعة للاستخدام العام
export const clearCache = () => CacheClearUtil.clearAllCaches();

// إضافة دالة عامة للنافذة
declare global {
  interface Window {
    clearCache: () => Promise<void>;
    getCacheStatus: () => Promise<any>;
  }
}

if (typeof window !== 'undefined') {
  window.clearCache = clearCache;
  window.getCacheStatus = CacheClearUtil.getCacheStatus;
}
