// // screens/OrderStatusScreen.js
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   StatusBar,
//   Animated,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { Colors } from '../constants/Colors';
// import ResponsiveUtils from '../utils/ResponsiveUtils';

// const OrderStatusScreen = ({ navigation, route }) => {
//   const insets = useSafeAreaInsets();
//   const [currentStatus, setCurrentStatus] = useState('out_for_delivery');
  
//   // Animation values
//   const progressAnim = React.useRef(new Animated.Value(0.6)).current;
//   const fadeInAnim = React.useRef(new Animated.Value(0)).current;
//   const slideInAnim = React.useRef(new Animated.Value(30)).current;
  
//   // Get order details from route params
//   const orderId = route?.params?.orderId || '#MB0001';
//   const orderDate = route?.params?.orderDate || 'May 26, 2025';

//   const orderStatuses = [
//     {
//       id: 'confirmed',
//       title: 'Order Confirmed',
//       time: 'May 26, 10:30 AM',
//       description: 'Your order has been received and confirmed.',
//       completed: true,
//       iconName: 'checkmark-circle',
//       color: '#4CAF50'
//     },
//     {
//       id: 'packed',
//       title: 'Order Packed',
//       time: 'May 26, 10:40 AM',
//       description: 'Your meat products have been carefully packed.',
//       completed: true,
//       iconName: 'cube',
//       color: '#FF9800'
//     },
//     {
//       id: 'out_for_delivery',
//       title: 'Out for Delivery',
//       time: 'May 26, 10:50 AM',
//       description: 'Your order is on the way to your location.',
//       completed: true,
//       iconName: 'car',
//       color: '#2196F3'
//     },
//     {
//       id: 'delivered',
//       title: 'Delivered',
//       time: 'Pending',
//       description: 'Your order will be delivered to your doorstep.',
//       completed: false,
//       iconName: 'home',
//       color: '#9E9E9E'
//     }
//   ];

//   const deliveryPartner = {
//     name: 'Sai Kumar Nimma',
//     rating: 4.8,
//     phone: '+91 98765 43210'
//   };

//   useEffect(() => {
//     // Start animations
//     Animated.parallel([
//       Animated.timing(fadeInAnim, {
//         toValue: 1,
//         duration: 800,
//         useNativeDriver: true,
//       }),
//       Animated.timing(slideInAnim, {
//         toValue: 0,
//         duration: 800,
//         useNativeDriver: true,
//       }),
//       Animated.timing(progressAnim, {
//         toValue: 0.75, // 75% complete (3 out of 4 steps)
//         duration: 1200,
//         useNativeDriver: false,
//       }),
//     ]).start();
//   }, []);

//   const handleBackPress = () => {
//     navigation.goBack();
//   };

//   const handleCallDeliveryPartner = () => {
//     console.log('Calling delivery partner...');
//   };

//   const handleWhatsAppDeliveryPartner = () => {
//     console.log('Opening WhatsApp...');
//   };

//   const renderHeader = () => (
//     <Animated.View 
//       style={[
//         styles.header, 
//         { 
//           paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16),
//           opacity: fadeInAnim,
//           transform: [{ translateY: slideInAnim }]
//         }
//       ]}
//     >
//       <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
//         <Ionicons name="chevron-back" size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} color={Colors.primary} />
//       </TouchableOpacity>
//       <View style={styles.headerContent}>
//         <Text style={styles.headerTitle}>Order Status</Text>
//         <Text style={styles.orderId}>{orderId}</Text>
//       </View>
//       <View style={styles.headerRight}>
//         <Text style={styles.orderDateLabel}>Order Date</Text>
//         <Text style={styles.orderDate}>{orderDate}</Text>
//       </View>
//     </Animated.View>
//   );

//   const renderProgressBar = () => (
//     <Animated.View 
//       style={[
//         styles.progressBarContainer,
//         { opacity: fadeInAnim }
//       ]}
//     >
//       <View style={styles.progressBarBackground}>
//         <Animated.View 
//           style={[
//             styles.progressBarFill,
//             { 
//               width: progressAnim.interpolate({
//                 inputRange: [0, 1],
//                 outputRange: ['0%', '100%'],
//               })
//             }
//           ]} 
//         />
//       </View>
//       <Text style={styles.progressText}>75% Complete</Text>
//     </Animated.View>
//   );

