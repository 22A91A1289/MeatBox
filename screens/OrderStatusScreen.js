import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Animated,
  Modal,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
// import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
// import Geolocation from 'react-native-geolocation-service';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import SocketService from '../services/SocketService';
import apiService from '../services/ApiService';

const { width, height } = Dimensions.get('window');

const OrderStatusScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [currentStatus, setCurrentStatus] = useState('pending');
  const [showMap, setShowMap] = useState(false);
  const [mapAvailable, setMapAvailable] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Location states
  const [driverLocation, setDriverLocation] = useState(null);
  const [customerLocation, setCustomerLocation] = useState(null);
  const [trackingData, setTrackingData] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);

  // Animation values
  const progressAnim = React.useRef(new Animated.Value(0.6)).current;
  const fadeInAnim = React.useRef(new Animated.Value(0)).current;
  const slideInAnim = React.useRef(new Animated.Value(30)).current;

  // Get order details from route params
  const orderId = route?.params?.orderId || route?.params?.order?.id || 1;
  const orderDate = route?.params?.orderDate || 'May 26, 2025';

  // Check if map is available
  useEffect(() => {
    // Check if MapView is available
    try {
      // MapView is commented out, so set to false
      setMapAvailable(false);
    } catch (error) {
      console.warn('OrderStatusScreen: MapView not available:', error);
      setMapAvailable(false);
    }
  }, []);

  // Load order data from API or local storage
  useEffect(() => {
    const loadOrderData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        console.log('OrderStatusScreen: Loading order data for ID:', orderId);
        
        let orderData = null;
        
        // First, try to load from local storage
        try {
          const AsyncStorage = require('@react-native-async-storage/async-storage').default;
          const localOrdersData = await AsyncStorage.getItem('localOrders');
          if (localOrdersData) {
            const localOrders = JSON.parse(localOrdersData);
            const localOrder = localOrders.find(order => 
              order.id === orderId || order.order_number === orderId
            );
            
            if (localOrder) {
              orderData = localOrder;
              console.log('OrderStatusScreen: Order found in local storage:', localOrder);
            }
          }
        } catch (localError) {
          console.warn('OrderStatusScreen: Local storage error:', localError);
        }
        
        // If not found in local storage, try API
        if (!orderData) {
          try {
            await apiService.init();
            const response = await apiService.getOrderById(orderId);
            
            if (response.success && response.data) {
              orderData = response.data;
              console.log('OrderStatusScreen: Order loaded from API:', response.data);
            }
          } catch (apiError) {
            console.warn('OrderStatusScreen: API error:', apiError);
          }
        }
        
        // If still no order data, use route params as fallback
        if (!orderData && route?.params?.order) {
          orderData = route.params.order;
          console.log('OrderStatusScreen: Using order from route params:', orderData);
        }
        
        if (orderData) {
          setOrderData(orderData);
          setCurrentStatus(orderData.status || 'confirmed');
          console.log('OrderStatusScreen: Order data set:', orderData);
        } else {
          console.warn('OrderStatusScreen: No order data found');
          setError('Order not found');
        }
        
      } catch (error) {
        console.error('OrderStatusScreen: Error loading order data:', error);
        setError('Failed to load order data');
      } finally {
        setIsLoading(false);
      }
    };

    if (orderId) {
      loadOrderData();
    }
  }, [orderId]);

  // Dynamic order statuses based on current status
  const getOrderStatuses = () => {
    // Fallback order data if none available
    const fallbackOrderData = {
      created_at: new Date().toISOString(),
      total_amount: route?.params?.order?.total_amount || 0,
      payment_method: route?.params?.order?.payment_method || 'UPI',
      status: currentStatus
    };
    
    const order = orderData || fallbackOrderData;
    
    const statuses = [
      {
        id: 'pending',
        title: 'Order Placed',
        time: order?.created_at ? new Date(order.created_at).toLocaleString() : 'Just now',
        description: 'Your order has been placed and is being processed.',
        completed: ['pending', 'confirmed', 'preparing', 'ready_for_pickup', 'out_for_delivery', 'delivered'].includes(currentStatus),
        iconName: 'receipt',
        color: '#FF9800'
      },
      {
        id: 'confirmed',
        title: 'Order Confirmed',
        time: order?.created_at ? new Date(new Date(order.created_at).getTime() + 5 * 60000).toLocaleString() : 'Soon',
        description: 'Your order has been received and confirmed.',
        completed: ['confirmed', 'preparing', 'ready_for_pickup', 'out_for_delivery', 'delivered'].includes(currentStatus),
        iconName: 'checkmark-circle',
        color: '#4CAF50'
      },
      {
        id: 'preparing',
        title: 'Preparing',
        time: order?.created_at ? new Date(new Date(order.created_at).getTime() + 15 * 60000).toLocaleString() : 'Soon',
        description: 'Your meat products are being prepared.',
        completed: ['preparing', 'ready_for_pickup', 'out_for_delivery', 'delivered'].includes(currentStatus),
        iconName: 'restaurant',
        color: '#FF5722'
      },
      {
        id: 'ready_for_pickup',
        title: 'Ready for Pickup',
        time: order?.created_at ? new Date(new Date(order.created_at).getTime() + 25 * 60000).toLocaleString() : 'Soon',
        description: 'Your order is ready and waiting for pickup.',
        completed: ['ready_for_pickup', 'out_for_delivery', 'delivered'].includes(currentStatus),
        iconName: 'cube',
        color: '#FF9800'
      },
      {
        id: 'out_for_delivery',
        title: 'Out for Delivery',
        time: order?.created_at ? new Date(new Date(order.created_at).getTime() + 35 * 60000).toLocaleString() : 'Soon',
        description: 'Your order is on the way to your location.',
        completed: ['out_for_delivery', 'delivered'].includes(currentStatus),
        iconName: 'car',
        color: '#2196F3'
      },
      {
        id: 'delivered',
        title: 'Delivered',
        time: order?.created_at ? new Date(new Date(order.created_at).getTime() + 45 * 60000).toLocaleString() : 'Soon',
        description: 'Your order has been delivered successfully.',
        completed: currentStatus === 'delivered',
        iconName: 'home',
        color: '#9C27B0'
      }
    ];
    
    return statuses;
  };

  const orderStatuses = getOrderStatuses();

  const deliveryPartner = {
    name: 'Sai Kumar Nimma',
    rating: 4.8,
    phone: '+91 98765 43210'
  };

  useEffect(() => {
    // Start animations
    Animated.parallel([
      Animated.timing(fadeInAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideInAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(progressAnim, {
        toValue: 0.75,
        duration: 1200,
        useNativeDriver: false,
      }),
    ]).start();

    // Setup real-time tracking
    setupLocationTracking();
    connectToSocket();

    return () => {
      try {
        SocketService.disconnect();
        SocketService.cleanup();
      } catch (error) {
        console.warn('Error during cleanup:', error);
      }
    };
  }, []);

  const setupLocationTracking = async () => {
    try {
      setLocationLoading(true);
      
      // Get customer's current location
      const position = await getCurrentLocation();
      setCustomerLocation({
        latitude: position.latitude,
        longitude: position.longitude,
      });

      // Fetch initial tracking data
      await fetchTrackingData();
    } catch (error) {
      console.error('Error setting up location tracking:', error);
      // Set fallback customer location (Bangalore)
      setCustomerLocation({
        latitude: 12.9716,
        longitude: 77.5946,
      });
    } finally {
      setLocationLoading(false);
    }
  };

  const getCurrentLocation = () => {
    return new Promise((resolve, reject) => {
      try {
        // Geolocation is commented out, use fallback location
        console.warn('Geolocation not available, using fallback location');
        resolve({
          latitude: 16.8492, // Your current location
          longitude: 81.9796,
        });
      } catch (error) {
        console.warn('Geolocation not available, using fallback location:', error);
        // Fallback to Bangalore coordinates
        resolve({
          latitude: 12.9716,
          longitude: 77.5946,
        });
      }
    });
  };

  const fetchTrackingData = async () => {
    try {
      // Mock tracking data for development
      console.log('📡 Fetching mock tracking data for order:', orderId);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockTrackingData = {
        orderId: orderId,
        currentStatus: 'out_for_delivery',
        estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString(), // 30 mins from now
        currentLocation: {
          current_latitude: 12.9716 + 0.005,
          current_longitude: 77.5946 + 0.005,
        },
        driverInfo: {
          name: 'Sai Kumar Nimma',
          phone: '+91 98765 43210',
          rating: 4.8,
        }
      };
      
      setTrackingData(mockTrackingData);
      
      if (mockTrackingData.currentLocation) {
        setDriverLocation({
          latitude: parseFloat(mockTrackingData.currentLocation.current_latitude),
          longitude: parseFloat(mockTrackingData.currentLocation.current_longitude),
        });
      }
      
      console.log('✅ Mock tracking data loaded successfully');
    } catch (error) {
      console.error('Error fetching tracking data:', error);
      // Set fallback data
      setTrackingData({
        orderId: orderId,
        currentStatus: 'out_for_delivery',
        estimatedDelivery: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
      });
    }
  };

  const connectToSocket = () => {
    try {
      SocketService.connect();
      SocketService.joinOrderRoom(orderId);

      // Listen for real-time driver location updates
      SocketService.on('delivery_location_update', (update) => {
        if (update.orderId === orderId) {
          setDriverLocation(update.location);
          console.log('📍 Driver location updated:', update.location);
        }
      });
    } catch (error) {
      console.warn('Socket connection failed, using mock data:', error);
      // Set mock driver location for development
      setDriverLocation({
        latitude: 12.9716 + 0.005,
        longitude: 77.5946 + 0.005,
      });
    }
  };

  const calculateETA = () => {
    if (!driverLocation || !customerLocation) return 'Calculating...';
    
    // Simple distance calculation (you can use a more sophisticated method)
    const distance = getDistance(
      driverLocation.latitude,
      driverLocation.longitude,
      customerLocation.latitude,
      customerLocation.longitude
    );
    
    const avgSpeed = 25; // km/h
    const timeInMinutes = Math.round((distance / avgSpeed) * 60);
    
    return `${timeInMinutes} mins`;
  };

  const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleCallDeliveryPartner = () => {
    console.log('Calling delivery partner...');
  };

  const handleWhatsAppDeliveryPartner = () => {
    console.log('Opening WhatsApp...');
  };

  const toggleMapView = () => {
    setShowMap(!showMap);
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Ionicons name="chevron-back" size={24} color={Colors.text} />
      </TouchableOpacity>

      <View style={styles.headerCenter}>
        <Text style={styles.headerTitle}>Order Status</Text>
        <Text style={styles.orderId}>{orderId}</Text>
      </View>

      <View style={styles.headerRight}>
        <Text style={styles.orderDateLabel}>Order Date</Text>
        <Text style={styles.orderDate}>{orderDate}</Text>
      </View>
    </View>
  );

  const renderProgressBar = () => (
    <View style={styles.progressBarContainer}>
      <View style={styles.progressBarBackground}>
        <Animated.View
          style={[
            styles.progressBarFill,
            { width: progressAnim.interpolate({
              inputRange: [0, 1],
              outputRange: ['0%', '100%']
            })}
          ]}
        />
      </View>
      <Text style={styles.progressText}>75% Complete</Text>
    </View>
  );

  const renderEstimatedDelivery = () => (
    <View style={styles.estimatedDeliveryContainer}>
      <View style={styles.deliveryCard}>
        <View style={styles.deliveryIconContainer}>
          <Ionicons name="time" size={28} color="#2196F3" />
        </View>
        <View style={styles.deliveryTextContainer}>
          <Text style={styles.estimatedDeliveryLabel}>Estimated Delivery</Text>
          <Text style={styles.estimatedDeliveryTime}>Today, ETA: {calculateETA()}</Text>
        </View>
        <View style={styles.deliveryStatus}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>On Track</Text>
        </View>
      </View>
    </View>
  );

  const renderLiveTrackingButton = () => (
    <View style={styles.trackingButtonContainer}>
      <TouchableOpacity style={styles.liveTrackingButton} onPress={toggleMapView}>
        <Ionicons name="location" size={24} color="#FFFFFF" />
        <Text style={styles.liveTrackingText}>
          {showMap ? 'Hide Live Tracking' : 'Show Live Tracking'}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderOrderStatus = () => (
    <View style={styles.orderStatusContainer}>
      <Text style={styles.sectionTitle}>Order Journey</Text>
      {orderStatuses.map((status, index) => (
        <View key={status.id} style={styles.statusRow}>
          <View style={styles.statusIconContainer}>
            <View style={[styles.statusIcon, { backgroundColor: status.color }]}>
              <Ionicons name={status.iconName} size={20} color="#FFFFFF" />
            </View>
            {index < orderStatuses.length - 1 && (
              <View style={[styles.statusLine, { backgroundColor: status.completed ? Colors.primary : '#E8E8E8' }]} />
            )}
          </View>
          <View style={styles.statusContent}>
            <View style={styles.statusHeader}>
              <Text style={[styles.statusTitle, { color: status.completed ? Colors.text : Colors.textSecondary }]}>
                {status.title}
              </Text>
              <Text style={styles.statusTime}>{status.time}</Text>
            </View>
            <Text style={styles.statusDescription}>{status.description}</Text>
          </View>
        </View>
      ))}
    </View>
  );

  const renderDeliveryPartner = () => (
    <View style={styles.deliveryPartnerContainer}>
      <Text style={styles.sectionTitle}>Delivery Partner</Text>
      <View style={styles.deliveryPartnerCard}>
        <View style={styles.partnerInfo}>
          <View style={styles.partnerAvatar}>
            <Ionicons name="person" size={28} color={Colors.primary} />
          </View>
          <View style={styles.partnerDetails}>
            <Text style={styles.partnerName}>{deliveryPartner.name}</Text>
            <View style={styles.partnerRatingRow}>
              <View style={styles.partnerRating}>
                <Ionicons name="star" size={16} color="#FFD700" />
                <Text style={styles.ratingText}>{deliveryPartner.rating}</Text>
              </View>
              <Text style={styles.partnerPhone}>{deliveryPartner.phone}</Text>
            </View>
          </View>
        </View>
        <View style={styles.contactButtons}>
          <TouchableOpacity style={styles.callButton} onPress={handleCallDeliveryPartner}>
            <Ionicons name="call" size={20} color="#2196F3" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.whatsappButton} onPress={handleWhatsAppDeliveryPartner}>
            <Ionicons name="logo-whatsapp" size={20} color="#4CAF50" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  const renderMapModal = () => (
    <Modal
      visible={showMap}
      animationType="slide"
      onRequestClose={toggleMapView}
    >
      <SafeAreaView style={styles.mapModalContainer}>
        <View style={styles.mapHeader}>
          <TouchableOpacity onPress={toggleMapView} style={styles.mapBackButton}>
            <Ionicons name="chevron-back" size={24} color={Colors.text} />
          </TouchableOpacity>
          <Text style={styles.mapTitle}>Live Tracking</Text>
          <View style={styles.mapHeaderRight} />
        </View>

        {locationLoading ? (
          <View style={styles.mapLoadingContainer}>
            <ActivityIndicator size="large" color={Colors.primary} />
            <Text style={styles.mapLoadingText}>Loading live tracking...</Text>
          </View>
        ) : (
          <MapView
            provider={PROVIDER_GOOGLE}
            style={styles.map}
            initialRegion={{
              latitude: driverLocation?.latitude || customerLocation?.latitude || 12.9716,
              longitude: driverLocation?.longitude || customerLocation?.longitude || 77.5946,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            }}
            showsUserLocation={true}
            showsMyLocationButton={true}
            onError={(error) => {
              console.warn('MapView error:', error);
            }}
          >
            {/* Customer Location Marker */}
            {customerLocation && (
              <Marker
                coordinate={customerLocation}
                title="Your Location"
                description="Delivery destination"
                pinColor="blue"
              />
            )}
            
            {/* Driver Location Marker */}
            {driverLocation && (
              <Marker
                coordinate={driverLocation}
                title={deliveryPartner.name}
                description="Your delivery partner"
                pinColor="red"
              />
            )}
            
            {/* Route Line */}
            {driverLocation && customerLocation && (
              <Polyline
                coordinates={[driverLocation, customerLocation]}
                strokeColor={Colors.primary}
                strokeWidth={3}
                lineDashPattern={[5, 5]}
              />
            )}
          </MapView>
        )}

        <View style={styles.mapInfoCard}>
          <Text style={styles.mapOrderId}>Order {orderId}</Text>
          <Text style={styles.mapStatus}>Status: {currentStatus.replace('_', ' ').toUpperCase()}</Text>
          <Text style={styles.mapEta}>ETA: {calculateETA()}</Text>
        </View>
      </SafeAreaView>
    </Modal>
  );

  // Loading state
  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
        <StatusBar backgroundColor="#F8F9FE" barStyle="dark-content" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>Loading order details...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Error state
  if (error && !orderData) {
    return (
      <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
        <StatusBar backgroundColor="#F8F9FE" barStyle="dark-content" />
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={80} color="#FF6B6B" />
          <Text style={styles.errorText}>Order not found</Text>
          <Text style={styles.errorSubtext}>This order may not exist or has been removed.</Text>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={() => {
              setError(null);
              setIsLoading(true);
              // Reload order data with both local and API
              const loadOrderData = async () => {
                try {
                  let orderData = null;
                  
                  // Try local storage first
                  try {
                    const AsyncStorage = require('@react-native-async-storage/async-storage').default;
                    const localOrdersData = await AsyncStorage.getItem('localOrders');
                    if (localOrdersData) {
                      const localOrders = JSON.parse(localOrdersData);
                      const localOrder = localOrders.find(order => 
                        order.id === orderId || order.order_number === orderId
                      );
                      if (localOrder) {
                        orderData = localOrder;
                      }
                    }
                  } catch (localError) {
                    console.warn('Local storage error:', localError);
                  }
                  
                  // Try API if not found locally
                  if (!orderData) {
                    await apiService.init();
                    const response = await apiService.getOrderById(orderId);
                    if (response.success && response.data) {
                      orderData = response.data;
                    }
                  }
                  
                  if (orderData) {
                    setOrderData(orderData);
                    setCurrentStatus(orderData.status || 'confirmed');
                    setError(null);
                  } else {
                    setError('Order not found');
                  }
                } catch (error) {
                  setError('Failed to load order data');
                } finally {
                  setIsLoading(false);
                }
              };
              loadOrderData();
            }}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar backgroundColor="#F8F9FE" barStyle="dark-content" />
      
      <Animated.View style={{
        opacity: fadeInAnim,
        transform: [{ translateY: slideInAnim }]
      }}>
        {renderHeader()}
        {renderProgressBar()}
        {renderEstimatedDelivery()}
        {renderLiveTrackingButton()}
      </Animated.View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {renderOrderStatus()}
        {renderDeliveryPartner()}
      </ScrollView>

      {renderMapModal()}
    </SafeAreaView>
  );
};

// Add these new styles to your existing styles object
const newStyles = {
  trackingButtonContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  liveTrackingButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  liveTrackingText: {
    color: '#FFFFFF',
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    marginLeft: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  mapModalContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  mapHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  mapBackButton: {
    width: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    borderRadius: ResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
    backgroundColor: '#F8F9FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 19, 20, 21),
    fontWeight: 'bold',
    color: Colors.text,
  },
  mapHeaderRight: {
    width: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
  },
  map: {
    flex: 1,
  },
  mapLoadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapLoadingText: {
    marginTop: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.textSecondary,
  },
  mapInfoCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    borderTopLeftRadius: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
    borderTopRightRadius: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  mapOrderId: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 19, 20, 21),
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  mapStatus: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  mapEta: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.primary,
  },
};

// Merge with your existing styles
const styles = StyleSheet.create({
  ...{
    container: {
      flex: 1,
      backgroundColor: '#F8F9FE',
    },
    // ... all your existing styles from the original file
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
      paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
      backgroundColor: '#F8F9FE',
    },
    backButton: {
      width: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
      height: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
      backgroundColor: Colors.background,
      borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: Colors.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    headerCenter: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    },
    headerTitle: {
      fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
      fontWeight: 'bold',
      color: Colors.text,
      textAlign: 'center',
      marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
    },
    orderId: {
      fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
      color: Colors.primary,
      fontWeight: '600',
      textAlign: 'center',
    },
    headerRight: {
      alignItems: 'flex-end',
      minWidth: ResponsiveUtils.getResponsiveSize(80, 90, 100, 110),
    },
    orderDateLabel: {
      fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
      color: Colors.textSecondary,
      textAlign: 'right',
    },
    orderDate: {
      fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
      fontWeight: '600',
      color: Colors.text,
      textAlign: 'right',
    },
    // Loading and error states
    loadingContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    },
    loadingText: {
      marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
      fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
      color: Colors.textSecondary,
      textAlign: 'center',
    },
    errorContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    },
    errorText: {
      marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
      fontSize: ResponsiveUtils.getResponsiveFontSize(18, 19, 20, 21),
      fontWeight: 'bold',
      color: Colors.text,
      textAlign: 'center',
    },
    errorSubtext: {
      marginTop: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
      fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
      color: Colors.textSecondary,
      textAlign: 'center',
    },
    retryButton: {
      marginTop: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
      backgroundColor: Colors.primary,
      paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
      paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
      borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    },
    retryButtonText: {
      color: '#FFFFFF',
      fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
      fontWeight: '600',
    },
    // ... include all your other existing styles
  },
  ...newStyles,
});

export default OrderStatusScreen;
