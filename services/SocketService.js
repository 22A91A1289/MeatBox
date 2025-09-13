import { io } from 'socket.io-client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_CONFIG } from '../config/api';

class SocketService {
  constructor() {
    this.socket = null;
    this.isConnected = false;
    this.connectedRooms = new Set();
    this.eventListeners = new Map();
    this.socketURL = API_CONFIG.SOCKET_URL;
    this.userId = null;
  }

  // Connect to socket server
  async connect() {
    try {
      // Get user ID from storage
      this.userId = await AsyncStorage.getItem('user_id');
      
      if (!this.userId) {
        console.log('⚠️ SocketService: No user ID found, skipping connection');
        return false;
      }

      console.log('🔌 SocketService: Connecting to server...');
      
      this.socket = io(this.socketURL, {
        transports: ['websocket'],
        timeout: 20000,
        forceNew: true,
      });

      // Connection event handlers
      this.socket.on('connect', () => {
        console.log('✅ SocketService: Connected to server');
        this.isConnected = true;
        this.registerUser();
      });

      this.socket.on('disconnect', (reason) => {
        console.log('🔌 SocketService: Disconnected from server:', reason);
        this.isConnected = false;
        this.connectedRooms.clear();
      });

      this.socket.on('connect_error', (error) => {
        console.error('❌ SocketService: Connection error:', error);
        this.isConnected = false;
      });

      // Register for real-time updates
      this.registerEventListeners();

      return true;
    } catch (error) {
      console.error('❌ SocketService: Connection failed:', error);
      return false;
    }
  }

  // Register user with socket server
  registerUser() {
    if (this.socket && this.userId) {
      console.log(`👤 SocketService: Registering user ${this.userId}`);
      this.socket.emit('register_user', this.userId);
    }
  }

  // Disconnect from socket server
  disconnect() {
    console.log('🔌 SocketService: Disconnecting from server');
    
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
    
    this.isConnected = false;
    this.connectedRooms.clear();
    this.cleanup();
  }

  // Join order room for real-time updates
  joinOrderRoom(orderId) {
    if (this.socket && this.isConnected) {
      console.log(`🏠 SocketService: Joining room for order ${orderId}`);
      this.socket.emit('join_order_room', orderId);
      this.connectedRooms.add(orderId);
    }
  }

  // Leave order room
  leaveOrderRoom(orderId) {
    if (this.socket && this.isConnected) {
      console.log(`🚪 SocketService: Leaving room for order ${orderId}`);
      this.socket.emit('leave_order_room', orderId);
      this.connectedRooms.delete(orderId);
    }
  }

  // Emit event to server
  emit(event, data) {
    if (this.socket && this.isConnected) {
      console.log(`📤 SocketService: Emitting ${event}`, data);
      this.socket.emit(event, data);
    } else {
      console.warn('⚠️ SocketService: Cannot emit - not connected');
    }
  }

  // Listen for events from server
  on(event, callback) {
    console.log(`👂 SocketService: Listening for ${event}`);
    
    if (this.socket) {
      this.socket.on(event, callback);
      
      // Store listener for cleanup
      if (!this.eventListeners.has(event)) {
        this.eventListeners.set(event, []);
      }
      this.eventListeners.get(event).push(callback);
    }
  }

  // Remove event listener
  off(event, callback) {
    console.log(`🔇 SocketService: Removing listener for ${event}`);
    
    if (this.socket) {
      if (callback) {
        this.socket.off(event, callback);
      } else {
        this.socket.off(event);
      }
      
      // Remove from stored listeners
      if (this.eventListeners.has(event)) {
        if (callback) {
          const listeners = this.eventListeners.get(event);
          const index = listeners.indexOf(callback);
          if (index > -1) {
            listeners.splice(index, 1);
          }
        } else {
          this.eventListeners.delete(event);
        }
      }
    }
  }

  // Register all event listeners
  registerEventListeners() {
    if (!this.socket) return;

    // Order status updates
    this.socket.on('order_status_update', (data) => {
      console.log('📦 SocketService: Order status update received:', data);
      this.notifyListeners('order_status_update', data);
    });

    // Order notifications
    this.socket.on('order_notification', (data) => {
      console.log('🔔 SocketService: Order notification received:', data);
      this.notifyListeners('order_notification', data);
    });

    // General notifications
    this.socket.on('notification', (data) => {
      console.log('🔔 SocketService: Notification received:', data);
      this.notifyListeners('notification', data);
    });

    // Delivery location updates
    this.socket.on('delivery_location_update', (data) => {
      console.log('📍 SocketService: Delivery location update:', data);
      this.notifyListeners('delivery_location_update', data);
    });

    // Connection confirmation
    this.socket.on('connected', (data) => {
      console.log('✅ SocketService: Server confirmed connection:', data);
      this.notifyListeners('connected', data);
    });
  }

  // Notify all listeners for an event
  notifyListeners(event, data) {
    if (this.eventListeners.has(event)) {
      this.eventListeners.get(event).forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`❌ SocketService: Error in listener for ${event}:`, error);
        }
      });
    }
  }

  // Set user ID and reconnect if needed
  async setUserId(userId) {
    this.userId = userId;
    await AsyncStorage.setItem('user_id', userId);
    
    if (this.socket && this.isConnected) {
      this.registerUser();
    }
  }

  // Clean up resources
  cleanup() {
    if (this.locationInterval) {
      clearInterval(this.locationInterval);
      this.locationInterval = null;
    }
    
    this.eventListeners.clear();
  }

  // Check connection status
  isSocketConnected() {
    return this.isConnected && this.socket && this.socket.connected;
  }

  // Get connected rooms
  getConnectedRooms() {
    return Array.from(this.connectedRooms);
  }

  // Get connection info
  getConnectionInfo() {
    return {
      isConnected: this.isConnected,
      socketId: this.socket?.id,
      userId: this.userId,
      connectedRooms: this.getConnectedRooms(),
    };
  }
}

// Create singleton instance
const socketService = new SocketService();

export default socketService;
