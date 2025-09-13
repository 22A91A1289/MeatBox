#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('📱 Meatbox Frontend Production Update Script');
console.log('============================================\n');

// Check if we're in the right directory
if (!fs.existsSync('config/api.js')) {
  console.error('❌ Error: config/api.js not found. Run this script from the frontend directory.');
  process.exit(1);
}

// Read current API config
const apiConfigPath = path.join(__dirname, 'config', 'api.js');
let apiConfig = fs.readFileSync(apiConfigPath, 'utf8');

console.log('📋 Current API Configuration:');
console.log('=============================');

// Extract current URLs
const localhostMatch = apiConfig.match(/return 'http:\/\/localhost:(\d+)\/api';/);
const ipMatch = apiConfig.match(/return `http:\/\$\{YOUR_IP_ADDRESS\}:(\d+)\/api`;/);

if (localhostMatch) {
  console.log(`   Localhost: http://localhost:${localhostMatch[1]}/api`);
}
if (ipMatch) {
  console.log(`   IP Address: http://YOUR_IP:${ipMatch[1]}/api`);
}

console.log('\n🔧 Production Configuration Options:');
console.log('=====================================');
console.log('1. Railway Backend URL (Recommended)');
console.log('2. Custom Backend URL');
console.log('3. Keep Current Configuration');

// For demo purposes, let's show how to update for Railway
console.log('\n🚀 Railway Deployment Update:');
console.log('=============================');

// Show how to update for Railway
const railwayUpdate = `const getApiBaseUrl = () => {
  // For development
  if (__DEV__) {
    // Replace this with your actual IP address
    const YOUR_IP_ADDRESS = '192.168.31.14'; // Your actual IP address
    
    if (Platform.OS === 'web') {
      // For web development, localhost works
      return 'http://localhost:5000/api';
    } else {
      // For mobile devices, use your computer's IP address
      return \`http://\${YOUR_IP_ADDRESS}:5000/api\`;
    }
  }
  
  // For production - Railway URL
  return 'https://your-app-name.railway.app/api';
};`;

console.log('Update your config/api.js with:');
console.log(railwayUpdate);

console.log('\n📱 Frontend Demo Options:');
console.log('=========================');
console.log('1. Expo Go App (Easiest for Demo)');
console.log('   - Run: expo start');
console.log('   - Scan QR code with Expo Go app');
console.log('   - Perfect for live demos');

console.log('\n2. Web Version (For Web Demo)');
console.log('   - Run: expo start --web');
console.log('   - Open in browser');
console.log('   - Good for screen sharing');

console.log('\n3. Production Build (For App Store)');
console.log('   - Run: expo build:android');
console.log('   - Run: expo build:ios');
console.log('   - Distribute APK/IPA files');

console.log('\n🎯 Quick Demo Setup:');
console.log('====================');
console.log('1. Deploy backend to Railway');
console.log('2. Update frontend config with Railway URL');
console.log('3. Run: expo start');
console.log('4. Share QR code for live demo');

console.log('\n📋 Demo Checklist:');
console.log('==================');
console.log('□ Backend deployed and accessible');
console.log('□ Frontend updated with production URL');
console.log('□ Test user registration');
console.log('□ Test OTP email');
console.log('□ Test product browsing');
console.log('□ Test cart functionality');
console.log('□ Test order placement');
console.log('□ Test real-time updates');

console.log('\n🚀 Ready to demo your Meatbox project!');
