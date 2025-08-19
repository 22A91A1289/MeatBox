import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  Image,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const SplashScreen = ({ onAnimationComplete }) => {
  const slideAnim = useRef(new Animated.Value(-width)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const animationSequence = Animated.sequence([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]),
    ]);

    animationSequence.start(() => {
      setTimeout(() => {
        onAnimationComplete();
      }, 2000);
    });
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Animated.View
        style={[
          styles.content,
          {
            transform: [{ translateX: slideAnim }, { scale: scaleAnim }],
          },
        ]}
      >
        <View style={styles.logoContainer}>
          {/* Icon with proper styling for PNG image */}
          <View style={styles.iconWrapper}>
            <Image
              source={require('../assets/Starticon-removebg-preview.jpg')} // Updated to your PNG file
              style={styles.meatboxIcon}
              resizeMode="contain"
            />
          </View>

          {/* Text container with proper alignment */}
          <View style={styles.brandContainer}>
            <Text style={styles.brandName}>MEATBOX</Text>
            <Text style={styles.tagline}>fresh & fast</Text>
          </View>
        </View>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff', // Pure white background for clean PNG icon display
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center', // Proper vertical alignment
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  
  // Icon wrapper for proper styling
  iconWrapper: {
    marginRight: 25,
    // Adding shadow and styling for icon visibility
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  
  // Icon sizing properly matched to text
  meatboxIcon: {
    width: 140,  // Reduced size to balance with text
    height: 140, // Square aspect ratio for clean icon display
  },
  
  brandContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center', // Center the text vertically with icon
  },
  brandName: {
    fontSize: 44,   // Balanced size with icon
    fontWeight: 'bold',
    color: '#2C3E50', // Darker color for better contrast
    letterSpacing: 2,
    lineHeight: 50, // Better line spacing
  },
  tagline: {
    fontSize: 16,   // Smaller, more proportional size
    color: '#7F8C8D', // Subtle gray color
    fontWeight: '400',
    marginTop: 4,   // Reduced margin for better alignment
    letterSpacing: 1,
  },
});

export default SplashScreen;
