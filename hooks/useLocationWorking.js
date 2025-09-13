import { useState, useEffect, useRef } from 'react';
import { Platform, Alert } from 'react-native';
import * as Location from 'expo-location';
import apiService from '../services/ApiService';

// Working location hook that focuses on getting coordinates first
const useLocationWorking = (userId = null, enableRealTime = true) => {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('Getting your location...');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  
  const watchId = useRef(null);
  const isTracking = useRef(false);

  // Request location permissions using Expo
  const requestLocationPermission = async () => {
    try {
      console.log('📍 [Working] Requesting location permission...');
      
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        console.log('📍 [Working] Permission denied');
        setPermissionGranted(false);
        return false;
      }
      
      console.log('📍 [Working] Permission granted');
      setPermissionGranted(true);
      return true;
    } catch (err) {
      console.error('📍 [Working] Permission error:', err);
      setPermissionGranted(false);
      return false;
    }
  };

  // Get address from coordinates using a reliable service
  const getAddressFromCoordinates = async (latitude, longitude) => {
    try {
      console.log('📍 [Working] Getting address for:', latitude, longitude);
      
      // Try OpenStreetMap Nominatim (free and reliable)
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1&accept-language=en`,
        {
          method: 'GET',
          headers: {
            'User-Agent': 'MeatboxApp/1.0',
            'Accept': 'application/json',
          },
        }
      );
      
      if (response.ok) {
        const data = await response.json();
        console.log('📍 [Working] Geocoding response:', data);
        
        if (data && data.display_name) {
          // Extract city and state from the address
          const addressParts = data.display_name.split(', ');
          let locationName = '';
          
          // Try to get city and state
          if (addressParts.length >= 2) {
            const city = addressParts[0];
            const state = addressParts[1];
            locationName = `${city}, ${state}`;
          } else if (addressParts.length >= 1) {
            locationName = addressParts[0];
          } else {
            locationName = data.display_name;
          }
          
          console.log('📍 [Working] Address found:', locationName);
          return locationName;
        }
      }
      
      // Fallback to coordinates
      const coordAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
      console.log('📍 [Working] Using coordinates as fallback:', coordAddress);
      return coordAddress;
      
    } catch (error) {
      console.warn('📍 [Working] Geocoding error:', error);
      const coordAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
      console.log('📍 [Working] Using coordinates as fallback:', coordAddress);
      return coordAddress;
    }
  };

  // Send location to server
  const sendLocationToServer = async (locationData) => {
    if (!userId) {
      console.log('📍 [Working] No userId, skipping server update');
      return;
    }
    
    try {
      console.log('📍 [Working] Sending location to server...');
      await apiService.updateUserLocation(userId, {
        latitude: locationData.latitude,
        longitude: locationData.longitude,
        accuracy: locationData.accuracy,
        speed: locationData.speed || 0,
        heading: locationData.heading || 0,
        altitude: locationData.altitude || 0,
        timestamp: new Date(locationData.timestamp).toISOString(),
      });
      console.log('📍 [Working] Location sent to server successfully');
    } catch (error) {
      console.warn('📍 [Working] Failed to send location to server:', error);
    }
  };

  // Get current location using Expo
  const getCurrentLocation = async () => {
    try {
      console.log('📍 [Working] Getting current location...');
      
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
        timeout: 15000,
        maximumAge: 30000,
      });
      
      console.log('📍 [Working] Location obtained:', location);
      
      const locationData = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
        speed: location.coords.speed || 0,
        heading: location.coords.heading || 0,
        timestamp: location.timestamp,
        altitude: location.coords.altitude || 0,
      };
      
      setLocation(locationData);
      
      // Get address using async geocoding
      const addressText = await getAddressFromCoordinates(
        locationData.latitude, 
        locationData.longitude
      );
      setAddress(addressText);
      
      // Send to server
      await sendLocationToServer(locationData);
      
      return locationData;
    } catch (error) {
      console.error('📍 [Working] Location error:', error);
      throw error;
    }
  };

  // Start location tracking using Expo
  const startLocationTracking = async () => {
    if (isTracking.current) return;
    
    try {
      console.log('📍 [Working] Starting location tracking...');
      
      isTracking.current = true;
      
      watchId.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 10000, // Update every 10 seconds
          distanceInterval: 10, // Update every 10 meters
        },
        async (location) => {
          console.log('📍 [Working] Location update:', location);
          
          const locationData = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            accuracy: location.coords.accuracy,
            speed: location.coords.speed || 0,
            heading: location.coords.heading || 0,
            timestamp: location.timestamp,
            altitude: location.coords.altitude || 0,
          };
          
          setLocation(locationData);
          
          const addressText = await getAddressFromCoordinates(
            locationData.latitude, 
            locationData.longitude
          );
          setAddress(addressText);
          
          await sendLocationToServer(locationData);
        }
      );
      
      console.log('📍 [Working] Location tracking started');
    } catch (error) {
      console.error('📍 [Working] Tracking error:', error);
      setError('Failed to start location tracking');
    }
  };

  // Stop location tracking
  const stopLocationTracking = () => {
    if (watchId.current) {
      watchId.current.remove();
      watchId.current = null;
    }
    isTracking.current = false;
    console.log('📍 [Working] Location tracking stopped');
  };

  // Initialize location
  useEffect(() => {
    const initializeLocation = async () => {
      try {
        console.log('📍 [Working] Initializing location...');
        setIsLoading(true);
        setError(null);
        
        const hasPermission = await requestLocationPermission();
        if (!hasPermission) {
          setError('Location permission denied. Please enable location access in device settings.');
          setAddress('Location permission required');
          setIsLoading(false);
          return;
        }
        
        // Get current location
        await getCurrentLocation();
        
        // Start tracking if enabled
        if (enableRealTime) {
          await startLocationTracking();
        }
        
      } catch (error) {
        console.error('📍 [Working] Initialization error:', error);
        setError('Failed to initialize location service');
        setAddress('Location service unavailable');
      } finally {
        setIsLoading(false);
      }
    };

    initializeLocation();

    return () => {
      stopLocationTracking();
    };
  }, [userId, enableRealTime]);

  // Manual refresh
  const refreshLocation = async () => {
    try {
      console.log('📍 [Working] Refreshing location...');
      setIsLoading(true);
      setError(null);
      await getCurrentLocation();
    } catch (error) {
      console.error('📍 [Working] Refresh error:', error);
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
    startLocationTracking,
    stopLocationTracking,
  };
};

export default useLocationWorking;
