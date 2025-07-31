// تسجيل Service Worker للعمل دون اتصال
export function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker
        .register("/client/sw.js")
        .then((registration) => {
          console.log("تم تسجيل Service Worker بنجاح:", registration.scope);

          // التحقق من التحديثات
          registration.addEventListener("updatefound", () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener("statechange", () => {
                if (
                  newWorker.state === "installed" &&
                  navigator.serviceWorker.controller
                ) {
                  // إشعار المستخدم بوجود تحديث
                  console.log("تحديث جديد متاح - تم تعطيل إعادة التحميل التلقائي");
                  // تم تعطيل إعادة التحميل التلقائي لمنع حلقات التحديث
                  // if (
                  //   confirm(
                  //     "تحديث جديد متاح للتطبيق. هل تريد إعادة تحميل الصفحة؟",
                  //   )
                  // ) {
                  //   window.location.reload();
                  // }
                }
              });
            }
          });
        })
        .catch((error) => {
          console.error("فشل في تسجيل Service Worker:", error);
        });
    });

    // التعامل مع رسائل Service Worker
    navigator.serviceWorker.addEventListener("message", (event) => {
      console.log("رسالة من Service Worker:", event.data);
    });

    // التحقق من حالة الاتصال
    window.addEventListener("online", () => {
      console.log("تم استعادة الاتصال بالإنترنت");
      // يمكن إضافة منطق مزامنة البيانات هنا
    });

    window.addEventListener("offline", () => {
      console.log("فقدان الاتصال بالإنترنت - التطبيق يعمل دون اتصال");
      // إشعار المستخدم بوضع عدم الاتصال
      const notification = document.createElement("div");
      notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #f59e0b;
        color: white;
        padding: 15px;
        border-radius: 8px;
        z-index: 10000;
        font-family: "Noto Sans Arabic", Arial, sans-serif;
        direction: rtl;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      `;
      notification.textContent =
        "⚠️ لا يوجد اتصال بالإنترنت - التطبيق يعمل دون اتصال";
      document.body.appendChild(notification);

      // إزالة الإشعار بعد 5 ثوانٍ
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 5000);
    });
  } else {
    console.warn("Service Worker غير مدعوم في هذا المتصفح");
  }
}

// إضافة دعم التثبيت كتطبيق ويب
export function initializePWA() {
  let deferredPrompt: any;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;

    // إظهار زر التثبيت
    const installButton = document.createElement("button");
    installButton.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #3b82f6;
      color: white;
      border: none;
      padding: 12px 20px;
      border-radius: 25px;
      cursor: pointer;
      font-family: "Noto Sans Arabic", Arial, sans-serif;
      direction: rtl;
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
      z-index: 10000;
      transition: all 0.3s ease;
    `;
    installButton.textContent = "📱 تثبيت التطبيق";
    installButton.onclick = async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choiceResult = await deferredPrompt.userChoice;
        if (choiceResult.outcome === "accepted") {
          console.log("المستخدم وافق على تثبيت التطبيق");
        }
        deferredPrompt = null;
        installButton.remove();
      }
    };

    document.body.appendChild(installButton);

    // إزالة الزر بعد فترة إذا لم يتم النقر عليه
    setTimeout(() => {
      if (installButton.parentNode) {
        installButton.remove();
      }
    }, 30000);
  });

  window.addEventListener("appinstalled", () => {
    console.log("تم تثبيت التطبيق بنجاح");
    deferredPrompt = null;
  });
}
