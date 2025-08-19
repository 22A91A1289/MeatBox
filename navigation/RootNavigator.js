import React, { useState, useEffect } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';

import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import OnboardingScreen2 from '../screens/OnboardingScreen2';
import CreateAccountScreen from '../screens/CreateAccountScreen';
import LoginScreen from '../screens/LoginScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import BestSellersScreen from '../screens/BestSellersScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import CategoryScreen from '../screens/CategoryScreen';
import AppNavigator from './AppNavigator';

const Stack = createStackNavigator();

const RootNavigator = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Monitor authentication state changes
  useEffect(() => {
    console.log('=== AUTH STATE CHANGED ===');
    console.log('isAuthenticated is now:', isAuthenticated);
    console.log('Will show MainApp:', isAuthenticated);
  }, [isAuthenticated]);

  const handleSplashComplete = () => {
    setIsLoading(false);
  };

  const handleLoginSuccess = () => {
    console.log('=== LOGIN SUCCESS DEBUG ===');
    console.log('Before: isAuthenticated =', isAuthenticated);
    
    // Force state update
    setIsAuthenticated((prevState) => {
      console.log('Setting isAuthenticated from', prevState, 'to true');
      return true;
    });
    
    console.log('After: set isAuthenticated to true');
    
    // Add a small delay to ensure state update
    setTimeout(() => {
      console.log('Delayed check - isAuthenticated:', isAuthenticated);
    }, 100);
  };

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoading ? (
          <Stack.Screen name="Splash">
            {(props) => (
              <SplashScreen {...props} onAnimationComplete={handleSplashComplete} />
            )}
          </Stack.Screen>
        ) : (
          <>
            {!isAuthenticated ? (
              <>
                <Stack.Screen name="Onboarding">
                  {(props) => (
                    <OnboardingScreen {...props} />
                  )}
                </Stack.Screen>
                <Stack.Screen name="Onboarding2">
                  {(props) => (
                    <OnboardingScreen2 {...props} />
                  )}
                </Stack.Screen>
                <Stack.Screen name="Login">
                  {(props) => (
                    <LoginScreen {...props} onLoginSuccess={handleLoginSuccess} />
                  )}
                </Stack.Screen>
                <Stack.Screen name="CreateAccount">
                  {(props) => (
                    <CreateAccountScreen {...props} onLoginSuccess={handleLoginSuccess} />
                  )}
                </Stack.Screen>
                <Stack.Screen name="ForgotPassword">
                  {(props) => (
                    <ForgotPasswordScreen {...props} />
                  )}
                </Stack.Screen>
                <Stack.Screen name="BestSellersGuest">
                  {(props) => (
                    <BestSellersScreen {...props} />
                  )}
                </Stack.Screen>
                <Stack.Screen name="ProductDetailGuest">
                  {(props) => (
                    <ProductDetailScreen {...props} />
                  )}
                </Stack.Screen>
                <Stack.Screen name="CategoryGuest">
                  {(props) => (
                    <CategoryScreen {...props} />
                  )}
                </Stack.Screen>
              </>
            ) : (
              <Stack.Screen name="MainApp" component={AppNavigator} />
            )}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
