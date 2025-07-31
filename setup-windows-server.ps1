# سكريپت إعداد المكتب الذكي على Windows Server
# تشغيل كـ Administrator

param(
    [string]$SiteName = "SmartOffice",
    [string]$SitePath = "C:\inetpub\wwwroot\smart-office",
    [string]$Port = "80",
    [string]$SSLPort = "443",
    [switch]$EnableSSL = $false
)

Write-Host "🚀 بدء إعداد المكتب الذكي على Windows Server..." -ForegroundColor Green

# التحقق من صلاحيات Administrator
if (-NOT ([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole] "Administrator")) {
    Write-Error "❌ يجب تشغيل هذا السكريپت كـ Administrator"
    exit 1
}

# 1. تمكين ميزات IIS المطلوبة
Write-Host "📦 تمكين ميزات IIS..." -ForegroundColor Yellow

$features = @(
    "IIS-WebServerRole",
    "IIS-WebServer", 
    "IIS-CommonHttpFeatures",
    "IIS-HttpErrors",
    "IIS-HttpLogging",
    "IIS-RequestMonitor",
    "IIS-HttpTracing",
    "IIS-Security",
    "IIS-RequestFiltering",
    "IIS-Performance",
    "IIS-WebServerManagementTools",
    "IIS-ManagementConsole",
    "IIS-IIS6ManagementCompatibility",
    "IIS-Metabase",
    "IIS-UrlRewrite",
    "IIS-HttpCompressionStatic",
    "IIS-HttpCompressionDynamic"
)

foreach ($feature in $features) {
    try {
        Enable-WindowsOptionalFeature -Online -FeatureName $feature -All -NoRestart
        Write-Host "✅ تم تمكين: $feature" -ForegroundColor Green
    }
    catch {
        Write-Warning "⚠️ لم يتم العثور على الميزة أو تم تمكينها مسبقاً: $feature"
    }
}

