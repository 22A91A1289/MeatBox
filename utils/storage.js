import * as SecureStore from 'expo-secure-store';

/**
 * Storage utility that uses Expo SecureStore for secure storage
 * Falls back to in-memory storage if SecureStore is not available
 */
class Storage {
  constructor() {
    this.memoryStorage = new Map();
  }

  /**
   * Store a value securely
   * @param {string} key - Storage key
   * @param {string} value - Value to store
   */
  async setItem(key, value) {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.warn('SecureStore failed, using memory storage:', error);
      this.memoryStorage.set(key, value);
    }
  }

  /**
   * Retrieve a value
   * @param {string} key - Storage key
   * @returns {string|null} - Stored value or null
   */
  async getItem(key) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      console.warn('SecureStore failed, using memory storage:', error);
      return this.memoryStorage.get(key) || null;
    }
  }

  /**
   * Remove a value
   * @param {string} key - Storage key
   */
  async removeItem(key) {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.warn('SecureStore failed, using memory storage:', error);
      this.memoryStorage.delete(key);
    }
  }

  /**
   * Clear all stored values
   */
  async clear() {
    try {
      // Note: SecureStore doesn't have a clear method, so we'll just clear memory
      this.memoryStorage.clear();
    } catch (error) {
      console.warn('Error clearing storage:', error);
    }
  }
}

// Export a singleton instance
export default new Storage();
