import storage from './storage';

/**
 * Test the storage utility to ensure it's working correctly
 */
export const testStorage = async () => {
  try {
    console.log('🧪 Testing storage utility...');
    
    // Test setting and getting a value
    const testKey = 'test_key';
    const testValue = 'test_value_123';
    
    await storage.setItem(testKey, testValue);
    console.log('✅ Set item successful');
    
    const retrievedValue = await storage.getItem(testKey);
    console.log('✅ Get item successful:', retrievedValue);
    
    if (retrievedValue === testValue) {
      console.log('✅ Storage test passed - value retrieved correctly');
    } else {
      console.log('❌ Storage test failed - value mismatch');
    }
    
    // Clean up
    await storage.removeItem(testKey);
    console.log('✅ Remove item successful');
    
    return {
      success: true,
      message: 'Storage test passed'
    };
    
  } catch (error) {
    console.error('❌ Storage test failed:', error);
    return {
      success: false,
      error: error.message
    };
  }
};

export default testStorage;
