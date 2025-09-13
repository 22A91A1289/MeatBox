import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '../config/api';

// API Configuration
const API_BASE_URL = API_CONFIG.BASE_URL;
const SOCKET_URL = API_CONFIG.SOCKET_URL;

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = null;
    this.isConnected = false;
  }

  // Initialize API service
  async init() {
    try {
      // Load stored token
      this.token = await AsyncStorage.getItem('auth_token');
      console.log('🔌 ApiService: Initialized with token:', this.token ? 'Present' : 'None');
      return true;
    } catch (error) {
      console.error('❌ ApiService: Initialization failed:', error);
      return false;
    }
  }

  // Set authentication token
  setToken(token) {
    this.token = token;
    AsyncStorage.setItem('auth_token', token);
  }

  // Clear authentication token
  clearToken() {
    this.token = null;
    AsyncStorage.removeItem('auth_token');
  }

  // Get headers for API requests
  getHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };
    
    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`;
    }
    
    return headers;
  }

  // Make API request
  async request(endpoint, options = {}) {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const config = {
        method: 'GET',
        headers: this.getHeaders(),
        ...options,
      };

      console.log(`🌐 API Request: ${config.method} ${url}`);
      
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || `HTTP ${response.status}`);
      }

      console.log(`✅ API Response: ${config.method} ${url} - ${response.status}`);
      
      // Handle different response structures
      let responseData = data;
      if (data && typeof data === 'object' && 'data' in data) {
        responseData = data.data;
      }
      
      return { success: true, data: responseData };
    } catch (error) {
      console.error(`❌ API Error: ${endpoint}`, error.message);
      return { success: false, error: error.message };
    }
  }

  // Health Check
  async healthCheck() {
    return await this.request('/health');
  }

  // Authentication APIs
  async register(userData) {
    return await this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async login(credentials) {
    const result = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (result.success && result.data.token) {
      this.setToken(result.data.token);
    }
    
    return result;
  }

  async logout() {
    this.clearToken();
    return { success: true, message: 'Logged out successfully' };
  }

  async sendPasswordResetOTP(email) {
    return await this.request('/auth/send-reset-otp', {
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  }

  async verifyOTPAndResetPassword(otpData) {
    return await this.request('/auth/verify-otp-reset', {
      method: 'POST',
      body: JSON.stringify(otpData),
    });
  }

  async refreshToken() {
    return await this.request('/auth/refresh-token', {
      method: 'POST',
    });
  }

  // Product APIs
  async getProducts(searchQuery = '') {
    const endpoint = searchQuery ? `/products/search?q=${encodeURIComponent(searchQuery)}` : '/products';
    return await this.request(endpoint);
  }

  async getProductById(productId) {
    return await this.request(`/products/${productId}`);
  }

  async getCategories() {
    return await this.request('/products/categories');
  }

  async getBestSellers() {
    return await this.request('/products/best-sellers');
  }

  // Cart APIs
  async addToCart(productId, quantity) {
    return await this.request('/cart/add', {
      method: 'POST',
      body: JSON.stringify({
        product_id: productId,
        quantity: quantity,
      }),
    });
  }

  async getCart() {
    return await this.request('/cart');
  }

  async updateCartItem(cartItemId, quantity) {
    return await this.request(`/cart/items/${cartItemId}`, {
      method: 'PATCH',
      body: JSON.stringify({ quantity }),
    });
  }

  async removeFromCart(cartItemId) {
    return await this.request(`/cart/items/${cartItemId}`, {
      method: 'DELETE',
    });
  }

  async clearCart() {
    return await this.request('/cart/clear', {
      method: 'DELETE',
    });
  }

  // Order APIs
  async createOrder(orderData) {
    return await this.request('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  }

  async getUserOrders() {
    return await this.request('/orders');
  }

  async getOrderById(orderId) {
    return await this.request(`/orders/${orderId}`);
  }

  async trackOrder(orderId) {
    return await this.request(`/orders/${orderId}/track`);
  }

  // User Profile APIs
  async getUserProfile() {
    return await this.request('/users/profile');
  }

  async updateUserProfile(profileData) {
    return await this.request('/users/profile', {
      method: 'PATCH',
      body: JSON.stringify(profileData),
    });
  }

  // Notification APIs
  async getNotifications() {
    return await this.request('/notifications');
  }

  async markNotificationAsRead(notificationId) {
    return await this.request(`/notifications/${notificationId}/read`, {
      method: 'PATCH',
    });
  }

  async markAllNotificationsAsRead() {
    return await this.request('/notifications/read-all', {
      method: 'PATCH',
    });
  }

  async getNotificationPreferences() {
    return await this.request('/notifications/preferences');
  }

  async updateNotificationPreferences(preferences) {
    return await this.request('/notifications/preferences', {
      method: 'PATCH',
      body: JSON.stringify(preferences),
    });
  }

  // Location APIs
  async getOrderTracking(orderId) {
    return await this.request(`/location/orders/${orderId}/tracking`);
  }

  async getNearbyAgents(latitude, longitude, radius = 5) {
    return await this.request(`/location/agents/nearby?lat=${latitude}&lng=${longitude}&radius=${radius}`);
  }

  // Payment APIs
  async createPaymentIntent(orderId, amount) {
    return await this.request('/payments/create-intent', {
      method: 'POST',
      body: JSON.stringify({ orderId, amount }),
    });
  }

  async confirmPayment(orderId, paymentIntentId) {
    return await this.request('/payments/confirm', {
      method: 'POST',
      body: JSON.stringify({ orderId, paymentIntentId }),
    });
  }

  async getPaymentHistory() {
    return await this.request('/payments/history');
  }

  // UPI Payment APIs
  async generateUPIQRCode(orderId) {
    return await this.request('/upi/qr-code', {
      method: 'POST',
      body: JSON.stringify({ orderId }),
    });
  }

  async createStripeUPIPayment(orderId) {
    return await this.request('/upi/stripe/create', {
      method: 'POST',
      body: JSON.stringify({ orderId }),
    });
  }

  async verifyUPIPayment(paymentId) {
    return await this.request(`/upi/verify/${paymentId}`);
  }

  async confirmUPIPayment(orderId, upiTransactionId) {
    return await this.request('/upi/confirm', {
      method: 'POST',
      body: JSON.stringify({ orderId, upiTransactionId }),
    });
  }

  async getUPIPaymentHistory(limit = 20, offset = 0) {
    return await this.request(`/upi/history?limit=${limit}&offset=${offset}`);
  }

  async checkQRStatus(sessionId) {
    return await this.request(`/upi/qr-status/${sessionId}`);
  }

  // Utility methods
  isAuthenticated() {
    return !!this.token;
  }

  getSocketURL() {
    return SOCKET_URL;
  }

  // Error handling
  handleError(error) {
    console.error('API Error:', error);
    
    if (error.message.includes('401') || error.message.includes('Unauthorized')) {
      this.clearToken();
      return 'Session expired. Please login again.';
    }
    
    if (error.message.includes('Network')) {
      return 'Network error. Please check your connection.';
    }
    
    return error.message || 'An unexpected error occurred.';
  }
}

// Create singleton instance
const apiService = new ApiService();

export default apiService;
