// // screens/OrderSuccessScreen.js
// import React, { useEffect, useRef } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   SafeAreaView,
//   StatusBar,
//   Animated,
//   Easing,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import ResponsiveUtils from '../utils/ResponsiveUtils';

// const OrderSuccessScreen = ({ navigation, route }) => {
//   const insets = useSafeAreaInsets();
  
//   // Animation references
//   const checkMarkScale = useRef(new Animated.Value(0)).current;
//   const checkMarkRotation = useRef(new Animated.Value(0)).current;
//   const fadeInAnim = useRef(new Animated.Value(0)).current;
//   const slideUpAnim = useRef(new Animated.Value(50)).current;
//   const buttonBounce = useRef(new Animated.Value(0.9)).current;
//   const circleScale = useRef(new Animated.Value(0)).current;
//   const sparkleOpacity = useRef(new Animated.Value(0)).current;

//   // Get order details from route params
//   const orderTotal = route?.params?.total || 740.00;
//   const paymentMethod = route?.params?.paymentMethod || 'UPI';

//   useEffect(() => {
//     startAnimations();
//   }, []);

//   const startAnimations = () => {
//     // Sequence of animations for success screen
//     Animated.sequence([
//       // First animate the circle
//       Animated.timing(circleScale, {
//         toValue: 1,
//         duration: 600,
//         easing: Easing.out(Easing.back(1.7)),
//         useNativeDriver: true,
//       }),
//       // Then animate checkmark
//       Animated.parallel([
//         Animated.timing(checkMarkScale, {
//           toValue: 1,
//           duration: 500,
//           easing: Easing.out(Easing.back(1.5)),
//           useNativeDriver: true,
//         }),
//         Animated.timing(checkMarkRotation, {
//           toValue: 360,
//           duration: 500,
//           easing: Easing.out(Easing.cubic),
//           useNativeDriver: true,
//         }),
//       ]),
//     ]).start(() => {
//       // Start other animations after checkmark appears
//       Animated.parallel([
//         Animated.timing(fadeInAnim, {
//           toValue: 1,
//           duration: 800,
//           useNativeDriver: true,
//         }),
//         Animated.timing(slideUpAnim, {
//           toValue: 0,
//           duration: 800,
//           easing: Easing.out(Easing.cubic),
//           useNativeDriver: true,
//         }),
//         Animated.spring(buttonBounce, {
//           toValue: 1,
//           friction: 3,
//           tension: 40,
//           useNativeDriver: true,
//         }),
//         // Sparkle effect
//         Animated.loop(
//           Animated.sequence([
//             Animated.timing(sparkleOpacity, {
//               toValue: 1,
//               duration: 1000,
//               useNativeDriver: true,
//             }),
//             Animated.timing(sparkleOpacity, {
//               toValue: 0.3,
//               duration: 1000,
//               useNativeDriver: true,
//             }),
//           ])
//         ),
//       ]).start();
//     });
//   };

//   const handleOrderStatus = () => {
//     // Navigate to order tracking or home
//     navigation.reset({
//       index: 0,
//       routes: [{ name: 'Home' }],
//     });
//   };

//   const handleContinueShopping = () => {
//     navigation.reset({
//       index: 0,
//       routes: [{ name: 'Home' }],
//     });
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
//       {/* Animated Background Sparkles */}
//       <Animated.View style={[styles.sparkleContainer, { opacity: sparkleOpacity }]}>
//         {[...Array(8)].map((_, index) => (
//           <View
//             key={index}
//             style={[
//               styles.sparkle,
//               {
//                 left: `${10 + (index * 10)}%`,
//                 top: `${20 + (index % 3) * 20}%`,
//               }
//             ]}
//           >
//             <Text style={styles.sparkleIcon}>✨</Text>
//           </View>
//         ))}
//       </Animated.View>

//       <View style={styles.content}>
//         {/* Success Icon with Animations */}
//         <View style={styles.successIconContainer}>
//           <Animated.View 
//             style={[
//               styles.successCircle,
//               {
//                 transform: [{ scale: circleScale }]
//               }
//             ]}
//           >
//             <Animated.View
//               style={[
//                 styles.checkMarkContainer,
//                 {
//                   transform: [
//                     { scale: checkMarkScale },
//                     { 
//                       rotate: checkMarkRotation.interpolate({
//                         inputRange: [0, 360],
//                         outputRange: ['0deg', '360deg'],
//                       })
//                     }
//                   ]
//                 }
//               ]}
//             >
//               <Text style={styles.checkMark}>✓</Text>
//             </Animated.View>
//           </Animated.View>
//         </View>

//         {/* Success Text with Slide Up Animation */}
//         <Animated.View 
//           style={[
//             styles.textContainer,
//             {
//               opacity: fadeInAnim,
//               transform: [{ translateY: slideUpAnim }]
//             }
//           ]}
//         >
//           <Text style={styles.thankYouText}>Thank You!</Text>
//           <Text style={styles.orderPlacedText}>Order Placed!!</Text>
          
