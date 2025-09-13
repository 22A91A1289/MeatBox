
// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   StatusBar,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import ResponsiveUtils from '../utils/ResponsiveUtils';

// const PaymentScreen = ({ navigation, route }) => {
//   const insets = useSafeAreaInsets();
//   const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  
//   // Get order total from route params or use default
//   const orderTotal = route?.params?.total || 740.00;
  
//   const paymentMethods = [
//     {
//       id: 'upi',
//       name: 'UPI',
//       description: 'Pay using UPI apps',
//       backgroundColor: '#4CAF50',
//       iconColor: '#FFFFFF'
//     },
//     {
//       id: 'cod',
//       name: 'Cash on Delivery',
//       description: 'Pay when order arrives',
//       backgroundColor: '#FF9800',
//       iconColor: '#FFFFFF'
//     }
//   ];

//   const handleBackPress = () => {
//     navigation.goBack();
//   };

//   const handlePaymentMethodSelect = (methodId) => {
//     setSelectedPaymentMethod(methodId);
//   };

//   const handlePayNow = () => {
//     if (!selectedPaymentMethod) {
//       alert('Please select a payment method');
//       return;
//     }
    
//     // Navigate to success screen with order details
//     navigation.navigate('OrderSuccess', {
//       total: orderTotal,
//       paymentMethod: selectedPaymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'
//     });
//   };

//   // Custom UPI Icon Component
//   const UPIIcon = ({ color = '#FFFFFF', size = 24 }) => (
//     <View style={[styles.customIcon, { width: size, height: size }]}>
//       <View style={[styles.upiIconContainer, { backgroundColor: color }]}>
//         <Text style={[styles.upiText, { color: '#4CAF50' }]}>UPI</Text>
//       </View>
//     </View>
//   );

//   // Custom Cash Icon Component
//   const CashIcon = ({ color = '#FFFFFF', size = 24 }) => (
//     <View style={[styles.customIcon, { width: size, height: size }]}>
//       <View style={[styles.cashIconContainer, { backgroundColor: color }]}>
//         <View style={styles.cashBill}>
//           <View style={styles.cashLine} />
//           <View style={styles.cashLine} />
//           <View style={styles.cashCircle} />
//         </View>
//       </View>
//     </View>
//   );

//   const renderHeader = () => (
//     <View style={[styles.header, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
//       <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
//         <Text style={styles.backIcon}>←</Text>
//       </TouchableOpacity>
//       <Text style={styles.headerTitle}>Payment</Text>
//       <View style={styles.headerSpacer} />
//     </View>
//   );

//   const renderOrderTotal = () => (
//     <View style={styles.orderTotalSection}>
//       <Text style={styles.orderTotalLabel}>Order Total</Text>
//       <Text style={styles.orderTotalAmount}>₹{orderTotal.toFixed(2)}</Text>
//       <Text style={styles.deliveryIncluded}>Delivery charge included</Text>
//     </View>
//   );

//   const renderPaymentMethods = () => (
//     <View style={styles.paymentMethodsSection}>
//       <Text style={styles.sectionTitle}>Select Your Payment Method</Text>
      
//       {paymentMethods.map((method) => (
//         <TouchableOpacity
//           key={method.id}
//           style={[
//             styles.paymentMethodCard,
//             selectedPaymentMethod === method.id && styles.selectedPaymentMethod
//           ]}
//           onPress={() => handlePaymentMethodSelect(method.id)}
//         >
//           <View style={styles.paymentMethodContent}>
//             <View style={[
//               styles.radioButton,
//               selectedPaymentMethod === method.id && styles.radioButtonSelected
//             ]}>
//               {selectedPaymentMethod === method.id && (
//                 <View style={styles.radioButtonInner} />
//               )}
//             </View>
            
//             <View style={[
//               styles.paymentMethodIcon,
//               { backgroundColor: method.backgroundColor }
//             ]}>
//               {method.id === 'upi' ? (
//                 <UPIIcon color={method.iconColor} size={28} />
//               ) : (
//                 <CashIcon color={method.iconColor} size={28} />
//               )}
//             </View>
            
//             <View style={styles.paymentMethodDetails}>
//               <Text style={styles.methodName}>{method.name}</Text>
//               {method.description && (
//                 <Text style={styles.methodDescription}>{method.description}</Text>
//               )}
//             </View>

