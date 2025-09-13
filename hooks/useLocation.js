import { useState, useEffect, useRef } from 'react';
import { Alert, Platform } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { PermissionsAndroid } from 'react-native';
import apiService from '../services/ApiService';
import useLocationFallback from './useLocationFallback';

const useLocation = (userId = null, enableRealTime = true) => {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('Getting your location...');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  
  const watchId = useRef(null);
  const isTracking = useRef(false);
  const lastKnownLocation = useRef(null);

  // Use fallback location service if primary fails
  const fallbackLocation = useLocationFallback(userId, enableRealTime && useFallback);

  // Request location permissions with better handling
  const requestLocationPermission = async () => {
    try {
      console.log('📍 Requesting location permission...');
      
      if (Platform.OS === 'android') {
        // Check if permission is already granted
        const hasPermission = await PermissionsAndroid.check(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
        );
        
        if (hasPermission) {
          console.log('📍 Location permission already granted');
          return true;
        }
        
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Location Permission Required',
            message: 'This app needs access to your location to provide accurate delivery services and show nearby stores.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'Allow',
          }
        );
        
        const isGranted = granted === PermissionsAndroid.RESULTS.GRANTED;
        console.log('📍 Permission request result:', granted, 'Granted:', isGranted);
        return isGranted;
      }
      
      // For iOS, permissions are handled automatically
      console.log('📍 iOS platform - permission handled automatically');
      return true;
    } catch (err) {
      console.error('📍 Location permission error:', err);
      return false;
    }
  };

  // Get address from coordinates using reverse geocoding
  const getAddressFromCoordinates = async (latitude, longitude) => {
    try {
      // Using a simple reverse geocoding service
      // In production, you'd use Google Maps Geocoding API or similar
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
      );
      const data = await response.json();
      
      if (data && data.localityInfo && data.localityInfo.administrative) {
        const admin = data.localityInfo.administrative[0];
        const locality = data.localityInfo.locality[0];
        return `${locality.name}, ${admin.name}`;
      }
      
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    } catch (error) {
      console.warn('Reverse geocoding error:', error);
      return `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
    }
  };

  // Send location to server
  const sendLocationToServer = async (locationData) => {
    if (!userId) return;
    
    try {
      await apiService.updateUserLocation(userId, {
        latitude: locationData.latitude,
        longitude: locationData.longitude,
        accuracy: locationData.accuracy,
        speed: locationData.speed,
        heading: locationData.heading,
        altitude: locationData.altitude,
        timestamp: new Date(locationData.timestamp).toISOString(),
      });
    } catch (error) {
      console.warn('Error sending location to server:', error);
    }
  };

  // Check if location has changed significantly
  const hasLocationChanged = (newLocation) => {
    if (!lastKnownLocation.current) return true;
    
    const distance = calculateDistance(
      lastKnownLocation.current.latitude,
      lastKnownLocation.current.longitude,
      newLocation.latitude,
      newLocation.longitude
    );
    
    return distance >= 0.01; // 10 meters
  };

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return distance;
  };

  const deg2rad = (deg) => {
    return deg * (Math.PI/180);
  };

  // Get current location once with better error handling
  const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
      console.log('📍 Attempting to get current location...');
      
      Geolocation.getCurrentPosition(
        async (position) => {
          console.log('📍 Location obtained:', position);
          
          const locationData = {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
            accuracy: position.coords.accuracy,
            speed: position.coords.speed || 0,
            heading: position.coords.heading || 0,
            timestamp: position.timestamp,
            altitude: position.coords.altitude || 0,
          };
          
          console.log('📍 Location data processed:', locationData);
          
          setLocation(locationData);
          lastKnownLocation.current = locationData;
          
          // Get address
          try {
            const addressText = await getAddressFromCoordinates(
              locationData.latitude, 
              locationData.longitude
            );
            setAddress(addressText);
            console.log('📍 Address resolved:', addressText);
          } catch (addressError) {
            console.warn('📍 Address resolution failed:', addressError);
            setAddress(`${locationData.latitude.toFixed(4)}, ${locationData.longitude.toFixed(4)}`);
          }
          
          // Send to server
          try {
            await sendLocationToServer(locationData);
            console.log('📍 Location sent to server successfully');
          } catch (serverError) {
            console.warn('📍 Failed to send location to server:', serverError);
          }
          
          resolve(locationData);
        },
        (error) => {
          console.error('📍 Location error:', error);
          
          let errorMessage = 'Unable to get your location';
          
          switch (error.code) {
            case 1: // PERMISSION_DENIED
              errorMessage = 'Location permission denied. Please enable location access in settings.';
              break;
            case 2: // POSITION_UNAVAILABLE
              errorMessage = 'Location information is unavailable. Please check your GPS settings.';
              break;
            case 3: // TIMEOUT
              errorMessage = 'Location request timed out. Please try again.';
              break;
            default:
              errorMessage = `Location error: ${error.message}`;
          }
          
          setError(errorMessage);
          reject(error);
        },
        {
          enableHighAccuracy: true,
          timeout: 20000, // Increased timeout
          maximumAge: 30000, // Increased maximum age
          forceRequestLocation: true,
          forceLocationManager: true,
          showLocationDialog: true,
        }
      );
    });
  };

  // Start real-time location tracking
  const startLocationTracking = async () => {
    if (isTracking.current) return;
    
    const hasPermission = await requestLocationPermission();
    if (!hasPermission) {
      setError('Location permission denied');
      setPermissionGranted(false);
      return;
    }
    
    setPermissionGranted(true);
    isTracking.current = true;

    watchId.current = Geolocation.watchPosition(
      async (position) => {
        const locationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
          speed: position.coords.speed,
          heading: position.coords.heading,
          timestamp: position.timestamp,
          altitude: position.coords.altitude,
        };

        // Check if location has changed significantly
        if (hasLocationChanged(locationData)) {
          setLocation(locationData);
          lastKnownLocation.current = locationData;
          
          // Get address
          const addressText = await getAddressFromCoordinates(
            locationData.latitude, 
            locationData.longitude
          );
          setAddress(addressText);
          
          // Send to server
          await sendLocationToServer(locationData);
        }
      },
      (error) => {
        console.error('Location tracking error:', error);
        setError('Location tracking failed');
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 10, // Update every 10 meters
        interval: 5000, // Update every 5 seconds
        fastestInterval: 2000, // Fastest update every 2 seconds
        forceRequestLocation: true,
        forceLocationManager: true,
        showLocationDialog: true,
      }
    );
  };

  // Stop location tracking
  const stopLocationTracking = () => {
    if (watchId.current !== null) {
      Geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
    isTracking.current = false;
  };

  // Initialize location with retry mechanism
  useEffect(() => {
    const initializeLocation = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        console.log('📍 Initializing location service...');
        
        // Request permission first
        const hasPermission = await requestLocationPermission();
        if (!hasPermission) {
          setError('Location permission denied. Please enable location access in settings.');
          setIsLoading(false);
          return;
        }
        
        // Try to get current location with retry
        let retryCount = 0;
        const maxRetries = 3;
        
        while (retryCount < maxRetries) {
          try {
            console.log(`📍 Attempting to get location (attempt ${retryCount + 1}/${maxRetries})`);
            await getCurrentLocation();
            break; // Success, exit retry loop
          } catch (error) {
            retryCount++;
            console.warn(`📍 Location attempt ${retryCount} failed:`, error);
            
            if (retryCount >= maxRetries) {
              // All retries failed, try fallback service
              console.log('📍 All primary location attempts failed, trying fallback service');
              setUseFallback(true);
              setError('Switching to alternative location service...');
            } else {
              // Wait before retry
              await new Promise(resolve => setTimeout(resolve, 2000));
            }
          }
        }
        
        // Start real-time tracking if enabled and we have permission
        if (enableRealTime && hasPermission) {
          try {
            await startLocationTracking();
          } catch (trackingError) {
            console.warn('📍 Failed to start real-time tracking:', trackingError);
          }
        }
        
      } catch (error) {
        console.error('📍 Location initialization error:', error);
        setError('Failed to initialize location service');
        setAddress('Location service unavailable');
      } finally {
        setIsLoading(false);
      }
    };

    initializeLocation();

    // Cleanup on unmount
    return () => {
      stopLocationTracking();
    };
  }, [userId, enableRealTime]);

  // Manual refresh location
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

  // Return fallback data if primary service failed
  if (useFallback) {
    return {
      location: fallbackLocation.location || location,
      address: fallbackLocation.address || address,
      isLoading: fallbackLocation.isLoading || isLoading,
      error: fallbackLocation.error || error,
      permissionGranted: fallbackLocation.permissionGranted || permissionGranted,
      refreshLocation: fallbackLocation.refreshLocation || refreshLocation,
      startLocationTracking: fallbackLocation.startLocationTracking || startLocationTracking,
      stopLocationTracking: fallbackLocation.stopLocationTracking || stopLocationTracking,
    };
  }

  return {
    location,
    address,
    isLoading,
    error,
    permissionGranted,
    refreshLocation,
    startLocationTracking,
    stopLocationTracking,
  };
};

export default useLocation;