//           <View style={styles.orderDetailsCard}>
//             <View style={styles.orderDetailRow}>
//               <Text style={styles.detailLabel}>Order Total:</Text>
//               <Text style={styles.detailValue}>₹{orderTotal.toFixed(2)}</Text>
//             </View>
//             <View style={styles.orderDetailRow}>
//               <Text style={styles.detailLabel}>Payment Method:</Text>
//               <Text style={styles.detailValue}>{paymentMethod}</Text>
//             </View>
//             <View style={styles.orderDetailRow}>
//               <Text style={styles.detailLabel}>Delivery Time:</Text>
//               <Text style={styles.detailValue}>25-30 mins</Text>
//             </View>
//           </View>
//         </Animated.View>

//         {/* Animated Buttons */}
//         <Animated.View 
//           style={[
//             styles.buttonContainer,
//             {
//               opacity: fadeInAnim,
//               transform: [{ scale: buttonBounce }]
//             }
//           ]}
//         >
//           <TouchableOpacity 
//             style={styles.orderStatusButton} 
//             onPress={handleOrderStatus}
//           >
//             <Text style={styles.orderStatusButtonText}>Check Order Status</Text>
//           </TouchableOpacity>

//           <TouchableOpacity 
//             style={styles.continueShoppingButton} 
//             onPress={handleContinueShopping}
//           >
//             <Text style={styles.continueShoppingButtonText}>Continue Shopping</Text>
//           </TouchableOpacity>
//         </Animated.View>

//         {/* Branding */}
//         <Animated.View 
//           style={[
//             styles.brandingSection,
//             { opacity: fadeInAnim }
//           ]}
//         >
//           <Text style={styles.brandingText}>#MealBox!</Text>
//           <Text style={styles.brandingSubtext}>Thank you for choosing us! 🍽️</Text>
//         </Animated.View>
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.background,
//   },
//   sparkleContainer: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     zIndex: 1,
//   },
//   sparkle: {
//     position: 'absolute',
//   },
//   sparkleIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
//     color: '#FFD700',
//   },
//   content: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     zIndex: 2,
//   },
//   successIconContainer: {
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
//   },
//   successCircle: {
//     width: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
//     height: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
//     borderRadius: ResponsiveUtils.getResponsiveSize(60, 65, 70, 75),
//     backgroundColor: '#E8F5E8',
//     borderWidth: 4,
//     borderColor: '#4CAF50',
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 8 },
//     shadowOpacity: 0.2,
//     shadowRadius: 16,
//     elevation: 8,
//   },
//   checkMarkContainer: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   checkMark: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(50, 55, 60, 65),
//     color: '#4CAF50',
//     fontWeight: 'bold',
//   },
//   textContainer: {
//     alignItems: 'center',
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
//   },
//   thankYouText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(28, 32, 36, 40),
//     fontWeight: 'bold',
//     color: Colors.primary,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     textAlign: 'center',
//   },
//   orderPlacedText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//     fontWeight: '600',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
//     textAlign: 'center',
//   },
//   orderDetailsCard: {
//     backgroundColor: Colors.card,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 4,
//     minWidth: ResponsiveUtils.getResponsiveSize(280, 300, 320, 340),
//   },
//   orderDetailRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//   },
//   detailLabel: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.textSecondary,
//     fontWeight: '500',
//   },
//   detailValue: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.text,
//     fontWeight: '600',
//   },
//   buttonContainer: {
//     width: '100%',
//     alignItems: 'center',
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(30, 34, 38, 42),
//   },
//   orderStatusButton: {
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
//     paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(32, 36, 40, 44),
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.2,
//     shadowRadius: 8,
//     elevation: 6,
//     minWidth: ResponsiveUtils.getResponsiveSize(200, 220, 240, 260),
//   },
//   orderStatusButtonText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     fontWeight: 'bold',
//     color: Colors.background,
//     textAlign: 'center',
//   },
//   continueShoppingButton: {
//     backgroundColor: 'transparent',
//     borderWidth: 2,
//     borderColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
//     paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(32, 36, 40, 44),
//     minWidth: ResponsiveUtils.getResponsiveSize(200, 220, 240, 260),
//   },
//   continueShoppingButtonText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     fontWeight: 'bold',
//     color: Colors.primary,
//     textAlign: 'center',
//   },
//   brandingSection: {
//     alignItems: 'center',
//   },
//   brandingText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30),
//     fontWeight: 'bold',
//     color: Colors.primary,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
//   },
//   brandingSubtext: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.textSecondary,
//     textAlign: 'center',
//     fontStyle: 'italic',
//   },
// });

// export default OrderSuccessScreen;
// screens/OrderSuccessScreen.js
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  Easing,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';

