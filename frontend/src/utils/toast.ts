import toast from 'react-hot-toast';

// Beautiful toast configurations
const toastConfig = {
  duration: 4000,
  position: 'top-right' as const,
  style: {
    borderRadius: '12px',
    background: '#fff',
    color: '#333',
    padding: '16px 20px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.15)',
    maxWidth: '500px',
  },
};

// Success toast with custom styling
export const showSuccessToast = (message: string) => {
  return toast.success(message, {
    ...toastConfig,
    icon: '✅',
    style: {
      ...toastConfig.style,
      border: '2px solid #10B981',
    },
  });
};

// Error toast with custom styling
export const showErrorToast = (message: string) => {
  return toast.error(message, {
    ...toastConfig,
    icon: '❌',
    style: {
      ...toastConfig.style,
      border: '2px solid #EF4444',
    },
  });
};

// Info toast with custom styling
export const showInfoToast = (message: string) => {
  return toast(message, {
    ...toastConfig,
    icon: 'ℹ️',
    style: {
      ...toastConfig.style,
      border: '2px solid #3B82F6',
    },
  });
};

// Warning toast with custom styling
export const showWarningToast = (message: string) => {
  return toast(message, {
    ...toastConfig,
    icon: '⚠️',
    style: {
      ...toastConfig.style,
      border: '2px solid #F59E0B',
    },
  });
};

// Loading toast
export const showLoadingToast = (message: string) => {
  return toast.loading(message, {
    ...toastConfig,
  });
};

// Custom toast with emoji
export const showCustomToast = (message: string, emoji: string) => {
  return toast(message, {
    ...toastConfig,
    icon: emoji,
  });
};

// Login success toast
export const showLoginSuccessToast = (userName: string) => {
  return toast.success(`Welcome back, ${userName}! 👋`, {
    ...toastConfig,
    duration: 5000,
    icon: '🎉',
    style: {
      ...toastConfig.style,
      border: '2px solid #10B981',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#fff',
    },
  });
};

// Logout toast
export const showLogoutToast = () => {
  return toast.success('Logged out successfully! See you soon! 👋', {
    ...toastConfig,
    duration: 3000,
    icon: '✨',
    style: {
      ...toastConfig.style,
      border: '2px solid #8B5CF6',
    },
  });
};

// Signup success toast
export const showSignupSuccessToast = (userName: string) => {
  return toast.success(`🎉 Welcome to InternHub, ${userName}!`, {
    ...toastConfig,
    duration: 5000,
    icon: '🚀',
    style: {
      ...toastConfig.style,
      border: '2px solid #10B981',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: '#fff',
    },
  });
};

// Session expired toast
export const showSessionExpiredToast = () => {
  return toast.error('Your session has expired. Please login again.', {
    ...toastConfig,
    duration: 5000,
    icon: '⏰',
    style: {
      ...toastConfig.style,
      border: '2px solid #EF4444',
    },
  });
};

export default {
  success: showSuccessToast,
  error: showErrorToast,
  info: showInfoToast,
  warning: showWarningToast,
  loading: showLoadingToast,
  custom: showCustomToast,
  loginSuccess: showLoginSuccessToast,
  logout: showLogoutToast,
  signupSuccess: showSignupSuccessToast,
  sessionExpired: showSessionExpiredToast,
};
