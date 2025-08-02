/**
 * Test Setup and Environment Configuration
 * 
 * Purpose: Configure testing environment for system integrity tests
 */

import { vi, beforeAll, afterAll, beforeEach, afterEach } from 'vitest';

// Mock browser APIs
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock localStorage
Object.defineProperty(window, 'localStorage', {
  value: {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
  },
  writable: true,
});

// Mock sessionStorage
Object.defineProperty(window, 'sessionStorage', {
  value: {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
  },
  writable: true,
});

// Mock fetch for API calls
global.fetch = vi.fn();

// Mock WebSocket
global.WebSocket = vi.fn().mockImplementation(() => ({
  close: vi.fn(),
  send: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  readyState: 1, // OPEN
}));

// Mock File and Blob APIs
global.File = class MockFile {
  constructor(public content: any[], public name: string, public options?: any) {}
  get size() { return this.content.join('').length; }
  get type() { return this.options?.type || 'text/plain'; }
};

global.Blob = class MockBlob {
  constructor(public content: any[], public options?: any) {}
  get size() { return this.content.join('').length; }
  get type() { return this.options?.type || 'text/plain'; }
};

// Mock FormData
global.FormData = class MockFormData {
  private data = new Map();
  append(key: string, value: any) { this.data.set(key, value); }
  get(key: string) { return this.data.get(key); }
  has(key: string) { return this.data.has(key); }
  delete(key: string) { this.data.delete(key); }
  getHeaders() { return { 'content-type': 'multipart/form-data' }; }
};

// Mock performance API
Object.defineProperty(window, 'performance', {
  value: {
    now: vi.fn(() => Date.now()),
    mark: vi.fn(),
    measure: vi.fn(),
    getEntriesByType: vi.fn(() => []),
    timing: {},
    memory: {
      usedJSHeapSize: 1024 * 1024 * 10, // 10MB
      totalJSHeapSize: 1024 * 1024 * 50, // 50MB
      jsHeapSizeLimit: 1024 * 1024 * 100, // 100MB
    },
  },
  writable: true,
});

// Setup global test environment
beforeAll(() => {
  console.log('🧪 Setting up test environment...');
  
  // Reset all mocks
  vi.clearAllMocks();
  
  // Set environment variables
  process.env.NODE_ENV = 'test';
  process.env.REACT_APP_API_BASE_URL = 'http://localhost:3000';
});

afterAll(() => {
  console.log('🏁 Cleaning up test environment...');
  vi.restoreAllMocks();
});

beforeEach(() => {
  // Reset mocks before each test
  vi.clearAllMocks();
  
  // Reset fetch mock
  (global.fetch as any).mockResolvedValue({
    ok: true,
    status: 200,
    json: async () => ({ success: true }),
    text: async () => 'success',
  });
});

afterEach(() => {
  // Clean up after each test
  vi.clearAllTimers();
});

// Export test utilities
export const createMockFile = (content = 'test content', name = 'test.txt', type = 'text/plain') => {
  return new File([content], name, { type });
};

export const createMockAudioFile = (content = 'audio data', name = 'test.wav') => {
  return new File([content], name, { type: 'audio/wav' });
};

export const mockAPIResponse = (data: any, success = true) => {
  (global.fetch as any).mockResolvedValueOnce({
    ok: success,
    status: success ? 200 : 400,
    json: async () => success ? { success: true, data } : { success: false, error: 'Test error' },
  });
};

export const mockAPIError = (error = 'Test error') => {
  (global.fetch as any).mockRejectedValueOnce(new Error(error));
};
