import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import apiService from '../services/ApiService';

const PaymentScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // Get order total from route params or use default
  const orderTotal = route?.params?.total || 740.00;
  
  const paymentMethods = [
    {
      id: 'upi',
      name: 'UPI',
      description: 'Pay using UPI apps (Google Pay, PhonePe, Paytm)',
      backgroundColor: '#4CAF50',
      iconColor: '#FFFFFF',
      icon: 'phone-portrait-outline'
    },
    {
      id: 'card',
      name: 'Card',
      description: 'Credit/Debit Card',
      backgroundColor: '#2196F3',
      iconColor: '#FFFFFF',
      icon: 'card-outline'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      description: 'Pay when order arrives',
      backgroundColor: '#FF9800',
      iconColor: '#FFFFFF',
      icon: 'cash-outline'
    }
  ];

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handlePaymentMethodSelect = (methodId) => {
    setSelectedPaymentMethod(methodId);
  };

  // Get payment method display name
  const getPaymentMethodName = () => {
    const method = paymentMethods.find(m => m.id === selectedPaymentMethod);
    return method ? method.name : 'Payment Method';
  };


  // UPI payment handler
  const handleUpiPayment = async () => {
    try {
      console.log('PaymentScreen: Processing UPI payment...');
      
      // Simulate UPI payment processing
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate processing time
      
      return {
        success: true,
        data: {
          payment_method: 'upi',
          transaction_id: `UPI_${Date.now()}`,
          status: 'completed'
        }
      };
    } catch (error) {
      console.error('PaymentScreen: UPI payment error:', error);
      return {
        success: false,
        error: 'UPI payment failed'
      };
    }
  };

  // Card payment handler
  const handleCardPayment = async () => {
    try {
      console.log('PaymentScreen: Processing card payment...');
      
      // Simulate card payment processing
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate processing time
      
      return {
        success: true,
        data: {
          payment_method: 'card',
          transaction_id: `CARD_${Date.now()}`,
          status: 'completed'
        }
      };
    } catch (error) {
      console.error('PaymentScreen: Card payment error:', error);
      return {
        success: false,
        error: 'Card payment failed'
      };
    }
  };

  const handlePayNow = async () => {
    if (!selectedPaymentMethod) {
      Alert.alert('Error', 'Please select a payment method');
      return;
    }

    setIsProcessing(true);

    try {
      console.log('PaymentScreen: Processing payment...');
      
      // Initialize API service
      await apiService.init();
      
      let response;
      
      if (selectedPaymentMethod === 'upi') {
        // Create UPI payment
        response = await handleUpiPayment();
      } else if (selectedPaymentMethod === 'card') {
        // Create card payment intent
        response = await handleCardPayment();
      } else if (selectedPaymentMethod === 'cod') {
        // For COD, directly proceed to order success
        response = { success: true, data: { payment_method: 'cod' } };
      }

      if (response.success) {
        // Navigate to order success screen
        navigation.navigate('OrderSuccess', {
          orderTotal: orderTotal,
          paymentMethod: selectedPaymentMethod,
          paymentData: response.data
        });
      } else {
        Alert.alert('Payment Failed', response.error || 'Payment could not be processed');
      }
      
    } catch (error) {
      console.error('PaymentScreen: Payment error:', error);
      Alert.alert('Payment Error', 'Something went wrong. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const renderHeader = () => (
    <View style={[styles.header, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={handleBackPress}
      >
        <Ionicons name="chevron-back" size={24} color={Colors.primary} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Payment</Text>
      <View style={styles.headerSpacer} />
    </View>
  );

  const renderOrderSummary = () => (
    <View style={styles.orderSummarySection}>
      <Text style={styles.sectionTitle}>Order Summary</Text>
      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>₹{(orderTotal * 0.9).toFixed(2)}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery Fee</Text>
          <Text style={styles.summaryValue}>₹30.00</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Discount</Text>
          <Text style={styles.summaryValue}>-₹{((orderTotal * 0.1) + 30).toFixed(2)}</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>₹{orderTotal.toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );

  const renderPaymentMethods = () => (
    <View style={styles.paymentMethodsSection}>
      <Text style={styles.sectionTitle}>Payment Methods</Text>
      <View style={styles.paymentMethodsList}>
        {paymentMethods.map((method) => (
          <TouchableOpacity
            key={method.id}
            style={[
              styles.paymentMethodCard,
              selectedPaymentMethod === method.id && styles.selectedPaymentMethod
            ]}
            onPress={() => handlePaymentMethodSelect(method.id)}
          >
            <View style={[styles.paymentMethodIcon, { backgroundColor: method.backgroundColor }]}>
              <Ionicons name={method.icon} size={24} color={method.iconColor} />
            </View>
            <View style={styles.paymentMethodInfo}>
              <Text style={styles.paymentMethodName}>{method.name}</Text>
              <Text style={styles.paymentMethodDescription}>{method.description}</Text>
            </View>
            <View style={styles.radioButton}>
              {selectedPaymentMethod === method.id && (
                <View style={styles.radioButtonSelected} />
              )}
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  const renderPayButton = () => (
    <View style={styles.payButtonContainer}>
      <TouchableOpacity 
        style={[
          styles.payButton,
          !selectedPaymentMethod && styles.payButtonDisabled
        ]}
        onPress={handlePayNow}
        disabled={!selectedPaymentMethod || isProcessing}
      >
        <View style={styles.payButtonContent}>
          {isProcessing ? (
            <Ionicons name="hourglass-outline" size={20} color={Colors.background} />
          ) : (
            <Ionicons name="card-outline" size={20} color={Colors.background} />
          )}
          <Text style={styles.payButtonText}>
            {isProcessing ? 'Processing...' : `Pay with ${getPaymentMethodName()} - ₹${orderTotal.toFixed(2)}`}
          </Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      <SafeAreaView style={styles.safeArea}>
        {renderHeader()}
        
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {renderOrderSummary()}
          {renderPaymentMethods()}
          
          {/* Payment button inside ScrollView with proper spacing */}
          <View style={styles.payButtonContainer}>
            {renderPayButton()}
          </View>
        </ScrollView>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    backgroundColor: Colors.background,
  },
  backButton: {
    width: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    backgroundColor: '#FFF5F5',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
    fontWeight: 'bold',
    color: Colors.text,
  },
  headerSpacer: {
    width: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
  },
  orderSummarySection: {
    marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
  },
  sectionTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  summaryCard: {
    backgroundColor: Colors.background,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  summaryLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  summaryValue: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.text,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.text,
    fontWeight: 'bold',
  },
  totalValue: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.primary,
    fontWeight: 'bold',
  },
  paymentMethodsSection: {
    marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
  },
  paymentMethodsList: {
    gap: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  paymentMethodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  selectedPaymentMethod: {
    borderColor: Colors.primary,
  },
  paymentMethodIcon: {
    width: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
    height: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  paymentMethodInfo: {
    flex: 1,
  },
  paymentMethodName: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 4, 6, 8),
  },
  paymentMethodDescription: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
  },
  radioButton: {
    width: ResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
    height: ResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
    borderRadius: ResponsiveUtils.getResponsiveSize(10, 11, 12, 13),
    borderWidth: 2,
    borderColor: Colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    width: ResponsiveUtils.getResponsiveSize(10, 11, 12, 13),
    height: ResponsiveUtils.getResponsiveSize(10, 11, 12, 13),
    borderRadius: ResponsiveUtils.getResponsiveSize(5, 5.5, 6, 6.5),
    backgroundColor: Colors.primary,
  },
  payButtonContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    marginTop: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    backgroundColor: Colors.background,
  },
  payButton: {
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  payButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  payButtonDisabled: {
    backgroundColor: Colors.textSecondary,
    opacity: 0.6,
  },
  payButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.background,
    marginLeft: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
});

export default PaymentScreen;
