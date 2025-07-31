# دليل تشغيل المكتب الذكي على Windows Server

## متطلبات النظام

### نظام التشغيل

- Windows Server 2016/2019/2022
- Windows 10/11 Pro (للتطوير)

### البرامج المطلوبة

- **IIS (Internet Information Services)**
- **URL Rewrite Module 2.1**
- **ASP.NET Core Hosting Bundle** (اختياري)
- **Node.js 18+** (للتطوير)

## طريقة التثبيت السريع

### 1. تشغيل السكريپت التلقائي

```powershell
# تشغيل كـ Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
.\setup-windows-server.ps1 -SiteName "SmartOffice" -Port 80 -EnableSSL
```

### 2. التثبيت اليدوي

#### أ. تمكين IIS

```powershell
# في PowerShell كـ Administrator
Enable-WindowsOptionalFeature -Online -FeatureName IIS-WebServerRole, IIS-WebServer, IIS-CommonHttpFeatures, IIS-HttpErrors, IIS-HttpLogging, IIS-RequestMonitor, IIS-HttpTracing, IIS-Security, IIS-RequestFiltering, IIS-Performance, IIS-WebServerManagementTools, IIS-ManagementConsole, IIS-IIS6ManagementCompatibility, IIS-Metabase -All
```

#### ب. تثبيت URL Rewrite

1. تحميل من: https://www.iis.net/downloads/microsoft/url-rewrite
2. تثبيت الملف المحمل

#### ج. إنشاء الموقع

1. فتح **IIS Manager**
2. إنشاء **Application Pool** جديد
3. إنشاء موقع جديد يشير لمجلد التطبيق

## إعدادات خاصة بـ Windows Server

### 1. مسارات الملفات

```
C:\inetpub\wwwroot\smart-office\
├── index.html
├── manifest.json
├── web.config
├── client\
│   ├── assets\
│   │   └── fonts\
│   ├── components\
│   ├── pages\
│   └── utils\
└── dist\ (بعد البناء)
```

### 2. أذونات الملفات

```powershell
# ضبط أذونات المجلد
$path = "C:\inetpub\wwwroot\smart-office"
icacls $path /grant "IIS_IUSRS:(OI)(CI)F" /T
icacls $path /grant "IUSR:(OI)(CI)RX" /T
```

### 3. إعدادات Firewall

```powershell
# فتح منافذ HTTP/HTTPS
New-NetFirewallRule -DisplayName "Smart Office HTTP" -Direction Inbound -Protocol TCP -LocalPort 80 -Action Allow
New-NetFirewallRule -DisplayName "Smart Office HTTPS" -Direction Inbound -Protocol TCP -LocalPort 443 -Action Allow
```

## تكوين Service Worker على IIS

### 1. إعدادات MIME Types

يتم ضبطها تلقائياً في `web.config`:

```xml
<mimeMap fileExtension=".js" mimeType="application/javascript" />
<mimeMap fileExtension=".json" mimeType="application/json" />
<mimeMap fileExtension=".woff2" mimeType="font/woff2" />
```

### 2. إعدادات Headers

```xml
<add name="Service-Worker-Allowed" value="/" />
<add name="Cache-Control" value="public, max-age=31536000" />
```

### 3. URL Rewriting

```xml
<rule name="Service Worker" stopProcessing="true">
  <match url="^sw\.js$" />
  <action type="Rewrite" url="/client/sw.js" />
</rule>
```

## إعداد HTTPS للـ PWA

### 1. شهادة التطوير (Self-Signed)

```powershell
# إنشاء شهادة مؤقتة
$cert = New-SelfSignedCertificate -DnsName "localhost" -CertStoreLocation "cert:\LocalMachine\My"

# إضافة للموقع
New-IISSiteBinding -Name "SmartOffice" -Port 443 -Protocol "https" -CertificateThumbPrint $cert.Thumbprint
```

### 2. شهادة الإنتاج

1. **شراء شهادة SSL** من مزود معتمد
2. **تثبيت الشهادة** في Certificate Store
3. **ربط الشهادة** بالموقع في IIS

```powershell
# ربط شهادة موجودة
$cert = Get-ChildItem -Path "Cert:\LocalMachine\My" | Where-Object {$_.Subject -like "*yourdomain.com*"}
New-IISSiteBinding -Name "SmartOffice" -Port 443 -Protocol "https" -CertificateThumbPrint $cert.Thumbprint
```

## تحسين الأداء

### 1. تمكين الضغط

