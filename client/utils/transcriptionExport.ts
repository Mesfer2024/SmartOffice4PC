// أدوات تصدير متقدمة لنتائج التحويل مع دعم صيغ متعددة

export interface ExportSettings {
  format: 'txt' | 'pdf' | 'docx' | 'srt' | 'vtt' | 'json' | 'csv' | 'xml';
  includeTimestamps: boolean;
  includeSpeakers: boolean;
  includeConfidence: boolean;
  wordTimestamps: boolean;
  customFormatting: boolean;
  splitBySpeaker: boolean;
  addSummary: boolean;
  languageDirection: 'rtl' | 'ltr';
  encoding: 'utf-8' | 'utf-16' | 'windows-1256';
}

export interface TranscriptionSegment {
  id: string;
  start: number;
  end: number;
  text: string;
  speaker?: string;
  confidence: number;
  words: Array<{
    word: string;
    start: number;
    end: number;
    confidence: number;
    speaker?: string;
  }>;
  emotions?: Array<{
    emotion: string;
    confidence: number;
  }>;
}

export interface Speaker {
  id: string;
  name: string;
  color: string;
  confidence: number;
  totalDuration: number;
  segments: TranscriptionSegment[];
}

export interface TranscriptionData {
  segments: TranscriptionSegment[];
  speakers: Speaker[];
  metadata: {
    language: string;
    dialect?: string;
    confidence: number;
    duration: number;
    wordCount: number;
    speakerCount: number;
    processingTime: number;
    exportDate: string;
    audioFormat: string;
    audioSize: number;
  };
  fullText: string;
}

class TranscriptionExporter {
  
  // تنسيق الوقت
  private formatTime(seconds: number, format: 'short' | 'long' | 'srt' = 'short'): string {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 1000);

