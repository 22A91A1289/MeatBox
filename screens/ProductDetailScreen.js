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
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import SearchBar from '../components/SearchBar';
import apiService from '../services/ApiService';
import { getProductImages } from '../utils/imageUtils';

const ProductDetailScreen = ({ navigation, route }) => {
  const [searchText, setSearchText] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedQuantity, setSelectedQuantity] = useState(1);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const insets = useSafeAreaInsets();
  
  // Get product data from route params
  const product = route?.params?.product;
  
  // If no product is passed, show error or redirect
  if (!product) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Product not found</Text>
          <TouchableOpacity style={styles.backToHomeButton} onPress={() => navigation.navigate('Home')}>
            <Text style={styles.backToHomeText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const productImages = getProductImages(product);

  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleQuantityChange = (change) => {
    const newQuantity = selectedQuantity + change;
    if (newQuantity >= 1) {
      setSelectedQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    if (isAddingToCart) return;
    
    try {
      setIsAddingToCart(true);
      
      console.log('ProductDetailScreen: Adding to cart...', {
        productId: product.id,
        quantity: selectedQuantity
      });
      
      // Initialize API service
      await apiService.init();
      
      // Add item to cart via API
      const response = await apiService.addToCart(product.id, selectedQuantity);
      
      if (response.success) {
        console.log('ProductDetailScreen: Item added to cart successfully');
        
        // Show success message
        alert(`${product.name} added to cart!`);
        
        // Navigate to Cart screen
        navigation.navigate('Cart');
      } else {
        console.error('ProductDetailScreen: Failed to add to cart:', response.error);
        
        // Check if it's an authentication error
        if (response.error && response.error.includes('token')) {
          alert('Please login to add items to cart.');
          navigation.navigate('Login');
        } else {
          alert('Failed to add item to cart. Please try again.');
        }
      }
      
    } catch (error) {
      console.error('ProductDetailScreen: Add to cart error:', error);
      alert('Error adding item to cart. Please check your connection and try again.');
    } finally {
      setIsAddingToCart(false);
    }
  };

  // ... (rest of your existing ProductDetailScreen render methods)

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
        <TouchableOpacity style={styles.backButton} onPress={handleBackPress}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <SearchBar
        searchText={searchText}
        setSearchText={setSearchText}
        placeholder="Search for meat products..."
      />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Product Image */}
        <View style={styles.imageContainer}>
          <View style={styles.productImageContainer}>
            <Image 
              source={{ uri: productImages[currentImageIndex] }} 
              style={styles.productImage}
              resizeMode="cover"
            />
          </View>
          
          {/* Pagination Dots */}
          <View style={styles.paginationContainer}>
            {productImages.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.paginationDot,
                  index === currentImageIndex ? styles.activeDot : styles.inactiveDot,
                ]}
              />
            ))}
          </View>
        </View>

        {/* Product Info */}
        <View style={styles.productCard}>
          {/* High Demand Tag */}
          <View style={styles.demandTag}>
            <Text style={styles.demandIcon}>🔥</Text>
            <Text style={styles.demandText}>High Demand</Text>
          </View>

          {/* Product Header */}
          <View style={styles.productHeader}>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productQuantity}>{product.quantity}</Text>
            </View>
            <View style={styles.rightSection}>
              <View style={styles.ratingContainer}>
                <Text style={styles.starIcon}>⭐</Text>
                <Text style={styles.ratingText}>{product.rating}</Text>
              </View>
            </View>
          </View>

          {/* Price */}
          <View style={styles.priceContainer}>
            <Text style={styles.priceText}>₹{parseFloat(product.price || 0).toFixed(2)}</Text>
          </View>

          {/* Description */}
          <View style={styles.descriptionContainer}>
            <Text style={styles.descriptionText}>
              {(product.category_name || product.category) === 'Chicken' 
                ? `${product.name} is a premium quality, farm-raised meat that's perfect for various cooking methods. Fresh, tender, and packed with protein, this ${product.quantity} pack ensures you get the best quality for your meals.`
                : (product.category_name || product.category) === 'Mutton'
                ? `${product.name} is a flavorful, tender cut of meat that's ideal for traditional Indian dishes like biryani, curry, and kebabs. This ${product.quantity} pack offers excellent value and quality.`
                : (product.category_name || product.category) === 'Eggs'
                ? `${product.name} are fresh, farm-collected eggs that are perfect for breakfast, baking, or any recipe. Packed with essential nutrients, this ${product.quantity} pack ensures freshness and quality.`
                : `${product.name} is a high-quality product that offers excellent taste and nutrition. This ${product.quantity} pack is perfect for your daily cooking needs.`
              }
            </Text>
          </View>
        </View>

        {/* Quantity Controls */}
        <View style={styles.quantityContainer}>
          <Text style={styles.quantityLabel}>Quantity:</Text>
          <View style={styles.quantityControls}>
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => handleQuantityChange(-1)}
              disabled={selectedQuantity <= 1}
            >
              <Text style={[
                styles.quantityButtonText,
                selectedQuantity <= 1 && styles.quantityButtonTextDisabled
              ]}>−</Text>
            </TouchableOpacity>
            
            <Text style={styles.quantityText}>{selectedQuantity}</Text>
            
            <TouchableOpacity 
              style={styles.quantityButton}
              onPress={() => handleQuantityChange(1)}
            >
              <Text style={styles.quantityButtonText}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Add to Cart Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[
              styles.addToCartButton,
              isAddingToCart && styles.addToCartButtonDisabled
            ]} 
            onPress={handleAddToCart}
            disabled={isAddingToCart}
          >
            <Text style={styles.addToCartText}>
              {isAddingToCart ? 'Adding...' : `Add To Cart (${selectedQuantity})`}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles for ProductDetailScreen
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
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
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  backIcon: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
    color: Colors.primary,
    fontWeight: 'bold',
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  imageContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  productImageContainer: {
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    overflow: 'hidden',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  productImage: {
    width: '100%',
    height: ResponsiveUtils.getResponsiveSize(250, 280, 300, 320),
    backgroundColor: '#F5F5F5',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  paginationDot: {
    width: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
    height: ResponsiveUtils.getResponsiveSize(8, 10, 12, 14),
    borderRadius: ResponsiveUtils.getResponsiveSize(4, 5, 6, 7),
    marginHorizontal: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  activeDot: {
    backgroundColor: Colors.primary,
  },
  inactiveDot: {
    backgroundColor: Colors.textSecondary,
  },
  productCard: {
    marginHorizontal: ResponsiveUtils.getResponsivePadding(),
    backgroundColor: Colors.card,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  demandTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
    alignSelf: 'flex-start',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  demandIcon: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 16, 18, 20),
    marginRight: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  demandText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.primary,
    fontWeight: '600',
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  productQuantity: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  starIcon: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 14, 16, 18),
    marginRight: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  ratingText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.primary,
    fontWeight: '600',
  },
  priceContainer: {
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  priceText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(24, 26, 28, 30),
    fontWeight: 'bold',
    color: Colors.primary,
  },
  descriptionContainer: {
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  descriptionText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    lineHeight: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
  },
  buttonContainer: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
  },
  addToCartButton: {
    backgroundColor: Colors.primary,
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  addToCartText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.background,
  },
  addToCartButtonDisabled: {
    backgroundColor: Colors.textSecondary,
    opacity: 0.6,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    backgroundColor: Colors.card,
    marginHorizontal: ResponsiveUtils.getResponsivePadding(),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quantityLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    color: Colors.text,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  quantityButton: {
    width: ResponsiveUtils.getResponsiveSize(32, 36, 40, 44),
    height: ResponsiveUtils.getResponsiveSize(32, 36, 40, 44),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  quantityButtonText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
    fontWeight: 'bold',
    color: Colors.primary,
  },
  quantityButtonTextDisabled: {
    color: Colors.textSecondary,
  },
  quantityText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    color: Colors.text,
    marginHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    minWidth: ResponsiveUtils.getResponsiveSize(30, 32, 34, 36),
    textAlign: 'center',
  },
  errorContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
  },
  errorText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    textAlign: 'center',
  },
  backToHomeButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(24, 28, 32, 36),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  backToHomeText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.background,
  },
});

export default ProductDetailScreen;
