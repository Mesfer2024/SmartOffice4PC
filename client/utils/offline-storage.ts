// إدارة التخزين المحلي للعمل دون اتصال
interface OfflineData {
  id: string;
  type: "translation" | "summary" | "ocr" | "speech";
  input: string;
  output: string;
  timestamp: number;
  language?: string;
  metadata?: Record<string, any>;
}

class OfflineStorage {
  private readonly STORAGE_KEY = "smart-office-offline-data";
  private readonly MAX_STORAGE_SIZE = 50 * 1024 * 1024; // 50MB
  private readonly MAX_ITEMS = 1000;

  // حفظ البيانات محلياً
  saveData(data: Omit<OfflineData, "id" | "timestamp">): string {
    try {
      const id = this.generateId();
      const timestamp = Date.now();
      const item: OfflineData = { ...data, id, timestamp };

      const existingData = this.getAllData();
      existingData.push(item);

      // تنظيف البيانات القديمة إذا تجاوزت الحد المسموح
      this.cleanupOldData(existingData);

      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(existingData));
      console.log(`تم حفظ البيانات محلياً: ${id}`);
      return id;
    } catch (error) {
      console.error("خطأ في حفظ البيانات:", error);
      throw new Error("فشل في حفظ البيانات محلياً");
    }
  }

  // استرجاع البيانات
  getData(id: string): OfflineData | null {
    try {
      const data = this.getAllData();
      return data.find((item) => item.id === id) || null;
    } catch (error) {
      console.error("خطأ في استرجاع البيانات:", error);
      return null;
    }
  }

  // استرجاع جميع البيانات
  getAllData(): OfflineData[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("خطأ في قراءة البيانات المحلية:", error);
      return [];
    }
  }

  // البحث في البيانات
  searchData(
    query: string,
    type?: OfflineData["type"],
    limit: number = 50,
  ): OfflineData[] {
    try {
      const data = this.getAllData();
      let filtered = data;

      if (type) {
        filtered = filtered.filter((item) => item.type === type);
      }

      if (query.trim()) {
        const searchTerm = query.toLowerCase().trim();
        filtered = filtered.filter(
          (item) =>
            item.input.toLowerCase().includes(searchTerm) ||
            item.output.toLowerCase().includes(searchTerm),
        );
      }

      return filtered.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
    } catch (error) {
      console.error("خطأ في البحث:", error);
      return [];
    }
  }

  // حذف البيانات
  deleteData(id: string): boolean {
    try {
      const data = this.getAllData();
      const filteredData = data.filter((item) => item.id !== id);
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(filteredData));
      console.log(`تم حذف البيانات: ${id}`);
      return true;
    } catch (error) {
      console.error("خطأ في حذف البيانات:", error);
      return false;
    }
  }

  // تنظيف البيانات القديمة
  private cleanupOldData(data: OfflineData[]): void {
    // ترتيب حسب التاريخ (الأحدث أولاً)
    data.sort((a, b) => b.timestamp - a.timestamp);

    // الاحتفاظ بعدد محدود من العناصر
    if (data.length > this.MAX_ITEMS) {
      data.splice(this.MAX_ITEMS);
    }

    // حذف البيانات الأقدم من 30 يوم
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
    const recentData = data.filter((item) => item.timestamp > thirtyDaysAgo);

    // التحقق من حجم التخزين
    const dataSize = new Blob([JSON.stringify(recentData)]).size;
    if (dataSize > this.MAX_STORAGE_SIZE) {
      // حذف النصف الأقدم
      const halfLength = Math.floor(recentData.length / 2);
      recentData.splice(halfLength);
    }

    data.length = 0;
    data.push(...recentData);
  }

  // توليد معرف فريد
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  // تصدير البيانات
  exportData(): string {
    try {
      const data = this.getAllData();
      return JSON.stringify(data, null, 2);
    } catch (error) {
      console.error("خطأ في تصدير البيانات:", error);
      throw new Error("فشل في تصدير البيانات");
    }
  }

  // استيراد البيانات
  importData(jsonData: string): boolean {
    try {
      const importedData = JSON.parse(jsonData);
      if (Array.isArray(importedData)) {
        localStorage.setItem(this.STORAGE_KEY, jsonData);
        console.log(`تم استيراد ${importedData.length} عنصر`);
        return true;
      }
      throw new Error("تنسيق البيانات غير صحيح");
    } catch (error) {
      console.error("خطأ في استيراد البيانات:", error);
      return false;
    }
  }

  // مسح جميع البيانات
  clearAllData(): boolean {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
      console.log("تم مسح جميع البيانات المحلية");
      return true;
    } catch (error) {
      console.error("خطأ في مسح البيانات:", error);
      return false;
    }
  }

  // الحصول على إحصائيات التخزين
  getStorageStats(): {
    totalItems: number;
    totalSize: string;
    typeBreakdown: Record<string, number>;
  } {
    try {
      const data = this.getAllData();
      const dataSize = new Blob([JSON.stringify(data)]).size;
      const typeBreakdown: Record<string, number> = {};

      data.forEach((item) => {
        typeBreakdown[item.type] = (typeBreakdown[item.type] || 0) + 1;
      });

      return {
        totalItems: data.length,
        totalSize: this.formatBytes(dataSize),
        typeBreakdown,
      };
    } catch (error) {
      console.error("خطأ في حساب الإحصائيات:", error);
      return {
        totalItems: 0,
        totalSize: "0 B",
        typeBreakdown: {},
      };
    }
  }

  // تنسيق حجم البيانات
  private formatBytes(bytes: number): string {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  }
}

// إنشاء مثيل واحد للاستخدام في التطبيق
export const offlineStorage = new OfflineStorage();

// Hook لاستخدام التخزين المحلي في React
export function useOfflineStorage() {
  const saveOfflineData = (
    data: Omit<OfflineData, "id" | "timestamp">,
  ): string => {
    return offlineStorage.saveData(data);
  };

  const getOfflineData = (id: string): OfflineData | null => {
    return offlineStorage.getData(id);
  };

  const searchOfflineData = (
    query: string,
    type?: OfflineData["type"],
    limit?: number,
  ): OfflineData[] => {
    return offlineStorage.searchData(query, type, limit);
  };

  const deleteOfflineData = (id: string): boolean => {
    return offlineStorage.deleteData(id);
  };

  const getStorageStats = () => {
    return offlineStorage.getStorageStats();
  };

  return {
    saveOfflineData,
    getOfflineData,
    searchOfflineData,
    deleteOfflineData,
    getStorageStats,
    exportData: () => offlineStorage.exportData(),
    importData: (data: string) => offlineStorage.importData(data),
    clearAllData: () => offlineStorage.clearAllData(),
  };
}

export type { OfflineData };