const OrderSuccessScreen = ({ navigation, route }) => {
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
  const orderTotal = route?.params?.total || 740.00;
  const paymentMethod = route?.params?.paymentMethod || 'UPI';

  useEffect(() => {
    startAnimations();
  }, []);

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

  const handleOrderStatus = () => {
    // Navigate to order status screen with order details
    navigation.navigate('OrderStatus', {
      orderId: '#MB0001',
      orderDate: 'May 26, 2025'
    });
  };

  const handleContinueShopping = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'Home' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      {/* Animated Background Sparkles */}
      <Animated.View style={[styles.sparkleContainer, { opacity: sparkleOpacity }]}>
        {[...Array(8)].map((_, index) => (
          <View
            key={index}
            style={[
              styles.sparkle,
              {
                left: `${10 + (index * 10)}%`,
                top: `${20 + (index % 3) * 20}%`,
              }
            ]}
          >
            <Text style={styles.sparkleIcon}>✨</Text>
          </View>
        ))}
      </Animated.View>

      <View style={styles.content}>
        {/* Success Icon with Animations */}
        <View style={styles.successIconContainer}>
          <Animated.View 
            style={[
              styles.successCircle,
              {
                transform: [{ scale: circleScale }]
              }
            ]}
          >
            <Animated.View
              style={[
                styles.checkMarkContainer,
                {
                  transform: [
                    { scale: checkMarkScale },
                    { 
                      rotate: checkMarkRotation.interpolate({
                        inputRange: [0, 360],
                        outputRange: ['0deg', '360deg'],
                      })
                    }
                  ]
                }
              ]}
            >
              <Text style={styles.checkMark}>✓</Text>
            </Animated.View>
          </Animated.View>
        </View>

        {/* Success Text with Slide Up Animation */}
        <Animated.View 
          style={[
            styles.textContainer,
            {
              opacity: fadeInAnim,
              transform: [{ translateY: slideUpAnim }]
            }
          ]}
        >
          <Text style={styles.thankYouText}>Thank You!</Text>
          <Text style={styles.orderPlacedText}>Order Placed!!</Text>
          
          <View style={styles.orderDetailsCard}>
            <View style={styles.orderDetailRow}>
              <Text style={styles.detailLabel}>Order Total:</Text>
              <Text style={styles.detailValue}>₹{orderTotal.toFixed(2)}</Text>
            </View>
            <View style={styles.orderDetailRow}>
              <Text style={styles.detailLabel}>Payment Method:</Text>
              <Text style={styles.detailValue}>{paymentMethod}</Text>
            </View>
            <View style={styles.orderDetailRow}>
              <Text style={styles.detailLabel}>Delivery Time:</Text>
              <Text style={styles.detailValue}>25-30 mins</Text>
            </View>
          </View>
        </Animated.View>

        {/* Animated Buttons */}
        <Animated.View 
          style={[
            styles.buttonContainer,
            {
              opacity: fadeInAnim,
              transform: [{ scale: buttonBounce }]
            }
          ]}
        >
          <TouchableOpacity 
            style={styles.orderStatusButton} 
            onPress={handleOrderStatus}
          >
            <Text style={styles.orderStatusButtonText}>Check Order Status</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.continueShoppingButton} 
            onPress={handleContinueShopping}
          >
            <Text style={styles.continueShoppingButtonText}>Continue Shopping</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Branding */}
        <Animated.View 
          style={[
            styles.brandingSection,
            { opacity: fadeInAnim }
          ]}
        >
          <Text style={styles.brandingText}>#MealBox!</Text>
          <Text style={styles.brandingSubtext}>Thank you for choosing us! 🍽️</Text>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  sparkleContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1,
  },
  sparkle: {
    position: 'absolute',
  },
  sparkleIcon: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
    color: '#FFD700',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    zIndex: 2,
  },
  successIconContainer: {
    marginBottom: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
  },
  successCircle: {
    width: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
    height: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
    borderRadius: ResponsiveUtils.getResponsiveSize(60, 65, 70, 75),
    backgroundColor: '#E8F5E8',
    borderWidth: 4,
    borderColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  checkMarkContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(50, 55, 60, 65),
    color: '#4CAF50',
    fontWeight: 'bold',
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
  },
  thankYouText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(28, 32, 36, 40),
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    textAlign: 'center',
  },
  orderPlacedText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
    textAlign: 'center',
  },
  orderDetailsCard: {
    backgroundColor: Colors.card,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    minWidth: ResponsiveUtils.getResponsiveSize(280, 300, 320, 340),
  },
  orderDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  detailLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.text,
    fontWeight: '600',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(30, 34, 38, 42),
  },
  orderStatusButton: {
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(32, 36, 40, 44),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
    minWidth: ResponsiveUtils.getResponsiveSize(200, 220, 240, 260),
  },
  orderStatusButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.background,
    textAlign: 'center',
  },
  continueShoppingButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(32, 36, 40, 44),
    minWidth: ResponsiveUtils.getResponsiveSize(200, 220, 240, 260),
  },
  continueShoppingButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.primary,
    textAlign: 'center',
  },
  brandingSection: {
    alignItems: 'center',
  },
  brandingText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30),
    fontWeight: 'bold',
    color: Colors.primary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  brandingSubtext: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default OrderSuccessScreen;
