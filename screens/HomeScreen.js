import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  StatusBar,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';
import CustomButton from '../components/CustomButton';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import SearchBar from '../components/SearchBar';
import { categories as dummyCategories, bestSellers as dummyBestSellers } from '../constants/DummyData';
import apiService from '../services/ApiService';
import { getProductImage } from '../utils/imageUtils';
import useLocation from '../hooks/useLocation';
import useLocationSimple from '../hooks/useLocationSimple';
import useLocationWorking from '../hooks/useLocationWorking';


// Add error boundary for ResponsiveUtils
const safeResponsiveUtils = {
  getResponsivePadding: () => {
    try {
      return ResponsiveUtils.getResponsivePadding();
    } catch (error) {
      console.warn('ResponsiveUtils error:', error);
      return 20; // fallback value
    }
  },
  getResponsiveSpacing: (small, medium, large, extraLarge = large) => {
    try {
      return ResponsiveUtils.getResponsiveSpacing(small, medium, large, extraLarge);
    } catch (error) {
      console.warn('ResponsiveUtils error:', error);
      return medium; // fallback value
    }
  },
  getResponsiveFontSize: (small, medium, large, extraLarge = large) => {
    try {
      return ResponsiveUtils.getResponsiveFontSize(small, medium, large, extraLarge);
    } catch (error) {
      console.warn('ResponsiveUtils error:', error);
      return medium; // fallback value
    }
  },
  getResponsiveSize: (small, medium, large, extraLarge = large) => {
    try {
      return ResponsiveUtils.getResponsiveSize(small, medium, large, extraLarge);
    } catch (error) {
      console.warn('ResponsiveUtils error:', error);
      return medium; // fallback value
    }
  },
};