```xml
<!-- في web.config -->
<urlCompression doStaticCompression="true" doDynamicCompression="true" />
```

### 2. تمكين التخزين المؤقت

```xml
<location path="client/assets">
  <system.webServer>
    <staticContent>
      <clientCache cacheControlMode="UseMaxAge" cacheControlMaxAge="365.00:00:00" />
    </staticContent>
  </system.webServer>
</location>
```

### 3. تحسين Application Pool

```powershell
# في PowerShell
Set-IISAppPool -Name "SmartOffice-AppPool" -ProcessModel.idleTimeout "00:00:00"
Set-IISAppPool -Name "SmartOffice-AppPool" -Recycling.periodicRestart.time "00:00:00"
```

## استكشاف الأخطاء

### 1. Service Worker لا يعمل

**المشكلة**: Service Worker لا يتم تحميله

**الحل**:

```powershell
# التحقق من MIME Type
Get-WebConfigurationProperty -Filter "system.webServer/staticContent/mimeMap[@fileExtension='.js']" -Name "mimeType" -PSPath "IIS:\" -Location "SmartOffice"

# إضافة MIME Type يدوياً
Add-WebConfigurationProperty -Filter "system.webServer/staticContent" -Name "." -Value @{fileExtension=".js"; mimeType="application/javascript"} -PSPath "IIS:\" -Location "SmartOffice"
```

### 2. الخطوط لا تظهر

**المشكلة**: ملفات الخطوط لا تُحمل

**الحل**:

```powershell
# إضافة MIME Types للخطوط
Add-WebConfigurationProperty -Filter "system.webServer/staticContent" -Name "." -Value @{fileExtension=".woff2"; mimeType="font/woff2"} -PSPath "IIS:\" -Location "SmartOffice"
```

### 3. مشاكل UTF-8

**المشكلة**: النصوص العربية لا تظهر بشكل صحيح

**الحل**:

```xml
<!-- في web.config -->
<globalization culture="ar-SA" uiCulture="ar-SA" requestEncoding="utf-8" responseEncoding="utf-8" />
```

### 4. مشاكل الأذونات

**المشكلة**: 403 Forbidden

**الحل**:

```powershell
# ضبط أذونات المجلد
icacls "C:\inetpub\wwwroot\smart-office" /grant "IIS_IUSRS:(OI)(CI)F" /T
```

## سجلات الأخطاء

### 1. مو��قع السجلات

```
# IIS Logs
C:\inetpub\logs\LogFiles\W3SVC1\

# Windows Event Logs
eventvwr.msc > Windows Logs > Application
```

### 2. تمكين التفاصيل

```xml
<!-- في web.config -->
<httpErrors errorMode="Detailed" />
<system.web>
  <compilation debug="true" />
  <customErrors mode="Off" />
</system.web>
```

## اختبار التطبيق

### 1. اختبار محلي

```powershell
# اختبار HTTP
Invoke-WebRequest -Uri "http://localhost" -UseBasicParsing

# اختبار HTTPS
Invoke-WebRequest -Uri "https://localhost" -UseBasicParsing -SkipCertificateCheck
```

### 2. اختبار PWA

1. فتح Chrome/Edge
2. الذهاب للموقع عبر HTTPS
3. فحص Developer Tools > Application > Service Workers
4. اختبار التثبيت كـ PWA

### 3. اختبار العمل دون اتصال

1. في Developer Tools > Network
2. تحديد "Offline"
3. إعادة تحميل الصفحة
4. التأكد من عمل التطبيق

## نصائح الإنتاج

### 1. الأمان

- استخدام شهادة SSL صالحة
- تمكين HTTPS فقط
- ضبط أذونات صارمة
- تحديث Windows Server بانتظام

### 2. الأداء

- تمكين ضغط Gzip
- استخدام CDN للأصول الثابتة
- مراقبة استخدام الذاكرة
- تحسين حجم الكاش

### 3. المراقبة

- إعداد مراقبة IIS
- تتبع سجلات الأخطاء
- مراقبة استخدام الموارد
- اختبار دوري للخدمات

---

## الخلاصة

التطبيق مُعد للعمل على Windows Server مع دعم كامل لـ:

- ✅ IIS مع URL Rewrite
- ✅ Service Worker و PWA
- ✅ HTTPS مع SSL
- ✅ الخطوط المحلية
- ✅ UTF-8 والعربية
- ✅ العمل دون اتصال

للدعم التقني، راجع سجلات الأخطاء أو استخدم الأوامر المذكورة أعلاه.
