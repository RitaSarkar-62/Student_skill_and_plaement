import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, profileAPI, getErrorMessage } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => {
    return localStorage.getItem('portal_token') || null;
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('portal_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return Boolean(localStorage.getItem('portal_token'));
  });

  const [authLoading, setAuthLoading] = useState(true);

  // Sync token and user profile on mount
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('portal_token');
      if (storedToken) {
        try {
          const profileData = await profileAPI.getProfile();
          if (profileData && profileData.profile) {
            setCurrentUser(profileData.profile);
            localStorage.setItem('portal_user', JSON.stringify(profileData.profile));
            setIsAuthenticated(true);
          }
        } catch (error) {
          console.error('Session validation error:', error);
          // If token is invalid or expired, clear session
          if (error.response && error.response.status === 401) {
            logout();
          }
        }
      }
      setAuthLoading(false);
    };

    initAuth();
  }, []);

  /**
   * User Login with backend API
   */
  const login = async (email, password) => {
    try {
      const data = await authAPI.login({
        email: email.trim(),
        password
      });

      if (data.token && data.user) {
        setToken(data.token);
        setCurrentUser(data.user);
        setIsAuthenticated(true);
        localStorage.setItem('portal_token', data.token);
        localStorage.setItem('portal_user', JSON.stringify(data.user));

        return {
          success: true,
          message: data.message || 'Login successful',
          user: data.user
        };
      } else {
        throw new Error(data.message || 'Invalid login response');
      }
    } catch (error) {
      const message = getErrorMessage(error);
      return {
        success: false,
        message
      };
    }
  };

  /**
   * User Registration with backend API
   */
  const register = async (userData) => {
    try {
      const data = await authAPI.register(userData);
      return {
        success: true,
        message: data.message || 'Registration successful. Please sign in.',
        user: data.user
      };
    } catch (error) {
      const message = getErrorMessage(error);
      return {
        success: false,
        message
      };
    }
  };

  /**
   * Safe Logout: Clears JWT and user information
   */
  const logout = () => {
    setToken(null);
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('portal_token');
    localStorage.removeItem('portal_user');
  };

  /**
   * Update current user in context & localStorage
   */
  const updateCurrentUser = (updatedUser) => {
    setCurrentUser(prev => {
      const merged = { ...prev, ...updatedUser };
      localStorage.setItem('portal_user', JSON.stringify(merged));
      return merged;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        currentUser,
        isAuthenticated,
        authLoading,
        login,
        register,
        logout,
        updateCurrentUser
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
