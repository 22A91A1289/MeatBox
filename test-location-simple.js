// Simple test to check if location services work
import { Platform, PermissionsAndroid } from 'react-native';
import Geolocation from 'react-native-geolocation-service';

const testLocation = async () => {
  console.log('🧪 Testing location services...');
  console.log('Platform:', Platform.OS);
  
  try {
    // Test permission on Android
    if (Platform.OS === 'android') {
      const hasPermission = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      console.log('📍 Has permission:', hasPermission);
      
      if (!hasPermission) {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission Test',
            message: 'Testing location access',
            buttonPositive: 'Allow',
          }
        );
        console.log('📍 Permission request result:', granted);
      }
    }
    
    // Test getting location
    console.log('📍 Attempting to get location...');
    
    Geolocation.getCurrentPosition(
      (position) => {
        console.log('✅ Location success:', position);
        console.log('Latitude:', position.coords.latitude);
        console.log('Longitude:', position.coords.longitude);
        console.log('Accuracy:', position.coords.accuracy);
      },
      (error) => {
        console.error('❌ Location error:', error);
        console.error('Error code:', error.code);
        console.error('Error message:', error.message);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      }
    );
    
  } catch (error) {
    console.error('❌ Test error:', error);
  }
};

// Run the test
testLocation();

export default testLocation;
