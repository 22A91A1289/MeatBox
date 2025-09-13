import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  Animated,
  Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import AsyncStorage from '@react-native-async-storage/async-storage';

const OrderSuccessScreenNew = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  
  // Animation references
  const checkMarkScale = useRef(new Animated.Value(0)).current;
  const checkMarkRotation = useRef(new Animated.Value(0)).current;
  const fadeInAnim = useRef(new Animated.Value(0)).current;
  const slideUpAnim = useRef(new Animated.Value(50)).current;
  const buttonBounce = useRef(new Animated.Value(0.9)).current;
  const circleScale = useRef(new Animated.Value(0)).current;
  const sparkleOpacity = useRef(new Animated.Value(0)).current;
  
  // Get order details from route params
  const orderTotal = route?.params?.orderTotal || 740.00;
  const paymentMethod = route?.params?.paymentMethod || 'UPI';
  const paymentData = route?.params?.paymentData || {};
  
  // Generate a simple order ID for display
  const orderId = `ORD-${Date.now()}`;

  useEffect(() => {
    startAnimations();
    addOrderToLocalStorage();
  }, []);

  const addOrderToLocalStorage = async () => {
    try {
      // Get existing orders from local storage
      const existingOrders = await AsyncStorage.getItem('localOrders');
      const orders = existingOrders ? JSON.parse(existingOrders) : [];
      
      // Create new order object
      const newOrder = {
        id: orderId,
        order_number: orderId,
        total_amount: orderTotal,
        payment_method: paymentMethod,
        status: 'confirmed',
        created_at: new Date().toISOString(),
        items: [
          {
            id: 1,
            name: 'Fresh Meat Order',
            quantity: 1,
            price: orderTotal,
            total_price: orderTotal
          }
        ],
        delivery_address: 'Current Location',
        notes: 'Order placed via app'
      };
      
      // Add new order to the beginning of the array
      orders.unshift(newOrder);
      
      // Save back to local storage
      await AsyncStorage.setItem('localOrders', JSON.stringify(orders));
      
      console.log('OrderSuccessScreen: Order added to local storage:', newOrder);
    } catch (error) {
      console.error('OrderSuccessScreen: Error saving order to local storage:', error);
    }
  };

  const startAnimations = () => {
    // Sequence of animations for success screen
    Animated.sequence([
      // First animate the circle
      Animated.timing(circleScale, {
        toValue: 1,
        duration: 600,
        easing: Easing.out(Easing.back(1.7)),
        useNativeDriver: true,
      }),
      // Then animate checkmark
      Animated.parallel([
        Animated.timing(checkMarkScale, {
          toValue: 1,
          duration: 500,
          easing: Easing.out(Easing.back(1.5)),
          useNativeDriver: true,
        }),
        Animated.timing(checkMarkRotation, {
          toValue: 360,
          duration: 500,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
      ]),
    ]).start(() => {
      // Start other animations after checkmark appears
      Animated.parallel([
        Animated.timing(fadeInAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(slideUpAnim, {
          toValue: 0,
          duration: 800,
          easing: Easing.out(Easing.cubic),
          useNativeDriver: true,
        }),
        Animated.spring(buttonBounce, {
          toValue: 1,
          friction: 3,
          tension: 40,
          useNativeDriver: true,
        }),
        // Sparkle effect
        Animated.loop(
          Animated.sequence([
            Animated.timing(sparkleOpacity, {
              toValue: 1,
              duration: 1000,
              useNativeDriver: true,
            }),
            Animated.timing(sparkleOpacity, {
              toValue: 0.3,
              duration: 1000,
              useNativeDriver: true,
            }),
          ])
        ),
      ]).start();
    });
  };

  const handleViewOrders = () => {
    navigation.navigate('MyOrders');
  };

  const handleViewOrderStatus = () => {
    navigation.navigate('OrderStatus', {
      orderId: orderId,
      order: {
        id: orderId,
        total_amount: orderTotal,
        payment_method: paymentMethod,
        status: 'confirmed'
      }
    });
  };

  const handleContinueShopping = () => {
    navigation.navigate('Home');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          {/* Animated Success Circle */}
          <View style={styles.successIconContainer}>
            <Animated.View 
              style={[
                styles.successCircle,
                {
                  transform: [
                    { scale: circleScale },
                    { rotate: checkMarkRotation.interpolate({
                      inputRange: [0, 360],
                      outputRange: ['0deg', '360deg']
                    })}
                  ]
                }
              ]}
            >
              <Animated.View
                style={{
                  transform: [{ scale: checkMarkScale }]
                }}
              >
                <Ionicons name="checkmark" size={60} color={Colors.background} />
              </Animated.View>
            </Animated.View>
            
            {/* Sparkle Effects */}
            <Animated.View 
              style={[
                styles.sparkle1,
                { opacity: sparkleOpacity }
              ]}
            >
              <Ionicons name="star" size={20} color={Colors.primary} />
            </Animated.View>
            <Animated.View 
              style={[
                styles.sparkle2,
                { opacity: sparkleOpacity }
              ]}
            >
              <Ionicons name="star" size={16} color={Colors.primary} />
            </Animated.View>
            <Animated.View 
              style={[
                styles.sparkle3,
                { opacity: sparkleOpacity }
              ]}
            >
              <Ionicons name="star" size={12} color={Colors.primary} />
            </Animated.View>
          </View>

          {/* Animated Success Message */}
          <Animated.View 
            style={[
              styles.messageContainer,
              {
                opacity: fadeInAnim,
                transform: [{ translateY: slideUpAnim }]
              }
            ]}
          >
            <Text style={styles.successTitle}>Order Placed Successfully!</Text>
            <Text style={styles.successSubtitle}>
              Your order has been confirmed and will be delivered soon.
            </Text>
          </Animated.View>

          {/* Order Details Card */}
          <Animated.View 
            style={[
              styles.orderDetailsCard,
              {
                opacity: fadeInAnim,
                transform: [{ translateY: slideUpAnim }]
              }
            ]}
          >
            <Text style={styles.orderDetailsTitle}>Order Details</Text>
            
            <View style={styles.orderDetailRow}>
              <Text style={styles.orderDetailLabel}>Order ID:</Text>
              <Text style={styles.orderDetailValue}>{orderId}</Text>
            </View>
            
            <View style={styles.orderDetailRow}>
              <Text style={styles.orderDetailLabel}>Total Amount:</Text>
              <Text style={styles.orderDetailValue}>₹{orderTotal.toFixed(2)}</Text>
            </View>
            
            <View style={styles.orderDetailRow}>
              <Text style={styles.orderDetailLabel}>Payment Method:</Text>
              <Text style={styles.orderDetailValue}>{paymentMethod.toUpperCase()}</Text>
            </View>
            
            <View style={styles.orderDetailRow}>
              <Text style={styles.orderDetailLabel}>Status:</Text>
              <Text style={[styles.orderDetailValue, styles.statusConfirmed]}>Confirmed</Text>
            </View>
          </Animated.View>

          {/* Animated Action Buttons */}
          <Animated.View 
            style={[
              styles.buttonContainer,
              {
                opacity: fadeInAnim,
                transform: [
                  { translateY: slideUpAnim },
                  { scale: buttonBounce }
                ]
              }
            ]}
          >
            <TouchableOpacity 
              style={styles.primaryButton} 
              onPress={handleViewOrders}
            >
              <Ionicons name="receipt-outline" size={20} color={Colors.background} />
              <Text style={styles.primaryButtonText}>View My Orders</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.secondaryButton} 
              onPress={handleViewOrderStatus}
            >
              <Ionicons name="location-outline" size={20} color={Colors.primary} />
              <Text style={styles.secondaryButtonText}>Track Order</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.tertiaryButton} 
              onPress={handleContinueShopping}
            >
              <Ionicons name="home-outline" size={20} color={Colors.primary} />
              <Text style={styles.tertiaryButtonText}>Continue Shopping</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(20, 24, 28, 32),
  },
  successIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(30, 35, 40, 45),
    position: 'relative',
  },
  successCircle: {
    width: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
    height: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
    borderRadius: ResponsiveUtils.getResponsiveSize(60, 65, 70, 75),
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  sparkle1: {
    position: 'absolute',
    top: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    right: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
  },
  sparkle2: {
    position: 'absolute',
    bottom: ResponsiveUtils.getResponsiveSpacing(15, 18, 20, 22),
    left: ResponsiveUtils.getResponsiveSpacing(15, 18, 20, 22),
  },
  sparkle3: {
    position: 'absolute',
    top: ResponsiveUtils.getResponsiveSpacing(20, 24, 28, 32),
    left: ResponsiveUtils.getResponsiveSpacing(5, 6, 7, 8),
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(30, 35, 40, 45),
  },
  successTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30),
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  successSubtitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: ResponsiveUtils.getResponsiveFontSize(22, 24, 26, 28),
  },
  orderDetailsCard: {
    backgroundColor: Colors.background,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: ResponsiveUtils.getResponsiveSpacing(20, 24, 28, 32),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(30, 35, 40, 45),
    width: '100%',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  orderDetailsTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    textAlign: 'center',
  },
  orderDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  orderDetailLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  orderDetailValue: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.text,
    fontWeight: '600',
  },
  statusConfirmed: {
    color: Colors.primary,
  },
  buttonContainer: {
    width: '100%',
    gap: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  primaryButton: {
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  primaryButtonText: {
    color: Colors.background,
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: Colors.background,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  secondaryButtonText: {
    color: Colors.primary,
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
  },
  tertiaryButton: {
    backgroundColor: 'transparent',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  tertiaryButtonText: {
    color: Colors.primary,
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
  },
});

export default OrderSuccessScreenNew;