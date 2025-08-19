import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const OnboardingScreen = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const handleNext = () => {
    navigation.navigate('Onboarding2');
  };

  const handleSkip = () => {
    navigation.navigate('Onboarding2');
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      {/* Background decorative shapes */}
      <View style={styles.backgroundShapes}>
        <View style={styles.shape1} />
        <View style={styles.shape2} />
        <View style={styles.shape3} />
        <View style={styles.shape4} />
      </View>

      {/* Main content */}
      <View style={styles.content}>
        {/* Central illustration - Using your MeatBox delivery truck image */}
        <View style={styles.illustrationContainer}>
          <Image
            source={require('../assets/Delivery.jpg')} // Replace with your actual image path
            style={styles.deliveryTruckImage}
            resizeMode="contain"
          />
        </View>

        {/* Text content */}
        <View style={styles.textContainer}>
          <Text style={styles.mainText}>
            Quality meat delivered{'\n'}fresh to you
          </Text>
          <Text style={styles.tagline}>
            premium cuts, guaranteed freshness
          </Text>
        </View>

        {/* Next button */}
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>

      {/* Bottom navigation */}
      <View style={[styles.bottomNavigation, { paddingBottom: insets.bottom + 20 }]}>
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        {/* Navigation dots */}
        {/* <View style={styles.dotsContainer}>
          <View style={[styles.dot, styles.inactiveDot]} />
          <View style={[styles.dot, styles.activeDot]} />
          <View style={[styles.dot, styles.inactiveDot]} />
        </View> */}

        {/* Arrow icon */}
        {/* <TouchableOpacity style={styles.arrowButton} onPress={handleNext}>
          <Text style={styles.arrowText}>→</Text>
        </TouchableOpacity> */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  backgroundShapes: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  shape1: {
    position: 'absolute',
    top: 50,
    left: 20,
    width: 80,
    height: 80,
    backgroundColor: '#FFE5E5',
    borderRadius: 40,
    opacity: 0.6,
  },
  shape2: {
    position: 'absolute',
    top: 80,
    right: 30,
    width: 60,
    height: 60,
    backgroundColor: '#FFE5E5',
    borderRadius: 30,
    opacity: 0.5,
  },
  shape3: {
    position: 'absolute',
    bottom: 200,
    right: 40,
    width: 100,
    height: 100,
    backgroundColor: '#FFE5E5',
    borderRadius: 50,
    opacity: 0.4,
  },
  shape4: {
    position: 'absolute',
    bottom: 150,
    left: 30,
    width: 70,
    height: 70,
    backgroundColor: '#FFE5E5',
    borderRadius: 35,
    opacity: 0.5,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  illustrationContainer: {
    marginBottom: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Updated style for your delivery truck image
  deliveryTruckImage: {
    width: 280,
    height: 200,
    marginBottom: 20,
  },
  textContainer: {
    alignItems: 'center',
    marginBottom: 50,
  },
  mainText: {
    fontSize: 24,
    color: '#8B4513',
    fontFamily: 'cursive',
    textAlign: 'center',
    lineHeight: 32,
    marginBottom: 10,
  },
  tagline: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  nextButton: {
    backgroundColor: '#8B4513',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    minWidth: 120,
  },
  nextButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
  },
  bottomNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingBottom: 30,
  },
  skipButton: {
    padding: 10,
  },
  skipText: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '500',
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  activeDot: {
    backgroundColor: '#FF6B6B',
  },
  inactiveDot: {
    backgroundColor: '#FFB3B3',
  },
  arrowButton: {
    padding: 10,
  },
  arrowText: {
    fontSize: 20,
    color: '#000000',
    fontWeight: 'bold',
  },
});

export default OnboardingScreen;
