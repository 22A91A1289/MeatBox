# Meatbox - React Native App

A fully responsive React Native food delivery app with modern UI design.

## Features

- **Fully Responsive Design**: Adapts to different screen sizes and orientations
- **Modern UI**: Clean, intuitive interface with smooth animations
- **Bottom Navigation**: Easy navigation between different sections
- **Profile Management**: Complete user profile with editable information
- **Product Details**: Detailed product view with search functionality
- **Shopping Cart**: Add products to cart with quantity management

## Responsive Design Implementation

### Screen Size Breakpoints

The app uses the following breakpoints for responsive design:

- **Small Screen**: < 375px (iPhone SE, small Android devices)
- **Medium Screen**: 375px - 413px (iPhone 11, 12, 13, most Android phones)
- **Large Screen**: 414px - 767px (iPhone 11 Pro Max, 12 Pro Max, 13 Pro Max)
- **Extra Large Screen**: ≥ 768px (Tablets, large devices)

### Responsive Utilities

The app includes a comprehensive responsive utility system in `utils/ResponsiveUtils.js`:

```javascript
import ResponsiveUtils from '../utils/ResponsiveUtils';

// Get responsive sizes
const size = ResponsiveUtils.getResponsiveSize(16, 18, 20, 24);

// Get responsive padding
const padding = ResponsiveUtils.getResponsivePadding();

// Get responsive font sizes
const fontSize = ResponsiveUtils.getResponsiveFontSize(14, 16, 18, 20);

// Check device type
const isTablet = ResponsiveUtils.isTablet;
const isPhone = ResponsiveUtils.isPhone;
```

### Responsive Features

1. **Adaptive Typography**: Font sizes scale appropriately for different screen sizes
2. **Flexible Layouts**: Components adjust spacing and sizing based on screen dimensions
3. **Touch-Friendly**: Buttons and interactive elements maintain appropriate touch targets
4. **Orientation Support**: Layouts adapt to portrait and landscape orientations

## Screen Features

### Profile Screen
- **Header**: Back button, title, and notification bell
- **Profile Picture**: Circular avatar with edit button overlay
- **Personal Information**: Name, address, and gender
- **Contact Information**: Phone number and email
- **Action Buttons**: Logout link and Edit button
- **Responsive Design**: All elements scale appropriately

### Cart Screen
- **Search Bar**: Prominent search functionality with clear button
- **Product Image Carousel**: Large product image with pagination dots
- **Product Information**: Name, quantity, rating, and price
- **High Demand Tag**: Special tag for popular products
- **Product Description**: Detailed product information
- **Add to Cart Button**: Prominent call-to-action button
- **Responsive Design**: Adapts to all screen sizes

## Project Structure

```
Meatbox/
├── components/          # Reusable UI components
├── constants/          # App constants and colors
├── navigation/         # Navigation configuration
│   ├── AppNavigator.js    # Main tab navigation
│   └── ProductStack.js    # Product-related screens
├── screens/           # App screens
│   ├── HomeScreen.js
│   ├── CategoryScreen.js
│   ├── CartScreen.js
│   └── ProfileScreen.js
├── utils/             # Utility functions
│   └── ResponsiveUtils.js  # Responsive design utilities
└── assets/            # Images and static assets
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the app:
   ```bash
   npx react-native run-android
   # or
   npx react-native run-ios
   ```

## Navigation Structure

The app uses a combination of tab navigation and stack navigation:

- **Tab Navigator**: Main navigation between Home, Category, Cart, Orders, and Profile
- **Stack Navigator**: Handles category-related screens

## Responsive Design Best Practices

1. **Use ResponsiveUtils**: Always use the responsive utility functions for sizing
2. **Test on Multiple Devices**: Test on different screen sizes and orientations
3. **Maintain Touch Targets**: Ensure buttons are at least 44px in height
4. **Flexible Layouts**: Use flex properties for adaptable layouts
5. **Scalable Typography**: Use responsive font sizes for readability

## Color Scheme

The app uses a consistent color palette defined in `constants/Colors.js`:

- **Primary**: Red (#E53935) - Main brand color
- **Background**: White (#FFFFFF) - Clean background
- **Text**: Black (#000000) - Primary text
- **Text Secondary**: Gray (#666666) - Secondary text
- **Border**: Light Gray (#E0E0E0) - Subtle borders

## Contributing

When adding new screens or components:

1. Import and use `ResponsiveUtils` for all sizing
2. Test on multiple device sizes
3. Follow the existing design patterns
4. Ensure accessibility standards are met

## License

This project is licensed under the MIT License. 