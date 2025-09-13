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
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import apiService from '../services/ApiService';

const { width, height } = Dimensions.get('window');

const OrderStatusScreenNew = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [currentStatus, setCurrentStatus] = useState('pending');
  const [orderData, setOrderData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showMap, setShowMap] = useState(false);

  // Animation values
  const fadeInAnim = React.useRef(new Animated.Value(0)).current;
  const slideInAnim = React.useRef(new Animated.Value(50)).current;

  // Get order details from route params
  const orderId = route?.params?.orderId || route?.params?.order?.id || 1;
  const orderDate = route?.params?.orderDate || 'May 26, 2025';

  // Load order data from API
  useEffect(() => {
    const loadOrderData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        console.log('OrderStatusScreen: Loading order data for ID:', orderId);
        
        await apiService.init();
        const response = await apiService.getOrderById(orderId);
        
        if (response.success && response.data) {
          setOrderData(response.data);
          setCurrentStatus(response.data.status || 'pending');
          console.log('OrderStatusScreen: Order loaded:', response.data);
        } else {
          console.warn('OrderStatusScreen: Failed to load order data');
          setError('Failed to load order data');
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

    // Start animations
    Animated.parallel([
      Animated.timing(fadeInAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideInAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [orderId]);

  // Get status configuration
  const getStatusConfig = (status) => {
    const configs = {
      pending: {
        title: 'Order Placed',
        subtitle: 'We\'ve received your order',
        icon: 'receipt-outline',
        color: '#FF9800',
        bgColor: '#FFF3E0',
        progress: 0.2,
        description: 'Your order is being processed and will be confirmed shortly.'
      },
      confirmed: {
        title: 'Order Confirmed',
        subtitle: 'Preparing your order',
        icon: 'checkmark-circle-outline',
        color: '#4CAF50',
        bgColor: '#E8F5E8',
        progress: 0.4,
        description: 'Your order has been confirmed and is being prepared.'
      },
      preparing: {
        title: 'Preparing',
        subtitle: 'Cooking in progress',
        icon: 'restaurant-outline',
        color: '#FF5722',
        bgColor: '#FFEBEE',
        progress: 0.6,
        description: 'Our chefs are preparing your delicious meat products.'
      },
      ready_for_pickup: {
        title: 'Ready for Pickup',
        subtitle: 'Order is ready',
        icon: 'cube-outline',
        color: '#9C27B0',
        bgColor: '#F3E5F5',
        progress: 0.8,
        description: 'Your order is ready and waiting for pickup.'
      },
      out_for_delivery: {
        title: 'Out for Delivery',
        subtitle: 'On the way to you',
        icon: 'car-outline',
        color: '#2196F3',
        bgColor: '#E3F2FD',
        progress: 0.9,
        description: 'Your order is on the way to your location.'
      },
      delivered: {
        title: 'Delivered',
        subtitle: 'Order completed',
        icon: 'checkmark-done-outline',
        color: '#4CAF50',
        bgColor: '#E8F5E8',
        progress: 1.0,
        description: 'Your order has been delivered successfully!'
      }
    };
    return configs[status] || configs.pending;
  };

  const statusConfig = getStatusConfig(currentStatus);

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
  if (error) {
    return (
      <SafeAreaView style={[styles.container, { paddingTop: insets.top }]}>
        <StatusBar backgroundColor="#F8F9FE" barStyle="dark-content" />
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle" size={80} color="#FF6B6B" />
          <Text style={styles.errorText}>Failed to load order details</Text>
          <Text style={styles.errorSubtext}>{error}</Text>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={() => {
              setError(null);
              setIsLoading(true);
              // Reload order data
              const loadOrderData = async () => {
                try {
                  await apiService.init();
                  const response = await apiService.getOrderById(orderId);
                  if (response.success && response.data) {
                    setOrderData(response.data);
                    setCurrentStatus(response.data.status || 'pending');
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
      
      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeInAnim, transform: [{ translateY: slideInAnim }] }]}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.text} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Order Status</Text>
          <Text style={styles.orderNumber}>#{orderData?.order_number || orderId}</Text>
        </View>
        <TouchableOpacity 
          style={styles.shareButton}
          onPress={() => {/* Share functionality */}}
        >
          <Ionicons name="share-outline" size={24} color={Colors.text} />
        </TouchableOpacity>
      </Animated.View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Status Card */}
        <Animated.View style={[styles.statusCard, { opacity: fadeInAnim, transform: [{ translateY: slideInAnim }] }]}>
          <View style={[styles.statusHeader, { backgroundColor: statusConfig.bgColor }]}>
            <View style={[styles.statusIconContainer, { backgroundColor: statusConfig.color }]}>
              <Ionicons name={statusConfig.icon} size={32} color="#FFFFFF" />
            </View>
            <View style={styles.statusTextContainer}>
              <Text style={styles.statusTitle}>{statusConfig.title}</Text>
              <Text style={styles.statusSubtitle}>{statusConfig.subtitle}</Text>
            </View>
          </View>
          
          <View style={styles.progressContainer}>
            <View style={styles.progressBar}>
              <View 
                style={[
                  styles.progressFill, 
                  { 
                    width: `${statusConfig.progress * 100}%`,
                    backgroundColor: statusConfig.color 
                  }
                ]} 
              />
            </View>
            <Text style={styles.progressText}>
              {Math.round(statusConfig.progress * 100)}% Complete
            </Text>
          </View>

          <Text style={styles.statusDescription}>{statusConfig.description}</Text>
        </Animated.View>

        {/* Order Details */}
        <Animated.View style={[styles.orderDetailsCard, { opacity: fadeInAnim, transform: [{ translateY: slideInAnim }] }]}>
          <Text style={styles.cardTitle}>Order Details</Text>
          
          <View style={styles.detailRow}>
            <Ionicons name="calendar-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.detailLabel}>Order Date:</Text>
            <Text style={styles.detailValue}>
              {orderData?.created_at ? new Date(orderData.created_at).toLocaleDateString() : orderDate}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Ionicons name="time-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.detailLabel}>Order Time:</Text>
            <Text style={styles.detailValue}>
              {orderData?.created_at ? new Date(orderData.created_at).toLocaleTimeString() : '10:30 AM'}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Ionicons name="card-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.detailLabel}>Payment:</Text>
            <Text style={styles.detailValue}>
              {orderData?.payment_method === 'cash_on_delivery' ? 'Cash on Delivery' : 'Online Payment'}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Ionicons name="location-outline" size={20} color={Colors.textSecondary} />
            <Text style={styles.detailLabel}>Delivery Address:</Text>
            <Text style={styles.detailValue}>
              {orderData?.delivery_address || '123 Main Street, City, State'}
            </Text>
          </View>
        </Animated.View>

        {/* Order Items */}
        {orderData?.items && orderData.items.length > 0 && (
          <Animated.View style={[styles.orderItemsCard, { opacity: fadeInAnim, transform: [{ translateY: slideInAnim }] }]}>
            <Text style={styles.cardTitle}>Order Items</Text>
            {orderData.items.map((item, index) => (
              <View key={index} style={styles.orderItem}>
                <View style={styles.itemImageContainer}>
                  <Image 
                    source={{ uri: 'https://via.placeholder.com/60x60?text=Meat' }} 
                    style={styles.itemImage} 
                  />
                </View>
                <View style={styles.itemDetails}>
                  <Text style={styles.itemName}>{item.product_name}</Text>
                  <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
                  <Text style={styles.itemPrice}>₹{parseFloat(item.unit_price || 0).toFixed(2)} each</Text>
                </View>
                <Text style={styles.itemTotal}>
                  ₹{(parseFloat(item.unit_price || 0) * parseInt(item.quantity || 1)).toFixed(2)}
                </Text>
              </View>
            ))}
          </Animated.View>
        )}

        {/* Total Summary */}
        <Animated.View style={[styles.totalCard, { opacity: fadeInAnim, transform: [{ translateY: slideInAnim }] }]}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>₹{parseFloat(orderData?.total_amount || 0).toFixed(2)}</Text>
          </View>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Delivery Fee</Text>
            <Text style={styles.totalValue}>₹30.00</Text>
          </View>
          <View style={[styles.totalRow, styles.finalTotalRow]}>
            <Text style={styles.finalTotalLabel}>Total</Text>
            <Text style={styles.finalTotalValue}>
              ₹{(parseFloat(orderData?.total_amount || 0) + 30).toFixed(2)}
            </Text>
          </View>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View style={[styles.actionButtons, { opacity: fadeInAnim, transform: [{ translateY: slideInAnim }] }]}>
          <TouchableOpacity 
            style={[styles.actionButton, styles.trackButton]}
            onPress={() => setShowMap(true)}
          >
            <Ionicons name="location" size={20} color="#FFFFFF" />
            <Text style={styles.actionButtonText}>Track Order</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.actionButton, styles.contactButton]}
            onPress={() => {/* Contact support */}}
          >
            <Ionicons name="call" size={20} color={Colors.primary} />
            <Text style={[styles.actionButtonText, { color: Colors.primary }]}>Contact Support</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Bottom Spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FE',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
  },
  errorSubtext: {
    marginTop: 8,
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 20,
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E8E8E8',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  orderNumber: {
    fontSize: 14,
    color: Colors.primary,
    marginTop: 2,
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollView: {
    flex: 1,
  },
  statusCard: {
    margin: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  statusHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  statusIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  statusTextContainer: {
    flex: 1,
  },
  statusTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  statusSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  progressContainer: {
    padding: 20,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E8E8E8',
    borderRadius: 3,
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'right',
  },
  statusDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  orderDetailsCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginLeft: 12,
    marginRight: 8,
    minWidth: 100,
  },
  detailValue: {
    fontSize: 14,
    color: Colors.text,
    flex: 1,
  },
  orderItemsCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  itemImageContainer: {
    width: 60,
    height: 60,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 6,
  },
  itemDetails: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  itemQuantity: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  itemPrice: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  itemTotal: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  totalCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  totalLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  totalValue: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
  },
  finalTotalRow: {
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
    paddingTop: 12,
    marginTop: 8,
  },
  finalTotalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
  },
  finalTotalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  actionButtons: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  trackButton: {
    backgroundColor: Colors.primary,
  },
  contactButton: {
    backgroundColor: '#F5F5F5',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  bottomSpacing: {
    height: 20,
  },
});

export default OrderStatusScreenNew;