const HomeScreen = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [categories, setCategories] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userId, setUserId] = useState(null);
  const insets = useSafeAreaInsets();

  // Initialize location tracking - using working version
  const {
    location,
    address,
    isLoading: locationLoading,
    error: locationError,
    permissionGranted,
    refreshLocation,
  } = useLocationWorking(userId, true);

  // Debug navigation state


  // FIXED: Navigate to the Category tab, not the stack screen
  const handleCategoryPress = (category) => {
    try {
      console.log('HomeScreen: Navigating to Category with:', category.name);
      // Navigate to the Category tab, which will show CategoryScreen
      navigation.navigate('Category', {
        selectedCategory: category.name,
        categoryName: category.name
      });
    } catch (error) {
      console.error('HomeScreen: Navigation error:', error);
      // Fallback navigation
      if (navigation.canGoBack()) {
        navigation.goBack();
      } else {
        navigation.navigate('Home');
      }
    }
  };

  const handleSeeAllPress = () => {
    // Navigate to BestSellers within the HomeStack
    navigation.navigate('BestSellers');
  };

  const handleProductPress = (product) => {
    // Navigate to ProductDetail within the HomeStack
    navigation.navigate('ProductDetail', { product });
  };

  // Load data from API and initialize user
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        console.log('HomeScreen: Loading data from API...');
        
        // Initialize API service and get user info
        const apiInit = await apiService.init();
        if (apiInit.isAuthenticated && apiInit.userId) {
          setUserId(apiInit.userId);
          console.log('HomeScreen: User authenticated:', apiInit.userId);
        }
        
        // Load categories and best sellers in parallel
        const [categoriesResponse, bestSellersResponse] = await Promise.all([
          apiService.getCategories(),
          apiService.getBestSellers()
        ]);
        
        if (categoriesResponse.success && Array.isArray(categoriesResponse.data)) {
          console.log('HomeScreen: Categories API Response:', JSON.stringify(categoriesResponse.data, null, 2));
          setCategories(categoriesResponse.data || []);
          console.log('HomeScreen: Categories loaded:', categoriesResponse.data?.length || 0);
        } else {
          console.warn('HomeScreen: Failed to load categories, using dummy data');
          console.log('HomeScreen: Categories response:', categoriesResponse);
          setCategories(dummyCategories);
        }
        
        if (bestSellersResponse.success && Array.isArray(bestSellersResponse.data)) {
          console.log('HomeScreen: Best Sellers API Response:', JSON.stringify(bestSellersResponse.data, null, 2));
          setBestSellers(bestSellersResponse.data || []);
          console.log('HomeScreen: Best sellers loaded:', bestSellersResponse.data?.length || 0);
        } else {
          console.warn('HomeScreen: Failed to load best sellers, using dummy data');
          console.log('HomeScreen: Best sellers response:', bestSellersResponse);
          setBestSellers(dummyBestSellers);
        }
        
        console.log('HomeScreen: Data loaded successfully');
        
      } catch (error) {
        console.error('HomeScreen: Error loading data:', error);
        setError('Failed to load data');
        
        // Fallback to dummy data
        setCategories(dummyCategories);
        setBestSellers(dummyBestSellers);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  const renderHeader = () => (
    <View style={homeStyles.header}>
      <View style={homeStyles.locationContainer}>
        <Ionicons name="location" size={20} color={Colors.primary} />
        <View style={homeStyles.locationTextContainer}>
          <Text style={homeStyles.deliverText}>Deliver to</Text>
          <View style={homeStyles.locationRow}>
            <Text style={homeStyles.locationText}>
              {locationLoading ? 'Getting location...' : 
               locationError ? 'Location unavailable' : 
               address || 'Unknown location'}
            </Text>
            <TouchableOpacity onPress={refreshLocation} style={homeStyles.refreshButton}>
              <Ionicons 
                name="refresh-outline" 
                size={16} 
                color={Colors.primary} 
                style={locationLoading ? homeStyles.refreshingIcon : null}
              />
            </TouchableOpacity>
            <Ionicons name="chevron-down" size={16} color={Colors.primary} />
          </View>
        </View>
      </View>
      <TouchableOpacity 
        onPress={() => navigation.navigate('Profile')}
        style={homeStyles.profileButton}
      >
        <Ionicons name="person-outline" size={20} color={Colors.text} />
      </TouchableOpacity>
    </View>
  );

  const renderSearchBar = () => (
    <SearchBar
      searchText={searchText}
      setSearchText={setSearchText}
      placeholder="Search for products..."
    />
  );

  const renderPromotionalBanner = () => (
    <View style={homeStyles.bannerContainer}>
      <View style={homeStyles.banner}>
        <View style={homeStyles.bannerLeft}>
          <Text style={homeStyles.bannerSubtitle}>juicy tender delicious</Text>
          <Text style={homeStyles.bannerTitle}>FRESH MEAT!!</Text>
          <Text style={homeStyles.bannerDescription}>Clean & Fast Every time..</Text>
          
          <View style={homeStyles.bannerButtons}>
            <CustomButton
              title="Shop Now"
              onPress={() => navigation.navigate('Category')}
              style={homeStyles.shopNowButton}
              textStyle={homeStyles.shopNowText}
              variant="secondary"
            />
            <CustomButton
              title="Login"
              onPress={() => navigation.navigate('Profile')}
              style={homeStyles.loginButton}
              textStyle={homeStyles.loginButtonText}
              variant="secondary"
            />
            <CustomButton
              title="Sign Up"
              onPress={() => navigation.navigate('Profile')}
              style={homeStyles.createAccountButton}
              textStyle={homeStyles.createAccountText}
              variant="primary"
            />
          </View>
        </View>
        
        <View style={homeStyles.bannerRight}>
          <View style={homeStyles.foodPlate}>
            <Ionicons name="restaurant-outline" size={64} color={Colors.background} />
          </View>
          <Ionicons name="leaf-outline" size={24} color={Colors.background} style={homeStyles.herbsIcon} />
          <Ionicons name="nutrition-outline" size={20} color={Colors.background} style={homeStyles.spiceIcon} />
        </View>
      </View>
    </View>
  );

  const renderCategories = () => (
    <View style={homeStyles.categoriesContainer}>
      <Text style={homeStyles.sectionTitle}>Categories</Text>
      {isLoading ? (
        <View style={homeStyles.loadingContainer}>
          <Text style={homeStyles.loadingText}>Loading categories...</Text>
        </View>
      ) : error ? (
        <View style={homeStyles.errorContainer}>
          <Text style={homeStyles.errorText}>{error}</Text>
        </View>
      ) : categories.length > 0 ? (
        <View style={homeStyles.categoriesList}>
          {categories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={homeStyles.categoryCard}
              onPress={() => handleCategoryPress(category)}
            >
              <Text style={[homeStyles.categoryIcon, { color: category.color }]}>
                {category.icon || '🍖'}
              </Text>
              <Text style={homeStyles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <View style={homeStyles.emptyContainer}>
          <Text style={homeStyles.emptyText}>No categories available</Text>
        </View>
      )}
    </View>
  );

  const renderBestSellers = () => (
    <View style={homeStyles.bestSellersContainer}>
      <View style={homeStyles.bestSellersHeader}>
        <Text style={homeStyles.sectionTitle}>Best Sellers</Text>
        <TouchableOpacity onPress={handleSeeAllPress} style={homeStyles.seeAllContainer}>
          <Text style={homeStyles.seeAllText}>See All</Text>
          <Ionicons name="chevron-forward" size={16} color={Colors.primary} />
        </TouchableOpacity>
      </View>
      
      {isLoading ? (
        <View style={homeStyles.loadingContainer}>
          <Text style={homeStyles.loadingText}>Loading products...</Text>
        </View>
      ) : error ? (
        <View style={homeStyles.errorContainer}>
          <Text style={homeStyles.errorText}>{error}</Text>
        </View>
      ) : bestSellers.length > 0 ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={homeStyles.bestSellersList}
          snapToAlignment="start"
          decelerationRate="fast"
        >

          {bestSellers.map((product) => (
            <TouchableOpacity
              key={product.id}
              style={homeStyles.productCard}
              onPress={() => handleProductPress(product)}
            >
              <View style={homeStyles.productImageContainer}>
                <Image 
                  source={{ uri: getProductImage(product) }} 
                  style={homeStyles.productImage} 
                />
                {(product.calculated_discount || product.discount_percentage) && (product.calculated_discount || product.discount_percentage) > 0 && (
                  <View style={homeStyles.discountBadge}>
                    <Text style={homeStyles.discountText}>{product.calculated_discount || product.discount_percentage}% OFF</Text>
                  </View>
                )}
                <TouchableOpacity 
                  style={homeStyles.addToCartButton}
                  onPress={() => navigation.navigate('ProductDetail', { product })}
                >
                  <Ionicons name="add-outline" size={16} color={Colors.background} />
                </TouchableOpacity>
              </View>
              
              <View style={homeStyles.productInfo}>
                <Text style={homeStyles.productName}>{product.name}</Text>
                <View style={homeStyles.productRating}>
                  <Ionicons name="star" size={12} color="#FFD700" />
                  <Text style={homeStyles.ratingText}>
                    {product.rating}
                  </Text>
                  <Text style={homeStyles.productQuantity}>
                    • {product.quantity}
                  </Text>
                </View>
                <Text style={homeStyles.productPrice}>₹{parseFloat(product.price || 0).toFixed(2)}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <View style={homeStyles.emptyContainer}>
          <Text style={homeStyles.emptyText}>No products available</Text>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={[homeStyles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <ScrollView style={homeStyles.scrollView} contentContainerStyle={homeStyles.scrollContent}>
        {renderHeader()}
        {renderSearchBar()}
        
        
        {renderPromotionalBanner()}
        {renderCategories()}
        {renderBestSellers()}
      </ScrollView>
    </SafeAreaView>
  );
  };

// FIXED: Renamed styles to homeStyles to avoid conflicts and ensure proper scoping
const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: safeResponsiveUtils.getResponsivePadding(),
    paddingBottom: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    backgroundColor: Colors.background,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  locationTextContainer: {
    flex: 1,
    marginLeft: safeResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  deliverText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  refreshButton: {
    padding: 4,
    marginRight: 8,
  },
  refreshingIcon: {
    transform: [{ rotate: '45deg' }],
  },
  profileButton: {
    width: safeResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: safeResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    backgroundColor: '#F8F8F8',
    borderRadius: safeResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },

  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: safeResponsiveUtils.getResponsiveSpacing(40, 48, 56, 64), // Increased main view height
  },
  bannerContainer: {
    paddingHorizontal: safeResponsiveUtils.getResponsivePadding(),
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  banner: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderRadius: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    overflow: 'hidden',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  bannerLeft: {
    flex: 1,
    backgroundColor: Colors.pink,
    padding: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    justifyContent: 'center',
  },
  bannerSubtitle: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.background,
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  bannerTitle: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
    fontWeight: 'bold',
    color: Colors.background,
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  bannerDescription: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.background,
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  bannerButtons: {
    flexDirection: 'row',
    gap: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    flexWrap: 'wrap',
  },
  shopNowButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
  },
  shopNowText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
  },
  bannerRight: {
    flex: 1,
    backgroundColor: Colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  foodPlate: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  herbsIcon: {
    position: 'absolute',
    top: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    right: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  spiceIcon: {
    position: 'absolute',
    bottom: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    left: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  categoriesContainer: {
    paddingHorizontal: safeResponsiveUtils.getResponsivePadding(),
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  sectionTitle: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  categoriesList: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  categoryCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    alignItems: 'center',
    marginHorizontal: safeResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryIcon: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(32, 34, 36, 38),
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
  },
  categoryName: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    marginTop: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
  },
  bestSellersContainer: {
    paddingHorizontal: safeResponsiveUtils.getResponsivePadding(),
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingBottom: safeResponsiveUtils.getResponsiveSpacing(32, 40, 48, 56), // Increased bottom padding
  },
  bestSellersHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  seeAllContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.primary,
    fontWeight: '600',
    marginRight: safeResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  bestSellersList: {
    paddingRight: safeResponsiveUtils.getResponsivePadding(),
    paddingLeft: 0, // Remove left padding to eliminate gap
  },

  productCard: {
    width: safeResponsiveUtils.getResponsiveSize(160, 170, 180, 190),
    backgroundColor: Colors.card,
    borderRadius: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    marginRight: safeResponsiveUtils.getResponsiveSpacing(18, 20, 22, 24),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: safeResponsiveUtils.getResponsiveSize(180, 200, 220, 240),
  },

  productImageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: safeResponsiveUtils.getResponsiveSize(100, 110, 120, 130),
    borderTopLeftRadius: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderTopRightRadius: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  discountBadge: {
    position: 'absolute',
    top: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    left: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    backgroundColor: Colors.primary,
    paddingHorizontal: safeResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
    borderRadius: safeResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    zIndex: 1,
  },

  discountText: {
    color: Colors.background,
    fontSize: safeResponsiveUtils.getResponsiveFontSize(10, 11, 12, 13),
    fontWeight: '600',
  },
  addToCartButton: {
    position: 'absolute',
    bottom: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    right: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    backgroundColor: Colors.primary,
    width: safeResponsiveUtils.getResponsiveSize(32, 36, 40, 44),
    height: safeResponsiveUtils.getResponsiveSize(32, 36, 40, 44),
    borderRadius: safeResponsiveUtils.getResponsiveSize(16, 18, 20, 22),
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInfo: {
    padding: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  productRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  ratingText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
    color: Colors.text,
    marginLeft: safeResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  productQuantity: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
  },
  productPrice: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.text,
  },
  bannerButtons: {
    flexDirection: 'row',
    gap: safeResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  loginButton: {
    paddingHorizontal: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
  },
  loginButtonText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
  },
  createAccountButton: {
    paddingHorizontal: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
  },
  createAccountText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
  },
  // Loading, Error, and Empty States
  loadingContainer: {
    padding: safeResponsiveUtils.getResponsiveSpacing(20, 24, 28, 32),
    alignItems: 'center',
  },
  loadingText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  errorContainer: {
    padding: safeResponsiveUtils.getResponsiveSpacing(20, 24, 28, 32),
    alignItems: 'center',
  },
  errorText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.error || '#EF4444',
  },
  emptyContainer: {
    padding: safeResponsiveUtils.getResponsiveSpacing(20, 24, 28, 32),
    alignItems: 'center',
  },
  emptyText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
});

export default HomeScreen;
