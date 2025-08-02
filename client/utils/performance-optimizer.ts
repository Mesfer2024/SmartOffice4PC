/**
 * نظام تحسين الأداء الشامل
 * Universal Performance Optimization System
 */

import { useCallback, useMemo, useRef, useEffect, useState } from 'react';

export interface PerformanceMetrics {
  renderTime: number;
  componentCount: number;
  memoryUsage?: number;
  lastUpdate: Date;
}

export interface OptimizationOptions {
  threshold?: number;
  lazyLoad?: boolean;
  memoize?: boolean;
  debounceMs?: number;
  maxCacheSize?: number;
}

class PerformanceOptimizerClass {
  private cache = new Map<string, any>();
  private performanceMetrics: PerformanceMetrics[] = [];
  private maxMetricsHistory = 100;
  private defaultOptions: Required<OptimizationOptions> = {
    threshold: 50,
    lazyLoad: true,
    memoize: true,
    debounceMs: 300,
    maxCacheSize: 1000
  };

  /**
   * تحسين قوائم البيانات الكبيرة مع التحكم الذكي
   */
  optimizeList<T>(
    items: T[],
    options: OptimizationOptions = {}
  ): {
    visibleItems: T[];
    totalCount: number;
    hasMore: boolean;
    loadMore: () => void;
    reset: () => void;
  } {
    const opts = { ...this.defaultOptions, ...options };
    const [displayCount, setDisplayCount] = useState(opts.threshold);
    
    const visibleItems = useMemo(() => {
      if (!opts.lazyLoad || items.length <= opts.threshold) {
        return items;
      }
      return items.slice(0, displayCount);
    }, [items, displayCount, opts.threshold, opts.lazyLoad]);

    const hasMore = items.length > displayCount;

    const loadMore = useCallback(() => {
      if (hasMore) {
        setDisplayCount(prev => Math.min(prev + opts.threshold, items.length));
      }
    }, [hasMore, opts.threshold, items.length]);

    const reset = useCallback(() => {
      setDisplayCount(opts.threshold);
    }, [opts.threshold]);

    return {
      visibleItems,
      totalCount: items.length,
      hasMore,
      loadMore,
      reset
    };
  }

