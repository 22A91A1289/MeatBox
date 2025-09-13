import React from 'react';
import { Platform, Dimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import Ionicons from 'react-native-vector-icons/Ionicons';

/* ───────────────  screens  ─────────────── */
import HomeScreen            from '../screens/HomeScreen';
import CategoryScreen        from '../screens/CategoryScreen';
import BestSellersScreen     from '../screens/BestSellersScreen';
import ProductDetailScreen   from '../screens/ProductDetailScreen';
import CartScreen            from '../screens/CartScreen';
import CartListScreen        from '../screens/CartListScreen';
import PaymentScreen         from '../screens/PaymentScreen';
import OrderSuccessScreen    from '../screens/OrderSuccessScreen';
import OrderSuccessScreenNew from '../screens/OrderSuccessScreenNew';
import OrderStatusScreen     from '../screens/OrderStatusScreenNew';
import MyOrdersScreen        from '../screens/MyOrdersScreen';
import ProfileScreen         from '../screens/ProfileScreen';
/* ────────────────────────────────────────── */

const Tab   = createBottomTabNavigator();
const Stack = createStackNavigator();
const { width } = Dimensions.get('window');

/* ───────────────  common stack options  ─────────────── */
const slideFromRight = {
  headerShown: false,
  cardStyleInterpolator: ({ current, layouts }) => ({
    cardStyle: {
      transform: [
        {
          translateX: current.progress.interpolate({
            inputRange: [0, 1],
            outputRange: [layouts.screen.width, 0],
          }),
        },
      ],
    },
  }),
};
/* ─────────────────────────────────────────────────────── */

const HomeStack = () => (
  <Stack.Navigator screenOptions={slideFromRight}>
    <Stack.Screen name="HomeMain"      component={HomeScreen} />
    <Stack.Screen name="BestSellers"   component={BestSellersScreen} />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
  </Stack.Navigator>
);

const CategoryStack = () => (
  <Stack.Navigator screenOptions={slideFromRight}>
    <Stack.Screen name="CategoryMain"  component={CategoryScreen} />
    <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
  </Stack.Navigator>
);

const CartStack = () => (
  <Stack.Navigator screenOptions={slideFromRight}>
    <Stack.Screen name="CartMain"      component={CartScreen} />
    <Stack.Screen name="CartList"      component={CartListScreen} />
    <Stack.Screen name="Payment"       component={PaymentScreen} />
    <Stack.Screen name="OrderSuccess"  component={OrderSuccessScreenNew} />
    <Stack.Screen name="OrderStatus"   component={OrderStatusScreen} />
  </Stack.Navigator>
);

const MyOrdersStack = () => (
  <Stack.Navigator screenOptions={slideFromRight}>
    <Stack.Screen name="MyOrdersMain" component={MyOrdersScreen} />
    <Stack.Screen name="OrderStatus"  component={OrderStatusScreen} />
  </Stack.Navigator>
);

const ProfileStack = () => (
  <Stack.Navigator screenOptions={slideFromRight}>
    <Stack.Screen name="ProfileMain" component={ProfileScreen} />
  </Stack.Navigator>
);

/* ───────────────  bottom-tab navigator  ─────────────── */
const MainTabNavigator = () => {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let icon = 'home-outline';
          if      (route.name === 'Home')      icon = focused ? 'home'     : 'home-outline';
          else if (route.name === 'Category')  icon = focused ? 'apps'     : 'apps-outline';
          else if (route.name === 'Cart')      icon = focused ? 'cart'     : 'cart-outline';
          else if (route.name === 'MyOrders')  icon = focused ? 'receipt'  : 'receipt-outline';
          else if (route.name === 'Profile')   icon = focused ? 'person'   : 'person-outline';
          return <Ionicons name={icon} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#ff4d4f',
        tabBarInactiveTintColor: 'gray',
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 80 + insets.bottom : 60 + insets.bottom,
          paddingTop: 8,
          paddingBottom: Platform.OS === 'ios' ? insets.bottom : Math.max(insets.bottom, 16),
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          backgroundColor: '#fff',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
          elevation: 8,
          position: 'absolute',
          bottom: 0, left: 0, right: 0,
        },
        tabBarLabelStyle: {
          fontSize: width * 0.025,
          fontWeight: '500',
          marginTop: 4,
        },
        tabBarIconStyle: { marginTop: 4 },
      })}
    >
      <Tab.Screen name="Home"     component={HomeStack} />
      <Tab.Screen name="Category" component={CategoryStack} />
      <Tab.Screen name="Cart"     component={CartStack} />
      <Tab.Screen name="MyOrders" component={MyOrdersStack} />
      <Tab.Screen name="Profile"  component={ProfileStack} />
    </Tab.Navigator>
  );
};

export default function AppNavigator() {
  return <MainTabNavigator />;
}
