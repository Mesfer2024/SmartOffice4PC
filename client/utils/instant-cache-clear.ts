/**
 * مسح فوري للذاكرة المؤقتة
 * Instant cache clearing script
 */

// تشغيل فوري عند التحميل
(function() {
  console.log('🧹 بدء مسح الذاكرة المؤقتة الفوري...');
  
  // مسح cache المتصفح بإضافة timestamp
  const timestamp = Date.now();
  
  // تحديث جميع الروابط CSS و JS
  const updateCacheBreakers = () => {
    // تحديث ملفات CSS
    const cssLinks = document.querySelectorAll('link[rel="stylesheet"]');
    cssLinks.forEach((link: any) => {
      if (link.href && !link.href.includes('_cb=')) {
        const separator = link.href.includes('?') ? '&' : '?';
        link.href = `${link.href}${separator}_cb=${timestamp}`;
      }
    });

    // تحديث ملفات JavaScript
    const scriptTags = document.querySelectorAll('script[src]');
    scriptTags.forEach((script: any) => {
      if (script.src && !script.src.includes('_cb=')) {
        const separator = script.src.includes('?') ? '&' : '?';
        const newScript = document.createElement('script');
        newScript.src = `${script.src}${separator}_cb=${timestamp}`;
        newScript.async = script.async;
        newScript.defer = script.defer;
        if (script.type) newScript.type = script.type;
        
        script.parentNode?.replaceChild(newScript, script);
      }
    });
  };

  // مسح Service Worker
  const clearServiceWorker = async () => {
    if ('serviceWorker' in navigator) {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        for (const registration of registrations) {
          await registration.unregister();
          console.log('🔄 تم إلغاء تسجيل Service Worker');
        }
      } catch (error) {
        console.warn('⚠️ لا يمكن مسح Service Worker:', error);
      }
    }
  };

  // مسح Cache API
  const clearCacheAPI = async () => {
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
        console.warn('⚠️ لا يمكن مسح Cache API:', error);
      }
    }
  };

  // مسح بيانات التطبيق المؤقتة
  const clearAppCache = () => {
    try {
      // مسح بيانات مؤقتة من localStorage
      const tempKeys = Object.keys(localStorage).filter(key => 
        key.includes('temp_') || 
        key.includes('cache_') ||
        key.includes('_tmp') ||
        key.startsWith('react-dev')
      );
      
      tempKeys.forEach(key => {
        localStorage.removeItem(key);
        console.log(`🗑️ تم مسح: ${key}`);
      });

      // مسح sessionStorage
      sessionStorage.clear();
      console.log('✅ تم مسح sessionStorage');
      
    } catch (error) {
      console.warn('⚠️ لا يمكن مسح بيانات التطبيق:', error);
    }
  };

  // تنفيذ العمليات
  const runCacheClear = async () => {
    try {
      await clearServiceWorker();
      await clearCacheAPI();
      clearAppCache();
      updateCacheBreakers();
      
      // إضافة cache buster للـ URL الحالي
      const url = new URL(window.location.href);
      url.searchParams.set('_cb', timestamp.toString());
      url.searchParams.set('_cache_clear', '1');
      
      // تحديث URL بدون إعادة تحميل
      window.history.replaceState({}, '', url.toString());
      
      console.log('✅ تم مسح الذاكرة المؤقتة بنجاح');
      
      // إعادة تحميل الصفحة لضمان التحديث
      setTimeout(() => {
        window.location.reload(true);
      }, 1000);
      
    } catch (error) {
      console.error('❌ خطأ في مسح الذاكرة المؤقتة:', error);
    }
  };

  // تشغيل فوري
  runCacheClear();

  // إضافة كخاصية عامة
  (window as any).clearCacheInstant = runCacheClear;
  
})();

export {};
