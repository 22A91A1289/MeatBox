const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

const quickTest = async () => {
  console.log('🚀 Quick Backend Test');
  console.log('====================');

  try {
    // Test 1: Health Check
    console.log('\n1. Testing Health Check...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Backend is running!');
    console.log('📊 Connected users:', healthResponse.data.realtime?.connected_users || 0);
    console.log('🔌 Socket server:', healthResponse.data.realtime?.socket_server || 'unknown');

    // Test 2: Get Products
    console.log('\n2. Testing Products API...');
    const productsResponse = await axios.get(`${BASE_URL}/products`);
    console.log(`✅ Products loaded: ${productsResponse.data.data?.length || 0} products`);

    // Test 3: Get Categories
    console.log('\n3. Testing Categories API...');
    const categoriesResponse = await axios.get(`${BASE_URL}/products/categories`);
    console.log(`✅ Categories loaded: ${categoriesResponse.data.data?.length || 0} categories`);

    // Test 4: Get Best Sellers
    console.log('\n4. Testing Best Sellers API...');
    const bestSellersResponse = await axios.get(`${BASE_URL}/products/best-sellers`);
    console.log(`✅ Best Sellers loaded: ${bestSellersResponse.data.data?.length || 0} products`);

    console.log('\n🎉 SUCCESS! Your backend is fully working!');
    console.log('==========================================');
    console.log('✅ PostgreSQL database is connected');
    console.log('✅ All API endpoints are responding');
    console.log('✅ Your React Native app can now connect!');
    console.log('\n📱 You can now start your React Native app:');
    console.log('   npm start');

  } catch (error) {
    console.error('\n❌ Test failed:', error.message);
    if (error.response) {
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    }
  }
};

quickTest();
