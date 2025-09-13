// screens/CartScreen.js
import React, { useState, useEffect } from 'react';
import { useFocusEffect } from '@react-navigation/native';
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
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import SearchBar from '../components/SearchBar';
import apiService from '../services/ApiService';
import { getProductImage } from '../utils/imageUtils';
import useLocationWorking from '../hooks/useLocationWorking';

const CartScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  
  // Check if a product was added from ProductDetailScreen
  const addedProduct = route?.params?.addedProduct;
  
  const [cartItems, setCartItems] = useState([]);
  const [cartSummary, setCartSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);

  // Initialize location tracking
  const {
    location,
    address,
    isLoading: locationLoading,
    error: locationError,
    permissionGranted,
    refreshLocation,
  } = useLocationWorking(userId, true);

  // Load cart data from API
  const loadCartData = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('CartScreen: Loading cart data from API...');
      
      // Initialize API service
      await apiService.init();
      
      const response = await apiService.getCart();
      
      if (response.success && response.data && Array.isArray(response.data.items)) {
        setCartItems(response.data.items || []);
        setCartSummary(response.data.summary || null);
        console.log('CartScreen: Cart loaded:', response.data.items?.length || 0, 'items');
        console.log('CartScreen: Cart summary:', response.data.summary);
      } else {
        console.warn('CartScreen: Failed to load cart data');
        setCartItems([]);
        setCartSummary(null);
      }
      
    } catch (error) {
      console.error('CartScreen: Error loading cart data:', error);
      
      // Check if it's an authentication error
      if (error.message && (error.message.includes('401') || error.message.includes('Access token required') || error.message.includes('token'))) {
        setError('Please login to view your cart');
      } else {
        setError('Failed to load cart data');
      }
      setCartItems([]);
    } finally {
      setIsLoading(false);
    }
  };

  // Get userId from storage
  useEffect(() => {
    const getUserId = async () => {
      try {
        const storedUserId = await apiService.getUserId();
        if (storedUserId) {
          setUserId(storedUserId);
          console.log('CartScreen: User ID loaded:', storedUserId);
        }
      } catch (error) {
        console.warn('CartScreen: Could not get user ID:', error);
      }
    };
    
    getUserId();
  }, []);

  useEffect(() => {
    loadCartData();
  }, []);

  // Refresh cart when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadCartData();
    }, [])
  );

  // Note: Cart items are now loaded from API, no need for local cart logic

  // Dynamic delivery address based on location
  const getDeliveryAddress = () => {
    if (locationLoading) {
      return {
        type: 'Current Location',
        address: 'Getting your location...',
      };
    }
    
    if (locationError || !address) {
      return {
        type: 'Current Location',
        address: 'Location unavailable - Please enable location access',
      };
    }
    
    return {
      type: 'Current Location',
      address: address,
    };
  };

  const handleBackPress = () => {
    // Since CartScreen is the main screen of Cart tab, navigate to Home tab
    navigation.navigate('Home');
  };

  const updateQuantity = (id, increment) => {
    setCartItems(prevItems => 
      prevItems.map(item => {
        if (item.id === id) {
          const newCount = increment ? item.count + 1 : Math.max(1, item.count - 1);
          return { ...item, count: newCount };
        }
        return item;
      })
    );
  };

  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + parseFloat(item.total_price || 0), 0);
  };

  const deliveryFee = cartSummary ? parseFloat(cartSummary.delivery_fee || 30) : 30.00;
  const discount = 0; // No discount for now
  const subtotal = cartSummary ? parseFloat(cartSummary.subtotal || 0) : calculateSubtotal();
  const total = cartSummary ? parseFloat(cartSummary.total || 0) : (subtotal + deliveryFee - discount);

  const renderHeader = () => (
    <View style={[styles.header, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
      <TouchableOpacity 
        style={styles.backButton} 
        onPress={handleBackPress}
        activeOpacity={0.7}
      >
        <Ionicons name="chevron-back" size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} color={Colors.primary} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Your Cart</Text>
      <View style={styles.headerSpacer} />
    </View>
  );



  const renderCartItem = (item) => (
    <View key={item.cart_item_id} style={styles.cartItem}>
      <Image source={{ uri: getProductImage(item) }} style={styles.itemImage} />
      
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <View style={styles.itemRating}>
          <Text style={styles.ratingIcon}>⭐</Text>
          <Text style={styles.ratingText}>4.5</Text>
          <Text style={styles.itemQuantity}> {item.quantity || '1'}</Text>
        </View>
        
        <View style={styles.itemFooter}>
          <View style={styles.quantityControls}>
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => updateQuantity(item.cart_item_id, false)}
            >
              <Ionicons name="remove" size={16} color={Colors.primary} />
            </TouchableOpacity>
            
            <Text style={styles.quantityText}>{item.quantity || 1}</Text>
            
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => updateQuantity(item.cart_item_id, true)}
            >
              <Ionicons name="add" size={16} color={Colors.primary} />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.itemPrice}>₹{parseFloat(item.total_price || 0).toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );

  const renderDeliveryAddress = () => {
    const deliveryAddress = getDeliveryAddress();
    
    return (
      <View style={styles.addressSection}>
        <View style={styles.addressHeader}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <TouchableOpacity 
            style={styles.refreshLocationButton}
            onPress={refreshLocation}
            disabled={locationLoading}
          >
            <Ionicons 
              name="refresh-outline" 
              size={16} 
              color={Colors.primary}
              style={locationLoading ? styles.refreshingIcon : null}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.addressCard}>
          <View style={styles.addressContent}>
            <Ionicons name="location" size={20} color={Colors.primary} />
            <View style={styles.addressDetails}>
              <Text style={styles.addressType}>{deliveryAddress.type}</Text>
              <Text style={styles.addressText}>{deliveryAddress.address}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.changeButton}>
            <Text style={styles.changeButtonText}>Change</Text>
            <Ionicons name="chevron-forward" size={14} color={Colors.primary} />
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderOrderSummary = () => (
    <View style={styles.summarySection}>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Subtotal</Text>
        <Text style={styles.summaryValue}>₹{subtotal.toFixed(2)}</Text>
      </View>
      
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Delivery Fee</Text>
        <Text style={styles.summaryValue}>₹{deliveryFee.toFixed(2)}</Text>
      </View>
      
      <View style={styles.summaryRow}>
        <Text style={styles.summaryLabel}>Discount</Text>
        <Text style={styles.summaryValue}>₹{discount.toFixed(2)}</Text>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>₹{total.toFixed(2)}</Text>
      </View>
    </View>
  );

  const renderCheckoutButton = () => (
    <View style={styles.checkoutContainer}>
      <TouchableOpacity 
        style={styles.checkoutButton}
        onPress={() => navigation.navigate('Payment', { total: total })}
      >
        <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
        <Text style={styles.checkoutArrow}>→</Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        {renderHeader()}
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading cart...</Text>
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
          <Ionicons name="cart-outline" size={80} color="#E0E0E0" />
          <Text style={styles.errorText}>{error}</Text>
          {error.includes('login') && (
            <TouchableOpacity 
              style={styles.loginButton}
              onPress={() => navigation.navigate('Login')}
            >
              <Text style={styles.loginButtonText}>Login to Continue</Text>
            </TouchableOpacity>
          )}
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
        {/* Cart Items */}
        <View style={styles.cartItemsContainer}>
          {cartItems.length > 0 ? (
            cartItems.map(renderCartItem)
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>Your cart is empty</Text>
              <TouchableOpacity 
                style={styles.shopNowButton}
                onPress={() => navigation.navigate('Home')}
              >
                <Text style={styles.shopNowText}>Shop Now</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Delivery Address */}
        {cartItems.length > 0 && renderDeliveryAddress()}

        {/* Order Summary */}
        {cartItems.length > 0 && renderOrderSummary()}

        {/* Checkout Button */}
        {cartItems.length > 0 && renderCheckoutButton()}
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
    paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 24, 28, 32),
  },

  cartItemsContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  itemImage: {
    width: ResponsiveUtils.getResponsiveSize(80, 85, 90, 95),
    height: ResponsiveUtils.getResponsiveSize(80, 85, 90, 95),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    backgroundColor: '#F5F5F5',
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  itemName: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  itemRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  ratingIcon: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    marginRight: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  ratingText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    marginRight: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  itemQuantity: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  itemFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  quantityButton: {
    width: ResponsiveUtils.getResponsiveSize(28, 30, 32, 34),
    height: ResponsiveUtils.getResponsiveSize(28, 30, 32, 34),
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.primary,
  },
  quantityText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
    marginHorizontal: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    minWidth: ResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
    textAlign: 'center',
  },
  itemPrice: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.primary,
  },
  addressSection: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  addressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  refreshLocationButton: {
    padding: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    backgroundColor: '#FFF5F5',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  refreshingIcon: {
    transform: [{ rotate: '45deg' }],
  },
  sectionTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
  },
  addressCard: {
    backgroundColor: Colors.card,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addressContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  addressIcon: {
    marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  addressDetails: {
    flex: 1,
  },
  addressType: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  addressText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  changeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  changeButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.primary,
    fontWeight: '600',
    marginRight: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  changeIcon: {
    // Icon styling handled by Ionicons component
  },
  summarySection: {
    backgroundColor: Colors.card,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    marginHorizontal: ResponsiveUtils.getResponsivePadding(),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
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
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  summaryLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  summaryValue: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8E8E8',
    marginVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
  },
  totalValue: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.primary,
  },
  checkoutContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
  },
  checkoutButton: {
    backgroundColor: Colors.primary,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  checkoutButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.background,
    marginRight: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  checkoutArrow: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
    color: Colors.background,
    fontWeight: 'bold',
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
    marginTop: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  loginButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    marginTop: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(40, 50, 60, 70),
  },
  emptyText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    color: Colors.textSecondary,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  shopNowButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  shopNowText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.background,
  },
});

export default CartScreen;
