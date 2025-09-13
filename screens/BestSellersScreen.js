import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  TextInput,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import SearchBar from '../components/SearchBar';
import apiService from '../services/ApiService';
import { getProductImage } from '../utils/imageUtils';

const BestSellersScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // popular, price_low, price_high, rating
  const [bestSellers, setBestSellers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load best sellers from API
  useEffect(() => {
    const loadBestSellers = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        console.log('BestSellersScreen: Loading best sellers from API...');
        
        // Initialize API service
        await apiService.init();
        
        const response = await apiService.getBestSellers();
        
        if (response.success && Array.isArray(response.data)) {
          setBestSellers(response.data || []);
          console.log('BestSellersScreen: Best sellers loaded:', response.data?.length || 0);
        } else {
          console.warn('BestSellersScreen: Failed to load best sellers');
          console.log('BestSellersScreen: Response:', response);
          setBestSellers([]);
        }
        
      } catch (error) {
        console.error('BestSellersScreen: Error loading best sellers:', error);
        setError('Failed to load best sellers');
        setBestSellers([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadBestSellers();
  }, []);


  const sortOptions = [
    { id: 'popular', name: 'Most Popular', icon: 'trending-up' },
    { id: 'rating', name: 'Highest Rated', icon: 'star' },
    { id: 'price_low', name: 'Price: Low to High', icon: 'arrow-up' },
    { id: 'price_high', name: 'Price: High to Low', icon: 'arrow-down' }
  ];

  const getSortedProducts = () => {
    let filtered = bestSellers.filter(product => 
      product.name.toLowerCase().includes(searchText.toLowerCase())
    );

    switch(sortBy) {
      case 'popular':
        return filtered.sort((a, b) => (parseInt(b.sold_count) || 0) - (parseInt(a.sold_count) || 0));
      case 'rating':
        return filtered.sort((a, b) => parseFloat(b.rating || 0) - parseFloat(a.rating || 0));
      case 'price_low':
        return filtered.sort((a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0));
      case 'price_high':
        return filtered.sort((a, b) => parseFloat(b.price || 0) - parseFloat(a.price || 0));
      default:
        return filtered;
    }
  };

  const handleProductPress = (product) => {
    navigation.navigate('ProductDetail', { product });
  };

  const renderHeader = () => (
    <View style={[styles.header, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Ionicons name="chevron-back" size={24} color={Colors.primary} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>Best Sellers</Text>
      <TouchableOpacity style={styles.filterButton}>
        <Ionicons name="filter" size={24} color={Colors.text} />
      </TouchableOpacity>
    </View>
  );

  const renderSearchBar = () => (
    <SearchBar
      searchText={searchText}
      setSearchText={setSearchText}
      placeholder="Search best sellers..."
    />
  );

  const renderSortOptions = () => (
    <View style={styles.sortContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.sortContent}
      >
        {sortOptions.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.sortOption,
              sortBy === option.id && styles.selectedSortOption
            ]}
            onPress={() => setSortBy(option.id)}
          >
            <Ionicons 
              name={option.icon} 
              size={16} 
              color={sortBy === option.id ? Colors.background : Colors.text}
              style={styles.sortIcon}
            />
            <Text style={[
              styles.sortText,
              sortBy === option.id && styles.selectedSortText
            ]}>
              {option.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderProductGrid = () => (
    <View style={styles.productGrid}>
      {getSortedProducts().map((product, index) => (
        <TouchableOpacity 
          key={product.id} 
          style={[styles.productCard, index % 2 === 1 && styles.productCardRight]}
          onPress={() => handleProductPress(product)}
        >
            <View style={styles.productImageContainer}>
              {(product.calculated_discount || product.discount_percentage) && (product.calculated_discount || product.discount_percentage) > 0 && (
                <View style={styles.discountBadge}>
                  <Text style={styles.discountText}>{product.calculated_discount || product.discount_percentage}% OFF</Text>
                </View>
              )}
              <View style={styles.bestSellerBadge}>
                <Ionicons name="star" size={12} color="#FFD700" />
                <Text style={styles.bestSellerText}>Best Seller</Text>
              </View>
              <Image source={{ uri: getProductImage(product) }} style={styles.productImage} />
              <TouchableOpacity 
                style={styles.addToCartButton}
                onPress={() => navigation.navigate('ProductDetail', { product })}
              >
                <Ionicons name="add" size={18} color={Colors.background} />
              </TouchableOpacity>
            </View>
            <View style={styles.productInfo}>
              <Text style={styles.productName}>{product.name}</Text>
              <View style={styles.productRating}>
                <Ionicons name="star" size={14} color="#FFD700" />
                <Text style={styles.ratingText}>{product.rating}</Text>
                <Text style={styles.productQuantity}>• {product.quantity}</Text>
              </View>
              <View style={styles.priceContainer}>
                <Text style={styles.productPrice}>₹{parseFloat(product.price || 0).toFixed(2)}</Text>
                {product.original_price && product.original_price !== null && (
                  <Text style={styles.originalPrice}>₹{parseFloat(product.original_price || 0).toFixed(2)}</Text>
                )}
              </View>
              <Text style={styles.soldCount}>{product.sold_count || 0}+ sold</Text>
            </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        {renderHeader()}
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading best sellers...</Text>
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
      {renderSearchBar()}
      {renderSortOptions()}
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {renderProductGrid()}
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
  filterButton: {
    width: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    backgroundColor: '#F8F8F8',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    alignItems: 'center',
    justifyContent: 'center',
  },

  sortContainer: {
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  sortContent: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
  },
  sortOption: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    marginRight: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
  },
  selectedSortOption: {
    backgroundColor: Colors.primary,
  },
  sortIcon: {
    marginRight: ResponsiveUtils.getResponsiveSpacing(6, 7, 8, 9),
  },
  sortText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
    color: Colors.text,
  },
  selectedSortText: {
    color: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
    paddingTop: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  productCard: {
    width: '48%',
    backgroundColor: Colors.card,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productCardRight: {
    marginLeft: '4%',
  },
  productImageContainer: {
    position: 'relative',
  },
  productImage: {
    width: '100%',
    height: ResponsiveUtils.getResponsiveSize(120, 130, 140, 150),
    borderTopLeftRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderTopRightRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  discountBadge: {
    position: 'absolute',
    top: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    left: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    backgroundColor: Colors.primary,
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(6, 7, 8, 9),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    zIndex: 2,
  },
  discountText: {
    color: Colors.background,
    fontSize: ResponsiveUtils.getResponsiveFontSize(9, 10, 11, 12),
    fontWeight: '600',
  },
  bestSellerBadge: {
    position: 'absolute',
    top: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    right: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    backgroundColor: '#FFD700',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(6, 7, 8, 9),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    zIndex: 2,
  },
  bestSellerText: {
    color: Colors.text,
    fontSize: ResponsiveUtils.getResponsiveFontSize(8, 9, 10, 11),
    fontWeight: '600',
    marginLeft: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
  },
  addToCartButton: {
    position: 'absolute',
    bottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    right: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    backgroundColor: Colors.primary,
    width: ResponsiveUtils.getResponsiveSize(32, 34, 36, 38),
    height: ResponsiveUtils.getResponsiveSize(32, 34, 36, 38),
    borderRadius: ResponsiveUtils.getResponsiveSize(16, 17, 18, 19),
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInfo: {
    padding: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  productName: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  productRating: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  ratingText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
    color: Colors.text,
    marginLeft: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  productQuantity: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
  },
  productPrice: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.text,
  },
  originalPrice: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
    marginLeft: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  soldCount: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(11, 12, 13, 14),
    color: Colors.textSecondary,
    fontStyle: 'italic',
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

export default BestSellersScreen;
