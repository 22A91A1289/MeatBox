# 🍖 Meatbox - Fresh Meat Delivery App

A modern React Native app for fresh meat delivery with real-time features and seamless user experience.

## 📱 Features

- **User Authentication** with OTP email verification
- **Product Browsing** with categories and best sellers
- **Shopping Cart** with real-time updates
- **Order Management** with live tracking
- **Payment Integration** (UPI, Card, Google Pay)
- **Location Services** with address detection
- **Real-time Notifications** for order updates
- **Profile Management** with image upload

## 🛠️ Tech Stack

- **React Native** with Expo
- **React Navigation** for navigation
- **AsyncStorage** for local storage
- **Socket.IO** for real-time features
- **Expo Location** for location services
- **React Native Image Picker** for image selection
- **Axios** for API calls

## 📱 Screenshots

### Home Screen
- Product categories
- Best sellers
- Location display
- Search functionality

### Cart Screen
- Item management
- Quantity controls
- Delivery address
- Order summary

### Order Tracking
- Real-time status updates
- Delivery tracking
- Order history

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/meatbox-frontend.git
   cd meatbox-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   expo start
   ```

4. **Run on device**
   - Install Expo Go app
   - Scan QR code
   - App will load on your device

## 🔧 Configuration

### API Configuration
Update `config/api.js` with your backend URL:

```javascript
const getApiBaseUrl = () => {
  if (__DEV__) {
    return 'http://192.168.31.14:5000/api'; // Local development
  } else {
    return 'https://your-backend.railway.app/api'; // Production
  }
};
```

### Environment Setup
- **Development**: Uses local IP address
- **Production**: Uses deployed backend URL

## 📱 Build for Production

### Android APK
```bash
expo build:android
```

### iOS App
```bash
expo build:ios
```

### Web Version
```bash
expo build:web
```

## 🌐 Backend

The backend API is available at: [meatbox-backend](https://github.com/yourusername/meatbox-backend)

## 📋 Project Structure

```
src/
├── screens/           # App screens
├── services/          # API and utility services
├── hooks/            # Custom React hooks
├── navigation/       # Navigation configuration
├── contexts/         # React contexts
├── components/       # Reusable components
└── utils/           # Utility functions
```

## 🎯 Key Features

### Authentication Flow
1. User registration with email
2. OTP verification via email
3. Secure login with JWT tokens
4. Password reset with OTP

### Shopping Experience
1. Browse products by category
2. Add items to cart
3. Real-time cart updates
4. Secure checkout process

### Order Management
1. Place orders with delivery address
2. Real-time order tracking
3. Order history and status
4. Push notifications

## 🚀 Deployment

### Expo Go (Development)
- Perfect for demos and testing
- No build required
- Instant updates

### Production Build
- App Store distribution
- Custom builds
- Over-the-air updates

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@meatbox.com or create an issue in this repository.

## 🎯 Demo

### Live Demo
- Use Expo Go app
- Scan QR code from `expo start`
- Experience full app functionality

### Video Demo
- Record screen with OBS Studio
- Show complete user journey
- Highlight technical features