//   const renderEstimatedDelivery = () => (
//     <Animated.View 
//       style={[
//         styles.estimatedDeliveryContainer,
//         { 
//           opacity: fadeInAnim,
//           transform: [{ translateY: slideInAnim }]
//         }
//       ]}
//     >
//       <View style={styles.deliveryCard}>
//         <View style={styles.deliveryIconContainer}>
//           <Ionicons name="car-sport" size={ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30)} color="#2196F3" />
//         </View>
//         <View style={styles.deliveryTextContainer}>
//           <Text style={styles.estimatedDeliveryLabel}>Estimated Delivery</Text>
//           <Text style={styles.estimatedDeliveryTime}>Today, 10:30 AM - 11:00 AM</Text>
//         </View>
//         <View style={styles.deliveryStatus}>
//           <View style={styles.statusDot} />
//           <Text style={styles.statusText}>On Track</Text>
//         </View>
//       </View>
//     </Animated.View>
//   );

//   const renderOrderStatus = () => (
//     <Animated.View 
//       style={[
//         styles.orderStatusContainer,
//         { 
//           opacity: fadeInAnim,
//           transform: [{ translateY: slideInAnim }]
//         }
//       ]}
//     >
//       <Text style={styles.sectionTitle}>Order Journey</Text>
      
//       {orderStatuses.map((status, index) => (
//         <View key={status.id} style={styles.statusRow}>
//           <View style={styles.statusIconContainer}>
//             <View style={[
//               styles.statusIcon,
//               { backgroundColor: status.completed ? status.color : '#F0F0F0' }
//             ]}>
//               <Ionicons 
//                 name={status.completed ? 'checkmark' : status.iconName}
//                 size={ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22)}
//                 color={status.completed ? '#FFFFFF' : '#9E9E9E'}
//               />
//             </View>
//             {index < orderStatuses.length - 1 && (
//               <View style={[
//                 styles.statusLine,
//                 { backgroundColor: status.completed ? status.color : '#F0F0F0' }
//               ]} />
//             )}
//           </View>
          
//           <View style={styles.statusContent}>
//             <View style={styles.statusHeader}>
//               <Text style={[
//                 styles.statusTitle,
//                 { color: status.completed ? Colors.text : Colors.textSecondary }
//               ]}>
//                 {status.title}
//               </Text>
//               <Text style={styles.statusTime}>{status.time}</Text>
//             </View>
//             <Text style={styles.statusDescription}>{status.description}</Text>
//           </View>
//         </View>
//       ))}
//     </Animated.View>
//   );

//   const renderDeliveryPartner = () => (
//     <Animated.View 
//       style={[
//         styles.deliveryPartnerContainer,
//         { 
//           opacity: fadeInAnim,
//           transform: [{ translateY: slideInAnim }]
//         }
//       ]}
//     >
//       <Text style={styles.sectionTitle}>Delivery Partner</Text>
//       <View style={styles.deliveryPartnerCard}>
//         <View style={styles.partnerInfo}>
//           <View style={styles.partnerAvatar}>
//             <Ionicons 
//               name="person" 
//               size={ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30)} 
//               color={Colors.primary} 
//             />
//           </View>
//           <View style={styles.partnerDetails}>
//             <Text style={styles.partnerName}>{deliveryPartner.name}</Text>
//             <View style={styles.partnerRating}>
//               <Ionicons 
//                 name="star" 
//                 size={ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17)} 
//                 color="#FFD700" 
//               />
//               <Text style={styles.ratingText}>{deliveryPartner.rating}</Text>
//               <Text style={styles.partnerPhone}>• {deliveryPartner.phone}</Text>
//             </View>
//           </View>
//         </View>
        
//         <View style={styles.contactButtons}>
//           <TouchableOpacity style={styles.callButton} onPress={handleCallDeliveryPartner}>
//             <Ionicons 
//               name="call" 
//               size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} 
//               color="#2196F3" 
//             />
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.whatsappButton} onPress={handleWhatsAppDeliveryPartner}>
//             <Ionicons 
//               name="chatbubble-ellipses" 
//               size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} 
//               color="#4CAF50" 
//             />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Animated.View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
//       {renderHeader()}
//       {renderProgressBar()}
//       {renderEstimatedDelivery()}
      