//             {/* Additional visual indicator for selected method */}
//             {selectedPaymentMethod === method.id && (
//               <View style={styles.selectedIndicator}>
//                 <Text style={styles.selectedCheckmark}>✓</Text>
//               </View>
//             )}
//           </View>
//         </TouchableOpacity>
//       ))}
//     </View>
//   );

//   const renderPayNowButton = () => (
//     <View style={styles.payNowContainer}>
//       <TouchableOpacity 
//         style={[
//           styles.payNowButton,
//           !selectedPaymentMethod && styles.payNowButtonDisabled
//         ]} 
//         onPress={handlePayNow}
//         disabled={!selectedPaymentMethod}
//       >
//         <Text style={[
//           styles.payNowButtonText,
//           !selectedPaymentMethod && styles.payNowButtonTextDisabled
//         ]}>
//           Pay Now
//         </Text>
//       </TouchableOpacity>
//     </View>
//   );

//   const renderMealBoxBranding = () => (
//     <View style={styles.brandingSection}>
//       <Text style={styles.brandingText}>#MealBox!</Text>
//       <Text style={styles.brandingSubtext}>Designed with ❤️</Text>
//     </View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
//       {renderHeader()}
      
//       <ScrollView
//         style={styles.scrollView}
//         contentContainerStyle={[
//           styles.scrollContent,
//           { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
//         ]}
//         showsVerticalScrollIndicator={false}
//       >
//         {renderOrderTotal()}
//         {renderPaymentMethods()}
//         {renderPayNowButton()}
//         {renderMealBoxBranding()}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.background,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     paddingBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     borderBottomWidth: 1,
//     borderBottomColor: '#F0F0F0',
//     backgroundColor: Colors.background,
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   backButton: {
//     width: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     height: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     backgroundColor: '#FFF5F5',
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   backIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
//     color: Colors.primary,
//     fontWeight: 'bold',
//   },
//   headerTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
//     fontWeight: 'bold',
//     color: Colors.text,
//   },
//   headerSpacer: {
//     width: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//   },
//   scrollView: {
//     flex: 1,
//   },
//   scrollContent: {
//     flexGrow: 1,
//   },
//   orderTotalSection: {
//     backgroundColor: Colors.card,
//     marginHorizontal: ResponsiveUtils.getResponsivePadding(),
//     marginTop: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     alignItems: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   orderTotalLabel: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     color: Colors.textSecondary,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//   },
//   orderTotalAmount: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(32, 36, 40, 44),
//     fontWeight: 'bold',
//     color: Colors.primary,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//   },
//   deliveryIncluded: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//     fontStyle: 'italic',
//   },
//   paymentMethodsSection: {
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     marginTop: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   sectionTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
//     fontWeight: 'bold',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//   },
//   paymentMethodCard: {
//     backgroundColor: Colors.card,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     padding: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     borderWidth: 2,
//     borderColor: '#F0F0F0',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   selectedPaymentMethod: {
//     borderColor: Colors.primary,
//     backgroundColor: '#FFF8F8',
//     shadowColor: Colors.primary,
//     shadowOpacity: 0.1,
//   },
//   paymentMethodContent: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   radioButton: {
//     width: ResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
//     height: ResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
//     borderRadius: ResponsiveUtils.getResponsiveSize(10, 11, 12, 13),
//     borderWidth: 2,
//     borderColor: '#DDD',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//   },
//   radioButtonSelected: {
//     borderColor: Colors.primary,
//   },
//   radioButtonInner: {
//     width: ResponsiveUtils.getResponsiveSize(10, 11, 12, 13),
//     height: ResponsiveUtils.getResponsiveSize(10, 11, 12, 13),
//     borderRadius: ResponsiveUtils.getResponsiveSize(5, 5.5, 6, 6.5),
//     backgroundColor: Colors.primary,
//   },
//   paymentMethodIcon: {
//     width: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     height: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   customIcon: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   upiIconContainer: {
//     borderRadius: 4,
//     paddingHorizontal: 6,
//     paddingVertical: 2,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   upiText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(10, 11, 12, 13),
//     fontWeight: 'bold',
//   },
//   cashIconContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   cashBill: {
//     width: ResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
//     height: ResponsiveUtils.getResponsiveSize(14, 16, 18, 20),
//     borderRadius: 2,
//     borderWidth: 1,
//     borderColor: '#FF9800',
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },
//   cashLine: {
//     width: '70%',
//     height: 1,
//     backgroundColor: '#FF9800',
//     marginVertical: 1,
//   },
//   cashCircle: {
//     width: ResponsiveUtils.getResponsiveSize(4, 5, 6, 7),
//     height: ResponsiveUtils.getResponsiveSize(4, 5, 6, 7),
//     borderRadius: ResponsiveUtils.getResponsiveSize(2, 2.5, 3, 3.5),
//     backgroundColor: '#FF9800',
//     position: 'absolute',
//     right: 2,
//   },
//   paymentMethodDetails: {
//     flex: 1,
//   },
//   methodName: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     fontWeight: '600',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
//   },
//   methodDescription: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//   },
//   selectedIndicator: {
//     width: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
//     height: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSize(12, 13, 14, 15),
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   selectedCheckmark: {
//     color: Colors.background,
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 14, 16, 18),
//     fontWeight: 'bold',
//   },
//   payNowContainer: {
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     marginTop: ResponsiveUtils.getResponsiveSpacing(30, 34, 38, 42),
//   },
//   payNowButton: {
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//     elevation: 6,
//   },
//   payNowButtonDisabled: {
//     backgroundColor: '#DDD',
//   },
//   payNowButtonText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
//     fontWeight: 'bold',
//     color: Colors.background,
//   },
//   payNowButtonTextDisabled: {
//     color: Colors.textSecondary,
//   },
//   brandingSection: {
//     alignItems: 'center',
//     marginTop: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
//     paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   brandingText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30),
//     fontWeight: 'bold',
//     color: Colors.primary,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
//   },
//   brandingSubtext: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//     fontStyle: 'italic',
//   },
// });