    switch (format) {
      case 'srt':
        return `${hours.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')},${ms.toString().padStart(3, '0')}`;
      case 'long':
        return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(3, '0')}`;
      default:
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
  }

  // تصدير نص عادي (TXT)
  exportAsText(data: TranscriptionData, settings: ExportSettings): string {
    let content = '';

    // إضافة header إذا كان مطلوب
    if (settings.addSummary) {
      content += this.generateSummaryHeader(data);
      content += '\n' + '='.repeat(50) + '\n\n';
    }

    if (settings.splitBySpeaker && data.speakers.length > 0) {
      // تقسيم حسب المتحدث
      data.speakers.forEach((speaker, index) => {
        content += `\n[${speaker.name}]\n`;
        content += '-'.repeat(20) + '\n';
        
        speaker.segments.forEach(segment => {
          if (settings.includeTimestamps) {
            content += `[${this.formatTime(segment.start)} - ${this.formatTime(segment.end)}] `;
          }
          
          content += segment.text;
          
          if (settings.includeConfidence) {
            content += ` (دقة: ${Math.round(segment.confidence * 100)}%)`;
          }
          
          content += '\n';
        });
        
        content += '\n';
      });
    } else {
      // تسلسل زمني
      data.segments.forEach((segment, index) => {
        if (settings.includeSpeakers && segment.speaker) {
          const speaker = data.speakers.find(s => s.id === segment.speaker);
          content += `[${speaker?.name || segment.speaker}]: `;
        }
        
        if (settings.includeTimestamps) {
          content += `[${this.formatTime(segment.start)} - ${this.formatTime(segment.end)}] `;
        }
        
        content += segment.text;
        
        if (settings.includeConfidence) {
          content += ` (دقة: ${Math.round(segment.confidence * 100)}%)`;
        }
        
        content += '\n';
        
        // إضافة كلمات مع توقيت إذا كان مطلوب
        if (settings.wordTimestamps && segment.words.length > 0) {
          content += '  كلمات مفصلة: ';
          segment.words.forEach(word => {
            content += `${word.word}[${this.formatTime(word.start)}] `;
          });
          content += '\n';
        }
        
        content += '\n';
      });
    }

    // إضافة إحصائيات في النهاية
    if (settings.addSummary) {
      content += '\n' + '='.repeat(50) + '\n';
      content += this.generateStatistics(data);
    }

    return content;
  }

  // تصدير SRT (ترجمات)
  exportAsSRT(data: TranscriptionData, settings: ExportSettings): string {
    let content = '';
    let index = 1;

    data.segments.forEach(segment => {
      content += `${index}\n`;
      content += `${this.formatTime(segment.start, 'srt')} --> ${this.formatTime(segment.end, 'srt')}\n`;
      
      let text = segment.text;
      
      if (settings.includeSpeakers && segment.speaker) {
        const speaker = data.speakers.find(s => s.id === segment.speaker);
        text = `<v ${speaker?.name || segment.speaker}>${text}</v>`;
      }
      
      content += text + '\n\n';
      index++;
    });

    return content;
  }

  // تصدير WebVTT
  exportAsVTT(data: TranscriptionData, settings: ExportSettings): string {
    let content = 'WEBVTT\n\n';
    
    // إضافة metadata
    content += 'NOTE\n';
    content += `تم التصدير في: ${new Date().toLocaleString('ar-SA')}\n`;
    content += `اللغة: ${data.metadata.language}\n`;
    content += `عدد المتحدثين: ${data.metadata.speakerCount}\n\n`;

    data.segments.forEach(segment => {
      content += `${this.formatTime(segment.start, 'long')} --> ${this.formatTime(segment.end, 'long')}\n`;
      
      let text = segment.text;
      
      if (settings.includeSpeakers && segment.speaker) {
        const speaker = data.speakers.find(s => s.id === segment.speaker);
        text = `<v ${speaker?.name || segment.speaker}>${text}</v>`;
      }
      
      if (settings.includeConfidence) {
        text += ` <c.confidence-${Math.round(segment.confidence * 100)}></c>`;
      }
      
      content += text + '\n\n';
    });

    return content;
  }

  // تصدير JSON
  exportAsJSON(data: TranscriptionData, settings: ExportSettings): string {
    const exportData = {
      metadata: {
        ...data.metadata,
        exportSettings: settings,
        exportVersion: '1.0'
      },
      transcription: {
        fullText: data.fullText,
        segments: data.segments.map(segment => ({
          ...segment,
          // إضافة حقول اختيارية حسب الإعدادات
          ...(settings.includeConfidence && { confidence: segment.confidence }),
          ...(settings.wordTimestamps && { words: segment.words }),
          ...(settings.includeSpeakers && segment.speaker && { 
            speakerInfo: data.speakers.find(s => s.id === segment.speaker) 
          })
        })),
        speakers: settings.includeSpeakers ? data.speakers : undefined
      },
      statistics: this.generateStatisticsObject(data),
      exportInfo: {
        timestamp: new Date().toISOString(),
        format: 'json',
        version: '1.0'
      }
    };

    return JSON.stringify(exportData, null, 2);
  }

  // تصدير CSV
  exportAsCSV(data: TranscriptionData, settings: ExportSettings): string {
    let content = '';
    
    // Headers
    const headers = ['رقم_المقطع', 'وقت_البداية', 'وقت_النهاية', 'النص'];
    
    if (settings.includeSpeakers) {
      headers.push('المتحدث');
    }
    
    if (settings.includeConfidence) {
      headers.push('مستوى_الدقة');
    }
    
    if (settings.wordTimestamps) {
      headers.push('عدد_الكلمات');
    }
    
    content += headers.join(',') + '\n';
    
    // البيانات
    data.segments.forEach((segment, index) => {
      const row = [
        index + 1,
        this.formatTime(segment.start),
        this.formatTime(segment.end),
        `"${segment.text.replace(/"/g, '""')}"`
      ];
      
      if (settings.includeSpeakers) {
        const speaker = data.speakers.find(s => s.id === segment.speaker);
        row.push(`"${speaker?.name || segment.speaker || 'غير محدد'}"`);
      }
      
      if (settings.includeConfidence) {
        row.push(Math.round(segment.confidence * 100).toString());
      }
      
      if (settings.wordTimestamps) {
        row.push(segment.words.length.toString());
      }
      
      content += row.join(',') + '\n';
    });

    return content;
  }

  // تصدير XML
  exportAsXML(data: TranscriptionData, settings: ExportSettings): string {
    let content = '<?xml version="1.0" encoding="UTF-8"?>\n';
    content += '<transcription>\n';
    
    // Metadata
    content += '  <metadata>\n';
    Object.entries(data.metadata).forEach(([key, value]) => {
      content += `    <${key}>${value}</${key}>\n`;
    });
    content += '  </metadata>\n';
    
    // Speakers
    if (settings.includeSpeakers && data.speakers.length > 0) {
      content += '  <speakers>\n';
      data.speakers.forEach(speaker => {
        content += `    <speaker id="${speaker.id}" name="${speaker.name}" confidence="${speaker.confidence}" duration="${speaker.totalDuration}"/>\n`;
      });
      content += '  </speakers>\n';
    }
    
    // Segments
    content += '  <segments>\n';
    data.segments.forEach((segment, index) => {
      content += `    <segment id="${segment.id}" start="${segment.start}" end="${segment.end}"`;
      
      if (settings.includeSpeakers && segment.speaker) {
        content += ` speaker="${segment.speaker}"`;
      }
      
      if (settings.includeConfidence) {
        content += ` confidence="${segment.confidence}"`;
      }
      
      content += '>\n';
      content += `      <text>${this.escapeXML(segment.text)}</text>\n`;
      
      if (settings.wordTimestamps && segment.words.length > 0) {
        content += '      <words>\n';
        segment.words.forEach(word => {
          content += `        <word start="${word.start}" end="${word.end}" confidence="${word.confidence}">${this.escapeXML(word.word)}</word>\n`;
        });
        content += '      </words>\n';
      }
      
      content += '    </segment>\n';
    });
    content += '  </segments>\n';
    
    content += '</transcription>';
    
    return content;
  }

  // إنشاء header ملخص
  private generateSummaryHeader(data: TranscriptionData): string {
    const date = new Date().toLocaleString('ar-SA');
    
    return `تحويل الصوت إلى نص - تقرير مفصل
التاريخ: ${date}
اللغة: ${data.metadata.language}
${data.metadata.dialect ? `اللهجة: ${data.metadata.dialect}` : ''}
المدة: ${this.formatTime(data.metadata.duration)}
عدد الكلمات: ${data.metadata.wordCount}
عدد المتحدثين: ${data.metadata.speakerCount}
متوسط الدقة: ${data.metadata.confidence}%
وقت المعالجة: ${data.metadata.processingTime} ثانية`;
  }

  // إنشاء إحصائيات
  private generateStatistics(data: TranscriptionData): string {
    return `إحصائيات التحويل:
- عدد المقاطع: ${data.segments.length}
- إجمالي الكلمات: ${data.metadata.wordCount}
- المدة الإجمالية: ${this.formatTime(data.metadata.duration)}
- متوسط دقة التحويل: ${data.metadata.confidence}%
- أعلى دقة: ${Math.max(...data.segments.map(s => s.confidence * 100)).toFixed(1)}%
- أقل دقة: ${Math.min(...data.segments.map(s => s.confidence * 100)).toFixed(1)}%
- متوسط طول المقطع: ${(data.metadata.duration / data.segments.length).toFixed(1)} ثانية
- الكلمات في الدقيقة: ${Math.round((data.metadata.wordCount / data.metadata.duration) * 60)}`;
  }

  // إنشاء كائن إحصائيات
  private generateStatisticsObject(data: TranscriptionData) {
    return {
      totalSegments: data.segments.length,
      totalWords: data.metadata.wordCount,
      totalDuration: data.metadata.duration,
      averageConfidence: data.metadata.confidence,
      maxConfidence: Math.max(...data.segments.map(s => s.confidence * 100)),
      minConfidence: Math.min(...data.segments.map(s => s.confidence * 100)),
      averageSegmentLength: data.metadata.duration / data.segments.length,
      wordsPerMinute: Math.round((data.metadata.wordCount / data.metadata.duration) * 60),
      speakerStatistics: data.speakers.map(speaker => ({
        id: speaker.id,
        name: speaker.name,
        duration: speaker.totalDuration,
        percentage: (speaker.totalDuration / data.metadata.duration) * 100,
        confidence: speaker.confidence,
        segmentCount: speaker.segments.length
      }))
    };
  }

  // تنظيف XML
  private escapeXML(text: string): string {
    return text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  }

  // تحويل النص للترميز المحدد
  private encodeText(text: string, encoding: string): Uint8Array {
    const encoder = new TextEncoder();
    
    switch (encoding) {
      case 'utf-16':
        // تحويل بسيط لـ UTF-16
        const utf16Array = new Uint16Array(text.length);
        for (let i = 0; i < text.length; i++) {
          utf16Array[i] = text.charCodeAt(i);
        }
        return new Uint8Array(utf16Array.buffer);
      
      case 'windows-1256':
        // تحويل تقريبي لـ Windows-1256 (CP1256)
        // هذا تحويل مبسط، في التطبيق الحقيقي نحتاج مكتبة متخصصة
        return encoder.encode(text);
      
      default:
        return encoder.encode(text);
    }
  }

  // تصدير ملف
  async exportFile(
    data: TranscriptionData, 
    settings: ExportSettings,
    filename?: string
  ): Promise<void> {
    let content: string;
    let mimeType: string;
    let extension: string;

    // إنشاء المحتوى حسب النوع
    switch (settings.format) {
      case 'txt':
        content = this.exportAsText(data, settings);
        mimeType = 'text/plain;charset=utf-8';
        extension = 'txt';
        break;
      
      case 'srt':
        content = this.exportAsSRT(data, settings);
        mimeType = 'text/plain;charset=utf-8';
        extension = 'srt';
        break;
      
      case 'vtt':
        content = this.exportAsVTT(data, settings);
        mimeType = 'text/vtt;charset=utf-8';
        extension = 'vtt';
        break;
      
      case 'json':
        content = this.exportAsJSON(data, settings);
        mimeType = 'application/json;charset=utf-8';
        extension = 'json';
        break;
      
      case 'csv':
        content = this.exportAsCSV(data, settings);
        mimeType = 'text/csv;charset=utf-8';
        extension = 'csv';
        break;
      
      case 'xml':
        content = this.exportAsXML(data, settings);
        mimeType = 'application/xml;charset=utf-8';
        extension = 'xml';
        break;
      
      case 'pdf':
        // سيتم تنفيذه لاحقاً باستخدام مكتبة PDF
        throw new Error('تصدير PDF غير متاح حالياً');
      
      case 'docx':
        // سيتم تنفيذه لاحقاً باستخدام مكتبة DOCX
        throw new Error('تصدير DOCX غير متاح حالياً');
      
      default:
        throw new Error(`صيغة التصدير غير مدعومة: ${settings.format}`);
    }

    // إنشاء اسم الملف
    const finalFilename = filename || `transcription_${new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-')}.${extension}`;

    // تحويل النص حسب الترميز
    const encodedContent = this.encodeText(content, settings.encoding);

    // إنشاء وتحميل الملف
    const blob = new Blob([encodedContent], { type: mimeType });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = finalFilename;
    a.style.display = 'none';
    
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    
    URL.revokeObjectURL(url);
  }

  // تصدير متعدد (عدة صيغ في نفس الوقت)
  async exportMultiple(
    data: TranscriptionData,
    formats: ExportSettings[],
    baseFilename?: string
  ): Promise<void> {
    for (const settings of formats) {
      const filename = baseFilename 
        ? `${baseFilename}.${settings.format}`
        : undefined;
      
      try {
        await this.exportFile(data, settings, filename);
      } catch (error) {
        console.error(`فشل في تصدير ${settings.format}:`, error);
        // المتابعة مع الصيغ الأخرى
      }
    }
  }

  // معاينة المحتوى قبل التصدير
  previewExport(data: TranscriptionData, settings: ExportSettings, maxLength: number = 500): string {
    let content: string;

    switch (settings.format) {
      case 'txt':
        content = this.exportAsText(data, settings);
        break;
      case 'srt':
        content = this.exportAsSRT(data, settings);
        break;
      case 'vtt':
        content = this.exportAsVTT(data, settings);
        break;
      case 'json':
        content = this.exportAsJSON(data, settings);
        break;
      case 'csv':
        content = this.exportAsCSV(data, settings);
        break;
      case 'xml':
        content = this.exportAsXML(data, settings);
        break;
      default:
        content = 'معاينة غير متاحة لهذه الصيغة';
    }

    return content.length > maxLength 
      ? content.substring(0, maxLength) + '...\n\n[تم اقتطاع المعاينة]'
      : content;
  }
}

// إنشاء instance مفرد
export const transcriptionExporter = new TranscriptionExporter();

export default transcriptionExporter;
