import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiService from '../services/ApiService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  // Initialize authentication state on app start
  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      setIsLoading(true);
      
      // Initialize API service
      await apiService.init();
      
      // Check if we have a stored token
      const storedToken = await AsyncStorage.getItem('auth_token');
      
      if (storedToken) {
        // Verify token is still valid by making a test API call
        const response = await apiService.getUserProfile();
        
        if (response.success) {
          setToken(storedToken);
          setIsAuthenticated(true);
          setUser(response.data);
          console.log('✅ Auth: User session restored');
        } else {
          // Token is invalid, clear it
          await clearAuthData();
          console.log('❌ Auth: Invalid token, cleared session');
        }
      } else {
        console.log('ℹ️ Auth: No stored token found');
      }
    } catch (error) {
      console.error('❌ Auth: Initialization error:', error);
      await clearAuthData();
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (emailOrPhone, password) => {
    try {
      setIsLoading(true);
      
      const response = await apiService.login(emailOrPhone, password);
      
      if (response.success) {
        const { token: newToken, user: userData } = response.data;
        
        // Store token and user data
        await AsyncStorage.setItem('auth_token', newToken);
        await AsyncStorage.setItem('user_data', JSON.stringify(userData));
        
        // Update state
        setToken(newToken);
        setIsAuthenticated(true);
        setUser(userData);
        
        // Update API service
        apiService.setToken(newToken);
        
        console.log('✅ Auth: Login successful');
        return { success: true, data: response.data };
      } else {
        console.log('❌ Auth: Login failed:', response.error);
        return { success: false, error: response.error };
      }
    } catch (error) {
      console.error('❌ Auth: Login error:', error);
      return { success: false, error: error.message };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    try {
      setIsLoading(true);
      
      // Call API logout (if needed)
      await apiService.logout();
      
      // Clear all stored data
      await clearAuthData();
      
      console.log('✅ Auth: Logout successful');
      return { success: true };
    } catch (error) {
      console.error('❌ Auth: Logout error:', error);
      // Even if API call fails, clear local data
      await clearAuthData();
      return { success: true };
    } finally {
      setIsLoading(false);
    }
  };

  const clearAuthData = async () => {
    try {
      // Clear AsyncStorage
      await AsyncStorage.multiRemove(['auth_token', 'user_data']);
      
      // Clear state
      setToken(null);
      setIsAuthenticated(false);
      setUser(null);
      
      // Clear API service token
      apiService.clearToken();
      
      console.log('✅ Auth: All data cleared');
    } catch (error) {
      console.error('❌ Auth: Error clearing data:', error);
    }
  };

  const updateUser = (userData) => {
    setUser(userData);
    AsyncStorage.setItem('user_data', JSON.stringify(userData));
  };

  const checkAuthStatus = () => {
    return isAuthenticated && token !== null;
  };

  const value = {
    isAuthenticated,
    isLoading,
    user,
    token,
    login,
    logout,
    updateUser,
    checkAuthStatus,
    clearAuthData,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
