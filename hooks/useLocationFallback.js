import { useState, useEffect, useRef } from 'react';
import { Platform, Alert } from 'react-native';
import * as Location from 'expo-location';
import apiService from '../services/ApiService';

// Fallback location service using Expo Location
const useLocationFallback = (userId = null, enableRealTime = true) => {
  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('Getting your location...');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [permissionGranted, setPermissionGranted] = useState(false);
  
  const watchId = useRef(null);
  const isTracking = useRef(false);
  const lastKnownLocation = useRef(null);

  // Request location permissions using Expo
  const requestLocationPermission = async () => {
    try {
      console.log('📍 [Expo] Requesting location permission...');
      
      const { status } = await Location.requestForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        console.log('📍 [Expo] Permission denied');
        return false;
      }
      
      console.log('📍 [Expo] Permission granted');
      setPermissionGranted(true);
      return true;
    } catch (err) {
      console.error('📍 [Expo] Permission error:', err);
      return false;
    }
  };

  // Get address from coordinates with better error handling
  const getAddressFromCoordinates = async (latitude, longitude) => {
    try {
      console.log('📍 [Expo] Getting address for:', latitude, longitude);
      
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
        {
          method: 'GET',
          headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
          },
        }
      );
      
      console.log('📍 [Expo] Geocoding response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('📍 [Expo] Geocoding data:', data);
        
        if (data && data.localityInfo) {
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
          
          let address = '';
          if (city) address += city;
          if (state) address += address ? `, ${state}` : state;
          if (country) address += address ? `, ${country}` : country;
          
          if (address) {
            console.log('📍 [Expo] Address found:', address);
            return address;
          }
        }
      }
      
      // Fallback to coordinates
      const coordAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
      console.log('📍 [Expo] Using coordinates as address:', coordAddress);
      return coordAddress;
      
    } catch (error) {
      console.warn('📍 [Expo] Reverse geocoding error:', error);
      const coordAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`;
      console.log('📍 [Expo] Using coordinates as fallback:', coordAddress);
      return coordAddress;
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
      console.warn('📍 [Expo] Error sending location to server:', error);
    }
  };

  // Get current location using Expo
  const getCurrentLocation = async () => {
    try {
      console.log('📍 [Expo] Getting current location...');
      
      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
        timeout: 20000,
        maximumAge: 30000,
      });
      
      const locationData = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
        speed: location.coords.speed || 0,
        heading: location.coords.heading || 0,
        timestamp: location.timestamp,
        altitude: location.coords.altitude || 0,
      };
      
      console.log('📍 [Expo] Location obtained:', locationData);
      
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
      
      return locationData;
    } catch (error) {
      console.error('📍 [Expo] Location error:', error);
      throw error;
    }
  };

  // Start location tracking using Expo
  const startLocationTracking = async () => {
    if (isTracking.current) return;
    
    try {
      const hasPermission = await requestLocationPermission();
      if (!hasPermission) {
        setError('Location permission denied');
        return;
      }
      
      isTracking.current = true;
      
      watchId.current = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 10,
        },
        async (location) => {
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
          lastKnownLocation.current = locationData;
          
          const addressText = await getAddressFromCoordinates(
            locationData.latitude, 
            locationData.longitude
          );
          setAddress(addressText);
          
          await sendLocationToServer(locationData);
        }
      );
      
      console.log('📍 [Expo] Location tracking started');
    } catch (error) {
      console.error('📍 [Expo] Tracking error:', error);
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
  };

  // Initialize location
  useEffect(() => {
    const initializeLocation = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        const hasPermission = await requestLocationPermission();
        if (!hasPermission) {
          setError('Location permission denied');
          setIsLoading(false);
          return;
        }
        
        await getCurrentLocation();
        
        if (enableRealTime) {
          await startLocationTracking();
        }
        
      } catch (error) {
        console.error('📍 [Expo] Initialization error:', error);
        setError('Failed to initialize location');
        setAddress('Location unavailable');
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
    startLocationTracking,
    stopLocationTracking,
  };
};

export default useLocationFallback;
