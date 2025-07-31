// أدوات تحسين الأداء للمكتب الذكي

import { lazy, ComponentType } from 'react';

// تحميل كسول محسن للمكونات
export const lazyLoad = <T extends ComponentType<any>>(
  importFunc: () => Promise<{ default: T }>
) => {
  return lazy(importFunc);
};

// تحسين الصور
export const optimizeImage = (src: string, width?: number, height?: number, quality: number = 80) => {
  if (!src) return '';
  
  const params = new URLSearchParams();
  if (width) params.append('w', width.toString());
  if (height) params.append('h', height.toString());
  params.append('q', quality.toString());
  params.append('f', 'webp');
  
  return `${src}?${params.toString()}`;
};

// تخزين مؤقت محسن
class CacheManager {
  private cache = new Map<string, any>();
  private expiry = new Map<string, number>();
  
  set(key: string, value: any, ttl: number = 5 * 60 * 1000) {
    this.cache.set(key, value);
    this.expiry.set(key, Date.now() + ttl);
  }
  
  get(key: string) {
    const expiryTime = this.expiry.get(key);
    if (expiryTime && Date.now() > expiryTime) {
      this.cache.delete(key);
      this.expiry.delete(key);
      return null;
    }
    return this.cache.get(key);
  }
  
  clear() {
    this.cache.clear();
    this.expiry.clear();
  }
  
  delete(key: string) {
    this.cache.delete(key);
    this.expiry.delete(key);
  }
}

export const cacheManager = new CacheManager();

// تأخير تنفيذ الوظائف (Debounce)
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// ضغط الوظائف (Throttle)
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  delay: number
): ((...args: Parameters<T>) => void) => {
  let lastCall = 0;
  
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
};

// مراقب الأداء
export class PerformanceMonitor {
  private metrics: { [key: string]: number } = {};
  
  startTimer(name: string) {
    this.metrics[`${name}_start`] = performance.now();
  }
  
  endTimer(name: string) {
    const start = this.metrics[`${name}_start`];
    if (start) {
      const duration = performance.now() - start;
      this.metrics[name] = duration;
      console.log(`⚡ ${name}: ${duration.toFixed(2)}ms`);
      return duration;
    }
  }
  
  getMetrics() {
    return { ...this.metrics };
  }
  
  clearMetrics() {
    this.metrics = {};
  }
}

export const performanceMonitor = new PerformanceMonitor();

// تحسين حقول الإدخال
export const optimizeInput = (callback: Function, delay: number = 300) => {
  return debounce((value: string) => {
    const cacheKey = `input_${value}`;
    const cached = cacheManager.get(cacheKey);
    
    if (cached) {
      callback(cached);
      return;
    }
    
    const result = callback(value);
    if (result && typeof result.then === 'function') {
      result.then((data: any) => cacheManager.set(cacheKey, data));
    } else {
      cacheManager.set(cacheKey, result);
    }
  }, delay);
};

// تحميل البيانات بشكل متدرج
export class DataLoader {
  private batchSize: number;
  private loadedItems: any[] = [];
  private isLoading: boolean = false;
  
  constructor(batchSize: number = 20) {
    this.batchSize = batchSize;
  }
  
  async loadBatch(loadFunction: (offset: number, limit: number) => Promise<any[]>) {
    if (this.isLoading) return;
    
    this.isLoading = true;
    performanceMonitor.startTimer('data_load');
    
    try {
      const newItems = await loadFunction(this.loadedItems.length, this.batchSize);
      this.loadedItems.push(...newItems);
      performanceMonitor.endTimer('data_load');
      return newItems;
    } catch (error) {
      console.error('فشل تحميل البيانات:', error);
      throw error;
    } finally {
      this.isLoading = false;
    }
  }
  
  getLoadedItems() {
    return [...this.loadedItems];
  }
  
  reset() {
    this.loadedItems = [];
    this.isLoading = false;
  }
}

// تحسين الذاكرة
export const memoryOptimizer = {
  cleanup: () => {
    if ((window as any).gc) {
      (window as any).gc();
    }
    cacheManager.clear();
  },
  
  getMemoryInfo: () => {
    if ('memory' in performance) {
      return (performance as any).memory;
    }
    return null;
  },
  
  checkMemoryUsage: () => {
    const memory = memoryOptimizer.getMemoryInfo();
    if (memory && memory.usedJSHeapSize > memory.jsHeapSizeLimit * 0.9) {
      console.warn('⚠️ تحذير: استخدام الذاكرة مرتفع');
      memoryOptimizer.cleanup();
    }
  }
};

// تحسين إستعلامات API
export class APIOptimizer {
  private pendingRequests = new Map<string, Promise<any>>();
  
  async request(url: string, options?: RequestInit) {
    const key = `${url}_${JSON.stringify(options)}`;
    
    if (this.pendingRequests.has(key)) {
      return this.pendingRequests.get(key);
    }
    
    const cached = cacheManager.get(key);
    if (cached) {
      return cached;
    }
    
    const promise = fetch(url, options)
      .then(response => response.json())
      .then(data => {
        cacheManager.set(key, data);
        return data;
      })
      .finally(() => {
        this.pendingRequests.delete(key);
      });
    
    this.pendingRequests.set(key, promise);
    return promise;
  }
  
  clearCache() {
    cacheManager.clear();
    this.pendingRequests.clear();
  }
}

export const apiOptimizer = new APIOptimizer();

// تحسين التمرير
export const smoothScrollTo = (element: HTMLElement | string, offset: number = 0) => {
  const target = typeof element === 'string' ? document.querySelector(element) : element;
  if (target) {
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({
      top,
      behavior: 'smooth'
    });
  }
};

// إعدادات الأداء العامة
export const performanceConfig = {
  enableServiceWorker: true,
  cacheSize: 50,
  cacheExpiry: 30,
  enableCompression: true,
  enablePreloading: true,
  infiniteScrollBatchSize: 20,
  searchDebounceDelay: 300,
  memoryCleanupInterval: 15
};