// export default PaymentScreen;
// screens/PaymentScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';

const PaymentScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(null);
  
  // Get order total from route params or use default
  const orderTotal = route?.params?.total || 740.00;
  
  const paymentMethods = [
    {
      id: 'upi',
      name: 'UPI',
      description: 'Pay using UPI apps',
      iconName: 'account-balance-wallet',
      iconLibrary: 'MaterialIcons',
      backgroundColor: '#4CAF50',
      iconColor: '#FFFFFF'
    },
    {
      id: 'cod',
      name: 'Cash on Delivery',
      description: 'Pay when order arrives',
      iconName: 'payments',
      iconLibrary: 'MaterialIcons',
      backgroundColor: '#FF9800',
      iconColor: '#FFFFFF'
    }
  ];

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handlePaymentMethodSelect = (methodId) => {
    setSelectedPaymentMethod(methodId);
  };

  const handlePayNow = () => {
    if (!selectedPaymentMethod) {
      alert('Please select a payment method');
      return;
    }
    
    // Navigate to success screen with order details
    navigation.navigate('OrderSuccess', {
      total: orderTotal,
      paymentMethod: selectedPaymentMethod === 'upi' ? 'UPI' : 'Cash on Delivery'
    });
  };

  const renderHeader = () => (
    <View style={[styles.header, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Ionicons name="chevron-back" size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} color={Colors.primary} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Payment</Text>
      <View style={styles.headerSpacer} />
    </View>
  );

  const renderOrderTotal = () => (
    <View style={styles.orderTotalSection}>
      <Text style={styles.orderTotalLabel}>Order Total</Text>
      <Text style={styles.orderTotalAmount}>₹{orderTotal.toFixed(2)}</Text>
      <Text style={styles.deliveryIncluded}>Delivery charge included</Text>
    </View>
  );

  const renderPaymentMethods = () => (
    <View style={styles.paymentMethodsSection}>
      <Text style={styles.sectionTitle}>Select Your Payment Method</Text>
      
      {paymentMethods.map((method) => (
        <TouchableOpacity
          key={method.id}
          style={[
            styles.paymentMethodCard,
            selectedPaymentMethod === method.id && styles.selectedPaymentMethod
          ]}
          onPress={() => handlePaymentMethodSelect(method.id)}
        >
          <View style={styles.paymentMethodContent}>
            <View style={[
              styles.radioButton,
              selectedPaymentMethod === method.id && styles.radioButtonSelected
            ]}>
              {selectedPaymentMethod === method.id && (
                <View style={styles.radioButtonInner} />
              )}
            </View>
            
            <View style={[
              styles.paymentMethodIcon,
              { backgroundColor: method.backgroundColor }
            ]}>
              <MaterialIcons 
                name={method.iconName} 
                size={24} 
                color={method.iconColor} 
              />
            </View>
            
            <View style={styles.paymentMethodDetails}>
              <Text style={styles.methodName}>{method.name}</Text>
              {method.description && (
                <Text style={styles.methodDescription}>{method.description}</Text>
              )}
            </View>

            {/* Additional visual indicator for selected method */}
            {selectedPaymentMethod === method.id && (
              <View style={styles.selectedIndicator}>
                <Ionicons name="checkmark" size={16} color={Colors.background} />
              </View>
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderPayNowButton = () => (
    <View style={styles.payNowContainer}>
      <TouchableOpacity 
        style={[
          styles.payNowButton,
          !selectedPaymentMethod && styles.payNowButtonDisabled
        ]} 
        onPress={handlePayNow}
        disabled={!selectedPaymentMethod}
      >
        <Text style={[
          styles.payNowButtonText,
          !selectedPaymentMethod && styles.payNowButtonTextDisabled
        ]}>
          Pay Now
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderMealBoxBranding = () => (
    <View style={styles.brandingSection}>
      <Text style={styles.brandingText}>#MealBox!</Text>
      <Text style={styles.brandingSubtext}>Designed with ❤️</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      {renderHeader()}
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {renderOrderTotal()}
        {renderPaymentMethods()}
        {renderPayNowButton()}
        {renderMealBoxBranding()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    backgroundColor: Colors.background,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  backButton: {
    width: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    backgroundColor: '#FFF5F5',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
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
    flexGrow: 1,
  },
  orderTotalSection: {
    backgroundColor: Colors.card,
    marginHorizontal: ResponsiveUtils.getResponsivePadding(),
    marginTop: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    padding: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 32),
    alignItems: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  orderTotalLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.textSecondary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  orderTotalAmount: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(36, 40, 44, 48),
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  deliveryIncluded: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  paymentMethodsSection: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    marginTop: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 32),
  },
  sectionTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  paymentMethodCard: {
    backgroundColor: Colors.card,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    borderWidth: 2,
    borderColor: '#F0F0F0',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  selectedPaymentMethod: {
    borderColor: Colors.primary,
    backgroundColor: '#FFF8F8',
    shadowColor: Colors.primary,
    shadowOpacity: 0.15,
  },
  paymentMethodContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  radioButton: {
    width: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
    height: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
    borderRadius: ResponsiveUtils.getResponsiveSize(12, 13, 14, 15),
    borderWidth: 2,
    borderColor: '#DDD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  radioButtonSelected: {
    borderColor: Colors.primary,
  },
  radioButtonInner: {
    width: ResponsiveUtils.getResponsiveSize(12, 13, 14, 15),
    height: ResponsiveUtils.getResponsiveSize(12, 13, 14, 15),
    borderRadius: ResponsiveUtils.getResponsiveSize(6, 6.5, 7, 7.5),
    backgroundColor: Colors.primary,
  },
  paymentMethodIcon: {
    width: ResponsiveUtils.getResponsiveSize(56, 60, 64, 68),
    height: ResponsiveUtils.getResponsiveSize(56, 60, 64, 68),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paymentMethodDetails: {
    flex: 1,
  },
  methodName: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 19, 20, 21),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  methodDescription: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  selectedIndicator: {
    width: ResponsiveUtils.getResponsiveSize(28, 30, 32, 34),
    height: ResponsiveUtils.getResponsiveSize(28, 30, 32, 34),
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSize(14, 15, 16, 17),
    alignItems: 'center',
    justifyContent: 'center',
  },
  payNowContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    marginTop: ResponsiveUtils.getResponsiveSpacing(32, 36, 40, 44),
  },
  payNowButton: {
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(18, 20, 22, 24),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  payNowButtonDisabled: {
    backgroundColor: '#DDD',
  },
  payNowButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.background,
  },
  payNowButtonTextDisabled: {
    color: Colors.textSecondary,
  },
  brandingSection: {
    alignItems: 'center',
    marginTop: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
    paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  brandingText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30),
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  brandingSubtext: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
});

export default PaymentScreen;