//       <ScrollView
//         style={styles.scrollView}
//         contentContainerStyle={[
//           styles.scrollContent,
//           { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
//         ]}
//         showsVerticalScrollIndicator={false}
//       >
//         {renderOrderStatus()}
//         {renderDeliveryPartner()}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F8F9FE',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     backgroundColor: '#F8F9FE',
//   },
//   backButton: {
//     width: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
//     height: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
//     backgroundColor: Colors.background,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   headerContent: {
//     flex: 1,
//     alignItems: 'center',
//   },
//   headerTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//     fontWeight: 'bold',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
//   },
//   orderId: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.primary,
//     fontWeight: '600',
//   },
//   headerRight: {
//     alignItems: 'flex-end',
//   },
//   orderDateLabel: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//   },
//   orderDate: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     fontWeight: '600',
//     color: Colors.text,
//   },
//   progressBarContainer: {
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   progressBarBackground: {
//     height: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//     backgroundColor: '#E8E8E8',
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(3, 4, 5, 6),
//     overflow: 'hidden',
//   },
//   progressBarFill: {
//     height: '100%',
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(3, 4, 5, 6),
//   },
//   progressText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//     textAlign: 'center',
//     marginTop: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     fontWeight: '500',
//   },
//   estimatedDeliveryContainer: {
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   deliveryCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: Colors.background,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 12,
//     elevation: 4,
//   },
//   deliveryIconContainer: {
//     width: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     height: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     backgroundColor: '#E3F2FD',
//     borderRadius: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//   },
//   deliveryTextContainer: {
//     flex: 1,
//   },
//   estimatedDeliveryLabel: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     fontWeight: '600',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
//   },
//   estimatedDeliveryTime: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.textSecondary,
//   },
//   deliveryStatus: {
//     alignItems: 'center',
//   },
//   statusDot: {
//     width: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
//     height: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
//     backgroundColor: '#4CAF50',
//     borderRadius: ResponsiveUtils.getResponsiveSize(4, 5, 6, 7),
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
//   },
//   statusText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: '#4CAF50',
//     fontWeight: '600',
//   },
//   scrollView: {
//     flex: 1,
//   },
//   scrollContent: {
//     flexGrow: 1,
//   },
//   orderStatusContainer: {
//     backgroundColor: Colors.background,
//     borderTopLeftRadius: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//     borderTopRightRadius: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     paddingTop: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//     paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: -2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 5,
//   },
//   sectionTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//     fontWeight: 'bold',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//   },
//   statusRow: {
//     flexDirection: 'row',
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//   },
//   statusIconContainer: {
//     alignItems: 'center',
//     marginRight: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
//   },
//   statusIcon: {
//     width: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     height: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     borderRadius: ResponsiveUtils.getResponsiveSize(18, 20, 22, 24),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   statusLine: {
//     width: 3,
//     height: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
//     marginTop: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(1.5, 2, 2.5, 3),
//   },
//   statusContent: {
//     flex: 1,
//   },
//   statusHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//   },
//   statusTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     fontWeight: '600',
//     flex: 1,
//   },
//   statusTime: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//     fontWeight: '500',
//   },
//   statusDescription: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.textSecondary,
//     lineHeight: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//   },
//   deliveryPartnerContainer: {
//     backgroundColor: Colors.background,
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   deliveryPartnerCard: {
//     backgroundColor: '#F8F9FE',
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderWidth: 1,
//     borderColor: '#E8E8E8',
//   },
//   partnerInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//   },
//   partnerAvatar: {
//     width: ResponsiveUtils.getResponsiveSize(56, 60, 64, 68),
//     height: ResponsiveUtils.getResponsiveSize(56, 60, 64, 68),
//     backgroundColor: Colors.background,
//     borderRadius: ResponsiveUtils.getResponsiveSize(28, 30, 32, 34),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   partnerDetails: {
//     flex: 1,
//   },
//   partnerName: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     fontWeight: '600',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//   },
//   partnerRating: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   ratingText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     fontWeight: '600',
//     color: Colors.text,
//     marginLeft: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
//   },
//   partnerPhone: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//   },
//   contactButtons: {
//     flexDirection: 'row',
//     gap: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//   },
//   callButton: {
//     width: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     height: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     backgroundColor: '#E3F2FD',
//     borderRadius: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#2196F3',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   whatsappButton: {
//     width: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     height: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     backgroundColor: '#E8F5E8',
//     borderRadius: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#4CAF50',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 3,
//   },
// });

// export default OrderStatusScreen;

// screens/OrderStatusScreen.js
// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   StatusBar,
//   Animated,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import Ionicons from 'react-native-vector-icons/Ionicons';
// import { Colors } from '../constants/Colors';
// import ResponsiveUtils from '../utils/ResponsiveUtils';

// const OrderStatusScreen = ({ navigation, route }) => {
//   const insets = useSafeAreaInsets();
//   const [currentStatus, setCurrentStatus] = useState('out_for_delivery');
  
//   // Animation values
//   const progressAnim = React.useRef(new Animated.Value(0.6)).current;
//   const fadeInAnim = React.useRef(new Animated.Value(0)).current;
//   const slideInAnim = React.useRef(new Animated.Value(30)).current;
  
//   // Get order details from route params
//   const orderId = route?.params?.orderId || '#MB0001';
//   const orderDate = route?.params?.orderDate || 'May 26, 2025';

//   const orderStatuses = [
//     {
//       id: 'confirmed',
//       title: 'Order Confirmed',
//       time: 'May 26, 10:30 AM',
//       description: 'Your order has been received and confirmed.',
//       completed: true,
//       iconName: 'checkmark-circle',
//       color: '#4CAF50'
//     },
//     {
//       id: 'packed',
//       title: 'Order Packed',
//       time: 'May 26, 10:40 AM',
//       description: 'Your meat products have been carefully packed.',
//       completed: true,
//       iconName: 'cube',
//       color: '#FF9800'
//     },
//     {
//       id: 'out_for_delivery',
//       title: 'Out for Delivery',
//       time: 'May 26, 10:50 AM',
//       description: 'Your order is on the way to your location.',
//       completed: true,
//       iconName: 'car',
//       color: '#2196F3'
//     },
//     {
//       id: 'delivered',
//       title: 'Delivered',
//       time: 'Pending',
//       description: 'Your order will be delivered to your doorstep.',
//       completed: false,
//       iconName: 'home',
//       color: '#9E9E9E'
//     }
//   ];

//   const deliveryPartner = {
//     name: 'Sai Kumar Nimma',
//     rating: 4.8,
//     phone: '+91 98765 43210'
//   };

//   useEffect(() => {
//     // Start animations
//     Animated.parallel([
//       Animated.timing(fadeInAnim, {
//         toValue: 1,
//         duration: 800,
//         useNativeDriver: true,
//       }),
//       Animated.timing(slideInAnim, {
//         toValue: 0,
//         duration: 800,
//         useNativeDriver: true,
//       }),
//       Animated.timing(progressAnim, {
//         toValue: 0.75, // 75% complete (3 out of 4 steps)
//         duration: 1200,
//         useNativeDriver: false,
//       }),
//     ]).start();
//   }, []);

//   const handleBackPress = () => {
//     navigation.goBack();
//   };

//   const handleCallDeliveryPartner = () => {
//     console.log('Calling delivery partner...');
//   };

//   const handleWhatsAppDeliveryPartner = () => {
//     console.log('Opening WhatsApp...');
//   };

//   const renderHeader = () => (
//     <Animated.View 
//       style={[
//         styles.header, 
//         { 
//           paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16),
//           opacity: fadeInAnim,
//           transform: [{ translateY: slideInAnim }]
//         }
//       ]}
//     >
//       <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
//         <Ionicons name="chevron-back" size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} color={Colors.primary} />
//       </TouchableOpacity>
//       <View style={styles.headerContent}>
//         <Text style={styles.headerTitle}>Order Status</Text>
//         <Text style={styles.orderId}>{orderId}</Text>
//       </View>
//       <View style={styles.headerRight}>
//         <Text style={styles.orderDateLabel}>Order Date</Text>
//         <Text style={styles.orderDate}>{orderDate}</Text>
//       </View>
//     </Animated.View>
//   );

//   const renderProgressBar = () => (
//     <Animated.View 
//       style={[
//         styles.progressBarContainer,
//         { opacity: fadeInAnim }
//       ]}
//     >
//       <View style={styles.progressBarBackground}>
//         <Animated.View 
//           style={[
//             styles.progressBarFill,
//             { 
//               width: progressAnim.interpolate({
//                 inputRange: [0, 1],
//                 outputRange: ['0%', '100%'],
//               })
//             }
//           ]} 
//         />
//       </View>
//       <Text style={styles.progressText}>75% Complete</Text>
//     </Animated.View>
//   );

//   const renderEstimatedDelivery = () => (
//     <Animated.View 
//       style={[
//         styles.estimatedDeliveryContainer,
//         { 
//           opacity: fadeInAnim,
//           transform: [{ translateY: slideInAnim }]
//         }
//       ]}
//     >
//       <View style={styles.deliveryCard}>
//         <View style={styles.deliveryIconContainer}>
//           <Ionicons name="car-sport" size={ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30)} color="#2196F3" />
//         </View>
//         <View style={styles.deliveryTextContainer}>
//           <Text style={styles.estimatedDeliveryLabel}>Estimated Delivery</Text>
//           <Text style={styles.estimatedDeliveryTime}>Today, 10:30 AM - 11:00 AM</Text>
//         </View>
//         <View style={styles.deliveryStatus}>
//           <View style={styles.statusDot} />
//           <Text style={styles.statusText}>On Track</Text>
//         </View>
//       </View>
//     </Animated.View>
//   );

//   const renderOrderStatus = () => (
//     <Animated.View 
//       style={[
//         styles.orderStatusContainer,
//         { 
//           opacity: fadeInAnim,
//           transform: [{ translateY: slideInAnim }]
//         }
//       ]}
//     >
//       <Text style={styles.sectionTitle}>Order Journey</Text>
      
//       {orderStatuses.map((status, index) => (
//         <View key={status.id} style={styles.statusRow}>
//           <View style={styles.statusIconContainer}>
//             <View style={[
//               styles.statusIcon,
//               { backgroundColor: status.completed ? status.color : '#F0F0F0' }
//             ]}>
//               <Ionicons 
//                 name={status.completed ? 'checkmark' : status.iconName}
//                 size={ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22)}
//                 color={status.completed ? '#FFFFFF' : '#9E9E9E'}
//               />
//             </View>
//             {index < orderStatuses.length - 1 && (
//               <View style={[
//                 styles.statusLine,
//                 { backgroundColor: status.completed ? status.color : '#F0F0F0' }
//               ]} />
//             )}
//           </View>
          
//           <View style={styles.statusContent}>
//             <View style={styles.statusHeader}>
//               <Text style={[
//                 styles.statusTitle,
//                 { color: status.completed ? Colors.text : Colors.textSecondary }
//               ]}>
//                 {status.title}
//               </Text>
//               <Text style={styles.statusTime}>{status.time}</Text>
//             </View>
//             <Text style={styles.statusDescription}>{status.description}</Text>
//           </View>
//         </View>
//       ))}
//     </Animated.View>
//   );

//   const renderDeliveryPartner = () => (
//     <Animated.View 
//       style={[
//         styles.deliveryPartnerContainer,
//         { 
//           opacity: fadeInAnim,
//           transform: [{ translateY: slideInAnim }]
//         }
//       ]}
//     >
//       <Text style={styles.sectionTitle}>Delivery Partner</Text>
//       <View style={styles.deliveryPartnerCard}>
//         <View style={styles.partnerInfo}>
//           <View style={styles.partnerAvatar}>
//             <Ionicons 
//               name="person" 
//               size={ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30)} 
//               color={Colors.primary} 
//             />
//           </View>
//           <View style={styles.partnerDetails}>
//             <Text style={styles.partnerName} numberOfLines={1} ellipsizeMode="tail">
//               {deliveryPartner.name}
//             </Text>
//             <View style={styles.partnerRatingRow}>
//               <View style={styles.partnerRating}>
//                 <Ionicons 
//                   name="star" 
//                   size={ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17)} 
//                   color="#FFD700" 
//                 />
//                 <Text style={styles.ratingText}>{deliveryPartner.rating}</Text>
//               </View>
//               <Text style={styles.partnerPhone} numberOfLines={1} ellipsizeMode="middle">
//                 {deliveryPartner.phone}
//               </Text>
//             </View>
//           </View>
//         </View>
        
//         <View style={styles.contactButtons}>
//           <TouchableOpacity style={styles.callButton} onPress={handleCallDeliveryPartner}>
//             <Ionicons 
//               name="call" 
//               size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} 
//               color="#2196F3" 
//             />
//           </TouchableOpacity>
//           <TouchableOpacity style={styles.whatsappButton} onPress={handleWhatsAppDeliveryPartner}>
//             <Ionicons 
//               name="chatbubble-ellipses" 
//               size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} 
//               color="#4CAF50" 
//             />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Animated.View>
//   );

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
//       {renderHeader()}
//       {renderProgressBar()}
//       {renderEstimatedDelivery()}
      
//       <ScrollView
//         style={styles.scrollView}
//         contentContainerStyle={[
//           styles.scrollContent,
//           { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
//         ]}
//         showsVerticalScrollIndicator={false}
//       >
//         {renderOrderStatus()}
//         {renderDeliveryPartner()}
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#F8F9FE',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     backgroundColor: '#F8F9FE',
//   },
//   backButton: {
//     width: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
//     height: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
//     backgroundColor: Colors.background,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   headerContent: {
//     flex: 1,
//     alignItems: 'center',
//   },
//   headerTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//     fontWeight: 'bold',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
//   },
//   orderId: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.primary,
//     fontWeight: '600',
//   },
//   headerRight: {
//     alignItems: 'flex-end',
//     minWidth: ResponsiveUtils.getResponsiveSize(80, 90, 100, 110),
//   },
//   orderDateLabel: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//   },
//   orderDate: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     fontWeight: '600',
//     color: Colors.text,
//   },
//   progressBarContainer: {
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   progressBarBackground: {
//     height: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//     backgroundColor: '#E8E8E8',
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(3, 4, 5, 6),
//     overflow: 'hidden',
//   },
//   progressBarFill: {
//     height: '100%',
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(3, 4, 5, 6),
//   },
//   progressText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//     textAlign: 'center',
//     marginTop: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     fontWeight: '500',
//   },
//   estimatedDeliveryContainer: {
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   deliveryCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: Colors.background,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.1,
//     shadowRadius: 12,
//     elevation: 4,
//   },
//   deliveryIconContainer: {
//     width: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     height: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
//     backgroundColor: '#E3F2FD',
//     borderRadius: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//   },
//   deliveryTextContainer: {
//     flex: 1,
//   },
//   estimatedDeliveryLabel: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     fontWeight: '600',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
//   },
//   estimatedDeliveryTime: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.textSecondary,
//   },
//   deliveryStatus: {
//     alignItems: 'center',
//   },
//   statusDot: {
//     width: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
//     height: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
//     backgroundColor: '#4CAF50',
//     borderRadius: ResponsiveUtils.getResponsiveSize(4, 5, 6, 7),
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
//   },
//   statusText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: '#4CAF50',
//     fontWeight: '600',
//   },
//   scrollView: {
//     flex: 1,
//   },
//   scrollContent: {
//     flexGrow: 1,
//   },
//   orderStatusContainer: {
//     backgroundColor: Colors.background,
//     borderTopLeftRadius: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//     borderTopRightRadius: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     paddingTop: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//     paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: -2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 5,
//   },
//   sectionTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//     fontWeight: 'bold',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//   },
//   statusRow: {
//     flexDirection: 'row',
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
//   },
//   statusIconContainer: {
//     alignItems: 'center',
//     marginRight: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
//   },
//   statusIcon: {
//     width: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     height: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     borderRadius: ResponsiveUtils.getResponsiveSize(18, 20, 22, 24),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   statusLine: {
//     width: 3,
//     height: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
//     marginTop: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(1.5, 2, 2.5, 3),
//   },
//   statusContent: {
//     flex: 1,
//   },
//   statusHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//   },
//   statusTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     fontWeight: '600',
//     flex: 1,
//   },
//   statusTime: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//     fontWeight: '500',
//   },
//   statusDescription: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.textSecondary,
//     lineHeight: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//   },
//   deliveryPartnerContainer: {
//     backgroundColor: Colors.background,
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   deliveryPartnerCard: {
//     backgroundColor: '#F8F9FE',
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     padding: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     borderWidth: 1,
//     borderColor: '#E8E8E8',
//     minHeight: ResponsiveUtils.getResponsiveSize(80, 85, 90, 95),
//   },
//   partnerInfo: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     flex: 1,
//     minWidth: 0, // This is crucial for text wrapping
//   },
//   partnerAvatar: {
//     width: ResponsiveUtils.getResponsiveSize(56, 60, 64, 68),
//     height: ResponsiveUtils.getResponsiveSize(56, 60, 64, 68),
//     backgroundColor: Colors.background,
//     borderRadius: ResponsiveUtils.getResponsiveSize(28, 30, 32, 34),
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 2,
//     flexShrink: 0, // Prevent avatar from shrinking
//   },
//   partnerDetails: {
//     flex: 1,
//     minWidth: 0, // This is crucial for text wrapping
//     marginRight: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//   },
//   partnerName: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     fontWeight: '600',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
//     flexShrink: 1, // Allow text to shrink
//   },
//   partnerRatingRow: {
//     flexDirection: 'column',
//     alignItems: 'flex-start',
//   },
//   partnerRating: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
//   },
//   ratingText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     fontWeight: '600',
//     color: Colors.text,
//     marginLeft: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
//   },
//   partnerPhone: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
//     color: Colors.textSecondary,
//     flexShrink: 1, // Allow phone number to shrink
//   },
//   contactButtons: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     flexShrink: 0, // Prevent buttons from shrinking
//   },
//   callButton: {
//     width: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
//     height: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
//     backgroundColor: '#E3F2FD',
//     borderRadius: ResponsiveUtils.getResponsiveSize(22, 24, 26, 28),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#2196F3',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   whatsappButton: {
//     width: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
//     height: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
//     backgroundColor: '#E8F5E8',
//     borderRadius: ResponsiveUtils.getResponsiveSize(22, 24, 26, 28),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: '#4CAF50',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 3,
//   },
// });

// export default OrderStatusScreen;
// screens/OrderStatusScreen.js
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
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';

const OrderStatusScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const [currentStatus, setCurrentStatus] = useState('out_for_delivery');
  
  // Animation values
  const progressAnim = React.useRef(new Animated.Value(0.6)).current;
  const fadeInAnim = React.useRef(new Animated.Value(0)).current;
  const slideInAnim = React.useRef(new Animated.Value(30)).current;
  
  // Get order details from route params
  const orderId = route?.params?.orderId || '#MB0001';
  const orderDate = route?.params?.orderDate || 'May 26, 2025';

  const orderStatuses = [
    {
      id: 'confirmed',
      title: 'Order Confirmed',
      time: 'May 26, 10:30 AM',
      description: 'Your order has been received and confirmed.',
      completed: true,
      iconName: 'checkmark-circle',
      color: '#4CAF50'
    },
    {
      id: 'packed',
      title: 'Order Packed',
      time: 'May 26, 10:40 AM',
      description: 'Your meat products have been carefully packed.',
      completed: true,
      iconName: 'cube',
      color: '#FF9800'
    },
    {
      id: 'out_for_delivery',
      title: 'Out for Delivery',
      time: 'May 26, 10:50 AM',
      description: 'Your order is on the way to your location.',
      completed: true,
      iconName: 'car',
      color: '#2196F3'
    },
    {
      id: 'delivered',
      title: 'Delivered',
      time: 'Pending',
      description: 'Your order will be delivered to your doorstep.',
      completed: false,
      iconName: 'home',
      color: '#9E9E9E'
    }
  ];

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
        toValue: 0.75, // 75% complete (3 out of 4 steps)
        duration: 1200,
        useNativeDriver: false,
      }),
    ]).start();
  }, []);

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleCallDeliveryPartner = () => {
    console.log('Calling delivery partner...');
  };

  const handleWhatsAppDeliveryPartner = () => {
    console.log('Opening WhatsApp...');
  };

  const renderHeader = () => (
    <Animated.View 
      style={[
        styles.header, 
        { 
          paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16),
          opacity: fadeInAnim,
          transform: [{ translateY: slideInAnim }]
        }
      ]}
    >
      <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
        <Ionicons name="chevron-back" size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} color={Colors.primary} />
      </TouchableOpacity>
      
      {/* Centered Header Content */}
      <View style={styles.headerCenter}>
        <Text style={styles.headerTitle}>Order Status</Text>
        <Text style={styles.orderId}>{orderId}</Text>
      </View>
      
      {/* Right side with Order Date */}
      <View style={styles.headerRight}>
        <Text style={styles.orderDateLabel}>Order Date</Text>
        <Text style={styles.orderDate}>{orderDate}</Text>
      </View>
    </Animated.View>
  );

  const renderProgressBar = () => (
    <Animated.View 
      style={[
        styles.progressBarContainer,
        { opacity: fadeInAnim }
      ]}
    >
      <View style={styles.progressBarBackground}>
        <Animated.View 
          style={[
            styles.progressBarFill,
            { 
              width: progressAnim.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              })
            }
          ]} 
        />
      </View>
      <Text style={styles.progressText}>75% Complete</Text>
    </Animated.View>
  );

  const renderEstimatedDelivery = () => (
    <Animated.View 
      style={[
        styles.estimatedDeliveryContainer,
        { 
          opacity: fadeInAnim,
          transform: [{ translateY: slideInAnim }]
        }
      ]}
    >
      <View style={styles.deliveryCard}>
        <View style={styles.deliveryIconContainer}>
          <Ionicons name="car-sport" size={ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30)} color="#2196F3" />
        </View>
        <View style={styles.deliveryTextContainer}>
          <Text style={styles.estimatedDeliveryLabel}>Estimated Delivery</Text>
          <Text style={styles.estimatedDeliveryTime}>Today, 10:30 AM - 11:00 AM</Text>
        </View>
        <View style={styles.deliveryStatus}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>On Track</Text>
        </View>
      </View>
    </Animated.View>
  );

  const renderOrderStatus = () => (
    <Animated.View 
      style={[
        styles.orderStatusContainer,
        { 
          opacity: fadeInAnim,
          transform: [{ translateY: slideInAnim }]
        }
      ]}
    >
      <Text style={styles.sectionTitle}>Order Journey</Text>
      
      {orderStatuses.map((status, index) => (
        <View key={status.id} style={styles.statusRow}>
          <View style={styles.statusIconContainer}>
            <View style={[
              styles.statusIcon,
              { backgroundColor: status.completed ? status.color : '#F0F0F0' }
            ]}>
              <Ionicons 
                name={status.completed ? 'checkmark' : status.iconName}
                size={ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22)}
                color={status.completed ? '#FFFFFF' : '#9E9E9E'}
              />
            </View>
            {index < orderStatuses.length - 1 && (
              <View style={[
                styles.statusLine,
                { backgroundColor: status.completed ? status.color : '#F0F0F0' }
              ]} />
            )}
          </View>
          
          <View style={styles.statusContent}>
            <View style={styles.statusHeader}>
              <Text style={[
                styles.statusTitle,
                { color: status.completed ? Colors.text : Colors.textSecondary }
              ]}>
                {status.title}
              </Text>
              <Text style={styles.statusTime}>{status.time}</Text>
            </View>
            <Text style={styles.statusDescription}>{status.description}</Text>
          </View>
        </View>
      ))}
    </Animated.View>
  );

  const renderDeliveryPartner = () => (
    <Animated.View 
      style={[
        styles.deliveryPartnerContainer,
        { 
          opacity: fadeInAnim,
          transform: [{ translateY: slideInAnim }]
        }
      ]}
    >
      <Text style={styles.sectionTitle}>Delivery Partner</Text>
      <View style={styles.deliveryPartnerCard}>
        <View style={styles.partnerInfo}>
          <View style={styles.partnerAvatar}>
            <Ionicons 
              name="person" 
              size={ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30)} 
              color={Colors.primary} 
            />
          </View>
          <View style={styles.partnerDetails}>
            <Text style={styles.partnerName} numberOfLines={1} ellipsizeMode="tail">
              {deliveryPartner.name}
            </Text>
            <View style={styles.partnerRatingRow}>
              <View style={styles.partnerRating}>
                <Ionicons 
                  name="star" 
                  size={ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17)} 
                  color="#FFD700" 
                />
                <Text style={styles.ratingText}>{deliveryPartner.rating}</Text>
              </View>
              <Text style={styles.partnerPhone} numberOfLines={1} ellipsizeMode="middle">
                {deliveryPartner.phone}
              </Text>
            </View>
          </View>
        </View>
        
        <View style={styles.contactButtons}>
          <TouchableOpacity style={styles.callButton} onPress={handleCallDeliveryPartner}>
            <Ionicons 
              name="call" 
              size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} 
              color="#2196F3" 
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.whatsappButton} onPress={handleWhatsAppDeliveryPartner}>
            <Ionicons 
              name="chatbubble-ellipses" 
              size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} 
              color="#4CAF50" 
            />
          </TouchableOpacity>
        </View>
      </View>
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      {renderHeader()}
      {renderProgressBar()}
      {renderEstimatedDelivery()}
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {renderOrderStatus()}
        {renderDeliveryPartner()}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FE',
  },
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
  progressBarContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  progressBarBackground: {
    height: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
    backgroundColor: '#E8E8E8',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(3, 4, 5, 6),
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(3, 4, 5, 6),
  },
  progressText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    fontWeight: '500',
  },
  estimatedDeliveryContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  deliveryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  deliveryIconContainer: {
    width: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
    height: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
    backgroundColor: '#E3F2FD',
    borderRadius: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  deliveryTextContainer: {
    flex: 1,
  },
  estimatedDeliveryLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  estimatedDeliveryTime: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  deliveryStatus: {
    alignItems: 'center',
  },
  statusDot: {
    width: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
    height: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
    backgroundColor: '#4CAF50',
    borderRadius: ResponsiveUtils.getResponsiveSize(4, 5, 6, 7),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  statusText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: '#4CAF50',
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  orderStatusContainer: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
    borderTopRightRadius: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingTop: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
    paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  sectionTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
  },
  statusRow: {
    flexDirection: 'row',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
  },
  statusIconContainer: {
    alignItems: 'center',
    marginRight: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
  },
  statusIcon: {
    width: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
    height: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
    borderRadius: ResponsiveUtils.getResponsiveSize(18, 20, 22, 24),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statusLine: {
    width: 3,
    height: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
    marginTop: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(1.5, 2, 2.5, 3),
  },
  statusContent: {
    flex: 1,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  statusTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    flex: 1,
  },
  statusTime: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  statusDescription: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    lineHeight: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
  },
  deliveryPartnerContainer: {
    backgroundColor: Colors.background,
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  deliveryPartnerCard: {
    backgroundColor: '#F8F9FE',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    padding: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E8E8E8',
    minHeight: ResponsiveUtils.getResponsiveSize(80, 85, 90, 95),
  },
  partnerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
  },
  partnerAvatar: {
    width: ResponsiveUtils.getResponsiveSize(56, 60, 64, 68),
    height: ResponsiveUtils.getResponsiveSize(56, 60, 64, 68),
    backgroundColor: Colors.background,
    borderRadius: ResponsiveUtils.getResponsiveSize(28, 30, 32, 34),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    flexShrink: 0,
  },
  partnerDetails: {
    flex: 1,
    minWidth: 0,
    marginRight: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  partnerName: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
    flexShrink: 1,
  },
  partnerRatingRow: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  partnerRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
  },
  ratingText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
    marginLeft: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  partnerPhone: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
    flexShrink: 1,
  },
  contactButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    flexShrink: 0,
  },
  callButton: {
    width: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
    height: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
    backgroundColor: '#E3F2FD',
    borderRadius: ResponsiveUtils.getResponsiveSize(22, 24, 26, 28),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#2196F3',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  whatsappButton: {
    width: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
    height: ResponsiveUtils.getResponsiveSize(44, 48, 52, 56),
    backgroundColor: '#E8F5E8',
    borderRadius: ResponsiveUtils.getResponsiveSize(22, 24, 26, 28),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
});

export default OrderStatusScreen;
