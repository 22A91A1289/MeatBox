// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   Image,
//   StatusBar,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import ResponsiveUtils from '../utils/ResponsiveUtils';

// const ProfileScreen = () => {
//   const insets = useSafeAreaInsets();

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
//       {/* Header with decorative background */}
//       <View style={[styles.headerContainer, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
//         {/* Decorative food icons background */}
//         <View style={styles.decorativeBackground}>
//           <Text style={styles.foodIcon}>🍕</Text>
//           <Text style={styles.foodIcon}>🍔</Text>
//           <Text style={styles.foodIcon}>🌮</Text>
//           <Text style={styles.foodIcon}>🍗</Text>
//           <Text style={styles.foodIcon}>🥗</Text>
//         </View>

//         {/* Header content */}
//         <View style={styles.header}>
//           <TouchableOpacity style={styles.backButton}>
//             <Text // import React from 'react';
// style={styles.backIcon}>←</Text>
//           </TouchableOpacity>

//           <Text style={styles.headerTitle}>Profile</Text>

//           <TouchableOpacity style={styles.notificationButton}>
//             <Text style={styles.notificationIcon}>🔔</Text>
//             <View style={styles.notificationDot} />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <ScrollView 
//         style={styles.scrollView} 
//         contentContainerStyle={[
//           styles.scrollContent, 
//           { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
//         ]}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Profile Picture Section */}
//         <View style={styles.profileSection}>
//           <View style={styles.profileImageContainer}>
//             <View style={[
//               styles.profileImage,
//               {
//                 width: ResponsiveUtils.getResponsiveSize(80, 90, 100, 110),
//                 height: ResponsiveUtils.getResponsiveSize(80, 90, 100, 110),
//               }
//             ]}>
//               <Text style={styles.profileImagePlaceholder}>👤</Text>
//             </View>
//             <TouchableOpacity style={[
//               styles.editProfileButton,
//               {
//                 width: ResponsiveUtils.getResponsiveSize(28, 30, 32, 36),
//                 height: ResponsiveUtils.getResponsiveSize(28, 30, 32, 36),
//               }
//             ]}>
//               <Text style={styles.editIcon}>✏️</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         {/* Personal Info Section */}
//         <View style={[styles.section, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
//           <Text style={styles.sectionTitle}>Personal Info</Text>
//           <View style={styles.infoCard}>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Your name</Text>
//               <Text style={styles.infoValue}>Phani Suraj</Text>
//             </View>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Address</Text>
//               <Text style={styles.infoValue}>Machavaram</Text>
//             </View>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Gender</Text>
//               <Text style={styles.infoValue}>Male</Text>
//             </View>
//           </View>
//         </View>

//         {/* Contact Info Section */}
//         <View style={[styles.section, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
//           <Text style={styles.sectionTitle}>Contact Info</Text>
//           <View style={styles.infoCard}>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Phone number</Text>
//               <Text style={styles.infoValue}>+910102030405</Text>
//             </View>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Email</Text>
//               <Text style={styles.infoValue}>surajtvsp@gmail.com</Text>
//             </View>
//           </View>
//         </View>

