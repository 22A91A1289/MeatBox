import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Image,
  StatusBar,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { launchImageLibrary } from 'react-native-image-picker';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import { useAuth } from '../contexts/AuthContext';
import apiService from '../services/ApiService';

const ProfileScreen = ({ navigation }) => {
  const { user, logout, isLoading: authLoading } = useAuth();
  const insets = useSafeAreaInsets();
  const [userProfile, setUserProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProfile, setEditingProfile] = useState({
    full_name: '',
    email: '',
    phone: '',
    avatar_url: ''
  });
  const [isSaving, setIsSaving] = useState(false);
  const [showNotificationsModal, setShowNotificationsModal] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [isLoadingNotifications, setIsLoadingNotifications] = useState(false);

  // Load user profile from API
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        console.log('ProfileScreen: Loading user profile from API...');
        
        // Initialize API service
        await apiService.init();
        
        const response = await apiService.getUserProfile();
        
        if (response.success) {
          setUserProfile(response.data);
          setEditingProfile({
            full_name: response.data.full_name || '',
            email: response.data.email || '',
            phone: response.data.phone || '',
            avatar_url: response.data.avatar_url || ''
          });
          console.log('ProfileScreen: Profile loaded:', response.data);
        } else {
          console.warn('ProfileScreen: Failed to load profile');
          // Set default profile data
          const defaultProfile = {
            full_name: user?.name || 'User Name',
            email: user?.email || 'user@example.com',
            phone: '+91 00000 00000',
            avatar_url: 'https://via.placeholder.com/100x100?text=User'
          };
          setUserProfile(defaultProfile);
          setEditingProfile(defaultProfile);
        }
        
    } catch (error) {
      console.error('ProfileScreen: Error loading profile:', error);
      
      // Set default profile data on error
      const defaultProfile = {
        full_name: user?.name || 'User Name',
        email: user?.email || 'user@example.com',
        phone: '+91 00000 00000',
        avatar_url: 'https://via.placeholder.com/100x100?text=User'
      };
      setUserProfile(defaultProfile);
      setEditingProfile(defaultProfile);
    } finally {
      setIsLoading(false);
    }
    };

    loadProfile();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          style: 'destructive',
          onPress: async () => {
            try {
              await logout();
              // Navigation will be handled automatically by AuthNavigator
              console.log('✅ Logout successful, user will be redirected to login screen');
            } catch (error) {
              console.error('Logout error:', error);
              // Even if logout fails, clear local data
              await logout();
            }
          }
        }
      ]
    );
  };

  const handleEditProfile = () => {
    setEditingProfile({
      full_name: userProfile?.full_name || '',
      email: userProfile?.email || '',
      phone: userProfile?.phone || '',
      avatar_url: userProfile?.avatar_url || ''
    });
    setShowEditModal(true);
  };

  const handleImagePicker = () => {
    // Show options for image picker
    Alert.alert(
      'Select Image',
      'Choose how you want to select your profile picture',
      [
        {
          text: 'Camera',
          onPress: () => openImagePicker('camera'),
        },
        {
          text: 'Gallery',
          onPress: () => openImagePicker('gallery'),
        },
        {
          text: 'Cancel',
          style: 'cancel',
        },
      ]
    );
  };

  const openImagePicker = (source) => {
    const options = {
      mediaType: 'photo',
      quality: 0.8,
      maxWidth: 500,
      maxHeight: 500,
      includeBase64: false,
      selectionLimit: 1,
    };

    console.log(`Opening image picker from ${source}...`);
    
    const pickerFunction = source === 'camera' 
      ? require('react-native-image-picker').launchCamera 
      : launchImageLibrary;
    
    pickerFunction(options, (response) => {
      console.log('Image picker response:', response);
      
      if (response.didCancel) {
        console.log('Image picker cancelled by user');
        return;
      }
      
      if (response.error) {
        console.error('Image picker error:', response.error);
        Alert.alert('Error', `Failed to pick image from ${source}. Please try again.`);
        return;
      }

      if (response.assets && response.assets.length > 0) {
        const imageUri = response.assets[0].uri;
        console.log('Image selected:', imageUri);
        
        setEditingProfile(prev => ({
          ...prev,
          avatar_url: imageUri
        }));
        
        // Also update the main profile immediately for preview
        setUserProfile(prev => ({
          ...prev,
          avatar_url: imageUri
        }));
        
        Alert.alert('Success', 'Image selected successfully!');
      } else {
        console.log('No image selected');
        Alert.alert('No Image', 'No image was selected.');
      }
    });
  };

  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);
      
      // Update local profile state
      setUserProfile(editingProfile);
      
      // Try to save to API
      try {
        await apiService.init();
        const response = await apiService.updateUserProfile(editingProfile);
        
        if (response.success) {
          console.log('ProfileScreen: Profile updated successfully');
          Alert.alert('Success', 'Profile updated successfully!');
        } else {
          console.warn('ProfileScreen: Failed to update profile on server');
          Alert.alert('Success', 'Profile updated locally!');
        }
      } catch (apiError) {
        console.warn('ProfileScreen: API update failed, saved locally:', apiError);
        Alert.alert('Success', 'Profile updated locally!');
      }
      
      setShowEditModal(false);
    } catch (error) {
      console.error('ProfileScreen: Error saving profile:', error);
      Alert.alert('Error', 'Failed to save profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditingProfile({
      full_name: userProfile?.full_name || '',
      email: userProfile?.email || '',
      phone: userProfile?.phone || '',
      avatar_url: userProfile?.avatar_url || ''
    });
    setShowEditModal(false);
  };

  const handleOrderNotifications = () => {
    setShowNotificationsModal(true);
    loadOrderNotifications();
  };

  const loadOrderNotifications = async () => {
    try {
      setIsLoadingNotifications(true);
      
      // Load notifications from local storage and API
      let localNotifications = [];
      let apiNotifications = [];
      
      // Load from local storage
      try {
        const AsyncStorage = require('@react-native-async-storage/async-storage').default;
        const localOrdersData = await AsyncStorage.getItem('localOrders');
        if (localOrdersData) {
          const localOrders = JSON.parse(localOrdersData);
          localNotifications = localOrders.map(order => ({
            id: `notif_${order.id}`,
            type: 'order',
            title: 'Order Update',
            message: `Your order ${order.order_number} is ${order.status}`,
            timestamp: order.created_at,
            orderId: order.id,
            status: order.status,
            isRead: false
          }));
        }
      } catch (localError) {
        console.warn('Error loading local notifications:', localError);
      }
      
      // Load from API
      try {
        await apiService.init();
        const response = await apiService.getUserOrders();
        if (response.success && Array.isArray(response.data)) {
          apiNotifications = response.data.map(order => ({
            id: `notif_api_${order.id}`,
            type: 'order',
            title: 'Order Update',
            message: `Your order ${order.order_number || order.id} is ${order.status}`,
            timestamp: order.created_at || new Date().toISOString(),
            orderId: order.id,
            status: order.status,
            isRead: false
          }));
        }
      } catch (apiError) {
        console.warn('Error loading API notifications:', apiError);
      }
      
      // Combine and sort notifications
      const allNotifications = [...localNotifications, ...apiNotifications];
      allNotifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      
      setNotifications(allNotifications);
      console.log('Notifications loaded:', allNotifications.length);
      
    } catch (error) {
      console.error('Error loading notifications:', error);
      setNotifications([]);
    } finally {
      setIsLoadingNotifications(false);
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return 'checkmark-circle';
      case 'preparing':
        return 'restaurant';
      case 'ready_for_pickup':
        return 'cube';
      case 'out_for_delivery':
        return 'car';
      case 'delivered':
        return 'home';
      default:
        return 'receipt';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return '#4CAF50';
      case 'preparing':
        return '#FF5722';
      case 'ready_for_pickup':
        return '#FF9800';
      case 'out_for_delivery':
        return '#2196F3';
      case 'delivered':
        return '#9C27B0';
      default:
        return Colors.primary;
    }
  };

  const renderHeader = () => (
    <View style={[styles.header, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="chevron-back" size={24} color={Colors.primary} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Profile</Text>
      <View style={styles.headerSpacer} />
    </View>
  );

  const renderProfileInfo = () => (
    <View style={styles.profileSection}>
      <View style={styles.avatarContainer}>
        <Image 
          source={{ uri: userProfile?.avatar_url || 'https://via.placeholder.com/100x100?text=User' }} 
          style={styles.avatar} 
        />
        <TouchableOpacity 
          style={styles.editAvatarButton}
          onPress={handleImagePicker}
        >
          <Ionicons name="camera" size={20} color={Colors.background} />
        </TouchableOpacity>
      </View>
      <Text style={styles.userName}>{userProfile?.full_name || 'User Name'}</Text>
      <Text style={styles.userEmail}>{userProfile?.email || 'user@example.com'}</Text>
      <Text style={styles.userPhone}>{userProfile?.phone || '+91 00000 00000'}</Text>
      
      <TouchableOpacity 
        style={styles.editProfileButton}
        onPress={handleEditProfile}
      >
        <Ionicons name="create-outline" size={16} color={Colors.primary} />
        <Text style={styles.editProfileText}>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );

  const renderMenuItems = () => (
    <View style={styles.menuSection}>
      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('MyOrders')}>
        <Ionicons name="receipt-outline" size={24} color={Colors.primary} />
        <Text style={styles.menuText}>My Orders</Text>
        <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Cart')}>
        <Ionicons name="cart-outline" size={24} color={Colors.primary} />
        <Text style={styles.menuText}>My Cart</Text>
        <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem} onPress={handleOrderNotifications}>
        <Ionicons name="notifications-outline" size={24} color={Colors.primary} />
        <Text style={styles.menuText}>Order Notifications</Text>
        <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={24} color={Colors.error} />
        <Text style={[styles.menuText, { color: Colors.error }]}>Logout</Text>
        <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        {renderHeader()}
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        {renderHeader()}
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity 
            style={styles.retryButton}
            onPress={() => {
              setError(null);
              loadProfile();
            }}
          >
            <Text style={styles.retryButtonText}>Retry</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const renderEditModal = () => (
    <Modal
      visible={showEditModal}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.modalContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        
        {/* Modal Header */}
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={handleCancelEdit}>
            <Text style={styles.cancelButton}>Cancel</Text>
          </TouchableOpacity>
          <Text style={styles.modalTitle}>Edit Profile</Text>
          <TouchableOpacity onPress={handleSaveProfile} disabled={isSaving}>
            <Text style={[styles.saveButton, isSaving && styles.saveButtonDisabled]}>
              {isSaving ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
          {/* Profile Image */}
          <View style={styles.editAvatarSection}>
            <TouchableOpacity style={styles.editAvatarContainer} onPress={handleImagePicker}>
              <Image 
                source={{ uri: editingProfile.avatar_url || 'https://via.placeholder.com/100x100?text=User' }} 
                style={styles.editAvatar} 
              />
              <View style={styles.editAvatarOverlay}>
                <Ionicons name="camera" size={24} color={Colors.background} />
                <Text style={styles.editAvatarText}>Change Photo</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Form Fields */}
          <View style={styles.formSection}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name</Text>
              <TextInput
                style={styles.textInput}
                value={editingProfile.full_name}
                onChangeText={(text) => setEditingProfile(prev => ({ ...prev, full_name: text }))}
                placeholder="Enter your full name"
                placeholderTextColor={Colors.textSecondary}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.textInput}
                value={editingProfile.email}
                onChangeText={(text) => setEditingProfile(prev => ({ ...prev, email: text }))}
                placeholder="Enter your email"
                placeholderTextColor={Colors.textSecondary}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone Number</Text>
              <TextInput
                style={styles.textInput}
                value={editingProfile.phone}
                onChangeText={(text) => setEditingProfile(prev => ({ ...prev, phone: text }))}
                placeholder="Enter your phone number"
                placeholderTextColor={Colors.textSecondary}
                keyboardType="phone-pad"
              />
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
  );

  const renderNotificationsModal = () => (
    <Modal
      visible={showNotificationsModal}
      animationType="slide"
      presentationStyle="pageSheet"
    >
      <SafeAreaView style={styles.modalContainer}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        
        {/* Modal Header */}
        <View style={styles.modalHeader}>
          <TouchableOpacity onPress={() => setShowNotificationsModal(false)}>
            <Text style={styles.cancelButton}>Close</Text>
          </TouchableOpacity>
          <Text style={styles.modalTitle}>Order Notifications</Text>
          <TouchableOpacity onPress={loadOrderNotifications} disabled={isLoadingNotifications}>
            <Ionicons 
              name="refresh-outline" 
              size={20} 
              color={isLoadingNotifications ? Colors.textSecondary : Colors.primary} 
            />
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
          {isLoadingNotifications ? (
            <View style={styles.loadingContainer}>
              <Text style={styles.loadingText}>Loading notifications...</Text>
            </View>
          ) : notifications.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Ionicons name="notifications-off-outline" size={60} color={Colors.textSecondary} />
              <Text style={styles.emptyTitle}>No Notifications</Text>
              <Text style={styles.emptySubtitle}>You don't have any order notifications yet.</Text>
            </View>
          ) : (
            <View style={styles.notificationsList}>
              {notifications.map((notification, index) => (
                <TouchableOpacity 
                  key={notification.id} 
                  style={styles.notificationItem}
                  onPress={() => {
                    // Navigate to order status if orderId exists
                    if (notification.orderId) {
                      setShowNotificationsModal(false);
                      navigation.navigate('OrderStatus', {
                        orderId: notification.orderId,
                        order: {
                          id: notification.orderId,
                          status: notification.status
                        }
                      });
                    }
                  }}
                >
                  <View style={styles.notificationIcon}>
                    <Ionicons 
                      name={getStatusIcon(notification.status)} 
                      size={24} 
                      color={getStatusColor(notification.status)} 
                    />
                  </View>
                  <View style={styles.notificationContent}>
                    <Text style={styles.notificationTitle}>{notification.title}</Text>
                    <Text style={styles.notificationMessage}>{notification.message}</Text>
                    <Text style={styles.notificationTime}>
                      {new Date(notification.timestamp).toLocaleString()}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={16} color={Colors.textSecondary} />
                </TouchableOpacity>
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </Modal>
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
        {renderProfileInfo()}
        {renderMenuItems()}
      </ScrollView>
      {renderEditModal()}
      {renderNotificationsModal()}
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
  profileSection: {
    alignItems: 'center',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
  },
  avatarContainer: {
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  avatar: {
    width: ResponsiveUtils.getResponsiveSize(80, 90, 100, 110),
    height: ResponsiveUtils.getResponsiveSize(80, 90, 100, 110),
    borderRadius: ResponsiveUtils.getResponsiveSize(40, 45, 50, 55),
  },
  userName: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  userEmail: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 4, 6, 8),
  },
  userPhone: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  menuSection: {
    backgroundColor: Colors.background,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  menuText: {
    flex: 1,
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.text,
    marginLeft: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
    color: Colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
    color: Colors.error,
    textAlign: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  retryButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  retryButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.background,
  },
  // New styles for enhanced profile
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    width: ResponsiveUtils.getResponsiveSize(32, 36, 40, 44),
    height: ResponsiveUtils.getResponsiveSize(32, 36, 40, 44),
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: Colors.background,
  },
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    gap: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  editProfileText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.primary,
  },
  // Modal styles
  modalContainer: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  cancelButton: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.textSecondary,
  },
  modalTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
  },
  saveButton: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.primary,
  },
  saveButtonDisabled: {
    color: Colors.textSecondary,
  },
  modalContent: {
    flex: 1,
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
  },
  editAvatarSection: {
    alignItems: 'center',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
  },
  editAvatarContainer: {
    position: 'relative',
  },
  editAvatar: {
    width: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
    height: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
    borderRadius: ResponsiveUtils.getResponsiveSize(60, 65, 70, 75),
  },
  editAvatarOverlay: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    alignItems: 'center',
    justifyContent: 'center',
    gap: ResponsiveUtils.getResponsiveSpacing(4, 5, 6, 7),
  },
  editAvatarText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(10, 11, 12, 13),
    color: Colors.background,
    fontWeight: '600',
  },
  formSection: {
    gap: ResponsiveUtils.getResponsiveSpacing(20, 24, 28, 32),
  },
  inputGroup: {
    gap: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  inputLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
  },
  textInput: {
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(14, 16, 18, 20),
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    color: Colors.text,
  },
  // Notifications modal styles
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(60, 70, 80, 90),
  },
  emptyTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  emptySubtitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
  },
  notificationsList: {
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  notificationIcon: {
    width: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
    height: ResponsiveUtils.getResponsiveSize(48, 52, 56, 60),
    borderRadius: ResponsiveUtils.getResponsiveSize(24, 26, 28, 30),
    backgroundColor: '#F8F9FA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 5, 6, 7),
  },
  notificationMessage: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 5, 6, 7),
  },
  notificationTime: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
  },
});

export default ProfileScreen;
