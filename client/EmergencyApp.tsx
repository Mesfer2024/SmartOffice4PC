import React from 'react';

// Ultra-minimal fallback app
export const EmergencyApp: React.FC = () => {
  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      backgroundColor: '#f0f0f0',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        maxWidth: '500px',
        margin: '0 auto'
      }}>
        <h1 style={{ color: '#4CAF50', marginBottom: '20px' }}>
          ✅ المكتب الذكي - وضع الطوارئ
        </h1>
        <p style={{ color: '#666', marginBottom: '20px' }}>
          النظام يعمل في الوضع الآمن البسيط
        </p>
        <div style={{ 
          backgroundColor: '#4CAF50', 
          color: 'white', 
          padding: '10px', 
          borderRadius: '5px',
          marginBottom: '20px'
        }}>
          🚀 وضع التطوير نشط - لا حاجة لمصادقة
        </div>
        <div style={{ color: '#888', fontSize: '14px' }}>
          <p>• جميع المميزات متاحة</p>
          <p>• لا حاجة لتسجيل دخول</p>
          <p>• النظام جاهز للاستخدام</p>
        </div>
      </div>
    </div>
  );
};
