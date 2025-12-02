import { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AuthState, AuthContextType, User, SignupData } from '../types/auth';
import * as authService from '../services/auth';
// Credentials type import removed because it's not used in this file

// Helper function to get token from both localStorage and sessionStorage
const getStoredToken = (): string | null => {
  return localStorage.getItem('token') || sessionStorage.getItem('token');
};

// Helper function to store token
const setStoredToken = (token: string, rememberMe: boolean = true): void => {
  if (rememberMe) {
    localStorage.setItem('token', token);
    sessionStorage.removeItem('token');
  } else {
    sessionStorage.setItem('token', token);
    localStorage.removeItem('token');
  }
};

// Helper function to remove token
const removeStoredToken = (): void => {
  localStorage.removeItem('token');
  sessionStorage.removeItem('token');
};

// Initial auth state
const initialState: AuthState = {
  user: null,
  token: getStoredToken(),
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

// Auth reducer
type AuthAction =
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGIN_FAIL'; payload: string }
  | { type: 'SIGNUP_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'SIGNUP_FAIL'; payload: string }
  | { type: 'LOGOUT' }
  | { type: 'CLEAR_ERROR' }
  | { type: 'SET_LOADING' };

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
    case 'SIGNUP_SUCCESS':
      // Token is stored in the login/signup functions
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      };
    case 'LOGIN_FAIL':
    case 'SIGNUP_FAIL':
      removeStoredToken();
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
      };
    case 'LOGOUT':
      removeStoredToken();
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      };
    case 'CLEAR_ERROR':
      return {
        ...state,
        error: null,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: true,
      };
    default:
      return state;
  }
};

// Create context
const AuthContext = createContext<AuthContextType | null>(null);

// Provider component
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = getStoredToken();
        if (!token) {
          dispatch({ type: 'LOGOUT' });
          return;
        }

        const user = await authService.getProfile();
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { user, token },
        });
      } catch (error) {
        // Token might be expired or invalid
        dispatch({ type: 'LOGOUT' });
      }
    };

    initAuth();
  }, []);

  // Login user
  const login = async (email: string, password: string, rememberMe: boolean = true) => {
    try {
      dispatch({ type: 'SET_LOADING' });
      const data = await authService.login({ email, password });
      
      // Store token in localStorage or sessionStorage based on rememberMe
      setStoredToken(data.token, rememberMe);
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: data,
      });
      return data;
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Login failed';
      dispatch({
        type: 'LOGIN_FAIL',
        payload: errorMsg,
      });
      throw error;
    }
  };

  // Signup user
  const signup = async (data: SignupData) => {
    try {
      dispatch({ type: 'SET_LOADING' });
      const response = await authService.signup(data);
      
      // Store token in localStorage by default after signup
      setStoredToken(response.token, true);
      
      dispatch({
        type: 'SIGNUP_SUCCESS',
        payload: response,
      });
    } catch (error) {
      dispatch({
        type: 'SIGNUP_FAIL',
        payload: error instanceof Error ? error.message : 'Signup failed',
      });
      throw error;
    }
  };

  // Logout user
  const logout = async () => {
    try {
      // Call logout API to handle server-side cleanup
      await authService.logout();
    } catch (error) {
      console.error('Logout API error:', error);
      // Continue with client-side logout even if API fails
    } finally {
      // Clear client-side state
      dispatch({ type: 'LOGOUT' });
    }
  };

  // Clear error
  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        signup,
        logout,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for using auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
