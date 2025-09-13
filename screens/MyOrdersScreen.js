// screens/MyOrdersScreen.js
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
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Colors } from '../constants/Colors';
import ResponsiveUtils from '../utils/ResponsiveUtils';
import apiService from '../services/ApiService';

const MyOrdersScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const [selectedTab, setSelectedTab] = useState('all');
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const orderTabs = [
    { id: 'all', name: 'All', count: orders.length },
    { id: 'ongoing', name: 'Ongoing', count: orders.filter(o => o.status === 'ongoing' || o.status === 'processing').length },
    { id: 'delivered', name: 'Delivered', count: orders.filter(o => o.status === 'delivered').length },
  ];

  // Load orders from API and local storage
  const loadOrders = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      console.log('MyOrdersScreen: Loading orders...');
      
      let apiOrders = [];
      let localOrders = [];
      
      // Try to load from API
      try {
        await apiService.init();
        const response = await apiService.getUserOrders();
        
        if (response.success && Array.isArray(response.data)) {
          apiOrders = response.data || [];
          console.log('MyOrdersScreen: API orders loaded:', apiOrders.length, 'orders');
        }
      } catch (apiError) {
        console.warn('MyOrdersScreen: API orders failed, using local storage only:', apiError);
      }
      
      // Load from local storage
      try {
        const AsyncStorage = require('@react-native-async-storage/async-storage').default;
        const localOrdersData = await AsyncStorage.getItem('localOrders');
        if (localOrdersData) {
          localOrders = JSON.parse(localOrdersData);
          console.log('MyOrdersScreen: Local orders loaded:', localOrders.length, 'orders');
        }
      } catch (localError) {
        console.warn('MyOrdersScreen: Local storage error:', localError);
      }
      
      // Combine orders (local orders first, then API orders)
      const allOrders = [...localOrders, ...apiOrders];
      
      // Remove duplicates based on order ID
      const uniqueOrders = allOrders.filter((order, index, self) => 
        index === self.findIndex(o => o.id === order.id || o.order_number === order.order_number)
      );
      
      setOrders(uniqueOrders);
      console.log('MyOrdersScreen: Total orders loaded:', uniqueOrders.length, 'orders');
      
    } catch (error) {
      console.error('MyOrdersScreen: Error loading orders:', error);
      setError('Failed to load orders');
      setOrders([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  // Refresh orders when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      console.log('MyOrdersScreen: Refreshing orders on focus...');
      loadOrders();
    }, [])
  );

  const filteredOrders = orders.filter(order => {
    if (selectedTab === 'all') return true;
    return order.status === selectedTab;
  });

  const handleOrderPress = (order) => {
    // Navigate to Order Status screen
    navigation.navigate('OrderStatus', {
      orderId: order.id,
      order: order, // Pass the full order object
      orderDate: new Date(order.created_at).toLocaleDateString()
    });
  };

  const handleTrackOrder = (order) => {
    // Navigate to Order Status screen for tracking
    navigation.navigate('OrderStatus', {
      orderId: order.id,
      order: order, // Pass the full order object
      orderDate: new Date(order.created_at).toLocaleDateString()
    });
  };

  const handleReorder = (order) => {
    // Navigate back to home or cart with items
    console.log('Reordering:', order.id);
    navigation.navigate('Home');
  };

  const renderHeader = () => (
    <View style={[styles.header, { paddingTop: insets.top + ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 16) }]}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.navigate('Home')}>
        <Ionicons name="chevron-back" size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} color={Colors.primary} />
      </TouchableOpacity>
      <Text style={styles.headerTitle}>My Orders</Text>
      <TouchableOpacity 
        style={styles.refreshButton}
        onPress={loadOrders}
      >
        <Ionicons name="refresh-outline" size={ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26)} color={Colors.primary} />
      </TouchableOpacity>
    </View>
  );

  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabsContent}
      >
        {orderTabs.map((tab) => (
          <TouchableOpacity
            key={tab.id}
            style={[
              styles.tab,
              selectedTab === tab.id && styles.selectedTab
            ]}
            onPress={() => setSelectedTab(tab.id)}
          >
            <Text style={[
              styles.tabText,
              selectedTab === tab.id && styles.selectedTabText
            ]}>
              {tab.name}
            </Text>
            {tab.count > 0 && (
              <View style={[
                styles.tabBadge,
                selectedTab === tab.id && styles.selectedTabBadge
              ]}>
                <Text style={[
                  styles.tabBadgeText,
                  selectedTab === tab.id && styles.selectedTabBadgeText
                ]}>
                  {tab.count}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderOrderItem = (order) => (
    <TouchableOpacity 
      key={order.id} 
      style={styles.orderCard}
      onPress={() => handleOrderPress(order)}
    >
      {/* Order Header */}
      <View style={styles.orderHeader}>
        <View style={styles.orderHeaderLeft}>
          <Text style={styles.orderId}>{order.order_number || order.id}</Text>
          <Text style={styles.orderDate}>{new Date(order.created_at).toLocaleDateString()}</Text>
        </View>
        <View style={[
          styles.statusBadge,
          order.status === 'delivered' ? styles.deliveredBadge : styles.ongoingBadge
        ]}>
          <Text style={[
            styles.statusText,
            order.status === 'delivered' ? styles.deliveredText : styles.ongoingText
          ]}>
            {order.status?.charAt(0).toUpperCase() + order.status?.slice(1) || 'Pending'}
          </Text>
        </View>
      </View>

      {/* Order Items */}
      <View style={styles.orderItems}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.itemsScroll}
        >
          {order.items && order.items.map((item, index) => (
            <View key={index} style={styles.orderItem}>
              <Image source={{ uri: 'https://via.placeholder.com/200x200?text=No+Image' }} style={styles.itemImage} />
              <Text style={styles.itemName} numberOfLines={2}>{item.product_name || item.name}</Text>
              <Text style={styles.itemQuantity}>Qty: {item.quantity}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Order Footer */}
      <View style={styles.orderFooter}>
        <View style={styles.orderTotal}>
          <Text style={styles.totalLabel}>Total: </Text>
          <Text style={styles.totalAmount}>₹{parseFloat(order.total_amount || 0).toFixed(2)}</Text>
        </View>
        
        <View style={styles.orderActions}>
          {order.status === 'delivered' ? (
            <>
              <Text style={styles.deliveryTime}>
                <Ionicons name="checkmark-circle" size={14} color="#4CAF50" /> Delivered
              </Text>
              <TouchableOpacity 
                style={styles.reorderButton}
                onPress={() => handleReorder(order)}
              >
                <Text style={styles.reorderText}>Reorder</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.expectedTime}>
                <Ionicons name="time" size={14} color="#FF9800" /> Expected: {order.expectedAt}
              </Text>
              <TouchableOpacity 
                style={styles.trackButton}
                onPress={() => handleTrackOrder(order)}
              >
                <Text style={styles.trackText}>Track Order</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="receipt-outline" size={80} color="#E0E0E0" />
      <Text style={styles.emptyTitle}>No Orders Found</Text>
      <Text style={styles.emptySubtitle}>
        {selectedTab === 'all' 
          ? "You haven't placed any orders yet."
          : `No ${selectedTab} orders found.`
        }
      </Text>
      <TouchableOpacity 
        style={styles.startShoppingButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Text style={styles.startShoppingText}>Start Shopping</Text>
      </TouchableOpacity>
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
        {renderHeader()}
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading orders...</Text>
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
      {renderTabs()}
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: ResponsiveUtils.getContentBottomPadding(insets) }
        ]}
        showsVerticalScrollIndicator={false}
      >
        {filteredOrders.length > 0 ? (
          filteredOrders.map(renderOrderItem)
        ) : (
          renderEmptyState()
        )}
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
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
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
  refreshButton: {
    width: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    height: ResponsiveUtils.getResponsiveSize(40, 44, 48, 52),
    backgroundColor: '#FFF5F5',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(10, 12, 14, 16),
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabsContainer: {
    backgroundColor: Colors.background,
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  tabsContent: {
    paddingHorizontal: ResponsiveUtils.getResponsivePadding(),
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F8F8',
    borderRadius: ResponsiveUtils.getResponsiveSpacing(20, 22, 24, 26),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  selectedTab: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.text,
  },
  selectedTabText: {
    color: Colors.background,
  },
  tabBadge: {
    backgroundColor: Colors.background,
    borderRadius: ResponsiveUtils.getResponsiveSpacing(10, 11, 12, 13),
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(6, 7, 8, 9),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
    marginLeft: ResponsiveUtils.getResponsiveSpacing(6, 7, 8, 9),
    minWidth: ResponsiveUtils.getResponsiveSize(20, 22, 24, 26),
    alignItems: 'center',
  },
  selectedTabBadge: {
    backgroundColor: '#FFEEEE',
  },
  tabBadgeText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(10, 11, 12, 13),
    fontWeight: 'bold',
    color: Colors.text,
  },
  selectedTabBadgeText: {
    color: Colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: ResponsiveUtils.getResponsivePadding(),
  },
  orderCard: {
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
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  orderHeaderLeft: {
    flex: 1,
  },
  orderId: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
  },
  orderDate: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: Colors.textSecondary,
  },
  statusBadge: {
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(4, 6, 8, 10),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  deliveredBadge: {
    backgroundColor: '#E8F5E8',
  },
  ongoingBadge: {
    backgroundColor: '#FFF3E0',
  },
  statusText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
  },
  deliveredText: {
    color: '#4CAF50',
  },
  ongoingText: {
    color: '#FF9800',
  },
  orderItems: {
    marginBottom: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  itemsScroll: {
    flexDirection: 'row',
  },
  orderItem: {
    alignItems: 'center',
    marginRight: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    width: ResponsiveUtils.getResponsiveSize(80, 85, 90, 95),
  },
  itemImage: {
    width: ResponsiveUtils.getResponsiveSize(60, 65, 70, 75),
    height: ResponsiveUtils.getResponsiveSize(60, 65, 70, 75),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    marginBottom: ResponsiveUtils.getResponsiveSpacing(6, 7, 8, 9),
  },
  itemName: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(2, 3, 4, 5),
  },
  itemQuantity: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(10, 11, 12, 13),
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  orderFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
  },
  orderTotal: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  totalLabel: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    color: Colors.textSecondary,
  },
  totalAmount: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(16, 17, 18, 19),
    fontWeight: 'bold',
    color: Colors.text,
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deliveryTime: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: '#4CAF50',
    fontWeight: '500',
    flex: 1,
  },
  expectedTime: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    color: '#FF9800',
    fontWeight: '500',
    flex: 1,
  },
  reorderButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  reorderText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
    color: Colors.background,
  },
  trackButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.primary,
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(16, 18, 20, 22),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(6, 8, 10, 12),
  },
  trackText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(12, 13, 14, 15),
    fontWeight: '600',
    color: Colors.primary,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(40, 44, 48, 52),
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
    marginBottom: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
    lineHeight: ResponsiveUtils.getResponsiveFontSize(20, 22, 24, 26),
  },
  startShoppingButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: ResponsiveUtils.getResponsiveSpacing(24, 26, 28, 30),
    paddingVertical: ResponsiveUtils.getResponsiveSpacing(12, 14, 16, 18),
    borderRadius: ResponsiveUtils.getResponsiveSpacing(8, 10, 12, 14),
  },
  startShoppingText: {
    fontSize: ResponsiveUtils.getResponsiveFontSize(14, 15, 16, 17),
    fontWeight: '600',
    color: Colors.background,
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

export default MyOrdersScreen;
