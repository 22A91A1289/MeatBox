import { Dimensions, PixelRatio, Platform } from 'react-native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Based on standard iPhone 11 Pro width (375)
const scale = SCREEN_WIDTH / 375;

export const ResponsiveUtils = {
  // Screen size breakpoints
  isSmallScreen: SCREEN_WIDTH < 375,
  isMediumScreen: SCREEN_WIDTH >= 375 && SCREEN_WIDTH < 414,
  isLargeScreen: SCREEN_WIDTH >= 414,
  isExtraLargeScreen: SCREEN_WIDTH >= 768,

  // Responsive size calculation
  getResponsiveSize: (small, medium, large, extraLarge = large) => {
    if (SCREEN_WIDTH < 375) return small;
    if (SCREEN_WIDTH < 414) return medium;
    if (SCREEN_WIDTH < 768) return large;
    return extraLarge;
  },

  // Responsive padding
  getResponsivePadding: () => {
    if (SCREEN_WIDTH < 375) return 16;
    if (SCREEN_WIDTH < 414) return 20;
    if (SCREEN_WIDTH < 768) return 24;
    return 32;
  },

  // Responsive font size
  getResponsiveFontSize: (small, medium, large, extraLarge = large) => {
    if (SCREEN_WIDTH < 375) return small;
    if (SCREEN_WIDTH < 414) return medium;
    if (SCREEN_WIDTH < 768) return large;
    return extraLarge;
  },

  // Responsive margin
  getResponsiveMargin: (small, medium, large, extraLarge = large) => {
    if (SCREEN_WIDTH < 375) return small;
    if (SCREEN_WIDTH < 414) return medium;
    if (SCREEN_WIDTH < 768) return large;
    return extraLarge;
  },

  // Scale factor for consistent sizing
  scale: scale,

  // Normalize size based on screen width
  normalize: (size) => {
    const newSize = size * scale;
    return Math.round(PixelRatio.roundToNearestPixel(newSize));
  },

  // Get screen dimensions
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,

  // Aspect ratio helpers
  isPortrait: SCREEN_HEIGHT > SCREEN_WIDTH,
  isLandscape: SCREEN_WIDTH > SCREEN_HEIGHT,

  // Device type detection
  isTablet: SCREEN_WIDTH >= 768,
  isPhone: SCREEN_WIDTH < 768,

  // Safe area helpers
  getSafeAreaPadding: (insets) => {
    return {
      paddingTop: insets.top,
      paddingBottom: insets.bottom,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    };
  },

  // Bottom tab bar height calculation
  getBottomTabHeight: (insets) => {
    const baseHeight = Platform.OS === 'ios' ? 80 : 60;
    return baseHeight + insets.bottom;
  },

  // Content padding to avoid bottom tab
  getContentBottomPadding: (insets) => {
    const tabHeight = ResponsiveUtils.getBottomTabHeight(insets);
    return tabHeight + 20; // Additional padding for better spacing
  },

  // Status bar height
  getStatusBarHeight: () => {
    return Platform.OS === 'ios' ? 44 : 24;
  },

  // Responsive spacing for different screen sizes
  getResponsiveSpacing: (small, medium, large, extraLarge = large) => {
    if (SCREEN_WIDTH < 375) return small;
    if (SCREEN_WIDTH < 414) return medium;
    if (SCREEN_WIDTH < 768) return large;
    return extraLarge;
  },
};

export default ResponsiveUtils; 