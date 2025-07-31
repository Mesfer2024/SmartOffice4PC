/**
 * Development utilities for Builder.io frontend development
 * These utilities help mock backend functionality during UI development
 */

export const isDevelopmentMode = (): boolean => {
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;

    // Force development mode for these domains
    const developmentDomains = [
      'builder.io',
      'localhost',
      'fly.dev',
      'vercel.app',
      'netlify.app'
    ];

    const isDev = (
      developmentDomains.some(domain => hostname.includes(domain)) ||
      window.location.search.includes('dev=true') ||
      process.env.NODE_ENV === 'development'
    );

    console.log('🔍 Development mode check:', {
      hostname,
      isDev,
      includes_fly: hostname.includes('fly.dev'),
      includes_builder: hostname.includes('builder.io')
    });

    return isDev;
  }

  console.log('🔍 Server-side development mode check');
  return process.env.NODE_ENV === 'development';
};

export const mockApiCall = async <T>(
  mockData: T,
  delay: number = 500
): Promise<T> => {
  await new Promise(resolve => setTimeout(resolve, delay));
  return mockData;
};

export const safeApiCall = async <T>(
  apiCall: () => Promise<T>,
  fallbackData: T,
  enableFallback: boolean = isDevelopmentMode()
): Promise<T> => {
  if (enableFallback) {
    try {
      return await apiCall();
    } catch (error) {
      console.warn('API call failed, using fallback data:', error);
      return mockApiCall(fallbackData);
    }
  }
  return apiCall();
};

// Mock data for development
export const MOCK_USER_DATA = {
  admin: { id: 1, name: 'مدير النظام', employeeId: '1001', role: 'ADMIN' },
  user1: { id: 2, name: 'فهيد القحطاني', employeeId: '5000', role: 'USER' },
  user2: { id: 3, name: 'مسفر غريب', employeeId: '5211', role: 'USER' }
};

export const DEV_CREDENTIALS = {
  '1001': 'AdminPass123',
  '5000': 'FaheedPass789',
  '5211': 'MesferPass456'
};

/**
 * Log development mode information
 */
export const logDevMode = (): void => {
  if (isDevelopmentMode()) {
    console.log('🚀 Builder.io Development Mode Active');
    console.log('📝 Available test credentials:');
    Object.entries(DEV_CREDENTIALS).forEach(([id, pass]) => {
      const user = Object.values(MOCK_USER_DATA).find(u => u.employeeId === id);
      console.log(`   ${user?.name}: ${id} / ${pass}`);
    });
    console.log('🔧 API calls will be mocked for seamless UI development');
  }
};
