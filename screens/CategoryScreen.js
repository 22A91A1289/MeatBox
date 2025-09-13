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
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import SearchBar from '../components/SearchBar';
import { categories as dummyCategories } from '../constants/DummyData';
import apiService from '../services/ApiService';
import { getProductImage } from '../utils/imageUtils';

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

const CategoryScreen = ({ navigation, route }) => {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(route?.params?.selectedCategory || 'All');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const insets = useSafeAreaInsets();

  // Load data from API
  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        console.log('CategoryScreen: Loading data from API...');
        
        // Initialize API service
        await apiService.init();
        
        // Load categories and products in parallel
        const [categoriesResponse, productsResponse] = await Promise.all([
          apiService.getCategories(),
          apiService.getProducts()
        ]);
        
        if (categoriesResponse.success && Array.isArray(categoriesResponse.data)) {
          const formattedCategories = categoriesResponse.data.map((cat, index) => ({
            ...cat,
            iconName: ['local-dining', 'restaurant', 'egg-alt', 'fish'][index] || 'category',
            color: cat.color
          }));
          setCategories(formattedCategories);
          console.log('CategoryScreen: Categories loaded:', formattedCategories.length);
        } else {
          console.warn('CategoryScreen: Failed to load categories, using dummy data');
          console.log('CategoryScreen: Categories response:', categoriesResponse);
          setCategories(dummyCategories.map((cat, index) => ({
            ...cat,
            iconName: ['local-dining', 'restaurant', 'egg-alt'][index] || 'category',
            color: cat.color
          })));
        }
        
        if (productsResponse.success) {
          setProducts(productsResponse.data || []);
          console.log('CategoryScreen: Products loaded:', productsResponse.data?.length || 0);
        } else {
          console.warn('CategoryScreen: Failed to load products, using empty array');
          setProducts([]);
        }
        
        console.log('CategoryScreen: Data loaded successfully');
        
      } catch (error) {
        console.error('CategoryScreen: Error loading data:', error);
        setError('Failed to load data');
        
        // Fallback to dummy data
        setCategories(dummyCategories.map((cat, index) => ({
          ...cat,
          iconName: ['local-dining', 'restaurant', 'egg-alt'][index] || 'category',
          color: cat.color
        })));
        setProducts([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  // Update category when route params change
  useEffect(() => {
    console.log('CategoryScreen: Route params changed:', route?.params);
    if (route?.params?.selectedCategory) {
      console.log('CategoryScreen: Setting selected category to:', route.params.selectedCategory);
      setSelectedCategory(route.params.selectedCategory);
    }
  }, [route?.params?.selectedCategory]);

  // Filter products based on selected category and search text
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category_name === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchText.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Navigate to ProductDetail within the CategoryStack
  const handleProductPress = (product) => {
    navigation.navigate('ProductDetail', { product });
  };

  const handleAddToCart = (product) => {
    // Navigate to ProductDetail so user can select quantity and add to cart
    navigation.navigate('ProductDetail', { product });
  };

  // FIXED: Safe back navigation - go back to previous screen
  const handleBackPress = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      // If we can't go back, navigate to Home tab
      navigation.navigate('Home');
    }
  };

  const renderHeader = () => (
    <View style={categoryStyles.header}>
      <TouchableOpacity onPress={handleBackPress} style={categoryStyles.backButton}>
        <Ionicons name="arrow-back" size={24} color={Colors.primary} />
      </TouchableOpacity>
      
      <View style={categoryStyles.locationContainer}>
        <Ionicons name="location-outline" size={20} color={Colors.primary} />
        <View style={categoryStyles.locationTextContainer}>
          <Text style={categoryStyles.deliverText}>Deliver to</Text>
          <View style={categoryStyles.locationRow}>
            <Text style={categoryStyles.locationText}>Machavaram, Keymart, 533261</Text>
            <Ionicons name="chevron-down" size={16} color={Colors.primary} />
          </View>
        </View>
      </View>
      
      <TouchableOpacity 
        onPress={() => navigation.navigate('Profile')} 
        style={categoryStyles.profileButton}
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

  const renderCategoryTitle = () => (
    <View style={categoryStyles.categoryTitleSection}>
      <Text style={categoryStyles.categoryTitle}>
        {selectedCategory === 'All' ? 'All Categories' : selectedCategory}
      </Text>
    </View>
  );

  const renderCategoryFilters = () => (
    <View style={categoryStyles.categoryFiltersContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={categoryStyles.categoryFiltersList}
      >
        <TouchableOpacity
          style={[
            categoryStyles.categoryFilter,
            selectedCategory === 'All' && categoryStyles.selectedCategoryFilter
          ]}
          onPress={() => setSelectedCategory('All')}
        >
          <Text style={[
            categoryStyles.categoryFilterText,
            selectedCategory === 'All' && categoryStyles.selectedCategoryFilterText
          ]}>
            All
          </Text>
        </TouchableOpacity>
        
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              categoryStyles.categoryFilter,
              selectedCategory === category.name && categoryStyles.selectedCategoryFilter
            ]}
            onPress={() => setSelectedCategory(category.name)}
          >
            <MaterialIcons
              name={category.iconName}
              size={16}
              color={selectedCategory === category.name ? Colors.background : Colors.text}
              style={categoryStyles.categoryFilterIcon}
            />
            <Text style={[
              categoryStyles.categoryFilterText,
              selectedCategory === category.name && categoryStyles.selectedCategoryFilterText
            ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderProducts = () => {
    if (filteredProducts.length === 0) {
      return (
        <View style={categoryStyles.emptyState}>
          <Ionicons name="basket-outline" size={64} color={Colors.textSecondary} />
          <Text style={categoryStyles.emptyTitle}>No products found</Text>
          <Text style={categoryStyles.emptySubtitle}>
            {searchText 
              ? `No products found for "${searchText}"` 
              : `Try adjusting your search or category filter to find what you're looking for.`
            }
          </Text>
          
          <TouchableOpacity
            style={categoryStyles.clearSearchButton}
            onPress={() => {
              setSearchText('');
              setSelectedCategory('All');
            }}
          >
            <Text style={categoryStyles.clearSearchText}>Clear Filters</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return (
      <View style={categoryStyles.productsContainer}>
        {filteredProducts.map((product) => (
          <TouchableOpacity
            key={product.id}
            style={categoryStyles.productCard}
            onPress={() => handleProductPress(product)}
          >
            <Image source={{ uri: getProductImage(product) }} style={categoryStyles.productImage} />
            <View style={categoryStyles.productInfo}>
              <Text style={categoryStyles.productName}>{product.name}</Text>
              <View style={categoryStyles.productRating}>
                <Ionicons name="star" size={14} color="#FFD700" />
                <Text style={categoryStyles.ratingText}>
                  {product.rating}
                </Text>
                <Text style={categoryStyles.productQuantity}>
                  • {product.quantity}
                </Text>
              </View>
              <Text style={categoryStyles.productPrice}>₹{parseFloat(product.price || 0).toFixed(2)}</Text>
            </View>
            <TouchableOpacity 
              style={categoryStyles.addToCartButton}
              onPress={(e) => {
                e.stopPropagation();
                handleAddToCart(product);
              }}
            >
              <Ionicons name="add" size={20} color={Colors.background} />
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={[categoryStyles.container, { paddingTop: insets.top }]}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        {renderHeader()}
        <View style={categoryStyles.loadingContainer}>
          <Text style={categoryStyles.loadingText}>Loading products...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={[categoryStyles.container, { paddingTop: insets.top }]}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        {renderHeader()}
        <View style={categoryStyles.errorContainer}>
          <Text style={categoryStyles.errorText}>{error}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[categoryStyles.container, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      {renderHeader()}
      {renderCategoryTitle()}
      {renderSearchBar()}
      {renderCategoryFilters()}
      <ScrollView style={categoryStyles.scrollView} contentContainerStyle={categoryStyles.scrollContent}>
        {renderProducts()}
      </ScrollView>
    </SafeAreaView>
  );
};

// FIXED: Moved styles definition after the component
const categoryStyles = StyleSheet.create({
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
  backButton: {
    width: safeResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: safeResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    backgroundColor: '#FFF5F5',
    borderRadius: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryTitleSection: {
    paddingHorizontal: safeResponsiveUtils.getResponsivePadding(),
    paddingBottom: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    backgroundColor: Colors.background,
  },
  categoryTitle: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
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

  categoryFiltersContainer: {
    paddingHorizontal: safeResponsiveUtils.getResponsivePadding(),
    paddingBottom: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  categoryFiltersList: {
    paddingRight: safeResponsiveUtils.getResponsivePadding(),
  },
  categoryFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    paddingHorizontal: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    borderRadius: safeResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
    marginRight: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedCategoryFilter: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryFilterIcon: {
    marginRight: safeResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  categoryFilterText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
  },
  selectedCategoryFilterText: {
    color: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  productsContainer: {
    paddingHorizontal: safeResponsiveUtils.getResponsivePadding(),
  },
  productCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    borderRadius: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    padding: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  productImage: {
    width: safeResponsiveUtils.getResponsiveSize(80, 85, 90, 95),
    height: safeResponsiveUtils.getResponsiveSize(80, 85, 90, 95),
    borderRadius: safeResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    marginRight: safeResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    backgroundColor: '#F5F5F5',
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  productRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  ratingText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
    marginLeft: safeResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  productQuantity: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  productPrice: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.text,
  },
  addToCartButton: {
    backgroundColor: Colors.primary,
    width: safeResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: safeResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    borderRadius: safeResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
    paddingHorizontal: safeResponsiveUtils.getResponsivePadding(),
  },
  emptyTitle: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(18, 20, 22, 24),
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: safeResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
    marginBottom: safeResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
  },
  clearSearchButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: safeResponsiveUtils.getResponsiveSpacing(20, 22, 24, 28),
    paddingVertical: safeResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    borderRadius: safeResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  clearSearchText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
    color: Colors.textSecondary,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: safeResponsiveUtils.getResponsiveFontSize(16, 18, 20, 22),
    color: Colors.error,
    textAlign: 'center',
  },
});

export default CategoryScreen;
