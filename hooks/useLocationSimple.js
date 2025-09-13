import { useState, useEffect, useRef } from 'react';
import { Platform, Alert } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { PermissionsAndroid } from 'react-native';
import apiService from '../services/ApiService';

// Simplified location hook with better error handling
const useLocationSimple = (userId = null, enableRealTime = true) => {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('Getting your location...');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  
  const watchId = useRef(null);
  const isTracking = useRef(false);

  // Simple permission request
  const requestLocationPermission = async () => {
    try {
      console.log('📍 [Simple] Requesting location permission...');
      
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission',
            message: 'This app needs location access to show nearby stores and delivery options.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'Allow',
          }
        );
        
        const isGranted = granted === PermissionsAndroid.RESULTS.GRANTED;
        console.log('📍 [Simple] Permission result:', granted, 'Granted:', isGranted);
        setPermissionGranted(isGranted);
        return isGranted;
      }
      
      // iOS handles permissions automatically
      setPermissionGranted(true);
      return true;
    } catch (err) {
      console.error('📍 [Simple] Permission error:', err);
      setPermissionGranted(false);
      return false;
    }
  };

  // Simple address lookup
  const getAddressFromCoordinates = async (latitude, longitude) => {
    try {
      console.log('📍 [Simple] Getting address for:', latitude, longitude);
      
      // Use a more reliable geocoding service
      const response = await fetch(
        `https://api.opencagedata.com/geocode/v1/json?q=${latitude}+${longitude}&key=YOUR_API_KEY&language=en&pretty=1`
      );
      
      if (!response.ok) {
        throw new Error('Geocoding service unavailable');
      }
      
      const data = await response.json();
      
      if (data.results && data.results.length > 0) {
        const result = data.results[0];
        const components = result.components;
        
        let address = '';
        if (components.city || components.town) {
          address += components.city || components.town;
        }
        if (components.state) {
          address += address ? `, ${components.state}` : components.state;
        }
        if (components.country) {
          address += address ? `, ${components.country}` : components.country;
        }
        
        return address || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
      }
      
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    } catch (error) {
      console.warn('📍 [Simple] Geocoding failed:', error);
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    }
  };

  // Simple address lookup with fallback
  const getAddressFromCoordinatesFallback = async (latitude, longitude) => {
    try {
      console.log('📍 [Simple] Getting address for:', latitude, longitude);
      
      // Try the first service with better error handling
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
        {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
          timeout: 10000,
        }
      );
      
      console.log('📍 [Simple] Geocoding response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('📍 [Simple] Geocoding data:', data);
        
        if (data && data.localityInfo) {
          // Try to get city and state
          let city = '';
          let state = '';
          let country = '';
          
          if (data.localityInfo.administrative && data.localityInfo.administrative.length > 0) {
            const admin = data.localityInfo.administrative[0];
            state = admin.name || '';
          }
          
          if (data.localityInfo.locality && data.localityInfo.locality.length > 0) {
            const locality = data.localityInfo.locality[0];
            city = locality.name || '';
          }
          
          if (data.localityInfo.country && data.localityInfo.country.length > 0) {
            const countryInfo = data.localityInfo.country[0];
            country = countryInfo.name || '';
          }
          
          // Build address
          let address = '';
          if (city) address += city;
          if (state) address += address ? `, ${state}` : state;
          if (country) address += address ? `, ${country}` : country;
          
          if (address) {
            console.log('📍 [Simple] Address found:', address);
            return address;
          }
        }
      }
      
      // Fallback to coordinates
      const coordAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
      console.log('📍 [Simple] Using coordinates as address:', coordAddress);
      return coordAddress;
      
    } catch (error) {
      console.warn('📍 [Simple] Geocoding error:', error);
      const coordAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
      console.log('📍 [Simple] Using coordinates as fallback:', coordAddress);
      return coordAddress;
    }
  };

  // Send location to server
  const sendLocationToServer = async (locationData) => {
    if (!userId) {
      console.log('📍 [Simple] No userId, skipping server update');
      return;
    }
    
    try {
      console.log('📍 [Simple] Sending location to server...');
      await apiService.updateUserLocation(userId, {
        latitude: locationData.latitude,
        longitude: locationData.longitude,
        accuracy: locationData.accuracy,
        speed: locationData.speed || 0,
        heading: locationData.heading || 0,
        altitude: locationData.altitude || 0,
        timestamp: new Date(locationData.timestamp).toISOString(),
      });
      console.log('📍 [Simple] Location sent to server successfully');
    } catch (error) {
      console.warn('📍 [Simple] Failed to send location to server:', error);
    }
  };

  // Get current location with multiple attempts
  const getCurrentLocation = async () => {
    return new Promise((resolve, reject) => {
      console.log('📍 [Simple] Getting current location...');
      
      const options = {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000,
        forceRequestLocation: true,
        forceLocationManager: true,
        showLocationDialog: true,
      };
      
      Geolocation.getCurrentPosition(
        async (position) => {
          try {
            console.log('📍 [Simple] Location obtained:', position);
            
            const locationData = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: position.coords.accuracy,
              speed: position.coords.speed || 0,
              heading: position.coords.heading || 0,
              timestamp: position.timestamp,
              altitude: position.coords.altitude || 0,
            };
            
            setLocation(locationData);
            
            // Get address
            const addressText = await getAddressFromCoordinatesFallback(
              locationData.latitude, 
              locationData.longitude
            );
            setAddress(addressText);
            
            // Send to server
            await sendLocationToServer(locationData);
            
            resolve(locationData);
          } catch (error) {
            console.error('📍 [Simple] Error processing location:', error);
            reject(error);
          }
        },
        (error) => {
          console.error('📍 [Simple] Location error:', error);
          
          let errorMessage = 'Unable to get your location';
          
          switch (error.code) {
            case 1:
              errorMessage = 'Location permission denied. Please enable location access in device settings.';
              break;
            case 2:
              errorMessage = 'Location unavailable. Please check GPS settings and try again.';
              break;
            case 3:
              errorMessage = 'Location request timed out. Please try again.';
              break;
            default:
              errorMessage = `Location error: ${error.message}`;
          }
          
          setError(errorMessage);
          reject(error);
        },
        options
      );
    });
  };

  // Initialize location
  useEffect(() => {
    const initializeLocation = async () => {
      try {
        console.log('📍 [Simple] Initializing location...');
        setIsLoading(true);
        setError(null);
        
        // Request permission
        const hasPermission = await requestLocationPermission();
        if (!hasPermission) {
          setError('Location permission denied. Please enable location access in device settings.');
          setAddress('Location permission required');
          setIsLoading(false);
          return;
        }
        
        // Try to get location with retry
        let success = false;
        for (let attempt = 1; attempt <= 3; attempt++) {
          try {
            console.log(`📍 [Simple] Location attempt ${attempt}/3`);
            await getCurrentLocation();
            success = true;
            break;
          } catch (error) {
            console.warn(`📍 [Simple] Attempt ${attempt} failed:`, error);
            if (attempt < 3) {
              // Wait before retry
              await new Promise(resolve => setTimeout(resolve, 2000));
            }
          }
        }
        
        if (!success) {
          setError('Unable to get location after multiple attempts. Please check your GPS settings.');
          setAddress('Location unavailable');
        }
        
      } catch (error) {
        console.error('📍 [Simple] Initialization error:', error);
        setError('Failed to initialize location service');
        setAddress('Location service unavailable');
      } finally {
        setIsLoading(false);
      }
    };

    initializeLocation();
  }, [userId]);

  // Manual refresh
  const refreshLocation = async () => {
    try {
      setIsLoading(true);
      setError(null);
      await getCurrentLocation();
    } catch (error) {
      setError('Failed to refresh location');
    } finally {
      setIsLoading(false);
    }
  };

  return {
    location,
    address,
    isLoading,
    error,
    permissionGranted,
    refreshLocation,
    startLocationTracking: () => {}, // Simplified - no real-time tracking
    stopLocationTracking: () => {}, // Simplified - no real-time tracking
  };
};

export default useLocationSimple;
