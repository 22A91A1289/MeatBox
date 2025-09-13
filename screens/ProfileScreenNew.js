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
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import apiService from '../services/ApiService';

const ProfileScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [userProfile, setUserProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load user profile from API
  useEffect(() => {
    const loadProfile = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        console.log('ProfileScreen: Loading user profile from API...');
        
        // Initialize API service
        await apiService.init();
        
        const response = await apiService.getProfile();
        
        if (response.success) {
          setUserProfile(response.data);
          console.log('ProfileScreen: Profile loaded:', response.data);
        } else {
          console.warn('ProfileScreen: Failed to load profile');
          setUserProfile(null);
        }
        
      } catch (error) {
        console.error('ProfileScreen: Error loading profile:', error);
        setError('Failed to load profile');
        setUserProfile(null);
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
              await apiService.logout();
              navigation.navigate('Login');
            } catch (error) {
              console.error('Logout error:', error);
              navigation.navigate('Login');
            }
          }
        }
      ]
    );
  };

  const handleEditProfile = () => {
    navigation.navigate('EditProfile', { profile: userProfile });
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
      </View>
      <Text style={styles.userName}>{userProfile?.full_name || 'User Name'}</Text>
      <Text style={styles.userEmail}>{userProfile?.email || 'user@example.com'}</Text>
      <Text style={styles.userPhone}>{userProfile?.phone || '+91 00000 00000'}</Text>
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

      <TouchableOpacity style={styles.menuItem} onPress={() => navigation.navigate('Notifications')}>
        <Ionicons name="notifications-outline" size={24} color={Colors.primary} />
        <Text style={styles.menuText}>Notifications</Text>
        <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.menuItem} onPress={handleEditProfile}>
        <Ionicons name="settings-outline" size={24} color={Colors.primary} />
        <Text style={styles.menuText}>Settings</Text>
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
        </View>
      </SafeAreaView>
    );
  }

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
  },
});

export default ProfileScreen;
