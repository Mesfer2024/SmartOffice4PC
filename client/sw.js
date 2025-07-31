// Service Worker للبيئة المغلقة - محسن لـ Active Directory والشبكة الداخلية
const CACHE_NAME = "smart-office-offline-v2";
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/client/App.tsx",
  "/client/global.css",
  "/client/styles/layout-spacing.css",
  "/client/assets/fonts/inter.css",
  "/client/assets/fonts/noto-sans-arabic.css",
  "/manifest.json",
];

// إعدادات البيئة المغلقة
const OFFLINE_CONFIG = {
  CACHE_STRATEGY: "cache-first", // أولوية للكاش في البيئة المغلقة
  AD_SYNC_INTERVAL: 300000, // مزامنة AD كل 5 دقائق
  SESSION_TIMEOUT: 1800000, // انتهاء الجلسة بعد 30 دقيقة
  LOCAL_STORAGE_PREFIX: "smart_office_",
  AUDIT_LOG_ENABLED: true,
};

// تثبيت Service Worker
self.addEventListener("install", (event) => {
  console.log("تثبيت Service Worker للبيئة المغلقة");
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        console.log("إعداد التخزين المؤقت للبيئة المغلقة");

        // تخزين الأصول الأساسية
        try {
          await cache.addAll(STATIC_ASSETS);
          console.log("✅ تم تخزين جميع الأصول المطلوبة للعمل دون اتصال");
        } catch (error) {
          console.warn("⚠️ خطأ في تخزين بعض الأصول:", error);
          // محاولة تخزين كل ملف على حدة
          for (const asset of STATIC_ASSETS) {
            try {
              await cache.add(asset);
            } catch (assetError) {
              console.warn(`فشل تخزين: ${asset}`, assetError);
            }
          }
        }

        // إعداد البيانات الأولية للبيئة المغلقة
        await initializeOfflineData();
      })
      .catch((error) => {
        console.error("خطأ في تثبيت Service Worker:", error);
      }),
  );
  self.skipWaiting();
});

// تفعيل Service Worker
self.addEventListener("activate", (event) => {
  console.log("تفعيل Service Worker للبيئة المغلقة");
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log("حذف كاش قديم:", cacheName);
            return caches.delete(cacheName);
          }
        }),
      );
    }),
  );
  self.clients.claim();
});

// التعامل مع الطلبات - محسن للبيئة المغلقة
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // التعامل مع طلبات AD والمصادقة
  if (url.pathname.includes("/auth/") || url.pathname.includes("/api/ad/")) {
    event.respondWith(handleAuthRequest(event.request));
    return;
  }

  // التعامل مع API الداخلي
  if (url.pathname.startsWith("/api/")) {
    event.respondWith(handleAPIRequest(event.request));
    return;
  }

  // استراتيجية Cache First للأصول الثابتة
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      return fetch(event.request)
        .then((response) => {
          // تخزين الاستجابات الناجحة
          if (response.status === 200) {
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, responseClone);
            });
          }
          return response;
        })
        .catch((error) => {
          console.warn("فشل في جلب الملف:", event.request.url, error);
          // إرجاع صفحة offline مخصصة
          return getOfflinePage();
        });
    }),
  );
});

// التعامل مع طلبات المصادقة
async function handleAuthRequest(request) {
  try {
    const response = await fetch(request);

    // تسجيل عمليات المصادقة للمراجعة
    if (OFFLINE_CONFIG.AUDIT_LOG_ENABLED) {
      await logAuthActivity(request, response);
    }

    return response;
  } catch (error) {
    console.error("خطأ في المصادقة:", error);
    return new Response(
      JSON.stringify({
        error: "خطأ في الاتصال بخادم المصادقة",
        code: "AUTH_SERVER_ERROR",
      }),
      {
        status: 503,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      },
    );
  }
}

// التعامل مع API الداخلي
async function handleAPIRequest(request) {
  try {
    // محاولة الاتصال بالخادم أولاً
    const response = await fetch(request);

    // تخزين البيانات المهمة
    if (response.status === 200) {
      const clonedResponse = response.clone();
      await cacheAPIResponse(request, clonedResponse);
    }

    return response;
  } catch (error) {
    console.warn("فشل API، محاولة استخدام البيانات المحفوظة:", error);

    // محاولة إرجاع البيانات المحفوظة
    const cachedResponse = await getCachedAPIResponse(request);
    if (cachedResponse) {
      return cachedResponse;
    }

    // إرجاع استجابة خطأ مع معلومات مفيدة
    return new Response(
      JSON.stringify({
        error: "الخدمة غير متاحة حالياً",
        cached: false,
        offline: true,
      }),
      {
        status: 503,
        headers: { "Content-Type": "application/json; charset=utf-8" },
      },
    );
  }
}

