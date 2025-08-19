// screens/CartScreen.js
import React, { useState } from 'react';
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

const CartScreen = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  
  // Check if a product was added from ProductDetailScreen
  const addedProduct = route?.params?.addedProduct;
  
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Chicken Fresh meat',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
      price: 230.00,
      rating: 4.8,
      quantity: '500g',
      count: 1,
    },
    {
      id: 2,
      name: 'Mutton Fresh meat',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
      price: 480.00,
      rating: 4.8,
      quantity: '500g',
      count: 1,
    },
    {
      id: 3,
      name: 'Boiled Eggs',
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
      price: 50.00,
      rating: 4.8,
      quantity: '10 Eggs',
      count: 1,
    },
  ]);

  // Add new product to cart when it's added
  React.useEffect(() => {
    if (addedProduct) {
      const newCartItem = {
        id: addedProduct.id,
        name: addedProduct.name,
        image: addedProduct.image,
        price: addedProduct.price,
        rating: 4.8,
        quantity: addedProduct.unit,
        count: addedProduct.quantity,
      };
      
      setCartItems(prevItems => {
        // Check if product already exists in cart
        const existingItemIndex = prevItems.findIndex(item => 
          item.name === addedProduct.name && item.quantity === addedProduct.unit
        );
        
        if (existingItemIndex !== -1) {
          // Update quantity of existing item
          const updatedItems = [...prevItems];
          updatedItems[existingItemIndex].count += addedProduct.quantity;
          return updatedItems;
        } else {
          // Add new item to cart
          return [...prevItems, newCartItem];
        }
      });
    }
  }, [addedProduct]);

  const [deliveryAddress, setDeliveryAddress] = useState({
    type: 'Home',
    address: 'Machavaram, Keymart, 533261',
  });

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
    return cartItems.reduce((total, item) => total + (item.price * item.count), 0);
  };

  const deliveryFee = 30.00;
  const discount = 50.00;
  const subtotal = calculateSubtotal();
  const total = subtotal + deliveryFee - discount;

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
    <View key={item.id} style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.name}</Text>
        <View style={styles.itemRating}>
          <Text style={styles.ratingIcon}>⭐</Text>
          <Text style={styles.ratingText}>{item.rating}</Text>
          <Text style={styles.itemQuantity}> {item.quantity}</Text>
        </View>
        
        <View style={styles.itemFooter}>
          <View style={styles.quantityControls}>
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => updateQuantity(item.id, false)}
            >
              <Text style={styles.quantityButtonText}>−</Text>
            </TouchableOpacity>
            
            <Text style={styles.quantityText}>{item.count}</Text>
            
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => updateQuantity(item.id, true)}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
          
          <Text style={styles.itemPrice}>₹{(item.price * item.count).toFixed(2)}</Text>
        </View>
      </View>
    </View>
  );

  const renderDeliveryAddress = () => (
    <View style={styles.addressSection}>
      <Text style={styles.sectionTitle}>Delivery Address</Text>
      <View style={styles.addressCard}>
        <View style={styles.addressContent}>
          <Text style={styles.addressIcon}>📍</Text>
          <View style={styles.addressDetails}>
            <Text style={styles.addressType}>{deliveryAddress.type}</Text>
            <Text style={styles.addressText}>{deliveryAddress.address}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.changeButton}>
          <Text style={styles.changeButtonText}>Change</Text>
          <Text style={styles.changeIcon}>✏️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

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
          {cartItems.map(renderCartItem)}
        </View>

        {/* Delivery Address */}
        {renderDeliveryAddress()}

        {/* Order Summary */}
        {renderOrderSummary()}

        {/* Checkout Button */}
        {renderCheckoutButton()}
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
  sectionTitle: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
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
  },
  addressIcon: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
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
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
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
});

export default CartScreen;