  /**
   * نظام cache ذكي للبيانات
   */
  createMemoizedFunction<T extends (...args: any[]) => any>(
    fn: T,
    keyGenerator?: (...args: Parameters<T>) => string
  ): T {
    return ((...args: Parameters<T>) => {
      const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args);
      
      if (this.cache.has(key)) {
        return this.cache.get(key);
      }

      const result = fn(...args);
      
      // تنظيف الذاكرة إذا تجاوزت الحد الأقصى
      if (this.cache.size >= this.defaultOptions.maxCacheSize) {
        const firstKey = this.cache.keys().next().value;
        this.cache.delete(firstKey);
      }
      
      this.cache.set(key, result);
      return result;
    }) as T;
  }

  /**
   * تحسين عمليات البحث مع debouncing
   */
  createOptimizedSearch<T>(
    searchFunction: (query: string) => T[] | Promise<T[]>,
    debounceMs: number = this.defaultOptions.debounceMs
  ) {
    let timeoutId: NodeJS.Timeout;
    let lastQuery = '';
    
    return {
      search: (query: string): Promise<T[]> => {
        return new Promise((resolve) => {
          clearTimeout(timeoutId);
          
          // إذا كان نفس الاستعلام السابق
          if (query === lastQuery && this.cache.has(`search_${query}`)) {
            resolve(this.cache.get(`search_${query}`));
            return;
          }

          timeoutId = setTimeout(async () => {
            try {
              const results = await searchFunction(query);
              this.cache.set(`search_${query}`, results);
              lastQuery = query;
              resolve(results);
            } catch (error) {
              console.error('Search error:', error);
              resolve([]);
            }
          }, debounceMs);
        });
      },
      clearCache: () => {
        Array.from(this.cache.keys())
          .filter(key => key.startsWith('search_'))
          .forEach(key => this.cache.delete(key));
      }
    };
  }

  /**
   * تحسين رفع الملفات مع التقدم
   */
  createOptimizedUploader() {
    return {
      uploadWithProgress: async (
        file: File,
        uploadUrl: string,
        onProgress?: (progress: number) => void
      ): Promise<Response> => {
        return new Promise((resolve, reject) => {
          const xhr = new XMLHttpRequest();
          const formData = new FormData();
          formData.append('file', file);

          xhr.upload.addEventListener('progress', (e) => {
            if (e.lengthComputable && onProgress) {
              const progress = (e.loaded / e.total) * 100;
              onProgress(progress);
            }
          });

          xhr.addEventListener('load', () => {
            if (xhr.status >= 200 && xhr.status < 300) {
              resolve(new Response(xhr.responseText, { status: xhr.status }));
            } else {
              reject(new Error(`Upload failed with status: ${xhr.status}`));
            }
          });

          xhr.addEventListener('error', () => {
            reject(new Error('Upload failed'));
          });

          xhr.open('POST', uploadUrl);
          xhr.send(formData);
        });
      },

      uploadChunked: async (
        file: File,
        uploadUrl: string,
        chunkSize: number = 1024 * 1024, // 1MB chunks
        onProgress?: (progress: number) => void
      ): Promise<void> => {
        const totalChunks = Math.ceil(file.size / chunkSize);
        
        for (let i = 0; i < totalChunks; i++) {
          const start = i * chunkSize;
          const end = Math.min(start + chunkSize, file.size);
          const chunk = file.slice(start, end);
          
          const formData = new FormData();
          formData.append('chunk', chunk);
          formData.append('chunkNumber', i.toString());
          formData.append('totalChunks', totalChunks.toString());
          formData.append('fileName', file.name);
          
          const response = await fetch(uploadUrl, {
            method: 'POST',
            body: formData
          });
          
          if (!response.ok) {
            throw new Error(`Chunk ${i} upload failed`);
          }
          
          if (onProgress) {
            onProgress((i + 1) / totalChunks * 100);
          }
        }
      }
    };
  }

  /**
   * مراقبة أداء المكونات
   */
  createPerformanceMonitor() {
    const startTime = performance.now();
    let componentCount = 0;

    return {
      trackComponent: (componentName: string) => {
        componentCount++;
        console.log(`Component rendered: ${componentName} (Total: ${componentCount})`);
      },

      measureRender: (callback: () => void) => {
        const renderStart = performance.now();
        callback();
        const renderTime = performance.now() - renderStart;
        
        this.addPerformanceMetric({
          renderTime,
          componentCount,
          memoryUsage: this.getMemoryUsage(),
          lastUpdate: new Date()
        });

        return renderTime;
      },

      getMetrics: () => ({
        totalTime: performance.now() - startTime,
        componentCount,
        memoryUsage: this.getMemoryUsage(),
        averageRenderTime: this.getAverageRenderTime()
      })
    };
  }

  /**
   * تحسين الصور مع lazy loading
   */
  createImageOptimizer() {
    const imageCache = new Map<string, HTMLImageElement>();
    
    return {
      loadImage: (src: string): Promise<HTMLImageElement> => {
        if (imageCache.has(src)) {
          return Promise.resolve(imageCache.get(src)!);
        }

        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => {
            imageCache.set(src, img);
            resolve(img);
          };
          img.onerror = reject;
          img.src = src;
        });
      },

      preloadImages: async (urls: string[]): Promise<void> => {
        const promises = urls.map(url => this.createImageOptimizer().loadImage(url));
        await Promise.all(promises);
      },

      createLazyLoader: () => {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target as HTMLImageElement;
              const src = img.dataset.src;
              if (src) {
                img.src = src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
              }
            }
          });
        });

        return {
          observe: (img: HTMLImageElement) => observer.observe(img),
          disconnect: () => observer.disconnect()
        };
      }
    };
  }

  /**
   * تحسين localStorage مع ضغط البيانات
   */
  createStorageOptimizer() {
    return {
      setItem: (key: string, value: any, compress: boolean = true): void => {
        try {
          let dataToStore = JSON.stringify(value);
          
          if (compress && dataToStore.length > 1000) {
            // ضغط بسيط للبيانات الكبيرة
            dataToStore = this.simpleCompress(dataToStore);
          }
          
          localStorage.setItem(key, dataToStore);
        } catch (error) {
          // إذا امتلأ localStorage، نظف البيانات القديمة
          this.cleanupOldStorage();
          try {
            localStorage.setItem(key, JSON.stringify(value));
          } catch (secondError) {
            console.error('Storage optimization failed:', secondError);
          }
        }
      },

      getItem: <T>(key: string): T | null => {
        try {
          const item = localStorage.getItem(key);
          if (!item) return null;
          
          // محاولة فك الضغط إذا كانت البيانات مضغوطة
          const decompressed = this.simpleDecompress(item);
          return JSON.parse(decompressed);
        } catch (error) {
          console.error('Storage retrieval failed:', error);
          return null;
        }
      },

      getStorageUsage: (): { used: number; available: number; percentage: number } => {
        let used = 0;
        for (let key in localStorage) {
          if (localStorage.hasOwnProperty(key)) {
            used += localStorage[key].length + key.length;
          }
        }
        
        const available = 5 * 1024 * 1024; // تقدير 5MB للحد الأقصى
        const percentage = (used / available) * 100;
        
        return { used, available, percentage };
      }
    };
  }

  /**
   * إضافة مقياس أداء جديد
   */
  private addPerformanceMetric(metric: PerformanceMetrics): void {
    this.performanceMetrics.unshift(metric);
    
    if (this.performanceMetrics.length > this.maxMetricsHistory) {
      this.performanceMetrics = this.performanceMetrics.slice(0, this.maxMetricsHistory);
    }
  }

  /**
   * حساب متوسط وقت الرندر
   */
  private getAverageRenderTime(): number {
    if (this.performanceMetrics.length === 0) return 0;
    
    const total = this.performanceMetrics.reduce((sum, metric) => sum + metric.renderTime, 0);
    return total / this.performanceMetrics.length;
  }

  /**
   * الحصول على ا��تخدام الذاكرة
   */
  private getMemoryUsage(): number {
    // @ts-ignore - performance.memory متوفر في Chrome
    if (performance.memory) {
      return performance.memory.usedJSHeapSize / 1024 / 1024; // MB
    }
    return 0;
  }

  /**
   * ضغط بسيط للبيانات
   */
  private simpleCompress(data: string): string {
    // ضغط بسيط عن طريق إزالة المسافات الزائدة
    return data.replace(/\s+/g, ' ').trim();
  }

  /**
   * فك الضغط البسيط
   */
  private simpleDecompress(data: string): string {
    return data; // في هذا التطبيق البسيط، لا نحتاج فك ضغط معقد
  }

  /**
   * تنظيف البيانات القديمة من localStorage
   */
  private cleanupOldStorage(): void {
    const keys = Object.keys(localStorage);
    const now = Date.now();
    
    keys.forEach(key => {
      try {
        const item = localStorage.getItem(key);
        if (item) {
          const parsed = JSON.parse(item);
          // إزالة البيانات الأقدم من 7 أيام
          if (parsed.timestamp && (now - parsed.timestamp) > 7 * 24 * 60 * 60 * 1000) {
            localStorage.removeItem(key);
          }
        }
      } catch (error) {
        // إزالة الب��انات الفاسدة
        localStorage.removeItem(key);
      }
    });
  }

  /**
   * تنظيف الذاكرة المؤقتة
   */
  clearCache(): void {
    this.cache.clear();
    console.log('Performance cache cleared');
  }

  /**
   * إحصائيات الأداء
   */
  getPerformanceStats() {
    return {
      cacheSize: this.cache.size,
      metricsCount: this.performanceMetrics.length,
      averageRenderTime: this.getAverageRenderTime(),
      memoryUsage: this.getMemoryUsage(),
      lastMetric: this.performanceMetrics[0] || null
    };
  }
}

