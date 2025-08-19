import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  TextInput,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import * as Location from 'expo-location';

const { width, height } = Dimensions.get('window');

const OnboardingScreen2 = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [searchLocation, setSearchLocation] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (err) {
      console.warn('Permission request error:', err);
      return false;
    }
  };

  const handleUseCurrentLocation = async () => {
    setIsLoading(true);
    
    try {
      const hasPermission = await requestLocationPermission();
      
      if (!hasPermission) {
        Alert.alert(
          'Permission Denied',
          'Location permission is required to get your current location',
          [{ text: 'OK' }]
        );
        setIsLoading(false);
        return;
      }

      try {
        const location = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
          timeout: 20000,
        });
        
        const { latitude, longitude } = location.coords;
        const locationString = `Lat: ${latitude.toFixed(6)}, Long: ${longitude.toFixed(6)}`;
        setSearchLocation(locationString);
        
        setTimeout(() => {
          setIsLoading(false);
          navigation.navigate('Login');
        }, 1500);
      } catch (error) {
        console.log('Location error:', error);
        setIsLoading(false);
        // Even if location fails, still navigate to Login
        setTimeout(() => {
          navigation.navigate('Login');
        }, 1000);
      }
    } catch (error) {
      console.log('Location permission error:', error);
      setIsLoading(false);
      // Even if there's an error, still navigate to Login
      setTimeout(() => {
        navigation.navigate('Login');
      }, 1000);
    }
  };

  const clearLocation = () => {
    setSearchLocation('');
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleSkipLocation = () => {
    console.log('Skip button pressed');
    navigation.navigate('Login');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Back button with light pink background */}
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Ionicons name="chevron-back" size={24} color="#E74C3C" />
      </TouchableOpacity>

      {/* Main content */}
      <View style={styles.content}>
        {/* Title */}
        <View style={styles.titleContainer}>
          <Text style={styles.title}>
            Where should we{'\n'}deliver your meat?
          </Text>
        </View>

        {/* Search input section - styled exactly like image */}
        <View style={styles.inputSection}>
          {/* Search bar matching image design */}
          <View style={styles.searchInputContainer}>
            <Ionicons name="search" size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search location"
              placeholderTextColor="#9CA3AF"
              value={searchLocation}
              onChangeText={setSearchLocation}
              editable={!isLoading}
            />
            {searchLocation.length > 0 && !isLoading && (
              <TouchableOpacity style={styles.clearButton} onPress={clearLocation}>
                <Ionicons name="close" size={18} color="#9CA3AF" />
              </TouchableOpacity>
            )}
          </View>

          {/* Use Current Location button matching image */}
          <TouchableOpacity 
            style={[
              styles.currentLocationButton,
              isLoading && styles.currentLocationButtonDisabled
            ]}
            onPress={handleUseCurrentLocation}
            disabled={isLoading}
          >
            <View style={styles.locationRow}>
              <View style={styles.locationIconContainer}>
                {isLoading ? (
                  <ActivityIndicator size="small" color="#E74C3C" />
                ) : (
                  <Ionicons name="location" size={20} color="#E74C3C" />
                )}
              </View>
              <Text style={styles.currentLocationText}>
                Use Current Location
              </Text>
            </View>
          </TouchableOpacity>

          {/* Skip Location button */}
          <TouchableOpacity 
            style={styles.skipButton}
            onPress={handleSkipLocation}
          >
            <Text style={styles.skipButtonText}>Skip for now</Text>
          </TouchableOpacity>
        </View>

        {/* Truck illustration section */}
        <View style={styles.illustrationSection}>
          <Image
            source={require('../assets/Location.jpg')}
            style={styles.deliveryTruckImage}
            resizeMode="contain"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 40,
    left: 20,
    zIndex: 1,
    width: 40,
    height: 40,
    backgroundColor: '#FFF5F5',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: Platform.OS === 'ios' ? 110 : 90,
  },
  titleContainer: {
    marginBottom: 40,
  },
  title: {
    fontSize: 32,
    color: '#E74C3C',
    fontWeight: 'bold',
    textAlign: 'left',
    lineHeight: 40,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  inputSection: {
    marginBottom: 30,
  },
  // Search input styled exactly like the image
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
    fontWeight: '400',
    paddingVertical: 0,
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  clearButton: {
    padding: 4,
  },
  // Use Current Location button styled like the image
  currentLocationButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  currentLocationButtonDisabled: {
    opacity: 0.6,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIconContainer: {
    marginRight: 12,
    width: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  currentLocationText: {
    fontSize: 16,
    color: '#374151',
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  // Skip button styles
  skipButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    marginTop: 12,
    alignItems: 'center',
  },
  skipButtonText: {
    fontSize: 16,
    color: '#6B7280',
    fontWeight: '500',
    fontFamily: Platform.OS === 'ios' ? 'System' : 'sans-serif',
  },
  // Illustration section
  illustrationSection: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  deliveryTruckImage: {
    width: 300,
    height: 220,
    maxWidth: '90%',
  },
});

export default OnboardingScreen2;
