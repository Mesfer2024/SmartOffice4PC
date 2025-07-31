#!/bin/bash

# =============================================================================
# سكريبت إعداد البيئة المغلقة للمكتب الذكي
# =============================================================================

set -e

echo "🚀 بدء إعداد البيئة المغلقة للمكتب الذكي..."

# التحقق من صلاحيات المدير
if [[ $EUID -ne 0 ]]; then
   echo "❌ يجب تشغيل هذا السكريبت بصلاحيات المدير"
   exit 1
fi

# =============================================================================
# المتغيرات الأساسية
# =============================================================================
APP_DIR="/opt/smart_office"
LOG_DIR="/var/log/smart_office"
BACKUP_DIR="/opt/smart_office/backups"
SSL_DIR="/opt/smart_office/ssl"
CONFIG_DIR="/opt/smart_office/config"

echo "📁 إنشاء المجلدات المطلوبة..."

# إنشاء المجلدات
mkdir -p "$APP_DIR"
mkdir -p "$LOG_DIR"
mkdir -p "$BACKUP_DIR"
mkdir -p "$SSL_DIR"
mkdir -p "$CONFIG_DIR"

# تعيين الصلاحيات
chown -R www-data:www-data "$APP_DIR"
chown -R www-data:www-data "$LOG_DIR"
chmod 755 "$APP_DIR"
chmod 755 "$LOG_DIR"
chmod 700 "$SSL_DIR"

echo "✅ تم إنشاء المجلدات بنجاح"

# =============================================================================
# إعداد قاعدة البيانات
# =============================================================================
echo "🗄️ إعداد قاعدة البيانات..."

# تثبيت PostgreSQL إذا لم يكن مثبتاً
if ! command -v psql &> /dev/null; then
    echo "تثبيت PostgreSQL..."
    apt-get update
    apt-get install -y postgresql postgresql-contrib
fi

# إنشاء قاعدة البيانات والمستخدم
sudo -u postgres psql << EOF
CREATE DATABASE smart_office_db;
CREATE USER smart_office_user WITH ENCRYPTED PASSWORD 'SecureDBPassword123!';
GRANT ALL PRIVILEGES ON DATABASE smart_office_db TO smart_office_user;
ALTER USER smart_office_user CREATEDB;
\q
EOF

echo "✅ تم إعداد قاعدة البيانات"

# =============================================================================
# إعداد شهادات SSL الداخلية
# =============================================================================
echo "🔒 إنشاء شهادات SSL الداخلية..."

# إنشاء مفتاح الجذر
openssl genrsa -out "$SSL_DIR/ca.key" 4096

# إنشاء شهادة الجذر
openssl req -new -x509 -key "$SSL_DIR/ca.key" -sha256 -subj "/C=SA/ST=Riyadh/L=Riyadh/O=Smart Office/CN=Smart Office CA" -days 3650 -out "$SSL_DIR/ca.crt"

# إنشاء مفتاح الخادم
openssl genrsa -out "$SSL_DIR/server.key" 4096

# إنشاء طلب شهادة الخادم
openssl req -new -key "$SSL_DIR/server.key" -out "$SSL_DIR/server.csr" -subj "/C=SA/ST=Riyadh/L=Riyadh/O=Smart Office/CN=192.168.1.20"

# إنشاء شهادة الخادم
openssl x509 -req -in "$SSL_DIR/server.csr" -CA "$SSL_DIR/ca.crt" -CAkey "$SSL_DIR/ca.key" -CAcreateserial -out "$SSL_DIR/server.crt" -days 365 -sha256

