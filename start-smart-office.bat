@echo off
chcp 65001 >nul
title تشغيل المكتب الذكي - Smart Office

echo =========================================
echo      المكتب الذكي - Smart Office        
echo         تشغيل على Windows Server
echo =========================================
echo.

REM التحقق من صلاحيات Administrator
net session >nul 2>&1
if %errorLevel% == 0 (
    echo ✅ تم تشغيل البرنامج بصلاحيات Administrator
) else (
    echo ❌ خطأ: يجب تشغيل هذا الملف كـ Administrator
    echo انقر بالزر الأيمن واختر "تشغيل كمسؤول"
    pause
    exit /b 1
)

echo.
echo 🔍 فحص حالة IIS...

REM التحقق من تشغيل IIS
sc query W3SVC | find "RUNNING" >nul
if %errorLevel% == 0 (
    echo ✅ IIS يعمل بشكل طبيعي
) else (
    echo ⚠️ IIS غير مُشغل�� جاري التشغيل...
    net start W3SVC
    if %errorLevel% == 0 (
        echo ✅ تم تشغيل IIS بنجاح
    ) else (
        echo ❌ فشل في تشغيل IIS
        pause
        exit /b 1
    )
)

echo.
echo 🔍 فحص الموقع...

REM التحقق من وجود الموقع
powershell -Command "Import-Module WebAdministration; if (Get-IISSite -Name 'SmartOffice' -ErrorAction SilentlyContinue) { exit 0 } else { exit 1 }"
if %errorLevel% == 0 (
    echo ✅ موقع SmartOffice موجود
) else (
    echo ⚠️ موقع SmartOffice غير موجود
    echo 🚀 جاري إنشاء الموقع...
    
    REM تشغيل سكريپت الإعداد
    powershell -ExecutionPolicy Bypass -File "setup-windows-server.ps1" -SiteName "SmartOffice" -Port 80
    
    if %errorLevel% == 0 (
        echo ✅ تم إنشاء الموقع بنجاح
    ) else (
        echo ❌ فشل في إنشاء الموقع
        pause
        exit /b 1
    )
)

echo.
echo 🔍 فحص ملفات التطبيق...

REM التحقق من وجود الملفات الأساسية
if exist "index.html" (
    echo ✅ index.html موجود
) else (
    echo ❌ index.html غير موجود
    pause
    exit /b 1
)

if exist "manifest.json" (
    echo ✅ manifest.json موجود
) else (
    echo ❌ manifest.json غير موجود
    pause
    exit /b 1
)

if exist "web.config" (
    echo ✅ web.config موجود
) else (
    echo ❌ web.config غير موجود
    pause
    exit /b 1
)

if exist "client\" (
    echo ✅ مجلد client موجود
) else (
    echo ❌ مجلد client غير موجود
    pause
    exit /b 1
)

echo.
echo 📂 نسخ الملفات إلى IIS...

REM نسخ الملفات إلى مجلد IIS
set "TARGET_PATH=C:\inetpub\wwwroot\smart-office"

if not exist "%TARGET_PATH%" (
    mkdir "%TARGET_PATH%"
    echo ✅ تم إنشاء مجلد: %TARGET_PATH%
)

xcopy /Y /E /I "index.html" "%TARGET_PATH%\"
xcopy /Y /E /I "manifest.json" "%TARGET_PATH%\"
xcopy /Y /E /I "web.config" "%TARGET_PATH%\"
xcopy /Y /E /I "client" "%TARGET_PATH%\client\"

if exist "dist\" (
    xcopy /Y /E /I "dist" "%TARGET_PATH%\dist\"
    echo ✅ تم نسخ مجلد dist
)

echo ✅ تم نسخ جميع الملفات

echo.
echo 🔍 فحص الخطوط...

if exist "client\assets\fonts\inter-regular.woff2" (
    echo ✅ خطوط Inter موجودة
) else (
    echo ⚠️ خطوط Inter غير موجودة
    echo 📝 يرجى تحميل الخطوط من client\assets\fonts\README.md
)

if exist "client\assets\fonts\noto-sans-arabic-regular.woff2" (
    echo ✅ خطوط Noto Sans Arabic موجودة
) else (
    echo ⚠️ خطوط Noto Sans Arabic غير موجودة
    echo 📝 يرجى تحميل الخطوط من client\assets\fonts\README.md
)

echo.
echo 🔄 إعادة تشغيل Application Pool...

REM إعادة تشغيل Application Pool
powershell -Command "Import-Module WebAdministration; Restart-WebAppPool -Name 'SmartOffice-AppPool'"

if %errorLevel% == 0 (
    echo ✅ تم إعادة تشغيل Application Pool
) else (
    echo ⚠️ تعذر إعادة تشغيل Application Pool
)

echo.
echo 🧪 اختبار الموقع...

REM اختبار الموقع
timeout /t 3 /nobreak >nul

powershell -Command "try { $response = Invoke-WebRequest -Uri 'http://localhost' -UseBasicParsing -TimeoutSec 10; if ($response.StatusCode -eq 200) { Write-Host '✅ الموقع يعمل بنجاح!' -ForegroundColor Green; exit 0 } else { Write-Host '❌ الموقع لا يعمل' -ForegroundColor Red; exit 1 } } catch { Write-Host '❌ خطأ في الاتصال بالموقع' -ForegroundColor Red; exit 1 }"

if %errorLevel% == 0 (
    echo.
    echo =========================================
    echo           🎉 نجح الت��غيل! 🎉
    echo =========================================
    echo.
    echo 🌐 رابط الموقع: http://localhost
    echo 📁 مسار الملفات: %TARGET_PATH%
    echo 🔧 إدارة IIS: inetmgr
    echo.
    echo ⚡ خيارات إضافية:
    echo [1] فتح الموقع في المتصفح
    echo [2] فتح IIS Manager  
    echo [3] عرض سجلات IIS
    echo [4] إعادة تشغيل IIS
    echo [5] خروج
    echo.
    
    :menu
    set /p choice="اختر رقم (1-5): "
    
    if "%choice%"=="1" (
        start http://localhost
        goto :end
    ) else if "%choice%"=="2" (
        start inetmgr
        goto :end
    ) else if "%choice%"=="3" (
        start notepad "C:\inetpub\logs\LogFiles\W3SVC1\"
        goto :end
    ) else if "%choice%"=="4" (
        echo 🔄 إعادة تشغيل IIS...
        iisreset /restart
        echo ✅ تم إعادة تشغيل IIS
        goto :end
    ) else if "%choice%"=="5" (
        goto :end
    ) else (
        echo خيار غير صحيح، حاول مرة أخرى
        goto :menu
    )
    
) else (
    echo.
    echo =========================================
    echo           ❌ فشل التشغيل ❌
    echo =========================================
    echo.
    echo 🔍 تحقق من:
    echo - تم تشغيل IIS بنجاح
    echo - ملفات التطبيق موجودة
    echo - أذونات المجلدات صحيحة
    echo - إعدادات web.config
    echo.
    echo 📋 للمساعدة راجع: windows-config.md
)

:end
echo.
echo شكراً لاستخدام المكتب الذكي!
pause
