# دليل تحميل الخطوط للعمل دون اتصال

## الخطوط المطلوبة

### 1. خط Inter

تحميل الملفات التالية من [Google Fonts](https://fonts.google.com/specimen/Inter) أو [Inter Font](https://rsms.me/inter/):

- `inter-regular.woff2` (الوزن 400)
- `inter-regular.woff` (الوزن 400)
- `inter-medium.woff2` (الوزن 500)
- `inter-medium.woff` (الوزن 500)
- `inter-semibold.woff2` (الوزن 600)
- `inter-semibold.woff` (الوزن 600)
- `inter-bold.woff2` (الوزن 700)
- `inter-bold.woff` (الوزن 700)

### 2. خط Noto Sans Arabic

تحميل الملفات التالية من [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans+Arabic):

- `noto-sans-arabic-regular.woff2` (الوزن 400)
- `noto-sans-arabic-regular.woff` (الوزن 400)
- `noto-sans-arabic-medium.woff2` (الوزن 500)
- `noto-sans-arabic-medium.woff` (الوزن 500)
- `noto-sans-arabic-semibold.woff2` (الوزن 600)
- `noto-sans-arabic-semibold.woff` (الوزن 600)
- `noto-sans-arabic-bold.woff2` (الوزن 700)
- `noto-sans-arabic-bold.woff` (الوزن 700)

## طريقة التحميل

### باستخدام Google Fonts Helper

1. اذهب إلى [Google Fonts Helper](https://google-webfonts-helper.herokuapp.com/)
2. ابحث عن "Inter" أو "Noto Sans Arabic"
3. اختر الأوزان المطلوبة: 400, 500, 600, 700
4. حدد تنسيقات woff2 و woff
5. اضغط على "Download files"
6. انسخ الملفات إلى هذا المجلد

### باستخدام سطر الأوامر

```bash
# تحميل خط Inter
curl -o inter-regular.woff2 "https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2"

# تحميل خط Noto Sans Arabic
curl -o noto-sans-arabic-regular.woff2 "https://fonts.gstatic.com/s/notosansarabic/v18/nwpxtLGrOAZMl5nJ_wfgRg3DrWFZWsnVBJ_sS6tlqHHFlhQ5l3sQWIHPqzCfyGyvu3CBFQLaig.woff2"
```

## التحقق من التثبيت

بعد تحميل الخطوط، تأكد من أن الملفات موجودة في هذا المجلد:

```
client/assets/fonts/
├── inter.css
├── noto-sans-arabic.css
├── inter-regular.woff2
├── inter-regular.woff
├── inter-medium.woff2
├── inter-medium.woff
├── inter-semibold.woff2
├── inter-semibold.woff
├── inter-bold.woff2
├── inter-bold.woff
├── noto-sans-arabic-regular.woff2
├── noto-sans-arabic-regular.woff
├── noto-sans-arabic-medium.woff2
├── noto-sans-arabic-medium.woff
├── noto-sans-arabic-semibold.woff2
├── noto-sans-arabic-semibold.woff
├── noto-sans-arabic-bold.woff2
└── noto-sans-arabic-bold.woff
```

## ملاحظات

- ملفات `.woff2` أولوية عن `.woff` (حجم أصغر)
- الخطوط ستُحمل تلقائياً عبر ملف `global.css`
- في حالة عدم وجود الخطوط، ستُستخدم خطوط النظام البديلة
- حجم الخطوط الإجمالي تقريباً: 2-3 ميجابايت

## اختبار الخطوط

للتأكد من تحميل الخطوط بنجاح:

1. افتح أدوات المطور في المتصفح (F12)
2. اذهب إلى تبويب Network
3. أعد تحميل الصفحة
4. ابحث عن طلبات الخطوط (.woff2/.woff)
5. تأكد من أن الاستجابة 200 OK

## الخطوط البديلة

في حالة عدم تحميل الخطوط المخصصة، ستُستخدم هذه البدائل:

- **للإنجليزية**: "Segoe UI", "Tahoma", "Arial", sans-serif
- **للعربية**: "Tahoma", "Arial", sans-serif