//         {/* Action Buttons */}
//         <View style={[styles.actionSection, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
//           <View style={styles.infoCard}>
//             <TouchableOpacity style={styles.logoutButton}>
//               <Text style={styles.logoutText}>Logout</Text>
//               <Text style={styles.logoutArrow}>→</Text>
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={[
//             styles.editButton,
//             {
//               marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 24),
//               paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//             }
//           ]}>
//             <Text style={styles.editButtonText}>Edit</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.background,
//   },
//   headerContainer: {
//     position: 'relative',
//     backgroundColor: '#FFF5F5', // Light pink background
//   },
//   decorativeBackground: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     alignItems: 'center',
//     opacity: 0.1,
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//   },
//   foodIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 16, 18, 20),
//     opacity: 0.6,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     position: 'relative',
//     zIndex: 1,
//   },
//   backButton: {
//     width: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     height: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     backgroundColor: '#FFF5F5',
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.1,
//     shadowRadius: 2,
//     elevation: 2,
//   },
//   backIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//     color: Colors.text,
//     fontWeight: 'bold',
//   },
//   headerTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
//     fontWeight: 'bold',
//     color: Colors.text,
//   },
//   notificationButton: {
//     width: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     height: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },
//   notificationIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
//   },
//   notificationDot: {
//     position: 'absolute',
//     top: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//     right: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//     width: ResponsiveUtils.getResponsiveSize(6, 8, 10, 12),
//     height: ResponsiveUtils.getResponsiveSize(6, 8, 10, 12),
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSize(3, 4, 5, 6),
//   },
//   scrollView: {
//     flex: 1,
//   },
//   scrollContent: {
//     flexGrow: 1,
//   },
//   profileSection: {
//     alignItems: 'center',
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 24),
//     backgroundColor: '#FFF5F5',
//   },
//   profileImageContainer: {
//     position: 'relative',
//   },
//   profileImage: {
//     borderRadius: ResponsiveUtils.getResponsiveSize(40, 45, 50, 55),
//     backgroundColor: '#F0F0F0',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 3,
//     borderColor: Colors.background,
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   profileImagePlaceholder: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(32, 36, 40, 44),
//   },
//   editProfileButton: {
//     position: 'absolute',
//     bottom: -5,
//     right: -5,
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSize(14, 15, 16, 18),
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 2,
//     borderColor: Colors.background,
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   editIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(10, 12, 14, 16),
//     color: Colors.background,
//   },
//   section: {
//     marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 24),
//   },
//   sectionTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
//     fontWeight: 'bold',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//   },
//   infoCard: {
//     backgroundColor: Colors.card,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
//     padding: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 4,
//     elevation: 3,
//   },
//   infoRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//   },
//   infoLabel: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.textSecondary,
//     fontWeight: '500',
//   },
//   infoValue: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.text,
//     fontWeight: '600',
//   },
//   actionSection: {
//     marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 24),
//   },
//   logoutButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
//   },
//   logoutText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.primary,
//     fontWeight: '600',
//   },
//   logoutArrow: {
//     color: Colors.primary,
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
//     fontWeight: 'bold',
//   },
//   editButton: {
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
//     alignItems: 'center',
//     justifyContent: 'center',
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   editButtonText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 16, 18, 20),
//     color: Colors.background,
//     fontWeight: 'bold',
//   },
// });

// export default ProfileScreen;
// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ScrollView,
//   SafeAreaView,
//   Image,
//   StatusBar,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { Colors } from '../constants/Colors';
// import ResponsiveUtils from '../utils/ResponsiveUtils';

// const ProfileScreen = () => {
//   const insets = useSafeAreaInsets();

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
//       {/* Header with decorative background */}
//       <View style={[styles.headerContainer, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
//         {/* Decorative food icons background */}
//         <View style={styles.decorativeBackground}>
//           <Text style={styles.foodIcon}>🍕</Text>
//           <Text style={styles.foodIcon}>🍔</Text>
//           <Text style={styles.foodIcon}>🌮</Text>
//           <Text style={styles.foodIcon}>🍗</Text>
//           <Text style={styles.foodIcon}>🥗</Text>
//           <Text style={styles.foodIcon}>🍝</Text>
//           <Text style={styles.foodIcon}>🍤</Text>
//           <Text style={styles.foodIcon}>🥙</Text>
//           <Text style={styles.foodIcon}>🍱</Text>
//           <Text style={styles.foodIcon}>🌯</Text>
//         </View>

//         {/* Header content */}
//         <View style={styles.header}>
//           <TouchableOpacity style={styles.backButton}>
//             <Text style={styles.backIcon}>←</Text>
//           </TouchableOpacity>

//           <Text style={styles.headerTitle}>Profile</Text>

//           <TouchableOpacity style={styles.notificationButton}>
//             <Text style={styles.notificationIcon}>🔔</Text>
//             <View style={styles.notificationDot} />
//           </TouchableOpacity>
//         </View>

//         {/* Profile Picture Section */}
//         <View style={styles.profileSection}>
//           <View style={styles.profileImageContainer}>
//             <Image 
//               source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face' }} 
//               style={styles.profileImage}
//             />
//             <TouchableOpacity style={styles.editProfileButton}>
//               <Text style={styles.editIcon}>✏️</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>