# 2. تثبيت URL Rewrite Module إذا لم يكن موجود
$urlRewritePath = "${env:ProgramFiles}\IIS\Microsoft Web Platform Installer\WebpiCmd-x64.exe"
if (!(Test-Path $urlRewritePath)) {
    Write-Host "📥 تحميل URL Rewrite Module..." -ForegroundColor Yellow
    
    # تحميل Web Platform Installer أولاً
    $webpiUrl = "https://download.microsoft.com/download/C/F/F/CFF3A0B8-99D4-41A2-AE1A-496C08BEB904/WebPlatformInstaller_amd64_en-US.msi"
    $webpiPath = "$env:TEMP\WebPlatformInstaller.msi"
    
    try {
        Invoke-WebRequest -Uri $webpiUrl -OutFile $webpiPath
        Start-Process msiexec.exe -Wait -ArgumentList "/i `"$webpiPath`" /quiet"
        
        # تثبيت URL Rewrite
        & "${env:ProgramFiles}\IIS\Microsoft Web Platform Installer\WebpiCmd-x64.exe" /Install /Products:UrlRewrite2 /AcceptEULA
        Write-Host "✅ تم تثبيت URL Rewrite Module" -ForegroundColor Green
    }
    catch {
        Write-Warning "⚠️ تعذر تثبيت URL Rewrite Module تلقائياً. يرجى تثبيته يدوياً من: https://www.iis.net/downloads/microsoft/url-rewrite"
    }
}

# 3. إنشاء مجلد الموقع
Write-Host "📁 إنشاء مجلد الموقع..." -ForegroundColor Yellow

if (!(Test-Path $SitePath)) {
    New-Item -ItemType Directory -Path $SitePath -Force
    Write-Host "✅ تم إنشاء مجلد: $SitePath" -ForegroundColor Green
}

# 4. ضبط أذونات المجلد
Write-Host "🔐 ضبط أذونات المجلد..." -ForegroundColor Yellow

$acl = Get-Acl $SitePath
$accessRule = New-Object System.Security.AccessControl.FileSystemAccessRule("IIS_IUSRS", "FullControl", "ContainerInherit,ObjectInherit", "None", "Allow")
$acl.SetAccessRule($accessRule)

$accessRule2 = New-Object System.Security.AccessControl.FileSystemAccessRule("IUSR", "ReadAndExecute", "ContainerInherit,ObjectInherit", "None", "Allow")
$acl.SetAccessRule($accessRule2)

Set-Acl -Path $SitePath -AcaList $acl
Write-Host "✅ تم ضبط أذونات المجلد" -ForegroundColor Green

# 5. إنشاء Application Pool
Write-Host "🏊 إنشاء Application Pool..." -ForegroundColor Yellow

Import-Module WebAdministration

$appPoolName = "$SiteName-AppPool"

if (Get-IISAppPool -Name $appPoolName -ErrorAction SilentlyContinue) {
    Remove-IISAppPool -Name $appPoolName -Confirm:$false
}

New-IISAppPool -Name $appPoolName
Set-IISAppPool -Name $appPoolName -ProcessModel.identityType ApplicationPoolIdentity
Set-IISAppPool -Name $appPoolName -Recycling.periodicRestart.time "00:00:00"
Set-IISAppPool -Name $appPoolName -ProcessModel.idleTimeout "00:00:00"

Write-Host "✅ تم إنشاء Application Pool: $appPoolName" -ForegroundColor Green

# 6. إنشاء الموقع
Write-Host "🌐 إنشاء موقع IIS..." -ForegroundColor Yellow

if (Get-IISSite -Name $SiteName -ErrorAction SilentlyContinue) {
    Remove-IISSite -Name $SiteName -Confirm:$false
}

New-IISSite -Name $SiteName -PhysicalPath $SitePath -Port $Port
Set-IISsite -Name $SiteName -ApplicationPool $appPoolName

Write-Host "✅ تم إنشاء الموقع: $SiteName على المنفذ $Port" -ForegroundColor Green

# 7. إعداد HTTPS (اختياري)
if ($EnableSSL) {
    Write-Host "🔒 إعداد HTTPS..." -ForegroundColor Yellow
    
    # إنشاء شهادة self-signed للتطوير
    $cert = New-SelfSignedCertificate -DnsName "localhost", "127.0.0.1" -CertStoreLocation "cert:\LocalMachine\My" -NotAfter (Get-Date).AddYears(2)
    
    # إضافة HTTPS binding
    New-IISSiteBinding -Name $SiteName -Port $SSLPort -Protocol "https" -CertificateThumbPrint $cert.Thumbprint -CertStoreLocation "Cert:\LocalMachine\My"
    
    Write-Host "✅ تم إعداد HTTPS على المنفذ $SSLPort" -ForegroundColor Green
    Write-Host "⚠️ تم استخدام شهادة self-signed للتطوير. للإنتاج، استخدم شهادة SSL صالحة" -ForegroundColor Yellow
}

# 8. نسخ ملفات التطبيق (إذا كانت موجودة)
Write-Host "📋 نسخ ملفات التطبيق..." -ForegroundColor Yellow

$currentPath = Get-Location
$sourceFiles = @("index.html", "manifest.json", "web.config", "client", "dist")

foreach ($file in $sourceFiles) {
    $sourcePath = Join-Path $currentPath $file
    if (Test-Path $sourcePath) {
        $destPath = Join-Path $SitePath $file
        Copy-Item -Path $sourcePath -Destination $destPath -Recurse -Force
        Write-Host "✅ تم نسخ: $file" -ForegroundColor Green
    }
}

# 9. إعداد MIME Types إضافية
Write-Host "📝 إعداد MIME Types..." -ForegroundColor Yellow

$mimeTypes = @{
    ".woff" = "font/woff"
    ".woff2" = "font/woff2"
    ".json" = "application/json"
    ".webmanifest" = "application/manifest+json"
    ".js" = "application/javascript"
    ".mjs" = "application/javascript"
}

foreach ($ext in $mimeTypes.Keys) {
    try {
        Add-WebConfigurationProperty -Filter "system.webServer/staticContent" -Name "." -Value @{fileExtension=$ext; mimeType=$mimeTypes[$ext]} -PSPath "IIS:\" -Location "$SiteName"
        Write-Host "✅ تم إضافة MIME Type: $ext" -ForegroundColor Green
    }
    catch {
        Write-Host "⚠️ MIME Type موجود مسبقاً: $ext" -ForegroundColor Yellow
    }
}

# 10. إعادة تشغيل IIS
Write-Host "🔄 إعادة تشغيل IIS..." -ForegroundColor Yellow
iisreset /restart
Write-Host "✅ تم إعادة تشغيل IIS" -ForegroundColor Green

# 11. اختبار الموقع
Write-Host "🧪 اختبار الموقع..." -ForegroundColor Yellow

$testUrl = "http://localhost:$Port"
if ($EnableSSL) {
    $testUrlSSL = "https://localhost:$SSLPort"
}

try {
    $response = Invoke-WebRequest -Uri $testUrl -UseBasicParsing -TimeoutSec 10
    if ($response.StatusCode -eq 200) {
        Write-Host "✅ الموقع يعمل بنجاح!" -ForegroundColor Green
        Write-Host "🌐 HTTP: $testUrl" -ForegroundColor Cyan
        if ($EnableSSL) {
            Write-Host "🔒 HTTPS: $testUrlSSL" -ForegroundColor Cyan
        }
    }
}
catch {
    Write-Warning "⚠️ تعذر الوصول للموقع. تحقق من الإعدادات."
}

# 12. ملخص الإعداد
Write-Host "`n📋 ملخص الإعداد:" -ForegroundColor Green
Write-Host "===========================================" -ForegroundColor Green
Write-Host "اسم الموقع: $SiteName" -ForegroundColor White
Write-Host "مسار الملفات: $SitePath" -ForegroundColor White
Write-Host "منفذ HTTP: $Port" -ForegroundColor White
if ($EnableSSL) {
    Write-Host "منفذ HTTPS: $SSLPort" -ForegroundColor White
}
Write-Host "Application Pool: $appPoolName" -ForegroundColor White
Write-Host "===========================================" -ForegroundColor Green

Write-Host "`n🎉 اكتمل إعداد المكتب ا��ذكي على Windows Server!" -ForegroundColor Green
Write-Host "`n📝 الخطوات التالية:" -ForegroundColor Yellow
Write-Host "1. نسخ ملفات التطبيق إلى: $SitePath" -ForegroundColor White
Write-Host "2. تحميل ملفات الخطوط في: $SitePath\client\assets\fonts\" -ForegroundColor White
Write-Host "3. إنشاء أيقونات PWA في: $SitePath\" -ForegroundColor White
Write-Host "4. اختبار Service Worker والـ PWA" -ForegroundColor White

if ($EnableSSL) {
    Write-Host "5. استبدال الشهادة المؤقتة بشهادة SSL صالحة للإنتاج" -ForegroundColor White
}

Write-Host "`n🔗 للوصول للموقع:" -ForegroundColor Cyan
Write-Host "HTTP: http://localhost:$Port" -ForegroundColor White
if ($EnableSSL) {
    Write-Host "HTTPS: https://localhost:$SSLPort" -ForegroundColor White
}
