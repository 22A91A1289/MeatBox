import React, { useState } from 'react';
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

const BestSellersScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [searchText, setSearchText] = useState('');
  const [sortBy, setSortBy] = useState('popular'); // popular, price_low, price_high, rating

  // Extended best sellers data
  const bestSellers = [
    {
      id: 1,
      name: 'Chicken breast',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
      price: 230.00,
      originalPrice: 255.00,
      rating: 4.8,
      quantity: '500g',
      discount: '10% OFF',
      category: 'Chicken',
      soldCount: 1250
    },
    {
      id: 2,
      name: 'Mutton Cubes',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
      price: 480.00,
      rating: 4.7,
      quantity: '500g',
      discount: null,
      category: 'Mutton',
      soldCount: 890
    },
    {
      id: 3,
      name: 'Chicken Thighs',
      image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400',
      price: 280.00,
      originalPrice: 320.00,
      rating: 4.6,
      quantity: '500g',
      discount: '15% OFF',
      category: 'Chicken',
      soldCount: 756
    },
    {
      id: 4,
      name: 'Boiled Eggs',
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
      price: 50.00,
      rating: 4.9,
      quantity: '10 Eggs',
      discount: null,
      category: 'Eggs',
      soldCount: 2100
    },
    {
      id: 5,
      name: 'Mutton Biryani Cut',
      image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400',
      price: 520.00,
      rating: 4.8,
      quantity: '500g',
      discount: null,
      category: 'Mutton',
      soldCount: 645
    },
    {
      id: 6,
      name: 'Country Eggs',
      image: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400',
      price: 80.00,
      originalPrice: 90.00,
      rating: 4.7,
      quantity: '12 Eggs',
      discount: '10% OFF',
      category: 'Eggs',
      soldCount: 1450
    }
  ];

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
        return filtered.sort((a, b) => b.soldCount - a.soldCount);
      case 'rating':
        return filtered.sort((a, b) => b.rating - a.rating);
      case 'price_low':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price_high':
        return filtered.sort((a, b) => b.price - a.price);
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
            {product.discount && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{product.discount}</Text>
              </View>
            )}
            <View style={styles.bestSellerBadge}>
              <Ionicons name="star" size={12} color="#FFD700" />
              <Text style={styles.bestSellerText}>Best Seller</Text>
            </View>
            <Image source={{ uri: product.image }} style={styles.productImage} />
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
              <Text style={styles.productPrice}>₹{product.price.toFixed(2)}</Text>
              {product.originalPrice && (
                <Text style={styles.originalPrice}>₹{product.originalPrice.toFixed(2)}</Text>
              )}
            </View>
            <Text style={styles.soldCount}>{product.soldCount}+ sold</Text>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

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
});

export default BestSellersScreen;
