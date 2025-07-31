#!/bin/bash
# هذا السكربت يأخذ ملفين كمدخلات: المصدر والهدف
INPUT_FILE="$1"
OUTPUT_FILE="$2"

# نطبع الأمر الذي سننفذه للسجلات
echo "Executing FFMPEG: ffmpeg -y -i \"${INPUT_FILE}\" -vn -acodec pcm_s16le -ar 16000 -ac 1 -f wav \"${OUTPUT_FILE}\""

# ننفذ الأمر ونوجه مخرجات الخطأ (stderr) إلى المخرجات القياسية (stdout)
ffmpeg -y -i "${INPUT_FILE}" -vn -acodec pcm_s16le -ar 16000 -ac 1 -f wav "${OUTPUT_FILE}" 2>&1
