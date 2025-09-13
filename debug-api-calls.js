const axios = require('axios');

const debugApiCalls = async () => {
  console.log('🔍 Debugging API Calls from Frontend Perspective');
  console.log('==============================================');

  const API_URL = 'http://192.168.31.15:3000/api';

  try {
    // Test 1: Direct API call (like ApiService does)
    console.log('\n1. Testing Direct API Call...');
    const response = await axios.get(`${API_URL}/products/categories`);
    console.log('✅ Direct API Response:', {
      status: response.status,
      success: response.data.success,
      dataType: Array.isArray(response.data.data) ? 'Array' : typeof response.data.data,
      dataLength: response.data.data?.length || 'N/A',
      firstItem: response.data.data?.[0] || 'N/A'
    });

    // Test 2: Simulate ApiService request method
    console.log('\n2. Testing ApiService-like Request...');
    const apiServiceRequest = async (endpoint) => {
      try {
        const response = await axios.get(`${API_URL}${endpoint}`);
        return {
          success: response.status >= 200 && response.status < 300,
          data: response.data.data || response.data,
          status: response.status,
          message: response.data.message || 'Success'
        };
      } catch (error) {
        return {
          success: false,
          error: error.message,
          status: error.response?.status || 'Network Error',
          data: null
        };
      }
    };

    const categoriesResult = await apiServiceRequest('/products/categories');
    console.log('✅ ApiService-like Response:', {
      success: categoriesResult.success,
      dataType: Array.isArray(categoriesResult.data) ? 'Array' : typeof categoriesResult.data,
      dataLength: categoriesResult.data?.length || 'N/A',
      error: categoriesResult.error || 'None'
    });

    // Test 3: Test all endpoints
    console.log('\n3. Testing All Endpoints...');
    const endpoints = [
      '/products/categories',
      '/products/best-sellers',
      '/products'
    ];

    for (const endpoint of endpoints) {
      try {
        const result = await apiServiceRequest(endpoint);
        console.log(`✅ ${endpoint}:`, {
          success: result.success,
          dataType: Array.isArray(result.data) ? 'Array' : typeof result.data,
          dataLength: result.data?.length || 'N/A'
        });
      } catch (error) {
        console.log(`❌ ${endpoint}:`, error.message);
      }
    }

    console.log('\n🎯 Debugging Complete!');
    console.log('=====================');
    console.log('If you see "Array" dataType and dataLength > 0, the API is working correctly.');
    console.log('If you see errors or "N/A" dataLength, there might be a network or server issue.');

  } catch (error) {
    console.error('\n❌ Debug failed:', error.message);
  }
};

debugApiCalls();