// تهيئة البيانات للعمل دون اتصال
async function initializeOfflineData() {
  const offlineData = {
    lastSync: Date.now(),
    version: "2.0.0",
    environment: "closed_network",
    adIntegration: true,
    features: {
      speechToText: true,
      translation: true,
      contentGeneration: true,
      analytics: true,
      reports: true,
    },
  };

  // حفظ البيانات في IndexedDB للبيئة المغلقة
  const dbRequest = indexedDB.open("SmartOfficeOffline", 1);

  dbRequest.onsuccess = (event) => {
    const db = event.target.result;
    const transaction = db.transaction(["config"], "readwrite");
    const store = transaction.objectStore("config");
    store.put(offlineData, "offline_config");
    console.log("✅ تم إعداد البيانات للعمل دون اتصال");
  };

  dbRequest.onupgradeneeded = (event) => {
    const db = event.target.result;
    if (!db.objectStoreNames.contains("config")) {
      db.createObjectStore("config");
    }
    if (!db.objectStoreNames.contains("cache")) {
      db.createObjectStore("cache");
    }
    if (!db.objectStoreNames.contains("audit")) {
      db.createObjectStore("audit", { keyPath: "id", autoIncrement: true });
    }
  };
}

// تخزين استجابات API
async function cacheAPIResponse(request, response) {
  const data = await response.json();
  const cacheKey = `api_${request.url}_${Date.now()}`;

  const dbRequest = indexedDB.open("SmartOfficeOffline", 1);
  dbRequest.onsuccess = (event) => {
    const db = event.target.result;
    const transaction = db.transaction(["cache"], "readwrite");
    const store = transaction.objectStore("cache");
    store.put(
      {
        url: request.url,
        data: data,
        timestamp: Date.now(),
        ttl: 3600000, // ساعة واحدة
      },
      cacheKey,
    );
  };
}

// استرجاع البيانات المحفوظة
async function getCachedAPIResponse(request) {
  return new Promise((resolve) => {
    const dbRequest = indexedDB.open("SmartOfficeOffline", 1);
    dbRequest.onsuccess = (event) => {
      const db = event.target.result;
      const transaction = db.transaction(["cache"], "readonly");
      const store = transaction.objectStore("cache");
      const cursor = store.openCursor();

      cursor.onsuccess = (event) => {
        const cursor = event.target.result;
        if (cursor) {
          const record = cursor.value;
          if (
            record.url === request.url &&
            Date.now() - record.timestamp < record.ttl
          ) {
            resolve(
              new Response(JSON.stringify(record.data), {
                headers: { "Content-Type": "application/json; charset=utf-8" },
              }),
            );
            return;
          }
          cursor.continue();
        } else {
          resolve(null);
        }
      };
    };
    dbRequest.onerror = () => resolve(null);
  });
}

// تسجيل أنشطة المصادقة للمراجعة
async function logAuthActivity(request, response) {
  const logEntry = {
    timestamp: Date.now(),
    url: request.url,
    method: request.method,
    status: response.status,
    userAgent: request.headers.get("User-Agent"),
    ip: request.headers.get("X-Forwarded-For") || "unknown",
  };

  const dbRequest = indexedDB.open("SmartOfficeOffline", 1);
  dbRequest.onsuccess = (event) => {
    const db = event.target.result;
    const transaction = db.transaction(["audit"], "readwrite");
    const store = transaction.objectStore("audit");
    store.add(logEntry);
  };
}

// صفحة العمل دون اتصال
function getOfflinePage() {
  const offlineHTML = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>المكتب الذكي - وضع عدم الاتصال</title>
        <style>
            body { 
                font-family: "Noto Sans Arabic", Arial, sans-serif; 
                text-align: center; 
                padding: 50px; 
                background: #f8fafc;
                direction: rtl;
            }
            .offline-container {
                max-width: 600px;
                margin: 0 auto;
                background: white;
                padding: 40px;
                border-radius: 12px;
                box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            }
            .icon { font-size: 64px; margin-bottom: 20px; }
            h1 { color: #1f2937; margin-bottom: 16px; }
            p { color: #6b7280; line-height: 1.6; }
            .status { 
                background: #fef3c7; 
                color: #92400e; 
                padding: 12px; 
                border-radius: 8px; 
                margin: 20px 0;
            }
            .retry-btn {
                background: #3b82f6;
                color: white;
                border: none;
                padding: 12px 24px;
                border-radius: 6px;
                cursor: pointer;
                font-size: 16px;
                margin-top: 20px;
            }
            .retry-btn:hover { background: #2563eb; }
        </style>
    </head>
    <body>
        <div class="offline-container">
            <div class="icon">🌐</div>
            <h1>المكتب الذكي - البيئة المغلقة</h1>
            <p>يعمل النظام في وضع البيئة المغلقة. بعض الميزات قد تكون محدودة.</p>
            <div class="status">
                ✅ النظام يعمل داخل الشبكة المحلية<br>
                🔒 متصل مع Active Directory<br>
                💾 البيانات محفوظة محلياً
            </div>
            <button class="retry-btn" onclick="window.location.reload()">
                🔄 إعادة تحميل الصفحة
            </button>
        </div>
    </body>
    </html>
  `;

  return new Response(offlineHTML, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

// رسائل للتطبيق الرئيسي
self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SYNC_AD_USERS") {
    console.log("طلب مزامنة مستخدمي Active Directory");
    // يمكن إضافة منطق المزامنة هنا
  }
});

console.log("🚀 Service Worker جاهز للبيئة المغلقة مع دعم Active Directory");