// إنشاء instance واحد للتطبيق
export const PerformanceOptimizer = new PerformanceOptimizerClass();

/**
 * Hook لتحسين القوائم الكبيرة
 */
export const useOptimizedList = <T>(
  items: T[],
  options?: OptimizationOptions
) => {
  return PerformanceOptimizer.optimizeList(items, options);
};

/**
 * Hook لتحسين البحث
 */
export const useOptimizedSearch = <T>(
  searchFunction: (query: string) => T[] | Promise<T[]>,
  debounceMs?: number
) => {
  const searchRef = useRef(PerformanceOptimizer.createOptimizedSearch(searchFunction, debounceMs));
  return searchRef.current;
};

/**
 * Hook لمراقبة الأداء
 */
export const usePerformanceMonitor = (componentName: string) => {
  const monitorRef = useRef(PerformanceOptimizer.createPerformanceMonitor());
  
  useEffect(() => {
    monitorRef.current.trackComponent(componentName);
  }, [componentName]);

  return monitorRef.current;
};

/**
 * Hook لتحسين التخزين
 */
export const useOptimizedStorage = () => {
  const storageRef = useRef(PerformanceOptimizer.createStorageOptimizer());
  return storageRef.current;
};

/**
 * Hook لتحسين الصور
 */
export const useImageOptimizer = () => {
  const imageOptimizerRef = useRef(PerformanceOptimizer.createImageOptimizer());
  return imageOptimizerRef.current;
};

/**
 * Hook لتحسين الرفع
 */
export const useOptimizedUploader = () => {
  const uploaderRef = useRef(PerformanceOptimizer.createOptimizedUploader());
  return uploaderRef.current;
};

/**
 * تهيئة مراقب الأداء العام
 */
export const setupPerformanceMonitoring = () => {
  // مراقبة أداء الصفحة
  const observer = new PerformanceObserver((list) => {
    list.getEntries().forEach((entry) => {
      if (entry.entryType === 'measure') {
        console.log(`Performance measure: ${entry.name} took ${entry.duration}ms`);
      }
    });
  });

  observer.observe({ entryTypes: ['measure'] });

  // مراقبة است��دام الذاكرة
  if ('memory' in performance) {
    setInterval(() => {
      // @ts-ignore
      const memory = performance.memory;
      const usage = memory.usedJSHeapSize / memory.totalJSHeapSize * 100;
      
      if (usage > 80) {
        console.warn(`High memory usage detected: ${usage.toFixed(2)}%`);
        PerformanceOptimizer.clearCache();
      }
    }, 30000); // كل 30 ثانية
  }

  console.log('✅ Performance monitoring initialized');
};

export default PerformanceOptimizer;
