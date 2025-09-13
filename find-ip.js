const os = require('os');

function getLocalIPAddress() {
  const interfaces = os.networkInterfaces();
  
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      // Skip over non-IPv4 and internal (i.e. 127.0.0.1) addresses
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  
  return 'localhost';
}

const ipAddress = getLocalIPAddress();

console.log('🌐 Your IP Address:', ipAddress);
console.log('📱 Update your config/api.js file with this IP address');
console.log('🔧 Replace "192.168.1.100" with:', ipAddress);
console.log('\n📋 Steps to fix:');
console.log('1. Copy the IP address above');
console.log('2. Open config/api.js');
console.log('3. Replace "192.168.1.100" with your actual IP');
console.log('4. Save the file');
console.log('5. Restart your React Native app');
