// API Configuration for different environments
import { Platform } from 'react-native';

// Get your computer's IP address
// You can find this by running 'ipconfig' in command prompt
// Look for "IPv4 Address" under your network adapter

const getApiBaseUrl = () => {
  // For development
  if (__DEV__) {
    // Replace this with your actual IP address
    // Find it by running 'ipconfig' in command prompt
    const YOUR_IP_ADDRESS = '192.168.31.14'; // Your actual IP address
    
    if (Platform.OS === 'web') {
      // For web development, localhost works
      return 'http://localhost:5000/api';
    } else {
      // For mobile devices, use your computer's IP address
      return `http://${YOUR_IP_ADDRESS}:5000/api`;
    }
  }
  
  // For production
  return 'https://your-production-api.com/api';
};

const getSocketUrl = () => {
  if (__DEV__) {
    const YOUR_IP_ADDRESS = '192.168.31.14'; // Your actual IP address
    
    if (Platform.OS === 'web') {
      return 'http://localhost:5000';
    } else {
      return `http://${YOUR_IP_ADDRESS}:5000`;
    }
  }
  
  return 'https://your-production-api.com';
};

export const API_CONFIG = {
  BASE_URL: getApiBaseUrl(),
  SOCKET_URL: getSocketUrl(),
};

export default API_CONFIG;
