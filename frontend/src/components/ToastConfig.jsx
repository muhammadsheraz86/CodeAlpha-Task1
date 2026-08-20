import { Toaster } from 'react-hot-toast';

export default function ToastConfig() {
  return (
    <Toaster
      position="bottom-right"
      toastOptions={{
        duration: 2500,
        style: {
          background: '#0a0f1a',
          color: '#f9fafb',
          border: '1px solid rgba(6, 182, 212, 0.3)',
          borderRadius: '12px',
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '14px',
          boxShadow: '0 0 20px rgba(6, 182, 212, 0.15)',
        },
        success: {
          iconTheme: {
            primary: '#06b6d4',
            secondary: '#0a0f1a',
          },
        },
        error: {
          iconTheme: {
            primary: '#ef4444',
            secondary: '#0a0f1a',
          },
        },
      }}
    />
  );
}