//       <ScrollView 
//         style={styles.scrollView} 
//         contentContainerStyle={[
//           styles.scrollContent, 
//           { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
//         ]}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Personal Info Section */}
//         <View style={[styles.section, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
//           <Text style={styles.sectionTitle}>Personal Info</Text>
//           <View style={styles.infoCard}>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Your name</Text>
//               <Text style={styles.infoValue}>Phani Suraj</Text>
//             </View>
//             <View style={[styles.infoRow, styles.infoRowBorder]}>
//               <Text style={styles.infoLabel}>Address</Text>
//               <Text style={styles.infoValue}>Machavaram</Text>
//             </View>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Gender</Text>
//               <Text style={styles.infoValue}>Male</Text>
//             </View>
//           </View>
//         </View>

//         {/* Contact Info Section */}
//         <View style={[styles.section, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
//           <Text style={styles.sectionTitle}>Contact Info</Text>
//           <View style={styles.infoCard}>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Phone number</Text>
//               <Text style={styles.infoValue}>+910102030405</Text>
//             </View>
//             <View style={styles.infoRow}>
//               <Text style={styles.infoLabel}>Email</Text>
//               <Text style={styles.infoValue}>surajtvsp@gmail.com</Text>
//             </View>
//           </View>
//         </View>

//         {/* Action Buttons */}
//         <View style={[styles.actionSection, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
//           <View style={styles.infoCard}>
//             <TouchableOpacity style={styles.logoutButton}>
//               <Text style={styles.logoutText}>Logout</Text>
//               <Text style={styles.logoutIcon}>🚪</Text>
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity style={styles.editButton}>
//             <Text style={styles.editButtonText}>Edit</Text>
//           </TouchableOpacity>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: Colors.background,
//   },
//   headerContainer: {
//     position: 'relative',
//     backgroundColor: '#FFF5F5', // Light pink background
//   },
//   decorativeBackground: {
//     position: 'absolute',
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     justifyContent: 'space-around',
//     alignItems: 'center',
//     opacity: 0.08,
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//   },
//   foodIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//     opacity: 0.6,
//     margin: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
//     position: 'relative',
//     zIndex: 1,
//   },
//   backButton: {
//     width: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     height: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     backgroundColor: '#FFE8E8',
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
//     fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
//     fontWeight: 'bold',
//     color: Colors.text,
//   },
//   notificationButton: {
//     width: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     height: ResponsiveUtils.getResponsiveSize(36, 40, 44, 48),
//     backgroundColor: '#FFE8E8',
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     alignItems: 'center',
//     justifyContent: 'center',
//     position: 'relative',
//   },
//   notificationIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
//     color: Colors.primary,
//   },
//   notificationDot: {
//     position: 'absolute',
//     top: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//     right: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
//     width: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
//     height: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSize(4, 5, 6, 7),
//   },
//   profileSection: {
//     alignItems: 'center',
//     paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//     backgroundColor: '#FFF5F5',
//   },
//   profileImageContainer: {
//     position: 'relative',
//   },
//   profileImage: {
//     width: ResponsiveUtils.getResponsiveSize(100, 110, 120, 130),
//     height: ResponsiveUtils.getResponsiveSize(100, 110, 120, 130),
//     borderRadius: ResponsiveUtils.getResponsiveSize(50, 55, 60, 65),
//     backgroundColor: '#F0F0F0',
//     borderWidth: 4,
//     borderColor: Colors.background,
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.15,
//     shadowRadius: 8,
//     elevation: 8,
//   },
//   editProfileButton: {
//     position: 'absolute',
//     bottom: ResponsiveUtils.getResponsiveSpacing(2, 4, 6, 8),
//     right: ResponsiveUtils.getResponsiveSpacing(2, 4, 6, 8),
//     backgroundColor: Colors.primary,
//     width: ResponsiveUtils.getResponsiveSize(28, 30, 32, 36),
//     height: ResponsiveUtils.getResponsiveSize(28, 30, 32, 36),
//     borderRadius: ResponsiveUtils.getResponsiveSize(14, 15, 16, 18),
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 2,
//     borderColor: Colors.background,
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   editIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(12, 14, 16, 18),
//   },
//   scrollView: {
//     flex: 1,
//   },
//   scrollContent: {
//     flexGrow: 1,
//   },
//   section: {
//     marginTop: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   sectionTitle: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
//     fontWeight: 'bold',
//     color: Colors.text,
//     marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//   },
//   infoCard: {
//     backgroundColor: Colors.card,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
//     paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     elevation: 3,
//   },
//   infoRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
//   },
//   infoRowBorder: {
//     borderTopWidth: 1,
//     borderBottomWidth: 1,
//     borderColor: '#F8F8F8',
//   },
//   infoLabel: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.textSecondary,
//     fontWeight: '500',
//   },
//   infoValue: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.text,
//     fontWeight: '600',
//   },
//   actionSection: {
//     marginTop: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
//   },
//   logoutButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
//   },
//   logoutText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
//     color: Colors.primary,
//     fontWeight: '600',
//   },
//   logoutIcon: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
//   },
//   editButton: {
//     backgroundColor: Colors.primary,
//     borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
//     marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 24),
//     shadowColor: Colors.shadow,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//     elevation: 4,
//   },
//   editButtonText: {
//     fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
//     color: Colors.background,
//     fontWeight: 'bold',
//   },
// });