# تعيين الصلاحيات
chmod 600 "$SSL_DIR"/*
chown -R www-data:www-data "$SSL_DIR"

echo "✅ تم إنشاء شهادات SSL"

# =============================================================================
# إعداد ملف التكوين
# =============================================================================
echo "⚙️ إعداد ملف التكوين..."

# نسخ ملف التكوين
cp .env.offline "$CONFIG_DIR/.env"

# تخصيص عناوين IP حسب البيئة
read -p "أدخل عنوان IP لخادم Active Directory [192.168.1.10]: " AD_IP
AD_IP=${AD_IP:-192.168.1.10}

read -p "أدخل عنوان IP لخادم قاعدة البيانات [192.168.1.30]: " DB_IP
DB_IP=${DB_IP:-192.168.1.30}

read -p "أدخل عنوان IP لخادم التطبيق [192.168.1.20]: " APP_IP
APP_IP=${APP_IP:-192.168.1.20}

# تحديث ملف التكوين
sed -i "s/AD_SERVER=192.168.1.10/AD_SERVER=$AD_IP/g" "$CONFIG_DIR/.env"
sed -i "s/DATABASE_HOST=192.168.1.30/DATABASE_HOST=$DB_IP/g" "$CONFIG_DIR/.env"
sed -i "s/API_BASE_URL=https:\/\/192.168.1.20/API_BASE_URL=https:\/\/$APP_IP/g" "$CONFIG_DIR/.env"

echo "✅ تم إعداد ملف التكوين"

# =============================================================================
# إعداد النسخ الاحتياطية
# =============================================================================
echo "💾 إعداد النسخ الاحتياطية..."

# إنشاء سكريبت النسخ الاحتياطي
cat > "$CONFIG_DIR/backup.sh" << 'EOF'
#!/bin/bash

# سكريبت النسخ الاحتياطي اليومي
BACKUP_DIR="/opt/smart_office/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_BACKUP="$BACKUP_DIR/db_backup_$DATE.sql"
APP_BACKUP="$BACKUP_DIR/app_backup_$DATE.tar.gz"

echo "بدء النسخ الاحتياطي في $(date)"

# نسخ احتياطي لقاعدة البيانات
pg_dump -h 192.168.1.30 -U smart_office_user smart_office_db > "$DB_BACKUP"

# نسخ احتياطي للتطبيق
tar -czf "$APP_BACKUP" -C /opt smart_office

# حذف النسخ القديمة (أكثر من 30 يوم)
find "$BACKUP_DIR" -name "*.sql" -mtime +30 -delete
find "$BACKUP_DIR" -name "*.tar.gz" -mtime +30 -delete

echo "انتهى النسخ الاحتياطي في $(date)"
EOF

chmod +x "$CONFIG_DIR/backup.sh"

# إضافة مهمة cron للنسخ الاحتياطي
(crontab -l 2>/dev/null; echo "0 2 * * * $CONFIG_DIR/backup.sh >> $LOG_DIR/backup.log 2>&1") | crontab -

echo "✅ تم إعداد النسخ الاحتياطية"

# =============================================================================
# إعداد المراقبة
# =============================================================================
echo "📊 إعداد نظام المراقبة..."

# إنشاء سكريبت مر��قبة النظام
cat > "$CONFIG_DIR/monitor.sh" << 'EOF'
#!/bin/bash

# سكريبت مراقبة النظام
LOG_FILE="/var/log/smart_office/system_monitor.log"
DATE=$(date '+%Y-%m-%d %H:%M:%S')

# مراقبة استخدام المعالج
CPU_USAGE=$(top -bn1 | grep "Cpu(s)" | awk '{print $2}' | awk -F'%' '{print $1}')

# مراقبة استخدام الذاكرة
MEMORY_USAGE=$(free | grep Mem | awk '{printf("%.2f", ($3/$2) * 100.0)}')

# مراقبة مساحة القرص
DISK_USAGE=$(df / | tail -1 | awk '{print $5}' | sed 's/%//')

# مراقبة حالة Active Directory
AD_STATUS="Unknown"
if ping -c 1 192.168.1.10 &> /dev/null; then
    AD_STATUS="Online"
else
    AD_STATUS="Offline"
fi

# كتابة النتائج في السجل
echo "$DATE - CPU: ${CPU_USAGE}%, Memory: ${MEMORY_USAGE}%, Disk: ${DISK_USAGE}%, AD: $AD_STATUS" >> "$LOG_FILE"

# إرسال تنبيهات إذا تجاوزت النسب الحدود المسموحة
if (( $(echo "$CPU_USAGE > 80" | bc -l) )); then
    echo "$DATE - تحذير: استخدام المعالج مرتفع ($CPU_USAGE%)" >> "$LOG_FILE"
fi

if (( $(echo "$MEMORY_USAGE > 85" | bc -l) )); then
    echo "$DATE - تحذير: استخدام الذاكرة مرتفع ($MEMORY_USAGE%)" >> "$LOG_FILE"
fi

if [ "$DISK_USAGE" -gt 90 ]; then
    echo "$DATE - تحذير: مساحة القرص منخفضة ($DISK_USAGE%)" >> "$LOG_FILE"
fi

if [ "$AD_STATUS" = "Offline" ]; then
    echo "$DATE - خطأ: خادم Active Directory غير متاح" >> "$LOG_FILE"
fi
EOF

chmod +x "$CONFIG_DIR/monitor.sh"

# إضافة مهمة cron للمراقبة (كل دقيقة)
(crontab -l 2>/dev/null; echo "* * * * * $CONFIG_DIR/monitor.sh") | crontab -

echo "✅ تم إعداد نظام المراقبة"

# =============================================================================
# إعداد جدار الحماية
# =============================================================================
echo "🛡️ إعداد جدار الحماية..."

# تثبيت ufw إذا لم يكن مثبتاً
if ! command -v ufw &> /dev/null; then
    apt-get install -y ufw
fi

# إعداد القواعد الأساسية
ufw --force reset
ufw default deny incoming
ufw default allow outgoing

# السماح بالاتصالات الداخلية المطلوبة
ufw allow from 192.168.1.0/24 to any port 22    # SSH
ufw allow from 192.168.1.0/24 to any port 80    # HTTP
ufw allow from 192.168.1.0/24 to any port 443   # HTTPS
ufw allow from 192.168.1.0/24 to any port 389   # LDAP
ufw allow from 192.168.1.0/24 to any port 636   # LDAPS
ufw allow from 192.168.1.0/24 to any port 5432  # PostgreSQL

# تفعيل جدار الحماية
ufw --force enable

echo "✅ تم إعداد جدار الحماية"

# =============================================================================
# إنشاء خدمة النظام
# =============================================================================
echo "🔧 إنشاء خدمة النظام..."

cat > /etc/systemd/system/smart-office.service << EOF
[Unit]
Description=Smart Office System
After=network.target postgresql.service

[Service]
Type=simple
User=www-data
Group=www-data
WorkingDirectory=$APP_DIR
Environment=NODE_ENV=production
EnvironmentFile=$CONFIG_DIR/.env
ExecStart=/usr/bin/node server.js
Restart=always
RestartSec=10
StandardOutput=syslog
StandardError=syslog
SyslogIdentifier=smart-office

[Install]
WantedBy=multi-user.target
EOF

# تمكين الخدمة
systemctl daemon-reload
systemctl enable smart-office

echo "✅ تم إنشاء خدمة النظام"

# =============================================================================
# إنشاء سكريبت التحقق من الصحة
# =============================================================================
echo "🔍 إنشاء سكريبت التحقق من الصحة..."

cat > "$CONFIG_DIR/health_check.sh" << 'EOF'
#!/bin/bash

echo "==================================="
echo "فحص صحة النظام - المكتب الذكي"
echo "==================================="

# فحص حالة الخدمة
echo "1. حالة خدمة المكتب الذكي:"
systemctl is-active smart-office

# فحص حالة قاعدة البيانات
echo "2. حالة قاعدة البيانات:"
if pg_isready -h 192.168.1.30 -p 5432; then
    echo "✅ قاعدة البيانات متاحة"
else
    echo "❌ قاعدة البيانات غير متاحة"
fi

# فحص حالة Active Directory
echo "3. حالة Active Directory:"
if ping -c 1 192.168.1.10 &> /dev/null; then
    echo "✅ خادم Active Directory متاح"
else
    echo "❌ خادم Active Directory غير متاح"
fi

# فحص استخدام النظام
echo "4. استخدام الموارد:"
echo "   المعالج: $(top -bn1 | grep "Cpu(s)" | awk '{print $2}')"
echo "   الذاكرة: $(free -h | grep Mem | awk '{print $3 "/" $2}')"
echo "   القرص: $(df -h / | tail -1 | awk '{print $5 " من " $2}')"

# فحص الشهادات
echo "5. حالة شهادات SSL:"
if [ -f "/opt/smart_office/ssl/server.crt" ]; then
    CERT_EXPIRY=$(openssl x509 -in /opt/smart_office/ssl/server.crt -noout -enddate | cut -d= -f2)
    echo "   تنتهي الشهادة في: $CERT_EXPIRY"
else
    echo "❌ شهادة SSL غير موجودة"
fi

# فحص السجلات
echo "6. آخر السجلات:"
tail -5 /var/log/smart_office/system_monitor.log 2>/dev/null || echo "لا توجد سجلات متاحة"

echo "==================================="
echo "انتهى فحص الصحة"
echo "==================================="
EOF

chmod +x "$CONFIG_DIR/health_check.sh"

echo "✅ تم إنشاء سكريبت التحقق من الصحة"

# =============================================================================
# الانتهاء
# =============================================================================
echo ""
echo "🎉 تم إعداد البيئة المغلقة بنجاح!"
echo ""
echo "📋 معلومات مهمة:"
echo "   - مجلد التطبيق: $APP_DIR"
echo "   - مجلد السجلات: $LOG_DIR"
echo "   - مجلد النسخ الاحتياطية: $BACKUP_DIR"
echo "   - مجلد التكوين: $CONFIG_DIR"
echo ""
echo "🔧 أوامر مفيدة:"
echo "   - بدء الخدمة: systemctl start smart-office"
echo "   - إيقاف الخدمة: systemctl stop smart-office"
echo "   - حالة الخدمة: systemctl status smart-office"
echo "   - فحص صحة النظام: $CONFIG_DIR/health_check.sh"
echo "   - تشغيل نسخة احتياطية: $CONFIG_DIR/backup.sh"
echo ""
echo "⚠️ ملاحظات مهمة:"
echo "   1. تأكد من تحديث معلومات Active Directory في $CONFIG_DIR/.env"
echo "   2. قم بنسخ شهادة CA إلى أجهزة المستخدمين: $SSL_DIR/ca.crt"
echo "   3. راجع السجلات في $LOG_DIR للتأكد من عدم وجود أخطاء"
echo "   4. قم بتشغيل فحص الصحة دورياً للتأكد من سلامة النظام"
echo ""
