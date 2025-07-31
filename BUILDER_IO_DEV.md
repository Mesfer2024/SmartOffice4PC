# Builder.io Development Mode Guide

## 🚀 Frontend-Only Development

This application includes a **Development Mode** specifically designed for Builder.io development environments where backend APIs are not available.

## ✨ Features

### 🔧 Automatic Detection
Development mode activates automatically when:
- Running on `builder.io` domains
- Running on `localhost`
- Running on `fly.dev` domains  
- URL contains `?dev=true`
- Browser is offline
- `NODE_ENV=development`

### 🎭 Mock Authentication
- **No backend required** - All API calls are mocked
- **Persistent login state** - Uses localStorage to maintain session
- **Real user data simulation** - Includes actual user roles and permissions

### 📋 Test Credentials

| User | Employee ID | Password | Role |
|------|-------------|----------|------|
| مدير النظام | `1001` | `AdminPass123` | ADMIN |
| فهيد القحطاني | `5000` | `FaheedPass789` | USER |
| مسفر غريب | `5211` | `MesferPass456` | USER |

## 🎨 UI Features

### Development Mode Indicator
- **Orange banner** at top of screen
- **Visual confirmation** of development mode
- **Hidden in production** automatically

### Enhanced Login Form
- **Credential hints** in placeholders
- **Quick-fill button** for admin credentials
- **Test accounts display** with visual helper

### Console Logging
- **Authentication flow** visibility
- **API call mocking** confirmation
- **User session** state tracking

## 🔄 API Behavior

### Development Mode
```javascript
// All API calls are intercepted and mocked
const response = await fetch('/api/auth/login', { ... });
// ↓ Becomes
const response = await mockApiCall(mockUserData, 800ms);
```

### Production Mode
```javascript
// Normal API calls to actual backend
const response = await fetch('/api/auth/login', { ... });
// ↓ Actual HTTP request to server
```

## 🛠️ Development Utilities

### Core Functions
```javascript
import { 
  isDevelopmentMode,
  mockApiCall,
  safeApiCall,
  MOCK_USER_DATA,
  DEV_CREDENTIALS 
} from '@/utils/dev-utils';

// Check if in development mode
if (isDevelopmentMode()) {
  // Use mock data
}

// Safe API call with fallback
const data = await safeApiCall(
  () => fetch('/api/data'),
  mockData,
  true // Enable fallback
);
```

### Mock Data Access
```javascript
// Get mock user data
const adminUser = MOCK_USER_DATA.admin;
const userCredentials = DEV_CREDENTIALS['1001'];
```

## 🚦 Usage in Builder.io

### 1. **Component Development**
- Focus on UI/UX without backend concerns
- Test different user roles and states
- Validate responsive design and interactions

### 2. **Route Testing**
- Navigate through all application routes
- Test protected route behavior
- Verify navigation and layout consistency

### 3. **State Management**
- Test authentication state changes
- Verify context data flow
- Test component re-rendering behavior

## ⚡ Quick Start

1. **Open application** in Builder.io
2. **Look for orange banner** confirming development mode
3. **Use test credentials** from the login form helper
4. **Develop components** without backend dependency

## 🔒 Security Notes

- **Development mode auto-disables** in production
- **Mock data never reaches** production APIs
- **Authentication tokens** are not real in dev mode
- **All safety checks intact** for production builds

## 🎯 Production Readiness

The code includes:
- **Environment detection** for seamless production deployment
- **Graceful fallbacks** when APIs are unavailable
- **Zero development code** in production builds
- **Full backward compatibility** with existing authentication

---

**Happy Builder.io Development! 🎨**