// export default ProfileScreen;
// screens/ProfileScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Image,
  StatusBar,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';

const ProfileScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      {/* Header with decorative background */}
      <View style={[styles.headerContainer, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
        {/* Decorative food icons background */}
        <View style={styles.decorativeBackground}>
          <Ionicons name="pizza" size={20} color="#FFF" style={styles.foodIcon} />
          <MaterialIcons name="fastfood" size={22} color="#FFF" style={styles.foodIcon} />
          <Ionicons name="restaurant" size={20} color="#FFF" style={styles.foodIcon} />
          <MaterialIcons name="local-pizza" size={24} color="#FFF" style={styles.foodIcon} />
          <Ionicons name="ice-cream" size={18} color="#FFF" style={styles.foodIcon} />
          <MaterialIcons name="cake" size={22} color="#FFF" style={styles.foodIcon} />
          <Ionicons name="cafe" size={20} color="#FFF" style={styles.foodIcon} />
          <MaterialIcons name="local-dining" size={24} color="#FFF" style={styles.foodIcon} />
        </View>

        {/* Header content */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Home')}>
            <Ionicons name="chevron-back" size={24} color={Colors.primary} />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Profile</Text>

          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={24} color={Colors.primary} />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        {/* Profile Picture Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face' }} 
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.editProfileButton}>
              <Ionicons name="create-outline" size={16} color={Colors.background} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={[
          styles.scrollContent, 
          { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* My Orders Quick Access */}
        <View style={[styles.section, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
          <TouchableOpacity 
            style={styles.myOrdersCard}
            onPress={() => navigation.navigate('MyOrders')}
          >
            <View style={styles.myOrdersContent}>
              <View style={styles.myOrdersIconContainer}>
                <Ionicons name="receipt-outline" size={24} color={Colors.primary} />
              </View>
              <View style={styles.myOrdersTextContainer}>
                <Text style={styles.myOrdersTitle}>My Orders</Text>
                <Text style={styles.myOrdersSubtitle}>View your order history</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Personal Info Section */}
        <View style={[styles.section, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
          <Text style={styles.sectionTitle}>Personal Info</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoRowLeft}>
                <MaterialIcons name="person-outline" size={20} color={Colors.textSecondary} />
                <Text style={styles.infoLabel}>Your name</Text>
              </View>
              <Text style={styles.infoValue}>Phani Suraj</Text>
            </View>
            <View style={[styles.infoRow, styles.infoRowBorder]}>
              <View style={styles.infoRowLeft}>
                <Ionicons name="location-outline" size={20} color={Colors.textSecondary} />
                <Text style={styles.infoLabel}>Address</Text>
              </View>
              <Text style={styles.infoValue}>Machavaram</Text>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoRowLeft}>
                <Ionicons name="male-female-outline" size={20} color={Colors.textSecondary} />
                <Text style={styles.infoLabel}>Gender</Text>
              </View>
              <Text style={styles.infoValue}>Male</Text>
            </View>
          </View>
        </View>

        {/* Contact Info Section */}
        <View style={[styles.section, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
          <Text style={styles.sectionTitle}>Contact Info</Text>
          <View style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoRowLeft}>
                <Ionicons name="call-outline" size={20} color={Colors.textSecondary} />
                <Text style={styles.infoLabel}>Phone number</Text>
              </View>
              <Text style={styles.infoValue}>+910102030405</Text>
            </View>
            <View style={styles.infoRow}>
              <View style={styles.infoRowLeft}>
                <Ionicons name="mail-outline" size={20} color={Colors.textSecondary} />
                <Text style={styles.infoLabel}>Email</Text>
              </View>
              <Text style={styles.infoValue}>surajtvsp@gmail.com</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={[styles.actionSection, { paddingHorizontal: ResponsiveUtils.getResponsivePadding() }]}>
          <View style={styles.infoCard}>
            <TouchableOpacity style={styles.logoutButton}>
              <View style={styles.logoutLeft}>
                <Ionicons name="log-out-outline" size={20} color={Colors.primary} />
                <Text style={styles.logoutText}>Logout</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.editButton}>
            <Ionicons name="create-outline" size={18} color={Colors.background} style={styles.editButtonIcon} />
            <Text style={styles.editButtonText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  headerContainer: {
    position: 'relative',
    backgroundColor: '#FFF5F5',
  },
  decorativeBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    alignItems: 'center',
    opacity: 0.06,
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
  },
  foodIcon: {
    margin: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    position: 'relative',
    zIndex: 1,
  },
  backButton: {
    width: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    backgroundColor: '#FFE8E8',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
    fontWeight: 'bold',
    color: Colors.text,
  },
  notificationButton: {
    width: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    backgroundColor: '#FFE8E8',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  notificationDot: {
    position: 'absolute',
    top: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    right: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    width: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
    height: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSize(4, 5, 6, 7),
  },
  profileSection: {
    alignItems: 'center',
    paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 24, 28, 32),
    backgroundColor: '#FFF5F5',
    position: 'relative',
    zIndex: 1,
  },
  profileImageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
    height: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
    borderRadius: ResponsiveUtils.getResponsiveSize(60, 65, 70, 75),
    backgroundColor: '#F0F0F0',
    borderWidth: 4,
    borderColor: Colors.background,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  editProfileButton: {
    position: 'absolute',
    bottom: ResponsiveUtils.getResponsiveSpacing(2, 4, 6, 8),
    right: ResponsiveUtils.getResponsiveSpacing(2, 4, 6, 8),
    backgroundColor: Colors.primary,
    width: ResponsiveUtils.getResponsiveSize(32, 36, 40, 44),
    height: ResponsiveUtils.getResponsiveSize(32, 36, 40, 44),
    borderRadius: ResponsiveUtils.getResponsiveSize(16, 18, 20, 22),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.background,
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  section: {
    marginTop: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  myOrdersCard: {
    backgroundColor: Colors.card,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16),
  },
  myOrdersContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  myOrdersIconContainer: {
    width: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
    height: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
    backgroundColor: '#FFF5F5',
    borderRadius: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  myOrdersTextContainer: {
    flex: 1,
  },
  myOrdersTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
  },
  myOrdersSubtitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  infoCard: {
    backgroundColor: Colors.card,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  infoRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoRowBorder: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#F8F8F8',
  },
  infoLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.textSecondary,
    fontWeight: '500',
    marginLeft: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  infoValue: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.text,
    fontWeight: '600',
  },
  actionSection: {
    marginTop: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  logoutLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.primary,
    fontWeight: '600',
    marginLeft: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  editButton: {
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 24),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  editButtonIcon: {
    marginRight: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  editButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.background,
    fontWeight: 'bold',
  },
});

export default ProfileScreen;
