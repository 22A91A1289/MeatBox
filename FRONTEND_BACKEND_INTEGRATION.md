# Frontend-Backend Integration Guide

## 🚀 Quick Start

### 1. Start the Backend Server
```bash
cd "C:\React native\meatbox-backend"
npm start
```

### 2. Start the Frontend App
```bash
cd "C:\React native\Meatbox"
npm install
npm start
```

### 3. Test the Integration
```bash
cd "C:\React native\Meatbox"
node test-integration.js
```

## 📋 What's Been Integrated

### ✅ API Service (`services/ApiService.js`)
- Complete API client for all backend endpoints
- Authentication token management
- Error handling and retry logic
- Automatic token refresh

### ✅ Socket Service (`services/SocketService.js`)
- Real-time WebSocket connection to backend
- Order status updates
- Delivery tracking
- Push notifications

### ✅ Updated Screens
- **LoginScreen**: Real authentication with backend
- **CreateAccountScreen**: Real user registration
- **HomeScreen**: Real product data from API
- **CartScreen**: Real cart management
- **OrderScreen**: Real order processing

## 🔧 Configuration

### Backend Configuration
- **Port**: 3000
- **Database**: PostgreSQL
- **Socket.IO**: Enabled for real-time features
- **CORS**: Configured for React Native

### Frontend Configuration
- **API Base URL**: `http://localhost:3000/api`
- **Socket URL**: `http://localhost:3000`
- **Storage**: AsyncStorage for token persistence

## 📱 Features Now Working

### Authentication
- ✅ User Registration
- ✅ User Login (Email/Phone)
- ✅ Password Reset with OTP
- ✅ Token-based authentication
- ✅ Automatic token refresh

### Products
- ✅ Get all products
- ✅ Get product by ID
- ✅ Get categories
- ✅ Get best sellers
- ✅ Search products

### Cart Management
- ✅ Add to cart
- ✅ Get cart items
- ✅ Update cart items
- ✅ Remove from cart
- ✅ Clear cart

### Orders
- ✅ Create order
- ✅ Get user orders
- ✅ Track order status
- ✅ Real-time order updates

### User Profile
- ✅ Get user profile
- ✅ Update user profile
- ✅ Manage preferences

### Notifications
- ✅ Get notifications
- ✅ Mark as read
- ✅ Real-time notifications

### Payments
- ✅ Stripe payment integration
- ✅ UPI payment integration
- ✅ Payment history

## 🔄 Real-time Features

### Socket.IO Events
- `order_status_update`: Order status changes
- `order_notification`: Order-related notifications
- `notification`: General notifications
- `delivery_location_update`: Delivery tracking

### Usage in Components
```javascript
import socketService from '../services/SocketService';

// Listen for order updates
socketService.on('order_status_update', (data) => {
  console.log('Order updated:', data);
});

// Join order room for tracking
socketService.joinOrderRoom(orderId);
```

## 🛠️ Development Workflow

### 1. Backend Development
```bash
cd "C:\React native\meatbox-backend"
npm run dev  # Auto-restart on changes
```

### 2. Frontend Development
```bash
cd "C:\React native\Meatbox"
npm start    # Expo development server
```

### 3. Testing
```bash
# Test backend APIs
cd "C:\React native\meatbox-backend"
node test-api.js

# Test integration
cd "C:\React native\Meatbox"
node test-integration.js
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Backend Not Starting
```bash
# Check if port 3000 is available
netstat -an | findstr :3000

# Kill process using port 3000
taskkill /f /im node.exe
```

#### 2. Frontend Can't Connect to Backend
- Ensure backend is running on port 3000
- Check CORS configuration in backend
- Verify API_BASE_URL in frontend

#### 3. Authentication Issues
- Check if token is being stored correctly
- Verify token expiration
- Check backend authentication middleware

#### 4. Socket Connection Issues
- Ensure Socket.IO is enabled in backend
- Check WebSocket support in React Native
- Verify socket URL configuration

### Debug Mode
Enable debug logging in both services:

```javascript
// In ApiService.js
console.log('API Request:', method, endpoint);

// In SocketService.js
console.log('Socket Event:', event, data);
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/send-reset-otp` - Send password reset OTP
- `POST /api/auth/verify-otp-reset` - Verify OTP and reset password

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/categories` - Get categories
- `GET /api/products/best-sellers` - Get best sellers

### Cart
- `POST /api/cart/add` - Add to cart
- `GET /api/cart` - Get cart
- `PATCH /api/cart/items/:id` - Update cart item
- `DELETE /api/cart/items/:id` - Remove from cart

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get order by ID
- `GET /api/orders/:id/track` - Track order

## 🎯 Next Steps

1. **Test the Integration**: Run the integration test
2. **Start Development**: Begin building new features
3. **Add Error Handling**: Implement comprehensive error handling
4. **Add Loading States**: Improve user experience with loading indicators
5. **Add Offline Support**: Implement offline data caching
6. **Add Push Notifications**: Integrate with Expo notifications

## 📞 Support

If you encounter any issues:
1. Check the console logs for errors
2. Verify backend server is running
3. Test API endpoints directly with Postman/curl
4. Check network connectivity
5. Review this documentation

---

**Happy Coding! 🚀**
